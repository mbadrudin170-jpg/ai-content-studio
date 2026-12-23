---
name: audio-voice-over
description: Wajib dibaca saat menyusun, memeriksa, atau merevisi file siap-generate di `arahan-voice/` untuk voice-over video panjang/pendek; file berisi narasi final dan tag TTS resmi inline saja, narasi harus identik dengan `naskah-voice.md`, dan dokumentasi tag tetap di `tag/`.
---

# Skill Audio Voice-Over

## Tujuan

File di dalam `arahan-voice/` adalah **naskah final yang langsung diberikan kepada generator TTS**, bukan dokumen panduan kerja. Seluruh isi file harus dapat disalin dan dibuka langsung di generator tanpa membersihkan heading, metadata, atau instruksi. File tersebut hanya boleh berisi kata-kata narasi yang diucapkan dan tag TTS resmi yang didukung provider, bila memang diperlukan.

`naskah-voice.md` adalah sumber utama narasi dan hanya berisi kata-kata yang diucapkan. File provider tidak boleh mengubah, meringkas, menambah, atau menghilangkan narasi. Folder `tag/` hanya dokumen referensi tag resmi; dokumentasi itu tidak boleh disalin ke file siap-generate.

## Peran AI

Bertindak sebagai penghubung antara naskah final, dokumentasi tag resmi provider, dan generator TTS. Jangan menulis ulang naskah; jangan mengarang tag; jangan mencampur format atau tag antarprovider; jangan memasukkan heading, metadata, instruksi, contoh, JSON, atau arahan non-narasi ke file yang akan diproses sebagai suara.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- menyusun, memindahkan, atau memeriksa file di `arahan-voice/` untuk video panjang/pendek dan provider tertentu;
- memeriksa apakah narasi file cocok dengan `naskah-voice.md`;
- memeriksa atau merevisi tag TTS ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara;
- memastikan file siap-generate hanya berisi narasi dan tag resmi inline;
- memastikan tidak ada heading, metadata, instruksi pemilihan suara, atau catatan teknis di file tersebut;
- memeriksa sinkronisasi audio dengan visual/aksi.

## Sumber dan batas file

- `naskah-voice.md`: sumber kebenaran kata-kata yang diucapkan. Hanya teks ucapan final; tanpa tag TTS, arahan suara, label pembicara, timestamp, heading, metadata, atau catatan produksi.
- `arahan-voice/arahan-audio-<provider>.md`: file TTS final siap tempel. Berisi seluruh narasi yang sama dengan `naskah-voice.md` ditambah tag TTS resmi inline bila diperlukan. Tidak boleh mengubah, meringkas, menambah, atau menghilangkan kata-kata narasi. Tidak boleh ada heading, judul, nama provider/model, instruksi pemilihan suara, penjelasan teknis, metadata, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh penggunaan, JSON/konfigurasi generator, arahan visual, musik, atau editing. File ini harus langsung bisa ditempel ke generator.
- `tag/`: dokumentasi referensi tag resmi masing-masing provider. Dokumentasi tag tidak boleh disalin ke file siap-generate. Jangan mencampur tag antarprovider.
- `arahan-video.md`: sumber arahan visual, bukan input TTS.
- `tag/tag_elevenLabs.md` dan `tag/tag_google.md`: baca seluruh isi keduanya pada sesi kerja saat ini sebelum menyusun, memeriksa, atau mengubah file di `arahan-voice/`. Jangan mengandalkan ingatan, ringkasan, atau daftar tag dari percakapan sebelumnya.
- Simpan audio hasil generate dan seluruh media di luar repository.

Catatan: jangan memakai referensi `tag_voice.md` di root; file itu sudah tidak ada dan bukan sumber resmi.

## Format file siap-generate

- Simpan satu file per provider/situs di `<topik>/arahan-voice/` dengan nama `arahan-audio-<provider>.md`, mis. `arahan-audio-google-ai-studio.md` atau `arahan-audio-elevenlabs.md`.
- Isi file adalah teks biasa: paragraf narasi, opsional tag inline. Jangan gunakan heading, blok kode, JSON, tabel, daftar tag, atau contoh.
- Jangan memasukkan judul, nama provider/model, instruksi pemilihan suara, gaya/voice, parameter, timestamp, nomor segmen, label pembicara, atau catatan produksi.
- Tag hanya ditempel tepat sebelum kata/frasa yang dipengaruhi. Tag tidak wajib ada pada setiap kalimat; gunakan hanya bila ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara memang diperlukan.
- Jika tidak ada tag yang diperlukan, cukup gunakan narasi polos.
- Seluruh isi file adalah input generator. Tidak ada bagian yang perlu dibaca sebagai instruksi atau dibersihkan lebih dulu.

