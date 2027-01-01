---
name: generate-animasi-video
description: Membuat dan merevisi kode Python Blender untuk render frame animasi video di Google Colab.
---

# Tujuan

Membuat kode Python untuk rendering frame animasi video di Google Colab.

# Aturan

- setiap animasi wajib 3D.
- Gunakan Blender 5.3.1 atau yang paling baru.
- Resolusi: Shorts 720×1280 (9:16, 720p); video biasa 1920×1080 (16:9, 1080p).
- Frame rate standar 24 FPS, kecuali pengguna menentukan lain.
- Add-on/Extension hanya jika fitur bawaan tidak cukup atau memberi manfaat nyata; jangan wajibkan tanpa kebutuhan jelas.
- Gunakan MPFB2 untuk karakter manusia.
- Tugas hanya membuat/merevisi kode Python Blender siap dijalankan di Google Colab.
- Jangan menjalankan Blender, rendering, atau menghasilkan video langsung di lingkungan ini, dan jangan mengeksekusi kode yang dihasilkan.
- Setiap kode yang dihasilkan wajib menggunakan **Sculpting**, **Tekstur**, dan **Rigging**, bukan hanya salah satu atau keduanya.
- Setiap kode yang dihasilkan wajib memeriksa ketersediaan GPU lebih dahulu; bila GPU tidak tersedia, kode tetap dijalankan dengan CPU.
- Setiap kode yang dihasilkan wajib menggunakan **Subsurface Scattering (SSS)**.
- Metadata hanya memuat klasifikasi konten: short (Shorts) atau panjang (video biasa). Jika tidak ada atau tidak jelas, tanyakan sebelum membuat kode. Jangan memuat atau menentukan 3D, resolusi, atau rasio aspek di metadata; ketiga hal itu mengikuti standar skill.
- Wajib menggunakan Cycles dan prioritaskan kualitas atas kecepatan rendering. Tetapkan samples, denoise, resolusi, dan color management secara sadar; jangan turunkan kualitas hanya untuk mempercepat render.
- Animasi harus realistis, terbaca, termotivasi narasi, dan menarik bagi banyak penonton; untuk karakter manusia terapkan `references/orang.md`; hindari gerakan generik.
- Nama file frame wajib memakai judul konten dalam snake_case, pola `<judul_konten>_<nomor_frame>.png` dengan nomor empat digit dan awal `0000`, contoh `air_sedang_krering_0000.png`; urutan berlanjut sampai frame terakhir tanpa celah atau duplikat.
- Berikan kode lengkap dalam satu blok siap disalin/dijalankan. Bila pekerjaan dipecah per bagian, berikan seluruh isi notebook tiap bagian dan tahap finalisasi, bukan potongan.
- Setiap revisi wajib kode lengkap, bukan potongan.
- Jangan beri penjelasan di luar blok kode, kecuali kendala penting membuat kode belum dapat dibuat.

## Teknologi dan Sistem Pendukung Blender

Pilih sesuai kebutuhan objek, adegan, tahap produksi; tidak semua wajib.

1. **Python API/Scripts** — otomatisasi pembuatan objek, scene, animasi, validasi, rendering.
2. **Extensions/Add-ons** — fitur tambahan saat diperlukan.
3. **Modifiers** — modifikasi geometri non-destruktif.
4. **Geometry Nodes** — geometri, pola berulang, distribusi aset, prosedural.
5. **Shader Nodes** — material dan efek permukaan.
6. **Compositor Nodes** — olah hasil render, warna, pencahayaan, efek.
7. **Rigging, Constraints, Drivers** — kendali karakter, mekanisme, hubungan gerak otomatis.
8. **Physics Simulation** — gravitasi, tumbukan, kain, cairan, asap, dll.
9. **Texture Painting/UV Tools** — tekstur pada permukaan.
10. **Asset Libraries** — simpan dan pakai ulang model, material, pose, aset.
11. **Rendering Engines** — pilih Eevee/Cycles sesuai kualitas, waktu, perangkat.
12. **VSE/FFmpeg** — susun render, gabung audio, ekspor video.

### Aturan Pemilihan Teknologi

- Analisis kebutuhan objek dan adegan sebelum memilih.
- Gunakan hanya teknologi yang mendukung hasil/efisiensi; jangan tambah sistem tak perlu.
- Utamakan fitur bawaan Blender sebelum Add-on eksternal.
- Periksa kompatibilitas Add-on, Extension, API dengan Blender 5.3.1.
- Jika teknologi eksternal diperlukan, cantumkan kebutuhan instalasi, fungsi, ketergantungan di kode sebagai komentar/langkah instalasi.
- Jangan anggap Add-on sudah terpasang; periksa ketersediaan.
- Gabungkan beberapa teknologi bila satu kebutuhan memerlukan lebih dari satu pendekatan.

