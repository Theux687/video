'use strict';
/**
 * src/scenes_firsttime.js
 * "For the First Time" (Mac DeMarco) — mesmo estilo dos anteriores (src/chibi.js).
 * render[id](ctx, lt, dur, D): D = src/flat.js ; ctx.__cue(palavra[, n]) = tempo (s).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_firsttime');
const {
  GY, FY, INK, YEL, MARI, kid, matheus, mari, headY,
  nightCity, sunsetPark, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, floatingHearts, phone, calendar, hourglass,
  flowers, chat, makeCaption, thought, sparkle,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'For the First Time';
const ARTIST = 'MAC DEMARCO';

// ---------------------------------------------------------------------------
// Pecas desta historia
// ---------------------------------------------------------------------------
function suitcase(ctx, hx, hy) {
  F.line(ctx, hx - 14, hy + 8, hx - 14, hy - 6, INK, 6);
  F.line(ctx, hx + 14, hy + 8, hx + 14, hy - 6, INK, 6);
  F.line(ctx, hx - 14, hy - 6, hx + 14, hy - 6, INK, 6);
  F.rrect(ctx, hx - 42, hy + 6, 84, 66, 10, '#d9573b', INK, 5);
  F.line(ctx, hx - 42, hy + 38, hx + 42, hy + 38, '#a83d28', 5);
}
function bus(ctx, cx, bottom, lt) {
  const w = 520, h = 330, x = cx - w / 2, y = bottom - h;
  F.rrect(ctx, x, y, w, h, 40, '#f2b632', INK, 7);
  F.rrect(ctx, x + 20, y + 30, w - 40, 120, 18, '#a6d8f2', INK, 5);
  for (let k = 1; k < 4; k++) F.line(ctx, x + 20 + k * ((w - 40) / 4), y + 30, x + 20 + k * ((w - 40) / 4), y + 150, INK, 5);
  F.rrect(ctx, x + 20, y + 190, 130, 130, 14, '#a6d8f2', INK, 5);
  F.rrect(ctx, x, y + 170, w, 14, 0, '#d9573b', INK, 4);
  for (const wx of [x + 130, x + w - 130]) {
    F.circle(ctx, wx, bottom - 6, 50, '#2a2a35', INK, 6);
    F.circle(ctx, wx, bottom - 6, 20, '#b8bcc6', INK, 4);
  }
  F.circle(ctx, x + w - 24, y + 240, 14, '#fff3b0', INK, 4);
}
function splitScreen(ctx, lt) {
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
  room(ctx, lt);
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
  ctx.translate(270, 0); nightCity(ctx, lt, { lampX: 600, dim: 0.1 });
  ctx.restore();
  F.rrect(ctx, W / 2 - 8, 0, 16, H, 0, '#ffffff');
  F.line(ctx, W / 2 - 8, 0, W / 2 - 8, H, INK, 4);
  F.line(ctx, W / 2 + 8, 0, W / 2 + 8, H, INK, 4);
}
function qMark(ctx, x, y, size) {
  F.text(ctx, '?', x, y, { size, fill: '#d94a6a', stroke: INK, lw: 10 });
}

// ---------------------------------------------------------------------------
const render = {
  // 1) GANCHO — o casal junto, coracao ao "rever"
  gancho(ctx, lt) {
    const tR = ctx.__cue('rever');
    const tP = ctx.__cue('primeira');
    nightCity(ctx, lt, { lampX: 380, dim: 0.08 });
    matheus(ctx, 370, { t: lt, face: lt > tR ? 'smile' : 'neutral', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tP ? 'happy' : 'smile', look: -1 });
    heartPop(ctx, 540, 640, 100, lt, tP);
    titleLines(ctx, 'E SE REVER QUEM VOCÊ AMA', 'FOSSE COMO A PRIMEIRA VEZ?', lt);
  },

  // 2) MUSICA — cartao da musica
  musica(ctx, lt) {
    const tS = ctx.__cue('saudade');
    const tL = ctx.__cue('longe');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 51);
    matheus(ctx, 370, { t: lt, face: lt > tL ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tS ? 'sad' : 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'SAUDADE DE QUEM ESTÁ LONGE', lt, tS - 0.1, 400);
  },

  // 3) PARTIDA — rodoviaria: mala, abraco, promessa
  partida(ctx, lt) {
    const tT = ctx.__cue('trabalho');
    const tM = ctx.__cue('mala');
    const tP = ctx.__cue('prometeu');
    nightCity(ctx, lt, { lampX: 200, dim: 0.1 });
    bus(ctx, 930, FY + 10, lt);
    const u = F.easeInOut((lt - tP - 0.3) / 1.8);
    const hug = lt > tM + 0.6 && lt < tP;
    mari(ctx, hug ? 450 : 330, {
      t: lt, face: lt > tP ? 'sad' : 'smile', look: 1,
      armR: lt > tP ? 1.6 + Math.sin(lt * 8) * 0.35 : 0.2,
    });
    matheus(ctx, F.lerp(hug ? 590 : 600, 860, u), {
      t: lt, face: lt > tP ? 'smile' : 'neutral', look: 0, walk: u > 0 && u < 1, alpha: 1 - 0.9 * F.clamp((u - 0.55) / 0.45, 0, 1),
      armR: 0.3, holdR: lt > tM - 0.1 ? suitcase : undefined,
    });
    if (hug) heartPop(ctx, 520, 640, 80, lt, tM + 0.6);
    topTag(ctx, 'OUTRA CIDADE', lt, tT - 0.1, 240);
  },

  // 4) DIAS — ela no calendario, ele nas horas (tela dividida)
  dias(ctx, lt) {
    const tC = ctx.__cue('calendário');
    const tH = ctx.__cue('horas');
    splitScreen(ctx, lt);
    mari(ctx, 270, { t: lt, face: 'sad', look: 1 });
    matheus(ctx, 810, { t: lt, face: 'sad', look: -1 });
    calendar(ctx, 270, 620, lt, tC - 0.1);
    hourglass(ctx, 810, 620, lt, tH - 0.1);
    topTag(ctx, 'CONTANDO OS DIAS', lt, tC - 0.1, 300);
  },

  // 5) CHAMADA — conversa por video
  chamada(ctx, lt) {
    const tV = ctx.__cue('vídeo');
    const tS = ctx.__cue('saudade');
    const tA = ctx.__cue('abraço');
    splitScreen(ctx, lt);
    mari(ctx, 270, { t: lt, face: lt > tA ? 'sad' : 'happy', look: 1, armR: 0.95, holdR: (c, hx, hy) => phone(c, hx + 8, hy, false) });
    matheus(ctx, 810, { t: lt, face: lt > tA ? 'sad' : 'happy', look: -1, armR: 0.95, holdR: (c, hx, hy) => phone(c, hx + 8, hy, false) });
    chat(ctx, [
      { t0: tV, side: 'her', text: 'Boa noite' },
      { t0: tV + 0.7, side: 'me', text: 'Que saudade' },
      { t0: tS + 0.2, side: 'her', text: 'Eu também' },
    ], lt, { x: 230, y: 340, w: 620, h: 340, name: 'Mari' });
    topTag(ctx, 'CHAMADA DE VÍDEO', lt, tV - 0.1, 240);
  },

  // 6) MEDO — e se estiver diferente?
  medo(ctx, lt) {
    const tM = ctx.__cue('medo');
    const tD = ctx.__cue('diferente');
    room(ctx, lt);
    matheus(ctx, 400, { t: lt, face: lt > tM ? 'worried' : 'neutral', look: 1 });
    mari(ctx, 760, { t: lt, face: 'neutral', look: -1 });
    if (lt > tM - 0.1) {
      F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 600, 520, 520, 300, lt, tM - 0.1);
      if (lt > tD - 0.2) qMark(ctx, 600, 540, 150 * pop(tD - 0.2, lt));
    }
    topTag(ctx, 'E SE MUDOU?', lt, tM - 0.1, 240);
  },

  // 7) VOLTA — flores, onibus, coracao batendo
  volta(ctx, lt) {
    const tF = ctx.__cue('flores');
    const tO = ctx.__cue('ônibus');
    const tC = ctx.__cue('coração');
    sunsetPark(ctx, lt);
    const bounce = lt > tC ? 1 + Math.abs(Math.sin(lt * 7)) * 0.08 : 1;
    if (lt > tO - 0.2) {
      const u = F.clamp((lt - (tO - 0.2)) / 1.6, 0, 1);
      ctx.save(); ctx.globalAlpha = 1 - F.clamp((lt - tC) / 1.2, 0, 1) * 0.5;
      bus(ctx, F.lerp(1500, 930, F.easeInOut(u)), FY + 10, lt);
      ctx.restore();
    }
    matheus(ctx, 420, {
      t: lt, face: lt > tC ? 'happy' : 'smile', look: 1, armR: 0.3,
      holdR: lt > tF - 0.1 ? flowers : undefined,
    });
    if (lt > tC - 0.1) {
      ctx.save(); ctx.translate(420, headY - 170); ctx.scale(bounce, bounce);
      F.heart(ctx, 0, 0, 90, '#ff5c7a', INK, 6);
      ctx.restore();
    }
    topTag(ctx, 'O DIA CHEGOU', lt, 0.3, 240);
  },

  // 8) REENCONTRO — correm um para o outro
  reencontro(ctx, lt) {
    const tV = ctx.__cue('viu');
    const tP = ctx.__cue('primeira');
    pastelSky(ctx, lt);
    const u = F.easeInOut((lt - tV) / 1.6);
    const walk = u > 0 && u < 1;
    matheus(ctx, F.lerp(160, 410, u), { t: lt, face: u >= 1 ? 'happy' : 'smile', look: 1, walk, armR: 0.3, holdR: flowers });
    mari(ctx, F.lerp(920, 670, u), { t: lt, face: u >= 1 ? 'happy' : 'smile', look: -1, walk });
    if (u >= 1) {
      floatingHearts(ctx, lt, 8, 61);
      sparkle(ctx, 540, 640 + Math.sin(lt * 5) * 10, 56, '#ffffff');
    }
    topTag(ctx, 'COMO NA PRIMEIRA VEZ', lt, tP - 0.1);
  },

  // 9) FIM — vale a pena esperar
  fim(ctx, lt) {
    const tE = ctx.__cue('esperar');
    const tN = ctx.__cue('novo');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 4, 57);
    matheus(ctx, 400, { t: lt, face: 'happy', look: 1 });
    mari(ctx, 680, { t: lt, face: 'happy', look: -1 });
    if (lt > tN - 0.2) floatingHearts(ctx, lt, 7, 63);
    topTag(ctx, 'VALE A PENA ESPERAR', lt, tE - 0.1);
  },
};

module.exports = { render, caption };
