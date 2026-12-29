---
description: Audit riset, naskah, kerangka, dan metadata; tidak memeriksa TTS, storyboard, animasi, aset, atau media.
---

# Perintah: Audit Konten

## Tujuan dan batas

Audit hanya dokumen riset-sumber.md, naskah.md, kerangka.md, dan metadata-publikasi.md. Fokus pada akurasi fakta, kualitas narasi, struktur cerita, serta ketepatan metadata.

Tidak ada audit input teknis TTS, audio hasil generate, storyboard/arahan video, arahan animasi, ketersediaan aset, lisensi/crop media, sinkronisasi render, atau kesiapan media. Hal-hal tersebut bukan gerbang sebelum produksi dan bukan hambatan task.

Command ini bukan perintah produksi. Jangan membuat audio, gambar, animasi, atau video. Jangan mengubah naskah, riset, atau metadata yang membutuhkan keputusan pengguna.

## Target

1. Gunakan path folder topik yang disebut pengguna atau dapat dipastikan dari konteks.
2. Target harus satu folder di `video_short/` atau `video_panjang/`.
3. Jika nama topik ambigu, minta satu klarifikasi; jangan menebak.

## Prasyarat dan skill

Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, seluruh aturan lokal, indeks skill, dan `task.md` target.

Muat skill:

- `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md`
- `.agents/skills/khusus-repo/naskah/SKILL.md`
- `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`
- `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`
- `.agents/skills/video-production/manajemen-task-konten/SKILL.md`

Jika task.md tidak tersedia, laporkan dan minta pengguna menjalankan `/siapkan-task-konten`.

## Cakupan

| Dokumen                                 | Fokus                                                                         |
| --------------------------------------- | ----------------------------------------------------------------------------- |
| `riset-sumber.md`                       | Klaim, bukti yang benar-benar dibaca, konteks, batasan, dan sumber.           |
| `naskah.md`                             | Akurasi, hook, alur, retensi, bahasa lisan, ejaan, tanda baca, dan format.    |
| `kerangka.md`                           | Kesesuaian struktur dan urutan dengan naskah terbaru.                         |
| `metadata-publikasi.md` / `metadata.md` | Judul, deskripsi, hashtag/tag, kategori, playlist, dan caption bila tersedia. |

## Urutan audit

1. **Riset:** baca seluruh riset-sumber.md, buka sumber, cocokkan klaim inti, catat bukti dan batas kepastian.
2. **Naskah:** baca seluruh naskah.md, terapkan skill naskah, periksa fakta, hook, alur, payoff, retensi, bahasa percakapan, ejaan, tanda baca, dan format.
3. **Kerangka:** cocokkan tujuan, hook, urutan, poin utama, transisi, klimaks, dan penutup dengan naskah.
4. **Metadata:** cocokkan metadata dengan naskah/riset; periksa akurasi, daya tarik, relevansi, dan format platform.

Untuk revisi substantif, tampilkan kutipan asli dan usulan pengganti lengkap beserta alasan; jangan mengubah file tanpa izin.

## Sinkronisasi task.md

Sinkronkan hanya task dokumen yang diperiksa:

- T02 untuk riset.
- T03 untuk kerangka.
- T04 untuk naskah.
- T16 untuk metadata.

Jangan mengubah status T05–T08 dari command ini. Jangan membuat T09 atau gerbang pra-generate. Jangan mencatat audio yang belum dibuat, aset yang belum tersedia, atau audit media sebagai hambatan.

## Batas perubahan dan laporan

- Perbaikan typo/format tanpa perubahan makna boleh dilakukan bila cakupan izin jelas.
- Jangan mengubah fakta, sudut, naskah, atau keputusan editorial tanpa izin.
- Jangan menginventarisasi atau menilai audio, gambar, animasi, storyboard, aset lokal, proyek editing, atau hasil render.
- Laporkan ringkasan, temuan riset/naskah, hasil kerangka/metadata, status T02/T03/T04/T16, dan satu pekerjaan berikutnya.
