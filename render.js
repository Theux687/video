'use strict';
/**
 * render.js — videos verticais explicando musicas (1080x1920, 30 fps)
 *   $env:EP="sweetboy"; node render.js
 *
 * Pipeline:
 *   1) Narracao (ElevenLabs/Liam) + tempos por caractere (cache em .cache_tts)
 *   2) Plano de cenas sincronizado com o audio (duracao de cada cena = audio + pausa)
 *   3) Quadros PNG renderizados em paralelo (varios processos)
 *   4) Trilha: narracao + musica de fundo (abaixa sozinha quando a voz fala)
 *   5) MP4 (libx264, yuv420p, aac, +faststart) direto na pasta Downloads + verificacao
 *
 * Um arquivo .render.lock impede dois renders ao mesmo tempo (eles apagariam
 * os quadros um do outro).
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync, fork } = require('child_process');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;
const F = require('./src/flat');
const EPISODES = require('./src/episodes');

const EP = String(process.env.EP || '');
const EPCFG = EPISODES[EP];
if (!EPCFG) { console.error(`Episodio "${EP}" nao existe. Opcoes: ${Object.keys(EPISODES).join(', ')}`); process.exit(1); }
const { scenes } = require(EPCFG.script);
const { gerarNarracao, medirDuracao } = require('./src/tts');
const { buildTiming, norm } = require('./src/timing');
const { FPS } = require('./src/frames');

// --- Config -----------------------------------------------------------------
const MAX_TOTAL = 148;          // segundos (limite 2:30)
const GAP = 0.45;               // pausa apos a fala de cada cena (s)
const LEAD = parseFloat(process.env.LEAD || '0.8'); // pausa antes da 1a fala: o video abre (fade-in) e so depois a voz entra
const OUT_DIR = process.env.OUT_DIR || path.join(os.homedir(), 'Downloads');
const OUT = path.join(OUT_DIR, process.env.OUT_NAME || EPCFG.out);
const VOICE_SPEED = parseFloat(process.env.VOICE_SPEED || '1.05'); // pos-producao, nao gasta creditos
const TMP = path.join(__dirname, '.tmp_render');
const FRAMES_DIR = path.join(TMP, 'frames');
const CACHE = path.join(__dirname, '.cache_tts');
const LOCK = path.join(__dirname, '.render.lock');
const AR = 44100;

function run(bin, args) {
  try {
    return execFileSync(bin, args, { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28 });
  } catch (e) {
    const err = e.stderr ? e.stderr.toString('utf8').slice(-1500) : e.message;
    throw new Error(`Falha em ${path.basename(bin)}: ${err}`);
  }
}
const ff = (args) => run(ffmpegPath, ['-v', 'error', ...args]);

// Chave salva com `setx` nao aparece no terminal ja aberto: le do nivel de usuario.
function recuperarChave() {
  if (process.env.ELEVENLABS_API_KEY || process.platform !== 'win32') return;
  try {
    const k = execFileSync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', "[Environment]::GetEnvironmentVariable('ELEVENLABS_API_KEY','User')"],
      { encoding: 'utf8' }
    ).trim();
    if (k) {
      process.env.ELEVENLABS_API_KEY = k;
      console.log('[env] ELEVENLABS_API_KEY recuperada do nivel de usuario (setx).');
    }
  } catch (_) { /* segue sem chave */ }
}

function pegarLock() {
  if (fs.existsSync(LOCK)) {
    const pid = parseInt(fs.readFileSync(LOCK, 'utf8'), 10);
    let vivo = false;
    try { process.kill(pid, 0); vivo = true; } catch (_) { vivo = false; }
    if (vivo) throw new Error(`Ja existe um render rodando (PID ${pid}). Espere ele terminar.`);
  }
  fs.writeFileSync(LOCK, String(process.pid));
}
function soltarLock() {
  try { if (fs.readFileSync(LOCK, 'utf8') === String(process.pid)) fs.unlinkSync(LOCK); } catch (_) { /* ignore */ }
}

function probe(file) {
  const out = execFileSync(
    ffprobePath,
    ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,channels,avg_frame_rate',
      '-show_entries', 'format=duration', '-of', 'json', file],
    { encoding: 'utf8' }
  );
  const j = JSON.parse(out);
  const v = (j.streams || []).find((s) => s.codec_type === 'video') || {};
  const a = (j.streams || []).find((s) => s.codec_type === 'audio') || {};
  let fps = 0;
  if (v.avg_frame_rate && v.avg_frame_rate.includes('/')) {
    const [n, d] = v.avg_frame_rate.split('/').map(Number);
    fps = d ? Math.round(n / d) : 0;
  }
  return {
    width: v.width || 0, height: v.height || 0, vcodec: v.codec_name || '', fps,
    acodec: a.codec_name || '', achannels: a.channels || 0,
    duration: parseFloat((j.format && j.format.duration) || '0'),
  };
}

