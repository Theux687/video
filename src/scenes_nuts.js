'use strict';
/**
 * src/scenes_nuts.js
 * "nuts" (Lil Peep feat. rainy bear) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_nuts');
const {
  FY, INK, YEL, S, MATHEUS, MARI, kid,
  nightCity, sunsetPark, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, clockBadge, calendar,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { W } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'nuts';
const ARTIST = 'LIL PEEP';
const CAR = '#d9573b';

function carSide(ctx, x, lights) {
  const y = FY;
  if (lights) {
    ctx.fillStyle = 'rgba(255,243,176,0.22)';
    ctx.beginPath(); ctx.moveTo(x + 210, y - 40); ctx.lineTo(x + 620, y - 150); ctx.lineTo(x + 620, y + 70); ctx.closePath(); ctx.fill();
  }
  F.rrect(ctx, x - 230, y - 120, 460, 120, 40, CAR, INK, 8);
  F.poly(ctx, [[x - 130, y - 120], [x - 80, y - 200], [x + 90, y - 200], [x + 140, y - 120]], CAR, INK, 8);
  F.poly(ctx, [[x - 105, y - 125], [x - 68, y - 188], [x + 78, y - 188], [x + 118, y - 125]], '#a6d8f2', INK, 5);
  F.line(ctx, x + 6, y - 188, x + 6, y - 125, INK, 5);
  F.circle(ctx, x + 222, y - 70, 14, '#fff3b0', INK, 4);
  for (const wx of [x - 130, x + 130]) {
    F.circle(ctx, wx, y + 6, 48, '#2a2a35', INK, 6);
    F.circle(ctx, wx, y + 6, 20, '#b8bcc6', INK, 4);
  }
}
// carro aberto: personagens sentados (so a parte de cima aparece) com a estrada passando
function driveScene(ctx, lt, faceM, faceMa) {
  nightCity(ctx, lt, { scroll: lt * 520, lamp: true, lampX: 900, dim: 0.05 });
  for (const [mx, wy] of [[430, FY + 150], [650, FY + 150]]) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, FY - 30); ctx.clip();
    kid(ctx, mx === 430 ? MATHEUS : MARI, mx, wy, S, { t: lt, face: mx === 430 ? faceM : faceMa, look: 1, seed: mx === 430 ? 0 : 1.3 });
    ctx.restore();
  }
  F.rrect(ctx, 250, FY - 40, 640, 200, 56, CAR, INK, 8);
  F.line(ctx, 330, FY + 60, 810, FY + 60, '#a83d28', 6);
  for (const wx of [380, 760]) {
    F.circle(ctx, wx, FY + 150, 62, '#2a2a35', INK, 7);
    F.circle(ctx, wx, FY + 150, 26, '#b8bcc6', INK, 5);
  }
  ctx.fillStyle = 'rgba(255,243,176,0.2)';
  ctx.beginPath(); ctx.moveTo(880, FY + 20); ctx.lineTo(1080, FY - 70); ctx.lineTo(1080, FY + 120); ctx.closePath(); ctx.fill();
  for (let k = 0; k < 5; k++) {
    const x = (((k * 260 - lt * 900) % 1300) + 1300) % 1300 - 100;
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(x, FY + 230 + (k % 2) * 40, 160, 8);
  }
}

const render = {
  gancho(ctx, lt) {
    const tO = ctx.__cue('olhasse');
    const tF = ctx.__cue('fugir');
    nightCity(ctx, lt, { lampX: 380, dim: 0.1 });
    matheus(ctx, 370, { t: lt, face: lt > tO ? 'smile' : 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tO ? 'smile' : 'sad', look: -1 });
    heartPop(ctx, 540, 640, 90, lt, tF);
    titleLines(ctx, 'E SE VOCÊS DOIS SÓ', 'PRECISASSEM FUGIR?', lt);
  },

  musica(ctx, lt) {
    const tE = ctx.__cue('escapar');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 201);
    matheus(ctx, 370, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'ESCAPAR DA ROTINA', lt, tE - 0.1, 400);
  },

  rotina(ctx, lt) {
    const tP = ctx.__cue('presos');
    const tZ = ctx.__cue('prazos');
    room(ctx, lt);
    clockBadge(ctx, '08:45');
    matheus(ctx, 370, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: -1 });
    calendar(ctx, 800, 640, lt, tZ - 0.1);
    topTag(ctx, 'A MESMA ROTINA', lt, tP - 0.1, 240);
  },

  olhar(ctx, lt) {
    const tO = ctx.__cue('olhos');
    const tS = ctx.__cue('sair');
    nightCity(ctx, lt, { lampX: 540, dim: 0.12 });
    matheus(ctx, 370, { t: lt, face: lt > tS ? 'smile' : 'neutral', look: 1 });
    mari(ctx, 710, { t: lt, face: 'smile', look: -1 });
    if (lt > tO - 1.4) K.speech(ctx, 700, 560, 640, 150, ['VOCÊ TAMBÉM QUER SAIR.'], tO - 1.4, lt, ['#d94a6a'], 46);
    topTag(ctx, 'ELA PERCEBEU', lt, tO - 0.1, 240);
  },

  carro(ctx, lt) {
    const tC = ctx.__cue('carro');
    const tD = ctx.__cue('cidade');
    nightCity(ctx, lt, { lampX: 200, dim: 0.1 });
    const w = F.easeInOut((lt - tC + 0.2) / 1.3);
    const go = F.easeInOut((lt - tD) / 1.4);
    carSide(ctx, 760 + go * 700, lt > tC);
    const a = 1 - F.clamp((lt - (tC + 0.9)) / 0.4, 0, 1);
    if (a > 0) {
      matheus(ctx, F.lerp(150, 470, w), { t: lt, face: 'happy', look: 1, walk: w > 0 && w < 1, alpha: a });
      mari(ctx, F.lerp(-60, 330, w), { t: lt, face: 'happy', look: 1, walk: w > 0 && w < 1, alpha: a });
    }
    topTag(ctx, 'SEM PLANEJAR NADA', lt, tC - 0.1, 240);
  },

  estrada(ctx, lt) {
    const tE = ctx.__cue('estrada');
    const tP = ctx.__cue('problemas');
    driveScene(ctx, lt, 'laugh', 'happy');
    floatingNotes(ctx, lt, 160, 900, 500, 900, 6, 203);
    topTag(ctx, lt > tP ? 'OS PROBLEMAS FICARAM PEQUENOS' : 'ESTRADA VAZIA', lt, lt > tP ? tP - 0.1 : tE - 0.1, 240);
  },

  mirante(ctx, lt) {
    const tM = ctx.__cue('mirante');
    const tD = ctx.__cue('distante');
    nightCity(ctx, lt, { lampX: 900, dim: 0.05 });
    floatingHearts(ctx, lt, 5, 205);
    matheus(ctx, 400, { t: lt, face: 'laugh', look: 1 });
    mari(ctx, 680, { t: lt, face: 'laugh', look: -1 });
    topTag(ctx, lt > tD ? 'A CIDADE LÁ EMBAIXO' : 'UM MIRANTE', lt, lt > tD ? tD - 0.1 : tM - 0.1, 240);
  },

  verdade(ctx, lt) {
    const tA = ctx.__cue('alívio');
    const tM = ctx.__cue('mudar');
    pastelSky(ctx, lt);
    matheus(ctx, 400, { t: lt, face: lt > tM ? 'neutral' : 'smile', look: 1 });
    mari(ctx, 700, { t: lt, face: 'smile', look: -1 });
    if (lt > tA - 0.1) {
      F.circle(ctx, 450, 900, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, 840, 24, '#ffffff', INK, 5);
      thought(ctx, 640, 600, 540, 320, lt, tA - 0.1);
      F.text(ctx, lt > tM ? 'MUDAR?' : 'ALÍVIO', 640, 600, { size: 100 * pop(lt > tM ? tM - 0.1 : tA - 0.1, lt), fill: YEL, stroke: INK, lw: 12 });
    }
    topTag(ctx, 'FUGIR É ALÍVIO', lt, tA - 0.1);
  },

  conversa(ctx, lt) {
    const tL = ctx.__cue('largar');
    const tV = ctx.__cue('leve');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 4, 207);
    matheus(ctx, 390, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 700, { t: lt, face: 'smile', look: -1 });
    if (lt > tV - 0.3) K.speech(ctx, 540, 560, 640, 140, ['UMA VIDA MAIS LEVE.'], tV - 0.3, lt, ['#3b82f6'], 50);
    topTag(ctx, 'LARGAR O QUE PESA', lt, tL - 0.1, 240);
  },

  fim(ctx, lt) {
    const tN = ctx.__cue('noite');
    const tR = ctx.__cue('rumo');
    sunsetPark(ctx, lt);
    matheus(ctx, 390, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 700, { t: lt, face: 'happy', look: -1 });
    heartPop(ctx, 545, 640, 90, lt, tR);
    topTag(ctx, lt > tR - 0.8 ? 'AJUSTAR O RUMO' : 'FUGIR UMA NOITE FAZ BEM', lt, lt > tR - 0.8 ? tR - 0.8 : tN - 0.1);
  },
};

module.exports = { render, caption };
