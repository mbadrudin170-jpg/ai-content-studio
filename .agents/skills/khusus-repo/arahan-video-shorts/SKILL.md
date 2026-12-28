---
name: arahan-video-shorts
description: >-
  Skill ini mengatur pembuatan, pemeriksaan, dan revisi berkas `arahan-video.md` untuk YouTube Shorts mandiri di folder `video_short/`. Berkas ini menyusun storyboard visual per adegan dengan kutip voice persis dari `naskah.md`, pemicu foto/peta/diagram, teks layar, dan batasan visual agar konsisten dengan naskah final dan riset. Setiap elemen gerak dan animasi harus menggunakan gaya 3D atau 2,5D. Pemicu: saat menyusun, memeriksa, atau merevisi `arahan-video.md` setelah naskah dan TTS final, sebelum langkah arahan animasi/audio (T07 dalam alur produksi Shorts). Cakupan: header status, referensi aset, prinsip visual, pemetaan adegan, dan checklist pemeriksaan sinkronisasi. Tidak mencakup musik, ambience, SFX, mixing, atau gerak animasi (kewajiban `arahan-animasi-shorts`), serta tidak mencakup produksi video panjang (`video_panjang/`).
metadata:
  scope: khusus-repo
  category: video-production
---

# Arahan Video Video Pendek (Shorts)

## Tujuan

Mengubah naskah voice final (`naskah.md`) menjadi rencana visual yang dapat diproduksi untuk YouTube Shorts, konsisten sepanjang durasi, tanpa menambahkan klaim atau detail yang tidak didukung naskah dan riset.

## Format yang dipakai

Berkas target: `video_short/<topik>/generate-video/arahan-video.md`

## Pola standar wajib

Setiap `arahan-video.md` untuk `video_short/` wajib mengikuti struktur berikut:

```
# Arahan Video — [Judul]

## Header
- Status kerja: [mis. LULUS — audit tekstual T07 pada tanggal]; [jumlah] kutipan cocok persis dengan [jumlah] segmen naskah dan kedua dokumen TTS.
- Sumber ucapan: naskah.md; kutipan telah dicocokkan dengan kedua dokumen TTS pada tingkat teks.
- Format: YouTube Shorts vertikal 9:16.
- Durasi akhir mengikuti audio; rentang waktu hanya perkiraan.
- Gunakan foto dokumentasi di folder asset/; jangan menyalin atau membuat ulang foto dengan AI.

## Referensi aset
- **Foto A — [deskripsi]:** asset/[path file]
- **Foto B — [deskripsi]:** asset/[path file]

## Prinsip visual
- Gunakan foto asli, peta lokasi sederhana, skema penampang 2D, dan teks layar.
- Setiap elemen gerak dan animasi harus menggunakan gaya 3D atau 2,5D; animasi 2D datar dilarang.
- Jangan menghubungkan elemen yang tidak disebut naskah, membuat ilustrasi lengkap, atau menggambarkan dugaan sebagai fakta.
- Foto tidak menunjukkan detail tertentu; jangan memberi kesan sebaliknya.
- Diagram harus berlabel SKEMA PENJELASAN.

## Gaya Visual (wajib detail)

- Deskripsi gaya visual harus detail dan operasional: warna dominan, kecerahan, kontras, tekstur, komposisi frame, jenis transisi, kecepatan gerak kamera (jika ada), dan suasama visual keseluruhan.
- Setiap adegan dapat memiliki gaya visual yang berbeda jika cerita memerlukannya, tetapi harus dijelaskan secara spesifik dan dapat diterapkan dalam produksi.
- Dilarang menggunakan deskripsi umum seperti "modern", "clean", atau "dramatis" tanpa menjelaskan bagaimana hal tersebut terlihat dalam frame.
- Gaya visual harus mendukung emosi narasi dan tidak boleh bersaing dengan narasi suara.
- Bagian ini wajib diisi untuk setiap `arahan-video.md`; kosongkan dengan "Tidak ada gaya khusus" hanya jika benar-benar tidak ada perlakuan visual tertentu.

## Pemetaan adegan

### Adegan 1 — [Fungsi adegan]
**Kutipan voice:** "Teks persis dari naskah.md."
- **Pemicu [aset]:** "[frase pemicu dari voice]." [Tindakan visual].
- Teks layar: "[teks]".
- [Batasan visual]

### Adegan 2 — [Fungsi adegan]
**Kutipan voice:** "Teks persis dari naskah.md."
- ... (ulangi pola di atas)

## Pemeriksaan
- [x] Semua kutipan cocok persis dengan kedua TTS.
- [x] Semua pemicu visual sesuai urutan ucapan.
- [ ] Isi visual aset belum diperiksa; path aset tersedia dan batas penggunaan tetap harus diverifikasi saat pemeriksaan media.
- [ ] Timing akhir menunggu audio final.
```