// --- Renderizacao paralela ---------------------------------------------------
function renderizarQuadros(plan, total) {
  return new Promise((resolve, reject) => {
    const nWorkers = Math.max(1, Math.min(10, os.cpus().length - 2));
    const jobs = [];
    for (let f = 0; f < total; f += 120) jobs.push([f, Math.min(total, f + 120)]);
    let next = 0, exited = 0, rendered = 0, failed = false;
    const workers = [];
    const t0 = Date.now();
    const falhar = (err) => {
      if (failed) return;
      failed = true;
      workers.forEach((w) => { try { w.kill(); } catch (_) { /* ignore */ } });
      reject(err);
    };
    const alimentar = (w) => {
      if (next < jobs.length) { const [a, b] = jobs[next++]; w.send({ type: 'job', first: a, last: b }); }
      else w.send({ type: 'exit' });
    };
    console.log(`   ${nWorkers} processos em paralelo, ${jobs.length} lotes`);
    for (let i = 0; i < nWorkers; i++) {
      const w = fork(path.join(__dirname, 'src', 'worker.js'));
      workers.push(w);
      w.send({ type: 'init', plan, framesDir: FRAMES_DIR, resume: false, episode: EP });
      w.on('message', (m) => {
        if (m.type === 'progress') {
          rendered += m.n;
          const seg = (Date.now() - t0) / 1000;
          process.stdout.write(`\r   quadros ${Math.min(rendered, total)}/${total}  (${seg.toFixed(0)}s)   `);
        } else if (m.type === 'done') alimentar(w);
        else if (m.type === 'error') falhar(new Error(`Erro no worker:\n${m.message}`));
      });
      w.on('exit', (code) => {
        exited++;
        if (code !== 0) falhar(new Error(`Worker encerrou com codigo ${code}`));
        else if (exited === nWorkers && !failed) { process.stdout.write('\n'); resolve(); }
      });
      alimentar(w);
    }
  });
}

