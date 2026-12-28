#!/usr/bin/env bash
# Buat zip untuk setiap folder di referensi_github lalu unduh lewat cloudshell download

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE_DIR="$(cd "$SCRIPT_DIR/.." && pwd)/referensi_github"

if [[ ! -d "$BASE_DIR" ]]; then
    echo "Direktori referensi_github tidak ditemukan: $BASE_DIR" >&2
    exit 1
fi

for dir in "$BASE_DIR"/*/; do
    name="$(basename "$dir")"
    zip_file="$BASE_DIR/${name}.zip"
    echo "Mengompres folder: $name"
    zip -r "$zip_file" "$dir"
done

echo "Selesai."