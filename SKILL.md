---
name: Vivva-video-silhueta
description: "Transforma um roteiro, versículo, parábola ou reflexão num vídeo vertical no estilo silhueta (ilustração plana com silhuetas e parallax em camadas): um mundo 2.5D desenhado 100% em código no Remotion (céu, colinas, casas, árvores, trigo, pedras, espinhos, sol, aves, névoa), figuras em silhueta tipo peão com luz dourada, câmera contínua com parallax e sem cortes secos, legenda karaokê com a narração inteira embaixo e, em cima, só frases de destaque em serifa nos momentos-chave (entram na fala, com dourado, sublinhado, elipse ou risco à mão), diagramas de linha fina com ícones em círculos, cartão amarelo de ênfase, portal de anel dourado, troca de clima (dia, dourado, entardecer, noite) e assinatura final. Sem imagem de IA. Use quando pedirem vídeo 'estilo silhueta', 'estilo parábola', 'estilo enxertados', ilustração plana com silhuetas, parallax em camadas, explicação bíblica animada, devocional animado, reflexão com silhuetas e paisagem, ou citarem a Vivva-video-silhueta (antes chamada Vivva-video-parabola). Entrega MP4 1080×1920 para Reels, TikTok e Shorts."
---

# Vivva · Vídeo Silhueta

Um explicativo calmo: uma voz narra, uma paisagem desenhada em camadas se move sem cortes e a ideia de cada frase aparece como cena, título dourado ou diagrama. Tudo é desenhado a cada quadro em código, então as figuras são idênticas do começo ao fim, o mundo muda de estado (planta brota, seca, frutifica) e o custo de imagem é zero.

Referência visual completa (paleta, fontes, tempos medidos quadro a quadro): `references/estilo.md`.
Vídeo de exemplo pronto e comentado: `references/exemplo-semeador.tsx` (Mateus 13, 50 s).

## Regras de trabalho

- Projetos ficam em `~/Movies/vivva-silhueta/<nome>` (disco interno). **Nunca** no HD externo exFAT: o node_modules quebra lá.
- O Studio abre pelo Bash em segundo plano (`npx remotion studio src/index.ts --no-open --port 30xx`) e depois `preview_start {url}`.
- **Não renderize o MP4 final sem o usuário aprovar no Studio.**
- Avise o custo antes de qualquer chamada paga (TTS). Nunca peça chave de API no chat.
- Todo texto que o usuário vê em português do Brasil.

## Fluxo (menor versão completa primeiro)

1. **Roteiro.** 90 a 140 palavras ≈ 40 a 60 s. Frases curtas, uma imagem por frase. Se o usuário mandou só o tema, escreva e mostre antes de seguir. Salve em `roteiro.txt`.
2. **Projeto.** `bash ~/.claude/skills/Vivva-video-silhueta/assets/template/scripts/novo-video.sh <nome>` (copia o template e roda o npm install).
3. **Narração.** Ver `references/voz-e-tempos.md`. Rascunho grátis: `bash scripts/voz-mac.sh roteiro.txt Luciana 168`. Áudio final em `public/audio/narracao.wav`.
4. **Tempos.** `node scripts/palavras.mjs public/audio/narracao.wav --roteiro roteiro.txt` grava `src/palavras.json` e imprime o tempo de cada palavra e a DURACAO sugerida.
5. **Som (opcional).** Música e efeitos só quando o pedido trouxer. Sem pedido, `bash scripts/trilha.sh <segundos>` faz um fundo ambiente neutro de rascunho.
6. **Mapa de cenas.** Antes do código, escreva a tabela frase → cena (ver `references/mapa-de-cenas.md`). Um mundo só, regiões ao longo do eixo x, a câmera viaja entre elas.
7. **Código.** Escreva `src/Video.tsx` partindo do exemplo. Tempos sempre pela fala: `em("trecho")`, nunca segundos soltos quando houver palavra para ancorar.
8. **Conferir.** `npx tsc --noEmit`, depois `node scripts/quadros.mjs --cada 4` e olhe a folha `out/quadros.png`. Corrija antes de mostrar.
9. **Studio** para o usuário aprovar. Só então `npm run render` → `out/video.mp4`.

## Biblioteca (`src/`)

