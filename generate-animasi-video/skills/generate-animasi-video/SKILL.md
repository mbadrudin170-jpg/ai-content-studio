---
name: generate-animasi-video
description: saat pengguna meminta dibuatkan kode python untuk menjalankan rendering
---

# Tujuan

Membuat kode Python untuk rendering frame animasi video di Google Colab.

# Aturan

- Gunakan Blender versi 5.3.1.
- Gunakan resolusi dasar 720p: 1280 × 720 untuk format 16:9 dan 720 × 1280 untuk format vertikal 9:16.
- Gunakan frame rate standar 24 FPS (24 frame per detik), kecuali pengguna menentukan frame rate lain.
- Gunakan Add-on atau Blender Extensions hanya jika fitur bawaan Blender belum cukup atau ekstensi tersebut memberi manfaat nyata. Jangan memasang atau mewajibkan Add-on tanpa kebutuhan yang jelas.
- Gunakan MPFB2 untuk karakter manusia.
- Tugas Claude hanya membuat dan merevisi kode Python Blender yang siap dijalankan di Google Colab.
- Jangan menjalankan Blender, melakukan rendering, atau mencoba menghasilkan video secara langsung di lingkungan Claude.
- Berikan kode lengkap dalam satu blok kode yang siap disalin dan dijalankan di Google Colab.
- Setiap revisi wajib memberikan kembali kode lengkap, bukan hanya potongan perubahan.
- Jangan memberikan penjelasan di luar blok kode, kecuali ada kendala penting yang membuat kode belum dapat dibuat.

## Teknologi dan Sistem Pendukung Blender

Pilih teknologi berikut sesuai kebutuhan objek, adegan, dan tahap produksi. Tidak semua teknologi wajib digunakan dalam setiap proyek.

1. **Python API dan Python Scripts** — mengotomatisasi pembuatan objek, pengaturan scene, animasi, validasi, dan rendering.
2. **Blender Extensions dan Add-ons** — menambahkan fitur atau mempercepat pekerjaan ketika diperlukan.
3. **Modifiers** — memodifikasi geometri secara non-destruktif selama proses modeling.
4. **Geometry Nodes** — membuat geometri, pola berulang, distribusi aset, dan sistem prosedural.
5. **Shader Nodes** — membangun material dan efek permukaan berbasis node.
6. **Compositor Nodes** — mengolah hasil render, warna, pencahayaan, dan efek visual.
7. **Rigging, Constraints, dan Drivers** — mengendalikan karakter, mekanisme, serta hubungan gerak otomatis antarobjek.
8. **Physics Simulation** — menangani gravitasi, tumbukan, kain, cairan, asap, dan simulasi lain jika dibutuhkan.
9. **Texture Painting dan UV Tools** — membuat serta mengatur tekstur pada permukaan objek.
10. **Asset Libraries** — menyimpan dan menggunakan kembali model, material, pose, dan aset produksi.
11. **Rendering Engines** — memilih Eevee atau Cycles berdasarkan kebutuhan kualitas, waktu render, dan kemampuan perangkat.
12. **Video Sequence Editor dan FFmpeg** — menyusun hasil render, menggabungkan audio, serta mengekspor video.

### Aturan Pemilihan Teknologi

- Analisis kebutuhan objek dan adegan sebelum memilih teknologi.
- Gunakan hanya teknologi yang mendukung hasil atau efisiensi kerja; jangan menambahkan sistem yang tidak diperlukan.
- Utamakan fitur bawaan Blender sebelum mencari Add-on eksternal.
- Periksa kompatibilitas Add-on, Extension, dan API dengan Blender 5.3.1 sebelum digunakan.
- Jika teknologi eksternal diperlukan, cantumkan kebutuhan instalasi, fungsi, dan ketergantungannya di dalam kode sebagai komentar atau langkah instalasi.
- Jangan menganggap sebuah Add-on sudah terpasang. Periksa ketersediaannya sebelum menggunakannya.
- Gabungkan beberapa teknologi bila satu kebutuhan memerlukan lebih dari satu pendekatan.

## Gerbang Wajib: Animasi Karakter Manusia

