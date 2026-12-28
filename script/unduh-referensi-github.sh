#!/usr/bin/env bash
# Buat zip untuk setiap folder di referensi_github lalu unduh lewat cloudshell download

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
BASE_DIR="$REPO_ROOT/referensi_github"
TARGET_DIR="${DOWNLOAD_TARGET:-$REPO_ROOT/download}"

if [[ ! -d "$BASE_DIR" ]]; then
    echo "Direktori referensi_github tidak ditemukan: $BASE_DIR" >&2
    exit 1
fi

mkdir -p "$TARGET_DIR"

for dir in "$BASE_DIR"/*/; do
    name="$(basename "$dir")"
    zip_file="$TARGET_DIR/${name}.zip"
    echo "Mengompres folder: $name -> $zip_file"
    (cd "$BASE_DIR" && zip -r "$zip_file" "$name")
done

echo "Selesai."