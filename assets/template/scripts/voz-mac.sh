#!/bin/bash
# Narração de RASCUNHO com a voz do próprio Mac (grátis, sem internet). Serve para montar e
# conferir a edição; para publicar, troque por uma voz melhor (ver references/voz-e-tempos.md).
# Uso: bash scripts/voz-mac.sh roteiro.txt [voz=Luciana] [velocidade=172]
set -e
ROT="${1:-roteiro.txt}"; VOZ="${2:-Luciana}"; VEL="${3:-172}"
mkdir -p work public/audio
say -v "$VOZ" -r "$VEL" -f "$ROT" -o work/voz.aiff
ffmpeg -loglevel error -y -i work/voz.aiff -af "loudnorm=I=-18:TP=-1.5:LRA=7" -ar 44100 -ac 1 public/audio/narracao.wav
echo "public/audio/narracao.wav ($(ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/narracao.wav) s)"
