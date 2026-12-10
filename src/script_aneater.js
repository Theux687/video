'use strict';
/**
 * src/script_aneater.js
 * "An Eater" (Matt Martians) — gancho -> musica/artista -> historia -> licao.
 * Tema: acolher e cuidar de quem a gente ama; ser o lugar seguro dela. Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se amar alguém fosse, antes de tudo, cuidar dela nos dias em que ela não consegue cuidar de si?',
    cues: ['cuidar', 'dias'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o Matt Martians canta em An Eater, uma música sobre acolher quem a gente ama e ser o lugar seguro dela.',
    cues: ['acolher', 'seguro'],
  },
  {
    id: 'terrivel',
    narration: 'Mari teve um dia terrível. Perdeu o prazo no trabalho, brigou com a mãe e chegou em casa sem forças.',
    cues: ['terrível', 'forças'],
  },
  {
    id: 'abraco',
    narration: 'Matheus nem perguntou nada. Só a abraçou forte e disse: hoje eu cuido de tudo, você só precisa respirar.',
    cues: ['abraçou', 'respirar'],
  },
  {
    id: 'jantar',
    narration: 'Ele foi para a cozinha e fez o jantar favorito dela, macarrão com queijo, o mesmo que ela amava desde criança.',
    cues: ['jantar', 'macarrão'],
  },
  {
    id: 'cha',
    narration: 'Esquentou um chá, acendeu uma vela e colocou a música baixinho. Pequenos gestos que diziam: você está segura aqui.',
    cues: ['chá', 'segura'],
  },
  {
    id: 'conversa',
    narration: 'Ela contou tudo, entre uma garfada e outra. Ele só escutava, sem dar conselho, sem pressa, sem julgar.',
    cues: ['contou', 'escutava'],
  },
  {
    id: 'calma',
    narration: 'Aos poucos, a respiração dela foi acalmando, e o peso do dia foi ficando para trás. Ela até voltou a rir.',
    cues: ['acalmando', 'rir'],
  },
  {
    id: 'sofa',
    narration: 'No sofá, ela encostou a cabeça no ombro dele e disse: obrigada por ser meu lugar de descanso.',
    cues: ['ombro', 'descanso'],
  },
  {
    id: 'fim',
    narration: 'No fim, amar não precisa de grandes gestos. Às vezes, é só estar presente, cuidar e dizer: eu estou aqui.',
    cues: ['presente', 'aqui'],
  },
];
const highlight = [
  'cuidar', 'acolher', 'seguro', 'terrível', 'abraçou', 'respirar', 'jantar', 'segura', 'escutava',
  'rir', 'descanso', 'presente', 'aqui',
];
module.exports = { scenes, highlight };
