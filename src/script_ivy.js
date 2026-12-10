'use strict';
/**
 * src/script_ivy.js
 * "Ivy" (Frank Ocean) — formato normal. Tema: saudade doce e amarga do primeiro amor; a hera cobre o muro,
 * mas nao apaga o que foi bonito. Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se o seu primeiro amor tivesse acabado há anos, mas a lembrança ainda aparecesse sem avisar?',
    cues: ['primeiro', 'lembrança'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o Frank Ocean canta em Ivy, uma música sobre a saudade doce e amarga de um amor da juventude.',
    cues: ['canta', 'juventude'],
  },
  {
    id: 'verao',
    narration: 'Matheus tinha dezessete anos quando conheceu a Mari. Era verão, e eles passavam as tardes deitados na grama, falando de tudo.',
    cues: ['verão', 'grama'],
  },
  {
    id: 'muro',
    narration: 'Num muro velho, ele escreveu as iniciais dos dois com um prego, e ela riu, dizendo que aquilo duraria para sempre.',
    cues: ['muro', 'sempre'],
  },
  {
    id: 'desbotou',
    narration: 'Mas o tempo passou, os dois cresceram, e o amor, aos poucos, foi desbotando, sem briga e sem culpa.',
    cues: ['desbotando', 'culpa'],
  },
  {
    id: 'anos',
    narration: 'Anos depois, Matheus voltou àquela rua. O muro continuava lá, mas coberto por uma hera verde e fechada.',
    cues: ['voltou', 'hera'],
  },
  {
    id: 'folhas',
    narration: 'Afastou as folhas com a mão e encontrou as iniciais, ainda ali, meio apagadas. O peito apertou.',
    cues: ['folhas', 'iniciais'],
  },
  {
    id: 'carinho',
    narration: 'Ele pensou que poderia sentir raiva, mas o que veio foi um carinho quente, daqueles que doem e aquecem ao mesmo tempo.',
    cues: ['raiva', 'carinho'],
  },
  {
    id: 'aceitou',
    narration: 'Sorriu, soltou um suspiro, e entendeu que algumas pessoas passam, mas deixam a gente melhor do que encontraram.',
    cues: ['suspiro', 'melhor'],
  },
  {
    id: 'fim',
    narration: 'No fim, a hera cobre o muro, mas não apaga o que foi bonito. Algumas lembranças ficam, e está tudo bem.',
    cues: ['hera', 'bonito'],
  },
];
const highlight = [
  'primeiro', 'lembrança', 'juventude', 'verão', 'muro', 'sempre', 'desbotando', 'hera', 'iniciais',
  'raiva', 'carinho', 'melhor', 'bonito',
];
module.exports = { scenes, highlight };
