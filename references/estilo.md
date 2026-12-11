# Análise das referências: estilo "parábola ilustrada" (canal enxertados)

Data: 11/12/2026 · 8 vídeos em `original/` · quadros e folhas de contato em `quadros/`

## 1. Resumo em 6 linhas

1. São explicações bíblicas narradas, com 1:42 a 2:10 cada, num mundo ilustrado **vetorial e chapado**, em tons de pergaminho.
2. **Não tem nenhum corte seco.** Cada vídeo é um único plano contínuo: a câmera passeia, recua, sobe e atravessa o cenário, e as cenas se dissolvem umas nas outras. O único corte é para a tela final do TikTok.
3. Três camadas de texto fixas: **rótulo pequeno** em monoespaçada, **título em serifa** que se monta palavra a palavra e **legenda karaokê** em sans-serif embaixo.
4. Os personagens são **silhuetas sem rosto**, no formato de peão (cabeça redonda e corpo em sino), com quase nenhuma animação.
5. Os conceitos viram **diagramas de linha fina**, com círculos que se desenham, setas e ícones, sobre fundo liso.
6. **Dá para fazer tudo no Remotion.** Não precisa de 3D de verdade nem de After Effects. O trabalho pesado é montar a **biblioteca de desenhos** (personagens, prédios, árvores e objetos), não as animações.

## 2. Dados técnicos

| Item | Valor |
|---|---|
| Arquivo recebido | 576×1024, 30 fps (cópia reduzida do TikTok; o original é 1080×1920) |
| Duração | 102 s a 130 s |
| Cortes secos | 0 por vídeo (só o corte para a tela final) |
| Encerramento | Cartão com a logo, cerca de 4 s, e depois a tela final do TikTok |
| Áudio | Narração masculina e trilha contínua por baixo: em 114 s, só 3 trechos de silêncio |

**Para a skill:** renderizar em 1080×1920 a 30 fps.

## 3. Estrutura da tela (de cima para baixo)

```
┌──────────────────────────┐
│   r ó t u l o            │  ← rótulo: monoespaçada, minúsculas, letras bem espaçadas, cinza claro (≈ y 22%)
│  Título em serifa        │  ← 1 a 4 linhas, centralizado, palavra-chave em itálico dourado (≈ y 6–12%)
│  com *destaque*          │
│                          │
│       [ cena / sol ]     │  ← ilustração no meio e embaixo; sol à direita, no alto
│        ● figura          │
│                          │
│  legenda karaokê         │  ← 1 linha, de 3 a 5 palavras (≈ y 81%)
│                @marca    │  ← marca d'água (direita, no meio)
└──────────────────────────┘
```
Tudo é centralizado. A ilustração ocupa a tela inteira; o texto fica por cima, sem caixa nem sombra.

## 4. Tipografia

### 4.1 Título (serifa)
- **Fonte:** serifa de texto contemporânea, de traço médio e com o "g" de dois andares. As mais parecidas são **Literata** e **Source Serif 4**; Newsreader é uma terceira opção. As três são do Google Fonts e funcionam com `@remotion/google-fonts`. Falta confirmar qual delas, lado a lado.
- **Palavra-chave:** a mesma serifa em **itálico negrito dourado** (`#A7741A`). O resto fica em regular, quase preto e quente (`#2A2620`).
- **Tamanho:** cerca de 4,5% da altura (≈ 86 px em 1920). Entrelinha apertada, ≈ 0,95.
- **Entrada:** **palavra por palavra, junto com a narração.** Cada palavra surge com opacidade de 0 a 1 em **3 a 4 quadros** (0,1 a 0,13 s), uma subida mínima (≈ 4 px) e um leve desfoque. As palavras ainda não ditas não aparecem; o título vai se construindo.
- **Saída:** desaparece em ≈ 0,3 a 0,5 s, às vezes com um leve desfoque, quando começa a próxima frase.
- **Enfeites da palavra-chave, desenhados como traço:**
  - **sublinhado** dourado que corre da esquerda para a direita (≈ 0,3 s);
  - **elipse feita à mão** em volta da palavra ("dentro", "quis", "ouvir");
  - **riscado**, para palavras que estão sendo negadas;
  - às vezes a palavra fica em **cinza claro** antes de ser dita e escurece quando é falada.
- **Listas:** marcadores `01 —`, `02 —` em monoespaçada pequena, com cada item em itálico dourado ("festas / sacrifícios / cânticos"). Os itens entram um a um.

### 4.2 Rótulo de seção
- Monoespaçada fina (estilo **IBM Plex Mono** ou **DM Mono**), em minúsculas, com espaçamento grande entre letras (≈ 0,3 em), cinza com ≈ 50% de opacidade, ≈ 1,2% da altura.
- Mostra o contexto: a referência bíblica ("tiago 4 · 6"), "o problema", "pedimos", "o que os textos mostram".

