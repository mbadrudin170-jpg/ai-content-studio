# Referensi Terpadu — AI Content Studio

Folder ini adalah **peta penggunaan** referensi di `../referensi_github/`. Isi asli tetap di tempat semula (tidak diduplikasi) agar tidak boros ruang; folder ini hanya merangkum kapan memakai apa dan bagaimana saling melengkapi.

## Sumber

| Folder sumber | Fokus |
|---|---|
| `../referensi_github/blender-agent-skills/blender-skills-main` | Tooling umum Blender 5.2/5.3 (28 skill, 45 tool headless) |
| `../referensi_github/ricksclips-style-shorts/ricksclips-style-shorts` | Shorts vertikal gaya Ricks Clips: 7 prompt, gate 27 baris, Remotion+three.js + studio (Blender background) |
| `../referensi_github/ngonten-ai-stickman-studio/ngonten-ai-stickman-studio` | Tim agen Claude + modul konsistensi karakter untuk Shorts stickman |
| `../referensi_github/oraurus-yann/oraurus-yann` | Pipeline WebGL (Playwright+ffmpeg) dari skrip JSON, tanpa suara manusia |

## Pilih Route

| Kebutuhan | Pakai |
|---|---|
| Short vertikal Remotion+three.js, karakter 2D di dunia 3D | ricksclips-style-shorts (starter) |
| Look final studio (Blender background) | ricksclips-style-shorts (studio) |
| Tim agen + konsistensi karakter lintas episode | ngonten-ai-stickman-studio |
| Render cepat dari JSON tanpa Remotion/three.js | oraurus-yann |
| Pekerjaan 3D Blender (modeling/render/export) | blender-agent-skills |

## Prinsip Penggabungan

1. Jangan campur render engine dalam satu output (Remotion vs WebGL).
2. Satu sumber kebenaran per topik: konsistensi karakter (ngonten), gate/angka gaya (ricksclips), tool Blender (blender-agent-skills).
3. Audio: naskah TTS untuk proyek utama; oraurus eksplisit tanpa suara manusia.
4. Pertahankan arsip asli sampai verifikasi.
path: /home/mbadrudin170/ai-content-studio/referensi_terpadu/INDEX.md