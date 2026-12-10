'use strict';
/**
 * src/script_babydoll.js
 * "Babydoll" (Dominic Fike) — formato normal. Tema: nao conseguir superar quem nunca foi seu;
 * esperar o telefone tocar e nunca partir. Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se você esperasse meses por uma ligação de alguém que nunca disse se ia ficar ou partir?',
    cues: ['esperasse', 'ligação'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o Dominic Fike canta em Babydoll, uma música sobre não conseguir superar quem nunca foi seu.',
    cues: ['canta', 'superar'],
  },
  {
    id: 'mari',
    narration: 'Matheus conheceu a Mari numa viagem de ônibus. Ela era livre, falava de mapas, e ele se sentiu pequeno perto dela.',
    cues: ['mapas', 'pequeno'],
  },
  {
    id: 'globo',
    narration: 'Ele comprou um globo e prometeu: um dia a gente roda o mundo juntos. Ela só riu, e nunca marcou a data.',
    cues: ['globo', 'data'],
  },
  {
    id: 'ligacao',
    narration: 'Ela ligava de madrugada, sem aviso, e ele atendia sempre. Quando sumia, ele ficava trocando de estação no rádio.',
    cues: ['madrugada', 'estação'],
  },
  {
    id: 'alcance',
    narration: 'Os amigos diziam que ela estava fora do seu alcance. Ele concordava, mas ainda guardava o telefone embaixo do travesseiro.',
    cues: ['alcance', 'telefone'],
  },
  {
    id: 'cidade',
    narration: 'Numa noite ela ligou, falando de uma nova cidade. Ele ouviu e percebeu: ela sempre ia partir.',
    cues: ['cidade', 'partir'],
  },
  {
    id: 'parado',
    narration: 'E o pior: ele também nunca partiu. Ficava parado, esperando a chamada, enquanto o mundo que sonhava seguia girando.',
    cues: ['parado', 'girando'],
  },
  {
    id: 'decisao',
    narration: 'Então virou o celular para baixo, pegou o globo e escolheu um destino só dele. Doeu, mas foi o primeiro passo.',
    cues: ['virou', 'destino'],
  },
  {
    id: 'fim',
    narration: 'No fim, esperar quem nunca chega é uma viagem sem sair do lugar. Seguir em frente dói, mas é o que leva a algum lugar.',
    cues: ['esperar', 'frente'],
  },
];
const highlight = [
  'esperasse', 'ligação', 'superar', 'mapas', 'pequeno', 'globo', 'madrugada', 'estação', 'alcance',
  'partir', 'parado', 'destino', 'frente',
];
module.exports = { scenes, highlight };
