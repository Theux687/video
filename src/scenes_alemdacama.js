'use strict';
/**
 * src/scenes_alemdacama.js
 * "Alem da Cama" (Ferrugem) — video especial. Protagonista: Matheus (src/chibi.js).
 * Todas as cenas ganham um leve "push-in" de camera (zoom suave) no final do arquivo.
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_alemdacama');
const {
  FY, INK, YEL, S, MATHEUS, MARI, kid, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, clockBadge, brokenHeart,
  flowers, chat, matheus, mari, makeCaption, thought, sparkle,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Além da Cama';
const ARTIST = 'FERRUGEM';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

// ---------------------------------------------------------------- pecas
function tooth(ctx, x, y, s, fill) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(-40, -50);
  ctx.bezierCurveTo(-60, -75, -20, -85, 0, -65);
  ctx.bezierCurveTo(20, -85, 60, -75, 40, -50);
  ctx.bezierCurveTo(52, -10, 42, 40, 26, 62);
  ctx.bezierCurveTo(12, 72, 10, 22, 0, 22);
  ctx.bezierCurveTo(-10, 22, -12, 72, -26, 62);
  ctx.bezierCurveTo(-42, 40, -52, -10, -40, -50);
  ctx.closePath();
  ctx.fillStyle = fill || '#ffffff'; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
function painBurst(ctx, x, y, lt, n = 8) {
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + 0.3;
    const pul = 0.7 + Math.abs(Math.sin(lt * 6 + k)) * 0.5;
    const r0 = 70, r1 = 70 + 46 * pul;
    F.line(ctx, x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, '#ffd24a', 9);
  }
}
function tears(ctx, lt, t0, xs) {
  if (lt < t0) return;
  xs.forEach((x, i) => {
    const ph = ((lt - t0) * 0.9 + i * 0.5) % 1;
    F.circle(ctx, x, headY + 100 + ph * 90, 8, '#7fc4ff', INK, 3);
  });
}
function bubbleDots(ctx, x) {
  F.circle(ctx, x, headY - 170, 16, '#ffffff', INK, 5);
  F.circle(ctx, x + 50, headY - 230, 24, '#ffffff', INK, 5);
}
function silhouette(ctx, x, gy, s, lt, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, gy + Math.sin(lt * 4 + x) * 5); ctx.scale(s, s);
  F.rrect(ctx, -52, -250, 104, 160, 30, '#2a2a35', INK, 6);
  F.rrect(ctx, -34, -110, 24, 110, 8, '#2a2a35', INK, 5);
  F.rrect(ctx, 10, -110, 24, 110, 8, '#2a2a35', INK, 5);
  F.circle(ctx, 0, -310, 62, '#2a2a35', INK, 6);
  ctx.restore();
}
function cup(ctx, x, y, lt, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  F.rrect(ctx, -34, -44, 68, 60, 12, '#ffffff', INK, 6);
  ctx.beginPath(); ctx.arc(36, -16, 17, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  for (let k = 0; k < 2; k++) {
    const ph = (lt * 0.7 + k * 0.5) % 1;
    ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    F.line(ctx, -10 + k * 20 + Math.sin(lt * 3 + k) * 5, -56 - ph * 50, -10 + k * 20 + Math.sin(lt * 3 + k + 1) * 5, -76 - ph * 50, '#ffffff', 7);
    ctx.restore();
  }
  ctx.restore();
}
function bed(ctx, x, y) {
  F.rrect(ctx, x, y - 70, 520, 70, 10, '#5b4a9a', INK, 7);
  F.rrect(ctx, x, y - 190, 40, 190, 8, '#7a5636', INK, 7);
  F.rrect(ctx, x + 60, y - 110, 130, 46, 20, '#f4f1fb', INK, 6);
  F.rrect(ctx, x + 480, y - 120, 40, 120, 8, '#7a5636', INK, 7);
}
function discoBall(ctx, x, y, lt) {
  F.line(ctx, x, 0, x, y - 80, '#8a8fa0', 6);
  F.circle(ctx, x, y, 80, '#c9ceda', INK, 7);
  for (let k = -2; k <= 2; k++) F.line(ctx, x - 70, y + k * 28, x + 70, y + k * 28, '#8a8fa0', 3);
  for (let k = -2; k <= 2; k++) F.line(ctx, x + k * 28, y - 70, x + k * 28, y + 70, '#8a8fa0', 3);
  const cols = ['#ff5c7a', '#ffd24a', '#7fc4ff', '#b58cff'];
  for (let k = 0; k < 10; k++) {
    const a = lt * 0.9 + k * 0.63;
    ctx.save(); ctx.globalAlpha = 0.5 + 0.4 * Math.sin(lt * 4 + k);
    F.circle(ctx, x + Math.cos(a) * (240 + (k % 3) * 120), 380 + Math.sin(a * 1.3) * 260 + (k % 4) * 90, 22, cols[k % 4]);
    ctx.restore();
  }
}
function faceIcon(ctx, x, y, curve) {
  F.circle(ctx, x, y, 36, '#ffd24a', INK, 5);
  F.circle(ctx, x - 12, y - 8, 4.5, INK); F.circle(ctx, x + 12, y - 8, 4.5, INK);
  ctx.beginPath(); ctx.moveTo(x - 15, y + 13); ctx.quadraticCurveTo(x, y + 13 + curve * 20, x + 15, y + 13);
  ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
}
function painScale(ctx, p, lt, y) {
  const x0 = 110, w = 860, h = 76;
  const g = ctx.createLinearGradient(x0, 0, x0 + w, 0);
  g.addColorStop(0, '#5fd068'); g.addColorStop(0.45, '#ffd24a'); g.addColorStop(0.75, '#ff9a3c'); g.addColorStop(1, '#e8384f');
  F.rrect(ctx, x0 - 8, y - 8, w + 16, h + 16, 40, '#15113a', INK, 7);
  ctx.save(); F.rrPath(ctx, x0, y, w, h, 34); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  for (let k = 0; k <= 10; k++) {
    const x = x0 + (w * k) / 10;
    F.line(ctx, x, y + h - 14, x, y + h + 12, '#ffffff', 5);
    F.text(ctx, String(k), x, y + h + 48, { size: 34, fill: '#ffffff', stroke: INK, lw: 7 });
  }
  [[0, 1], [0.25, 0.6], [0.5, 0], [0.75, -0.6], [1, -1]].forEach(([q, c]) => faceIcon(ctx, x0 + w * q, y - 78, c));
  const px = x0 + w * p;
  const bob = Math.sin(lt * 8) * 4;
  F.poly(ctx, [[px - 28, y - 4 + bob - 52], [px + 28, y - 4 + bob - 52], [px, y + 14 + bob]], '#ffffff', INK, 7);
}

// ---------------------------------------------------------------- cenas
const render = {
  // ======== ABERTURA 1: dor de dente as 3 da manha
  dente(ctx, lt) {
    const tD = ctx.__cue('dente');
    const tM = ctx.__cue('manhã');
    room(ctx, lt);
    clockBadge(ctx, '03:00');
    const sh = lt > tD ? Math.sin(lt * 30) * 2.2 : 0;
    ctx.save(); ctx.translate(sh, 0);
    matheus(ctx, 400, { t: lt, face: 'worried', look: 0 });
    if (lt > tD - 0.2) {
      const a = pop(tD - 0.2, lt, 0.3);
      ctx.save(); ctx.translate(480, headY + 70); ctx.scale(a, a);
      ctx.beginPath(); ctx.ellipse(0, 0, 54, 50, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,110,110,0.92)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
      painBurst(ctx, 490, headY + 70, lt);
    }
    ctx.restore();
    if (lt > tD - 0.3) {
      bubbleDots(ctx, 460);
      thought(ctx, 760, 520, 440, 320, lt, tD - 0.3);
      const pulse = 1 + Math.abs(Math.sin(lt * 6)) * 0.18;
      ctx.save(); ctx.globalAlpha = 0.35 + 0.25 * Math.abs(Math.sin(lt * 6)); F.circle(ctx, 760, 520, 130 * pulse, '#ff5c7a'); ctx.restore();
      tooth(ctx, 760, 520, 1.5 * pulse, '#ffffff');
    }
    topTag(ctx, lt > tM - 0.2 ? 'DOR DE DENTE ÀS 3 DA MANHÃ' : 'O QUE DÓI MAIS?', lt, lt > tM - 0.2 ? tM - 0.2 : 0.2, 260);
  },

  // ======== ABERTURA 2: escala de dor
  dor(ctx, lt) {
    const tN = ctx.__cue('noite');
    const tV = ctx.__cue('verdade');
    F.skyGradient(ctx, '#211a4a', '#352b68', 0, H);
    F.stars(ctx, 40, 9, lt, 700);
    const p1 = 0.62 * F.easeInOut(lt / Math.max(0.6, tN - 0.3));
    const p2 = F.easeInOut((lt - (tN + 0.2)) / Math.max(0.8, tV - tN + 0.9));
    const p = lt < tN + 0.2 ? p1 : F.lerp(0.62, 1.0, p2);
    painScale(ctx, p, lt, 560);
    if (lt > 0.9 && lt < tN + 0.2) F.text(ctx, 'DOR DE DENTE: 6', 540, 400, { size: 56, fill: YEL, stroke: INK, lw: 10 });
    if (lt >= tN + 0.2) F.text(ctx, p2 > 0.9 ? 'SER QUERIDO SÓ POR UMA NOITE: 10' : 'E AGORA?', 540, 400, { size: p2 > 0.9 ? 44 : 60, fill: '#ff5c7a', stroke: INK, lw: 10 });
    matheus(ctx, 540, { t: lt, face: p > 0.8 ? 'sad' : 'worried', look: 0 });
    if (p > 0.97) {
      const beat = 1 + Math.abs(Math.sin(lt * 5)) * 0.1;
      ctx.save(); ctx.translate(540, FY - 170); ctx.scale(beat, beat); F.heart(ctx, 0, 0, 90, '#ff5c7a', INK, 6); ctx.restore();
    }
    topTag(ctx, 'ESCALA DE DOR', lt, 0.2, 260);
  },

  // ======== ABERTURA 3: o dente se resolve, o outro nao
  dentista(ctx, lt) {
    const tD = ctx.__cue('dentista');
    const tM = ctx.__cue('matheus');
    room(ctx, lt);
    const fixed = lt > tD + 0.9;
    matheus(ctx, 400, { t: lt, face: lt > tM ? 'sad' : (fixed ? 'smile' : 'neutral'), look: 1 });
    const a = pop(tD - 0.1, lt, 0.35);
    ctx.save(); ctx.translate(740, 560); ctx.scale(a, a);
    tooth(ctx, 0, 0, 1.6, '#ffffff');
    if (fixed) {
      ctx.lineWidth = 16; ctx.strokeStyle = '#43c06b'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-50, 10); ctx.lineTo(-12, 52); ctx.lineTo(60, -40); ctx.stroke();
    }
    ctx.restore();
    if (lt > tM - 0.3) {
      const beat = 1 + Math.abs(Math.sin(lt * 4)) * 0.08;
      ctx.save(); ctx.translate(400, FY - 170); ctx.scale(beat * pop(tM - 0.3, lt), beat * pop(tM - 0.3, lt));
      F.heart(ctx, 0, 0, 90, '#ff5c7a', INK, 6); ctx.restore();
      brokenHeart(ctx, 740, 880, 70, lt, tM + 0.2);
    }
    topTag(ctx, lt > tM - 0.3 ? 'ESSA DOR NÃO TEM REMÉDIO' : 'O DENTE SE RESOLVE', lt, lt > tM - 0.3 ? tM - 0.3 : tD - 0.1, 260);
  },

  // ======== A MUSICA COMECA
  musica(ctx, lt) {
    const tF = ctx.__cue('ferrugem');
    const tN = ctx.__cue('noite');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 8, 341);
    matheus(ctx, 370, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'QUERER ALÉM DE UMA NOITE', lt, tN - 0.2, 400);
  },

  // ======== FESTA: o resto do mundo some
  festa(ctx, lt) {
    const tF = ctx.__cue('festa');
    const tS = ctx.__cue('sumiu');
    F.skyGradient(ctx, '#1b1240', '#3b2a6e', 0, FY);
    discoBall(ctx, 540, 190, lt);
    ctx.fillStyle = '#231c47'; ctx.fillRect(0, FY - 20, W, H);
    const fade = 1 - F.clamp((lt - tS) / 0.9, 0, 1);
    for (const [x, s] of [[110, 0.8], [230, 0.7], [860, 0.75], [980, 0.8]]) silhouette(ctx, x, FY - 10, s, lt, 0.9 * fade);
    const u = F.easeInOut((lt - tF + 0.2) / 1.6);
    matheus(ctx, F.lerp(280, 400, u), { t: lt, face: lt > tS ? 'shy' : 'smile', look: 1 });
    mari(ctx, F.lerp(800, 690, u), { t: lt, face: lt > tS ? 'shy' : 'smile', look: -1 });
    if (lt > tS) { sparkle(ctx, 540, 620 + Math.sin(lt * 4) * 10, 50, '#ffffff'); heartPop(ctx, 540, 700, 90, lt, tS); }
    topTag(ctx, lt > tS - 0.2 ? 'O MUNDO SUMIU' : 'UMA FESTA', lt, lt > tS - 0.2 ? tS - 0.2 : tF - 0.1, 240);
  },

  // ======== DIVERSAO: ela leve, ele esperancoso
  diversao(ctx, lt) {
    const tD = ctx.__cue('diversão');
    const tE = ctx.__cue('esperança');
    nightCity(ctx, lt, { lampX: 700, dim: 0.14 });
    matheus(ctx, 370, { t: lt, face: lt > tE ? 'shy' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'laugh', look: 0, armR: 0.95, holdR: withPhone });
    if (lt > tE - 0.1) {
      const beat = 1 + Math.abs(Math.sin(lt * 4)) * 0.1;
      ctx.save(); ctx.translate(370, FY - 175); ctx.scale(beat * pop(tE - 0.1, lt), beat * pop(tE - 0.1, lt));
      F.heart(ctx, 0, 0, 80, '#ff5c7a', INK, 6); ctx.restore();
    }
    topTag(ctx, lt > tE - 0.3 ? 'ELE GUARDAVA ESPERANÇA' : 'PARA ELA, SÓ DIVERSÃO', lt, lt > tE - 0.3 ? tE - 0.3 : tD - 0.1, 240);
  },

  // ======== MANHA: o sonho dele
  manha(ctx, lt) {
    const tC = ctx.__cue('café');
    const tF = ctx.__cue('família');
    pastelSky(ctx, lt);
    matheus(ctx, 330, { t: lt, face: 'smile', look: 1 });
    bubbleDots(ctx, 380);
    thought(ctx, 640, 540, 660, 420, lt, tC - 0.8);
    if (lt > tC - 0.8) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(640, 540, 262, 165, 0, 0, Math.PI * 2); ctx.clip();
      F.skyGradient(ctx, '#ffe9b0', '#ffc9a8', 380, 720);
      kid(ctx, MATHEUS, 570, 700, 0.4, { t: lt, face: 'happy', look: 1, seed: 0 });
      kid(ctx, MARI, 710, 700, 0.4, { t: lt, face: 'happy', look: -1, seed: 1.3 });
      cup(ctx, 640, 600, lt, 0.9);
      if (lt > tF - 0.1) { F.heart(ctx, 640, 440, 56, '#ff5c7a', INK, 4); }
      ctx.restore();
    }
    topTag(ctx, lt > tF - 0.3 ? 'CONHECER A FAMÍLIA DELA' : 'O QUE VINHA DEPOIS', lt, lt > tF - 0.3 ? tF - 0.3 : tC - 0.8, 240);
  },

  // ======== TENTOU: flores e "nada serio"
  tentou(ctx, lt) {
    const tF = ctx.__cue('flores');
    const tS = ctx.__cue('sério');
    cafe(ctx, lt);
    const step = F.easeInOut((lt - tS + 1.0) / 0.8);
    matheus(ctx, 300, { t: lt, face: lt > tS ? 'sad' : 'smile', look: 1, armR: 1.1, holdR: flowers });
    mari(ctx, F.lerp(740, 800, step), { t: lt, face: lt > tS - 1.4 ? 'worried' : 'neutral', look: -1 });
    if (lt > tS - 1.4) K.speech(ctx, 700, 560, 780, 150, ['EU NÃO QUERO NADA SÉRIO.'], tS - 1.4, lt, ['#d94a6a'], 46);
    topTag(ctx, 'ELE TENTOU MOSTRAR', lt, tF - 0.6, 240);
  },

  // ======== OUTRO: a foto
  outro(ctx, lt) {
    const tF = ctx.__cue('foto');
    const tS = ctx.__cue('sonhava');
    room(ctx, lt);
    matheus(ctx, 340, { t: lt, face: 'sad', look: 1, armR: 0.95, holdR: withPhone });
    if (lt > tF - 0.1) {
      const a = pop(tF - 0.1, lt);
      ctx.save(); ctx.translate(780, 680); ctx.rotate(0.07); ctx.scale(a, a);
      F.rrect(ctx, -170, -210, 340, 400, 14, '#fdf6ec', INK, 7);
      ctx.save(); F.rrPath(ctx, -150, -190, 300, 300, 8); ctx.clip();
      F.skyGradient(ctx, '#f5dcb6', '#e9a8c2', -190, 110);
      kid(ctx, MARI, -30, 140, 0.4, { t: lt, face: 'laugh', look: 0, seed: 1.3 });
      silhouette(ctx, 60, 140, 0.4, lt, 1);
      ctx.restore();
      ctx.restore();
    }
    if (lt > tS - 0.2) brokenHeart(ctx, 340, headY - 190, 70, lt, tS - 0.2);
    topTag(ctx, lt > tS - 0.2 ? 'O LUGAR QUE ELE SONHAVA' : 'UMA FOTO DELA', lt, lt > tS - 0.2 ? tS - 0.2 : tF - 0.1, 240);
  },

  // ======== MADRUGADA: ele entende a pergunta do inicio
  madrugada(ctx, lt) {
    const tM = ctx.__cue('madrugada');
    const tC = ctx.__cue('cama');
    room(ctx, lt);
    clockBadge(ctx, '03:00');
    bed(ctx, 520, FY);
    matheus(ctx, 330, { t: lt, face: 'sad', look: 1 });
    if (lt > tC - 0.2) {
      const beat = 1 + Math.abs(Math.sin(lt * 4)) * 0.08;
      ctx.save(); ctx.translate(780, FY - 260); ctx.scale(beat * pop(tC - 0.2, lt), beat * pop(tC - 0.2, lt));
      F.heart(ctx, 0, 0, 110, '#ff5c7a', INK, 7); ctx.restore();
      brokenHeart(ctx, 780, FY - 260, 70, lt, tC + 0.4);
    }
    topTag(ctx, lt > tC - 0.4 ? 'SÓ ATÉ A CAMA' : 'ELE ENTENDEU A PERGUNTA', lt, lt > tC - 0.4 ? tC - 0.4 : tM - 0.1, 240);
  },

  // ======== CORAGEM: ele fala
  coragem(ctx, lt) {
    const tF = ctx.__cue('firme');
    const tD = ctx.__cue('dias');
    sunsetPark(ctx, lt);
    const u = F.easeInOut((lt - 0.2) / 1.8);
    matheus(ctx, F.lerp(160, 390, u), { t: lt, face: 'neutral', look: 1, walk: u > 0 && u < 1 });
    mari(ctx, 710, { t: lt, face: 'worried', look: -1 });
    if (lt > tF - 1.0 && lt < tD - 0.5) K.speech(ctx, 400, 560, 780, 150, ['EU TE QUERO ALÉM DA CAMA.'], tF - 1.0, lt, ['#3b82f6'], 46);
    if (lt > tD - 0.5) K.speech(ctx, 400, 560, 780, 150, ['SEUS DIAS, NÃO SÓ AS NOITES.'], tD - 0.5, lt, ['#3b82f6'], 44);
    topTag(ctx, 'ELE FALOU COM A VOZ FIRME', lt, tF - 1.0, 240);
  },

  // ======== SILENCIO: ela hesita e confessa
  silencio(ctx, lt) {
    const tS = ctx.__cue('segundos');
    const tM = ctx.__cue('medo');
    pastelSky(ctx, lt);
    matheus(ctx, 370, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tM - 0.5 ? 'sad' : 'neutral', look: -1 });
    tears(ctx, lt, tS + 0.6, [675, 745]);
    if (lt > tM) heartPop(ctx, 540, 660, 80, lt, tM);
    topTag(ctx, lt > tM - 0.3 ? 'ELA TAMBÉM TINHA MEDO' : 'SEGUNDOS DE SILÊNCIO', lt, lt > tM - 0.3 ? tM - 0.3 : tS - 0.1);
  },

  // ======== RESPOSTA: "me da um tempo" (nem sim, nem nao)
  resposta(ctx, lt) {
    const tT = ctx.__cue('tempo');
    const tA = ctx.__cue('adeus');
    sunsetPark(ctx, lt);
    const nod = lt > tT ? Math.max(0, Math.sin((lt - tT) * 5)) * 10 * Math.exp(-(lt - tT) * 0.8) : 0;
    ctx.save(); ctx.translate(0, nod);
    matheus(ctx, 370, { t: lt, face: lt > tT ? 'worried' : 'neutral', look: 1 });
    ctx.restore();
    mari(ctx, 710, { t: lt, face: 'sad', look: -1 });
    if (lt > tT - 1.1 && lt < tA - 0.6) K.speech(ctx, 700, 560, 640, 150, ['ME DÁ UM TEMPO?'], tT - 1.1, lt, ['#d94a6a'], 54);
    if (lt > tA - 0.3) {
      const a = pop(tA - 0.3, lt, 0.5);
      const bob = Math.sin(lt * 3) * 8;
      F.text(ctx, '?', 540, 520 + bob, { size: 230 * a, fill: '#ffffff', stroke: '#15113a', lw: 18 });
    }
    topTag(ctx, lt > tA - 0.3 ? 'COMEÇO OU ADEUS?' : 'ELA PEDIU TEMPO', lt, lt > tA - 0.3 ? tA - 0.3 : tT - 1.1, 240);
  },

  // ======== ESPERA: dias olhando o celular
  espera(ctx, lt, dur) {
    const tC = ctx.__cue('celular');
    const tS = ctx.__cue('silêncio');
    room(ctx, lt);
    matheus(ctx, 540, { t: lt, face: 'sad', look: 0, armR: 0.95, holdR: withPhone });
    chat(ctx, [], lt, { x: 190, y: 330, w: 700, h: 230, name: 'Mari' });
    // "digitando..." que nunca vira mensagem
    const typing = (lt > tC - 0.1) && ((lt * 0.55) % 1 < 0.7);
    if (typing) {
      F.rrect(ctx, 215, 450, 130, 56, 28, '#ffffff', INK, 4);
      for (let k = 0; k < 3; k++) {
        const up = Math.abs(Math.sin(lt * 6 - k * 0.8)) * 8;
        F.circle(ctx, 245 + k * 32, 478 - up, 7, '#8a84a8');
      }
    }
    // dias passando
    const d = Math.min(7, Math.floor(Math.max(0, lt - tC + 0.2) * 1.4));
    if (d > 0) { F.circle(ctx, 150, 700, 78, '#ffffff', INK, 6); F.text(ctx, 'DIA', 150, 680, { size: 34, fill: INK, font: F.F_BOLD }); F.text(ctx, String(d), 150, 722, { size: 56, fill: '#d94a6a', font: F.F_BOLD }); }
    topTag(ctx, lt > tS - 0.3 ? 'OU ELA ESCOLHEU O SILÊNCIO?' : 'ESPERANDO UMA RESPOSTA', lt, lt > tS - 0.3 ? tS - 0.3 : tC - 0.1, 260);
  },

  // ======== FIM: aberto
  fim(ctx, lt, dur) {
    const tS = ctx.__cue('sentia');
    const tR = ctx.__cue('resposta');
    sunsetPark(ctx, lt);
    const u = F.easeInOut((lt - tS) / 3.5);
    matheus(ctx, F.lerp(420, 640, u), { t: lt, face: 'neutral', look: 1, walk: u > 0 && u < 1 });
    kid(ctx, MARI, 150, FY - 20, 0.5, { t: lt, face: 'neutral', look: 1, seed: 1.3, alpha: 0.9 });
    if (lt > tR - 0.4) {
      const a = pop(tR - 0.4, lt, 0.6);
      ctx.save(); ctx.globalAlpha = a;
      F.text(ctx, 'ALÉM DA CAMA...', W / 2, 420, { size: 100, fill: '#ffffff', stroke: '#15113a', lw: 16 });
      ctx.restore();
    }
    topTag(ctx, lt > tR - 0.4 ? 'NEM TODA PERGUNTA TEM RESPOSTA' : 'ELE DISSE TUDO O QUE SENTIA', lt, lt > tR - 0.4 ? tR - 0.4 : tS - 0.1, 260);
  },
};

// ---- push-in de camera: zoom suave (3,5%) ao longo de cada cena
for (const id of Object.keys(render)) {
  const fn = render[id];
  render[id] = (ctx, lt, dur, D) => {
    const z = 1 + 0.05 * F.clamp(lt / Math.max(1, dur), 0, 1);
    ctx.save();
    ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    fn(ctx, lt, dur, D);
    ctx.restore();
  };
}

module.exports = { render, caption };
