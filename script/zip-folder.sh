#!/usr/bin/env bash
#
# zip-folder.sh - Membuat zip dari file naskah.md, kerangka.md, metadata-publikasi.md,
#                 konsep-audio.md, generate-aistudio.md, isi folder template,
#                 dan prompt-claude.md (root repo), lalu menyimpannya di
#                 konten-sudah-produksi. Setelah zip selesai, otomatis diunduh
#                 via Cloud Shell bila tersedia.
#
# Penggunaan:
#   ./script/zip-folder.sh
#
# Script meminta path folder. Path relatif diuji terhadap root repository,
# misalnya video_panjang/ibnbattuta. Hasil disimpan di:
#   <root>/konten-sudah-produksi/<path-relatif-ke-folder>/<nama-folder>.zip
#
# File yang dizip (disesuaikan dengan konten folder target):
#   - Semua file naskah.md, kerangka.md, metadata-publikasi.md, konsep-audio.md,
#     dan generate-aistudio.md dalam folder target
#   - Semua file dalam subfolder arahan-animasi
#   - prompt-claude.md dari root repository ( bila ada )
#
# Folder sumber tidak dipindah ke konten-sudah-produksi (melindungi arsip).
# Jika nama zip sudah ada, script menambahkan timestamp agar tidak menimpa.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
PRODUKSI_DIR="${REPO_ROOT}/konten-sudah-produksi"

