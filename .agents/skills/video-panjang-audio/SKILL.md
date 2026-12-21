---
name: video-panjang-audio
description: Gunakan saat menyiapkan dialog multi-karakter, pemilihan suara manual per kalimat, tag ekspresi TTS, voice-over, dan arahan audio video panjang.
---

# Skill Audio Video Panjang

## Tujuan

Menyiapkan materi audio yang mudah diproses di generator TTS, terutama ketika satu video memiliki beberapa karakter dan aplikasi mengharuskan pengguna memilih model suara secara manual untuk setiap kalimat atau segmen.

## Sumber dan batas file

- `naskah-voice.md` adalah sumber kebenaran kata-kata yang diucapkan. File ini hanya berisi teks ucapan final tanpa label karakter, model suara, tag audio, timestamp, atau arahan produksi.
- `arahan-audio.md` adalah panduan kerja untuk proses generate audio. File ini memuat urutan segmen, pembicara, instruksi pemilihan model suara, dan tag yang ditempel langsung pada ucapan.
- `arahan-video.md` tetap menjadi sumber arahan visual.
- Simpan audio hasil generate dan seluruh media di luar repository.

## Identitas pembicara dan pemilihan suara

1. Tetapkan daftar karakter/pembicara dan ciri suara yang diinginkan sebelum menyusun arahan audio.
2. Setiap kalimat atau segmen dialog harus mencantumkan nama pembicara.
3. Jika aplikasi mengharuskan pemilihan model suara secara manual untuk setiap kalimat, tulis instruksi **PILIH MODEL SUARA MANUAL** pada setiap segmen. Jangan mengklaim aplikasi dapat mengingat atau memetakan suara otomatis.
4. Pilih model suara yang sama untuk karakter yang sama pada seluruh kemunculannya, sejauh aplikasi menyediakan pilihan tersebut.
5. Narator juga diperlakukan sebagai pembicara tersendiri.
6. Jangan menggabungkan dialog dari dua pembicara dalam satu segmen TTS.
7. Pertahankan urutan dialog sesuai naskah. Tandai jeda hanya jika diperlukan untuk ritme percakapan atau sinkronisasi.

## Format arahan-audio.md

Gunakan format yang konsisten dan mudah disalin:

```md
# Arahan Audio

## Daftar pembicara
- **Narator:** suara dewasa, tenang, informatif.
- **Pak Budi:** suara laki-laki paruh baya, santai, logat Jawa ringan.
- **Andi:** suara laki-laki muda, energik, bahasa Indonesia sehari-hari.

## Segmen 001
**Pembicara:** Narator
**Model suara:** PILIH MANUAL

Pernahkah kamu berpikir bagaimana sebuah perusahaan mendapatkan modal?

## Segmen 002
**Pembicara:** Pak Budi
**Model suara:** PILIH MANUAL

[weak] Oke, sekarang saya mulai paham.

## Segmen 003
**Pembicara:** Andi
**Model suara:** PILIH MANUAL

[excited] Betul, Pak! Ada hal menarik yang perlu Bapak ketahui.
```

Teks ucapan pada setiap segmen harus cocok dengan bagian terkait di `naskah-voice.md`. Label pembicara dan instruksi model suara adalah metadata arahan, bukan bagian dari teks yang dibacakan. Tag audio merupakan satu-satunya tambahan yang ditempel inline pada teks segmen di `arahan-audio.md`; jangan menyalinnya ke `naskah-voice.md`.

## Aturan penempatan tag

Daftar tag resmi proyek berada di `tag_voice.md` pada root repository. **Sebelum menyusun, memeriksa, atau mengubah `arahan-audio.md`, wajib baca seluruh isi `tag_voice.md` terlebih dahulu pada sesi kerja saat ini.** Jangan mengandalkan ingatan, ringkasan, atau daftar tag dari percakapan sebelumnya. Gunakan hanya tag yang tercantum di file tersebut. Jangan membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.

