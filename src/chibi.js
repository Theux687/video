'use strict';
/**
 * src/chibi.js
 * Pecas compartilhadas dos videos explicando musicas: personagens Matheus e Mari
 * (estilo "chibi"), cenarios, caixas de tema, cartao da musica, legenda com
 * palavras em amarelo e objetos reutilizaveis (celular, chat, coracoes...).
 */
const F = require('./flat');
const K = require('./kit');
const { norm } = require('./timing');
const { W, H } = F;
const { pop } = K;

const GY = 1230;   // inicio do chao
const FY = 1290;   // linha dos pes
const S = 1.35;    // escala dos personagens
const INK = '#1b1733';
const SKIN = '#ffe4d2';
const YEL = '#ffd24a';

// ---------------------------------------------------------------------------
// Personagens
// ---------------------------------------------------------------------------
const MATHEUS = { body: '#3d6fd8', legs: '#2f56b0', cap: '#3f9b6e', capDark: '#2f7a55', girl: false };
const MARI = { body: '#e8608c', skirt: '#a8406a', hair: '#7a4a2e', hairDark: '#5e3720', legs: SKIN, girl: true };

function arm(ctx, side, a, color, hold) {
  const sx = side * 60, sy = -190;
  const hx = sx + side * Math.sin(a) * 75;
  const hy = sy + Math.cos(a) * 75;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hx, hy);
  ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = 24; ctx.strokeStyle = color; ctx.stroke();
  F.circle(ctx, hx, hy, 17, SKIN, INK, 5);
  if (hold) hold(ctx, hx, hy);
}

