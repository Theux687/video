'use strict';
/**
 * src/script_hateyou.js
 * "Hate You" (Jungkook) — gancho -> musica/artista -> historia -> licao.
 * Tema: tentar odiar um amor nao resolvido porque odiar parece doer menos. Protagonista: Matheus.
 * Meta: ~1:10 (10 cenas, ~1010 caracteres).
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se odiar a pessoa que você ama fosse a única forma de a dor parar de doer?',
    cues: ['odiar', 'dor'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o Jungkook canta em Hate You, uma música sobre tentar odiar um amor que não acabou de verdade.',
    cues: ['tentar', 'amor'],
  },
  {
    id: 'fim_namoro',
    narration: 'Matheus e Mari terminaram sem uma conversa de verdade. Sem briga, sem explicação, só um adeus no meio da rua.',
    cues: ['terminaram', 'adeus'],
  },
  {
    id: 'defeitos',
    narration: 'Então ele tentou listar os defeitos dela. Que era bagunceira, teimosa, que sempre se atrasava.',
    cues: ['defeitos', 'teimosa'],
  },
  {
    id: 'culpa',
    narration: 'Ele chegou a desejar que ela tivesse feito algo imperdoável, só para ter um bom motivo para ir embora sem dor.',
    cues: ['imperdoável', 'motivo'],
  },
  {
    id: 'fotos',
    narration: 'Mas bastava abrir o celular. Uma foto, uma risada, e todo o ódio que ele tentava fingir desmoronava.',
    cues: ['foto', 'desmoronava'],
  },
  {
    id: 'vila',
    narration: 'Na verdade, não existia vilã nessa história. Existiam duas pessoas que se amaram, até onde conseguiram.',
    cues: ['vilã', 'amaram'],
  },
  {
    id: 'escudo',
    narration: 'Ele percebeu que odiar era só um escudo. Por trás dele, havia saudade, carinho e medo de sentir tudo.',
    cues: ['escudo', 'saudade'],
  },
  {
    id: 'choro',
    narration: 'Naquela noite, ele deixou a dor vir. Chorou, escreveu uma carta que nunca ia mandar e, no fim, sentiu alívio.',
    cues: ['chorou', 'carta', 'alívio'],
  },
  {
    id: 'fim',
    narration: 'No fim, a dor é a prova de que o amor foi real. E sentir, de verdade, é o primeiro passo para curar.',
    cues: ['prova', 'curar'],
  },
];
const highlight = [
  'odiar', 'dor', 'adeus', 'defeitos', 'imperdoável', 'desmoronava', 'vilã', 'escudo', 'saudade',
  'chorou', 'alívio', 'prova', 'curar',
];
module.exports = { scenes, highlight };