- Tempel tag tepat sebelum kata atau bagian ucapan yang dipengaruhinya, misalnya: `[angry] Jangan lakukan itu!`
- Jangan menaruh tag sebagai metadata terpisah di atas dialog.
- Tag tidak wajib ada pada setiap kalimat. Gunakan hanya ketika ekspresi, vokalisasi, delivery, karakter suara, atau efek suara memang diperlukan.
- Jika ekspresi berubah di tengah dialog, letakkan tag baru tepat sebelum bagian yang berubah.
- Jika beberapa tag diperlukan pada bagian yang sama, tulis berurutan sebelum bagian ucapan tersebut dan pastikan tidak saling bertentangan.
- Tag berlaku untuk bagian yang dituju. Ulangi tag ketika bagian berikutnya perlu mempertahankan efek yang sama tetapi generator tidak menjamin efek sebelumnya berlanjut.
- Jangan menambahkan tag hanya untuk membuat dialog terdengar dramatis. Ekspresi harus sesuai konteks, karakter, dan maksud kalimat.
- Jangan membaca nama pembicara, nomor segmen, atau instruksi pemilihan suara sebagai dialog.

## Kelompok tag yang tersedia

Daftar lengkap dan ejaan tag harus selalu dirujuk dari `tag_voice.md` di root repository. Baca file tersebut secara lengkap sebelum menyusun arahan audio. Kelompoknya:
- Emotion
- Vocalizations
- Delivery
- Character
- Sound effects

Jangan mengasumsikan tag yang tidak tercantum didukung oleh generator. Contohnya, jangan menggunakan `[curious]` jika tag itu tidak tersedia di `tag_voice.md`.

## Menentukan tag secara tepat

- **Emotion:** gunakan untuk emosi yang terdengar jelas pada bagian ucapan.
- **Vocalizations:** gunakan hanya jika karakter benar-benar melakukan vokalisasi seperti tertawa, batuk, atau menghela napas.
- **Delivery:** gunakan untuk cara menyampaikan ucapan, seperti berbisik atau berbicara perlahan.
- **Character:** gunakan bila memang diperlukan perubahan karakteristik suara yang didukung generator.
- **Sound effects:** gunakan hanya bila efek tersebut memang perlu dihasilkan oleh generator audio. Jika efek lebih tepat dibuat terpisah saat editing, catat sebagai arahan efek dan jangan campurkan ke teks dialog.

Jangan menambahkan vokalisasi atau efek suara yang tidak sesuai adegan. Jangan menggunakan tag suara karakter untuk mengganti pemilihan model suara pembicara.

## Prosedur penyusunan

1. Baca seluruh `tag_voice.md` di root repository dan pastikan daftar tag yang tersedia.
2. Baca naskah voice final secara lengkap.
3. Identifikasi seluruh pembicara dan pecah dialog berdasarkan pergantian pembicara serta kebutuhan pemrosesan TTS.
4. Buat satu segmen per kalimat sebagai default jika aplikasi meminta pemilihan model suara per kalimat. Gabungkan kalimat hanya jika aplikasi dan alur kerja mendukungnya tanpa menghilangkan kontrol suara.
5. Cantumkan pembicara dan instruksi pemilihan suara manual pada setiap segmen.
6. Tentukan apakah bagian tersebut membutuhkan tag. Jika ya, tempelkan tag langsung sebelum bagian ucapan.
7. Salin kata-kata dari naskah tanpa mengubah, menambah, atau menghilangkan isi.
8. Periksa kembali urutan, kelengkapan, ejaan tag, dan konsistensi pembicara.
9. Setelah audio digenerate, susun sesuai urutan segmen, atur jeda, lalu sinkronkan dengan visual.

## Pemeriksaan mutu

- Semua dialog memiliki pembicara yang jelas.
- Setiap segmen memiliki instruksi pemilihan model suara manual jika aplikasi memerlukannya.
- Karakter yang sama menggunakan model suara yang konsisten.
- Kata-kata dialog sama dengan naskah voice; tag tidak mengubah isi ucapan.
- Semua tag berasal dari `tag_voice.md` dan ditempel tepat sebelum bagian yang dipengaruhi.
- Tidak ada tag yang dibuat-buat atau digunakan tanpa alasan.
- Pergantian pembicara, jeda, dan urutan dialog jelas.
- Audio tidak terpotong, tidak tumpang tindih, dan sinkron dengan aksi/ekspresi visual.
- Musik dan efek suara tidak menutupi dialog.
