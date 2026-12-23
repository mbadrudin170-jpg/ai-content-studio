---
name: audio-voice-over
description: Wajib dibaca saat menyiapkan, memeriksa, atau merevisi arahan audio dan tag TTS untuk voice-over video panjang/pendek, termasuk pemilihan tag ElevenLabs/Gemini, penempatan inline, dan sinkronisasi dengan naskah voice.
---

# Skill Audio Voice-Over

## Tujuan

Menyiapkan materi audio yang mudah diproses di generator TTS dan aman dipakai untuk video panjang maupun pendek: teks ucapan tetap sama dengan naskah final, tag hanya dari daftar resmi dan model yang tepat, serta penempatannya tidak mengubah isi atau membuat audio terasa dramatis tanpa alasan.

## Peran AI

Bertindak sebagai penghubung antara naskah final, daftar tag resmi, dan generator audio. Jangan menulis ulang naskah; jangan mengarang tag; jangan mencampur format tag model berbeda dalam satu voice tanpa pemisahan yang jelas.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- menyusun, memindahkan, atau memeriksa arahan voice di `arahan-voice/` untuk video panjang/pendek dan situs/AI tool tertentu;
- memeriksa atau merevisi tag ekspresi, vokalisasi, delivery, karakter, atau efek suara pada naskah/voice-over;
- memilih tag untuk ElevenLabs atau Gemini TTS;
- memastikan tag tidak masuk ke `naskah-voice.md`;
- memeriksa sinkronisasi audio dengan visual/aksi.

## Sumber dan batas file

- `naskah-voice.md` adalah sumber kebenaran kata-kata yang diucapkan. File ini hanya teks ucapan final tanpa label karakter, model suara, tag audio, timestamp, atau arahan produksi.
- `arahan-voice/` adalah tempat arahan voice per situs/AI tool. Setiap file memuat teks ucapan dan tag yang sesuai tool; root topik bukan tempat arahan utama.
- `arahan-video.md` tetap sumber arahan visual.
- Daftar tag resmi ada di folder `tag/`: `tag/tag_elevenLabs.md` dan `tag/tag_google.md`. Baca seluruh isi keduanya pada sesi kerja saat ini sebelum menyusun, memeriksa, atau mengubah file di `arahan-voice/`. Jangan mengandalkan ingatan, ringkasan, atau daftar tag dari percakapan sebelumnya.
- Simpan audio hasil generate dan seluruh media di luar repository.

Catatan: jangan memakai referensi `tag_voice.md` di root; file itu sudah tidak ada dan bukan sumber resmi.

## Format file arahan voice

Gunakan format konsisten dan mudah disalin:

```md
# Arahan Audio

[softly] Halo. Ada hari yang selalu diingat oleh bangsa Indonesia.

[slowly] Tapi sebelum tanggal itu tiba, situasi sangat tegang.
```

Teks ucapan pada setiap bagian harus cocok dengan bagian terkait di `naskah-voice.md`. Tag audio adalah satu-satunya tambahan yang ditempel inline pada teks di file arahan voice; jangan menyalinnya ke `naskah-voice.md`.

## Penempatan, tool, dan format

- Arahan voice wajib disimpan di `<topik>/arahan-voice/`, bukan di root topik.
- Buat satu file per situs/AI tool: `arahan-audio-<tool>.md`, mis. `arahan-audio-google-ai-studio.md` atau `arahan-audio-elevenlabs.md`.
- Setiap file memuat header yang menyebut situs/alat, model, format tag, dan naskah yang dihubungkan. Jangan menganggap satu file berlaku untuk semua tool.
- Jangan menggabungkan dua situs/AI tool dalam satu file atau satu voice. Kalau proyek memakai beberapa tool, buat file terpisah di folder yang sama.
- `arahan-audio.md` di root topik bukan tempat arahan utama. Bila ada file lama, pindahkan ke `arahan-voice/`, beri nama sesuai tool, dan perbarui referensi. Jangan biarkan dua salinan arahan hidup bersamaan.
- Format tag mengikuti tool: ElevenLabs memakai tag inline `[...]`; Gemini/Gemini AI Studio memakai tag inline `<...>` dan `speechMetadata.style`. Jangan menukar format antar tool.
- Contoh format di atas bergaya ElevenLabs; untuk Gemini gunakan `<...>`/style.
- Jika situs/AI tool tidak jelas, tanyakan ke pengguna sebelum generate; jangan menebak.

## Aturan penempatan tag

- Tempel tag tepat sebelum kata atau bagian ucapan yang dipengaruhinya, misalnya: `[angry] Jangan lakukan itu!`
- Jangan menaruh tag sebagai metadata terpisah di atas dialog.
- Tag tidak wajib ada pada setiap kalimat. Gunakan hanya ketika ekspresi, vokalisasi, delivery, karakter suara, atau efek suara memang diperlukan.
- Jika ekspresi berubah di tengah dialog, letakkan tag baru tepat sebelum bagian yang berubah.
- Jika beberapa tag diperlukan pada bagian yang sama, tulis berurutan sebelum bagian ucapan tersebut dan pastikan tidak saling bertentangan.
- Tag berlaku untuk bagian yang dituju. Ulangi tag ketika bagian berikutnya perlu mempertahankan efek yang sama tetapi generator tidak menjamin efek sebelumnya berlanjut.
- Jangan menambahkan tag hanya untuk membuat dialog terdengar dramatis. Ekspresi harus sesuai konteks, karakter, dan maksud kalimat.
- Jangan membaca nama pembicara, nomor segmen, atau instruksi pemilihan suara sebagai dialog.
- Gunakan hanya tag yang tercantum di file `tag/` yang sesuai dengan model generator. Jangan membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.