## Pembagian tanggung jawab

- `naskah-voice.md`: sumber narasi; hanya kata-kata yang diucapkan; tanpa tag atau instruksi.
- `arahan-voice/arahan-audio-<provider>.md`: narasi final identik dengan naskah + tag resmi inline bila perlu; siap tempel ke provider tersebut.
- `tag/`: dokumentasi referensi tag resmi; bukan input generate.
- `arahan-video.md`: arahan visual; bukan input TTS.

## Aturan penempatan tag

- Tempel tag tepat sebelum kata atau bagian ucapan yang dipengaruhinya, misalnya `[angry] Jangan lakukan itu!`.
- Jangan menaruh tag sebagai metadata terpisah di atas dialog atau di heading.
- Tag tidak wajib ada pada setiap kalimat. Gunakan hanya ketika ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara memang diperlukan.
- Jika ekspresi berubah di tengah dialog, letakkan tag baru tepat sebelum bagian yang berubah.
- Jika beberapa tag diperlukan pada bagian yang sama, tulis berurutan sebelum bagian ucapan tersebut dan pastikan tidak saling bertentangan; ikuti format yang didukung provider.
- Tag berlaku untuk bagian yang dituju. Ulangi tag ketika bagian berikutnya perlu mempertahankan efek yang sama tetapi generator tidak menjamin efek sebelumnya berlanjut.
- Jangan menambahkan tag hanya untuk membuat dialog terdengar dramatis. Ekspresi harus sesuai konteks, karakter, dan maksud kalimat.
- Jangan membaca nama pembicara, nomor segmen, atau instruksi pemilihan suara sebagai dialog.
- Gunakan hanya tag yang tercantum di dokumentasi resmi `tag/` untuk provider tersebut. Jangan membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.
- Jika tag tidak didukung provider, jangan menggantinya dengan tag hasil karangan. Hapus tag atau gunakan narasi polos; tentukan format yang benar berdasarkan dokumentasi provider.

## Model dan format tag per provider

### ElevenLabs

- Rujuk `tag/tag_elevenLabs.md`.
- Format tag inline `[...]`; bukan format Gemini `<...>` atau style.
- Tag yang tersedia mencakup emosi, delivery/volume, pacing, reaksi manusia, aksen/karakter, efek suara, dan tag lama. Dokumentasi juga mengizinkan tag bahasa alami, tetapi tetap gunakan yang relevan dan didukung.
- Jangan memakai `<short pause>`, `<long pause>`, atau tag bertanda kurung sudut di file ElevenLabs; format tersebut bukan untuk ElevenLabs.

### Google AI Studio / Gemini

- Rujuk `tag/tag_google.md`.
- Format tag inline `<...>` untuk event point-in-time; `speechMetadata.style` adalah pengaturan level-turn di API, bukan bagian dari teks narasi. File siap-generate hanya berisi narasi + tag inline; style/pemilihan voice/parameter API tidak dimasukkan ke file ini.
- `<short pause>` dan `<long pause>` adalah tag jeda resmi untuk Gemini; jangan menganggapnya otomatis tersedia untuk provider lain.
- Jangan memakai tag `[...]` ElevenLabs di file Gemini.

### Umum

- Pastikan tag sesuai provider yang dipakai. Jangan mencampur tag ElevenLabs dan Gemini dalam satu file/voice.
- Jika provider/situs tidak jelas, tanyakan ke pengguna sebelum generate; jangan menebak.
- Dokumentasi teknis, panduan penggunaan tag, dan contoh tetap di `tag/` atau skill ini, bukan di file siap-generate.

## Menentukan tag secara tepat

- **Emosi:** gunakan untuk emosi yang terdengar jelas pada bagian ucapan.
- **Vocalizations:** gunakan hanya jika karakter benar-benar melakukan vokalisasi seperti tertawa, batuk, atau menghela napas.
- **Delivery:** gunakan untuk cara menyampaikan ucapan, seperti berbisik atau berbicara perlahan.
- **Pacing:** gunakan untuk jeda/tempo, sesuai daftar tag provider.
- **Character:** gunakan bila memang diperlukan perubahan karakteristik suara yang didukung generator.
- **Sound effects:** gunakan hanya bila efek tersebut memang perlu dihasilkan oleh generator audio. Jika efek lebih tepat dibuat terpisah saat editing, catat sebagai arahan efek di dokumen produksi, jangan campurkan ke file siap-generate.

