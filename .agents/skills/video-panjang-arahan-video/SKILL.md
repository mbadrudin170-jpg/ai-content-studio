---
name: video-panjang-arahan-video
description: Wajib digunakan saat membuat storyboard, arahan visual, kontinuitas, dan prompt animasi untuk keseluruhan video panjang.
---

# Skill Arahan Visual Video Panjang

## Tujuan

Mengubah naskah voice final menjadi rencana visual yang dapat diproduksi, konsisten, dan menarik sepanjang durasi video panjang. Arahan harus membangun satu pengalaman visual yang utuh, bukan kumpulan adegan yang tidak saling terhubung.

## Ketergantungan naskah

- Mulai tahap arahan video hanya setelah `naskah-voice.md` selesai direvisi dan ditandai `NASKAH_FINAL`.
- Baca `naskah-voice.md` secara lengkap sebelum membuat arahan.
- File voice adalah sumber kebenaran semua kata yang diucapkan.
- Kutipan narasi harus disalin persis sebagai penanda sinkronisasi.
- Jangan menambahkan, mengubah, memparafrasekan, atau meringkas narasi.
- Jika voice berubah, sinkronkan kutipan dan timing terdampak. Jika visual berubah, jangan mengubah voice.

## Perencanaan visual menyeluruh

Sebelum memecah adegan, tentukan:
- konsep visual keseluruhan dan gaya animasi;
- panduan karakter, ciri fisik, pakaian, dan proporsi;
- lokasi, lingkungan, properti, serta perubahan latar;
- palet warna, pencahayaan, tekstur, dan tingkat realisme;
- bahasa kamera dan variasi framing;
- aturan kontinuitas dan transisi;
- visualisasi konsep abstrak, data, dan peristiwa faktual.

Buat elemen visual tetap yang dapat dipakai berulang agar generator tidak mengubah identitas karakter atau dunia visual tanpa alasan.

## Struktur durasi panjang

Bagi video menjadi bagian/bab, adegan, lalu shot/klip produksi. Jangan membuat satu shot untuk setiap kalimat secara otomatis. Kelompokkan kalimat jika satu visual dapat menjelaskan beberapa kalimat; pecah bila terjadi perubahan lokasi, aksi, informasi, atau emosi.

Rancang variasi visual sepanjang video:
- shot karakter/pembicara;
- ilustrasi atau rekonstruksi yang jelas bersifat ilustratif;
- diagram, grafik, peta, dan visualisasi data;
- close-up objek atau detail;
- establishing shot dan transisi lokasi;
- demonstrasi langkah atau proses;
- jeda visual untuk memberi waktu memahami informasi.

Jangan mempertahankan satu framing terlalu lama tanpa alasan. Variasi tidak boleh mengganggu fokus atau membuat visual lebih dramatis daripada fakta.

## Elemen per adegan/shot

Tentukan sesuai kebutuhan:
- bagian/bab, nomor adegan, dan fungsi;
- rentang waktu dan durasi perkiraan;
- kutipan voice persis dari naskah;
- subjek dan fokus visual;
- ekspresi dan bahasa tubuh;
- aksi, kondisi awal, urutan gerak, dan kondisi akhir;
- latar, waktu, properti, dan suasana;
- pencahayaan, warna, dan komposisi;
- ukuran shot, sudut, fokus, dan gerakan kamera;
- transisi dan sambungan dengan shot lain;
- prompt gambar/keyframe dan prompt video;
- batasan kontinuitas dan negative prompt bila generator mendukung.

Satu klip sebaiknya memiliki satu aksi utama yang mudah dibaca. Rangkaian klip harus terhubung secara spasial, temporal, dan naratif.

## Fakta dan rekonstruksi

Visual yang menggambarkan fakta harus sesuai sumber dan konteks. Jangan menciptakan detail spesifik yang tidak diketahui, terutama untuk peristiwa nyata, tokoh, lokasi, atau data. Jika menggunakan rekonstruksi atau ilustrasi, beri penanda yang sesuai agar tidak dianggap rekaman dokumenter asli.

Grafik dan diagram harus menggunakan angka serta label yang telah diverifikasi. Jangan mengarang angka untuk mengisi visual.

## Format file

Gunakan struktur yang memudahkan produksi dan pencarian:

# Arahan Video — [Judul]

## Panduan kontinuitas
...

## Struktur bagian
### Bagian 1 — [Nama bagian]
Tujuan bagian dan rentang waktu.

#### Adegan 1 — [Fungsi adegan]
**Kutipan voice:** "Teks persis dari naskah-voice.md."

- Subjek dan aksi:
- Ekspresi/bahasa tubuh:
- Latar dan suasana:
- Pencahayaan/warna:
- Kamera/komposisi:
- Gerakan animasi:
- Transisi:
- Prompt gambar/keyframe:
- Prompt video:
- Batasan:

Ulangi sesuai kebutuhan. Gunakan nomor bagian/adegan/shot yang konsisten.

## Pemeriksaan sinkronisasi

Pemeriksaan mandiri pada tahap pembuatan arahan bukan pengganti tahap 3, yaitu audit keselarasan terpisah terhadap kedua file sebelum generate.

- Seluruh kutipan cocok persis dengan file voice.
- Semua bagian narasi memiliki cakupan visual yang cukup.
- Tidak ada narasi baru yang hanya muncul di arahan video.
- Timing memberi ruang bagi ucapan dan jeda.
- Visual tidak mengandung klaim atau detail yang tidak didukung.
- Karakter, lokasi, properti, dan gaya konsisten.
- Ritme dan variasi visual sesuai durasi panjang.
- Transisi antarbabak tidak membingungkan.
- Prompt sesuai kemampuan generator dan tidak mengarang parameter.

## Batas repository

File ini hanya berisi teks arahan dan prompt. Simpan semua hasil gambar, audio, animasi, dan render secara lokal di luar repository.
