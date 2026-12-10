'use strict';
/**
 * src/episodes.js
 * Registro dos videos. Escolha com a variavel EP:
 *   $env:EP="sweetboy"; node render.js
 * O video pronto vai direto para a pasta Downloads (veja OUT_DIR em render.js).
 * music: arquivo da musica de fundo; musicStart: inicio do trecho (s); musicVolume: volume.
 */
module.exports = {
  pedido: {
    title: 'PEDIDO DE IDEIAS E SEGUIR O CANAL',
    script: './src/script_pedido',
    scenes: './scenes_pedido',
    out: 'pedido_de_ideias.mp4',
    // sem musica de fundo (video de excecao: so a narracao)
  },
  babydoll: {
    title: 'BABYDOLL — DOMINIC FIKE',
    script: './src/script_babydoll',
    scenes: './scenes_babydoll',
    out: 'babydoll.mp4',
    music: 'C:/Users/ADMTR/Downloads/Dominic Fike Babydoll (Official Audio).mp3',
    musicStart: 12, // musica curta (1:40): a melhor janela de 70s comeca em ~12s (pula a intro mais fraca)
    musicVolume: 0.32,
  },
  alemdacama: {
    title: 'ALÉM DA CAMA — FERRUGEM',
    script: './src/script_alemdacama',
    scenes: './scenes_alemdacama',
    out: 'alem_da_cama.mp4',
    music: 'C:/Users/ADMTR/Downloads/Além Da Cama - Ferrugem _ Letra [sEYcGs5x7GE].mp3',
    musicStart: 140, // musica de 4:08; o trecho mais forte (90s medios a -11 dB) fica em 140-230s
    musicVolume: 0.32,
  },
  backtofriends: {
    title: 'BACK TO FRIENDS — SOMBR',
    script: './src/script_backtofriends',
    scenes: './scenes_backtofriends',
    out: 'back_to_friends.mp4',
    music: 'C:/Users/ADMTR/Downloads/sombr - back to friends (official audio).mp3',
    musicStart: 84, // musica de 3:20; maior energia (-7.6 dB) de 84s a 154s
    musicVolume: 0.32,
  },
  reflections: {
    title: 'REFLECTIONS — THE NEIGHBOURHOOD',
    script: './src/script_reflections',
    scenes: './scenes_reflections',
    out: 'reflections.mp4',
    music: 'C:/Users/ADMTR/Downloads/The Neighbourhood - Reflections (Official Audio).mp3',
    musicStart: 150, // musica de 4:06; trecho forte e estavel de 150s a 220s
    musicVolume: 0.32,
  },
  ivy: {
    title: 'IVY — FRANK OCEAN',
    script: './src/script_ivy',
    scenes: './scenes_ivy',
    out: 'ivy.mp4',
    music: 'C:/Users/ADMTR/Downloads/Frank Ocean - Ivy.mp3',
    musicStart: 50, // musica de 4:10 com energia quase constante; maior media em ~48-120s
    musicVolume: 0.32,
  },
  bestfriend: {
    title: 'BEST FRIEND — REX ORANGE COUNTY',
    script: './src/script_bestfriend',
    scenes: './scenes_bestfriend',
    out: 'best_friend.mp4',
    music: 'C:/Users/ADMTR/Downloads/Rex Orange County - Best Friend (Official Audio).mp3',
    musicStart: 150, // musica de 4:23; energia alta e estavel de 130s a 230s (picos ~-9 dB em 150-210s)
    musicVolume: 0.32,
  },
  tumandas: {
    title: 'TU MANDAS NO MEU CORAÇÃO',
    script: './src/script_tumandas',
    scenes: './scenes_tumandas',
    out: 'tu_mandas_no_meu_coracao.mp4',
    music: 'C:/Users/ADMTR/Downloads/Tu Mandas No Meu Coração [hDqZLbxpNH0].mp3',
    musicStart: 110, // musica de 4:05; maior energia media (70s) comeca em ~110s; toca desde o inicio do video
    musicVolume: 0.32,
  },
  teamar: {
    title: 'TE AMAR DEMAIS — SODRÉ',
    script: './src/script_teamar',
    scenes: './scenes_teamar',
    out: 'te_amar_demais.mp4',
    music: 'C:/Users/ADMTR/Downloads/Sodré - Te Amar Demais [gC8Rzemch_8].mp3',
    musicStart: 54, // musica de 2:14 com energia constante; maior media em 52-58s
    musicVolume: 0.32,
  },
  cry: {
    title: 'CRY — CIGARETTES AFTER SEX',
    script: './src/script_cry',
    scenes: './scenes_cry',
    out: 'cry.mp4',
    music: 'C:/Users/ADMTR/Downloads/Cry - Cigarettes After Sex.mp3',
    musicStart: 80, // picos de energia em 80-100s e 130-160s
    musicVolume: 0.32,
  },
  aneater: {
    title: 'AN EATER — MATT MARTIANS',
    script: './src/script_aneater',
    scenes: './scenes_aneater',
    out: 'an_eater.mp4',
    music: 'C:/Users/ADMTR/Downloads/Matt Martians - An Eater.mp3',
    musicStart: 16, // musica de 2:28 com energia quase constante; maior media em 16-90s
    musicVolume: 0.32,
  },
  nuts: {
    title: 'NUTS — LIL PEEP',
    script: './src/script_nuts',
    scenes: './scenes_nuts',
    out: 'nuts.mp4',
    music: 'C:/Users/ADMTR/Downloads/Lil Peep - nuts (feat. rainy bear) (Official Audio).mp3',
    musicStart: 8, // musica curta (1:26): melhor janela de 70s comeca em ~8s (pula a intro quase muda)
    musicVolume: 0.32,
  },
  confidence: {
    title: 'CONFIDENCE — KIM',
    script: './src/script_confidence',
    scenes: './scenes_confidence',
    out: 'confidence.mp4',
    music: 'C:/Users/ADMTR/Downloads/Kim - Confidence.mp3',
    musicStart: 104, // energia quase constante (~-9 dB) de 30s a 190s; pico leve em 100-180s
    musicVolume: 0.32,
  },
  hateyou: {
    title: 'HATE YOU — JUNGKOOK',
    script: './src/script_hateyou',
    scenes: './scenes_hateyou',
    out: 'hate_you.mp4',
    music: 'C:/Users/ADMTR/Downloads/jungkook hate you lyrics [official video] [4T0zFUSvWOY].mp3',
    musicStart: 40, // 40-110s pega os dois refroes (picos de energia em ~50-60s e ~90-110s)
    musicVolume: 0.32,
  },
  noonenoticed: {
    title: 'NO ONE NOTICED — THE MARIAS',
    script: './src/script_noonenoticed',
    scenes: './scenes_noonenoticed',
    out: 'no_one_noticed.mp4',
    music: 'C:/Users/ADMTR/Downloads/The Marías - No One Noticed (Visualizer).mp3',
    musicStart: 110, // 110-120s e um trecho calmo (abertura), depois a musica cresce e fica no pico ate o fim
    musicVolume: 0.32,
  },
  loose: {
    title: 'LOOSE — DANIEL CAESAR',
    script: './src/script_loose',
    scenes: './scenes_loose',
    out: 'loose.mp4',
    music: 'C:/Users/ADMTR/Downloads/Daniel Caesar - Loose.mp3',
    musicStart: 32, // trecho mais forte da musica fica entre 60s e 100s (cai na 2a metade do video)
    musicVolume: 0.32,
  },
  always: {
    title: 'ALWAYS — DANIEL CAESAR',
    script: './src/script_always',
    scenes: './scenes_always',
    out: 'always.mp4',
    music: 'C:/Users/ADMTR/Downloads/Daniel Caesar - Always (Official Audio).mp3',
    musicStart: 8,
    musicVolume: 0.32,
  },
  firsttime: {
    title: 'FOR THE FIRST TIME — MAC DEMARCO',
    script: './src/script_firsttime',
    scenes: './scenes_firsttime',
    out: 'for_the_first_time.mp4',
    music: 'C:/Users/ADMTR/Downloads/Mac DeMarco - For the First Time.mp3',
    musicStart: 8,
    musicVolume: 0.32,
  },
  sweetboy: {
    title: 'SWEET BOY — MALCOLM TODD',
    script: './src/script_sweetboy',
    scenes: './scenes_sweetboy',
    out: 'sweet_boy.mp4',
    music: 'C:/Users/ADMTR/Downloads/Sweet Boy - Malcolm Todd (Music Video).mp3',
    musicStart: 8,
    musicVolume: 0.32,
  },
};