trim() {
  local s="$1"
  s="${s#"${s%%[![:space:]]*}"}"
  s="${s%"${s##*[![:space:]]}"}"
  printf '%s' "$s"
}

if ! command -v zip >/dev/null 2>&1; then
  echo "Error: perintah 'zip' tidak ditemukan. Pasang zip terlebih dahulu." >&2
  exit 1
fi

read -r -p "Masukkan folder yang ingin dikzip (contoh: video_panjang/ibnbattuta): " INPUT || exit 1
INPUT="$(trim "$INPUT")"

if [[ -z "$INPUT" ]]; then
  echo "Error: input tidak boleh kosong." >&2
  exit 1
fi

# Perpanjangan sederhana untuk ~
if [[ "$INPUT" == "~" ]]; then
  INPUT="$HOME"
elif [[ "$INPUT" == "~/"* ]]; then
  INPUT="${HOME}${INPUT#\~}"
fi

# Bersihkan slash di akhir, kecuali root.
while [[ "$INPUT" == */ && "$INPUT" != "/" ]]; do
  INPUT="${INPUT%/}"
done

if [[ "$INPUT" == /* ]]; then
  TARGET="$INPUT"
else
  TARGET="${REPO_ROOT}/${INPUT}"
fi

if [[ ! -d "$TARGET" ]]; then
  echo "Error: folder tidak ditemukan: $TARGET" >&2
  exit 1
fi

TARGET="$(cd "$TARGET" && pwd -P)"

if [[ "$TARGET" == "$REPO_ROOT" ]]; then
  echo "Error: tidak boleh mengzip root repository." >&2
  exit 1
fi

NAME="$(basename "$TARGET")"
if [[ -z "$NAME" || "$NAME" == "." || "$NAME" == ".." ]]; then
  echo "Error: nama folder tidak valid." >&2
  exit 1
fi

mkdir -p "$PRODUKSI_DIR"

REL_PATH="${TARGET#$REPO_ROOT/}"
DEST_PARENT="${PRODUKSI_DIR}/${REL_PATH%/*}"
DEST_DIR="${PRODUKSI_DIR}/${REL_PATH}"
mkdir -p "$DEST_PARENT"

BASE_OUTPUT="${DEST_PARENT}/${NAME}.zip"
OUTPUT="$BASE_OUTPUT"
if [[ -e "$OUTPUT" ]]; then
  STAMP="$(date +%Y%m%d-%H%M%S)"
  OUTPUT="${DEST_PARENT}/${NAME}-${STAMP}.zip"
  N=2
  while [[ -e "$OUTPUT" ]]; do
    OUTPUT="${DEST_PARENT}/${NAME}-${STAMP}-${N}.zip"
    N=$((N + 1))
  done
fi

# Jangan izinkan output berada di dalam folder yang dikzip.
case "$OUTPUT/" in
  "${TARGET}/"*)
    echo "Error: folder output berada di dalam folder yang dikzip." >&2
    exit 1
    ;;
esac

# Kumpulkan file yang akan dizip: naskah.md dan isi folder template
FILES_TO_ZIP=()

# Cari semua file naskah.md dalam folder target
while IFS= read -r -d '' f; do
  FILES_TO_ZIP+=("$f")
done < <(find "$TARGET" -name "naskah.md" -type f -print0 2>/dev/null)

# Cari semua file kerangka.md dalam folder target
while IFS= read -r -d '' f; do
  FILES_TO_ZIP+=("$f")
done < <(find "$TARGET" -name "kerangka.md" -type f -print0 2>/dev/null)

# Cari semua file metadata-publikasi.md dalam folder target
while IFS= read -r -d '' f; do
  FILES_TO_ZIP+=("$f")
done < <(find "$TARGET" -name "metadata-publikasi.md" -type f -print0 2>/dev/null)

# Cari semua file konsep-audio.md dalam folder target
while IFS= read -r -d '' f; do
  FILES_TO_ZIP+=("$f")
done < <(find "$TARGET" -name "konsep-audio.md" -type f -print0 2>/dev/null)

# Cari semua file generate-aistudio.md dalam folder target
while IFS= read -r -d '' f; do
  FILES_TO_ZIP+=("$f")
done < <(find "$TARGET" -name "generate-aistudio.md" -type f -print0 2>/dev/null)

# Cari semua file dalam folder arahan-animasi
GEN_VIDEO_DIR="$TARGET/arahan-animasi"
if [[ -d "$GEN_VIDEO_DIR" ]]; then
  while IFS= read -r -d '' f; do
    FILES_TO_ZIP+=("$f")
  done < <(find "$GEN_VIDEO_DIR" -type f -print0 2>/dev/null)
fi

# Sertakan prompt-claude.md dari root repository bila ada
if [[ -f "$REPO_ROOT/prompt-claude.md" ]]; then
  FILES_TO_ZIP+=("$REPO_ROOT/prompt-claude.md")
fi

if [[ ${#FILES_TO_ZIP[@]} -eq 0 ]]; then
  echo "Error: tidak ditemukan file naskah.md, kerangka.md, metadata-publikasi.md, konsep-audio.md, generate-aistudio.md, atau file di folder template dalam $TARGET" >&2
  exit 1
fi

echo "Folder : $TARGET"
echo "Output : $OUTPUT"
echo "File yang akan dizip:"
for f in "${FILES_TO_ZIP[@]}"; do
  if [[ "$f" == "$TARGET/"* ]]; then
    echo "  - ${f#$TARGET/}"
  else
    echo "  - $(realpath --relative-to="$TARGET" "$f")"
  fi
done

# Buat argumen zip dengan path relatif terhadap folder target
ZIP_ARGS=()
for f in "${FILES_TO_ZIP[@]}"; do
  if [[ "$f" == "$TARGET/"* ]]; then
    ZIP_ARGS+=("${f#$TARGET/}")
  else
    ZIP_ARGS+=("$(realpath --relative-to="$TARGET" "$f")")
  fi
done

# Buat zip dengan path relatif terhadap folder target
if ! (cd "$TARGET" && zip -q -j "$OUTPUT" "${ZIP_ARGS[@]}"); then
  rm -f "$OUTPUT"
  echo "Error: gagal membuat zip." >&2
  exit 1
fi

echo "Selesai: $OUTPUT"

# Catatan: folder sumber tidak dipindah ke konten-sudah-produksi (melindungi arsip, lihat README.md:9).
# Hasil zip disimpan di $OUTPUT dan dapat diunduh manual atau via cloudshell.

# Unduh otomatis ke lokal melalui Cloud Shell bila perintah tersedia
if command -v cloudshell >/dev/null 2>&1; then
  echo "Mengunduh $OUTPUT ke komputer Anda..."
  if cloudshell download "$OUTPUT"; then
    echo "Unduhan selesai."
  else
    echo "Peringatan: perintah cloudshell download gagal. Unduh manual dari $OUTPUT." >&2
  fi
else
  echo "Catatan: perintah 'cloudshell' tidak tersedia. Unduh manual zip di: $OUTPUT"
fi
