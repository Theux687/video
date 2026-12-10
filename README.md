# videos_musica

Vídeos verticais (1080x1920, 30 fps) que explicam uma música contando uma mini história com dois personagens chibi:
**Matheus** (protagonista, sempre) e **Mari** (coadjuvante). Narração com ElevenLabs, legendas sincronizadas,
música de fundo que abaixa sozinha quando a voz fala.

> **Para o Kiro que abrir este projeto:** leia este arquivo inteiro e também `.kiro/steering/videos_musica.md`
> (regras de trabalho do dono do canal). Se o usuário disser "música nova" ou "tem N músicas novas",
> faça o vídeo inteiro sem pedir permissão, seguindo o passo a passo abaixo.

## O que precisa estar instalado
- Node.js (o projeto é CommonJS). Rode `npm install` uma vez (instala `canvas`, `ffmpeg-static`, `ffprobe-static`).
- Windows é o ambiente original. As fontes vêm de `C:/Windows/Fonts/impact.ttf` e `arialbd.ttf` (`src/flat.js`).
  Em outro sistema o texto cai numa fonte padrão e o visual muda.
- Uma chave do ElevenLabs na variável de ambiente `ELEVENLABS_API_KEY` (nunca no código nem no git).

## Voz (ElevenLabs)
- Voz: **Liam**, ID `TX3LPaxmHKxFdv7VOQHJ` (já é o padrão em `src/tts.js`; `ELEVENLABS_VOICE_ID` só serve para trocar).
- Modelo: `eleven_multilingual_v2`, endpoint `/with-timestamps` (dá o tempo de cada caractere para sincronizar legenda e animação).
- Custo: **1 crédito por caractere**. O plano free tem 10.000 por mês, o que dá uns 9 vídeos de ~1.050 caracteres.
  O plano free do ElevenLabs costuma exigir atribuição e não permite uso comercial. Confira os termos antes de monetizar.
- Cache: `.cache_tts/narr_<cena>_<hash>.mp3/.json`. A chave do cache é voz + modelo + texto.
  Se o texto da cena não mudar, o render reaproveita o áudio e **não gasta crédito**.
  Por isso, ajustes de cena, música ou velocidade são grátis. Mudar uma frase do roteiro gasta crédito só daquela cena.
- Velocidade: `VOICE_SPEED` (padrão 1.05). Acelerar a voz é pós-produção e não gasta crédito.

### Chave nova: o terminal costuma ficar com a antiga
`setx ELEVENLABS_API_KEY "SUA_CHAVE"` só vale para terminais **novos**. No terminal já aberto, antes de renderizar:
```powershell
$env:ELEVENLABS_API_KEY=[Environment]::GetEnvironmentVariable('ELEVENLABS_API_KEY','User')
```
Para ver o saldo: `GET https://api.elevenlabs.io/v1/user/subscription` (header `xi-api-key`), campos `character_count` e `character_limit`.

## Como o render funciona (`render.js`)
1. Narração por cena (ElevenLabs, com cache) e tempos por caractere.
2. Plano de cenas: duração de cada cena = áudio + pausa (`GAP` 0,45 s). A primeira cena tem uma pausa inicial `LEAD` (0,8 s):
   o vídeo abre com fade-in e só depois entra a voz. **Não remover**, senão o começo parece cortado.
3. Quadros PNG em paralelo (`src/worker.js`).
4. Trilha: narração + música de fundo (volume 0,32, abaixa com sidechain quando a voz fala, fade in/out).
5. MP4 (h264 + aac) direto em `~/Downloads`, com validação (1080x1920, h264, ≤ 150 s).

Comandos úteis:
```powershell
node preview.js <ep>                     # folha de prévia (.preview_<ep>.png), SEM gastar crédito
$env:EP="<ep>"; node render.js           # gera o vídeo
$env:VOICE_SPEED="1.12"; $env:EP="<ep>"; node render.js   # voz mais rápida (encurta o vídeo)
```
Variáveis: `EP` (episódio), `VOICE_SPEED`, `LEAD`, `OUT_DIR`, `OUT_NAME`, `KEEP_TMP` (mantém `.tmp_render` para depurar).
Se aparecer "Já existe um render rodando", veja `.render.lock`; se o processo citado não for um render ativo, encerre-o e apague o lock.

