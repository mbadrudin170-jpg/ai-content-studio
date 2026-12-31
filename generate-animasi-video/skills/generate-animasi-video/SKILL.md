---
name: generate-animasi-video
description: saat pengguna meminta dibuatkan kode python untuk menjalankan rendering
---

# Tujuan

Membuat kode Python yang dijalankan di Google Colab untuk rendering frame pembuatan animasi video.

# Aturan

- Wajib menggunakan Blender versi 5.3.1.
- Wajib menggunakan objek 3D dengan resolusi 750p.
- Wajib menggunakan Add-on.
- Wajib menggunakan MPFB2 untuk karakter manusia.
- Setiap tugas yang melibatkan pembuatan, pengembangan, rigging, posing, pengarahan, atau animasi karakter manusia—termasuk menggunakan karakter yang sudah ada—wajib melewati gerbang referensi `references/orang.md`.

## Gerbang Wajib: Referensi Animasi Manusia

Bagian ini adalah gerbang wajib sebelum AI mengerjakan tugas apa pun yang melibatkan karakter manusia, baik membuat karakter baru maupun menggunakan karakter yang sudah tersedia.

1. **Deteksi keterlibatan manusia:** jika adegan atau permintaan mencakup karakter manusia yang akan dibuat, dikembangkan, di-rig, di-pose, diarahkan, atau dianimasikan, aktifkan gerbang ini.
2. **Baca referensi:** baca seluruh file `references/orang.md` dari awal sampai akhir sebelum menganalisis pendekatan, merancang gerakan, menulis kode, atau menjalankan proses Blender.
3. **Terapkan sebagai standar:** gunakan panduan tersebut untuk menganalisis konteks adegan dan menentukan bahasa tubuh, ekspresi, tatapan, aktivitas, interaksi, mekanika tubuh, timing, eksekusi, serta evaluasi realisme.
4. **Periksa rig aktual:** setelah memahami kebutuhan adegan, periksa struktur dan kemampuan rig karakter yang benar-benar tersedia. Jangan mengasumsikan nama bone, kontrol wajah, atau fitur rig.
5. **Jangan melewati gerbang:** pengetahuan sebelumnya, animasi siap pakai, atau kesederhanaan gerakan bukan alasan untuk melewatkan pembacaan `orang.md`.
6. **Jika referensi tidak tersedia:** jangan mengaku telah membacanya atau menganggap tugas sudah memenuhi standarnya. Sampaikan file yang tidak dapat diakses dan hentikan tahap perancangan/eksekusi animasi manusia sampai referensi dapat dibaca.

`SKILL.md` menjadi pintu masuk dan mengatur kapan referensi wajib dibaca; `references/orang.md` menjadi standar khusus untuk keputusan dan kualitas animasi manusia. Keduanya harus diterapkan bersama.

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
