#!/bin/bash
# Cria a pasta de trabalho de um vídeo novo a partir do modelo e instala o Remotion.
# Uso: bash scripts/novo-video.sh <nome-do-video> [pasta-base]
# Padrão: ~/Movies/vivva-silhueta/<nome>. Use sempre um disco APFS (o interno),
# fora de pastas sincronizadas com a nuvem e fora de HD em exFAT.
set -e
NOME="$1"
[ -n "$NOME" ] || { echo "Uso: bash scripts/novo-video.sh <nome-do-video> [pasta-base]"; exit 1; }
MODELO="$(cd "$(dirname "$0")/.." && pwd)"
BASE="${2:-$HOME/Movies/vivva-silhueta}"
DESTINO="$BASE/$NOME"
if [ -e "$DESTINO/src/Video.tsx" ]; then
  echo "A pasta já existe, nada foi sobrescrito: $DESTINO"
else
  mkdir -p "$DESTINO"
  rsync -a --exclude node_modules --exclude out --exclude '._*' --exclude '.DS_Store' "$MODELO/" "$DESTINO/"
  # O vídeo novo começa sem o áudio do exemplo.
  rm -f "$DESTINO/public/audio/narracao.wav"
fi
cd "$DESTINO"
[ -d node_modules ] || npm install --no-audit --no-fund
echo "Projeto pronto: $DESTINO"
