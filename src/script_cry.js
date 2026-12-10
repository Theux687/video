'use strict';
/**
 * src/script_cry.js
 * "Cry" (Cigarettes After Sex) — gancho -> musica/artista -> historia -> licao.
 * Tema: admitir que pode machucar quem ama; ser honesto em vez de prometer o que nao da. Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se você soubesse que ia machucar quem mais te ama, e mesmo assim tivesse medo de se entregar?',
    cues: ['machucar', 'medo'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o Cigarettes After Sex canta em Cry, uma música sobre admitir que você pode fazer o outro chorar.',
    cues: ['admitir', 'chorar'],
  },
  {
    id: 'mari',
    narration: 'Mari amava o Matheus de verdade. Mandava mensagem de bom dia, guardava lugar, esperava por ele com carinho.',
    cues: ['mensagem', 'esperava'],
  },
  {
    id: 'distante',
    narration: 'Mas ele vivia distante. Demorava para responder, sumia por dias, e quando voltava, agia como se nada tivesse acontecido.',
    cues: ['distante', 'sumia'],
  },
  {
    id: 'culpa',
    narration: 'Toda vez que ela chorava, ele sentia a culpa pesar. Prometia mudar, e prometia de novo, sem conseguir cumprir.',
    cues: ['chorava', 'prometia'],
  },
  {
    id: 'percebeu',
    narration: 'Numa noite, sozinho, ele percebeu a verdade: tinha medo de se prender, e usava o amor dela como abrigo.',
    cues: ['percebeu', 'medo'],
  },
  {
    id: 'conversa',
    narration: 'No dia seguinte, ele a chamou e foi sincero. Disse que não sabia se conseguiria dar o que ela merecia.',
    cues: ['sincero', 'merecia'],
  },
  {
    id: 'chorou',
    narration: 'Ela chorou em silêncio. Doeu, mas pela primeira vez ele não prometeu nada que não pudesse cumprir.',
    cues: ['chorou', 'prometeu'],
  },
  {
    id: 'depois',
    narration: 'Os dois se afastaram. Ele foi cuidar de si e entender seus medos, e ela foi reencontrar a própria alegria.',
    cues: ['cuidar', 'alegria'],
  },
  {
    id: 'fim',
    narration: 'No fim, ser honesto dói, mas machuca bem menos do que mentir com carinho e quebrar o coração de alguém aos poucos.',
    cues: ['honesto', 'mentir'],
  },
];
const highlight = [
  'machucar', 'admitir', 'chorar', 'sumia', 'culpa', 'medo', 'sincero', 'prometeu', 'alegria', 'honesto', 'mentir',
];
module.exports = { scenes, highlight };
