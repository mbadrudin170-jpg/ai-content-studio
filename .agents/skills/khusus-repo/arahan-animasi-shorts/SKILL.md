---
name: arahan-animasi-shorts
description: >-
  Skill ini mengatur pembuatan dan pengauditan berkas `arahan-animasi.md` untuk YouTube Shorts mandiri di folder `video_short/`. Dokumen ini disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, melengkapi `arahan-video.md` dengan perilaku gerak objek, musik latar, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, dan mixing per adegan, tanpa menggeser pemicu SFX terikat narasi yang sudah dicatat di `arahan-video.md`. Setiap gerak dan animasi harus menggunakan gaya 3D atau 2,5D; animasi 2D datar dilarang. Karakter manusia 2,5D wajib memiliki depth sheet per bagian (wajang, rambut, torso) dengan median, relief, dan peran bagian (`surface`, `unit`, `rear`) agar tidak tampak seperti kapsul datar. Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal atau horizontal) agar Claude tahu orientasi yang harus dibuat. Pemicu: saat menyusun, memeriksa, atau merevisi `arahan-animasi.md` setelah `arahan-video.md` lulus audit, dalam alur produksi Shorts (T08). Cakupan: musik, ambience, SFX umum, sinkronisasi audio, mixing, dan referensi aset gerak untuk video pendek vertikal 9:16. Tidak mencakup storyboard, prompt visual, komposisi kamera, atau detail visual yang sudah ada di `arahan-video.md`, serta tidak mencakup produksi video panjang (`video_panjang/`).
metadata:
  scope: khusus-repo
  category: video-production
---

# Arahan Animasi Video Pendek (Shorts)

## Tujuan

Mengubah `arahan-video.md` yang sudah final menjadi rencana gerak dan audio pendukung yang dapat diproduksi untuk YouTube Shorts, konsisten dengan naskah voice final, tanpa mengubah pemicu sinkronisasi yang sudah ditetapkan di `arahan-video.md`.

## Format yang dipakai

Berkas target: `video_short/<topik>/generate-video/arahan-animasi.md`

## Pola

Dokumen ini adalah pelengkap `arahan-video.md`, bukan penggantinya. Tidak boleh mengulang kutip voice, storyboard, prompt gambar/keyframe, komposisi kamera, atau detail visual yang sudah ada di `arahan-video.md`.

## Langkah

1. Baca `naskah.md` (sumber kebenaran semua ucapan) dan pastikan sudah ditandai `NASKAH_FINAL`.
2. Baca `arahan-video.md` dan pastikan audit keselarasan sudah `LULUS`. Catat pemicu SFX terikat narasi yang sudah ada di sana.
3. Susun `arahan-animasi.md` dengan elemen berikut per adegan:
   - Musik latar: genre, suasana, tempo, intensitas, bagian mulai/berhenti, transisi antarbagian.
   - Ambience: suara lingkungan, lokasi, intensitas, kontinuitas, kapan berubah.
   - SFX umum: suara aksi/peristiwa tanpa pemicu kata narator presisi (mis. langkah kaki, objek bergerak).
   - Gerak dan animasi: harus menggunakan gaya 3D atau 2,5D; animasi 2D datar dilarang. Terapkan pada referensi aset gerak (Foto A/Foto B) dengan pan/zoom, crop, durasi gerak, dan transisi sesuai urutan di `arahan-video.md`.
   - Sinkronisasi: posisi mulai, durasi, titik puncak, berhenti, fade, hubungan dengan aksi visual. Untuk SFX terikat narasi, ikuti pemicu persis di `arahan-video.md`; rincian durasi/fade boleh ditambahkan di sini tanpa menggeser pemicu.
   - Mixing: prioritas dan keseimbangan narasi, musik, ambience, SFX; narasi harus tetap jelas.
4. Gunakan timestamp atau rentang relatif adegan yang jelas. Jangan mengarang timestamp final sebelum durasi media diketahui.
5. Jalankan pemeriksaan sinkronisasi: semua kutip cocok persis dengan `naskah.md`, tidak ada narasi baru di arahan, SFX terikat narasi tidak digeser pemicunya, visual tidak menambah klaim tidak didukung.
6. Simpan semua hasil media (gambar, audio, animasi, render) di luar repository.

## Karakter Manusia 2,5D (hindari bentuk kapsul datar)

Jika karakter manusia dianimasi dalam gaya 2,5D, wajib memenuhi syarat berikut agar tidak terlihat seperti layer datar yang digeser (kapsul datar):

- Jangan hanya geser seluruh layer karakter ke kanan-kiri. Berikan depth sheet (gambar keabuan yang menunjukkan sejauh mana setiap titik berada di depan) pada setiap bagian karakter: wajah, rambut, torso, dan bagian tubuh lainnya.
- Berbeda-bedakan gerak tiap titik berdasarkan kedalamannya; titik di depan bergerak lebih jauh daripada titik di belakang, sehingga tercipta parallax yang dibaca mata sebagai volume padat.
- Deklarasikan peran setiap bagian: `surface` untuk bagian yang merambat (wajang, rambut), `unit` untuk bagian kecil yang mempertahankan bentuk (mata, mulut, alis), dan `rear` untuk bagian belakang dengan gerak kontras terpisah.
- Atur `median` (kedalaman referensi bagian) dan `relief` (variasi kedalaman dalam bagian) agar wajah, telinga, dan mata tidak bertabrakan atau menimpa salah saat berputar.
- Batasan 2,5D: ini adalah projeksi, tidak ada perubahan pencahayaan atau siluet seperti 3D penuh. Rentang putaran default ±15 derajat yaw dan ±12 derajat pitch; putaran lebih luas membutuhkan gambar alternatif yang dideklarasikan.

