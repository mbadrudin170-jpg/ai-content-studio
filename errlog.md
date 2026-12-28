- 2026-12-28
  - BELUM TERSELESAIKAN: (kosong — semua entri dipindahkan ke RIWAYAT TERSELESAIKAN)

- RIWAYAT TERSELESAIKAN:
  - 2026-12-28
    - Salahnya: saat mencari info di web AI hanya mencari sedikit dan untuk membaca bahkan tidak sama sekali
    - Harusnya: cari semua artikel lalu baca sebanyak banyaknya
    - Root cause: path skill `penelusuran-sumber-web` di `.agents/rules/skill_index/global.md` baris 12 tertulis `.agents/skills/global/penelusuran-sumber-web/SKILL.md`, padahal direktori `.agents/skills/global/` tidak ada. Semua skill global lainnya menggunakan pola `.agents/skills/<nama>/` → symlink ke `docs/.agents/skills/global/<nama>/`. Karena path tidak terselesaikan, skill tidak dapat dimuat dan prosedur web search yang benar tidak dijalankan.
    - File diperbaiki:
      1. `.agents/rules/skill_index/global.md` — path di baris 12 diubah dari `.agents/skills/global/penelusuran-sumber-web/SKILL.md` menjadi `.agents/skills/penelusuran-sumber-web/SKILL.md`
      2. `.agents/skills/penelusuran-sumber-web` — symlink baru ke `docs/.agents/skills/global/penelusuran-sumber-web/`
    - Jenis verifikasi: verifikasi statis (resolve path symlink + baca isi SKILL.md); skill `penelusuran-sumber-web` sudah tersedia dan isinya mencakup requirement errlog (cari semua artikel dengan websearch, buka semua URL dengan webfetch, hindari menganggap hasil pencarian sebagai bukti isi artikel).
    - Bukti/status: path skill terresolve, isi SKILL.md mencakup langkah mencari semua artikel dan membaca semuanya, entri E01 ditandai selesai.
