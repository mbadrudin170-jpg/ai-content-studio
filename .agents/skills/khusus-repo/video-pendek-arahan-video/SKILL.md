---
name: video-pendek-arahan-video
description: Wajib digunakan saat menyusun storyboard, arahan visual, animasi, serta arahan musik, ambience, SFX, sinkronisasi, dan mixing per adegan video pendek (Shorts/Reels/TikTok).
metadata:
  scope: khusus-repo
  category: video-production
---

## Model rujukan: video_panjang/ibnbattuta

Folder `video_panjang/ibnbattuta/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (tidak hanya video pendek, melainkan semua topik di dalamnya, termasuk `kertas`, `gajah-mada`, dan topik yang akan ditambahkan). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `video_panjang/ibnbattuta/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, subtitle);
- `naskah-voice.md` — sumber kebenaran semua ucapan, teks murni tanpa judul/heading/metadata/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL` (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan).

Topik yang sudah ada (`kertas`, `gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `video_panjang/ibnbattuta/`.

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
- Sebelum membuat/mengedit arahan, baca `referensi_github/` sebagai referensi sesuai `arahan-video-konsisten`; jangan menyalin kode/naskah mentah.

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

### Pedoman Retensi Penonton untuk Video Pendek

- **Hook 3 detik pertama:** Frame pertama dan teks pembuka harus langsung menunjukkan konteks dan manfaat. Jangan memulai dengan salam atau pengantar panjang.
- **Hasil dulu, proses setelahnya:** Tunjukkan hasil atau cuplikan akhir yang menarik sebelum membahas konteks, sehingga penonton punya alasan bertahan.
- **Janji spesifik dan realistis:** Sampaikan satu kalimat janji yang spesifik dalam pembuka, lalu tambahkan konteks setelah penonton bertahan beberapa detik.
- **Pattern interrupt:** Ganti sudut kamera, tambah teks layar, atau gunakan B-roll setiap 30–45 detik untuk mencegah rasa bosan.
- **Loop halus:** Akhiri dengan pertanyaan yang dijawab di detik pertama, atau tutup dengan preview yang muncul lagi di pembuka, agar replay naik secara natural.
- **Penutup singkat:** Rangkuman singkat dengan satu ajakan yang jelas. Hindari penutup terlalu lama yang membuat penonton keluar sebelum video selesai.
- **Ajakan interaksi di akhir:** Akhiri video dengan pertanyaan ringan yang relevan bagi penonton (misalnya, "Mitos apa lagi yang ingin dibahas fakta ilmiahnya?") untuk memicu komentar dan diskusi. Hindari akhiri hanya dengan catatan keamanan atau kesimpulan tanpa dorongan interaksi.
- **Durasi ideal Shorts:** Untuk video pendek edukasi, targetkan 30–60 detik. Jangan memaksa durasi melewati 60 detik jika materi inti sudah disampaikan; durasi terlalu panjang membuat penonton cenderung berhenti setelah mendapatkan informasi yang dibutuhkan.
- **Jembatan penasaran sebelum topik beralih:** Sebelum berpindah topik (misalnya dari "apa itu angklung" ke "sejarah/Dewi Sri"), sampaikan kalimat pemicu rasa ingin tahu terlebih dahulu di detik 20–25. Jangan langsung berganti topik tanpa jembatan, karena penonton yang merasa sudah mendapat inti informasi akan berhenti menonton saat topik berubah.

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

## SFX yang terikat langsung pada ucapan narator

Jika sound effect harus muncul tepat ketika narator mengucapkan kata atau frasa tertentu, arahan pemicunya wajib dicantumkan di `arahan-video.md` pada adegan terkait. Salin kutipan voice persis, lalu tandai kata/frasa pemicu, posisi suara (misalnya tepat setelah kata "terjatuh"), karakter suara, durasi/jeda, dan hubungan dengan aksi. Ketepatan terhadap ucapan adalah bagian dari sinkronisasi storyboard, bukan keputusan bebas saat editing.

`arahan-animasi.md` boleh menjelaskan realisasi teknis SFX tersebut—misalnya sumber/jenis aset suara, durasi final, fade, level, dan mixing—dengan merujuk pemicu di `arahan-video.md`; jangan menetapkan ulang atau menggeser titik pemicunya. Tulisan efek suara di layar (misalnya "GUPLAKK!"), gerakan tambahan, getaran kamera, atau efek visual pendukung bersifat opsional. Sound effect wajib tidak otomatis mewajibkan teks atau animasi tambahan.

