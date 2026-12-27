#!/usr/bin/env bash
#
# unduh_skill.sh - Zip semua folder di referensi_github ke arsip terpisah.
#
# Setiap subfolder di referensi_github/ akan dizip menjadi arsip sendiri
# dengan nama <nama_folder>-<timestamp>.zip.
#
# Arsip disimpan di folder `skill-zip` dalam root repository, atau
# di direktori tujuan yang diberikan jika diperlukan.
#
# Penggunaan:
#   ./script/unduh_skill.sh [direktori_tujuan]
#
# Script ini berada di folder script/; root repository adalah satu tingkat di atasnya.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
REFERENSI_DIR="${REPO_ROOT}/referensi_github"
DEST_DIR="${1:-${REPO_ROOT}/skill-zip}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"

# Validasi direktori referensi_github tersedia.
if [[ ! -d "${REFERENSI_DIR}" ]]; then
  echo "Error: direktori referensi_github tidak ditemukan: ${REFERENSI_DIR}" >&2
  exit 1
fi

# Buat direktori tujuan jika belum ada.
mkdir -p "${DEST_DIR}"

# Kumpulkan semua subfolder di referensi_github.
mapfile -t FOLDER_NAMES < <(find "${REFERENSI_DIR}" -mindepth 1 -maxdepth 1 -type d -printf '%f\n' | sort)

if [[ ${#FOLDER_NAMES[@]} -eq 0 ]]; then
  echo "Tidak ada folder yang ditemukan di ${REFERENSI_DIR}" >&2
  exit 1
fi

echo "Ditemukan ${#FOLDER_NAMES[@]} folder di referensi_github:"
for name in "${FOLDER_NAMES[@]}"; do
  echo "  - ${name}"
done

# Zip setiap folder menjadi arsip terpisah.
for name in "${FOLDER_NAMES[@]}"; do
  ZIP_FILE="${DEST_DIR}/${name}-${TIMESTAMP}.zip"
  (cd "${REFERENSI_DIR}" && zip -r "${ZIP_FILE}" "${name}" >/dev/null)
  echo "Tersimpan: ${ZIP_FILE}"
done

echo ""
echo "Selesai. ${#FOLDER_NAMES[@]} arsip telah dibuat di ${DEST_DIR}."
