'use strict';
/**
 * src/script_always.js
 * "Always" (Daniel Caesar) — mesmo formato: gancho -> musica/artista -> historia -> licao.
 * Tema: o fim de um namoro, o carinho que continua e torcer pela felicidade de quem foi embora.
 * Meta de duracao: ate ~1:10 (10 cenas, ~1080 caracteres).
 *   narration : vira AUDIO (ElevenLabs/Liam) e a legenda
 *   cues      : palavras da narracao usadas para sincronizar a animacao
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se você ainda amasse alguém que já seguiu em frente, e mesmo assim desejasse o melhor para essa pessoa?',
    cues: ['amasse', 'melhor'],
  },
  {
    id: 'musica',
    narration:
      'É isso que o Daniel Caesar canta em Always, uma música sobre um amor que acabou, mas que continua vivo dentro dele.',
    cues: ['acabou', 'vivo'],
  },
  {
    id: 'inicio',
    narration:
      'Matheus e Mari namoraram por três anos. Tinham planos, risadas e uma playlist só deles, que tocava em toda viagem.',
    cues: ['anos', 'playlist'],
  },
  {
    id: 'brigas',
    narration: 'Mas com o tempo vieram as brigas, o silêncio e as palavras que ninguém queria ter dito, mas que já tinham sido ditas.',
    cues: ['brigas', 'silêncio'],
  },
  {
    id: 'adeus',
    narration: 'Um dia, ela disse que não dava mais. Ele não discutiu, só ficou parado, vendo a Mari ir embora.',
    cues: ['disse', 'embora'],
  },
  {
    id: 'outra',
    narration: 'Meses depois, ele soube que ela estava com outra pessoa. Doeu muito, mas ele não conseguiu sentir raiva.',
    cues: ['outra', 'raiva'],
  },
  {
    id: 'noite',
    narration:
      'Toda noite ele relembrava tudo. O jeito que ela ria, as mensagens de bom dia, os planos que ficaram pelo caminho.',
    cues: ['noite', 'ria', 'planos'],
  },
  {
    id: 'rua',
    narration: 'Um dia eles se cruzaram na rua. Trocaram um oi tímido, um sorriso curto, e cada um seguiu o seu caminho.',
    cues: ['cruzaram', 'sorriso', 'caminho'],
  },
  {
    id: 'entendeu',
    narration: 'E ali ele entendeu. Amar também é torcer para que a pessoa seja feliz, mesmo quando não é com você.',
    cues: ['entendeu', 'feliz'],
  },
  {
    id: 'fim',
    narration: 'No fim, algumas pessoas deixam a nossa vida, mas o carinho por elas fica para sempre.',
    cues: ['carinho', 'sempre'],
  },
];
// Palavras destacadas em amarelo na legenda
const highlight = [
  'amasse', 'melhor', 'acabou', 'vivo', 'playlist', 'brigas', 'silêncio', 'embora', 'outra', 'raiva',
  'noite', 'planos', 'sorriso', 'feliz', 'carinho', 'sempre',
];
module.exports = { scenes, highlight };
