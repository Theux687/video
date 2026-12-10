'use strict';
/**
 * src/script_nuts.js
 * "nuts" (Lil Peep feat. rainy bear) — gancho -> musica/artista -> historia -> licao.
 * Tema: vontade de escapar da rotina com quem a gente ama (fuga de uma noite). Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se um dia você olhasse para quem ama e percebesse que vocês só precisam fugir, nem que seja por uma noite?',
    cues: ['olhasse', 'fugir'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o Lil Peep canta em Nuts, uma música sobre a vontade de escapar da rotina com quem a gente ama.',
    cues: ['escapar', 'rotina'],
  },
  {
    id: 'rotina',
    narration: 'Matheus e Mari estavam presos na mesma rotina. Trabalho, contas, prazos, e quase nenhum tempo para respirar.',
    cues: ['presos', 'prazos'],
  },
  {
    id: 'olhar',
    narration: 'Numa sexta à noite, ela olhou para ele e disse: eu vejo nos seus olhos que você também quer sair daqui.',
    cues: ['olhos', 'sair'],
  },
  {
    id: 'carro',
    narration: 'Sem planejar nada, eles pegaram o carro, abaixaram os vidros e deixaram a cidade para trás.',
    cues: ['carro', 'cidade'],
  },
  {
    id: 'estrada',
    narration: 'A estrada estava vazia, as luzes passavam rápido, e o som alto fazia os problemas parecerem pequenos.',
    cues: ['estrada', 'problemas'],
  },
  {
    id: 'mirante',
    narration: 'Pararam num mirante, cansados de tanto rir. Lá de cima, a cidade parecia uma coisa distante e silenciosa.',
    cues: ['mirante', 'distante'],
  },
  {
    id: 'verdade',
    narration: 'Ali, Matheus entendeu que fugir era um alívio, mas que a vontade de escapar também mostrava o que precisava mudar.',
    cues: ['alívio', 'mudar'],
  },
  {
    id: 'conversa',
    narration: 'Eles conversaram sobre largar o que pesava e sonhar com uma vida mais leve, mais parecida com eles dois.',
    cues: ['largar', 'leve'],
  },
  {
    id: 'fim',
    narration: 'No fim, fugir por uma noite faz bem, mas o que muda a vida é voltar com coragem de ajustar o rumo.',
    cues: ['noite', 'rumo'],
  },
];
const highlight = [
  'fugir', 'escapar', 'rotina', 'presos', 'olhos', 'sair', 'estrada', 'problemas', 'mirante', 'alívio', 'mudar', 'leve', 'rumo',
];
module.exports = { scenes, highlight };
