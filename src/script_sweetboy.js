'use strict';
/**
 * src/script_sweetboy.js
 * "Sweet Boy" (Malcolm Todd) — video explicando a musica, mesmo formato:
 * gancho -> musica/artista -> historia (Matheus e Mari) -> licao.
 * Roteiro mais curto (~950 caracteres) para caber no saldo do ElevenLabs.
 *   narration : vira AUDIO (ElevenLabs/Liam) e a legenda
 *   cues      : palavras da narracao usadas para sincronizar a animacao
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se o seu maior sonho começar a se realizar, bem no momento em que você está perdendo quem você ama?',
    cues: ['sonho', 'perdendo'],
  },
  {
    id: 'musica',
    narration:
      'É sobre isso que o Malcolm Todd canta em Sweet Boy, uma música sobre um amor que fica pequeno ' +
      'perto da vida que começa a crescer.',
    cues: ['sweet', 'pequeno', 'crescer'],
  },
  {
    id: 'sonho',
    narration:
      'Matheus sempre quis viver de música. Cantava no quarto, gravava no celular, e a Mari era a primeira a ouvir tudo.',
    cues: ['música', 'celular', 'ouvir'],
  },
  {
    id: 'sucesso',
    narration: 'Até que um vídeo dele explodiu. Vieram shows, viagens, gente pedindo foto. Tudo o que ele sempre sonhou.',
    cues: ['explodiu', 'shows', 'foto'],
  },
  {
    id: 'longe',
    narration: 'Só que a cada viagem, ele voltava menos. E a Mari ficava assistindo tudo pela tela do celular.',
    cues: ['viagem', 'menos', 'tela'],
  },
  {
    id: 'espaco',
    narration: 'Um dia ela disse: Eu preciso de espaço. E ele entendeu que não dava para ter os dois planos ao mesmo tempo.',
    cues: ['disse', 'espaço', 'planos'],
  },
  {
    id: 'camarim',
    narration: 'Depois de um show, sozinho no camarim, ele só conseguia pensar: Será que a gente ainda pode voltar para casa?',
    cues: ['sozinho', 'pensar', 'casa'],
  },
  {
    id: 'noite',
    narration: 'Durante o dia, ele dizia que estava bem. Mas era só a noite chegar que a saudade aparecia.',
    cues: ['dia', 'bem', 'noite', 'saudade'],
  },
  {
    id: 'fim',
    narration: 'No fim, às vezes amar alguém é deixar que cada um siga o seu caminho, mesmo querendo voltar.',
    cues: ['amar', 'caminho', 'voltar'],
  },
];

// Palavras destacadas em amarelo na legenda
const highlight = [
  'sonho', 'perdendo', 'pequeno', 'crescer', 'explodiu', 'menos', 'tela', 'espaço',
  'sozinho', 'casa', 'noite', 'saudade', 'caminho', 'voltar',
];

module.exports = { scenes, highlight };