### 4.3 Legenda karaokê
- **Fonte:** sans-serif geométrica e humanista, em semi-negrito. A mais parecida é **Figtree SemiBold**; Gilroy e Manrope também servem.
- **Tamanho:** ≈ 2,6% da altura (≈ 50 px em 1920), centralizada e numa só linha.
- **Três estados de cor por palavra:**
  - ainda não dita: **cinza** `#9C9682`;
  - sendo dita: **dourado** `#C99A45`;
  - já dita: **quase preto** `#161404`.
- Blocos de **3 a 5 palavras**. A troca de bloco é seca, sem animação.
- **Precisa do tempo de cada palavra** da narração.

## 5. Ilustração

### 5.1 Linguagem
- Vetorial e chapada, sem contorno, com **pouquíssimas sombras**. Profundidade só por **valor e névoa**: o que está longe é mais claro e menos contrastado.
- Os planos ficam em faixas horizontais: céu → colinas ao fundo → cidade ou campo → chão → elementos em primeiro plano. Entre as faixas há **névoa**.
- Textura: um leve gradiente no céu e **padrões pontilhados quase invisíveis** no fundo dos diagramas, como círculos concêntricos. **Não tem granulação forte.**

### 5.2 Personagens
- **Peão:** círculo da cabeça, pescoço fino e corpo em **sino ou manto** até o chão. Sem rosto, mãos ou pés.
- Os braços são formas separadas e só aparecem quando há gesto: apontar, erguer, segurar um objeto.
- Cor `#1B1F13` (preto esverdeado). Nas multidões, quem está atrás fica mais claro (`#5F5A4C` a `#8A8270`), criando perspectiva.
- **Borda de luz dourada** num dos lados, quando há luz forte: a figura parece iluminada pelo sol.
- **Destaques:** halo dourado atrás da cabeça (quem é o foco), coração dourado brilhando no peito (o "interior"), aro dourado no chão.
- **Fantasma ou lembrança:** a figura em roxo-acinzentado (`#8A6A7E`), semitransparente e desfocada, dentro de um anel dourado. Representa um personagem de outra época ou um conceito.
- **Movimento mínimo:** oscilação de respiração, um braço que gira no ombro e figuras que deslizam lateralmente. Não há ciclo de caminhada; quem "anda" desliza com um leve balanço. Grande parte do movimento é **da câmera, não do personagem**.
- Mãos em close (v8, "mãos cheias de sangue"): silhueta grande, de baixo para cima, com detalhes em vermelho escuro. É o único caso de detalhe anatômico.

### 5.3 Cenário e objetos
- Prédios de pedra bege de Jerusalém e Roma: blocos retangulares, portas em arco escuro, colunas e escadarias, cúpulas. Nos prédios de destaque, telhado de telha terracota (v6).
- Árvores: copa arredondada verde-sálvia `#B6BD91` com um tom mais claro em cima, sobre um tronco fino.
- Campo de trigo: hastes finas repetidas, em ocre claro, **balançando com o vento**. Na frente, o trigo encobre parte das figuras.
- Água: rio ou poço em **verde-água claro** `#A9CFCB`.
- Fogo: chamas em laranja e amarelo, com brilho (v5, a floresta queimando).
- Objetos: cajado, enxada, lamparina sobre um poste, mesa, carta, baú de ouro, ovelhas brancas de cara preta, balança, estátua dourada.
- **Sol:** disco amarelo-claro `#F1DA99` com **contorno fino mais escuro** e um **brilho** largo e difuso. Está em quase toda cena, no alto à direita.
- **Pássaros:** pequenos "v" atravessando o céu. **Partículas:** riscos horizontais curtos de vento e pontos de poeira dourada.
- **Raios de luz:** facho amarelo vindo de cima sobre uma figura (a graça) e névoa clara que sobe.

## 6. Câmera e transições

Este é o ponto mais importante para o resultado ficar igual.

