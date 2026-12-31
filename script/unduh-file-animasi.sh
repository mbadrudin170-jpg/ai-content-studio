#!/usr/bin/env bash
#
# unduh-file-animasi.sh - Membuat zip dari naskah.md dan isi folder arahan-animasi
#                         untuk folder konten yang ditentukan pengguna.
#
# Penggunaan:
#   ./script/unduh-file-animasi.sh FOLDER
#   ./script/unduh-file-animasi.sh --folder FOLDER [--out DIR]
#
# Contoh:
#   ./script/unduh-file-animasi.sh video_short/edukasi/bagaimana-listrik-dihasilkan
#

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

TARGET_DIR="${DOWNLOAD_TARGET:-$REPO_ROOT/download/animasi}"
FOLDER_INPUT=""
FORCE=0

usage() {
  cat <<'EOF'
Penggunaan:
  ./script/unduh-file-animasi.sh FOLDER
  ./script/unduh-file-animasi.sh --folder FOLDER [--out DIR]

Opsi:
  --folder FOLDER  Folder konten target.
  --out DIR        Direktori tujuan zip (default: <root>/download/animasi).
  --force          Timpa zip yang sudah ada.
  -h, --help       Tampilkan bantuan.
EOF
}

trim() {
  local s="$1"
  s="${s#"${s%%[![:space:]]*}"}"
  s="${s%"${s##*[![:space:]]}"}"
  printf '%s' "$s"
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --folder)
      FOLDER_INPUT="${2:-}"
      shift 2
      ;;
    --out)
      TARGET_DIR="${2:-}"
      shift 2
      ;;
    --force)
      FORCE=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      if [[ -z "$FOLDER_INPUT" ]]; then
        FOLDER_INPUT="$1"
      fi
      shift
      ;;
  esac
done

if [[ -z "$FOLDER_INPUT" ]]; then
  read -r -p "Masukkan folder konten (contoh: video_short/edukasi/bagaimana-listrik-dihasilkan): " FOLDER_INPUT || exit 1
  FOLDER_INPUT="$(trim "$FOLDER_INPUT")"
fi

if [[ "$FOLDER_INPUT" == "~" ]]; then
  FOLDER_INPUT="$HOME"
elif [[ "$FOLDER_INPUT" == "~/"* ]]; then
  FOLDER_INPUT="${HOME}${FOLDER_INPUT#\~}"
fi
while [[ "$FOLDER_INPUT" == */ && "$FOLDER_INPUT" != "/" ]]; do
  FOLDER_INPUT="${FOLDER_INPUT%/}"
done

if [[ "$FOLDER_INPUT" == /* ]]; then
  TARGET="$FOLDER_INPUT"
else
  TARGET="${REPO_ROOT}/${FOLDER_INPUT}"
fi

if [[ ! -d "$TARGET" ]]; then
  echo "Error: folder tidak ditemukan: $TARGET" >&2
  exit 1
fi
TARGET="$(cd "$TARGET" && pwd -P)"

mkdir -p "$TARGET_DIR"

NAME="$(basename "$TARGET")"
ZIP_PATH="$TARGET_DIR/${NAME}.zip"
if [[ -e "$ZIP_PATH" && "$FORCE" -eq 0 ]]; then
  STAMP="$(date +%Y%m%d-%H%M%S)"
  ZIP_PATH="$TARGET_DIR/${NAME}-${STAMP}.zip"
fi

if ! command -v zip >/dev/null 2>&1; then
  echo "Error: perintah 'zip' tidak ditemukan." >&2
  exit 1
fi

FILES_TO_ZIP=()
while IFS= read -r -d '' f; do
  FILES_TO_ZIP+=("$f")
done < <(find "$TARGET" -name "naskah.md" -type f -print0 2>/dev/null)

ANIM_DIR="$TARGET/arahan-animasi"
if [[ -d "$ANIM_DIR" ]]; then
  while IFS= read -r -d '' f; do
    FILES_TO_ZIP+=("$f")
  done < <(find "$ANIM_DIR" -type f -print0 2>/dev/null)
fi

if [[ ${#FILES_TO_ZIP[@]} -eq 0 ]]; then
  echo "Error: tidak ditemukan naskah.md atau file di arahan-animasi dalam $TARGET" >&2
  exit 1
fi

echo "Folder : $TARGET"
echo "Output : $ZIP_PATH"
echo "File yang akan dizip:"
for f in "${FILES_TO_ZIP[@]}"; do
  echo "  - ${f#$TARGET/}"
done

ZIP_ARGS=()
for f in "${FILES_TO_ZIP[@]}"; do
  ZIP_ARGS+=("${f#$TARGET/}")
done

if ! (cd "$TARGET" && zip -q "$ZIP_PATH" "${ZIP_ARGS[@]}"); then
  rm -f "$ZIP_PATH"
  echo "Error: gagal membuat zip." >&2
  exit 1
fi

echo "Selesai: $ZIP_PATH"