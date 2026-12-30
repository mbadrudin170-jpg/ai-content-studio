---
description: Menyalin seluruh direktori skill dari referensi_github ke .agents/skills/referensi-github, dibungkus per nama repo
agent: code
---

# Perintah: Salin Skill Referensi GitHub

## Tujuan dan hasil akhir

Menemukan semua direktori yang berisi file `SKILL.md` di bawah folder `referensi_github/` dan menyalin seluruh isi direktori tersebut (termasuk SKILL.md, scripts, references, dan file pendukung lainnya) ke lokasi tujuan `.agents/skills/referensi-github/<repo-nama>/<folder-induk>/` sebagai skill proyek. `<repo-nama>` adalah nama folder repositori langsung di bawah `referensi_github/`. `<folder-induk>` adalah nama folder yang langsung berisi `SKILL.md` di sumber. Hasil akhir: setiap skill referensi tersalin lengkap ke lokasi skill proyek grouped per repo dan siap untuk diverifikasi serta didaftarkan ke `skill_index`.

## Konteks, topik, dan batas ruang lingkup

- Sumber: semua direktori yang berisi file `SKILL.md` secara rekursif di bawah `referensi_github/`.
- Lokasi tujuan: `.agents/skills/referensi-github/<repo-nama>/<folder-induk>/` (seluruh isi direktori sumber disalin ke sini).
  - `<repo-nama>` = nama folder pertama setelah `referensi_github/` (contoh: `blender-film-making`, `blender-skills-el4teodo`, `blender-skills`).
  - `<folder-induk>` = nama folder induk langsung dari `SKILL.md` (`basename(dirname(path))`).
- Operasi yang diizinkan: READ dari `referensi_github/`, WRITE ke `.agents/skills/referensi-github/`.
- Operasi yang dilarang: mengubah, menghapus, atau mengganti nama file apapun di `referensi_github/` (hanya boleh dibaca); commit, push, merge, atau memicu GitHub Actions; generate media; butuh input dari pengguna.

## Prasyarat dan sumber wajib dibaca

- `AGENTS.md` dan `README.md` di root repository aktif.
- `.agents/rules/panduan-pembuatan-command/SKILL.md` — struktur dan lokasi command.
- `referensi_github/daftar_link_referensi.md` — daftar repositori referensi.
- `.agents/skills/referensi-github/` — lokasi tujuan skill proyek yang sudah ada.

## Langkah kerja berurutan

1. Baca `referensi_github/daftar_link_referensi.md` untuk memahami repositori referensi yang tersedia.
2. Cari semua file `SKILL.md` secara rekursif di bawah `referensi_github/` (gunakan pencarian file, bukan asumsi nama).
3. Untuk setiap file `SKILL.md` yang ditemukan:
   a. Baca file `SKILL.md` secara penuh dari awal hingga akhir.
   b. Tentukan `<repo-nama>`: segmen path pertama setelah `referensi_github/`.
   c. Tentukan `<folder-induk>`: nama folder induk langsung dari `SKILL.md` (`basename(dirpath(path))`).
   d. Tentukan direktori sumber: folder induk dari `SKILL.md` (berisi semua file skill).
   e. Tentukan path tujuan: `.agents/skills/referensi-github/<repo-nama>/<folder-induk>/`.
   f. Periksa apakah path tujuan sudah ada. Jika sudah ada (terjadi pada duplikat `.claude` vs `.cursor` di `blender-skills/`), lewati direktori ini dan catat alasan "sudah ada" di laporan.
   g. Salin seluruh isi direktori sumber (SKILL.md + scripts + references + file lain) ke path tujuan.
   h. Verifikasi `SKILL.md` di tujuan bisa dibuka dan semua file terkopi.
4. Setelah semua direktori diproses, periksa apakah setiap skill yang baru disalin sudah terdaftar di `.agents/rules/skill_index/khusus-repo.md`.
5. Laporkan hasil lengkap sesuai format di bawah ini.

## Batas tindakan, izin, dan tindakan yang memerlukan persetujuan

- Hanya READ dari `referensi_github/`; tidak ada operasi tulis, hapus, atau ganti nama di sana.
- Hanya WRITE ke `.agents/skills/referensi-github/`.
- Tidak commit, push, merge, atau memicu workflow GitHub Actions.
- Tidak generate, edit, unggah, atau memublikasikan media.
- Tidak butuh input dari pengguna saat command berjalan.
- Pendaftaran skill baru ke `skill_index` adalah langkah follow-up yang perlu keputusan pengguna (scope dan category); command hanya mencatatnya sebagai rekomendasi, tidak melakukan otomatis.

## Penanganan kegagalan, fallback, dan kondisi berhenti

- Jika `referensi_github/` tidak ada atau tidak dapat dibaca, hentikan command dan laporkan path yang gagal.
- Jika path tujuan sudah ada (duplikat antara `.claude` dan `.cursor`), lewati dan catat alasan "sudah ada" (tidak menimpa).
- Jika gagal menulis ke path tujuan, catat error dan lanjutkan ke direktori berikutnya.
- Kondisi berhenti: semua direktori skill di bawah `referensi_github/` telah diproses.

## Verifikasi yang membuktikan hasil

- Setiap direktori skill yang disalin ada di `.agents/skills/referensi-github/<repo-nama>/<folder-induk>/` dan berisi `SKILL.md` serta file pendukungnya.
- Tidak ada file di `referensi_github/` yang berubah (hanya dibaca).
- Duplikat skill (contoh: `.claude` dan `.cursor` di `blender-skills/`) hanya tersalin satu kali, yang kedua dilewati.

## Format laporan akhir

Tampilkan:

1. Nama dan cara pemanggilan command: `/salin-skill-referensi-github`
2. Path sumber: `.kilo2/commands/salin-skill-referensi-github.md`
3. Jumlah direktori skill yang ditemukan di `referensi_github/`.
4. Daftar skill yang berhasil disalin: nama repo, folder induk, path sumber, path tujuan, jumlah file yang disalin.
5. Daftar skill yang dilewati dengan alasan (sudah ada tujuan, atau gagal tulis).
6. Status pendaftaran di `skill_index`: rekomendasi skill yang perlu didaftarkan di `.agents/rules/skill_index/khusus-repo.md`.
7. Konfirmasi bahwa tidak ada file di `referensi_github/` yang diubah.
8. Masalah tersisa (jika ada).
