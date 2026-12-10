'use strict';
/**
 * src/script_firsttime.js
 * "For the First Time" (Mac DeMarco) — mesmo formato dos anteriores:
 * gancho -> musica/artista -> historia (Matheus e Mari) -> licao.
 * Tema da musica: saudade de um amor a distancia e a espera do reencontro.
 * Roteiro curto (~950 caracteres) para economizar creditos do ElevenLabs.
 *   narration : vira AUDIO (ElevenLabs/Liam) e a legenda
 *   cues      : palavras da narracao usadas para sincronizar a animacao
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se rever quem você ama fizesse você sentir tudo pela primeira vez, de novo?',
    cues: ['rever', 'primeira'],
  },
  {
    id: 'musica',
    narration:
      'É sobre isso que o Mac DeMarco canta em For the First Time, uma música sobre a saudade de quem está longe ' +
      'e a espera do reencontro.',
    cues: ['saudade', 'longe', 'reencontro'],
  },
  {
    id: 'partida',
    narration:
      'Matheus conseguiu um trabalho em outra cidade. Arrumou a mala, abraçou a Mari na rodoviária e prometeu voltar logo.',
    cues: ['trabalho', 'mala', 'prometeu'],
  },
  {
    id: 'dias',
    narration: 'Mas os dias ficaram pesados. Ela marcava tudo no calendário, e ele contava as horas, sozinho no quarto.',
    cues: ['calendário', 'horas'],
  },
  {
    id: 'chamada',
    narration: 'Toda noite eles se falavam por vídeo. Riam, matavam a saudade, mas a tela nunca era igual a um abraço.',
    cues: ['vídeo', 'saudade', 'abraço'],
  },
  {
    id: 'medo',
    narration: 'Às vezes dava medo. E se, depois de tanto tempo, tudo parecesse diferente?',
    cues: ['medo', 'diferente'],
  },
  {
    id: 'volta',
    narration: 'Até que chegou o dia. Ele comprou flores, entrou no ônibus de volta, e o coração não parou de bater.',
    cues: ['flores', 'ônibus', 'coração'],
  },
  {
    id: 'reencontro',
    narration: 'E quando ele a viu esperando, tudo voltou. Foi como ver a Mari pela primeira vez, de novo.',
    cues: ['viu', 'primeira'],
  },
  {
    id: 'fim',
    narration: 'A distância não apagou nada. Vale a pena esperar por quem faz o coração sentir de novo.',
    cues: ['distância', 'esperar', 'novo'],
  },
];
// Palavras destacadas em amarelo na legenda
const highlight = [
  'rever', 'primeira', 'saudade', 'longe', 'reencontro', 'mala', 'prometeu', 'calendário', 'horas',
  'abraço', 'medo', 'diferente', 'flores', 'coração', 'distância', 'esperar',
];
module.exports = { scenes, highlight };
