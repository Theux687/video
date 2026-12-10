'use strict';
/**
 * src/scenes_hateyou.js
 * "Hate You" (Jungkook) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_hateyou');
const {
  INK, YEL, MARI, kid, headY,
  nightCity, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, brokenHeart,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Hate You';
const ARTIST = 'JUNGKOOK';

function bubbleDots(ctx, x, lt, t0) {
  F.circle(ctx, x, headY - 170, 16, '#ffffff', INK, 5);
  F.circle(ctx, x + 50, headY - 230, 24, '#ffffff', INK, 5);
}
function tears(ctx, lt, t0, xs) {
  if (lt < t0) return;
  xs.forEach((x, i) => {
    const ph = ((lt - t0) * 0.9 + i * 0.5) % 1;
    F.circle(ctx, x, headY + 100 + ph * 90, 8, '#7fc4ff', INK, 3);
  });
}

const render = {
  // 1) GANCHO
  gancho(ctx, lt) {
    const tO = ctx.__cue('odiar');
    const tD = ctx.__cue('dor');
    nightCity(ctx, lt, { lampX: 380, dim: 0.15 });
    matheus(ctx, 370, { t: lt, face: lt > tO ? 'worried' : 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: -1, alpha: 0.7 });
    brokenHeart(ctx, 540, 640, 90, lt, tD);
    titleLines(ctx, 'E SE ODIAR QUEM VOCÊ AMA', 'FOSSE MAIS FÁCIL?', lt);
  },

  // 2) MUSICA
  musica(ctx, lt) {
    const tT = ctx.__cue('tentar');
    nightCity(ctx, lt, { lampX: 160, dim: 0.12 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 131);
    matheus(ctx, 370, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'sad', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'TENTANDO ODIAR', lt, tT - 0.1, 400);
  },

  // 3) FIM DO NAMORO — adeus no meio da rua
  fim_namoro(ctx, lt) {
    const tT = ctx.__cue('terminaram');
    const tA = ctx.__cue('adeus');
    nightCity(ctx, lt, { lampX: 540, dim: 0.2 });
    matheus(ctx, 330, { t: lt, face: 'sad', look: 1 });
    const u = F.easeInOut((lt - tA) / 2.4);
    mari(ctx, F.lerp(750, 1180, u), { t: lt, face: 'sad', look: 1, walk: u > 0 && u < 1 });
    topTag(ctx, lt > tA - 0.1 ? 'SÓ UM ADEUS' : 'SEM CONVERSA', lt, lt > tA - 0.1 ? tA - 0.1 : tT - 0.1, 240);
  },

  // 4) DEFEITOS — lista dentro do balao
  defeitos(ctx, lt) {
    const tD = ctx.__cue('defeitos');
    const tT = ctx.__cue('teimosa');
    room(ctx, lt);
    matheus(ctx, 380, { t: lt, face: 'worried', look: 1 });
    if (lt > tD - 0.1) {
      bubbleDots(ctx, 450, lt, tD);
      thought(ctx, 680, 520, 640, 420, lt, tD - 0.1);
      const items = [[tD, 'BAGUNCEIRA', 0], [tT - 0.4, 'TEIMOSA', 1], [tT + 0.6, 'SEMPRE ATRASADA', 2]];
      for (const [t0, s, y] of items) {
        if (lt > t0) F.text(ctx, s, 680, 440 + y * 80, { size: 62 * pop(t0, lt), fill: '#d94a6a', stroke: INK, lw: 8 });
      }
    }
    topTag(ctx, 'LISTANDO OS DEFEITOS', lt, tD - 0.1, 240);
  },

  // 5) CULPA — queria um motivo
  culpa(ctx, lt) {
    const tI = ctx.__cue('imperdoável');
    const tM = ctx.__cue('motivo');
    nightCity(ctx, lt, { lampX: 700, dim: 0.28 });
    matheus(ctx, 400, { t: lt, face: 'worried', look: 1 });
    mari(ctx, 760, { t: lt, face: 'neutral', look: -1, alpha: 0.5 });
    if (lt > tI - 0.1) {
      bubbleDots(ctx, 450, lt, tI);
      thought(ctx, 680, 520, 600, 340, lt, tI - 0.1);
      F.text(ctx, '?!', 680, 520, { size: 150 * pop(tI - 0.1, lt), fill: '#d94a6a', stroke: INK, lw: 12 });
    }
    topTag(ctx, lt > tM ? 'ALGUM MOTIVO PARA ODIAR' : 'QUERIA QUE ELA ERRASSE', lt, lt > tM ? tM - 0.1 : tI - 0.1, 240);
  },

  // 6) FOTOS — a foto derruba o odio
  fotos(ctx, lt) {
    const tF = ctx.__cue('foto');
    const tD = ctx.__cue('desmoronava');
    room(ctx, lt);
    matheus(ctx, 380, {
      t: lt, face: lt > tD ? 'sad' : 'worried', look: 1, armR: 0.95,
      holdR: (c, hx, hy) => phone(c, hx + 8, hy, false),
    });
    if (lt > tF - 0.1) {
      const a = pop(tF - 0.1, lt);
      ctx.save(); ctx.translate(740, 640); ctx.rotate(-0.08); ctx.scale(a, a);
      F.rrect(ctx, -170, -210, 340, 400, 14, '#fdf6ec', INK, 7);
      ctx.save(); F.rrPath(ctx, -150, -190, 300, 300, 8); ctx.clip();
      F.skyGradient(ctx, '#f5dcb6', '#e9a8c2', -190, 110);
      kid(ctx, MARI, 0, 105, 0.5, { t: lt, face: 'happy', look: 0 });
      ctx.restore();
      ctx.restore();
    }
    if (lt > tD) brokenHeart(ctx, 760, 420, 70, lt, tD);
    topTag(ctx, 'UMA FOTO BASTOU', lt, tF - 0.1, 240);
  },

  // 7) VILA — nao havia culpada
  vila(ctx, lt) {
    const tV = ctx.__cue('vilã');
    const tA = ctx.__cue('amaram');
    nightCity(ctx, lt, { lampX: 540, dim: 0.1 });
    matheus(ctx, 330, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 750, { t: lt, face: 'sad', look: -1 });
    heartPop(ctx, 540, 720, 100, lt, tA);
    topTag(ctx, 'NÃO EXISTIA VILÃ', lt, tV - 0.1, 240);
  },

  // 8) ESCUDO — o odio era uma defesa
  escudo(ctx, lt) {
    const tE = ctx.__cue('escudo');
    const tS = ctx.__cue('saudade');
    room(ctx, lt);
    matheus(ctx, 540, { t: lt, face: lt > tS ? 'sad' : 'neutral', look: 0 });
    const a = lt < tE - 0.2 ? 0 : (lt < tS ? pop(tE - 0.2, lt) : F.clamp(1 - (lt - tS) / 0.9, 0, 1));
    if (a > 0.01) {
      ctx.save(); ctx.translate(540, 1050); ctx.scale(a, a);
      F.poly(ctx, [[-120, -130], [120, -130], [120, 30], [0, 160], [-120, 30]], '#b8bcc6', INK, 8);
      F.poly(ctx, [[-90, -100], [90, -100], [90, 20], [0, 125], [-90, 20]], '#8a8fa0');
      F.text(ctx, 'ÓDIO', 0, -20, { size: 60, fill: '#ffffff', stroke: INK, lw: 8 });
      ctx.restore();
    }
    if (lt > tS) heartPop(ctx, 540, 1050, 110, lt, tS + 0.2);
    topTag(ctx, lt > tS ? 'POR TRÁS: SAUDADE' : 'ODIAR ERA UM ESCUDO', lt, lt > tS ? tS - 0.1 : tE - 0.1, 240);
  },

  // 9) CHORO — carta e alivio
  choro(ctx, lt) {
    const tC = ctx.__cue('chorou');
    const tK = ctx.__cue('carta');
    const tA = ctx.__cue('alívio');
    room(ctx, lt);
    matheus(ctx, 380, { t: lt, face: lt > tA ? 'smile' : 'sad', look: 1 });
    if (lt < tA) tears(ctx, lt, tC, [345, 415]);
    if (lt > tK - 0.1) {
      const a = pop(tK - 0.1, lt);
      ctx.save(); ctx.translate(760, 900); ctx.rotate(-0.1); ctx.scale(a, a);
      F.rrect(ctx, -140, -100, 280, 200, 12, '#fdf6ec', INK, 7);
      for (let k = 0; k < 4; k++) F.line(ctx, -100, -50 + k * 30, 100 - (k === 3 ? 60 : 0), -50 + k * 30, '#b8bcc6', 6);
      ctx.restore();
    }
    if (lt > tA) floatingNotes(ctx, lt, 200, 900, 450, 900, 5, 133);
    topTag(ctx, lt > tA ? 'ALÍVIO' : 'DEIXOU A DOR VIR', lt, lt > tA ? tA - 0.1 : tC - 0.1, 240);
  },

  // 10) FIM — a dor prova que foi real
  fim(ctx, lt) {
    const tP = ctx.__cue('prova');
    const tC = ctx.__cue('curar');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 137);
    matheus(ctx, 540, { t: lt, face: lt > tC ? 'happy' : 'smile', look: 0 });
    heartPop(ctx, 540, 600, 100, lt, tP);
    if (lt > tC) floatingHearts(ctx, lt, 6, 139);
    topTag(ctx, lt > tC ? 'SENTIR PARA CURAR' : 'A DOR PROVA QUE FOI REAL', lt, lt > tC ? tC - 0.1 : tP - 0.1);
  },
};

module.exports = { render, caption };
