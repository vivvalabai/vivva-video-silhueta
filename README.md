# Vivva · Vídeo Silhueta

Skill da **Vivva Lab AI** para transformar roteiros, parábolas, versículos e reflexões em vídeos verticais com silhuetas e parallax 2.5D, desenhados em código com React e Remotion.

Inclui paisagens em camadas, personagens em silhueta, mudanças de clima, diagramas, títulos de destaque e legendas karaokê sincronizadas com a narração. Formato de saída: MP4 1080 × 1920 para Reels, TikTok e Shorts.

## Instalação no Claude Code

No Terminal, execute:

```bash
mkdir -p ~/.claude/skills
git clone https://github.com/vivvalabai/vivva-video-silhueta.git ~/.claude/skills/Vivva-video-silhueta
```

Depois, abra uma nova sessão do Claude Code e peça, por exemplo:

> Use a skill Vivva-video-silhueta para criar um vídeo sobre a parábola do semeador, com narração em português e duração aproximada de 50 segundos.

Para atualizar a instalação:

```bash
git -C ~/.claude/skills/Vivva-video-silhueta pull
```

## O que vem no pacote

- `SKILL.md`: instruções completas para o agente.
- `references/`: guia visual, planejamento de cenas, narração e exemplo comentado.
- `assets/template/`: projeto Remotion com componentes, scripts e áudio de transição com créditos.

## Requisitos e fluxo

O template usa Node.js/npm e Remotion. Alguns scripts também dependem de FFmpeg, Python e Whisper local; consulte os scripts e o guia de voz. A voz de rascunho via `say` é específica do macOS. O TTS Gemini é opcional e lê `GEMINI_API_KEY` do ambiente; pode ter custo.

O agente prepara o roteiro, cria o projeto, sincroniza a narração e monta as cenas. A aprovação acontece no Remotion Studio antes da renderização final. O template inicial é uma base: o agente precisa escrever o vídeo e preparar o áudio para cada roteiro.

A skill original recomenda criar os projetos no disco interno, em `~/Movies/vivva-silhueta`, evitando HDs exFAT para a instalação das dependências.

## Direitos e créditos

Este repositório não concede uma licença de reutilização do código nesta publicação. Os componentes e serviços de terceiros têm seus próprios termos; os créditos do áudio incluído estão em `assets/template/public/audio/CREDITOS.md`.