## Arahan animasi dan audio per adegan

Setelah arahan visual utama selesai, susun atau perbarui `arahan-animasi.md` sebagai dokumen pelengkap. Dokumen ini tidak mengulang storyboard, prompt, komposisi, kamera, atau detail visual yang sudah ada di `arahan-video.md`. Isinya menjelaskan perilaku gerak objek dan rancangan audio pendukung yang tidak mengubah pemicu SFX terikat narasi. `arahan-animasi.md` disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan. Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal atau horizontal) agar Claude tahu orientasi yang harus dibuat.

- **Musik latar:** genre/karakter, suasana, tempo, intensitas, titik mulai/berhenti, dan transisi. Gunakan secukupnya agar hook dan pesan utama tetap menonjol.
- **Ambience:** suara lingkungan yang relevan, seperti angin, hujan, air, kendaraan, atau keramaian; tentukan intensitas dan durasinya.
- **Efek suara (SFX) umum:** suara yang mengikuti aksi/peristiwa tanpa pemicu kata narator yang harus presisi, misalnya langkah, daun jatuh, atau gerakan benda. SFX yang harus muncul tepat pada kata/frasa narator ditentukan di `arahan-video.md`; di sini hanya jelaskan realisasi teknisnya.
- **Sinkronisasi:** catat posisi mulai, durasi, titik puncak, berhenti/fade, dan hubungan dengan gerak visual untuk musik, ambience, dan SFX umum. Untuk SFX terikat narasi, ikuti pemicu persis di `arahan-video.md`; jangan menggeser titik pemicunya. Gunakan penanda relatif adegan bila timestamp final belum tersedia.
- **Mixing:** atur prioritas narasi di atas musik, ambience, dan SFX; pastikan elemen pendukung tidak menutupi kata-kata atau mengganggu pacing.

Arahan audio ini adalah rencana produksi/editing, bukan teks TTS dan tidak boleh mengubah naskah. Jangan memaksakan musik atau efek pada setiap adegan; tulis tidak diperlukan bila memang tidak ada kebutuhan. Untuk Shorts, setiap elemen audio harus mendukung satu pesan utama dan tidak memperlambat hook.

## Fakta dan rekonstruksi

Visual yang menggambarkan fakta harus sesuai sumber dan konteks. Jangan menciptakan detail spesifik yang tidak diketahui, terutama untuk peristiwa nyata, tokoh, lokasi, atau data. Jika menggunakan rekonstruksi atau ilustrasi, beri penanda yang sesuai agar tidak dianggap rekaman dokumenter asli.

Grafik dan diagram harus menggunakan angka serta label yang telah diverifikasi. Jangan mengarang angka untuk mengisi visual.

## Format file

Gunakan struktur yang memudahkan produksi dan pencarian:

```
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
```

Ulangi sesuai kebutuhan. Gunakan nomor bagian/adegan/shot yang konsisten.

## Pemeriksaan sinkronisasi

Pemeriksaan mandiri pada tahap pembuatan arahan bukan pengganti tahap 3, yaitu audit keselarasan terpisah terhadap kedua file sebelum generate.

- Seluruh kutipan cocok persis dengan file voice.
- Semua bagian narasi memiliki cakupan visual yang cukup.
- SFX yang wajib tepat mengikuti ucapan memiliki kata/frasa pemicu eksplisit di `arahan-video.md`.
- Teks efek suara dan animasi tambahan diperlakukan sebagai pilihan terpisah, bukan kewajiban otomatis.
- Tidak ada narasi baru yang hanya muncul di arahan video.
- Timing memberi ruang bagi ucapan dan jeda.
- Visual tidak mengandung klaim atau detail yang tidak didukung.
- Karakter, lokasi, properti, dan gaya konsisten.
- Ritme dan variasi visual sesuai durasi pendek.
- Transisi antarbabak tidak membingungkan.
- Prompt sesuai kemampuan generator dan tidak mengarang parameter.

## Batas repository

File ini hanya berisi teks arahan dan prompt. Simpan semua hasil gambar, audio, animasi, dan render secara lokal di luar repository.