| Arquivo | Peças |
|---|---|
| `tema.ts` | W, H, fontes (SERIFA Literata, SANS Figtree, MONO DM Mono), `COR`, `CLIMAS`, `LAYOUT`, `MARCA` |
| `tempo.ts` | `em`, `fimDe`, `prog`, `faixa`, `mistura`, curvas `suave` e `saida` |
| `palco/Palco.tsx` | `Palco camera={Chave[]}`, `Camada z nevoa`, `No x y` (âncora no pé), `camNoTempo` |
| `palco/Clima.tsx` | `Ceu`, `Veu` (de, para, mudanca) entre dia, dourado, entardecer, noite, cinza |
| `mundo/Terreno.tsx` | `Colina`, `Chao`, `FaixaNevoa`, `Caminho`, `Pedras`, `Espinhos`, `TerraArada` |
| `mundo/Vida.tsx` | `Trigo` (vento, crescer, secar), `Arvore`, `Planta` (viva, seca, sufocada, fruto) |
| `mundo/Ar.tsx` | `Sol`, `Nuvem`, `Passaros`, `Particulas` (vento, poeira, sementes), `RaioDeLuz` |
| `mundo/Construcoes.tsx` | `Casa`, `Templo`, `Muro` |
| `figuras/Peao.tsx` | `Peao` (pose, olha, luz dourada, halo, coração, fantasma, cajado/saco), `POSES`, `poseNoTempo` |
| `figuras/Multidao.tsx` | fileiras de peões com profundidade e entrada em cascata |
| `texto/` | `Titulo` (marcação `*destaque*` `_sublinhado_` `(elipse)` `~riscado~` `/` quebra), `Rotulo`, `Lista`, `Legenda` |
| `diagramas/Diagrama.tsx` | `FundoLiso`, `CirculoDesenhado`, `IconeCirculo`, `Seta`, `TextoDiagrama`, `estado` (foco progressivo) |
| `transicoes/Transicoes.tsx` | `Dissolver`, `CartaoEnfase`, `Cortina`, `Portal`, `Assinatura` |
| `Catalogo.tsx` | composição "Catalogo" com todas as peças, para conferir o desenho |

Coordenadas do mundo: câmera `{x: 0, y: 960, zoom: 1}` mostra x de −540 a 540 e y de 0 a 1920; o chão fica perto de y 1150 a 1300. `z = 1` é o plano das figuras, maior é mais longe (move menos e ganha névoa), menor que 1 é primeiro plano.

## Regras do estilo (o que faz parecer a referência)

- **Nunca corte seco.** A câmera está sempre em movimento leve; troca de assunto = viajar no mundo, dissolver para o fundo liso, cartão amarelo, portal ou cortina.
- **Em cima, só frases de destaque.** A legenda embaixo já carrega a narração inteira; o texto de cima **não repete a fala o tempo todo**. Escolha de 4 a 6 frases de efeito por minuto (o gancho, o versículo-chave, a virada, a frase que resume, o fechamento) e deixe a tela limpa entre elas. Cada frase entra palavra por palavra na fala e pode ficar 0,5 a 1 s além dela.
- Uma palavra-chave por frase em dourado itálico; no máximo uma marca à mão por frase. O cartão amarelo conta como uma das frases de destaque.
- O rótulo mono (livro · capítulo · versículo) aparece só quando a referência é citada.
- **Silhuetas escuras sobre mundo claro.** Fundo sempre lavado e quente; o contraste forte é só das figuras e do texto.
- **Uma ideia por cena.** Se precisar explicar relação entre coisas, saia da paisagem para o diagrama e volte.
- **Foco progressivo nos diagramas.** O que já foi dito cai para 40%; o que está sendo dito fica dourado.
- Legenda karaokê sempre ligada, escondida no cartão final.

## Problemas comuns

- `em("...")` lança erro: o trecho não está na narração (confira acentos e a transcrição em `palavras.json`).
- Algo "acaba" na lateral: `Chao`, `Colina` e `FaixaNevoa` têm largura; aumente `largura` para mundos longos.
- Camada distante cinza demais: ajuste `nevoa` ou `corDoAr` na `Camada`; o sol usa `nevoa={0}`.
- Título some cedo ou tarde: ajuste `ate` com `em("próxima frase") - 0.1`.
- Ainda não implementado: inclinação de câmera de cima para frente (referência v1).
