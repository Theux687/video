# Projeto videos_musica (Matheus e Mari)

Leia o README.md da raiz do projeto: ele tem o passo a passo completo, a voz e as armadilhas conhecidas.
Resumo das regras do dono do canal:

## Autonomia
- Quando o usuario disser "musica nova" ou "tem N musicas novas": fazer tudo sem pedir permissao nem confirmacao
  (achar os mp3 mais recentes em Downloads, pesquisar o significado, escolher o melhor trecho, escrever roteiro e cenas,
  gerar a previa, renderizar e reportar). Varias musicas: uma por vez, na ordem de data do arquivo.
- Parar so se faltar credito do ElevenLabs. Nesse caso, avisar e pedir uma chave nova.
- Se o usuario pedir uma musica "especial" ou "excecao", seguir exatamente o que ele descrever, so naquele video.

## Conteudo
- Personagem principal: SEMPRE o Matheus (ponto de vista dele). A Mari e coadjuvante.
- Formato normal: vertical 1080x1920, 10 cenas, ~1.050 caracteres, ate 1:10 (nao menos que ~1:00).
  Estrutura: gancho -> musica/artista -> historia -> licao.
- Se passar de 1:10, subir VOICE_SPEED e rerrenderizar (usa cache, nao gasta credito).
- Pesquisar o significado da musica antes de escrever. Letras com drogas/sexo: contar pelo sentimento.
- Musica de fundo: escolher a MELHOR parte (refrao / trecho mais forte), medindo a energia. Nao usar um ponto fixo.
- Nao alterar videos antigos sem o usuario pedir.

## Voz e chave
- Voz Liam (TX3LPaxmHKxFdv7VOQHJ), modelo eleven_multilingual_v2, 1 credito por caractere.
- A chave fica em ELEVENLABS_API_KEY (variavel de usuario). Terminais abertos podem ter a antiga:
  `$env:ELEVENLABS_API_KEY=[Environment]::GetEnvironmentVariable('ELEVENLABS_API_KEY','User')`
- Nunca colocar chave, mp3 ou mp4 no git.

## Qualidade
- Rodar `node preview.js <ep>` e OLHAR a imagem antes de renderizar.
- Depois de renderizar, checar duracao e se ha trechos congelados.
- O inicio do video usa LEAD (pausa antes da voz) para nao parecer cortado. Nao remover.
