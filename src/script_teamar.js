'use strict';
/**
 * src/script_teamar.js
 * "Te Amar Demais" (Sodre) — EXCECAO: tem uma mini-historia de abertura (3 cenas, sem musica)
 * com a pergunta "o que pesa mais?", e so depois comeca a musica e a historia (render: musicFromScene).
 * Tema: se entregar tanto que a saudade vira peso. Protagonista: Matheus.
 */
const scenes = [
  // --- mini-historia de abertura (sem musica) ---
  {
    id: 'geladeira',
    narration: 'O que pesa mais? Carregar uma geladeira sozinho até o terceiro andar,',
    cues: ['geladeira', 'andar'],
  },
  {
    id: 'demais',
    narration: 'Ou amar demais, de um jeito que ninguém vê?',
    cues: ['amar', 'ninguém'],
  },
  {
    id: 'dois',
    narration: 'Matheus já carregou os dois. Só um deles ainda pesa.',
    cues: ['dois', 'pesa'],
  },
  // --- historia (a musica comeca aqui) ---
  {
    id: 'musica',
    narration: 'Aí começa Te Amar Demais, do Sodré, uma música sobre se entregar tanto que a saudade vira peso.',
    cues: ['sodré', 'peso'],
  },
  {
    id: 'entrega',
    narration: 'Matheus conheceu a Mari e se entregou por inteiro. Fazia surpresas e colocava o mundo dela na frente do dele.',
    cues: ['entregou', 'surpresas'],
  },
  {
    id: 'tudo',
    narration: 'Ele nunca pediu nada em troca. Achava que amar era dar tudo, sem guardar nada para si.',
    cues: ['pediu', 'guardar'],
  },
  {
    id: 'embora',
    narration: 'Até que ela foi embora, dizendo que se sentia sufocada. E ele ficou sozinho, sem entender onde errou.',
    cues: ['embora', 'sufocada'],
  },
  {
    id: 'lembra',
    narration: 'Agora, tudo lembrava ela. Um café, uma música, a rua onde caminhavam. Tudo fazia a saudade pesar.',
    cues: ['café', 'saudade'],
  },
  {
    id: 'peso',
    narration: 'Foi ali que ele sentiu o peso de verdade. Carregar uma geladeira foi fácil perto de carregar tanto amor sozinho.',
    cues: ['peso', 'geladeira', 'sozinho'],
  },
  {
    id: 'entendeu',
    narration: 'Com o tempo, ele entendeu: amar demais não é errado, mas esquecer de si no meio do caminho é.',
    cues: ['entendeu', 'esquecer'],
  },
  {
    id: 'fim',
    narration: 'No fim, dá para amar com tudo, desde que sobre um pedaço para você, e o amor pese menos.',
    cues: ['pedaço', 'pese'],
  },
];
const highlight = [
  'geladeira', 'andar', 'amar', 'demais', 'sodré', 'peso', 'entregou', 'embora', 'sufocada', 'saudade',
  'sozinho', 'entendeu', 'pedaço',
];
module.exports = { scenes, highlight };
