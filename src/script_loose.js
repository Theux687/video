'use strict';
/**
 * src/script_loose.js
 * "Loose" (Daniel Caesar) — gancho -> musica/artista -> historia -> licao.
 * Tema: a coragem de soltar um amor que machuca, sem deixar de amar.
 * Meta: ~1:10 (10 cenas, ~1050 caracteres).
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se amar alguém estivesse te machucando mais do que te fazendo bem?',
    cues: ['machucando', 'bem'],
  },
  {
    id: 'musica',
    narration:
      'É sobre isso que o Daniel Caesar canta em Loose, uma música sobre a coragem de soltar um amor que já pesa demais.',
    cues: ['coragem', 'soltar'],
  },
  {
    id: 'inicio',
    narration: 'Matheus amava a Mari de verdade. Ela era intensa, divertida, e fazia o coração dele acelerar só de chegar.',
    cues: ['amava', 'intensa'],
  },
  {
    id: 'altos',
    narration:
      'Só que o amor deles virou uma montanha-russa. Um dia eram risadas, no outro, brigas por ciúme e mensagens sem resposta.',
    cues: ['brigas', 'ciúme'],
  },
  {
    id: 'cansaco',
    narration: 'Ele tentava consertar tudo, pedia desculpa mesmo sem ter culpa, e foi ficando cansado de viver na corda bamba.',
    cues: ['desculpa', 'cansado'],
  },
  {
    id: 'paz',
    narration: 'Os amigos diziam a mesma coisa: você merece paz. Até que uma noite, ele ouviu isso dentro dele mesmo.',
    cues: ['paz', 'noite'],
  },
  {
    id: 'conversa',
    narration: 'Então ele a chamou para conversar. Com a voz tremendo, disse que ainda a amava, mas que precisava se soltar.',
    cues: ['conversar', 'amava', 'soltar'],
  },
  {
    id: 'adeus',
    narration: 'Ela chorou, ele também. Não teve grito nem briga, só um abraço longo e o silêncio de quem sabe que acabou.',
    cues: ['chorou', 'abraço', 'acabou'],
  },
  {
    id: 'depois',
    narration: 'Nos dias seguintes, o peito doía, mas o ar parecia mais leve. Pela primeira vez em meses, ele dormiu em paz.',
    cues: ['doía', 'leve', 'paz'],
  },
  {
    id: 'fim',
    narration: 'No fim, soltar não é deixar de amar. Às vezes é escolher a sua paz, mesmo sentindo saudade.',
    cues: ['soltar', 'paz', 'saudade'],
  },
];
const highlight = [
  'machucando', 'coragem', 'soltar', 'intensa', 'brigas', 'ciúme', 'cansado', 'paz', 'abraço', 'acabou',
  'leve', 'saudade',
];
module.exports = { scenes, highlight };
