'use strict';
/**
 * src/script_confidence.js
 * "Confidence" (Kim) — gancho -> musica/artista -> historia -> licao.
 * Tema: amor guardado em silencio e o medo de ser sincero. Protagonista: Matheus.
 * Meta: ~1:10 (10 cenas, ~1020 caracteres).
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se a pessoa que você mais ama só te procurasse para falar de outro, e você não tivesse coragem de dizer o que sente?',
    cues: ['outro', 'coragem'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que a Kim canta em Confidence, uma música sobre um amor guardado em silêncio e o medo de falar a verdade.',
    cues: ['silêncio', 'verdade'],
  },
  {
    id: 'amiga',
    narration: 'Matheus e Mari eram melhores amigos. Toda noite ela ligava, e ele atendia, só para ouvir a voz dela.',
    cues: ['amigos', 'ligava'],
  },
  {
    id: 'namorado',
    narration: 'Ela chorava pelo namorado, que esquecia datas, cancelava encontros e nunca ouvia o que ela dizia.',
    cues: ['chorava', 'cancelava'],
  },
  {
    id: 'ouve',
    narration: 'Matheus tentava consolar, mas por dentro sentia o coração apertar. Quem ela merecia estava bem ali.',
    cues: ['consolar', 'apertar'],
  },
  {
    id: 'segredo',
    narration: 'Ele ensaiava a confissão no espelho. Mas na hora, a coragem sumia e ele só dizia: tá tudo bem.',
    cues: ['espelho', 'sumia'],
  },
  {
    id: 'dilema',
    narration: 'Ficava dividido: ser sincero e arriscar a amizade, ou ficar calado e se perder aos poucos?',
    cues: ['sincero', 'calado'],
  },
  {
    id: 'coragem',
    narration: 'Até que uma noite ela chorou de novo. Ele respirou fundo e disse: Mari, eu preciso te contar uma coisa.',
    cues: ['chorou', 'contar'],
  },
  {
    id: 'confissao',
    narration: 'Contou que a amava há anos. Ela ficou quieta, de olhos cheios d\'água, e disse que precisava pensar.',
    cues: ['amava', 'pensar'],
  },
  {
    id: 'fim',
    narration: 'No fim, calar também machuca. Dizer o que sente assusta, mas guardar para sempre custa muito mais.',
    cues: ['calar', 'guardar'],
  },
];
const highlight = [
  'outro', 'coragem', 'silêncio', 'verdade', 'amigos', 'chorava', 'apertar', 'sumia', 'sincero',
  'calado', 'contar', 'amava', 'pensar', 'calar', 'guardar',
];
module.exports = { scenes, highlight };
