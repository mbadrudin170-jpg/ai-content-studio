---
name: video-pendek-arahan-video
description: Wajib digunakan saat menyusun storyboard, arahan visual, animasi, serta arahan musik, ambience, SFX, sinkronisasi, dan mixing per adegan video pendek (Shorts/Reels/TikTok).
---

# Skill Arahan Visual Video Pendek

## Tujuan

Mengubah naskah voice pendek final menjadi rencana visual yang dapat diproduksi, konsisten, dan menarik dalam durasi pendek. Visual harus mendukung satu pesan utama tanpa mengganggu pacing cepat.

## Ketergantungan naskah

- Mulai tahap arahan video hanya setelah `naskah-voice.md` selesai direvisi dan ditandai `NASKAH_FINAL`.
- Baca `naskah-voice.md` secara lengkap sebelum membuat arahan.
- File voice adalah sumber kebenaran semua kata yang diucapkan.
- Kutipan narasi harus disalin persis sebagai penanda sinkronisasi.
- Jangan menambahkan, mengubah, memparafrasekan, atau meringkas narasi.
- Jika pendek diambil dari video panjang master, gunakan arahan visual master sebagai dasar dan sesuaikan hanya segmen yang dipotong, tanpa mengubah identitas karakter atau gaya visual master.

## Perencanaan visual pendek

Sebelum memecah adegan, tentukan:
- satu pesan visual utama yang menyelaraskan dengan pesan naskah;
- gaya animasi dan konsistensi visual dengan master (jika ada);
- panduan karakter, ciri fisik, pakaian, dan proporsi;
- lokasi, lingkungan, properti, serta perubahan latar (biasanya terbatas);
- palet warna, pencahayaan, tekstur, dan tingkat realisme;
- bahasa kamera dan variasi framing;
- aturan kontinuitas dan transisi cepat.

## Struktur durasi pendek

Bagi video menjadi bagian, adegan, lalu shot/klip produksi. Estimasi durasi dan pacing mengikuti keputusan format dan durasi yang ditetapkan di `video-pendek-produksi`; tidak ada target durasi kaku. Pendek umumnya hanya memiliki satu atau dua bagian utama. Jangan membuat satu shot untuk setiap kalimat secara otomatis. Kelompokkan kalimat jika satu visual dapat menjelaskan beberapa kalimat; pecah bila terjadi perubahan lokasi, aksi, informasi, atau emosi.

Rancang variasi visual yang efektif dalam waktu singkat:
- shot karakter/pembicara;
- ilustrasi atau rekonstruksi yang jelas bersifat ilustratif;
- diagram, grafik, peta, dan visualisasi data (jika diperlukan);
- close-up objek atau detail;
- establishing shot singkat;
- demonstrasi langkah atau proses;
- jeda visual untuk memberi waktu memahami informasi.

Jangan mempertahankan satu framing terlalu lama tanpa alasan. Variasi tidak boleh mengganggu fokus atau membuat visual lebih dramatis daripada fakta.

## Elemen per adegan/shot

Tentukan sesuai kebutuhan:
- nomor adegan dan fungsi;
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

## Arahan animasi dan audio per adegan

Setelah arahan visual utama selesai, susun atau perbarui `arahan-animasi.md` sebagai dokumen pelengkap. Jangan menyalin storyboard, prompt, komposisi, kamera, atau detail visual yang sudah ada di `arahan-video.md`. Dokumen ini memuat prinsip gerak objek dan rancangan audio yang melekat pada adegan:

- **Musik latar:** genre/karakter, suasana, tempo, intensitas, titik mulai/berhenti, dan transisi. Gunakan secukupnya agar hook dan pesan utama tetap menonjol.
- **Ambience:** suara lingkungan yang relevan, seperti angin, hujan, air, kendaraan, atau keramaian; tentukan intensitas dan durasinya.
- **Efek suara (SFX):** suara yang mengikuti aksi/peristiwa, misalnya langkah, daun jatuh, gerakan atau benturan benda. Jangan menambahkan efek dekoratif yang tidak mendukung adegan.
- **Sinkronisasi:** catat pemicu, posisi mulai, durasi, titik puncak, berhenti/fade, dan hubungan dengan gerak visual serta narasi. Gunakan penanda relatif adegan bila timestamp final belum tersedia.
- **Mixing:** atur prioritas narasi di atas musik, ambience, dan SFX; pastikan elemen pendukung tidak menutupi kata-kata atau mengganggu pacing.

Arahan audio ini adalah rencana produksi/editing, bukan teks TTS dan tidak boleh mengubah naskah. Jangan memaksakan musik atau efek pada setiap adegan; tulis tidak diperlukan bila memang tidak ada kebutuhan. Untuk Shorts, setiap elemen audio harus mendukung satu pesan utama dan tidak memperlambat hook.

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
- Ritme dan variasi visual sesuai durasi pendek.
- Transisi antarbabak tidak membingungkan.
- Prompt sesuai kemampuan generator dan tidak mengarang parameter.

## Batas repository

File ini hanya berisi teks arahan dan prompt. Simpan semua hasil gambar, audio, animasi, dan render secara lokal di luar repository.
