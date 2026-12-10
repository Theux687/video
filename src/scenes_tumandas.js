'use strict';
/**
 * src/scenes_tumandas.js
 * "Tu Mandas No Meu Coracao" — abertura (dedinho x sentimentos) + historia. Protagonista: Matheus.
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_tumandas');
const {
  FY, INK, YEL, S, MATHEUS, MARI, kid, headY,
  nightCity, sunsetPark, cafe, room, pastelSky,
  topTag, musicCard, floatingNotes, heartPop, floatingHearts, phone, chat,
  matheus, mari, makeCaption, thought,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Tu Mandas No Meu Coração';
const ARTIST = 'PAGODE ROMÂNTICO';
const withPhone = (c, hx, hy) => phone(c, hx + 8, hy, false);

function burst(ctx, x, y, r, col) {
  const pts = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    const rr = k % 2 ? r * 0.55 : r;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  F.poly(ctx, pts, col, INK, 5);
}
function gauge(ctx, x, y, w, label, p, col, lt) {
  F.text(ctx, label, x + w / 2, y - 48, { size: 44, fill: '#ffffff', stroke: INK, lw: 8 });
  F.rrect(ctx, x, y, w, 56, 28, '#1d1740', INK, 7);
  if (p > 0.01) {
    ctx.save(); F.rrPath(ctx, x + 4, y + 4, w - 8, 48, 24); ctx.clip();
    ctx.fillStyle = col; ctx.fillRect(x + 4, y + 4, (w - 8) * p, 48);
    ctx.restore();
  }
}
function tableCorner(ctx) {
  F.rrect(ctx, 700, FY - 330, 600, 44, 10, '#9a6438', INK, 7);
  F.rrect(ctx, 760, FY - 286, 44, 290, 6, '#7a4a2c', INK, 6);
  F.rrect(ctx, 700 + 520, FY - 286, 44, 290, 6, '#7a4a2c', INK, 6);
}

const render = {
  // ---- ABERTURA 1: o dedinho na quina
  dedinho(ctx, lt) {
    const tD = ctx.__cue('dedinho');
    const tQ = ctx.__cue('quina');
    room(ctx, lt);
    tableCorner(ctx);
    const hit = lt > tQ + 0.05;
    const u = F.easeInOut((lt - 0.2) / Math.max(0.2, tQ - 0.2));
    const x = hit ? 640 : F.lerp(280, 640, F.clamp(u, 0, 1));
    const hop = hit ? Math.abs(Math.sin((lt - tQ) * 9)) * 70 * Math.exp(-(lt - tQ) * 0.5) : 0;
    kid(ctx, MATHEUS, x, FY - hop, S, { t: lt, face: hit ? 'worried' : 'smile', look: 1, walk: !hit && lt > 0.2 });
    if (hit) {
      burst(ctx, x + 40, FY - 20 - hop, 70 * pop(tQ, lt, 0.25), '#ffd24a');
      F.text(ctx, 'AI!', x - 130, FY - 460 - hop, { size: 120 * pop(tQ, lt, 0.25), fill: '#ff5c7a', stroke: INK, lw: 14 });
    }
    topTag(ctx, hit ? 'O DEDINHO NA QUINA' : 'O QUE DÓI MAIS?', lt, hit ? tQ - 0.1 : 0.2, 260);
  },

  // ---- ABERTURA 2: o doloremetro
  dor(ctx, lt) {
    const tD = ctx.__cue('dor');
    const tS = ctx.__cue('sentimentos');
    F.skyGradient(ctx, '#211a4a', '#352b68', 0, H);
    F.stars(ctx, 40, 9, lt, 700);
    const p1 = F.clamp((lt - 0.3) / 0.6, 0, 1) * 0.3 * (lt > tD ? 1 - F.clamp((lt - tD) / 0.5, 0, 1) * 0.8 : 1);
    const p2 = F.easeInOut((lt - tD) / (Math.max(0.5, (tS - tD) + 1.4)));
    gauge(ctx, 140, 480, 800, 'DEDINHO NA QUINA', p1, '#ffd24a', lt);
    gauge(ctx, 140, 700, 800, 'AINDA GOSTAR DELA', p2, '#ff5c7a', lt);
    if (p2 > 0.97) {
      const beat = 1 + Math.abs(Math.sin(lt * 5)) * 0.1;
      ctx.save(); ctx.translate(900, 728); ctx.scale(beat, beat);
      F.heart(ctx, 0, 0, 80, '#ff5c7a', INK, 6);
      ctx.restore();
    }
    matheus(ctx, 540, { t: lt, face: lt > tD ? 'sad' : 'neutral', look: 0 });
    topTag(ctx, 'NÍVEL DE DOR', lt, 0.2, 260);
  },

  // ---- ABERTURA 3: o dedo passa, o outro nao
  minuto(ctx, lt) {
    const tM = ctx.__cue('minuto');
    const tA = ctx.__cue('ainda');
    room(ctx, lt);
    matheus(ctx, 540, { t: lt, face: lt > tA ? 'sad' : 'smile', look: 0 });
    if (lt > tA - 0.2) {
      const beat = 1 + Math.abs(Math.sin(lt * 4)) * 0.08;
      ctx.save(); ctx.translate(540, FY - 170); ctx.scale(beat * pop(tA - 0.2, lt), beat * pop(tA - 0.2, lt));
      F.heart(ctx, 0, 0, 90, '#ff5c7a', INK, 6);
      ctx.restore();
    }
    topTag(ctx, lt > tA ? 'O CORAÇÃO NÃO PASSA' : 'O DEDO PASSA', lt, lt > tA ? tA - 0.2 : tM - 0.1, 260);
  },

  // ---- A HISTORIA
  musica(ctx, lt) {
    const tC = ctx.__cue('coração');
    const tS = ctx.__cue('sente');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 241);
    matheus(ctx, 370, { t: lt, face: lt > tS ? 'sad' : 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: 'neutral', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'AINDA SENTE', lt, tS - 0.1, 400);
  },

  pedido(ctx, lt) {
    const tT = ctx.__cue('tempo');
    const tF = ctx.__cue('fingiu');
    cafe(ctx, lt);
    matheus(ctx, 270, { t: lt, face: lt > tF ? 'smile' : (lt > tT ? 'worried' : 'neutral'), look: 1 });
    mari(ctx, 810, { t: lt, face: 'sad', look: -1 });
    if (lt > tT - 1.3 && lt < tF) K.speech(ctx, 700, 560, 680, 150, ['PRECISAMOS DE UM TEMPO.'], tT - 1.3, lt, ['#d94a6a'], 46);
    topTag(ctx, lt > tF - 0.3 ? 'ELE FINGIU ESTAR BEM' : 'DAR UM TEMPO', lt, lt > tF - 0.3 ? tF - 0.3 : tT - 1.3, 240);
  },

  fingindo(ctx, lt) {
    const tN = ctx.__cue('normal');
    const tC = ctx.__cue('celular');
    sunsetPark(ctx, lt);
    const wait = lt > tC - 0.3;
    matheus(ctx, 540, {
      t: lt, face: wait ? 'sad' : 'laugh', look: 0,
      armR: wait ? 0.95 : 0.3, holdR: wait ? withPhone : undefined,
    });
    if (!wait) floatingNotes(ctx, lt, 200, 880, 450, 900, 4, 243);
    topTag(ctx, wait ? 'ESPERANDO O CELULAR TOCAR' : 'AGINDO NORMAL', lt, wait ? tC - 0.3 : tN - 0.1, 240);
  },

  conversas(ctx, lt) {
    const tC = ctx.__cue('conversas');
    const tF = ctx.__cue('fotos');
    room(ctx, lt);
    matheus(ctx, 420, { t: lt, face: 'sad', look: 1, armR: 0.95, holdR: withPhone });
    chat(ctx, [
      { t0: tC, side: 'her', text: 'Te amo' },
      { t0: tC + 0.6, side: 'me', text: 'Também te amo' },
    ], lt, { x: 40, y: 340, w: 560, h: 260, name: 'Mari' });
    if (lt > tF - 0.1) {
      const a = pop(tF - 0.1, lt);
      ctx.save(); ctx.translate(820, 700); ctx.rotate(0.08); ctx.scale(a, a);
      F.rrect(ctx, -140, -170, 280, 330, 12, '#fdf6ec', INK, 7);
      ctx.save(); F.rrPath(ctx, -122, -152, 244, 240, 8); ctx.clip();
      F.skyGradient(ctx, '#f5dcb6', '#e9a8c2', -152, 90);
      kid(ctx, MARI, 0, 110, 0.42, { t: lt, face: 'happy', look: 0 });
      ctx.restore();
      ctx.restore();
    }
    topTag(ctx, lt > tF - 0.1 ? 'OLHANDO AS FOTOS' : 'RELENDO CONVERSAS', lt, lt > tF - 0.1 ? tF - 0.1 : tC - 0.1, 240);
  },

  longe(ctx, lt) {
    const tL = ctx.__cue('longe');
    const tA = ctx.__cue('acelerou');
    sunsetPark(ctx, lt);
    matheus(ctx, 330, { t: lt, face: lt > tA ? 'worried' : 'neutral', look: 1 });
    kid(ctx, MARI, 860, FY - 20, 0.55, { t: lt, face: 'laugh', look: -1, seed: 1.3 });
    if (lt > tA - 0.1) {
      const beat = 1 + Math.abs(Math.sin(lt * 7)) * 0.12;
      ctx.save(); ctx.translate(330, FY - 190); ctx.scale(beat, beat);
      F.heart(ctx, 0, 0, 80, '#ff5c7a', INK, 6);
      ctx.restore();
    }
    topTag(ctx, 'ELE A VIU DE LONGE', lt, tL - 0.1, 240);
  },

  pergunta(ctx, lt) {
    const tS = ctx.__cue('sentimento');
    const tT = ctx.__cue('tenta');
    nightCity(ctx, lt, { lampX: 700, dim: 0.22 });
    matheus(ctx, 400, { t: lt, face: 'worried', look: 1 });
    F.circle(ctx, 450, headY - 170, 16, '#ffffff', INK, 5);
    F.circle(ctx, 500, headY - 230, 24, '#ffffff', INK, 5);
    if (lt > tS - 1.2) {
      thought(ctx, 680, 520, 560, 340, lt, tS - 1.2);
      F.text(ctx, lt > tT ? 'TENTAR?' : '?', 680, 520, { size: (lt > tT ? 96 : 150) * pop(lt > tT ? tT - 0.1 : tS - 1.0, lt), fill: YEL, stroke: INK, lw: 12 });
    }
    topTag(ctx, 'E SE A GENTE TENTASSE?', lt, tS - 1.2, 240);
  },

  embora(ctx, lt) {
    const tE = ctx.__cue('embora');
    const tC = ctx.__cue('correspondido');
    sunsetPark(ctx, lt);
    kid(ctx, MARI, 900, FY - 20, 0.5, { t: lt, face: 'smile', look: 0, seed: 1.3 });
    const u = F.easeInOut((lt - tE + 0.2) / 2.2);
    matheus(ctx, F.lerp(520, 180, u), { t: lt, face: 'sad', look: -1, walk: u > 0 && u < 1 });
    topTag(ctx, lt > tC - 0.3 ? 'SENTIR NÃO É SER CORRESPONDIDO' : 'ELE FOI EMBORA', lt, lt > tC - 0.3 ? tC - 0.3 : tE - 0.1, 240);
  },

  fim(ctx, lt) {
    const tQ = ctx.__cue('quina');
    const tT = ctx.__cue('tempo');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 5, 245);
    matheus(ctx, 540, { t: lt, face: lt > tT ? 'smile' : 'sad', look: 0 });
    heartPop(ctx, 540, 620, 100, lt, tT);
    if (lt > tT) floatingHearts(ctx, lt, 5, 247);
    topTag(ctx, lt > tT ? 'NO SEU TEMPO' : 'DÓI MAIS QUE A QUINA', lt, lt > tT ? tT - 0.1 : tQ - 0.1);
  },
};

module.exports = { render, caption };
