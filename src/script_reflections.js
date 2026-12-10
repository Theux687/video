'use strict';
/**
 * src/script_reflections.js
 * "Reflections" (The Neighbourhood) — formato normal. Tema: se perder tentando agradar quem nao olha de volta;
 * reencontrar a si mesmo. Protagonista: Matheus.
 */
const scenes = [
  {
    id: 'gancho',
    narration: 'E se, de tanto tentar agradar alguém, você olhasse no espelho e não reconhecesse mais o seu reflexo?',
    cues: ['agradar', 'reflexo'],
  },
  {
    id: 'musica',
    narration: 'É sobre isso que o The Neighbourhood canta em Reflections, uma música sobre se procurar nos olhos de quem não olha de volta.',
    cues: ['canta', 'olhos'],
  },
  {
    id: 'comeco',
    narration: 'Matheus se apaixonou pela Mari e passou a mudar por ela. Trocou de planos e até dos amigos que ela não gostava.',
    cues: ['mudar', 'amigos'],
  },
  {
    id: 'mensagens',
    narration: 'Mandava bom dia e só recebia um ok. Ligava, e ela respondia como quem cumpre uma obrigação.',
    cues: ['ok', 'obrigação'],
  },
  {
    id: 'onde',
    narration: 'Quando mais precisava dela, perguntava: onde você está? E o silêncio era a única resposta que chegava.',
    cues: ['onde', 'silêncio'],
  },
  {
    id: 'espelho',
    narration: 'Uma noite, no espelho do banheiro, ele não se reconheceu. Estava mais calado, e com o olhar apagado.',
    cues: ['espelho', 'olhar'],
  },
  {
    id: 'lembra',
    narration: 'Lembrou de quem era antes dela: alguém que tocava violão, ria alto, e tinha sonhos só dele.',
    cues: ['violão', 'sonhos'],
  },
  {
    id: 'decisao',
    narration: 'Então ele pegou o violão e voltou a tocar. Percebeu que o amor que procurava nos olhos dela estava nele.',
    cues: ['tocar', 'nele'],
  },
  {
    id: 'conversa',
    narration: 'Contou para a Mari que precisava de alguém que também o enxergasse, e que ele não ia mais se apagar por ninguém.',
    cues: ['enxergasse', 'apagar'],
  },
  {
    id: 'fim',
    narration: 'No fim, amar não é virar reflexo de outra pessoa. É ser inteiro, e encontrar alguém que também olhe de volta.',
    cues: ['reflexo', 'olhe'],
  },
];
const highlight = [
  'agradar', 'reflexo', 'olhos', 'mudar', 'obrigação', 'silêncio', 'espelho', 'violão', 'sonhos',
  'nele', 'apagar', 'inteiro', 'olhe',
];
module.exports = { scenes, highlight };
