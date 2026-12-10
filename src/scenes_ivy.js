'use strict';
/**
 * src/scenes_ivy.js
 * "Ivy" (Frank Ocean) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_ivy');
const {
  FY, INK, YEL, MARI, kid, headY,
  nightCity, sunsetPark, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Ivy';
const ARTIST = 'FRANK OCEAN';

// muro de tijolos + hera. cover: 0..1 (quanto da hera aparece). reveal: 0..1 abre uma janela nas iniciais.
const INI = { x: 690, y: 860 };
function wall(ctx, cover, reveal, lt, showInitials) {
  F.rrect(ctx, 40, 520, W - 80, FY - 520 + 40, 10, '#b25f46', INK, 8);
  ctx.strokeStyle = 'rgba(60,25,20,0.45)'; ctx.lineWidth = 3;
  for (let r = 0; r < 12; r++) {
    const y = 560 + r * 62;
    ctx.beginPath(); ctx.moveTo(48, y); ctx.lineTo(W - 48, y); ctx.stroke();
    for (let c = 0; c < 9; c++) {
      const x = 48 + c * 120 + (r % 2) * 60;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 62); ctx.stroke();
    }
  }
  if (showInitials) {
    F.text(ctx, 'M + M', INI.x, INI.y, { size: 70, fill: '#5a2a20', stroke: '#e9c4b0', lw: 4 });
    F.heart(ctx, INI.x, INI.y + 70, 46, '#7a2e3a', '#5a2a20', 3);
  }
  const N = 260;
  for (let k = 0; k < N; k++) {
    if (k / N > cover) continue;
    const x = 80 + F.hash(k * 3) * 920;
    const y = 540 + F.hash(k * 3 + 1) * 740;
    const dx = x - INI.x, dy = y - INI.y;
    if (reveal > 0 && dx * dx + dy * dy < (170 * reveal) * (170 * reveal)) continue;
    const sway = Math.sin(lt * 1.6 + k) * 0.12;
    ctx.save(); ctx.translate(x, y); ctx.rotate(F.hash(k * 3 + 2) * 6.28 + sway);
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = k % 3 ? '#3f8f4e' : '#2e7a40'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#17391f'; ctx.stroke();
    ctx.restore();
  }
}
function ground(ctx) {
  ctx.fillStyle = '#6aaf5a'; ctx.fillRect(0, FY - 20, W, H - FY + 20);
  ctx.fillStyle = '#8bc46d'; ctx.fillRect(0, FY - 20, W, 12);
}

const render = {
  gancho(ctx, lt) {
    const tP = ctx.__cue('primeiro');
    const tL = ctx.__cue('lembrança');
    pastelSky(ctx, lt);
    matheus(ctx, 400, { t: lt, face: lt > tL ? 'shy' : 'neutral', look: 1 });
    if (lt > tL - 0.3) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 690, 520, 560, 340, lt, tL - 0.3);
      ctx.save(); ctx.beginPath(); ctx.ellipse(690, 520, 200, 130, 0, 0, Math.PI * 2); ctx.clip();
      kid(ctx, MARI, 690, 700, 0.5, { t: lt, face: 'happy', look: 0 });
      ctx.restore();
    }
    titleLines(ctx, 'E SE O SEU PRIMEIRO AMOR', 'AINDA APARECESSE?', lt);
  },

  musica(ctx, lt) {
    const tJ = ctx.__cue('juventude');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 321);
    matheus(ctx, 540, { t: lt, face: 'smile', look: 0 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'SAUDADE DOCE E AMARGA', lt, tJ - 0.1, 400);
  },

  verao(ctx, lt) {
    const tV = ctx.__cue('verão');
    const tG = ctx.__cue('grama');
    sunsetPark(ctx, lt);
    matheus(ctx, 400, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 680, { t: lt, face: 'happy', look: -1 });
    floatingHearts(ctx, lt, 4, 323);
    topTag(ctx, lt > tG - 0.2 ? 'TARDES NA GRAMA' : 'VERÃO DOS 17 ANOS', lt, lt > tG - 0.2 ? tG - 0.2 : tV - 0.1, 240);
  },

  muro(ctx, lt) {
    const tM = ctx.__cue('muro');
    const tS = ctx.__cue('sempre');
    pastelSky(ctx, lt);
    wall(ctx, 0, 0, lt, lt > tM + 0.6);
    ground(ctx);
    matheus(ctx, 330, { t: lt, face: 'happy', look: 1, armR: 1.6 });
    mari(ctx, 880, { t: lt, face: 'laugh', look: -1 });
    if (lt > tS - 0.3) heartPop(ctx, 540, 600, 90, lt, tS - 0.3);
    topTag(ctx, lt > tS - 0.3 ? 'PARA SEMPRE?' : 'AS INICIAIS NO MURO', lt, lt > tS - 0.3 ? tS - 0.3 : tM - 0.1, 240);
  },

  desbotou(ctx, lt) {
    const tD = ctx.__cue('desbotando');
    const tC = ctx.__cue('culpa');
    pastelSky(ctx, lt);
    const u = F.easeInOut((lt - tD + 0.6) / 2.4);
    matheus(ctx, F.lerp(440, 250, u), { t: lt, face: 'sad', look: 1, walk: u > 0 && u < 1 });
    mari(ctx, F.lerp(640, 850, u), { t: lt, face: 'smile', look: 1, walk: u > 0 && u < 1, alpha: 1 - 0.5 * u });
    topTag(ctx, lt > tC - 0.2 ? 'SEM BRIGA, SEM CULPA' : 'O AMOR FOI DESBOTANDO', lt, lt > tC - 0.2 ? tC - 0.2 : tD - 0.1, 240);
  },

  anos(ctx, lt) {
    const tV = ctx.__cue('voltou');
    const tH = ctx.__cue('hera');
    pastelSky(ctx, lt);
    wall(ctx, F.clamp((lt - tV) / 2.0, 0.55, 1), 0, lt, false);
    ground(ctx);
    const u = F.easeInOut((lt - 0.1) / 1.6);
    matheus(ctx, F.lerp(120, 330, u), { t: lt, face: 'neutral', look: 1, walk: u > 0 && u < 1 });
    topTag(ctx, lt > tH - 0.2 ? 'COBERTO POR UMA HERA' : 'ANOS DEPOIS', lt, lt > tH - 0.2 ? tH - 0.2 : 0.3, 240);
  },

  folhas(ctx, lt) {
    const tF = ctx.__cue('folhas');
    const tI = ctx.__cue('iniciais');
    pastelSky(ctx, lt);
    const rev = F.easeInOut((lt - tF) / 1.2);
    wall(ctx, 1, rev, lt, true);
    ground(ctx);
    matheus(ctx, 470, { t: lt, face: lt > tI ? 'sad' : 'neutral', look: 1, armR: 1.55 });
    topTag(ctx, lt > tI - 0.3 ? 'AS INICIAIS AINDA ESTAVAM LÁ' : 'AFASTOU AS FOLHAS', lt, lt > tI - 0.3 ? tI - 0.3 : tF - 0.1, 240);
  },

  carinho(ctx, lt) {
    const tR = ctx.__cue('raiva');
    const tC = ctx.__cue('carinho');
    nightCity(ctx, lt, { lampX: 700, dim: 0.1 });
    matheus(ctx, 540, { t: lt, face: lt > tC ? 'shy' : 'neutral', look: 0 });
    if (lt > tC - 0.2) {
      const beat = 1 + Math.abs(Math.sin(lt * 3.5)) * 0.08;
      ctx.save(); ctx.translate(540, FY - 170); ctx.scale(beat * pop(tC - 0.2, lt), beat * pop(tC - 0.2, lt));
      F.heart(ctx, 0, 0, 90, '#ffb347', INK, 6);
      ctx.restore();
    }
    topTag(ctx, lt > tC - 0.3 ? 'UM CARINHO QUENTE' : 'NÃO VEIO RAIVA', lt, lt > tC - 0.3 ? tC - 0.3 : tR - 0.1, 240);
  },

  aceitou(ctx, lt) {
    const tS = ctx.__cue('suspiro');
    const tM = ctx.__cue('melhor');
    sunsetPark(ctx, lt);
    matheus(ctx, 540, { t: lt, face: lt > tS ? 'smile' : 'neutral', look: 0 });
    if (lt > tS) floatingNotes(ctx, lt, 200, 880, 450, 900, 4, 325);
    if (lt > tM) floatingHearts(ctx, lt, 5, 327);
    topTag(ctx, lt > tM - 0.3 ? 'ELA O DEIXOU MELHOR' : 'ELE SORRIU', lt, lt > tM - 0.3 ? tM - 0.3 : tS - 0.1, 240);
  },

  fim(ctx, lt) {
    const tH = ctx.__cue('hera');
    const tB = ctx.__cue('bonito');
    pastelSky(ctx, lt);
    wall(ctx, 1, 0.35, lt, true);
    ground(ctx);
    const u = F.easeInOut((lt - tB) / 2.4);
    matheus(ctx, F.lerp(450, 160, u), { t: lt, face: 'smile', look: u > 0 ? -1 : 1, walk: u > 0 && u < 1 });
    topTag(ctx, lt > tB - 0.3 ? 'E ESTÁ TUDO BEM' : 'A HERA COBRE, MAS NÃO APAGA', lt, lt > tB - 0.3 ? tB - 0.3 : tH - 0.1);
  },
};

module.exports = { render, caption };
