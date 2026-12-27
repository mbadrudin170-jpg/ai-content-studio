#!/usr/bin/env bash
# Buat zip untuk setiap folder di referensi_github lalu unduh lewat cloudshell download

set -euo pipefail

BASE_DIR="/home/mbadrudin170/ai-content-studio/referensi_github"

for dir in "$BASE_DIR"/*/; do
    name="$(basename "$dir")"
    zip_file="$BASE_DIR/${name}.zip"
    echo "Mengompres folder: $name"
    zip -r "$zip_file" "$dir"
    echo "Unduh arsip: $zip_file"
    cloudshell download "$zip_file"
done

echo "Selesai."

