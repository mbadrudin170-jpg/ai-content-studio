---
description: Menyalin semua file SKILL.md dari referensi_github ke .agents/skills/referensi-github sebagai skill proyek
agent: code
---

# Perintah: Salin Skill Referensi GitHub

## Tujuan dan hasil akhir

Menemukan semua file `SKILL.md` di bawah folder `referensi_github/` dan menyalinnya ke lokasi tujuan `.agents/skills/referensi-github/` sebagai skill proyek, dengan nama folder berdasarkan field `name` dalam frontmatter YAML masing-masing SKILL.md. Hasil akhir: setiap skill referensi tersalin ke lokasi skill proyek dan siap untuk diverifikasi serta didaftarkan ke `skill_index`.

## Konteks, topik, dan batas ruang lingkup

- Sumber: semua file `SKILL.md` secara rekursif di bawah `referensi_github/`.
- Lokasi tujuan: `.agents/skills/referensi-github/<name>/SKILL.md`, di mana `<name>` diambil dari frontmatter `name` SKILL.md sumber.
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
   a. Baca file secara penuh dari awal hingga akhir.
   b. Ekstrak field `name` dan `description` dari frontmatter YAML di bagian atas file.
   c. Jika frontmatter tidak memiliki field `name`, lewati file ini dan catat alasan di laporan.
   d. Tentukan path tujuan: `.agents/skills/referensi-github/<name>/SKILL.md`.
   e. Periksa apakah path tujuan sudah ada (baca file atau gunakan pencarian). Jika sudah ada, lewati dan catat alasan "sudah ada" di laporan.
   f. Salin isi seluruh file SKILL.md sumber ke path tujuan.
   g. Verifikasi file tujuan bisa dibuka dan frontmatter-nya memiliki field `name`.
4. Setelah semua file diproses, periksa apakah setiap skill yang baru disalin sudah terdaftar di `.agents/rules/skill_index/khusus-repo.md`.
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
- Jika suatu `SKILL.md` tidak memiliki frontmatter YAML valid atau tidak ada field `name`, lewati file tersebut dan catat alasan.
- Jika path tujuan sudah ada, lewati dan catat alasan "sudah ada" (tidak menimpa).
- Jika gagal menulis ke path tujuan, catat error dan lanjutkan ke file berikutnya.
- Kondisi berhenti: semua file `SKILL.md` di bawah `referensi_github/` telah diproses.

## Verifikasi yang membuktikan hasil

- Setiap file yang disalin ada di `.agents/skills/referensi-github/<name>/SKILL.md` dan bisa dibuka.
- Frontmatter setiap file salinan memiliki field `name` yang sama dengan sumber.
- Tidak ada file di `referensi_github/` yang berubah (hanya dibaca).

## Format laporan akhir

Tampilkan:

1. Nama dan cara pemanggilan command: `/salin-skill-referensi-github`
2. Path sumber: `.kilo2/commands/salin-skill-referensi-github.md`
3. Jumlah file `SKILL.md` yang ditemukan di `referensi_github/`.
4. Daftar skill yang berhasil disalin: nama, path sumber, path tujuan.
5. Daftar skill yang dilewati dengan alasan (tidak ada frontmatter/name, sudah ada tujuan, atau gagal tulis).
6. Status pendaftaran di `skill_index`: rekomendasi skill yang perlu didaftarkan di `.agents/rules/skill_index/khusus-repo.md`.
7. Konfirmasi bahwa tidak ada file di `referensi_github/` yang diubah.
8. Masalah tersisa (jika ada).