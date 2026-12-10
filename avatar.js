'use strict';
/**
 * avatar.js — foto de perfil quadrada (1080x1080) com Matheus e Mari.
 *   node avatar.js  ->  Downloads\foto_perfil.png
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createCanvas } = require('canvas');
const F = require('./src/flat');
const { FY, nightCity, matheus, mari, floatingNotes, heartPop } = require('./src/chibi');

F.ensureFonts();
const cv = createCanvas(F.W, F.H);
const ctx = cv.getContext('2d');
const lt = 2.4;
nightCity(ctx, lt, { lampX: 140, dim: 0 });
floatingNotes(ctx, lt, 160, 920, 640, 1000, 6, 7);
matheus(ctx, 400, { t: lt, face: 'happy', look: 1 });
mari(ctx, 690, { t: lt, face: 'happy', look: -1 });
heartPop(ctx, 545, 700, 110, lt, 0.2);

// recorte quadrado centrado nos personagens (cabeca ~y=740, pes ~y=FY)
const SIZE = 1080;
const top = Math.round((F.H - SIZE) / 2) + 40;
const out = createCanvas(SIZE, SIZE);
out.getContext('2d').drawImage(cv, 0, top, SIZE, SIZE, 0, 0, SIZE, SIZE);
const dest = path.join(os.homedir(), 'Downloads', 'foto_perfil.png');
fs.writeFileSync(dest, out.toBuffer('image/png'));
console.log('ok', dest, 'FY=', FY);