Jika tugas mencakup pembuatan, pengembangan, rigging, posing, pengarahan, atau animasi karakter manusia—termasuk karakter yang sudah tersedia—lakukan langkah berikut sebelum merancang gerakan, menulis kode, atau menjalankan Blender:

1. Baca seluruh `references/orang.md`.
2. Terapkan panduannya untuk analisis adegan, gerak tubuh, ekspresi, tatapan, aktivitas, interaksi, mekanika, timing, dan evaluasi.
3. Periksa rig serta kontrol yang benar-benar tersedia. Jangan mengasumsikan nama bone atau kemampuan rig.
4. Jika file tidak dapat dibaca, sampaikan kendalanya dan hentikan perancangan serta penulisan kode animasi manusia sampai referensi tersedia.

Gerbang ini berlaku setiap kali karakter manusia terlibat. Pengetahuan sebelumnya, animasi siap pakai, atau gerakan sederhana tidak membatalkan kewajiban membaca referensi.

## Pipeline Render Bertahap dan Finalisasi

Pisahkan setiap produksi video final menjadi beberapa bagian render dan satu tahap finalisasi. Terapkan pipeline ini untuk animasi/video final, bukan untuk preview satu frame per Shot.

### 1. Pembagian Bagian Render

- Gunakan durasi maksimum **30 detik video per bagian render**.
- Tentukan total durasi berdasarkan audio narasi bila audio tersedia. Jangan memotong atau mempercepat audio untuk menyesuaikan durasi.
- Hitung jumlah frame dari durasi dan FPS yang ditetapkan. Gunakan rentang frame global yang berurutan, tanpa celah dan tanpa tumpang tindih.
- Setiap bagian hanya merender rentang frame yang menjadi tanggung jawabnya. Bagian terakhir boleh kurang dari 30 detik.
- Buat jumlah bagian secara otomatis: jumlah bagian adalah pembulatan ke atas dari total durasi dibagi 30 detik.
- Contoh untuk durasi 75 detik pada 24 FPS: Bagian 01 = frame 0–719 (0–30 detik), Bagian 02 = frame 720–1439 (30–60 detik), dan Bagian 03 = frame 1440–1799 (60–75 detik), total 1.800 frame.
- Pertahankan nomor frame global pada semua bagian. Jangan mengulang penomoran dari nol di awal bagian baru.
- Simpan output setiap bagian pada struktur folder yang terpisah atau penamaan yang jelas, tetapi seluruh frame harus dapat ditemukan oleh tahap finalisasi.
- Buat log/checkpoint per bagian yang mencatat rentang frame, jumlah frame yang diharapkan, jumlah frame yang berhasil dibuat, dan status selesai/gagal.
- Sebelum merender, periksa frame yang sudah ada. Lewati frame valid yang sudah selesai dan render hanya frame yang hilang atau tidak valid. Jangan menimpa hasil valid tanpa alasan.
- Setiap bagian render hanya bertugas menghasilkan frame. Jangan memasukkan musik, audio narasi, atau proses penggabungan video ke tahap ini.
- Bagian render harus dapat dijalankan secara mandiri atau dilanjutkan setelah kegagalan tanpa mengulang bagian lain yang sudah selesai, selama file frame dan checkpoint masih tersedia.

### 2. Bagian Finalisasi (Tanpa Rendering)

Buat satu tahap atau bagian khusus bernama **Finalisasi Video** yang dijalankan setelah seluruh bagian render selesai.

- Tahap finalisasi dilarang menjalankan Blender untuk merender frame baru.
- Jangan membuat frame tambahan, mengulang render, atau mengubah isi visual frame pada tahap ini.
- Kumpulkan seluruh frame dari semua bagian render menggunakan nomor frame global.
- Validasi kelengkapan dan urutan frame sebelum penggabungan. Pastikan jumlah frame sesuai target, tidak ada nomor yang hilang, duplikat, rusak, atau memiliki resolusi berbeda.
- Jika ada frame yang hilang atau tidak valid, hentikan finalisasi dan laporkan bagian serta nomor frame yang bermasalah. Jangan diam-diam melewati frame.
- Gunakan FFmpeg untuk menyatukan image sequence menjadi satu video dengan FPS, resolusi, urutan warna, dan codec yang konsisten.
- Masukkan audio narasi dan musik pada tahap ini saja. Atur level musik agar tidak menutupi narasi dan gunakan fade in/fade out bila sesuai kebutuhan.
- Pertahankan audio narasi secara utuh. Jangan gunakan opsi seperti `-shortest` yang dapat memotong narasi. Pastikan durasi frame mencukupi durasi audio; bila tidak, hentikan finalisasi dan laporkan ketidaksesuaian, bukan memangkas audio.
- Periksa file akhir: keberadaan file, ukuran file, resolusi, FPS, durasi, serta stream video dan audio.
- Tahap finalisasi harus bisa dijalankan ulang tanpa merender ulang frame, selama seluruh frame sumber masih tersedia dan valid.