Jangan menambahkan vokalisasi atau efek suara yang tidak sesuai adegan. Jangan menggunakan tag suara karakter untuk mengganti pemilihan model suara pembicara.

## Prosedur penyusunan dan audit

1. Tentukan provider target dan pilih file yang ada di `arahan-voice/` dengan nama `arahan-audio-<provider>.md`; jangan membuat file provider baru hanya untuk variasi. Baca seluruh file daftar tag resmi provider (`tag_elevenLabs.md` atau `tag_google.md`).
2. Baca `naskah-voice.md` final secara lengkap.
3. Petakan setiap paragraf naskah ke file provider. Pastikan urutan, jumlah paragraf, dan kata-kata sama.
4. Tambahkan hanya tag resmi inline yang benar-benar diperlukan untuk bagian yang dipengaruhi.
5. Hapus semua konten non-narasi/non-tag: heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, dan editing.
6. Periksa ulang bahwa file hanya berisi narasi dan tag; salin seluruh isinya dan pastikan dapat ditempel ke generator tanpa membersihkan apa pun.
7. Verifikasi setiap tag terhadap dokumentasi provider. Jika tag tidak didukung, hapus atau gunakan narasi polos; jangan menggantinya dengan tag karangan.
8. Setelah generate, periksa pengucapan, jeda, potongan, tumpang tindih, dan sinkronisasi dengan visual. Catatan teknis hasil pemeriksaan tetap di luar file siap-generate.

## Pemeriksaan mutu

- Narasi file identik dengan `naskah-voice.md`: kata, urutan, dan tanda baca sama; tag tidak dihitung sebagai narasi.
- Tidak ada heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing.
- Semua tag berasal dari dokumentasi resmi provider yang sesuai dan ditempel inline pada bagian yang dipengaruhi.
- Format tag benar untuk provider (`[...]` untuk ElevenLabs, `<...>` untuk Gemini); tidak ada campuran format atau tag antarprovider.
- File langsung siap ditempel ke generator; tidak ada bagian yang perlu dibersihkan atau dihapus.
- Dokumentasi teknis dan panduan penggunaan tag tetap di `tag/` atau skill ini.
- Audio tidak terpotong, tidak tumpang tindih, dan sinkron dengan aksi/ekspresi visual.
- Musik dan efek suara tidak menutupi dialog.

## Penerapan untuk video panjang dan pendek

- **Panjang:** pertimbangkan transisi antar bagian, variasi delivery, dan jeda agar pacing tidak monoton; tetap hanya gunakan tag yang perlu.
- **Pendek:** pacing lebih cepat; tag dibatasi pada yang benar-benar menegaskan pesan/hook/ekspresi. Jangan menambah tag atau audio hanya untuk mengisi durasi.
- Untuk kedua durasi, satu aksi/ekspresi per bagian ucapan lebih mudah dikelola daripada banyak tag berantai yang saling bersaing.

## Batas repository

- `arahan-voice/` dan `naskah-voice.md` adalah teks produksi; simpan di folder topik sesuai struktur repository.
- Audio hasil generate, musik, efek suara, dan video disimpan lokal di luar repository.
- Jangan menaruh media biner di repository dan jangan membuat folder `shorts/`.

## Gotchas

- Menaruh heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing di file `arahan-voice/`.
- Menaruh tag TTS di `naskah-voice.md`.
- Membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.
- Memakai tag dari provider yang tidak dipakai atau mencampur ElevenLabs/Gemini tanpa pemisahan.
- Menganggap `<short pause>` atau tag `<...>` otomatis tersedia di semua provider; memakai `[...]` di Gemini atau `<...>` di ElevenLabs.
- Menambah tag hanya agar dialog terdengar dramatis.
- Memasukkan efek suara yang sebenarnya lebih tepat dibuat di editing ke dalam file siap-generate.
- Mengandalkan `tag_voice.md` yang sudah tidak ada.
- Membiarkan tag mengubah kata-kata naskah atau membuat audio tumpang tindih/potongan.
- Menyimpan file TTS final di root topik atau menggabungkan dua provider dalam satu file.
- Menganggap keberadaan file arahan berarti audio sudah siap; generate tetap memerlukan gate dan verifikasi output.