| Recurso | Como funciona | Onde aparece |
|---|---|---|
| **Recuo contínuo** | Começa em close na figura e recua por 2 a 4 s até mostrar o campo inteiro. O primeiro plano (trigo) se mexe mais rápido que o fundo (paralaxe). | v2 0:00–0:06 |
| **Travelling lateral** | A câmera desliza para os lados pela cidade e revela figuras e prédios. | v7, v1, v4 |
| **De cima para frente** | Começa de cima, com as pessoas surgindo uma a uma em volta do altar, e inclina até a vista frontal. É o único "3D" de verdade. | v1 0:00–0:13 |
| **Dissolver para o fundo liso** | A cena perde opacidade até sobrar só o pergaminho, e o diagrama se monta ali. Na volta, a cena reaparece. | todos |
| **Cartão de ênfase** | Uma frase forte sobre **fundo amarelo** `#F1DA99`, por 1 a 2 s. | v1 0:52, v2 0:44, v4 0:24 |
| **Portal do anel** | Um anel dourado cresce em direção à câmera e vira a moldura da próxima cena. | v7 0:28 |
| **Cortina do primeiro plano** | Uma parede ou pilar passa na frente da câmera e cobre tudo; do outro lado, já é outra cena. | v7 0:46, v4 |
| **Virada de clima** | A mesma cena vai da noite cinza-azulada (`#4F525F`) ao amanhecer quente (`#EAD4B5`), e a cor muda junto com o assunto (pecado → esperança). | v3 |
| **Elementos que surgem** | Pessoas e objetos aparecem com escala de 0,8 a 1 e opacidade, em sequência. Prédios sobem do chão. | v1, v7 |

**Ritmo:** o título muda a cada 1,5 a 3 s, e a câmera **nunca fica parada**: mesmo nas pausas há um leve avanço (≈ 1 a 2% de zoom por segundo). As curvas são suaves, sem nenhum balanço ou exagero no movimento. É um estilo calmo e contemplativo.

## 7. Diagramas
- Fundo liso de pergaminho `#F4E8CC` com círculos pontilhados quase invisíveis.
- **Ícones de linha** dentro de círculos (sol, pessoa, cruz, coração, balança), com traço de ≈ 2 px, no estilo dos ícones Lucide.
- **Círculo que se desenha:** começa na posição de 9 horas, gira no sentido horário e leva **≈ 0,7 s** (curva suave).
- **Setas** que crescem do ponto de partida, com ponta aberta e fina.
- **Foco progressivo:** quando entra um elemento novo, os anteriores **caem para ≈ 40% de opacidade**, e o elemento ativo passa de **preto para dourado**.
- Outros recursos que aparecem:
  - **grade de horas** que se preenche (v1 0:56, "168 horas na semana");
  - **onda suave contra zigue-zague** (v1 1:08, viver em paz contra desprezo);
  - **caixa de texto riscada** e **lista com marcas de conferido** (v7 1:16);
  - **círculos-conjunto** com pontos (v4 0:48, Israel × Pérgamo).
- Os rótulos dos diagramas usam a mesma serifa: regular em cinza, palavra-chave em itálico dourado.

## 8. Paleta medida (hexadecimal)

| Papel | Cor |
|---|---|
| Fundo pergaminho (diagramas, logo) | `#F4E8CC` |
| Céu claro / névoa | `#EFE7DC` |
| Colina distante | `#E5DCC9` |
| Trigo / chão | `#E1D7BB` · `#D8BD92` |
| Cartão de ênfase amarelo / sol | `#F1DA99` |
| Silhueta | `#1B1F13` |
| Silhueta ao fundo | `#5F5A4C` → `#8A8270` |
| Texto principal | `#2A2620` |
| Dourado do título | `#A7741A` |
| Dourado da legenda / traço ativo | `#C99A45` |
| Cinza (palavra não dita, seta inativa) | `#9C9682` · `#8C856A` |
| Verde das árvores | `#B6BD91` |
| Água | `#A9CFCB` (estimado) |
| Fantasma / lembrança | `#8A6A7E` (estimado) |
| Noite (v3) | `#4F525F` |
| Entardecer (v3) | `#EAD4B5` |

A paleta é quase monocromática e quente. O dourado é a **única cor de destaque** e marca sempre o que importa: a palavra falada, o halo, o coração e o traço ativo.

## 9. O que dá para fazer no Remotion e o que precisa de outro recurso

| Parte | Remotion | Observação |
|---|---|---|
| Título palavra a palavra, legenda karaokê | ✅ | `interpolate` + tempos de cada palavra |
| Sublinhado, elipse e círculo desenhados | ✅ | `@remotion/paths` (`evolvePath`) ou `strokeDashoffset` |
| Paralaxe, recuo e travelling | ✅ | Sistema de câmera 2,5D: cada camada tem uma profundidade, e a câmera tem posição e zoom |
| Câmera de cima para frente (v1) | ✅ com ressalva | CSS 3D (`perspective` + `rotateX`) em camadas SVG resolve. Só se quiser um mundo 3D navegável de verdade é que vale `@remotion/three` |
| Trigo balançando, vento, poeira, pássaros | ✅ | `@remotion/noise` + SVG gerado por código |
| Brilho do sol, névoa, raios de luz | ✅ | Gradientes radiais, `filter: blur`, `mix-blend-mode: screen` |
| Transições (dissolver, portal, cortina) | ✅ | `@remotion/transitions` ou componentes próprios |
| Fontes | ✅ | `@remotion/google-fonts`: Literata, Figtree, DM Mono |
| **Biblioteca de desenhos** | ⚠️ trabalho principal | Ver abaixo |
| **Tempo de cada palavra da narração** | ⚠️ precisa de outro recurso | Whisper com timestamps por palavra, ou o alinhamento do ElevenLabs / MiniMax |
| Narração | Recurso externo | A voz clonada que você já tem (MiniMax, `VivvaVozProf2026a`) ou outro TTS |
| Trilha contínua | Recurso externo | Música ambiente suave, em volume baixo sob a voz |

