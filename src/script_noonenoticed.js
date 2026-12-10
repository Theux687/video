'use strict';
/**
 * src/script_noonenoticed.js
 * "No One Noticed" (The Marias) — gancho -> musica/artista -> historia -> licao.
 * Tema: sentir-se invisivel num relacionamento distante; ser visto e uma forma de amor.
 * Protagonista: Matheus. Meta: ~1:10 (10 cenas, ~1050 caracteres).
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se você estivesse desmoronando por dentro e ninguém, nem a pessoa que você ama, percebesse?',
    cues: ['desmoronando', 'percebesse'],
  },
  {
    id: 'musica',
    narration:
      'É sobre isso que The Marías canta em No One Noticed, uma música sobre se sentir invisível até quando está acompanhado.',
    cues: ['invisível', 'acompanhado'],
  },
  {
    id: 'inicio',
    narration:
      'Matheus e Mari estavam juntos, mas o namoro parecia à distância. Ela vivia com a cabeça longe, presa no celular.',
    cues: ['distância', 'celular'],
  },
  {
    id: 'jantar',
    narration: 'Nos jantares, ele contava do dia e ela só respondia: aham. Ele fingia que estava tudo bem, e a conversa morria.',
    cues: ['aham', 'fingia'],
  },
  {
    id: 'sozinho',
    narration: 'Em casa, deitado no escuro, ele ficava olhando o teto. Às vezes sentia que podia sumir e ninguém ia notar.',
    cues: ['escuro', 'sumir'],
  },
  {
    id: 'amigos',
    narration: 'Com os amigos, ele era o mais animado da mesa. Ninguém percebia o cansaço por trás do sorriso.',
    cues: ['animado', 'sorriso'],
  },
  {
    id: 'coragem',
    narration: 'Até que um dia, ele cansou de fingir. Respirou fundo e disse: Mari, eu preciso que você me enxergue.',
    cues: ['cansou', 'enxergue'],
  },
  {
    id: 'notou',
    narration: 'Ela largou o celular e, pela primeira vez em meses, olhou nos olhos dele. E viu tudo o que tinha deixado passar.',
    cues: ['largou', 'olhos'],
  },
  {
    id: 'abraco',
    narration: 'Ela pediu desculpa, chorando. Ele a abraçou, e os dois entenderam que amor precisa de presença, não só companhia.',
    cues: ['desculpa', 'presença'],
  },
  {
    id: 'fim',
    narration: 'No fim, ser visto é um dos jeitos mais bonitos de ser amado. Então fale, antes que o silêncio pese demais.',
    cues: ['visto', 'silêncio'],
  },
];
const highlight = [
  'desmoronando', 'invisível', 'distância', 'celular', 'aham', 'fingia', 'sumir', 'sorriso', 'enxergue',
  'olhos', 'presença', 'visto', 'silêncio',
];
module.exports = { scenes, highlight };
