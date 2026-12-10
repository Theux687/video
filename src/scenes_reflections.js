'use strict';
/**
 * src/scenes_reflections.js
 * "Reflections" (The Neighbourhood) — protagonista: Matheus (src/chibi.js).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_reflections');
const {
  FY, INK, YEL, S, MATHEUS, kid, headY,
  nightCity, sunsetPark, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, chat,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Reflections';
const ARTIST = 'THE NEIGHBOURHOOD';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

function guitar(ctx, hx, hy) {
  ctx.save(); ctx.translate(hx + 10, hy - 20); ctx.rotate(-0.9);
  F.rrect(ctx, -12, -150, 24, 150, 6, '#7a4a2c', INK, 5);
  ctx.beginPath(); ctx.ellipse(0, 40, 50, 62, 0, 0, Math.PI * 2); ctx.fillStyle = '#d99a4e'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  F.circle(ctx, 0, 40, 16, '#3a2a1e', INK, 4);
  ctx.restore();
}
function silhouette(ctx, x, gy, s, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, gy); ctx.scale(s, s);
  F.rrect(ctx, -52, -250, 104, 160, 30, '#2a2a35', INK, 6);
  F.circle(ctx, 0, -310, 62, '#2a2a35', INK, 6);
  ctx.restore();
}

const render = {
  gancho(ctx, lt) {
    const tA = ctx.__cue('agradar');
    const tR = ctx.__cue('reflexo');
    room(ctx, lt);
    matheus(ctx, 370, { t: lt, face: lt > tR ? 'worried' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    heartPop(ctx, 540, 640, 90, lt, tA);
    titleLines(ctx, 'E SE DE TANTO AGRADAR', 'VOCÊ SE PERDESSE?', lt);
  },

  musica(ctx, lt) {
    const tO = ctx.__cue('olhos');
    nightCity(ctx, lt, { lampX: 160, dim: 0.14 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 301);
    matheus(ctx, 370, { t: lt, face: 'sad', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: 0, armR: 0.95, holdR: withPhone });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'SE PROCURANDO NOS OLHOS DELA', lt, tO - 0.1, 400);
  },

  comeco(ctx, lt) {
    const tM = ctx.__cue('mudar');
    const tA = ctx.__cue('amigos');
    sunsetPark(ctx, lt);
    const fade = 1 - F.clamp((lt - tA) / 1.4, 0, 1);
    silhouette(ctx, 130, FY - 10, 0.8, 0.8 * fade);
    silhouette(ctx, 250, FY - 10, 0.8, 0.8 * fade);
    matheus(ctx, 500, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 820, { t: lt, face: 'neutral', look: -1 });
    floatingHearts(ctx, lt, 4, 303);
    topTag(ctx, lt > tA - 0.2 ? 'PERDEU OS AMIGOS' : 'ELE MUDOU POR ELA', lt, lt > tA - 0.2 ? tA - 0.2 : tM - 0.1, 240);
  },

  mensagens(ctx, lt) {
    const tO = ctx.__cue('ok');
    const tB = ctx.__cue('obrigação');
    room(ctx, lt);
    matheus(ctx, 540, { t: lt, face: 'sad', look: 0, armR: 0.95, holdR: withPhone });
    chat(ctx, [
      { t0: 0.3, side: 'me', text: 'Bom dia, amor' },
      { t0: tO - 0.1, side: 'her', text: 'ok' },
    ], lt, { x: 230, y: 330, w: 620, h: 300, name: 'Mari' });
    topTag(ctx, lt > tB - 0.5 ? 'POR OBRIGAÇÃO' : 'SÓ RECEBIA "OK"', lt, lt > tB - 0.5 ? tB - 0.5 : 0.3, 240);
  },

  onde(ctx, lt) {
    const tO = ctx.__cue('onde');
    const tS = ctx.__cue('silêncio');
    nightCity(ctx, lt, { lampX: 700, dim: 0.35 });
    matheus(ctx, 380, { t: lt, face: 'sad', look: 1, armR: 0.95, holdR: withPhone });
    mari(ctx, 850, { t: lt, face: 'neutral', look: 1, alpha: 0.3 });
    if (lt > tO - 0.9) K.speech(ctx, 600, 560, 640, 150, ['ONDE VOCÊ ESTÁ?'], tO - 0.9, lt, ['#8a84a8'], 54);
    topTag(ctx, lt > tS ? 'SÓ SILÊNCIO' : 'ELE PRECISAVA DELA', lt, lt > tS ? tS - 0.1 : 0.3, 240);
  },

  espelho(ctx, lt) {
    const tE = ctx.__cue('espelho');
    const tO = ctx.__cue('olhar');
    room(ctx, lt);
    F.rrect(ctx, 560, 300, 420, 700, 24, '#b8d0e8', INK, 10);
    ctx.save(); F.rrPath(ctx, 572, 312, 396, 676, 16); ctx.clip();
    ctx.globalAlpha = 0.55;
    kid(ctx, MATHEUS, 770, 960, 0.78, { t: lt, face: 'sad', look: 0, seed: 0.7 });
    ctx.restore();
    matheus(ctx, 330, { t: lt, face: 'sad', look: 1 });
    topTag(ctx, lt > tO - 0.3 ? 'O OLHAR APAGADO' : 'NÃO SE RECONHECEU', lt, lt > tO - 0.3 ? tO - 0.3 : tE - 0.1, 240);
  },

  lembra(ctx, lt) {
    const tV = ctx.__cue('violão');
    const tS = ctx.__cue('sonhos');
    room(ctx, lt);
    matheus(ctx, 400, { t: lt, face: 'smile', look: 1 });
    if (lt > tV - 0.4) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 680, 520, 580, 340, lt, tV - 0.4);
      ctx.save(); ctx.translate(680, 560); ctx.scale(0.8 * pop(tV - 0.2, lt), 0.8 * pop(tV - 0.2, lt)); guitar(ctx, 0, 0); ctx.restore();
    }
    if (lt > tS) floatingNotes(ctx, lt, 520, 840, 360, 620, 4, 305);
    topTag(ctx, 'QUEM ELE ERA ANTES', lt, tV - 0.4, 240);
  },

  decisao(ctx, lt) {
    const tT = ctx.__cue('tocar');
    const tN = ctx.__cue('nele');
    sunsetPark(ctx, lt);
    matheus(ctx, 540, { t: lt, face: 'happy', look: 0, armR: 0.9, holdR: guitar });
    floatingNotes(ctx, lt, 200, 880, 450, 900, 6, 307);
    heartPop(ctx, 540, 600, 90, lt, tN);
    topTag(ctx, lt > tN - 0.3 ? 'O AMOR ESTAVA NELE' : 'VOLTOU A TOCAR', lt, lt > tN - 0.3 ? tN - 0.3 : tT - 0.8, 240);
  },

  conversa(ctx, lt) {
    const tE = ctx.__cue('enxergasse');
    const tA = ctx.__cue('apagar');
    nightCity(ctx, lt, { lampX: 540, dim: 0.15 });
    matheus(ctx, 370, { t: lt, face: 'neutral', look: 1 });
    mari(ctx, 710, { t: lt, face: 'worried', look: -1 });
    if (lt > tA - 1.5) K.speech(ctx, 400, 560, 800, 150, ['NÃO VOU ME APAGAR MAIS.'], tA - 1.5, lt, ['#3b82f6'], 50);
    topTag(ctx, 'ELE SE POSICIONOU', lt, tE - 0.1, 240);
  },

  fim(ctx, lt) {
    const tR = ctx.__cue('reflexo');
    const tO = ctx.__cue('olhe');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 309);
    matheus(ctx, 540, { t: lt, face: 'happy', look: 0, armR: 0.9, holdR: guitar });
    if (lt > tO) floatingHearts(ctx, lt, 6, 311);
    topTag(ctx, lt > tO ? 'ALGUÉM QUE OLHE DE VOLTA' : 'INTEIRO, SEM VIRAR REFLEXO', lt, lt > tO ? tO - 0.1 : tR - 0.1);
  },
};

module.exports = { render, caption };
