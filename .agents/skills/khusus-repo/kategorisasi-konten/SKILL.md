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

## Prosedur

1. Baca isi konten (naskah, kerangka, riset) untuk memahami topik utama.
2. Tentukan kategori yang sesuai dengan folder kategori yang ada di `video_short/` (mis. `sejarah`, `edukasi`, `fiksi`, `kisah-nyata`, `angklung`, dll.).
3. Sebelum memindahkan, jalankan `rg` untuk mengecek semua referensi ke path lama.
4. Pindahkan folder ke `video_short/<kategori>/<nama-topik>/`.
5. Perbarui semua referensi path yang ditemukan agar tetap sinkron.
6. Verifikasi tidak ada referensi tersisa ke path lama.
