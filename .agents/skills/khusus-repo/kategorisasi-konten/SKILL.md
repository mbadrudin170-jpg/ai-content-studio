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

Konten termasuk **edukasi** jika semua kondisi berikut terpenuhi:

- Menjelaskan fakta ilmiah atau pengetahuan umum, bukan cerita fiksi dan bukan kisah nyata berupa narasi pengalaman seseorang.
- Memiliki `riset-sumber.md` dengan daftar sumber dan status verifikasi tiap klaim.
- Gaya visual ilustrasi tidak dramatis, tanpa karakter manusia dengan wajah spesifik (gunakan siluet atau ilustrasi abstrak).
- Pembahasan runtut, cukup konteks, dan tidak mengulang demi durasi.

Contoh terverifikasi sebagai edukasi: `madu-tahan-lama` dan `angklung`.

Konten termasuk **fiksi** jika merupakan cerita yang diarang, tidak didasarkan pada fakta terverifikasi.

Konten termasuk **kisah nyata** jika merupakan narasi pengalaman atau kejadian nyata seseorang, bukan penjelasan ilmiah umum.

## Prosedur

1. Baca isi konten (naskah, kerangka, riset) untuk memahami topik utama.
2. Tentukan kategori yang sesuai dengan folder kategori yang ada di `video_short/` (mis. `sejarah`, `edukasi`, `fiksi`, `kisah-nyata`). `angklung` adalah nama topik, bukan kategori.
3. Sebelum memindahkan, jalankan `rg` untuk mengecek semua referensi ke path lama.
4. Pindahkan folder ke `video_short/<kategori>/<nama-topik>/`.
5. Perbarui semua referensi path yang ditemukan agar tetap sinkron.
6. Verifikasi tidak ada referensi tersisa ke path lama.

## Daftar Situs Terpercaya Master di Root

Setiap kali memindah atau membuat konten baru, periksa file `daftar-situs-terpercaya.md` di root (`video_short/daftar-situs-terpercaya.md`) terlebih dahulu sebelum menambahkan sumber baru ke `riset-sumber.md` milik topik tersebut. File ini adalah daftar master tunggal untuk semua konten; jangan membuat file `daftar-situs-terpercaya.md` terpisah di setiap folder konten. Setiap situs baru yang ditambahkan ke `riset-sumber.md` pada topik mana pun, juga ditambahkan ke file root ini (tanpa duplikasi).
