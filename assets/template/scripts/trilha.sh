#!/bin/bash
# Trilha ambiente contemplativa gerada no FFmpeg (acorde suave que respira + vento leve).
# Fica por baixo da narração o vídeo todo, como nas referências. Troque por uma música sua se quiser.
# Uso: bash scripts/trilha.sh <duracao-em-segundos> [saida=public/audio/trilha-ambiente.wav]
set -e
D="${1:?informe a duração em segundos}"; OUT="${2:-public/audio/trilha-ambiente.wav}"
# Ré maior com 9ª (D3 A3 D4 F#4 E5), cada nota com respiração lenta e defasada.
EXPR="0.20*sin(2*PI*146.83*t)*(0.75+0.25*sin(2*PI*t/11))\
+0.15*sin(2*PI*220.00*t)*(0.7+0.3*sin(2*PI*t/13+1))\
+0.12*sin(2*PI*293.66*t)*(0.7+0.3*sin(2*PI*t/9+2))\
+0.08*sin(2*PI*369.99*t)*(0.6+0.4*sin(2*PI*t/15+3))\
+0.05*sin(2*PI*659.25*t)*(0.5+0.5*sin(2*PI*t/7+4))"
ffmpeg -loglevel error -y \
  -f lavfi -i "aevalsrc=${EXPR}|${EXPR}:s=44100:d=${D}" \
  -f lavfi -i "anoisesrc=c=pink:a=0.05:d=${D}:r=44100" \
  -filter_complex "[0:a]lowpass=f=1800,aecho=0.8:0.85:260|410:0.35|0.25[pad];[1:a]lowpass=f=700,highpass=f=120,volume=0.6,aformat=channel_layouts=stereo[vento];[pad][vento]amix=inputs=2:normalize=0,afade=t=in:d=2,afade=t=out:st=$(python3 -c "print(max(0,$D-3))"):d=3,loudnorm=I=-30:TP=-6" \
  -ar 44100 "$OUT"
echo "$OUT ($D s)"