## Passo a passo de um vídeo novo
1. **Achar o mp3** mais recente em `~/Downloads` (por data). Os mp3 não ficam no git.
2. **Pesquisar o significado** da música (web) antes de escrever a história.
3. **Escolher o melhor trecho da música**: medir a energia por segundo (ffmpeg `astats` com `aresample=8000,asetnsamples=n=8000`)
   e pegar a janela de ~70 s com maior média (refrão / clima mais forte). Esse valor vai em `musicStart` no `src/episodes.js`.
   Se a energia for quase constante, a escolha é fraca: avise o usuário.
4. **Escrever** `src/script_<ep>.js` (cenas com `id`, `narration`, `cues`; lista `highlight` de palavras em amarelo) e
   `src/scenes_<ep>.js` (um renderer por cena). Use o vídeo mais recente como modelo
   (`src/scenes_ivy.js`, `src/scenes_backtofriends.js`, `src/scenes_alemdacama.js`). Registre o episódio em `src/episodes.js`.
5. **Prévia**: `node preview.js <ep>` e **olhar a imagem**. Corrigir personagens sobrepostos, texto cortado, cues faltando.
6. **Renderizar** (com a chave certa no terminal) e conferir a duração.
7. **Reportar** ao usuário: caminho do arquivo, duração, trecho da música escolhido, resumo da história, créditos restantes.

### Regras de conteúdo
- **Matheus é sempre o protagonista**; a história é do ponto de vista dele. A Mari é coadjuvante.
- Formato normal: gancho → música/artista → história → lição. **10 cenas, ~1.050 caracteres, ~1:05 a 1:10**. Não deixar abaixo de ~1:00.
- Se passar de 1:10, suba `VOICE_SPEED` (ex.: 1.10 a 1.18) e rerrenderize (usa cache, não gasta crédito).
- Cada cena tem `cues` (palavras da narração) que sincronizam a animação: elas **precisam existir** no texto da cena.
- Temas sensíveis na letra (drogas, sexo): contar a história pelo sentimento, sem explicitar.
- Não alterar vídeos antigos sem o usuário pedir. Não commitar mp3/mp4 nem a chave.

### Vídeos de exceção (só quando o usuário pedir, e só naquele vídeo)
- **Abertura** de 3 cenas com uma pergunta do tipo "o que dói mais? X ou Y?", antes da história:
  `teamar` (geladeira), `tumandas` (dedinho na quina), `alemdacama` (dente). Nesses, a música toca **desde o começo**.
- **Vídeo especial longo**: `alemdacama` (~1:34, final em aberto, zoom suave de câmera).
- **Sem música**: `pedido` (pedido de sugestões e para seguir o canal, 34 s).
- Opção `musicFromScene` no `render.js` faz a música entrar só a partir de uma cena (o usuário preferiu sem atraso).

## Armadilhas já resolvidas (não repetir)
- **Quadros congelados**: um `ctx.scale(0, 0)` (animação `pop()` no instante 0) travava o canvas e os quadros seguintes saíam iguais.
  Corrigido em `src/frames.js` (escala mínima) e `src/worker.js` (`save/restore` por quadro). Depois de renderizar,
  confira se há trechos parados (diferença entre quadros ≈ 0 por mais de ~0,7 s).
- **Começo cortado**: resolvido com o `LEAD` e o fade-in.
- **Chave antiga em cache no terminal**: ver a seção da chave acima.
- **Personagens sobrepostos**: posições típicas Matheus x≈370 e Mari x≈710 (separar por pelo menos ~250 px, exceto em abraço).
- Em cenas com balão de pensamento ou texto no meio da tela, confira na prévia se nada passa por cima da legenda.

## Arquivos
- `render.js`, `preview.js`, `avatar.js` (foto de perfil 1080x1080 em `~/Downloads/foto_perfil.png`).
- `src/chibi.js` (personagens, cenários, peças), `src/flat.js` (canvas e fontes), `src/kit.js`, `src/frames.js`, `src/worker.js`,
  `src/timing.js`, `src/tts.js`, `src/episodes.js`.
- `src/script_<ep>.js` e `src/scenes_<ep>.js` para cada vídeo. Os caminhos dos mp3 em `src/episodes.js` são
  `C:/Users/ADMTR/Downloads/...` e precisam ser ajustados em outra máquina.