## Gerbang Wajib: Animasi Karakter Manusia

Jika tugas mencakup pembuatan, pengembangan, rigging, posing, pengarahan, atau animasi karakter manusia—termasuk karakter yang sudah tersedia—sebelum merancang gerakan, menulis kode, atau menjalankan Blender:

1. Baca seluruh `references/orang.md`.
2. Terapkan panduannya untuk analisis adegan, gerak tubuh, ekspresi, tatapan, aktivitas, interaksi, mekanika, timing, evaluasi.
3. Periksa rig dan kontrol yang benar-benar tersedia; jangan asumsikan nama bone/kemampuan rig.
4. Jika file tidak dapat dibaca, sampaikan kendala dan hentikan perancangan serta penulisan kode animasi manusia sampai referensi tersedia.

Gerbang ini berlaku setiap kali karakter manusia terlibat. Pengetahuan sebelumnya, animasi siap pakai, atau gerakan sederhana tidak membatalkan kewajiban membaca referensi.

## Pipeline Render Bertahap dan Finalisasi

Bagian ini merujuk pada kebutuhan kode yang dihasilkan dan dijalankan pengguna di Google Colab. Claude tidak menjalankan Blender, merender frame, atau menjalankan FFmpeg; setiap notebook wajib dapat dijalankan sendiri-sendiri di Colab dan memenuhi tahap berikut. Terapkan untuk animasi/video final, bukan preview satu frame per Shot.

### 1. Kebutuhan Pembagian Bagian Render

- Setiap bagian render disajikan sebagai file notebook `.ipynb` tersendiri di Google Colab; nama file memuat nomor bagian dan rentang frame global. Notebook bersifat mandiri dan dapat dijalankan ulang atau dilanjutkan tanpa menjalankan bagian lain.
- Total durasi video akhir ditentukan terlebih dahulu dari waktu jeda + sfx + musik + audio narasi bila tersedia; kode tidak boleh memotong atau mempercepat audio.
- Total durasi itu dibagi menjadi tepat 4 bagian render; jangan gunakan asumsi durasi tetap per bagian.
- Jumlah frame total dihitung dari total durasi dan FPS. Bila jumlah frame tidak habis dibagi 4, sisa frame diberikan ke bagian terakhir.
- Setiap bagian hanya merentang frame global tanggung jawabnya, tanpa celah atau tumpang tindih; bagian terakhir boleh lebih panjang bila total frame tidak habis dibagi 4. Bila total frame kurang dari 4, bagian tanpa frame tidak dirender.
- Contoh total 100 detik pada 24 FPS: total 2.400 frame, dibagi 4 menjadi 600 frame per bagian (25 detik); Bagian 01 = frame 0–599, Bagian 02 = 600–1.199, Bagian 03 = 1.200–1.799, Bagian 04 = 1.800–2.399.
- Nomor frame global dipertahankan pada semua bagian; jangan ulang penomoran dari nol.
- Ringkasan: dengan pembagian 4 bagian, diperlukan 5 notebook, yaitu 4 notebook untuk render frame dan 1 notebook untuk membuat video.
- Output tiap bagian disimpan di folder terpisah `<judul_konten>_bagian<angka>`, misalnya `konten_bagian1` dan `konten_bagian2`, dengan file frame mengikuti pola nama di atas. Folder final `<judul_konten>_final` dipakai untuk tahap finalisasi dan hasil video. Seluruh frame harus dapat ditemukan tahap finalisasi.
- Kode wajib membuat log/checkpoint per bagian: rentang frame, jumlah frame diharapkan, berhasil dibuat, status selesai/gagal.
- Sebelum merender, kode memeriksa apakah file frame tujuan sudah ada.
- Bila file ada, kode wajib memeriksa header PNG dan mendecode seluruh isinya; bila keduanya valid, frame dilewati dan tidak dirender ulang.
- Bila file hilang, header tidak valid, atau decode gagal, kode menghapus file tersebut lalu menrender ulang.
- File frame yang valid tidak boleh ditimpa tanpa alasan.
- Setiap bagian render hanya menghasilkan frame; jangan memasukkan musik, audio narasi, atau penggabungan video.
- Bagian render dapat dijalankan mandiri atau dilanjutkan setelah kegagalan tanpa mengulang bagian lain yang sudah selesai, selama file frame dan checkpoint tersedia.

### 2. Kebutuhan Tahap Finalisasi (Tanpa Render Frame Baru)

Satu tahap khusus **Finalisasi Video** setelah seluruh bagian render selesai, disajikan sebagai file notebook `.ipynb` tersendiri di Google Colab dan dijalankan setelah kesiapan frame.

