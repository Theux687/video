'use strict';
/**
 * src/timing.js
 * Converte o alinhamento por caractere (ElevenLabs) em:
 *   - words : [{ raw, n, t0, t1 }]  (n = palavra normalizada, para "cues")
 *   - chunks: [{ text, t0, t1 }]    (legendas de 2-4 palavras)
 * Sem alinhamento, estima os tempos proporcionalmente ao texto.
 */
function norm(w) {
  return String(w)
    .toLowerCase()
    .replace(/[.,;:!?…"“”()]/g, '')
    .trim();
}
function wordsWithTimes(text, audioDur, al) {
  const words = [];
  const ok =
    al && Array.isArray(al.characters) && al.characters.length === text.length &&
    Array.isArray(al.starts) && Array.isArray(al.ends);
  const re = /\S+/g;
  let m;
  while ((m = re.exec(text))) {
    const idx = m.index;
    const end = idx + m[0].length;
    let t0, t1;
    if (ok) {
      t0 = al.starts[idx];
      t1 = al.ends[end - 1];
    } else {
      t0 = 0.05 + audioDur * 0.96 * (idx / text.length);
      t1 = 0.05 + audioDur * 0.96 * (end / text.length);
    }
    words.push({ raw: m[0], n: norm(m[0]), t0, t1 });
  }
  return { words, aligned: !!ok };
}
// Agrupa em chunks de 2-4 palavras, quebrando em pontuacao
function buildChunks(words) {
  const groups = [];
  let cur = [];
  for (const w of words) {
    cur.push(w);
    const strong = /[.!?…]$/.test(w.raw);
    const soft = /[,;:]$/.test(w.raw);
    if (strong || (soft && cur.length >= 2) || cur.length >= 4) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);
  // junta sobras de 1 palavra no grupo anterior (se couber)
  for (let i = groups.length - 1; i > 0; i--) {
    if (groups[i].length === 1 && groups[i - 1].length <= 3 && !/[.!?…]$/.test(groups[i - 1][groups[i - 1].length - 1].raw)) {
      groups[i - 1] = groups[i - 1].concat(groups[i]);
      groups.splice(i, 1);
    }
  }
  const chunks = groups.map((g) => ({
    text: g.map((w) => w.raw).join(' '),
    t0: g[0].t0,
    t1: g[g.length - 1].t1,
  }));
  // continuidade: o chunk fica na tela ate o proximo (se a pausa for curta)
  for (let i = 0; i < chunks.length; i++) {
    const next = chunks[i + 1];
    if (next && next.t0 - chunks[i].t1 <= 0.5) chunks[i].t1 = next.t0;
    else chunks[i].t1 += next ? 0.2 : 0.35;
  }
  return chunks;
}
/**
 * Retorna { words, chunks, aligned } com os tempos divididos por `tempo`
 * (fator de aceleracao aplicado ao audio, 1 = sem alteracao).
 */
function buildTiming(text, audioDur, al, tempo = 1) {
  const { words, aligned } = wordsWithTimes(text, audioDur * tempo, al);
  const chunks = buildChunks(words);
  const sc = (v) => v / tempo;
  return {
    aligned,
    words: words.map((w) => ({ raw: w.raw, n: w.n, t0: sc(w.t0), t1: sc(w.t1) })),
    chunks: chunks.map((c) => ({ text: c.text, t0: sc(c.t0), t1: sc(c.t1) })),
  };
}
module.exports = { norm, buildTiming };
