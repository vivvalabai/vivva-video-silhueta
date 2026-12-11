# Voz e tempos

## Opções de narração (avise o custo antes)

| Opção | Custo | Como |
|---|---|---|
| Voz do Mac (rascunho) | grátis | `bash scripts/voz-mac.sh roteiro.txt Luciana 168` |
| FreeTTS | grátis com limite diário | conector Free TTS, salvar em `public/audio/narracao.wav` |
| Gemini TTS | centavos por vídeo | `node scripts/tts-gemini.mjs` (usa `GEMINI_API_KEY` do ambiente) |
| ElevenLabs / Fish Audio | créditos da conta | conectores; confirme o valor antes |
| Voz clonada do professor | créditos WaveSpeed | MiniMax, voice_id na memória |
| Áudio do usuário | — | copiar para `public/audio/narracao.wav` |

Tom: calmo, pausado, cerca de 150 a 170 palavras por minuto.

## Tempos de cada palavra

`node scripts/palavras.mjs public/audio/narracao.wav --roteiro roteiro.txt`

- Usa o whisper-cli local (modelo small) e alinha com o roteiro, mantendo a grafia do roteiro.
- Grava `src/palavras.json` (`[{w, de, ate}]`) e imprime as palavras por frase com o segundo de cada uma.
- Sugere `DURACAO` = fim da fala + 1,5 s; some 3 a 4 s para a assinatura.

No código, use `em("trecho")` (início da primeira palavra do trecho) e `fimDe("trecho")`. Se trocar a narração, rode o script de novo e o vídeo inteiro se ajusta sozinho.
