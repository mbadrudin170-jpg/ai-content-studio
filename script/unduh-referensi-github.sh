#!/usr/bin/env bash
# Buat zip untuk setiap folder di referensi_github lalu unduh lewat cloudshell download

set -euo pipefail

BASE_DIR="/home/mbadrudin170/ai-content-studio/referensi_github"
cd "$BASE_DIR"

for dir in */; do
    name="${dir%/}"
    zip_file="${name}.zip"
    echo "Mengompres folder: $name"
    zip -r "$zip_file" "$name"
    echo "Unduh arsip: $zip_file"
    cloudshell download "$BASE_DIR/$zip_file"
    rm -f "$zip_file"
    echo "Hapus arsip: $zip_file"
done

echo "Selesai."