// --- Principal ---------------------------------------------------------------
async function main() {
  console.log('==============================================');
  console.log(` ${EPCFG.title} (9:16)`);
  console.log('==============================================');
  pegarLock();
  recuperarChave();
  F.ensureFonts();
  if (fs.existsSync(TMP)) fs.rmSync(TMP, { recursive: true, force: true });
  fs.mkdirSync(FRAMES_DIR, { recursive: true });

  // 1) narracao
  console.log('\n[1/5] Narração (TTS)...');
  const audios = await gerarNarracao(scenes, CACHE);
  const n = scenes.length;
  const somaAudio = audios.reduce((s, a) => s + a.duracaoEmSegundos, 0);
  let fator = Math.max(1, VOICE_SPEED);
  if (somaAudio / fator + GAP * n > MAX_TOTAL) {
    fator = somaAudio / (MAX_TOTAL - GAP * n);
    console.log(`[tempo] Passaria de 2:30; voz acelerada para ${fator.toFixed(3)}x.`);
  }
  if (fator > 1.3) throw new Error(`Narracao longa demais (${fator.toFixed(2)}x). Encurte ${EPCFG.script}.`);
  console.log(`[tempo] voz em ${fator.toFixed(2)}x | audio ${(somaAudio / fator).toFixed(1)}s + pausas ${(GAP * n).toFixed(1)}s`);

  // 2) plano de cenas
  console.log('\n[2/5] Plano de cenas...');
  const plan = [];
  let cum = 0;
  audios.forEach((a, i) => {
    const cena = scenes[i];
    const audioDur = a.duracaoEmSegundos / fator;
    const lead = i === 0 ? LEAD : 0;
    const start = Math.round(cum * FPS);
    cum += lead + audioDur + GAP;
    const end = Math.round(cum * FPS);
    const tm = buildTiming(cena.narration, a.duracaoEmSegundos, a.alinhamento, fator);
    for (const q of cena.cues || []) {
      if (!tm.words.some((w) => w.n === norm(q))) throw new Error(`Cue "${q}" da cena "${cena.id}" nao existe na narracao.`);
    }
    plan.push({
      id: cena.id, start, end, audio: a.arquivoDeAudio, audioDur,
      lead,
      words: tm.words.map((w) => ({ n: w.n, t0: w.t0 + lead, t1: w.t1 + lead })),
      chunks: tm.chunks.map((c) => ({ text: c.text, t0: c.t0 + lead, t1: c.t1 + lead })), aligned: tm.aligned,
    });
    console.log(`   ${cena.id.padEnd(10)} ${((end - start) / FPS).toFixed(1).padStart(5)}s  legendas:${String(tm.chunks.length).padStart(3)}  tempos:${tm.aligned ? 'exatos' : 'estimados'}`);
  });
  const total = plan[plan.length - 1].end;
  try { fs.writeFileSync(path.join(__dirname, '.last_plan.json'), JSON.stringify({ ep: EP, fator, plan })); } catch (_) { /* debug opcional */ }
  console.log(`   total: ${total} quadros = ${(total / FPS).toFixed(2)}s`);

  // 3) quadros
  console.log('\n[3/5] Renderizando quadros PNG (paralelo)...');
  await renderizarQuadros(plan, total);
  const feitos = fs.readdirSync(FRAMES_DIR).filter((f) => /^f_\d{5}\.png$/.test(f)).length;
  if (feitos !== total) throw new Error(`Esperava ${total} quadros, encontrei ${feitos}.`);

  // 4) trilha: narracao + musica de fundo
  console.log('\n[4/5] Montando a trilha...');
  const partes = plan.map((p, i) => {
    const X = (p.end - p.start) / FPS;
    const dst = path.join(TMP, `aud_${String(i).padStart(2, '0')}.wav`);
    const filtros = [];
    if (fator !== 1) filtros.push(`atempo=${fator.toFixed(5)}`);
    if (p.lead > 0) filtros.push(`adelay=${Math.round(p.lead * 1000)}:all=1`);
    filtros.push(`apad=whole_dur=${X.toFixed(5)}`);
    ff(['-y', '-i', p.audio, '-af', filtros.join(','), '-t', X.toFixed(5), '-ar', String(AR), '-ac', '2', '-c:a', 'pcm_s16le', dst]);
    return dst;
  });
  const lista = path.join(TMP, 'concat_audio.txt');
  fs.writeFileSync(lista, partes.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
  const narracaoWav = path.join(TMP, 'narracao.wav');
  ff(['-y', '-f', 'concat', '-safe', '0', '-i', lista, '-c:a', 'pcm_s16le', narracaoWav]);
  console.log(`   narração: ${medirDuracao(narracaoWav).toFixed(2)}s`);
  let trilhaFinal = narracaoWav;
  if (EPCFG.music) {
    if (!fs.existsSync(EPCFG.music)) throw new Error(`Musica nao encontrada: ${EPCFG.music}`);
    // musicFromScene (opcional): a musica so entra a partir do inicio dessa cena (ex.: mini-historia de abertura)
    let atraso = 0;
    if (EPCFG.musicFromScene) {
      const idx = plan.findIndex((p) => p.id === EPCFG.musicFromScene);
      if (idx < 0) throw new Error(`musicFromScene "${EPCFG.musicFromScene}" nao existe.`);
      atraso = plan[idx].start / FPS;
    }
    const D = (total / FPS - atraso).toFixed(3);
    const vol = EPCFG.musicVolume || 0.3;
    const fadeOut = Math.max(0, total / FPS - atraso - 2.5).toFixed(3);
    const msAtraso = Math.round(atraso * 1000);
    trilhaFinal = path.join(TMP, 'mix.wav');
    ff([
      '-y', '-i', narracaoWav, '-ss', String(EPCFG.musicStart || 0), '-i', EPCFG.music,
      '-filter_complex',
      `[1:a]atrim=0:${D},asetpts=PTS-STARTPTS,aresample=${AR},aformat=channel_layouts=stereo,` +
      `volume=${vol},afade=t=in:d=1.5,afade=t=out:st=${fadeOut}:d=2.5` +
      (msAtraso > 0 ? `,adelay=${msAtraso}|${msAtraso}` : '') + `[m];` +
      `[0:a]asplit=2[v][sc];[m][sc]sidechaincompress=threshold=0.04:ratio=5:attack=30:release=500[md];` +
      `[v][md]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[out]`,
      '-map', '[out]', '-ar', String(AR), '-ac', '2', '-c:a', 'pcm_s16le', trilhaFinal,
    ]);
    console.log(`   música: ${path.basename(EPCFG.music)} a partir de ${EPCFG.musicStart || 0}s (volume ${vol})`);
  }

  // 5) MP4
  console.log('\n[5/5] Codificando MP4 (libx264 + aac)...');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  ff([
    '-y', '-framerate', String(FPS), '-i', path.join(FRAMES_DIR, 'f_%05d.png'), '-i', trilhaFinal,
    '-map', '0:v:0', '-map', '1:a:0',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-ar', String(AR), '-shortest', '-movflags', '+faststart', OUT,
  ]);
  const info = probe(OUT);
  console.log(`   video : ${info.width}x${info.height} @ ${info.fps} fps, ${info.vcodec}`);
  console.log(`   audio : ${info.acodec}, ${info.achannels} canais`);
  const ok = info.width === 1080 && info.height === 1920 && info.vcodec === 'h264' && !!info.acodec && info.duration <= 150;
  if (!ok) throw new Error(`Validacao falhou: ${JSON.stringify(info)}`);
  if (!process.env.KEEP_TMP) fs.rmSync(TMP, { recursive: true, force: true });
  const mm = Math.floor(info.duration / 60);
  const ss = (info.duration - mm * 60).toFixed(1).padStart(4, '0');
  console.log('\n==============================================');
  console.log(' PRONTO!');
  console.log(`   Arquivo : ${OUT}`);
  console.log(`   Duração : ${info.duration.toFixed(2)}s (${mm}:${ss})`);
  console.log('==============================================');
}

main()
  .catch((err) => {
    console.error('\n[ERRO] Falha no pipeline:', err && err.message ? err.message : err);
    process.exitCode = 1;
  })
  .finally(soltarLock);