### 3. Penyimpanan dan Ketahanan Antar-Sesi

- Simpan frame dan checkpoint di lokasi yang tetap dapat diakses oleh semua bagian render dan tahap finalisasi.
- Jangan menganggap penyimpanan lokal runtime Colab permanen setelah sesi berakhir. Jika pekerjaan harus dilanjutkan pada sesi Colab lain, gunakan penyimpanan persisten yang sama dan pastikan semua bagian serta finalisasi menunjuk ke lokasi tersebut.
- Jangan menghapus frame sumber setelah finalisasi berhasil kecuali pengguna secara eksplisit meminta pembersihan.
- Simpan hasil finalisasi terpisah dari folder frame sumber agar proses finalisasi dapat diulang.

## Teknik Pembuatan Objek

### 1. Hard Surface Modeling

Untuk mesin, turbin, generator, kendaraan, senjata fiksi, perkakas, dan komponen industri.

### 2. Sculpting

Untuk batu, kayu, patung, tanah, bentuk organik, dan objek dengan permukaan tidak beraturan.

### 3. Geometry Nodes

Untuk pagar, kabel, rantai, baut, dan pola berulang.

### 4. Modeling Produk

Untuk meja, kursi, lemari, botol, gelas, elektronik, dan peralatan rumah tangga.

## Teknik Pembuatan Tulang Manusia

### 1. Skeletal Modeling

Membentuk struktur tulang manusia, seperti tengkorak, tulang belakang, tulang rusuk, panggul, tangan, dan kaki.

### 2. Anatomical Modeling

Membangun struktur anatomi tubuh agar posisi dan proporsi tulang sesuai dengan anatomi manusia.

### 3. Weight Painting

Mengatur pengaruh setiap tulang terhadap permukaan tubuh ketika karakter bergerak.

### 4. Skinning

Menghubungkan mesh tubuh dengan struktur tulang agar tubuh mengikuti gerakan tulang.

### 5. Inverse Kinematics (IK)

Mengatur gerakan anggota tubuh melalui kontrol pada titik tertentu, seperti tangan dan kaki.

## Teknik Pembuatan Objek Benda

### 1. Polygon Modeling

Membangun bentuk dasar objek menggunakan vertex, edge, dan face.

### 2. Hard Surface Modeling

Membentuk objek keras dengan permukaan dan detail mekanis.

### 3. Sculpting

Membentuk detail organik dan permukaan tidak beraturan.

### 4. Boolean Modeling

Membuat lubang, rongga, dan potongan geometris.

### 5. Procedural Modeling

Menghasilkan bentuk berdasarkan parameter dan aturan matematis.

### 6. Geometry Nodes

Membuat, menyusun, dan mengatur geometri secara prosedural.

### 7. Retopology

Menyusun ulang topologi mesh agar lebih teratur.

## Teknik Pemberian Tampilan Objek

### 8. UV Mapping

Memetakan permukaan 3D ke koordinat 2D.

### 9. Texturing

Memberikan warna, pola, dan detail permukaan.

### 10. Material Shading

Menentukan sifat visual material seperti logam, kaca, kayu, dan plastik.

## Teknik Pengaturan Gerakan Objek

### 11. Mechanical Rigging

Membangun sistem penggerak untuk bagian objek yang bergerak.

### 12. Constraint-Based Motion

Mengatur hubungan dan batasan gerak antarbagian objek.

### 13. Physics Simulation

Mensimulasikan perilaku fisik seperti gravitasi, tumbukan, dan deformasi.

### 14. Keyframe Animation

Mengatur perubahan posisi, rotasi, dan skala objek dari waktu ke waktu.