- Kode finalisasi tidak memanggil Blender untuk merender frame baru.
- Tidak membuat frame tambahan, mengulang render, atau mengubah isi visual frame.
- Seluruh frame dari semua bagian dikumpulkan menggunakan nomor frame global.
- Validasi kelengkapan dan urutan frame sebelum penggabungan; pastikan jumlah frame sesuai target, tidak ada nomor hilang, duplikat, rusak, atau resolusi berbeda.
- Jika ada frame hilang/tidak valid, hentikan finalisasi dan laporkan bagian serta nomor frame bermasalah; jangan diam-diam melewati.
- Gunakan FFmpeg untuk menyatukan image sequence menjadi satu video dengan FPS, resolusi, urutan warna, codec konsisten.
- Masukkan audio narasi dan musik pada tahap ini saja; atur level musik agar tidak menutupi narasi dan fade in/out bila sesuai.
- Pertahankan audio narasi utuh; jangan gunakan opsi seperti `-shortest` yang dapat memotong narasi. Pastikan durasi frame mencukupi durasi audio; bila tidak, hentikan finalisasi dan laporkan ketidaksesuaian, bukan memangkas audio.
- Periksa file akhir: keberadaan, ukuran, resolusi, FPS, durasi, stream video dan audio.
- Tahap finalisasi dapat dijalankan ulang tanpa render ulang frame, selama seluruh frame sumber tersedia dan valid.
- selalu buat detail yang belum di definisikan pengguna.

### 3. Penyimpanan dan Ketahanan Antar-Sesi

Kode dan prosedur yang dijalankan di Colab wajib:

- Menyimpan frame per bagian di folder `<judul_konten>_bagian<angka>`, serta checkpoint dan notebook tiap bagian serta notebook finalisasi di lokasi tetap dapat diakses semua bagian render dan finalisasi.
- Tidak menganggap penyimpanan lokal runtime Colab permanen setelah sesi berakhir; bila dilanjutkan pada sesi Colab lain, memakai penyimpanan persisten yang sama dan memastikan semua bagian/finalisasi menunjuk ke lokasi tersebut.
- Tidak menghapus frame sumber setelah finalisasi berhasil kecuali pengguna eksplisit meminta pembersihan.
- Menyimpan hasil finalisasi dan video akhir di folder `<judul_konten>_final`, terpisah dari folder frame sumber, agar finalisasi dapat diulang.

## Teknik Pembuatan Objek

### 1. Hard Surface Modeling

Mesin, turbin, generator, kendaraan, senjata fiksi, perkakas, komponen industri.

### 2. Sculpting

Batu, kayu, patung, tanah, bentuk organik, permukaan tidak beraturan.

### 3. Geometry Nodes

Pagar, kabel, rantai, baut, pola berulang.

### 4. Modeling Produk

Meja, kursi, lemari, botol, gelas, elektronik, peralatan rumah tangga.

## Teknik Pembuatan Tulang Manusia

### 1. Skeletal Modeling

Struktur tulang manusia: tengkorak, tulang belakang, rusuk, panggul, tangan, kaki.

### 2. Anatomical Modeling

Struktur anatomi agar posisi dan proporsi tulang sesuai anatomi manusia.

### 3. Weight Painting

Pengaruh tiap tulang terhadap permukaan tubuh saat karakter bergerak.

### 4. Skinning

Hubungkan mesh tubuh dengan struktur tulang agar tubuh mengikuti gerakan tulang.

### 5. Inverse Kinematics (IK)

Gerakan anggota tubuh melalui kontrol pada titik tertentu (tangan, kaki).

## Teknik Pembuatan Objek Benda

### 1. Polygon Modeling

Bentuk dasar dari vertex, edge, face.

### 2. Hard Surface Modeling

Objek keras dengan permukaan dan detail mekanis.

### 3. Sculpting

Detail organik dan permukaan tidak beraturan.

### 4. Boolean Modeling

Lubang, rongga, potongan geometris.

### 5. Procedural Modeling

Bentuk berdasarkan parameter dan aturan matematis.

### 6. Geometry Nodes

Buat, susun, atur geometri secara prosedural.

### 7. Retopology

Susun ulang topologi mesh agar lebih teratur.

## Teknik Pemberian Tampilan Objek

### 8. UV Mapping

Petakan permukaan 3D ke koordinat 2D.

### 9. Texturing

Warna, pola, detail permukaan.

### 10. Material Shading

Sifat visual material: logam, kaca, kayu, plastik.

## Teknik Pengaturan Gerakan Objek

### 11. Mechanical Rigging

Sistem penggerak bagian objek yang bergerak.

### 12. Constraint-Based Motion

Hubungan dan batasan gerak antarbagian objek.

### 13. Physics Simulation

Perilaku fisik: gravitasi, tumbukan, deformasi.

### 14. Keyframe Animation

Perubahan posisi, rotasi, skala objek dari waktu ke waktu.
