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
- Gunakan Add-on.
- Gunakan MPFB2 untuk karakter manusia.

## Gerbang Wajib: Animasi Karakter Manusia

Jika tugas mencakup pembuatan, pengembangan, rigging, posing, pengarahan, atau animasi karakter manusia—termasuk karakter yang sudah tersedia—lakukan langkah berikut sebelum merancang gerakan, menulis kode, atau menjalankan Blender:

1. Baca seluruh `references/orang.md`.
2. Terapkan panduannya untuk analisis adegan, gerak tubuh, ekspresi, tatapan, aktivitas, interaksi, mekanika, timing, dan evaluasi.
3. Periksa rig serta kontrol yang benar-benar tersedia. Jangan mengasumsikan nama bone atau kemampuan rig.
4. Jika file tidak dapat dibaca, sampaikan kendalanya dan hentikan perancangan serta eksekusi animasi manusia sampai referensi tersedia.

Gerbang ini berlaku setiap kali karakter manusia terlibat. Pengetahuan sebelumnya, animasi siap pakai, atau gerakan sederhana tidak membatalkan kewajiban membaca referensi.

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
