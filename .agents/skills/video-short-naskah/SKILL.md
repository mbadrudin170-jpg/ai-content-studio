---
name: video-short-naskah
description: Wajib digunakan saat membuat atau merevisi teks ucapan yang akan langsung diproses oleh generator voice.
---

# Skill Naskah Voice

## Tujuan

Menghasilkan teks ucapan final yang dapat langsung disalin atau diberikan ke generator voice tanpa perlu memisahkan arahan produksi terlebih dahulu.

## Batas file

Hasil utama skill ini disimpan di `naskah-voice.md`.

File tersebut **hanya boleh berisi kata-kata yang benar-benar diucapkan**. Jangan masukkan:
- judul, subjudul, metadata, tujuan, durasi, atau ringkasan;
- timestamp, nomor adegan, atau label seperti Pembuka/Isi/Penutup;
- label pembicara seperti "Narator:" atau "Naskah:";
- arahan ekspresi, emosi, intonasi, tempo, jeda dalam tanda kurung, atau bahasa tubuh;
- deskripsi visual, latar, kamera, gerakan animasi, transisi, dan prompt;
- musik, efek suara, subtitle, catatan editing, sumber, atau komentar penulis.

Gunakan paragraf dan tanda baca sewajarnya. Tanda baca menjadi satu-satunya petunjuk jeda yang boleh tertinggal dalam file ini. Jika generator memerlukan arahan suara, simpan di dokumen audio terpisah, bukan di file voice.

## Gaya tutur wajib

- Tulis seolah-olah seseorang sedang berbicara langsung kepada pendengarnya, bukan membacakan artikel, laporan, atau materi presentasi.
- Gunakan bahasa Indonesia yang alami, jelas, ringkas, dan mudah dipahami hanya melalui suara.
- Perlakukan penonton sebagai lawan bicara. Gunakan pertanyaan, sapaan, tanggapan, atau transisi percakapan jika memang sesuai.
- Variasikan panjang kalimat dan ritme. Hindari kalimat panjang yang sulit diucapkan dalam satu tarikan napas.
- Gunakan kata penghubung seperti "nah", "tapi", "jadi", atau "ternyata" seperlunya; jangan menjadikannya pola wajib.
- Jangan memaksakan bahasa gaul, dramatisasi, pertanyaan retoris, atau CTA.
- Hindari gaya ensiklopedia, makalah, laporan, berita formal, dan tulisan yang hanya dipindahkan menjadi voice-over.
- Pertahankan maksud, sudut pandang, karakter pembicara, dan fakta. Jangan menambahkan informasi tanpa dasar.

## Alur kerja

1. Pahami topik, tujuan, audiens, pesan utama, gaya, dan durasi yang diminta.
2. Jika ada klaim faktual, gunakan skill verifikasi fakta dan sumber sebelum memfinalkan ucapan.
3. Susun hook, pengembangan, dan penutup sebagai percakapan alami.
4. Periksa setiap kalimat dari sudut pandang pendengar yang hanya mendengar suara.
5. Pastikan kalimat nyaman diucapkan, tidak ambigu, dan tidak berpotensi salah dibaca TTS.
6. Perkirakan durasi berdasarkan jumlah kata, kecepatan bicara, dan jeda alami.
7. Hapus semua metadata dan arahan produksi dari hasil file voice.
8. Sinkronkan file `arahan-video.md` bila naskah yang sudah memiliki arahan visual mengalami perubahan.

## Format hasil

Saat membuat atau memperbarui `naskah-voice.md`:
- Tulis hanya ucapan final, dalam urutan pengucapan.
- Pisahkan paragraf hanya untuk pergantian gagasan atau jeda alami.
- Jangan gunakan heading Markdown, daftar, tabel, timestamp, atau label adegan.
- Jangan menambahkan catatan sebelum atau sesudah naskah di dalam file.

Penjelasan perubahan, bila diminta, disampaikan di luar file.

## Pemeriksaan akhir

- Seluruh isi file benar-benar akan diucapkan.
- Tidak ada instruksi visual atau produksi.
- Tidak ada label, judul, metadata, timestamp, atau catatan.
- Gaya terdengar alami saat diucapkan, bukan seperti membaca artikel.
- Semua klaim faktual telah diperiksa sesuai skill verifikasi.
- Kalimat tidak bertentangan dengan sumber dan tidak melebihi bukti.
- Naskah sesuai durasi dan mudah dipahami tanpa melihat teks.
