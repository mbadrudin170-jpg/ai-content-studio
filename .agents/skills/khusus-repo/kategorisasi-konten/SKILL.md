---
name: kategorisasi-konten
description: Gunakan saat perlu mengidentifikasi kategori konten video_short lalu memindahkannya ke folder kategori yang sesuai, termasuk pemeriksaan referensi dan pembaruan path.
metadata:
  scope: khusus-repo
  category: video-production
---

# Kategorisasi Konten

## Tujuan

Menentukan kategori yang paling sesuai untuk suatu konten `video_short` berdasarkan isinya, lalu memindahkannya ke folder kategori yang tepat tanpa merusak referensi.

## Kriteria Penentuan Kategori

- **Edukasi**: semua kondisi berikut terpenuhi:
  - Menjelaskan fakta ilmiah/pengetahuan umum, bukan cerita fiksi maupun kisah nyata berupa narasi pengalaman seseorang.
  - Memiliki `riset-sumber.md` dengan daftar sumber dan status verifikasi tiap klaim.
  - Gaya visual ilustrasi tidak dramatis, tanpa karakter manusia berwajah spesifik (siluet/abstrak).
  - Pembahasan runtut, cukup konteks, tidak mengulang demi durasi.
  - Contoh terverifikasi: `madu-tahan-lama`, `angklung`.
- **Fiksi**: cerita yang diarang, tidak didasarkan pada fakta terverifikasi.
- **Kisah nyata**: narasi pengalaman/kejadian nyata seseorang, bukan penjelasan ilmiah umum.

## Prosedur

1. Baca isi konten (naskah, kerangka, riset) untuk memahami topik utama.
2. Periksa `daftar-playlist.md` di root repository terlebih dahulu. Jika ada kategori yang relevan, gunakan kategori tersebut. Jika tidak ada yang relevan, buat playlist/kategori baru sesuai nama yang tepat, lalu tambahkan entri baru ke `daftar-playlist.md` sebelum memutuskan kategori.
3. Tentukan kategori sesuai folder yang ada di `video_short/` (mis. `sejarah`, `edukasi`, `fiksi`, `kisah-nyata`). `angklung` adalah nama topik, bukan kategori.
4. Sebelum memindah, jalankan `rg` untuk cek semua referensi ke path lama.
5. Pindahkan folder ke `video_short/<kategori>/<nama-topik>/`.
6. Perbarui semua referensi path agar tetap sinkron.
7. Verifikasi tidak ada referensi tersisa ke path lama.

## Daftar Situs Terpercaya Master di Root

Sebelum menambah sumber baru ke `riset-sumber.md` topik mana pun, periksa `video_short/daftar-situs-terpercaya.md` di root. File ini daftar master tunggal untuk semua konten; jangan buat file terpisah per folder. Setiap situs baru yang ditambahkan ke `riset-sumber.md` topik mana pun juga ditambahkan ke file root ini (tanpa duplikasi).
