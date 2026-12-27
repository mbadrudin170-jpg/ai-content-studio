---
name: kategorisasi-konten
description: Gunakan saat perlu mengidentifikasi kategori konten video_short lalu memindahkannya ke folder kategori yang sesuai, termasuk pemeriksaan referensi dan pembaruan path.
metadata:
  scope: khusus-repo
  category: video-production
---

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `naskah.md` — sumber kebenaran narasi dengan `Peta Struktur Cerita` untuk penanda non-ucapan dan `Naskah TTS` untuk teks ucapan murni; bagian `Naskah TTS` tidak berisi heading/metadata/timestamp/label pembicara/arahan/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL` (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan).

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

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
