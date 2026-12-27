#!/usr/bin/env bash
#
# unduh_zip.sh - Unduh semua file .zip di skill-zip/ ke direktori lokal.
#
# Jika tidak ada argumen, menampilkan daftar file .zip yang tersedia di
# skill-zip/ dan memberitahukan path lengkapnya untuk diunduh manual.
#
# Jika argumen pertama berupa URL, script akan mengunduh semua .zip dari
# URL tersebut (diasumsikan daftar file sama dengan yang ada di skill-zip/).
# Setelah unduhan berhasil, file .zip di direktori tujuan akan dihapus.
#
# Penggunaan:
#   ./script/unduh_zip.sh                      # lihat daftar zip lokal
#   ./script/unduh_zip.sh <url_base>           # unduh dari URL base
#   ./script/unduh_zip.sh <url_base> <dest>    # unduh ke direktori tujuan
#
# Script ini berada di folder script/; root repository adalah satu tingkat di atasnya.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
ZIP_DIR="${REPO_ROOT}/skill-zip"
DEST_DIR="${3:-${REPO_ROOT}/unduhan}"

# Kumpulkan semua file .zip di skill-zip/.
mapfile -t ZIP_FILES < <(find "${ZIP_DIR}" -maxdepth 1 -type f -name '*.zip' -printf '%f\n' | sort)

if [[ ${#ZIP_FILES[@]} -eq 0 ]]; then
  echo "Tidak ada file .zip di ${ZIP_DIR}" >&2
  exit 1
fi

echo "Ditemukan ${#ZIP_FILES[@]} file .zip di ${ZIP_DIR}:"
for f in "${ZIP_FILES[@]}"; do
  echo "  - ${f}"
done

# Jika ada argumen URL, unduh semua zip dari sana.
if [[ $# -ge 1 ]]; then
  URL_BASE="${1%/}"
  mkdir -p "${DEST_DIR}"

  for f in "${ZIP_FILES[@]}"; do
    URL="${URL_BASE}/${f}"
    DEST="${DEST_DIR}/${f}"
    echo "Mengunduh: ${URL} -> ${DEST}"
    if command -v curl >/dev/null 2>&1; then
      curl -fsSL "${URL}" -o "${DEST}"
    elif command -v wget >/dev/null 2>&1; then
      wget -q "${URL}" -O "${DEST}"
    else
      echo "Error: curl atau wget tidak ditemukan, tidak dapat mengunduh." >&2
      exit 1
    fi
  done

  echo ""
  echo "Selesai. ${#ZIP_FILES[@]} file .zip telah diunduh ke ${DEST_DIR}."
else
  echo ""
  echo "Path lengkap setiap file (untuk diunduh manual):"
  for f in "${ZIP_FILES[@]}"; do
    echo "  ${ZIP_DIR}/${f}"
  done
  echo ""
  echo "Untuk mengunduh dari URL, jalankan: ./script/unduh_zip.sh <url_base> [direktori_tujuan]"
fi
