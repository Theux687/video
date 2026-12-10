'use strict';
/**
 * src/scenes_pedido.js
 * Video curto de pedido: sugestoes de musicas + seguir o canal. Matheus e Mari falam com o publico.
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_pedido');
const {
  FY, INK, YEL,
  nightCity, sunsetPark, room, pastelSky,
  topTag, floatingNotes, heartPop, floatingHearts, chat,
  matheus, mari, makeCaption, sparkle,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);

function magnifier(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  F.line(ctx, 30, 30, 85, 85, '#7a4a2c', 18);
  F.circle(ctx, 0, 0, 50, '#cfe9ff', INK, 9);
  ctx.restore();
}
function scriptPaper(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  F.rrect(ctx, -60, -75, 120, 150, 10, '#fdf6ec', INK, 7);
  for (let k = 0; k < 5; k++) F.line(ctx, -38, -42 + k * 22, 38 - (k === 4 ? 30 : 0), -42 + k * 22, '#b8bcc6', 6);
  ctx.restore();
}
function pencil(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.6); ctx.scale(s, s);
  F.rrect(ctx, -16, -90, 32, 140, 6, '#ffd24a', INK, 7);
  F.poly(ctx, [[-16, 50], [16, 50], [0, 90]], '#f3d9b0', INK, 6);
  F.poly(ctx, [[-6, 74], [6, 74], [0, 90]], INK);
  F.rrect(ctx, -16, -112, 32, 26, 6, '#ff8aa8', INK, 6);
  ctx.restore();
}
function bulb(ctx, x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(lt * 5); F.circle(ctx, 0, 0, 120, '#fff3b0'); ctx.restore();
  F.circle(ctx, 0, 0, 62, '#ffe27a', INK, 8);
  F.rrect(ctx, -26, 52, 52, 34, 8, '#b8bcc6', INK, 6);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    F.line(ctx, Math.cos(a) * 85, Math.sin(a) * 85, Math.cos(a) * 112, Math.sin(a) * 112, '#ffd24a', 8);
  }
  ctx.restore();
}
function followButton(ctx, x, y, lt, tClick, tDone) {
  const done = lt > tDone;
  const click = lt > tClick;
  const sc = pop(tClick - 0.6, lt, 0.4) * (click && !done ? 1 + Math.abs(Math.sin((lt - tClick) * 12)) * 0.05 : 1);
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  F.rrect(ctx, -250, -70, 500, 140, 70, done ? '#ffffff' : '#ff3b5c', INK, 9);
  if (!done) {
    F.text(ctx, 'SEGUIR', 30, 4, { size: 74, fill: '#ffffff', stroke: INK, lw: 10 });
    F.line(ctx, -170, 0, -110, 0, '#ffffff', 14); F.line(ctx, -140, -30, -140, 30, '#ffffff', 14);
  } else {
    F.text(ctx, 'SEGUINDO', 40, 4, { size: 54, fill: '#ff3b5c', stroke: INK, lw: 9 });
    ctx.lineWidth = 16; ctx.strokeStyle = '#43c06b'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-190, 4); ctx.lineTo(-160, 34); ctx.lineTo(-110, -26); ctx.stroke();
  }
  ctx.restore();
}
function cursor(ctx, x, y, press) {
  ctx.save(); ctx.translate(x, y + (press ? 6 : 0)); ctx.scale(press ? 0.92 : 1, press ? 0.92 : 1);
  F.poly(ctx, [[0, 0], [0, 78], [20, 60], [34, 92], [50, 85], [36, 54], [62, 54]], '#ffffff', INK, 7);
  ctx.restore();
}

const render = {
  // 1) OI — os dois acenam
  oi(ctx, lt) {
    const tM = ctx.__cue('matheus');
    const tH = ctx.__cue('história');
    sunsetPark(ctx, lt);
    floatingNotes(ctx, lt, 150, 930, 450, 950, 6, 401);
    const wave = (ph) => 2.45 + Math.sin(lt * 9 + ph) * 0.32;
    matheus(ctx, 390, { t: lt, face: 'happy', look: 0, armR: wave(0) });
    mari(ctx, 700, { t: lt, face: 'happy', look: 0, armR: wave(1.4) });
    if (lt < tM + 0.4) K.speech(ctx, 540, 520, 380, 150, ['OI!'], 0.3, lt, ['#3b82f6'], 80);
    topTag(ctx, lt > tH - 0.4 ? 'CADA MÚSICA, UMA MINI HISTÓRIA' : 'MATHEUS E MARI', lt, lt > tH - 0.4 ? tH - 0.4 : 0.4, 260);
  },

  // 2) TRABALHO — pesquisar, escrever, desenhar
  trabalho(ctx, lt) {
    const tT = ctx.__cue('trabalho');
    const tD = ctx.__cue('desenha');
    room(ctx, lt);
    matheus(ctx, 300, { t: lt, face: 'worried', look: 0 });
    mari(ctx, 780, { t: lt, face: lt > tD ? 'worried' : 'neutral', look: 0 });
    const items = [['PESQUISAR', 0.6, magnifier], ['ESCREVER', 1.7, scriptPaper], ['DESENHAR', 2.8, pencil]];
    items.forEach(([label, off, fn], k) => {
      const t0 = tT + off - 0.6;
      if (lt < t0) return;
      const a = pop(t0, lt, 0.4);
      const x = 270 + k * 270, y = 500 + Math.sin(lt * 3 + k) * 8;
      ctx.save(); ctx.translate(x, y); ctx.scale(a, a); ctx.translate(-x, -y);
      F.circle(ctx, x, y, 110, 'rgba(255,255,255,0.18)', null, 0);
      fn(ctx, x, y, 1.1);
      ctx.restore();
      F.text(ctx, label, x, y + 130, { size: 40 * a, fill: '#ffffff', stroke: INK, lw: 8 });
    });
    topTag(ctx, 'DÁ MUITO TRABALHO', lt, tT - 0.1, 260);
  },

  // 3) COMENTARIOS — peça de musicas
  comentarios(ctx, lt) {
    const tC = ctx.__cue('comentários');
    const tM = ctx.__cue('música');
    nightCity(ctx, lt, { lampX: 140, dim: 0.18 });
    floatingNotes(ctx, lt, 150, 930, 900, 1250, 5, 403);
    matheus(ctx, 340, { t: lt, face: 'happy', look: 0, armR: 1.7 });
    mari(ctx, 740, { t: lt, face: 'happy', look: 0, armR: 1.7 });
    chat(ctx, [
      { t0: tC + 0.3, side: 'her', text: 'Faz "Ivy"!' },
      { t0: tC + 1.1, side: 'me', text: 'Faz "Babydoll"!' },
      { t0: tM + 0.2, side: 'her', text: 'Faz essa aqui!' },
    ], lt, { x: 190, y: 330, w: 700, h: 380, name: 'Comentários' });
    const bob = Math.sin(lt * 5) * 10;
    ctx.save(); ctx.translate(540, 810 + bob);
    F.poly(ctx, [[-40, -10], [40, -10], [40, 30], [70, 30], [0, 90], [-70, 30], [-40, 30]], YEL, INK, 7);
    ctx.restore();
    topTag(ctx, 'MANDA SUA MÚSICA NOS COMENTÁRIOS', lt, tC - 0.3, 240);
  },

  // 4) IDEIA — vira o proximo video
  ideia(ctx, lt) {
    const tI = ctx.__cue('ideia');
    const tN = ctx.__cue('próximo');
    pastelSky(ctx, lt);
    matheus(ctx, 370, { t: lt, face: 'happy', look: 0 });
    mari(ctx, 710, { t: lt, face: 'happy', look: 0 });
    if (lt > tI - 0.3) {
      const a = pop(tI - 0.3, lt, 0.5);
      ctx.save(); ctx.translate(360, 520); ctx.scale(a, a); ctx.translate(-360, -520);
      bulb(ctx, 360, 520, 1.0, lt);
      ctx.restore();
    }
    if (lt > tN - 0.2) {
      const a = pop(tN - 0.2, lt, 0.5);
      ctx.save(); ctx.translate(730, 520); ctx.scale(a, a);
      F.rrect(ctx, -150, -100, 300, 200, 22, '#15113a', INK, 8);
      F.poly(ctx, [[-30, -50], [-30, 50], [50, 0]], '#ffffff', INK, 6);
      ctx.restore();
      floatingNotes(ctx, lt, 600, 880, 360, 620, 4, 405);
    }
    topTag(ctx, lt > tN - 0.3 ? 'A SUA IDEIA VIRA O PRÓXIMO VÍDEO' : 'UMA IDEIA SUA', lt, lt > tN - 0.3 ? tN - 0.3 : tI - 0.3, 260);
  },

  // 5) SEGUIR — botao de seguir
  seguir(ctx, lt) {
    const tS = ctx.__cue('segue');
    const tA = ctx.__cue('ajuda');
    nightCity(ctx, lt, { lampX: 700, dim: 0.12 });
    matheus(ctx, 330, { t: lt, face: 'happy', look: 0, armR: 1.55 });
    mari(ctx, 750, { t: lt, face: 'happy', look: 0, armR: 1.55 });
    const clickT = tS + 0.5;
    followButton(ctx, 540, 640, lt, clickT, clickT + 0.25);
    cursor(ctx, 700 - 130 * Math.min(1, F.easeInOut((lt - (tS - 0.6)) / 1.0)) , 700 + 60 * (1 - Math.min(1, F.easeInOut((lt - (tS - 0.6)) / 1.0))), lt > clickT && lt < clickT + 0.25);
    if (lt > clickT + 0.25) { sparkle(ctx, 300, 560, 40, '#ffffff'); sparkle(ctx, 790, 700, 34, '#ffd24a'); floatingHearts(ctx, lt, 8, 407); }
    if (lt > tA - 0.2) heartPop(ctx, 540, 900, 100, lt, tA - 0.2);
    topTag(ctx, lt > tA - 0.2 ? 'AJUDA A GENTE A CONTINUAR' : 'SEGUE O CANAL', lt, lt > tA - 0.2 ? tA - 0.2 : tS - 0.6, 260);
  },

  // 6) TCHAU
  tchau(ctx, lt) {
    const tO = ctx.__cue('obrigado');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 150, 930, 450, 950, 6, 409);
    floatingHearts(ctx, lt, 6, 411);
    const wave = (ph) => 2.45 + Math.sin(lt * 9 + ph) * 0.32;
    matheus(ctx, 390, { t: lt, face: 'happy', look: 0, armR: wave(0) });
    mari(ctx, 700, { t: lt, face: 'happy', look: 0, armR: wave(1.4) });
    topTag(ctx, 'ATÉ A PRÓXIMA MÚSICA!', lt, tO - 0.1, 260);
  },
};

module.exports = { render, caption };