## Model dan kelompok tag

### Model

- ElevenLabs: rujuk `tag/tag_elevenLabs.md`.
- Gemini TTS: rujuk `tag/tag_google.md`.
- Pastikan tag sesuai model yang digunakan. Jangan mencampur tag ElevenLabs dan Gemini dalam satu file/voice tanpa pemisahan model yang jelas. Jika ada beberapa voice/model dalam satu proyek, beri pemisahan atau bahas secara eksplisit di catatan produksi.

Kelompok tag yang tersedia mengikuti daftar resmi di folder `tag/`; umumnya mencakup:

- Emotion
- Vocalizations
- Delivery
- Character
- Sound effects

Jangan mengasumsikan tag yang tidak tercantum didukung generator. Contohnya, jangan menggunakan `[curious]` jika tag itu tidak tersedia di file model yang dipakai.

## Menentukan tag secara tepat

- **Emotion:** gunakan untuk emosi yang terdengar jelas pada bagian ucapan.
- **Vocalizations:** gunakan hanya jika karakter benar-benar melakukan vokalisasi seperti tertawa, batuk, atau menghela napas.
- **Delivery:** gunakan untuk cara menyampaikan ucapan, seperti berbisik atau berbicara perlahan.
- **Character:** gunakan bila memang diperlukan perubahan karakteristik suara yang didukung generator.
- **Sound effects:** gunakan hanya bila efek tersebut memang perlu dihasilkan oleh generator audio. Jika efek lebih tepat dibuat terpisah saat editing, catat sebagai arahan efek dan jangan campurkan ke teks dialog.

Jangan menambahkan vokalisasi atau efek suara yang tidak sesuai adegan. Jangan menggunakan tag suara karakter untuk mengganti pemilihan model suara pembicara.

## Google AI Studio / Gemini

- Jika pengguna memakai Google AI Studio/Gemini TTS, gunakan file `arahan-voice/arahan-audio-google-ai-studio.md` (atau nama tool lain yang sesuai) dan jangan mencampurnya dengan file ElevenLabs.
- Sumber: `naskah-voice.md` untuk kata; `tag/tag_google.md` untuk sintaks/style Gemini; `arahan-video.md` untuk urutan/sinkron; `naskah-voice` untuk pengucapan. Jangan menyalin daftar tag Gemini ke skill.
- Satu voice per video; style per turn singkat; pisah turn bila style/emosi berubah; uji transkrip tanpa style dulu; tambahkan `<short pause>`/`<long pause>` hanya di jeda alami; teks verbatim tanpa label/timestamp; musik/SFX di editing.
- Keluaran: transkrip + tag opsional, tabel style per turn, contoh JSON hanya bila API, catatan pengucapan, dan catatan bahwa nama model/voice/field perlu dicek di antarmuka AI Studio.
- Gate: urutan voice mengikuti naskah dan cocok dengan adegan di `arahan-video.md`; generate hanya setelah audit `LULUS`; setelah generate sinkronkan dan periksa potongan/tumpang tindih.

## Prosedur penyusunan

1. Tentukan situs/AI tool target, buat/pilih file di `arahan-voice/` dengan nama `arahan-audio-<tool>.md`, dan baca seluruh file daftar tag yang sesuai (`tag_elevenLabs.md` atau `tag_google.md`).
2. Baca naskah voice final secara lengkap.
3. Tentukan apakah bagian tersebut membutuhkan tag dan untuk tool itu. Jika ya, tempelkan tag langsung sebelum bagian ucapan di file `arahan-voice/` yang benar.
4. Salin kata-kata dari naskah tanpa mengubah, menambah, atau menghilangkan isi.
5. Periksa kembali urutan, kelengkapan, model, dan ejaan tag.
6. Setelah audio digenerate, susun sesuai urutan, atur jeda, lalu sinkronkan dengan visual.

## Pemeriksaan mutu

- Kata-kata dialog sama dengan naskah voice; tag tidak mengubah isi ucapan.
- Semua tag berasal dari file model yang benar dan ditempel tepat sebelum bagian yang dipengaruhi.
- File arahan ada di `arahan-voice/`, nama/header menyebut situs/AI tool, dan hanya satu tool per file.
- Format tag sesuai tool (`[...]` untuk ElevenLabs, `<...>`/style untuk Gemini); tidak ada campuran format.
- Tidak ada tag yang dibuat-buat, dipakai tanpa alasan, atau mencampur model tanpa pemisahan.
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

- Menaruh tag di `naskah-voice.md`.
- Menyimpan arahan voice di root topik, menggabungkan dua situs/tool dalam satu file, atau tidak menyebut tool di nama/header.
- Membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.
- Memakai format tag tool lain (`[...]` untuk Gemini atau `<...>` untuk ElevenLabs).
- Memakai tag dari model yang tidak dipakai atau mencampur ElevenLabs/Gemini tanpa pemisahan.
- Menambah tag hanya agar dialog terdengar dramatis.
- Memasukkan efek suara yang sebenarnya lebih tepat dibuat di editing ke dalam teks dialog.
- Menggunakan tag suara karakter untuk mengganti pemilihan model suara pembicara.
- Lupa membaca seluruh file `tag/` sebelum menulis tag.
- Mengandalkan `tag_voice.md` yang sudah tidak ada.
- Membiarkan tag mengubah kata-kata naskah atau membuat audio tumpang tindih/potongan.