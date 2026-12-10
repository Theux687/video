'use strict';
/**
 * src/script_alemdacama.js
 * "Alem da Cama" (Ferrugem) — VIDEO ESPECIAL (~1:30): abertura de 3 cenas ("o que doi mais?") + historia longa.
 * Tema: querer alguem inteiro (manhas, dias, conversas), nao so uma noite. Protagonista: Matheus.
 */
const scenes = [
  // --- mini-historia de abertura ---
  {
    id: 'dente',
    narration: 'O que dói mais? Uma dor de dente às três da manhã,',
    cues: ['dente', 'manhã'],
  },
  {
    id: 'dor',
    narration: 'Ou ser querido só por uma noite, por quem você ama de verdade?',
    cues: ['noite', 'verdade'],
  },
  {
    id: 'dentista',
    narration: 'O dentista resolve o dente numa tarde. Mas essa outra dor, só o Matheus conhecia.',
    cues: ['dentista', 'matheus'],
  },
  // --- historia ---
  {
    id: 'musica',
    narration: 'Aí começa Além da Cama, do Ferrugem, uma música sobre querer alguém muito além de uma noite.',
    cues: ['ferrugem', 'noite'],
  },
  {
    id: 'festa',
    narration: 'Matheus conheceu a Mari numa festa. Foi olhar, rir, e o resto do mundo sumiu. Eles passaram a se ver quase todo fim de semana.',
    cues: ['festa', 'sumiu'],
  },
  {
    id: 'diversao',
    narration: 'Para ela, era só diversão, sem compromisso. Para ele, cada encontro virava uma esperança que ele guardava no peito.',
    cues: ['diversão', 'esperança'],
  },
  {
    id: 'manha',
    narration: 'Ele sonhava com o que vinha depois: café da manhã demorado, caminhar de mãos dadas, conhecer a família dela.',
    cues: ['café', 'família'],
  },
  {
    id: 'tentou',
    narration: 'Tentou mostrar isso. Levou flores, mandou mensagem sem motivo, e ouviu: calma, Matheus, eu não quero nada sério.',
    cues: ['flores', 'sério'],
  },
  {
    id: 'outro',
    narration: 'Dias depois, ele viu uma foto dela com outra pessoa. Sorrindo, no lugar onde ele sonhava estar.',
    cues: ['foto', 'sonhava'],
  },
  {
    id: 'madrugada',
    narration: 'Naquela madrugada, deitado, ele entendeu a pergunta do começo. Nada doía mais do que ser querido só até a cama.',
    cues: ['madrugada', 'cama'],
  },
  {
    id: 'coragem',
    narration: 'No dia seguinte, foi até ela e disse com a voz firme: eu te quero além da cama. Quero os seus dias, e não só as suas noites.',
    cues: ['firme', 'dias'],
  },
  {
    id: 'silencio',
    narration: 'Ela ficou calada por longos segundos. Os olhos encheram, e ela confessou que também sentia medo.',
    cues: ['segundos', 'medo'],
  },
  // --- final em aberto (sem resposta) ---
  {
    id: 'resposta',
    narration: 'Ela respirou fundo e só disse: me dá um tempo? Ele assentiu, sem saber se era um começo ou um adeus.',
    cues: ['tempo', 'adeus'],
  },
  {
    id: 'espera',
    narration: 'Nos dias seguintes, ele ficou olhando o celular, esperando. Será que ela ia responder, ou já tinha escolhido o silêncio?',
    cues: ['celular', 'silêncio'],
  },
  {
    id: 'fim',
    narration: 'No fim, ele disse tudo o que sentia. E amar por inteiro também é isso: aceitar que nem toda pergunta volta com resposta.',
    cues: ['sentia', 'resposta'],
  },
];
const highlight = [
  'dente', 'noite', 'verdade', 'dentista', 'festa', 'sumiu', 'diversão', 'esperança', 'café', 'família',
  'flores', 'sério', 'foto', 'madrugada', 'cama', 'firme', 'dias', 'medo', 'tempo', 'adeus', 'celular',
  'silêncio', 'sentia', 'resposta',
];
module.exports = { scenes, highlight };
