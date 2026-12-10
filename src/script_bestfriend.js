'use strict';
/**
 * src/script_bestfriend.js
 * "Best Friend" (Rex Orange County) — formato normal: gancho -> musica/artista -> historia -> licao.
 * Tema: amar em silencio o melhor amigo, fingir que esta tudo bem e aceitar que nao era para ser.
 * Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se a pessoa que mais te entende fosse justamente a que nunca vai te amar do mesmo jeito?',
    cues: ['entende', 'nunca'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o Rex Orange County canta em Best Friend, uma música sobre amar em silêncio quem é só seu melhor amigo.',
    cues: ['canta', 'silêncio'],
  },
  {
    id: 'amigos',
    narration: 'Matheus e Mari eram inseparáveis. Dividiam fones de ouvido, risadas, segredos, e ele guardava um sentimento que nunca disse.',
    cues: ['fones', 'segredos'],
  },
  {
    id: 'novidade',
    narration: 'Até que uma noite ela chegou radiante: Matheus, conheci alguém. Ele sorriu, e por dentro, alguma coisa quebrou.',
    cues: ['conheci', 'quebrou'],
  },
  {
    id: 'fingir',
    narration: 'Ele disse: fico feliz por você. Repetiu tantas vezes que quase acreditou, enquanto escondia o aperto no peito.',
    cues: ['feliz', 'aperto'],
  },
  {
    id: 'festa',
    narration: 'Numa festa, ele viu os dois dançando. Cercado de gente que gostava dele, nunca se sentiu tão sozinho.',
    cues: ['festa', 'sozinho'],
  },
  {
    id: 'celular',
    narration: 'Em casa, abriu o celular sem nenhuma mensagem nova e pensou: eu devia ter dito antes.',
    cues: ['celular', 'antes'],
  },
  {
    id: 'entendeu',
    narration: 'Mas aos poucos entendeu que não era para ser. Ela nunca o viu assim, e isso não era culpa de ninguém.',
    cues: ['entendeu', 'culpa'],
  },
  {
    id: 'passo',
    narration: 'Então ele deu um passo atrás, para cuidar do próprio coração, e ainda assim continuou torcendo por ela.',
    cues: ['passo', 'torcendo'],
  },
  {
    id: 'fim',
    narration: 'No fim, amar sem ser amado dói, mas aceitar a verdade é o primeiro caminho para se sentir inteiro de novo.',
    cues: ['aceitar', 'inteiro'],
  },
];
const highlight = [
  'entende', 'silêncio', 'segredos', 'quebrou', 'feliz', 'aperto', 'sozinho', 'celular', 'antes',
  'culpa', 'torcendo', 'aceitar', 'inteiro',
];
module.exports = { scenes, highlight };
