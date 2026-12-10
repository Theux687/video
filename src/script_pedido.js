'use strict';
/**
 * src/script_pedido.js
 * Video curto (~35s) para o publico: pedir sugestoes de musicas nos comentarios e pedir para seguir o canal.
 * Matheus e Mari falam direto com quem assiste.
 */
const scenes = [
  {
    id: 'oi',
    narration: 'Oi, a gente é o Matheus e a Mari, e aqui cada música vira uma mini história.',
    cues: ['matheus', 'história'],
  },
  {
    id: 'trabalho',
    narration: 'Só que dá muito trabalho. A gente pesquisa a letra, escreve o roteiro e desenha cada cena, uma por uma.',
    cues: ['trabalho', 'desenha'],
  },
  {
    id: 'comentarios',
    narration: 'Por isso, a gente quer te pedir uma coisa: manda nos comentários a música que você quer ver aqui.',
    cues: ['comentários', 'música'],
  },
  {
    id: 'ideia',
    narration: 'A sua ideia pode virar o próximo vídeo, com a história, as cenas e o final que combinam com ela.',
    cues: ['ideia', 'próximo'],
  },
  {
    id: 'seguir',
    narration: 'E se você gosta do que vê, segue o canal. Isso ajuda muito a gente a continuar fazendo esses vídeos.',
    cues: ['segue', 'ajuda'],
  },
  {
    id: 'tchau',
    narration: 'Obrigado por assistir, e até a próxima música!',
    cues: ['obrigado', 'próxima'],
  },
];
const highlight = ['história', 'trabalho', 'comentários', 'música', 'ideia', 'próximo', 'segue', 'canal', 'ajuda', 'obrigado'];
module.exports = { scenes, highlight };