Sumber: depth-driven 2.5D rigging interface (firejune.io, 2 November 2026).

## Berkas adalah Prompt untuk Claude AI

Berkas `arahan-animasi.md` wajib disusun sebagai prompt untuk Claude AI, bukan sekadar catatan produksi:

- Instruksi langsung, terstruktur, dan dapat dijalankan oleh Claude tanpa penafsiran tambahan.
- Setiap adegan memiliki gerak objek, musik latar, ambience, SFX umum, sinkronisasi, dan mixing yang jelas.
- Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar Claude tahu orientasi yang harus dibuat.
- Hindari kalimat ambigu atau terlalu umum; gunakan spesifikasi audio dan gerak yang dapat dieksekusi langsung.
- Pemicu SFX terikat narasi tidak boleh dipindahkan dari `arahan-video.md`; di sini hanya menjelaskan realisasi teknisnya dan merujuk titik pemicu yang sudah ada.

## Format Berkas arahan-animasi.md

Berkas `video_short/<topik>/generate-video/arahan-animasi.md` menggunakan struktur berikut per adegan. Setiap adegan ditangani dalam satu blok tersendiri dengan heading adegan.

```markdown
# Arahan Animasi — <topik>

## Orientasi Layar

Vertikal 9:16 (YouTube Shorts). Semua aset gerak dan layout harus sesuai orientasi ini.

## Adegan 1: <judul singkat adegan>

- Waktu/rangka: rentang relatif adegan (mis. 0–7 detik), tidak timestamp final sebelum durasi media diketahui.
- Musik latar: genre, suasana, tempo, intensitas, bagian mulai/berhenti, transisi antarbagian.
- Ambience: suara lingkungan, lokasi, intensitas, kontinuitas, kapan berubah.
- SFX umum: suara aksi/peristiwa tanpa pemicu kata narator presisi (mis. langkah kaki, objek bergerak).
- Sinkronisasi: posisi mulai, durasi, titik puncak, berhenti, fade, hubungan dengan aksi visual. Untuk SFX terikat narasi, ikuti pemicu persis di `arahan-video.md`; rincian durasi/fade boleh ditambahkan di sini tanpa menggeser pemicu.
- Mixing: prioritas dan keseimbangan narasi, musik, ambience, SFX; narasi harus tetap jelas.

## Adegan 2: <judul singkat adegan>

[sama dengan struktur di atas]

...
```

Aturan format:
- Tidak boleh mengulang kutip voice, storyboard, prompt gambar/keyframe, komposisi kamera, atau detail visual yang sudah ada di `arahan-video.md`.
- Jika adegan tidak membutuhkan elemen musik/ambience/SFX, nyatakan "Tidak diperlukan" daripada mengisi paksa.
- Setiap adegan harus mencantumkan orientasi layar (minimal sekali di awal berkas) agar generator tahu orientasi 9:16.
- Narasi tidak boleh diubah atau ditambahkan di berkas ini; berkas adalah rencana produksi/editing, bukan teks TTS.

## Pemicu penggunaan

- Menyusun, memeriksa, atau merevisi `arahan-animasi.md` untuk topik `video_short/`.
- Setelah `arahan-video.md` lulus audit, sebelum langkah generate/editing media.
- Dalam alur produksi Shorts T08 (arahan animasi/audio dan audit skill).

## Yang tidak dilakukan

- Jangan mengulang isi `arahan-video.md` (storyboard, prompt, komposisi, kamera, detail visual).
- Jangan memindahkan atau menggeser pemicu SFX terikat narasi dari `arahan-video.md` ke sini.
- Jangan menentukan timestamp final sebelum durasi media final diketahui.
- Jangan menyimpan biner media (gambar, audio, video) di repository.
- Jangan menggunakan skill ini untuk `video_panjang/`; gunakan skill `arahan-animasi` untuk video panjang.

## Aturan wajib

- Setiap `arahan-animasi.md` untuk `video_short/` harus menyertakan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar generator tahu orientasi.
- Setiap gerak dan animasi harus menggunakan gaya 3D atau 2,5D; animasi 2D datar dilarang.
- Arahan audio adalah rencana produksi/editing, bukan teks TTS dan bukan instruksi untuk mengubah kata naskah.
- Jika adegan tidak membutuhkan elemen musik/ambience/SFX, nyatakan tidak diperlukan daripada mengisi paksa.
- Musik harus mendukung emosi narasi tanpa memaksakan suasana yang tidak sesuai.
- Narasi harus tetap jelas; elemen pendukung tidak boleh menutupinya.
- Jika karakter manusia dianimasi dalam gaya 2,5D, wajib menyertakan depth sheet per bagian (wajang, rambut, torso, dst.) dengan median dan relief yang ditetapkan, serta deklarasi peran bagian (`surface`, `unit`, `rear`) agar karakter tidak tampak seperti kapsul datar.
- Berkas `arahan-animasi.md` wajib berupa prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, dengan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar Claude tahu orientasi yang harus dibuat.