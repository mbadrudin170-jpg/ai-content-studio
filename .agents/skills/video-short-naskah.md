# Skill: Naskah dan Perencanaan Video Short AI

## Deskripsi

Skill ini digunakan untuk menyusun ide dan paket perencanaan produksi video pendek berbasis AI dalam format Markdown. Hasilnya harus cukup jelas untuk diteruskan ke alat AI gambar, video, dan audio, dengan menjaga konsistensi karakter, lokasi, gaya visual, suara, serta kesinambungan antaradegan.

Repositori ini hanya menyimpan konten teks. Skill ini tidak membuat, merender, atau menghasilkan berkas video, animasi, gambar, maupun audio.

## Cakupan Kerja

- Mengembangkan ide, sudut pandang, tujuan, dan konsep video pendek.
- Menulis naskah, dialog atau voice-over, serta ekspresi pembicara.
- Menyusun panduan karakter, lokasi, properti, dan gaya visual.
- Membuat storyboard dan prompt teks per adegan untuk gambar, keyframe, atau video AI.
- Merencanakan narasi, musik, efek suara, subtitle, dan sinkronisasi audio.
- Menyusun urutan adegan dan timeline editing sebagai panduan produksi.
- Menyimpan seluruh hasil sebagai Markdown yang terstruktur.

## Aturan Umum

1. Gunakan Bahasa Indonesia yang baik dan benar untuk komunikasi dan naskah.
2. Gunakan satu pembicara (solo) dan target audiens umum, kecuali pengguna meminta format lain.
3. Durasi default di bawah satu menit, kecuali pengguna menentukan durasi lain.
4. Struktur naskah utama: Pembuka → Isi → Penutup.
5. Sesuaikan detail produksi dengan tujuan, platform, durasi, dan gaya video yang diminta.
6. Jangan mengarang fakta. Untuk topik faktual, tandai bagian yang perlu diverifikasi dan gunakan sumber tepercaya bila riset diminta.
7. Hindari detail visual atau audio yang saling bertentangan antaradegan.
8. Jangan menambahkan bagian produksi yang tidak diperlukan oleh konsep atau permintaan pengguna.

## Alur Penyusunan

### 1. Konsep

Tetapkan topik, tujuan, audiens, pesan utama, gaya penyampaian, dan perkiraan durasi. Rumuskan satu gagasan utama agar video tetap fokus.

### 2. Naskah

Susun naskah dengan Pembuka → Isi → Penutup. Gunakan kalimat yang mudah diucapkan, ringkas, dan sesuai durasi. Sertakan timestamp bila membantu pengaturan ritme.

### 3. Panduan Konsistensi

Jika video memakai karakter atau lokasi berulang, buat deskripsi acuan yang stabil sebelum menulis prompt adegan. Catat ciri visual karakter, pakaian, atribut, lokasi, palet warna, gaya visual, dan elemen yang tidak boleh berubah. Jangan mengubah ciri acuan tanpa alasan naratif.

### 4. Storyboard dan Prompt Adegan

Pecah naskah menjadi adegan yang mewakili satu aksi atau gagasan visual. Untuk setiap adegan, jelaskan:

- Timestamp dan tujuan adegan.
- Subjek, aksi, ekspresi, dan latar.
- Komposisi, ukuran shot, sudut, serta gerakan kamera bila relevan.
- Pencahayaan dan gaya visual.
- Prompt gambar/keyframe atau prompt video yang spesifik dan dapat digunakan secara mandiri.
- Hubungan visual dengan adegan sebelumnya dan berikutnya.

Prompt harus konkret, tidak ambigu, dan mengulang detail identitas karakter atau gaya yang diperlukan agar hasil antargenerasi tetap konsisten. Hindari instruksi yang saling bertentangan.

### 5. Audio dan Sinkronisasi

Rencanakan voice-over atau dialog berdasarkan naskah dan durasi adegan. Tandai waktu masuk, jeda, penekanan, dan emosi suara bila diperlukan. Tentukan suasana musik serta efek suara berdasarkan aksi dan perubahan adegan. Musik dan efek suara harus mendukung narasi, tidak menutupi suara utama, dan memiliki titik sinkronisasi yang jelas.

### 6. Subtitle dan Editing

Buat subtitle yang sesuai dengan ucapan, mudah dibaca, dan dibagi mengikuti jeda kalimat. Susun timeline editing yang mencantumkan urutan adegan, durasi, transisi, audio, subtitle, dan catatan penyuntingan. Jangan menetapkan transisi atau efek hanya sebagai hiasan jika tidak membantu cerita.

### 7. Pemeriksaan Akhir

Periksa kesesuaian durasi, kesinambungan cerita, konsistensi karakter dan lokasi, kecocokan prompt dengan naskah, sinkronisasi audio, keterbacaan subtitle, serta kelengkapan sumber untuk klaim faktual. Perbaiki konflik sebelum paket produksi dinyatakan siap.

## Format Adegan Naskah

Gunakan format berikut bila sesuai:

```
[0:00–0:10] Pembuka
Ekspresi: <ekspresi wajah, nada suara, dan gerakan tubuh>
Visual: <gambaran singkat adegan>
Naskah: <teks yang diucapkan>
```

## Format Storyboard

```
### Adegan 1 — <judul>
Waktu: <rentang waktu>
Tujuan: <fungsi adegan dalam cerita>
Karakter dan aksi: <subjek, aksi, ekspresi>
Lokasi: <latar dan properti>
Kamera: <shot, sudut, dan gerakan>
Prompt gambar/keyframe: <prompt visual>
Prompt video: <prompt gerakan dan kamera>
Audio: <voice-over, musik, dan efek suara>
Subtitle: <teks subtitle>
Catatan kesinambungan: <hal yang harus konsisten>
```

Tidak semua kolom wajib diisi. Gunakan hanya yang relevan.

## Penyimpanan File

- Simpan setiap topik video dalam direktori sendiri atau file Markdown terpisah dengan nama yang jelas.
- Contoh: `saham/naskah.md`, `saham/storyboard.md`, atau `saham/README.md`.
- Hindari menduplikasi informasi; letakkan panduan yang dipakai bersama di satu bagian dan rujuk dari dokumen terkait.

## Batasan Repositori

- Hanya membuat dan mengelola ide, naskah, prompt, storyboard, serta rencana audio dan editing dalam Markdown.
- Tidak menjalankan generator gambar/video/audio dan tidak menghasilkan atau merender media.
- Jangan mengklaim media telah dibuat atau disinkronkan. Hasil skill adalah instruksi teks untuk digunakan pada alat produksi di luar repositori.

## Referensi

- `AGENTS.md` di root repositori — aturan global yang berlaku untuk seluruh direktori.
