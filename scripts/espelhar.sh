#!/usr/bin/env bash
# Copia a versão publicada da Agenda e do Plantonista para dentro da Central (só os arquivos do app).
# Uso: scripts/espelhar.sh <pasta-da-agenda> <pasta-do-plantonista>
set -euo pipefail
copia() {
  local de="$1" para="$2"
  rm -rf "$para"; mkdir -p "$para"
  ( cd "$de" && tar cf - --exclude='./.git' --exclude='./.github' --exclude='./scripts' --exclude='./README.md' --exclude='./firestore.rules' --exclude='./node_modules' . ) | ( cd "$para" && tar xf - )
}
copia "$1" jaaacked.central/agenda
copia "$2" jaaacked.central/plantonista
