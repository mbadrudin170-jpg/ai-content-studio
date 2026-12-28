---
name: arahan-video-shorts
description: >-
  Skill ini mengatur pembuatan, pemeriksaan, dan revisi berkas `arahan-video.md` untuk YouTube Shorts mandiri di folder `video_short/`. Berkas ini disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, dengan storyboard visual per adegan, kutip voice persis dari `naskah.md`, pemicu foto/peta/diagram, teks layar, dan batasan visual agar konsisten dengan naskah final dan riset. Setiap elemen gerak dan animasi harus menggunakan gaya 3D atau 2,5D. Karakter manusia 3D wajib dibangun dengan edge loop di sendi, referensi multi-sudut, dan tidak boleh menggunakan silinder tunggal agar tidak berbentuk kapsul. Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal atau horizontal) agar Claude tahu orientasi yang harus dibuat. Pemicu: saat menyusun, memeriksa, atau merevisi `arahan-video.md` setelah naskah dan TTS final, sebelum langkah arahan animasi/audio (T07 dalam alur produksi Shorts). Cakupan: header status, referensi aset, prinsip visual, karakter manusia 3D, pemetaan adegan, dan checklist pemeriksaan sinkronisasi. Tidak mencakup musik, ambience, SFX, mixing, atau gerak animasi (kewajiban `arahan-animasi-shorts`), serta tidak mencakup produksi video panjang (`video_panjang/`).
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

## Karakter Manusia 3D (hindari bentuk kapsul)

Jika adegan mengandung karakter manusia dalam gaya 3D, wajib memenuhi syarat berikut agar bentuk tidak seperti kapsul atau tabung seragam:

- Jangan bangun tubuh dari satu silinder atau kubus tunggal. Blokir bagian besar terpisah (kotak untuk dada/punggung, kotak untuk pinggul, silinder untuk lengan/kaki, bola untuk kepala), lalu gabungkan dan bentuk ulang agar siluetnya sesuai referensi depan dan samping.
- Gunakan referensi foto dari banyak sudut (depan, samping, belakang). Periksa profil agar bahu, dada, pinggang, dan bokong memiliki kontur bervariasi, bukan tabung rata.
- Terapkan retopologi dengan edge loop di sendi dan sekitar wajah: mata, mulut, bahu, siku, pergelangan tangan, pinggang, lutut, pergelangan kaki. Minimal tiga loop di setiap sendi sebagai titik awal sehingga kulit memiliki geometri untuk melipat saat dianimasi tanpa runtuh.
- Hindari pole (vertex dengan lebih/kurang dari 4 edge) di area yang bereformasi. Pole di siku dalam akan mencubit setiap kali lengan ditekan. Gunakan segitiga hanya di area datar dan kaku, jika perlu.
- Model dalam A-pose (lengan turun 45 derajat), bukan T-pose, agar deformasi bahu lebih rapi setelah rig ditambahkan.
- Uji deformasi: siku dan lutut hingga 90 derajat, angkat lengan di atas kepala, putar pergelangan tangan. Cari volume loss, candy-wrapper twisting, dan shoulder collapse. Jika ditemukan, tambah loop pendukung atau perbaiki bobot rig.

Sumber: dokumentasi edge loop Blender 5.4 Manual dan panduan pemodelan manusia 3D (verifikasi 8 Desember 2026).

## Gaya Visual (wajib detail)

- Deskripsi gaya visual harus detail dan operasional: warna dominan, kecerahan, kontras, tekstur, komposisi frame, jenis transisi, kecepatan gerak kamera (jika ada), dan suasama visual keseluruhan.
- Setiap adegan dapat memiliki gaya visual yang berbeda jika cerita memerlukannya, tetapi harus dijelaskan secara spesifik dan dapat diterapkan dalam produksi.
- Dilarang menggunakan deskripsi umum seperti "modern", "clean", atau "dramatis" tanpa menjelaskan bagaimana hal tersebut terlihat dalam frame.
- Gaya visual harus mendukung emosi narasi dan tidak boleh bersaing dengan narasi suara.
- Bagian ini wajib diisi untuk setiap `arahan-video.md`; kosongkan dengan "Tidak ada gaya khusus" hanya jika benar-benar tidak ada perlakuan visual tertentu.

## Berkas adalah Prompt untuk Claude AI

Berkas `arahan-video.md` wajib disusun sebagai prompt untuk Claude AI, bukan sekadar catatan produksi:

- Instruksi langsung, terstruktur, dan dapat dijalankan oleh Claude tanpa penafsiran tambahan.
- Setiap adegan memiliki fungsi, rentang waktu, kutip voice persis, subjek, aksi, latar, kamera, transisi, dan prompt gambar/video yang jelas.
- Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar Claude tahu orientasi yang harus dibuat.
- Hindari kalimat ambigu atau terlalu umum; gunakan spesifikasi visual yang dapat dieksekusi langsung.
- Jika ada elemen yang bergantung pada aset eksternal (foto, peta, diagram), sebutkan path aset yang sudah dicatat agar Claude dapat mereferensikannya.

## Pemetaan adegan

### Adegan 1 — Hook [Fungsi adegan]
**Kutipan voice:** "Teks persis dari naskah.md."
- **Pemicu [aset]:** "[frase pemicu dari voice]." [Tindakan visual].
- **Visual hook wajib menarik:** visual pertama pada detik 0–3 harus langsung menarik perhatian, relevan dengan isi hook, dan tidak boleh statis, kosong, atau tidak berkaitan dengan hook. Gunakan visual konkret, konflik terlihat, kontras, atau pertanyaan visual yang jelas.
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
- Berkas `arahan-video.md` wajib berupa prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, dengan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar Claude tahu orientasi yang harus dibuat.
- Adegan 1 (Hook) wajib memiliki visual menarik pada detik 0–3 yang langsung relevan dengan isi hook naskah; dilarang visual statis, kosong, atau tidak berkaitan dengan hook.