'use strict';
/**
 * src/scenes_sweetboy.js
 * "Sweet Boy" (Malcolm Todd) — mesmo estilo dos anteriores (src/chibi.js).
 * render[id](ctx, lt, dur, D): D = src/flat.js ; ctx.__cue(palavra[, n]) = tempo (s).
 */
const F = require('./flat');
const K = require('./kit');
const { highlight } = require('./script_sweetboy');
const {
  GY, FY, INK, YEL, MARI, kid, matheus, mari, headY,
  nightCity, sunsetPark, room, pastelSky,
  topTag, titleLines, musicCard, floatingNotes, heartPop, phone, clockBadge, sparkle,
  makeCaption, thought,
} = require('./chibi');
const { W, H } = F;
const { pop } = K;
const caption = makeCaption(highlight);
const TITLE = 'Sweet Boy';
const ARTIST = 'MALCOLM TODD';

// ---------------------------------------------------------------------------
// Pecas desta historia
// ---------------------------------------------------------------------------
function mic(ctx, hx, hy) {
  F.rrect(ctx, hx - 9, hy - 10, 18, 60, 6, '#2b2b35', INK, 4);
  F.circle(ctx, hx, hy - 30, 24, '#b8bcc6', INK, 5);
  F.line(ctx, hx - 14, hy - 36, hx + 14, hy - 36, '#8a8fa0', 3);
  F.line(ctx, hx - 16, hy - 26, hx + 16, hy - 26, '#8a8fa0', 3);
}
// palco: fundo escuro, holofotes, plateia
function stage(ctx, lt, flashT0 = Infinity) {
  F.skyGradient(ctx, '#120d2e', '#2a1d5a', 0, GY);
  for (const [x, col] of [[200, 'rgba(255,120,200,0.20)'], [540, 'rgba(255,230,150,0.28)'], [880, 'rgba(120,200,255,0.20)']]) {
    const sw = Math.sin(lt * 1.2 + x) * 80;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(x - 20, 0); ctx.lineTo(x + 20, 0); ctx.lineTo(540 + sw + 240, FY); ctx.lineTo(540 + sw - 240, FY); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#3b2a6e'; ctx.fillRect(0, GY, W, 80);
  ctx.fillStyle = '#1a1336'; ctx.fillRect(0, GY + 80, W, H - GY - 80);
  // plateia (cabecas) na frente
  for (let k = 0; k < 9; k++) {
    const x = 60 + k * 120 + (k % 2) * 20;
    const y = FY + 60 + Math.abs(Math.sin(lt * 4 + k)) * -14;
    F.circle(ctx, x, y, 46, '#0d0a20');
    if (k % 3 === 1) F.line(ctx, x + 30, y - 20, x + 50, y - 110, '#0d0a20', 14);
  }
  // flashes de camera
  if (lt > flashT0) {
    for (let k = 0; k < 4; k++) {
      const ph = (lt * 1.7 + k * 0.37) % 1;
      if (ph < 0.12) {
        const x = 120 + F.hash(k * 7 + Math.floor(lt * 1.7)) * 840;
        ctx.save(); ctx.globalAlpha = 1 - ph / 0.12;
        sparkle(ctx, x, FY + 10, 40, '#ffffff');
        ctx.restore();
      }
    }
  }
}
function viewsBadge(ctx, x, y, lt, t0) {
  if (lt < t0) return;
  const n = Math.min(1000000, Math.floor(Math.pow(F.clamp((lt - t0) / 1.6, 0, 1), 2) * 1000000));
  const label = n >= 1000000 ? '1M VIEWS' : `${Math.floor(n / 1000)}K VIEWS`;
  F.panel(ctx, [label], x, y, { size: 64, fill: '#d9573b', color: '#ffffff', scale: pop(t0, lt, 0.4), padX: 30, padY: 14 });
  if (n >= 1000000) F.heart(ctx, x + 210, y - 40, 50, '#ff5c7a', INK, 4);
}
function split(ctx, lt) {
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
  room(ctx, lt);
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
  ctx.translate(270, 0); stage(ctx, lt);
  ctx.restore();
  F.rrect(ctx, W / 2 - 8, 0, 16, H, 0, '#ffffff');
  F.line(ctx, W / 2 - 8, 0, W / 2 - 8, H, INK, 4);
  F.line(ctx, W / 2 + 8, 0, W / 2 + 8, H, INK, 4);
}
// camarim: parede, espelho com lampadas
function dressingRoom(ctx, lt) {
  F.skyGradient(ctx, '#3a2a4a', '#2a1f3a', 0, GY);
  F.rrect(ctx, 560, 380, 420, 520, 20, '#8a7a9a', INK, 10);
  F.rrect(ctx, 590, 410, 360, 460, 12, '#b8d0e8');
  for (let k = 0; k < 5; k++) {
    for (const x of [575, 965]) F.circle(ctx, x, 420 + k * 110, 16, '#ffe9a8', INK, 3);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.beginPath(); ctx.moveTo(620, 450); ctx.lineTo(700, 420); ctx.lineTo(620, 600); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a3550'; ctx.fillRect(0, GY, W, H - GY);
  ctx.fillStyle = '#5a4262'; ctx.fillRect(0, GY, W, 10);
  F.rrect(ctx, 540, 1000, 460, 34, 10, '#7a5636', INK, 6);
}
function miniHouse(ctx, x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  F.rrect(ctx, -70, -20, 140, 110, 6, '#e9d3b4', INK, 5);
  F.poly(ctx, [[-90, -16], [90, -16], [0, -96]], '#b5523b', INK, 5);
  F.rrect(ctx, -18, 30, 36, 60, 5, '#7a4a2c', INK, 4);
  F.rrect(ctx, 30, 10, 28, 28, 4, '#ffe08a', INK, 3);
  ctx.restore();
}
function sun(ctx, x, y, r) {
  F.circle(ctx, x, y, r, '#ffd24a', INK, 6);
}

// ---------------------------------------------------------------------------
const render = {
  // 1) GANCHO — ele sob o holofote; ela se afastando
  gancho(ctx, lt) {
    const tP = ctx.__cue('perdendo');
    nightCity(ctx, lt, { lampX: 380, dim: 0.12 });
    const u = F.easeInOut((lt - tP + 0.3) / 1.8);
    mari(ctx, F.lerp(720, 920, u), { t: lt, face: 'sad', look: 1, walk: u > 0 && u < 1, alpha: 1 - 0.45 * u });
    matheus(ctx, 360, {
      t: lt, face: lt > tP ? 'sad' : 'smile', look: lt > tP ? 1 : 0, armR: 1.4,
      holdR: (c, hx, hy) => mic(c, hx, hy),
    });
    titleLines(ctx, 'E SE O SONHO CHEGAR', 'QUANDO O AMOR VAI EMBORA?', lt);
  },

  // 2) MUSICA — cartao da musica
  musica(ctx, lt) {
    const tC = ctx.__cue('crescer');
    nightCity(ctx, lt, { lampX: 160, dim: 0.1 });
    floatingNotes(ctx, lt, 120, 960, 520, 1000, 7, 31);
    matheus(ctx, 370, { t: lt, face: 'smile', look: 1 });
    mari(ctx, 710, { t: lt, face: lt > tC ? 'sad' : 'smile', look: -1 });
    musicCard(ctx, lt, 0.15, TITLE, ARTIST);
    topTag(ctx, 'O AMOR FICOU PEQUENO', lt, tC - 0.1, 400);
  },

  // 3) SONHO — cantando no quarto, Mari ouvindo
  sonho(ctx, lt) {
    const tM = ctx.__cue('música');
    const tC = ctx.__cue('celular');
    const tO = ctx.__cue('ouvir');
    room(ctx, lt);
    floatingNotes(ctx, lt, 160, 700, 500, 950, 5, 33);
    const rec = lt > tC - 0.1;
    matheus(ctx, 360, {
      t: lt, face: 'happy', look: 1, armR: rec ? 0.95 : 1.4,
      holdR: rec ? (c, hx, hy) => phone(c, hx + 8, hy, false) : (c, hx, hy) => mic(c, hx, hy),
    });
    if (rec && Math.sin(lt * 6) > 0) F.circle(ctx, 470, headY + 60, 10, '#d23a5a');
    mari(ctx, 740, { t: lt, face: lt > tO ? 'happy' : 'smile', look: -1 });
    heartPop(ctx, 740, 620, 90, lt, tO);
    topTag(ctx, 'O SONHO DELE', lt, tM - 0.1, 240);
  },

  // 4) SUCESSO — palco, views, fotos
  sucesso(ctx, lt) {
    const tE = ctx.__cue('explodiu');
    const tS = ctx.__cue('shows');
    const tF = ctx.__cue('foto');
    if (lt < tS - 0.2) {
      room(ctx, lt);
      matheus(ctx, 540, { t: lt, face: lt > tE ? 'happy' : 'neutral', look: 0, armR: 0.95, holdR: (c, hx, hy) => phone(c, hx + 8, hy, false) });
      viewsBadge(ctx, 540, 600, lt, tE - 0.1);
    } else {
      stage(ctx, lt, tF - 0.1);
      matheus(ctx, 540, { t: lt, face: 'happy', look: 0, armR: 1.4, holdR: (c, hx, hy) => mic(c, hx, hy) });
      floatingNotes(ctx, lt, 200, 880, 450, 900, 6, 35);
    }
    topTag(ctx, 'O VÍDEO EXPLODIU', lt, tE - 0.1, 240);
  },

  // 5) LONGE — ela assiste pela tela
  longe(ctx, lt) {
    const tT = ctx.__cue('tela');
    const tMe = ctx.__cue('menos');
    split(ctx, lt);
    mari(ctx, 270, { t: lt, face: lt > tMe ? 'sad' : 'neutral', look: 1, armR: 0.95, holdR: (c, hx, hy) => phone(c, hx + 8, hy, false) });
    matheus(ctx, 810, { t: lt, face: 'happy', look: -0.5, armR: 1.4, holdR: (c, hx, hy) => mic(c, hx, hy) });
    topTag(ctx, 'ASSISTINDO PELA TELA', lt, tT - 0.1, 240);
  },

  // 6) ESPACO — "eu preciso de espaco"
  espaco(ctx, lt) {
    const tD = ctx.__cue('disse');
    const tP = ctx.__cue('planos');
    nightCity(ctx, lt, { lampX: 540, dim: 0.15 });
    const u = F.easeInOut((lt - tP) / 1.6);
    matheus(ctx, F.lerp(360, 230, u), { t: lt, face: 'sad', look: 1 });
    mari(ctx, F.lerp(720, 850, u), { t: lt, face: 'sad', look: -1 });
    if (lt > tD - 0.1) K.speech(ctx, 660, 580, 640, 150, ['EU PRECISO DE ESPAÇO.'], tD - 0.1, lt, ['#d94a6a'], 54);
    topTag(ctx, 'DOIS PLANOS', lt, tP - 0.1, 240);
  },

  // 7) CAMARIM — sozinho, pensando em voltar para casa
  camarim(ctx, lt) {
    const tP = ctx.__cue('pensar');
    const tC = ctx.__cue('casa');
    dressingRoom(ctx, lt);
    matheus(ctx, 330, { t: lt, face: 'sad', look: 1 });
    if (lt > tP - 0.2) {
      F.circle(ctx, 420, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 470, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 560, 470, 560, 300, lt, tP - 0.2);
      if (lt > tC - 0.1) {
        miniHouse(ctx, 480, 480, pop(tC - 0.1, lt), lt);
        ctx.save(); F.rrPath(ctx, 560, 380, 220, 200, 40); ctx.clip();
        kid(ctx, MARI, 660, 620, 0.42, { t: lt, face: 'smile', look: -1 });
        ctx.restore();
      }
    }
    topTag(ctx, 'PODEMOS VOLTAR PRA CASA?', lt, tC - 0.1, 240);
  },

  // 8) NOITE — bem de dia, saudade de noite
  noite(ctx, lt) {
    const tN = ctx.__cue('noite');
    const tS = ctx.__cue('saudade');
    const night = F.clamp((lt - tN + 0.3) / 0.8, 0, 1);
    if (night < 1) {
      sunsetPark(ctx, lt);
      sun(ctx, 860, 300, 70);
      matheus(ctx, 540, { t: lt, face: 'smile', look: 0 });
    }
    if (night > 0) {
      ctx.save(); ctx.globalAlpha = night;
      room(ctx, lt);
      clockBadge(ctx, '00:41');
      matheus(ctx, 540, { t: lt, face: 'sad', look: 0 });
      ctx.restore();
    }
    if (lt > tS - 0.1) {
      F.circle(ctx, 640, headY - 170, 16, '#ffffff', INK, 5);
      F.circle(ctx, 690, headY - 230, 24, '#ffffff', INK, 5);
      thought(ctx, 760, 500, 420, 300, lt, tS - 0.1);
      ctx.save(); ctx.beginPath(); ctx.arc(760, 500, 120, 0, Math.PI * 2); ctx.clip();
      kid(ctx, MARI, 760, 700, 0.55, { t: lt, face: 'smile', look: 0 });
      ctx.restore();
    }
    topTag(ctx, lt < tN ? 'TUDO BEM DE DIA...' : 'MAS DE NOITE...', lt, lt < tN ? 0.2 : tN);
  },

  // 9) FIM — cada um no seu caminho
  fim(ctx, lt) {
    const tC = ctx.__cue('caminho');
    const tV = ctx.__cue('voltar');
    pastelSky(ctx, lt);
    floatingNotes(ctx, lt, 160, 920, 500, 1000, 4, 37);
    const u = F.easeInOut((lt - tC + 0.3) / 2.5);
    const walk = u > 0 && u < 1;
    matheus(ctx, F.lerp(370, 200, u), { t: lt, face: 'smile', look: u > 0.9 && lt > tV ? 1 : -1, walk });
    mari(ctx, F.lerp(710, 880, u), { t: lt, face: 'smile', look: u > 0.9 && lt > tV ? -1 : 1, walk });
    topTag(ctx, 'CADA UM NO SEU CAMINHO', lt, tC - 0.1);
  },
};

module.exports = { render, caption };