function face(ctx, o) {
  const f = o.face || 'neutral';
  const lx = (o.look || 0) * 9;
  const t = o.t || 0;
  const blink = ((t * 0.7 + (o.seed || 0)) % 3.2) < 0.12;
  const closed = f === 'happy' || f === 'laugh' || blink;
  const hy = -300;
  for (const side of [-1, 1]) {
    const ex = side * 36, ey = hy + 12;
    if (closed) {
      ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(ex + lx * 0.5, ey + 8, 17, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else {
      F.circle(ctx, ex, ey, 27, '#ffffff', INK, 5);
      F.circle(ctx, ex + lx, ey + 2, 17, '#4a7fe0');
      F.circle(ctx, ex + lx, ey + 2, 8, INK);
      F.circle(ctx, ex + lx - 6, ey - 5, 5, '#ffffff');
    }
    if (f === 'sad' || f === 'worried') {
      F.line(ctx, side * 60, hy - 26, side * 16, hy - 40, INK, 7);
    }
  }
  if (f === 'happy' || f === 'smile' || f === 'laugh' || f === 'shy') {
    ctx.fillStyle = 'rgba(255,120,150,0.55)';
    for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(side * 64, hy + 46, 17, 10, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  const my = hy + 62;
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (f === 'laugh' || f === 'happy') {
    const r = f === 'laugh' ? 26 : 19;
    ctx.beginPath(); ctx.arc(lx * 0.5, my - 8, r, 0, Math.PI); ctx.closePath();
    ctx.fillStyle = '#7a2a3a'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(lx * 0.5, my - 8 + r * 0.7, r * 0.5, r * 0.25, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ff7f8f'; ctx.fill();
  } else if (f === 'smile' || f === 'shy') {
    ctx.beginPath(); ctx.arc(lx * 0.5, my - 14, 18, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else if (f === 'sad' || f === 'worried') {
    ctx.beginPath(); ctx.arc(lx * 0.5, my + 12, 15, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  } else {
    F.line(ctx, lx * 0.5 - 11, my, lx * 0.5 + 11, my, INK, 6);
  }
  if (f === 'worried') {
    // gota de suor
    ctx.beginPath();
    ctx.moveTo(84, hy - 70);
    ctx.quadraticCurveTo(100, hy - 40, 84, hy - 30);
    ctx.quadraticCurveTo(68, hy - 40, 84, hy - 70);
    ctx.fillStyle = '#8fd0ff'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  }
}

/**
 * Desenha o personagem com os pes em (x, gy).
 * o: { t, face, look, walk, armL, armR, holdL, holdR, alpha, seed, earrings, sparkle }
 */
function kid(ctx, P, x, gy, s, o = {}) {
  const t = o.t || 0;
  let bob = 0, lA = 0;
  if (o.walk) {
    const ph = t * 7 + (o.seed || 0);
    bob = -Math.abs(Math.sin(ph)) * 8;
    lA = Math.sin(ph) * 9;
  } else {
    bob = Math.sin(t * 2.2 + (o.seed || 0)) * 2.5; // respiracao
  }
  ctx.save();
  if (o.alpha !== undefined) ctx.globalAlpha = F.clamp(o.alpha, 0, 1);
  ctx.translate(x, gy);
  ctx.scale(s, s);
  // sombra
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(0, 4, 88, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(0, bob);
  ctx.lineJoin = 'round';
  // cabelo de tras (Mari)
  if (P.girl) F.rrect(ctx, -112, -390, 224, 230, 90, P.hair, INK, 6);
  // pernas + sapatos
  for (const [side, d] of [[-1, lA], [1, -lA]]) {
    F.rrect(ctx, side * 24 - 13, -95, 26, 80 + Math.min(0, d), 10, P.legs, INK, 5);
    ctx.beginPath(); ctx.ellipse(side * 26, -12 + Math.min(0, d), 27, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    F.line(ctx, side * 26 - 18, -10 + Math.min(0, d), side * 26 + 18, -10 + Math.min(0, d), '#9aa6c8', 4);
  }
  if (P.girl) {
    F.poly(ctx, [[-60, -140], [60, -140], [78, -80], [-78, -80]], P.skirt, INK, 6);
    F.rrect(ctx, -58, -208, 116, 82, 34, P.body, INK, 6);
  } else {
    F.rrect(ctx, -62, -208, 124, 126, 36, P.body, INK, 6);
    F.rrect(ctx, -34, -170, 68, 44, 10, '#5b8ae6', INK, 4);
    F.circle(ctx, -40, -186, 7, YEL, INK, 3);
    F.circle(ctx, 40, -186, 7, YEL, INK, 3);
  }
  arm(ctx, -1, o.armL !== undefined ? o.armL : 0.18, P.body, o.holdL);
  arm(ctx, 1, o.armR !== undefined ? o.armR : 0.18, P.body, o.holdR);
  // cabeca
  F.circle(ctx, 0, -300, 100, SKIN, INK, 6);
  if (P.girl) {
    // franja
    ctx.save();
    ctx.beginPath(); ctx.arc(0, -300, 103, 0, Math.PI * 2); ctx.clip();
    ctx.beginPath();
    ctx.moveTo(-110, -290);
    ctx.quadraticCurveTo(-70, -318, -40, -334);
    ctx.quadraticCurveTo(-10, -316, 10, -340);
    ctx.quadraticCurveTo(50, -312, 110, -300);
    ctx.lineTo(110, -420); ctx.lineTo(-110, -420); ctx.closePath();
    ctx.fillStyle = P.hair; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, -300, 100, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    F.rrect(ctx, -116, -330, 36, 150, 18, P.hair, INK, 5);
    F.rrect(ctx, 80, -330, 36, 150, 18, P.hair, INK, 5);
  } else {
    // bone verde
    ctx.save();
    ctx.beginPath(); ctx.arc(0, -300, 106, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = P.cap;
    ctx.fillRect(-120, -420, 240, 100);
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, -300, 106, Math.PI * 1.12, Math.PI * 1.88);
    ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -318, 108, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = P.capDark; ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
    F.circle(ctx, 0, -404, 9, P.capDark, INK, 4);
  }
  face(ctx, o);
  if (o.earrings) {
    // brincos (argola dourada + brilho)
    for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.arc(side * 101, -262, 13, 0, Math.PI * 2);
      ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = 4; ctx.strokeStyle = YEL; ctx.stroke();
    }
    if (o.sparkle) {
      const a = 0.5 + 0.5 * Math.sin((o.t || 0) * 6);
      ctx.save(); ctx.globalAlpha = a;
      for (const side of [-1, 1]) sparkle(ctx, side * 128, -290, 16);
      ctx.restore();
    }
  }
  ctx.restore();
}
function sparkle(ctx, x, y, r, col = '#ffffff') {
  ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fillStyle = col; ctx.fill();
}
const matheus = (ctx, x, o) => kid(ctx, MATHEUS, x, FY, S, Object.assign({ seed: 0 }, o));
const mari = (ctx, x, o) => kid(ctx, MARI, x, FY, S, Object.assign({ seed: 1.3 }, o));
// cabeca (centro) do personagem na tela
const headY = FY - 300 * S;
// alcance do braco (a=1.0) em px de tela: maos se tocam quando a distancia e 2*REACH
const REACH = S * (60 + Math.sin(1.0) * 75);

// ---------------------------------------------------------------------------
// Cenarios
// ---------------------------------------------------------------------------
function buildings(ctx, baseY, seed, color, win, minH, maxH, scroll, winOn) {
  const step = 205;
  const n = Math.ceil((W + 420) / step);
  const period = n * step;
  for (let i = 0; i < n; i++) {
    const x = ((((i * step - scroll) % period) + period) % period) - 210;
    const w = 150 + F.hash(i + seed) * 70;
    const h = minH + F.hash(i * 3 + seed) * (maxH - minH);
    ctx.fillStyle = color;
    ctx.fillRect(x, baseY - h, w, h);
    const cols = Math.floor((w - 30) / 44);
    const rows = Math.floor((h - 50) / 62);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const on = F.hash(i * 31 + r * 7 + c * 3 + seed) < winOn;
        ctx.fillStyle = on ? win : 'rgba(0,0,0,0.18)';
        ctx.fillRect(x + 20 + c * 44, baseY - h + 30 + r * 62, 24, 32);
      }
    }
  }
}
function moon(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 3);
  g.addColorStop(0, 'rgba(255,248,225,0.35)');
  g.addColorStop(1, 'rgba(255,248,225,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  F.circle(ctx, x, y, r, '#f4f0e4');
  F.circle(ctx, x - r * 0.3, y - r * 0.2, r * 0.18, 'rgba(0,0,0,0.06)');
  F.circle(ctx, x + r * 0.35, y + r * 0.3, r * 0.12, 'rgba(0,0,0,0.06)');
}
function lamp(ctx, x, on = 1) {
  const top = GY - 560;
  ctx.save();
  ctx.globalAlpha = on;
  const g = ctx.createRadialGradient(x + 40, top + 20, 10, x + 40, top + 20, 280);
  g.addColorStop(0, 'rgba(255,214,140,0.55)');
  g.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - 260, top - 260, 600, 560);
  ctx.fillStyle = 'rgba(255,214,140,0.10)';
  ctx.beginPath(); ctx.moveTo(x + 20, top + 30); ctx.lineTo(x + 60, top + 30); ctx.lineTo(x + 260, FY + 20); ctx.lineTo(x - 180, FY + 20); ctx.closePath(); ctx.fill();
  ctx.restore();
  F.line(ctx, x, GY + 20, x, top, '#1a1534', 14);
  F.line(ctx, x, top, x + 40, top, '#1a1534', 12);
  F.rrect(ctx, x + 18, top - 4, 48, 26, 8, '#ffe2a3', '#1a1534', 5);
}
function ground(ctx, col, line) {
  ctx.fillStyle = col;
  ctx.fillRect(0, GY, W, H - GY);
  ctx.fillStyle = line;
  ctx.fillRect(0, GY, W, 10);
}
function nightCity(ctx, lt, o = {}) {
  const sc = o.scroll || 0;
  F.skyGradient(ctx, '#15113a', '#40306f', 0, GY);
  F.stars(ctx, 70, 11, lt, 760);
  moon(ctx, 860, 250, 62);
  buildings(ctx, GY, 3, '#2a2157', 'rgba(230,190,90,0.55)', 420, 820, sc * 0.4, 0.45);
  buildings(ctx, GY, 7, '#382c70', '#ffd36b', 250, 560, sc, 0.55);
  ground(ctx, '#231c47', '#2f2660');
  for (let k = 0; k < 6; k++) {
    const x = ((((k * 220 - sc * 1.3) % 1320) + 1320) % 1320) - 120;
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(x, 1560, 120, 14);
  }
  if (o.lamp !== false) lamp(ctx, ((((o.lampX || 900) - sc) % 1500) + 1500) % 1500 - 200);
  if (o.dim) {
    ctx.fillStyle = `rgba(8,5,25,${o.dim})`;
    ctx.fillRect(0, 0, W, H);
  }
}
function tree(ctx, x, y, r, c1, c2) {
  F.rrect(ctx, x - 18, y - 40, 36, 160, 12, '#7a5636', INK, 5);
  F.circle(ctx, x - r * 0.55, y - 60, r * 0.7, c2, INK, 5);
  F.circle(ctx, x + r * 0.55, y - 60, r * 0.7, c2, INK, 5);
  F.circle(ctx, x, y - 120, r, c1, INK, 5);
  F.circle(ctx, x - r * 0.25, y - 150, r * 0.3, 'rgba(255,255,255,0.12)');
}
function bench(ctx, x) {
  const wood = '#9a6438', dark = '#6e4424';
  F.rrect(ctx, x - 280, FY - 330, 560, 34, 10, wood, INK, 5);
  F.rrect(ctx, x - 280, FY - 280, 560, 34, 10, wood, INK, 5);
  F.rrect(ctx, x - 300, FY - 190, 600, 36, 10, wood, INK, 5);
  for (const dx of [-250, 250]) F.rrect(ctx, x + dx - 12, FY - 330, 24, 330, 6, dark, INK, 5);
}
function sunsetPark(ctx, lt, sc = 0) {
  F.skyGradient(ctx, '#f8d39a', '#eea59d', 0, GY);
  F.circle(ctx, 540, 820, 150, 'rgba(255,236,190,0.75)');
  buildings(ctx, GY, 21, 'rgba(196,120,130,0.55)', 'rgba(255,230,170,0.5)', 250, 520, sc * 0.3, 0.3);
  F.cloud(ctx, ((140 - sc * 0.2 + lt * 8) % 1300 + 1300) % 1300 - 150, 300, 1.1, 0.8, '#fff4e6');
  F.cloud(ctx, ((700 - sc * 0.2 + lt * 6) % 1300 + 1300) % 1300 - 150, 420, 0.8, 0.7, '#fff4e6');
  const off = (v) => ((((v - sc) % 1500) + 1500) % 1500) - 230;
  tree(ctx, off(150), GY - 220, 150, '#5fae5e', '#4b9450');
  tree(ctx, off(930), GY - 200, 170, '#5fae5e', '#4b9450');
  tree(ctx, off(1240), GY - 230, 140, '#68b866', '#4b9450');
  ground(ctx, '#6aae5a', '#589a4c');
  ctx.fillStyle = '#e1c99a';
  ctx.fillRect(0, GY + 90, W, 90);
  bench(ctx, off(770) - 230);
}
function cafe(ctx, lt) {
  F.skyGradient(ctx, '#f5dcb6', '#e9c294', 0, GY);
  // janela grande
  F.rrect(ctx, 110, 380, 860, 560, 30, '#a6d8f2', '#6e4a2e', 18);
  ctx.save();
  F.rrPath(ctx, 120, 390, 840, 540, 24); ctx.clip();
  buildings(ctx, 940, 41, '#c3dcef', 'rgba(255,255,255,0.7)', 200, 420, lt * 6, 0.5);
  F.cloud(ctx, 220 + lt * 10, 470, 0.9, 0.9);
  ctx.restore();
  F.line(ctx, 540, 380, 540, 940, '#6e4a2e', 14);
  // luminarias
  for (const x of [270, 810]) {
    F.line(ctx, x, 0, x, 150, '#3a2a1e', 5);
    F.poly(ctx, [[x - 60, 210], [x + 60, 210], [x + 30, 150], [x - 30, 150]], '#2f6f5a', INK, 5);
    F.circle(ctx, x, 216, 16, '#ffe9a8');
  }
  ground(ctx, '#a8744e', '#8e5f3e');
  // mesa entre os dois
  F.rrect(ctx, 400, 1080, 280, 30, 12, '#fdf6ec', INK, 6);
  F.rrect(ctx, 528, 1110, 24, 180, 6, '#6e4a2e', INK, 5);
  for (const [x, col] of [[460, '#ffffff'], [620, '#ffffff']]) {
    F.rrect(ctx, x - 28, 1030, 56, 52, 10, col, INK, 5);
    ctx.beginPath(); ctx.arc(x + 30, 1056, 13, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    for (let k = 0; k < 2; k++) {
      const ph = (lt * 0.6 + k * 0.5) % 1;
      ctx.save();
      ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
      F.line(ctx, x - 8 + k * 16 + Math.sin(lt * 3 + k) * 6, 1018 - ph * 70, x - 8 + k * 16 + Math.sin(lt * 3 + k + 1) * 6, 1000 - ph * 70, '#ffffff', 6);
      ctx.restore();
    }
  }
}
function room(ctx, lt) {
  F.skyGradient(ctx, '#211a4a', '#352b68', 0, GY);
  F.rrect(ctx, 600, 330, 380, 440, 18, '#120e30', '#4b3f86', 16);
  ctx.save();
  F.rrPath(ctx, 608, 338, 364, 424, 12); ctx.clip();
  F.stars(ctx, 20, 5, lt, 700);
  moon(ctx, 800, 470, 52);
  ctx.restore();
  F.line(ctx, 790, 330, 790, 770, '#4b3f86', 12);
  F.line(ctx, 600, 550, 980, 550, '#4b3f86', 12);
  ground(ctx, '#1d1740', '#2a2257');
}
function pastelSky(ctx, lt) {
  F.skyGradient(ctx, '#211a4d', '#e3a8c2', 0, GY);
  F.stars(ctx, 90, 31, lt, 900);
  // estrela cadente
  const ph = (lt * 0.35) % 1;
  if (ph < 0.35) {
    const u = ph / 0.35;
    const x = 980 - u * 520, y = 160 + u * 260;
    ctx.save();
    ctx.globalAlpha = Math.sin(u * Math.PI);
    const g = ctx.createLinearGradient(x, y, x + 160, y - 80);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 160, y - 80); ctx.stroke();
    ctx.restore();
  }
  moon(ctx, 830, 300, 58);
  buildings(ctx, GY, 51, 'rgba(90,70,140,0.85)', 'rgba(255,220,150,0.85)', 260, 600, 0, 0.45);
  ground(ctx, '#3a2f6a', '#4a3d80');
}

// ---------------------------------------------------------------------------
// Elementos de interface (iguais ao videoteste)
// ---------------------------------------------------------------------------
function topTag(ctx, str, lt, t0, y = 300) {
  if (lt < t0) return;
  F.panel(ctx, [str], W / 2, y, { size: 50, fill: '#efeafb', color: '#2a2357', scale: pop(t0, lt), padX: 30, padY: 14 });
}
function titleLines(ctx, l1, l2, lt) {
  const a = F.clamp(lt / 0.5, 0, 1);
  ctx.save();
  ctx.globalAlpha = a;
  F.text(ctx, l1, W / 2, 300, { size: 74, fill: '#ffffff', stroke: '#15113a', lw: 14 });
  F.text(ctx, l2, W / 2, 392, { size: 74, fill: YEL, stroke: '#15113a', lw: 14 });
  ctx.restore();
}
function musicCard(ctx, lt, t0, title = 'the perfect pair', artist = 'BEABADOOBEE') {
  if (lt < t0) return;
  const a = pop(t0, lt, 0.4);
  ctx.save();
  ctx.translate(W / 2, 230);
  ctx.scale(a, a);
  F.rrect(ctx, -320, -66, 640, 132, 66, '#1d1838', '#8f84d8', 5);
  // vinil girando
  ctx.save();
  ctx.translate(-250, 0);
  ctx.rotate(lt * 2.5);
  F.circle(ctx, 0, 0, 46, '#0d0b1a', '#8f84d8', 3);
  for (const r of [36, 28]) F.circle(ctx, 0, 0, r, null, 'rgba(255,255,255,0.15)', 2);
  F.circle(ctx, 0, 0, 16, '#6f8cff');
  F.line(ctx, 0, -40, 0, -24, 'rgba(255,255,255,0.4)', 4);
  F.circle(ctx, 0, 0, 4, '#0d0b1a');
  ctx.restore();
  ctx.font = `50px ${F.F_BOLD}`;
  const tSize = Math.min(50, Math.floor(50 * 400 / ctx.measureText(title).width)); // titulos longos encolhem
  F.text(ctx, title, 10, -16, { size: tSize, fill: '#ffffff', font: F.F_BOLD });
  ctx.font = `28px ${F.F_BOLD}`;
  const aSize = Math.min(28, Math.floor(28 * 400 / ctx.measureText(artist).width)); // nomes longos encolhem
  F.text(ctx, artist, 10, 30, { size: aSize, fill: '#b9b2ea', font: F.F_BOLD });
  for (let k = 0; k < 5; k++) {
    const h = 14 + Math.abs(Math.sin(lt * (5 + k) + k * 1.7)) * 36;
    F.rrect(ctx, 228 + k * 13, -h / 2, 8, h, 4, YEL);
  }
  ctx.restore();
}
function note(ctx, x, y, s, col, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 16, 12, -0.4, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
  F.line(ctx, 14, -4, 14, -58, col, 6);
  ctx.beginPath(); ctx.moveTo(14, -58); ctx.quadraticCurveTo(34, -48, 30, -28); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
  ctx.restore();
}
function floatingNotes(ctx, lt, x0, x1, y0, y1, n = 6, seed = 0) {
  const cols = [YEL, '#b9b2ea', '#ffffff'];
  for (let k = 0; k < n; k++) {
    const ph = (lt * 0.22 + F.hash(k + seed)) % 1;
    const x = x0 + F.hash(k * 3 + seed) * (x1 - x0) + Math.sin(lt * 1.5 + k) * 18;
    const y = y1 - ph * (y1 - y0);
    note(ctx, x, y, 0.8 + F.hash(k + 9 + seed) * 0.5, cols[k % 3], Math.sin(ph * Math.PI) * 0.9);
  }
}
function heartPop(ctx, x, y, size, lt, t0) {
  if (lt < t0) return;
  const a = pop(t0, lt, 0.4) * (1 + 0.06 * Math.sin(lt * 5));
  F.heart(ctx, x, y - (lt - t0) * 6, size * a, '#ff5c7a', INK, 6);
}
function floatingHearts(ctx, lt, n, seed) {
  for (let k = 0; k < n; k++) {
    const ph = (lt * 0.2 + F.hash(k + seed)) % 1;
    const x = 140 + F.hash(k * 5 + seed) * 800 + Math.sin(lt * 1.2 + k) * 20;
    const y = 1150 - ph * 700;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    F.heart(ctx, x, y, 40 + F.hash(k + seed + 2) * 30, '#ff7a96', INK, 4);
    ctx.restore();
  }
}
function phone(ctx, hx, hy, broken) {
  F.rrect(ctx, hx - 30, hy - 96, 60, 104, 12, '#15121f', INK, 5);
  F.rrect(ctx, hx - 22, hy - 86, 44, 80, 6, broken ? '#4d5470' : '#9fb7ff');
  F.heart(ctx, hx, hy - 44, 34, broken ? '#7a5a6a' : '#ff5c7a');
  if (broken) {
    ctx.beginPath(); ctx.moveTo(hx - 2, hy - 64); ctx.lineTo(hx + 6, hy - 50); ctx.lineTo(hx - 4, hy - 40); ctx.lineTo(hx + 4, hy - 28);
    ctx.lineWidth = 4; ctx.strokeStyle = '#15121f'; ctx.stroke();
  }
}
function clockBadge(ctx, str) {
  F.circle(ctx, 150, 430, 72, '#ffffff', INK, 5);
  F.text(ctx, str, 150, 433, { size: 40, fill: INK, font: F.F_BOLD });
}
function hourglass(ctx, x, y, lt, t0) {
  if (lt < t0) return;
  const a = pop(t0, lt);
  const u = F.clamp((lt - t0) / 2.5, 0, 1);
  ctx.save();
  ctx.translate(x, y); ctx.scale(a, a);
  F.rrect(ctx, -60, -110, 120, 18, 6, '#9a6438', INK, 5);
  F.rrect(ctx, -60, 92, 120, 18, 6, '#9a6438', INK, 5);
  F.poly(ctx, [[-46, -92], [46, -92], [6, 0], [46, 92], [-46, 92], [-6, 0]], 'rgba(220,235,255,0.35)', INK, 5);
  F.poly(ctx, [[-36 * (1 - u), -80 + 70 * u], [36 * (1 - u), -80 + 70 * u], [0, -6]], YEL);
  F.poly(ctx, [[-40, 88], [40, 88], [0, 88 - 70 * u]], YEL);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Legenda com destaque em amarelo
// highlight: lista de palavras (ou expressoes de 2 palavras, ex. 'outro dia')
// ---------------------------------------------------------------------------
function makeCaption(highlight) {
  const HL = new Set(highlight.filter((h) => !h.includes(' ')).map(norm));
  const PAIRS = highlight.filter((h) => h.includes(' ')).map((h) => h.split(' ').map(norm));
  return function caption(ctx, str, age) {
    const size = 94;
    ctx.save();
    ctx.font = `${size}px ${F.F_IMPACT}`;
    const words = String(str).toUpperCase().split(/\s+/).filter(Boolean);
    const space = ctx.measureText(' ').width;
    const lines = [];
    let cur = [], curW = 0;
    for (const w of words) {
      const ww = ctx.measureText(w).width;
      const nw = cur.length ? curW + space + ww : ww;
      if (nw > W - 130 && cur.length) { lines.push({ cur, w: curW }); cur = [w]; curW = ww; } else { cur.push(w); curW = nw; }
    }
    if (cur.length) lines.push({ cur, w: curW });
    const lh = size * 1.06;
    const p = 1 + 0.16 * Math.max(0, 1 - age / 0.11);
    ctx.translate(W / 2, F.CAP_Y);
    ctx.scale(p, p);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    // marca as palavras destacadas (simples ou pares consecutivos)
    const ns = words.map(norm);
    const mark = ns.map((n) => HL.has(n));
    for (const [p0, p1] of PAIRS) {
      for (let k = 0; k < ns.length; k++) {
        if (ns[k] === p0 && ns[k + 1] === p1) { mark[k] = true; mark[k + 1] = true; }
        if (k === 0 && ns[0] === p1) mark[0] = true;           // par quebrado entre legendas
        if (k === ns.length - 1 && ns[k] === p0) mark[k] = true;
      }
    }
    let idx = 0;
    lines.forEach((ln, i) => {
      const y = (i - (lines.length - 1) / 2) * lh;
      let x = -ln.w / 2;
      for (const w of ln.cur) {
        ctx.lineWidth = 18;
        ctx.strokeStyle = '#000';
        ctx.strokeText(w, x, y);
        ctx.fillStyle = mark[idx++] ? YEL : '#ffffff';
        ctx.fillText(w, x, y);
        x += ctx.measureText(w).width + space;
      }
    });
    ctx.restore();
  };
}

// ---------------------------------------------------------------------------
// Pecas compartilhadas por varios episodios
// ---------------------------------------------------------------------------
function ring(ctx, x, y, r, lw = 10) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.lineWidth = lw + 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = lw; ctx.strokeStyle = YEL; ctx.stroke();
}
// balao de pensamento (nuvem)
function thought(ctx, cx, cy, w, h, lt, t0, scale = 1) {
  if (lt < t0 || scale <= 0.01) return;
  const a = pop(t0, lt, 0.4) * scale;
  const blobs = [];
  const n = 9;
  for (let k = 0; k < n; k++) {
    const ang = (k / n) * Math.PI * 2;
    blobs.push([Math.cos(ang) * w * 0.42, Math.sin(ang) * h * 0.36, Math.min(w, h) * 0.3]);
  }
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(a, a);
  ctx.fillStyle = INK;
  for (const [x, y, r] of blobs) { ctx.beginPath(); ctx.arc(x, y, r + 7, 0, Math.PI * 2); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(0, 0, w * 0.45 + 7, h * 0.4 + 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  for (const [x, y, r] of blobs) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(0, 0, w * 0.45, h * 0.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function brokenHeart(ctx, x, y, size, lt, t0) {
  if (lt < t0) return;
  const a = pop(t0, lt, 0.4);
  const split = F.clamp((lt - t0 - 0.4) / 0.6, 0, 1) * 14;
  ctx.save();
  ctx.translate(x, y); ctx.scale(a, a);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.beginPath();
    if (side < 0) { ctx.moveTo(-200, -200); ctx.lineTo(4, -200); ctx.lineTo(-10, -20); ctx.lineTo(12, 10); ctx.lineTo(-4, 200); ctx.lineTo(-200, 200); }
    else { ctx.moveTo(200, -200); ctx.lineTo(4, -200); ctx.lineTo(-10, -20); ctx.lineTo(12, 10); ctx.lineTo(-4, 200); ctx.lineTo(200, 200); }
    ctx.closePath(); ctx.clip();
    ctx.translate(side * split, side * split * 0.3);
    ctx.rotate(side * split * 0.01);
    F.heart(ctx, 0, 0, size, '#c9506a', INK, 6);
    ctx.restore();
  }
  ctx.restore();
}
function flowers(ctx, hx, hy) {
  const tops = [[-22, -78, '#ff6b8a'], [4, -92, YEL], [26, -74, '#b58cff'], [-6, -64, '#ff9f5a']];
  for (const [dx, dy] of tops) F.line(ctx, hx, hy, hx + dx, hy + dy, '#3f8f4e', 6);
  for (const [dx, dy, col] of tops) {
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      F.circle(ctx, hx + dx + Math.cos(a) * 11, hy + dy + Math.sin(a) * 11, 9, col, INK, 3);
    }
    F.circle(ctx, hx + dx, hy + dy, 7, '#fff3c4', INK, 3);
  }
  F.poly(ctx, [[hx - 20, hy - 30], [hx + 20, hy - 30], [hx + 8, hy + 14], [hx - 8, hy + 14]], '#f4f1fb', INK, 4);
}
function calendar(ctx, x, y, lt, t0) {
  if (lt < t0) return;
  const a = pop(t0, lt, 0.4);
  ctx.save();
  ctx.translate(x, y); ctx.scale(a, a);
  F.rrect(ctx, -90, -80, 180, 170, 20, '#ffffff', INK, 6);
  F.rrect(ctx, -90, -80, 180, 50, 20, '#e8608c', INK, 6);
  ctx.fillStyle = '#e8608c'; ctx.fillRect(-87, -50, 174, 18);
  for (const dx of [-45, 45]) F.rrect(ctx, dx - 8, -100, 16, 40, 6, '#d3d6de', INK, 4);
  F.heart(ctx, 0, 30, 70, '#ff5c7a', INK, 5);
  ctx.restore();
}
// cartao de conversa. msgs: [{ t0, side: 'me'|'her', text, seen }]
function chat(ctx, msgs, lt, o = {}) {
  const x = o.x || 250, y = o.y || 300, w = o.w || 620, h = o.h || 420;
  F.rrect(ctx, x, y, w, h, 34, '#f4f1fb', INK, 6);
  F.rrect(ctx, x, y, w, 84, 34, '#3b2f78');
  ctx.fillStyle = '#3b2f78'; ctx.fillRect(x, y + 50, w, 34);
  F.circle(ctx, x + 56, y + 42, 26, '#e8608c', INK, 4);
  F.text(ctx, o.name || 'Mari', x + 100, y + 44, { size: 38, fill: '#ffffff', align: 'left', font: F.F_BOLD });
  ctx.save();
  F.rrPath(ctx, x + 6, y + 86, w - 12, h - 92, 28); ctx.clip();
  let yy = y + 130 - (o.scroll || 0);
  for (const m of msgs) {
    if (lt < m.t0) continue;
    const a = pop(m.t0, lt, 0.3);
    ctx.font = `34px ${F.F_BOLD}`;
    const tw = ctx.measureText(m.text).width + 50;
    const bx = m.side === 'me' ? x + w - 30 - tw : x + 30;
    ctx.save();
    ctx.translate(bx + tw / 2, yy);
    ctx.scale(a, a);
    F.rrect(ctx, -tw / 2, -32, tw, 64, 30, m.side === 'me' ? '#7a6ce0' : '#ffffff', INK, 4);
    F.text(ctx, m.text, 0, 2, { size: 34, fill: m.side === 'me' ? '#ffffff' : INK, font: F.F_BOLD });
    ctx.restore();
    if (m.seen && lt > m.seen) F.text(ctx, 'visto', bx + tw - 40, yy + 48, { size: 24, fill: '#8a84a8', font: F.F_BOLD });
    yy += m.seen ? 92 : 72;
  }
  ctx.restore();
}

module.exports = {
  GY, FY, S, INK, SKIN, YEL, MATHEUS, MARI, kid, matheus, mari, headY, REACH,
  buildings, moon, lamp, ground, nightCity, tree, bench, sunsetPark, cafe, room, pastelSky,
  topTag, titleLines, musicCard, note, floatingNotes, heartPop, floatingHearts, phone, clockBadge, hourglass,
  makeCaption, sparkle, ring, thought, brokenHeart, flowers, calendar, chat,
};
