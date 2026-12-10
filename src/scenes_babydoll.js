'use strict';
/**
 * src/scenes_babydoll.js
 * "Babydoll" (Dominic Fike) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_babydoll');
const {
  FY, INK, YEL, S, MATHEUS, MARI, kid, headY,
  nightCity, sunsetPark, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, clockBadge, calendar,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Babydoll';
const ARTIST = 'DOMINIC FIKE';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

function globe(ctx, x, y, r, rot) {
  F.rrect(ctx, x - 14, y + r - 6, 28, 70, 8, '#7a4a2c', INK, 6);
  F.rrect(ctx, x - 70, y + r + 56, 140, 24, 10, '#7a4a2c', INK, 6);
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#4aa3e8'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  const blobs = [[0, -0.2, 0.55, 0.35], [1.6, 0.2, 0.45, 0.5], [3.1, -0.3, 0.5, 0.3], [4.6, 0.35, 0.4, 0.4]];
  for (const [a, py, rx, ry] of blobs) {
    const px = x + Math.sin(a + rot) * r * 0.8;
    const vis = Math.cos(a + rot);
    if (vis < -0.2) continue;
    ctx.beginPath(); ctx.ellipse(px, y + py * r, rx * r * (0.35 + 0.65 * Math.max(0, vis)), ry * r * 0.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#4fae5a'; ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.4, r * 0.3, r * 0.18, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
}
function globeHold(rot) {
  return (ctx, hx, hy) => globe(ctx, hx + 20, hy - 70, 62, rot);
}
function map(ctx, hx, hy) {
  ctx.save(); ctx.translate(hx + 10, hy - 50); ctx.rotate(-0.15);
  F.rrect(ctx, -70, -60, 140, 110, 6, '#f3e6c4', INK, 5);
  F.line(ctx, -50, -20, -10, 10, '#d9573b', 5); F.line(ctx, -10, 10, 40, -30, '#d9573b', 5);
  F.circle(ctx, 40, -30, 8, '#d9573b', INK, 3);
  ctx.restore();
}
function ringingPhone(ctx, x, y, lt, on) {
  const sh = on ? Math.sin(lt * 40) * 3 : 0;
  ctx.save(); ctx.translate(x + sh, y);
  F.rrect(ctx, -40, -80, 80, 130, 14, '#15121f', INK, 6);
  F.rrect(ctx, -30, -68, 60, 100, 8, on ? '#9fe3a8' : '#4d5470');
  if (on) F.text(ctx, 'MARI', 0, -22, { size: 26, fill: INK, font: F.F_BOLD });
  ctx.restore();
  if (on) for (let k = 0; k < 3; k++) {
    const ph = (lt * 1.4 + k * 0.33) % 1;
    ctx.save(); ctx.globalAlpha = 1 - ph; ctx.lineWidth = 6; ctx.strokeStyle = YEL; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y - 20, 70 + ph * 70, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke();
    ctx.restore();
  }
}
function radio(ctx, x, y, lt) {
  F.rrect(ctx, x - 150, y - 80, 300, 160, 20, '#8a5a3a', INK, 7);
  F.rrect(ctx, x - 125, y - 55, 190, 60, 8, '#f3e6c4', INK, 5);
  for (let k = 0; k < 9; k++) F.line(ctx, x - 115 + k * 20, y - 48, x - 115 + k * 20, y - 32 - (k % 2) * 8, INK, 3);
  const nx = x - 115 + (0.5 + 0.5 * Math.sin(lt * 1.8)) * 170;
  F.line(ctx, nx, y - 52, nx, y, '#d9573b', 6);
  F.circle(ctx, x + 100, y - 20, 30, '#2a2a35', INK, 5);
  F.circle(ctx, x + 100, y + 38, 18, '#2a2a35', INK, 4);
  for (let k = 0; k < 3; k++) {
    const ph = (lt * 1.1 + k * 0.4) % 1;
    ctx.save(); ctx.globalAlpha = 1 - ph; ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(x - 140, y - 100 - ph * 40);
    for (let s = 0; s < 8; s++) ctx.lineTo(x - 140 + s * 38, y - 100 - ph * 40 + (s % 2 ? -12 : 12));
    ctx.stroke(); ctx.restore();
  }
}
function plane(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  F.poly(ctx, [[-60, 0], [50, -14], [70, 0], [50, 14]], '#ffffff', INK, 6);
  F.poly(ctx, [[-10, -4], [-40, -50], [-24, -50], [20, -4]], '#d9d9e6', INK, 5);
  F.poly(ctx, [[-10, 4], [-40, 50], [-24, 50], [20, 4]], '#d9d9e6', INK, 5);
  ctx.restore();
}
function silhouette(ctx, x, gy, s, lt, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, gy + Math.sin(lt * 3 + x) * 4); ctx.scale(s, s);
  F.rrect(ctx, -52, -250, 104, 160, 30, '#2a2a35', INK, 6);
  F.rrect(ctx, -34, -110, 24, 110, 8, '#2a2a35', INK, 5);
  F.rrect(ctx, 10, -110, 24, 110, 8, '#2a2a35', INK, 5);
  F.circle(ctx, 0, -310, 62, '#2a2a35', INK, 6);
  ctx.restore();
}

const render = {
  gancho(ctx, lt) {
    const tE = ctx.__cue('esperasse');
    const tL = ctx.__cue('ligação');
    room(ctx, lt);
    clockBadge(ctx, '03:12');
    matheus(ctx, 380, { t: lt, face: lt > tL ? 'worried' : 'sad', look: 1 });
    mari(ctx, 900, { t: lt, face: 'neutral', look: 0, alpha: 0.28 });
    ringingPhone(ctx, 650, FY - 130, lt, lt > tL - 0.2);
    titleLines(ctx, 'E SE VOCÊ ESPERASSE', 'POR UMA LIGAÇÃO?', lt);
  },

  musica(ctx, lt) {
    const tS = ctx.__cue('superar');
    nightCity(ctx, lt, { lampX: 160, dim: 0.12 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 361);
    matheus(ctx, 370, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: 0, alpha: 0.8 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'NÃO CONSEGUIR SUPERAR', lt, tS - 0.1, 400);
  },

  mari(ctx, lt) {
    const tM = ctx.__cue('mapas');
    const tP = ctx.__cue('pequeno');
    F.skyGradient(ctx, '#7ec8f2', '#f2d9a8', 0, FY);
    for (let k = 0; k < 5; k++) {
      const x = (((k * 340 - lt * 120) % 1700) + 1700) % 1700 - 300;
      ctx.fillStyle = k % 2 ? '#6aa86a' : '#4f9560';
      ctx.beginPath(); ctx.ellipse(x, FY - 60, 260, 130 + (k % 3) * 40, 0, Math.PI, 0); ctx.fill();
    }
    F.rrect(ctx, 20, 360, 1040, 700, 30, 'rgba(0,0,0,0)', INK, 14);
    ctx.fillStyle = '#6b3f2a'; ctx.fillRect(0, FY - 20, W, H);
    F.rrect(ctx, 80, FY - 20, 920, 40, 10, '#8a5a3a', INK, 6);
    kid(ctx, MATHEUS, 300, FY, S * (lt > tP - 0.2 ? 0.8 : 0.95), { t: lt, face: lt > tP - 0.2 ? 'shy' : 'smile', look: 1 });
    mari(ctx, 760, { t: lt, face: 'happy', look: 0, armR: 1.2, holdR: map });
    topTag(ctx, lt > tP - 0.3 ? 'ELE SE SENTIU PEQUENO' : 'ELA ERA LIVRE', lt, lt > tP - 0.3 ? tP - 0.3 : tM - 0.6, 240);
  },

  globo(ctx, lt) {
    const tG = ctx.__cue('globo');
    const tD = ctx.__cue('data');
    room(ctx, lt);
    const spin = lt * 2.2;
    globe(ctx, 540, 1040, 150, spin);
    matheus(ctx, 220, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 860, { t: lt, face: 'laugh', look: -1 });
    calendar(ctx, 540, 560, lt, tD - 0.3);
    if (lt > tD) { ctx.save(); ctx.translate(540, 560); F.text(ctx, '?', 0, 20, { size: 120, fill: '#d94a6a', stroke: INK, lw: 10 }); ctx.restore(); }
    topTag(ctx, lt > tD - 0.3 ? 'NUNCA MARCOU A DATA' : 'UM DIA A GENTE RODA O MUNDO', lt, lt > tD - 0.3 ? tD - 0.3 : tG - 0.1, 240);
  },

  ligacao(ctx, lt) {
    const tM = ctx.__cue('madrugada');
    const tE = ctx.__cue('estação');
    room(ctx, lt);
    clockBadge(ctx, '03:12');
    if (lt < tE - 0.8) {
      ringingPhone(ctx, 700, FY - 120, lt, true);
      matheus(ctx, 380, { t: lt, face: 'happy', look: 1 });
    } else {
      radio(ctx, 700, FY - 150, lt);
      matheus(ctx, 380, { t: lt, face: 'sad', look: 1 });
    }
    topTag(ctx, lt > tE - 0.8 ? 'TROCANDO DE ESTAÇÃO' : 'ELA LIGAVA DE MADRUGADA', lt, lt > tE - 0.8 ? tE - 0.8 : tM - 0.1, 240);
  },

  alcance(ctx, lt) {
    const tA = ctx.__cue('alcance');
    const tT = ctx.__cue('telefone');
    nightCity(ctx, lt, { lampX: 200, dim: 0.22 });
    silhouette(ctx, 150, FY - 10, 0.9, lt, 0.9);
    silhouette(ctx, 300, FY - 10, 0.85, lt, 0.9);
    matheus(ctx, 640, { t: lt, face: 'sad', look: -1, armR: lt > tT - 0.6 ? 0.95 : 0.3, holdR: lt > tT - 0.6 ? withPhone : undefined });
    if (lt > tA - 0.9) K.speech(ctx, 300, 560, 640, 150, ['ELA É DEMAIS PRA VOCÊ.'], tA - 0.9, lt, ['#8a84a8'], 44);
    topTag(ctx, lt > tT - 0.6 ? 'O TELEFONE JUNTO DO PEITO' : 'FORA DO ALCANCE', lt, lt > tT - 0.6 ? tT - 0.6 : tA - 0.9, 240);
  },

  cidade(ctx, lt) {
    const tC = ctx.__cue('cidade');
    const tP = ctx.__cue('partir');
    room(ctx, lt);
    matheus(ctx, 400, { t: lt, face: lt > tP ? 'sad' : 'neutral', look: 1, armR: 1.25, holdR: withPhone });
    if (lt > tC - 0.3) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 700, 520, 560, 340, lt, tC - 0.3);
      ctx.save(); ctx.beginPath(); ctx.ellipse(700, 520, 200, 130, 0, 0, Math.PI * 2); ctx.clip();
      for (let k = 0; k < 6; k++) { ctx.fillStyle = ['#c9b4e8', '#a6d8f2', '#f2c9a8'][k % 3]; ctx.fillRect(540 + k * 55, 520 - 40 - (k % 4) * 30, 40, 160 + (k % 4) * 30); }
      ctx.restore();
    }
    if (lt > tP - 0.3) {
      const u = F.clamp((lt - (tP - 0.3)) / 2.2, 0, 1);
      plane(ctx, F.lerp(200, 980, u), 250 - u * 60, 1.1);
    }
    topTag(ctx, lt > tP - 0.3 ? 'ELA SEMPRE IA PARTIR' : 'UMA NOVA CIDADE', lt, lt > tP - 0.3 ? tP - 0.3 : tC - 0.3, 240);
  },

  parado(ctx, lt) {
    const tP = ctx.__cue('parado');
    const tG = ctx.__cue('girando');
    nightCity(ctx, lt, { lampX: 500, dim: 0.28 });
    globe(ctx, 760, 700, 170, lt * 1.6);
    matheus(ctx, 330, { t: lt, face: 'sad', look: 1, armR: 0.95, holdR: withPhone });
    topTag(ctx, lt > tG - 0.4 ? 'O MUNDO SEGUIA GIRANDO' : 'PARADO, ESPERANDO', lt, lt > tG - 0.4 ? tG - 0.4 : tP - 0.1, 240);
  },

  decisao(ctx, lt) {
    const tV = ctx.__cue('virou');
    const tD = ctx.__cue('destino');
    pastelSky(ctx, lt);
    F.rrect(ctx, 600, FY - 24, 330, 26, 8, '#8a5a3a', INK, 5);
    const flip = F.clamp((lt - tV) / 0.4, 0, 1);
    F.rrect(ctx, 650, FY - 24 - 60 * (1 - flip) - 6, 120, 60 * (1 - flip) + 6, 8, flip > 0.9 ? '#15121f' : '#9fb7ff', INK, 5);
    matheus(ctx, 360, { t: lt, face: lt > tD ? 'smile' : 'neutral', look: 1, armR: 1.1, holdR: globeHold(lt * 1.5) });
    if (lt > tD) heartPop(ctx, 360, 620, 70, lt, tD);
    topTag(ctx, lt > tD - 0.3 ? 'UM DESTINO SÓ DELE' : 'CELULAR PARA BAIXO', lt, lt > tD - 0.3 ? tD - 0.3 : tV - 0.1, 240);
  },

  fim(ctx, lt) {
    const tE = ctx.__cue('esperar');
    const tF = ctx.__cue('frente');
    sunsetPark(ctx, lt);
    F.circle(ctx, 840, 300, 90, '#ffd24a', INK, 7);
    const u = F.easeInOut((lt - tF + 0.6) / 3.4);
    matheus(ctx, F.lerp(300, 720, u), { t: lt, face: lt > tF ? 'smile' : 'neutral', look: 1, walk: u > 0 && u < 1 });
    floatingNotes(ctx, lt, 160, 920, 450, 900, 5, 363);
    topTag(ctx, lt > tF - 0.5 ? 'SEGUIR EM FRENTE LEVA A ALGUM LUGAR' : 'ESPERAR NÃO LEVA A LUGAR NENHUM', lt, lt > tF - 0.5 ? tF - 0.5 : tE - 0.1, 240);
  },
};

module.exports = { render, caption };
