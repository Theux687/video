'use strict';
/**
 * src/script_tumandas.js
 * "Tu Mandas No Meu Coracao" — EXCECAO: abertura de 3 cenas ("o que doi mais?") antes da historia.
 * A musica toca desde o inicio. Tema: ainda sentir, mesmo depois que pediram um tempo. Protagonista: Matheus.
 */
const scenes = [
  // --- mini-historia de abertura ---
  {
    id: 'dedinho',
    narration: 'O que dói mais? Bater o dedinho na quina da mesa,',
    cues: ['dedinho', 'quina'],
  },
  {
    id: 'dor',
    narration: 'Ou a dor de ainda ter sentimentos por aquela pessoa?',
    cues: ['dor', 'sentimentos'],
  },
  {
    id: 'minuto',
    narration: 'O dedo para de doer em um minuto. Mas o outro, o Matheus ainda sente.',
    cues: ['minuto', 'ainda'],
  },
  // --- historia ---
  {
    id: 'musica',
    narration: 'É sobre isso que fala Tu Mandas No Meu Coração, uma música sobre alguém que ainda sente, mesmo depois do fim.',
    cues: ['coração', 'sente'],
  },
  {
    id: 'pedido',
    narration: 'Mari chegou numa tarde e disse: Matheus, a gente precisa dar um tempo. Ele sorriu sem graça e fingiu que estava tudo bem.',
    cues: ['tempo', 'fingiu'],
  },
  {
    id: 'fingindo',
    narration: 'Nos dias seguintes, ele agia normal. Ia trabalhar, ria alto com os amigos. Mas por dentro, esperava o celular tocar.',
    cues: ['normal', 'celular'],
  },
  {
    id: 'conversas',
    narration: 'À noite, ele relia as conversas antigas e olhava as fotos dela, mesmo sabendo que era melhor parar.',
    cues: ['conversas', 'fotos'],
  },
  {
    id: 'longe',
    narration: 'Um dia, ele a viu de longe, rindo com as amigas. O coração acelerou, e ele entendeu que nada tinha mudado.',
    cues: ['longe', 'acelerou'],
  },
  {
    id: 'pergunta',
    narration: 'Pensou em ir até lá e perguntar: se ainda existe sentimento, por que a gente não tenta de novo?',
    cues: ['sentimento', 'tenta'],
  },
  {
    id: 'embora',
    narration: 'Mas respirou fundo e foi embora. Entendeu que sentir ainda não era o mesmo que ser correspondido.',
    cues: ['embora', 'correspondido'],
  },
  {
    id: 'fim',
    narration: 'No fim, dói mais que qualquer quina de mesa, mas sentir também faz parte de seguir em frente, no seu tempo.',
    cues: ['quina', 'tempo'],
  },
];
const highlight = [
  'dedinho', 'quina', 'dor', 'sentimentos', 'minuto', 'coração', 'tempo', 'fingiu', 'celular', 'conversas',
  'fotos', 'acelerou', 'sentimento', 'embora', 'correspondido',
];
module.exports = { scenes, highlight };