## Langkah

1. Baca `naskah.md` dan pastikan sudah ditandai `NASKAH_FINAL`.
2. Pastikan TTS (Google AI Studio dan ElevenLabs) sudah final dan sinkron dengan `naskah.md`.
3. Susun header: status kerja, sumber ucapan, format 9:16, durasi mengikuti audio, aturan aset.
4. Catat referensi aset (Foto A, Foto B, dst.) dengan path file aset yang sudah dicatat; jangan menempelkan gambar ke berkas ini.
5. Tentukan prinsip visual dan gaya visual (wajib detail): foto asli, peta sederhana, skema penampang 2D, teks layar, larangan dugaan sebagai fakta, label SKEMA PENJELASAN pada diagram, serta deskripsi gaya visual detail per adegan (warna, kecerahan, kontras, tekstur, komposisi, transisi, gerak kamera, suasama).
6. Susun pemetaan adegan per adegan:
   - Kutip voice disalin persis dari `naskah.md` (tidak ada parafrase).
   - Pemicu aset ditandai dengan frase pemicu dari voice.
   - Teks layar singkat dan relevan.
   - Batasan visual (jangan tampilkan rekonstruksi, ilustrasi spekulatif, dst.).
7. Ulangi untuk setiap adegan sesuai fungsi dan urutan ucapan.
8. Buat checklist pemeriksaan: kutipan cocok TTS, pemicu sesuai urutan, aset belum diperiksa media, timing menunggu audio final.

## Pemicu penggunaan

- Menyusun, memeriksa, atau merevisi `arahan-video.md` untuk topik `video_short/`.
- Setelah naskah dan TTS final, sebelum `arahan-animasi-shorts` (T08).
- Dalam alur produksi Shorts T07 (arahan video dan audit skill).

## Yang tidak dilakukan

- Jangan menambahkan, mengubah, memparafrasekan, atau meringkas narasi voice.
- Jangan menambahkan klaim atau detail visual yang tidak didukung naskah/riset.
- Jangan menampilkan rekonstruksi, ilustrasi, atau dugaan sebagai rekaman dokumenter asli.
- Jangan menempelkan file gambar ke `arahan-video.md`; gunakan path aset saja.
- Jangan mengatur musik, ambience, SFX, atau mixing (kewajiban `arahan-animasi-shorts`).
- Jangan menggeser pemicu SFX terikat narasi dari arahan video.
- Jangan menggunakan skill ini untuk `video_panjang/`; gunakan skill `arahan-video` untuk video panjang.

## Aturan wajib

- Setiap kutip voice harus cocok persis dengan `naskah.md` dan kedua dokumen TTS.
- Setiap adegan harus memiliki pemicu aset yang terkait dengan frase voice yang tepat.
- Semua diagram harus berlabel SKEMA PENJELASAN.
- Bagian Gaya Visual wajib diisi secara detail dan operasional; tidak boleh kosong atau hanya menggunakan kata sifat umum tanpa penjelasan visual.
- Format layar adalah vertikal 9:16 untuk YouTube Shorts.
- Semua hasil media (gambar, audio, animasi, render) disimpan di luar repository.
- Pemeriksaan media aktual dilakukan pengguna/operator atau alat yang mampu; Kilo hanya menilai dokumen teks.