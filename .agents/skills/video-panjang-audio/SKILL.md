---
name: video-panjang-audio
description: Gunakan saat menyiapkan tag ekspresi TTS, voice-over, dan arahan audio video panjang.
---

# Skill Audio Video Panjang

## Tujuan

Menyiapkan materi audio yang mudah diproses di generator TTS dengan menempelkan tag ekspresi pada teks ucapan.

## Sumber dan batas file

- `naskah-voice.md` adalah sumber kebenaran kata-kata yang diucapkan. File ini hanya berisi teks ucapan final tanpa label karakter, model suara, tag audio, timestamp, atau arahan produksi.
- `arahan-audio.md` adalah panduan kerja untuk proses generate audio. File ini memuat teks ucapan dan tag audio yang ditempel langsung pada ucapan.
- `arahan-video.md` tetap menjadi sumber arahan visual.
- Simpan audio hasil generate dan seluruh media di luar repository.

## Format arahan-audio.md

Gunakan format yang konsisten dan mudah disalin:

```md
# Arahan Audio

[softly] Halo. Ada hari yang selalu diingat oleh bangsa Indonesia.

[slowly] Tapi sebelum tanggal itu tiba, situasi sangat tegang.
```

Teks ucapan pada setiap bagian harus cocok dengan bagian terkait di `naskah-voice.md`. Tag audio merupakan satu-satunya tambahan yang ditempel inline pada teks di `arahan-audio.md`; jangan menyalinnya ke `naskah-voice.md`.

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
3. Tentukan apakah bagian tersebut membutuhkan tag. Jika ya, tempelkan tag langsung sebelum bagian ucapan.
4. Salin kata-kata dari naskah tanpa mengubah, menambah, atau menghilangkan isi.
5. Periksa kembali urutan, kelengkapan, dan ejaan tag.
6. Setelah audio digenerate, susun sesuai urutan, atur jeda, lalu sinkronkan dengan visual.

## Pemeriksaan mutu

- Kata-kata dialog sama dengan naskah voice; tag tidak mengubah isi ucapan.
- Semua tag berasal dari `tag_voice.md` dan ditempel tepat sebelum bagian yang dipengaruhi.
- Tidak ada tag yang dibuat-buat atau digunakan tanpa alasan.
- Audio tidak terpotong, tidak tumpang tindih, dan sinkron dengan aksi/ekspresi visual.
- Musik dan efek suara tidak menutupi dialog.
