'use strict';
/**
 * src/tts.js
 * Narracao por cena com o ElevenLabs (voz "Liam" por padrao), usando o endpoint
 * /with-timestamps para obter o tempo de cada caractere (legendas sincronizadas).
 *
 * Cache: .cache_tts/narr_<cena>_<hash>.mp3 + .json (alinhamento). Se o texto e a
 * voz nao mudarem, o render reaproveita o cache e NAO gasta creditos.
 *
 * Variaveis: ELEVENLABS_API_KEY (obrigatoria), ELEVENLABS_VOICE_ID (opcional).
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const ffprobePath = require('ffprobe-static').path;

const MODEL_ID = 'eleven_multilingual_v2';
const DEFAULT_VOICE = 'TX3LPaxmHKxFdv7VOQHJ'; // "Liam"

function hashTexto(texto, voz) {
  return crypto.createHash('sha1').update(`${voz}|${MODEL_ID}|${texto}`).digest('hex').slice(0, 10);
}

function medirDuracao(file) {
  const out = execFileSync(
    ffprobePath,
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file],
    { encoding: 'utf8' }
  );
  const d = parseFloat(out.trim());
  if (!(d > 0)) throw new Error(`Duracao invalida em ${file}`);
  return d;
}

async function ttsElevenLabs(texto, destMp3, destJson) {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE;
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ text: texto, model_id: MODEL_ID }),
  });
  if (!r.ok) {
    const det = await r.text().catch(() => '');
    throw new Error(`ElevenLabs HTTP ${r.status}: ${det.slice(0, 300)}`);
  }
  const j = await r.json();
  if (!j.audio_base64) throw new Error('ElevenLabs nao retornou audio.');
  fs.writeFileSync(destMp3, Buffer.from(j.audio_base64, 'base64'));
  const al = j.alignment || j.normalized_alignment || null;
  const alinhamento = al
    ? { characters: al.characters, starts: al.character_start_times_seconds, ends: al.character_end_times_seconds }
    : null;
  fs.writeFileSync(destJson, JSON.stringify(alinhamento));
  return alinhamento;
}

async function gerarNarracao(scenes, outDir) {
  if (!process.env.ELEVENLABS_API_KEY) {
    throw new Error('ELEVENLABS_API_KEY nao definida (defina com setx ou no terminal).');
  }
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const voz = process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE;
  console.log(`[tts] Usando ElevenLabs (voz ${voz}).`);
  const resultados = [];
  for (const cena of scenes) {
    const h = hashTexto(cena.narration, voz);
    const arquivo = path.join(outDir, `narr_${cena.id}_${h}.mp3`);
    const arqJson = path.join(outDir, `narr_${cena.id}_${h}.json`);
    let alinhamento = null;
    let cache = false;
    if (fs.existsSync(arquivo) && fs.existsSync(arqJson)) {
      try {
        medirDuracao(arquivo);
        alinhamento = JSON.parse(fs.readFileSync(arqJson, 'utf8'));
        cache = true;
      } catch (_) { cache = false; }
    }
    if (!cache) {
      try {
        alinhamento = await ttsElevenLabs(cena.narration, arquivo, arqJson);
      } catch (e) {
        throw new Error(`ElevenLabs falhou na cena "${cena.id}": ${e.message}`);
      }
    }
    const dur = medirDuracao(arquivo);
    resultados.push({ id: cena.id, arquivoDeAudio: arquivo, duracaoEmSegundos: dur, alinhamento });
    console.log(`[tts]   ${cena.id}: ${dur.toFixed(2)}s${cache ? ' (cache)' : ''}${alinhamento ? '' : ' [sem tempos por caractere]'}`);
  }
  return resultados;
}

module.exports = { gerarNarracao, medirDuracao };