### Não precisa de:
- **After Effects, Blender ou 3D de verdade.** A profundidade vem de camadas e névoa.
- **Imagem gerada por IA nos personagens.** As silhuetas são formas geométricas simples, e fazê-las em código garante que fiquem sempre iguais (a mesma lógica da skill do stickman).

### Ponto de decisão: como fazer os cenários
- **A. Tudo em SVG por código** *(recomendado)*. Peças paramétricas: um prédio com N janelas e uma porta em arco, uma colina, uma árvore, um campo de trigo. Fica consistente e animável peça por peça, com custo zero por vídeo. O custo é montar a biblioteca uma vez.
- **B. Fundos gerados por IA** (Seedream ou Kie) em camadas, com o fundo removido, e os personagens em código por cima. É mais rápido para cenários únicos e complexos, mas a cor e o traço variam de um vídeo para outro e fica difícil animar partes do cenário.
- **Híbrido:** a biblioteca do item A cobre ≈ 80% dos casos, e o item B fica só para um cenário especial.

## 10. Coisas que você não pediu, mas que importam para chegar no mesmo resultado
1. **O roteiro manda na edição.** Cada frase da narração tem um título e uma ideia visual. A skill precisa de uma etapa "roteiro → mapa de cenas", que define para cada frase o título, a palavra-chave, a cena ou o diagrama e o movimento de câmera.
2. **O tempo de cada palavra é obrigatório.** Sem ele, nem o título nem a legenda funcionam. Esse passo entra fixo no fluxo.
3. **Continuidade:** como não há corte, as cenas precisam ser pensadas como **um mundo só**, com a câmera viajando entre lugares. Na hora de montar a cena, isso pesa mais que qualquer efeito.
4. **Áreas seguras do TikTok e do Reels:** os ícones ficam na direita e a descrição embaixo. Por isso a legenda está em ≈ 81% da altura e o título no alto.
5. **Paleta temática por vídeo:** cada vídeo puxa um pouco para um tom (cinza para o pecado, dourado para a graça). A skill pode ter "climas" prontos.
6. **Identidade:** é o estilo de um canal específico (enxertados), com logo, nome e site. A skill deve aprender a **linguagem** (camadas, ritmo, silhuetas, diagramas) com a **sua** logo, a **sua** assinatura final e, se você quiser, uma variação própria da paleta, para não parecer uma cópia do canal.

## 11. Proposta de estrutura para a skill (rascunho para aprovar)

```
Vivva-video-silhueta/
├── SKILL.md                     fluxo: tema/roteiro → narração → tempo das palavras → mapa de cenas → Studio → render
├── referencias/
│   ├── estilo.md                este relatório resumido (regras de tipografia, cor, câmera)
│   └── mapa-de-cenas.md         como transformar cada frase em título + cena + câmera
└── template/ (projeto Remotion)
    ├── tema.ts                  paleta, fontes, tamanhos, áreas seguras, climas
    ├── texto/   Titulo, Rotulo, LegendaKaraoke, Sublinhado, Elipse, Lista
    ├── camera/  Palco2D5 (camadas com profundidade), Camera (posição, zoom, inclinação)
    ├── mundo/   Ceu, Sol, Nevoa, Colinas, Trigo, Agua, Fogo, Passaros, Particulas, RaioDeLuz
    ├── arquitetura/ Casa, Templo, Colunata, Muralha, Escadaria
    ├── figuras/ Peao (poses: em pé, apontando, braços erguidos, ajoelhado, segurando), Multidao, Fantasma, Halo
    ├── objetos/ Cajado, Lamparina, Mesa, Carta, Ovelha, Arvore, Balanca, Bau
    ├── diagramas/ IconeCirculo, Seta, CirculoDesenhado, Grade, Onda, Checklist
    └── transicoes/ Dissolver, CartaoEnfase, Portal, Cortina, ViradaDeClima
```

**Menor versão completa (sugestão de entrega):** 1 vídeo de 60 s com 3 cenários (campo, cidade e diagrama), título, legenda karaokê, câmera com paralaxe e 2 transições (dissolver e cartão de ênfase). O resto da biblioteca cresce a cada vídeo novo.

**Pronto o bastante quando:** colocado lado a lado com a referência, o vídeo passa como sendo do mesmo estilo, mesmo sem trazer todos os tipos de cena.
