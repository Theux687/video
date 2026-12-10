'use strict';
/**
 * src/script_backtofriends.js
 * "back to friends" (sombr) — formato normal. Tema: a linha confusa entre amizade e amor;
 * depois de cruzar a linha, voltar a ser so amigo nao funciona. Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se você pudesse voltar a ser só amigo de alguém, depois de já ter sentido tudo por essa pessoa?',
    cues: ['voltar', 'sentido'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o sombr canta em Back to Friends, uma música sobre a linha confusa entre amizade e amor.',
    cues: ['sombr', 'linha'],
  },
  {
    id: 'amigos',
    narration: 'Matheus e Mari eram amigos há anos. Assistiam séries juntos, dividiam pipoca, e nunca imaginaram que algo mudaria.',
    cues: ['séries', 'mudaria'],
  },
  {
    id: 'noite',
    narration: 'Até uma noite de chuva, em que a conversa foi longa, os olhares ficaram e, sem perceber, eles se beijaram.',
    cues: ['chuva', 'beijaram'],
  },
  {
    id: 'manha',
    narration: 'No dia seguinte, ela mandou uma mensagem: será que a gente pode voltar a ser como era antes? Ele leu três vezes.',
    cues: ['mensagem', 'antes'],
  },
  {
    id: 'fingiu',
    narration: 'Ele respondeu que sim, claro. Mas por dentro, só pensava: como voltar a ser amigo de quem você já beijou?',
    cues: ['respondeu', 'beijou'],
  },
  {
    id: 'dificil',
    narration: 'Os dias ficaram estranhos. Cada abraço durava demais, cada risada doía um pouco, e o silêncio entre eles pesava.',
    cues: ['abraço', 'silêncio'],
  },
  {
    id: 'conversa',
    narration: 'Até que ele não aguentou mais. Foi até ela e disse: eu tentei, mas não consigo fingir que nada aconteceu.',
    cues: ['aguentou', 'fingir'],
  },
  {
    id: 'ela',
    narration: 'Ela ficou calada, e então admitiu que também tinha medo de perder a amizade, e de perder o que sentia.',
    cues: ['calada', 'medo'],
  },
  {
    id: 'fim',
    narration: 'No fim, algumas linhas não voltam atrás. Falar a verdade é melhor do que fingir que tudo é como antes.',
    cues: ['linhas', 'verdade'],
  },
];
const highlight = [
  'voltar', 'sentido', 'linha', 'mudaria', 'chuva', 'beijaram', 'mensagem', 'beijou', 'silêncio',
  'fingir', 'medo', 'linhas', 'verdade',
];
module.exports = { scenes, highlight };
