#!/usr/bin/env bash
#
# unduh_skill.sh - Kemas semua skill ke dua arsip terpisah: satu untuk Claude dan satu untuk ChatGPT.
#
# Skill tersimpan sebagai direktori di .agents/skills/<id>/SKILL.md.
#
# Arsip yang dihasilkan:
#   1. claude-skills-<timestamp>.zip  -> struktur direktori utuh (.agents/skills/<id>/SKILL.md)
#   2. chatgpt-skills-<timestamp>.zip  -> paket Agent Plugins: plugin.json di root
#      plus skills/<id>/SKILL.md untuk setiap skill.
#
# Semua arsip disimpan di folder `skill-zip` dalam root repository, atau
# di direktori tujuan yang diberikan jika diperlukan.
#
# Penggunaan:
#   ./script/unduh_skill.sh [direktori_tujuan]
#
# Script ini berada di folder script/; root repository adalah satu tingkat di atasnya.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
SKILLS_DIR="${REPO_ROOT}/.agents/skills"
DEST_DIR="${1:-${REPO_ROOT}/skill-zip}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"

# Validasi direktori skills tersedia.
if [[ ! -d "${SKILLS_DIR}" ]]; then
  echo "Error: direktori skills tidak ditemukan: ${SKILLS_DIR}" >&2
  exit 1
fi

# Buat direktori tujuan jika belum ada.
mkdir -p "${DEST_DIR}"

# Kumpulkan semua ID skill (nama direktori yang berisi SKILL.md).
mapfile -t SKILL_IDS < <(find "${SKILLS_DIR}" -mindepth 1 -maxdepth 1 -type d -printf '%f\n' | sort)

if [[ ${#SKILL_IDS[@]} -eq 0 ]]; then
  echo "Tidak ada skill yang ditemukan di ${SKILLS_DIR}" >&2
  exit 1
fi

echo "Ditemukan ${#SKILL_IDS[@]} skill:"
for id in "${SKILL_IDS[@]}"; do
  echo "  - ${id}"
done

# Direktori staging sementara di dalam tujuan, agar tidak memakai /tmp.
STAGING="$(mktemp -d "${DEST_DIR}/.staging.XXXXXX")"
trap 'rm -rf "${STAGING}"' EXIT

# ---------------------------------------------------------------------------
# 1. Arsip untuk Claude: struktur direktori utuh (.agents/skills/<id>/SKILL.md)
# ---------------------------------------------------------------------------
CLAUDE_STAGING="${STAGING}/claude"
mkdir -p "${CLAUDE_STAGING}/.agents/skills"
cp -a "${SKILLS_DIR}/." "${CLAUDE_STAGING}/.agents/skills/"

CLAUDE_ZIP="${DEST_DIR}/claude-skills-${TIMESTAMP}.zip"
(cd "${CLAUDE_STAGING}" && zip -r "${CLAUDE_ZIP}" .agents/skills >/dev/null)

echo ""
echo "Arsip Claude tersimpan di:"
echo "  ${CLAUDE_ZIP}"

# ---------------------------------------------------------------------------
# 2. Arsip ChatGPT: paket Agent Plugins (plugin.json + skills/<id>/SKILL.md)
# ---------------------------------------------------------------------------
CHATGPT_STAGING="${STAGING}/chatgpt"
mkdir -p "${CHATGPT_STAGING}"
CHATGPT_SKILLS_DIR="${CHATGPT_STAGING}/skills"
mkdir -p "${CHATGPT_SKILLS_DIR}"

PLUGIN_FILE="${REPO_ROOT}/plugin.json"
if [[ ! -f "${PLUGIN_FILE}" ]]; then
  echo "Error: plugin.json tidak ditemukan: ${PLUGIN_FILE}" >&2
  exit 1
fi
cp "${PLUGIN_FILE}" "${CHATGPT_STAGING}/plugin.json"

for id in "${SKILL_IDS[@]}"; do
  if [[ ! -f "${SKILLS_DIR}/${id}/SKILL.md" ]]; then
    echo "Error: SKILL.md tidak ditemukan untuk skill '${id}': ${SKILLS_DIR}/${id}/SKILL.md" >&2
    exit 1
  fi
  mkdir -p "${CHATGPT_SKILLS_DIR}/${id}"
  cp "${SKILLS_DIR}/${id}/SKILL.md" "${CHATGPT_SKILLS_DIR}/${id}/SKILL.md"
done

CHATGPT_ZIP="${DEST_DIR}/chatgpt-skills-${TIMESTAMP}.zip"
(cd "${CHATGPT_STAGING}" && zip -r "${CHATGPT_ZIP}" . >/dev/null)

echo ""
echo "Arsip ChatGPT tersimpan di:"
echo "  ${CHATGPT_ZIP}"

echo ""
echo "Selesai. Dua arsip skill telah dibuat di ${DEST_DIR}:"
echo "  1. ${CLAUDE_ZIP}"
echo "  2. ${CHATGPT_ZIP}"
