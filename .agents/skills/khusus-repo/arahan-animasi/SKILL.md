---
name: arahan-animasi
description: Wajib digunakan saat menyusun storyboard, arahan visual, animasi, serta arahan musik, ambience, SFX, sinkronisasi, dan mixing per adegan video panjang.
metadata:
  scope: khusus-repo
  category: video-production
---

# Skill Arahan Visual Video Panjang

## Pola standar wajib

Folder `pola standar/generate-video/arahan-video.md` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — ejaan tokoh standar (Ibnu Battuta, Rihla, Ibn Juzayy), format YouTube long-form 16:9 + Shorts 9:16, safe zone UI YouTube, tag klaim `[FAKTA]` / `[KLAIM CATATAN]` / `[BELUM TERKONFIRMASI]`, larangan mengarang detail biografi, penanda `[ILUSTRASI AI]` untuk rekonstruksi;
- `naskah.md` — sumber kebenaran semua ucapan, gaya percakapan Bahasa Indonesia;
- `kerangka.md` — pembagian bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `generate-video/arahan-video.md` — panduan kontinuitas (karakter pada tiga usia, pakaian, lokasi, palet warna, bahasa kamera, visual abstrak, musik, ambience), struktur per adegan (kutipan voice persis, subjek dan aksi, ekspresi/bahasa tubuh, latar dan suasana, pencahayaan/warna, kamera/komposisi, gerakan animasi, transisi, prompt gambar/keyframe, prompt video, batasan), dan pemeriksaan sinkronisasi dengan status `LULUS`/`GAGAL`;
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, mixing.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Mengubah naskah voice final menjadi rencana visual yang dapat diproduksi, konsisten, dan menarik sepanjang durasi video panjang. Arahan harus membangun satu pengalaman visual yang utuh, bukan kumpulan adegan yang tidak saling terhubung.

## Ketergantungan naskah

- Mulai tahap arahan video hanya setelah `naskah.md` selesai direvisi dan ditandai `NASKAH_FINAL`.
- Baca `naskah.md` secara lengkap sebelum membuat arahan.
- File voice adalah sumber kebenaran semua kata yang diucapkan.
- Kutipan narasi harus disalin persis sebagai penanda sinkronisasi.
- Jangan menambahkan, mengubah, memparafrasekan, atau meringkas narasi.
- Jika voice berubah, sinkronkan kutipan dan timing terdampak. Jika visual berubah, jangan mengubah voice.
- Sebelum membuat/mengedit arahan, baca `referensi_github/` sebagai referensi sesuai `arahan-video`; jangan menyalin kode/naskah mentah.

Semua arahan video panjang harus:

- Menyalin kutipan voice persis dari `naskah.md` sebagai penanda sinkronisasi.
- Memuat panduan kontinuitas karakter, lokasi, properti, palet, gaya, dan transisi yang konsisten antar adegan.
- Memberikan batasan visual untuk setiap adegan (tidak menambahkan klaim atau detail yang tidak didukung naskah/riset).
- Menandai rekonstruksi/ilustrasi sebagai `[ILUSTRASI AI]`, bukan rekaman dokumenter asli.
- Melalui audit keselarasan tahap 3 dengan status `LULUS` sebelum generate.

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

### Pedoman Retensi Penonton untuk Video Panjang

- **Hook 10–30 detik pertama:** Mulai dengan visual yang langsung menunjukkan manfaat atau hasil utama. Jangan memulai dengan salam panjang, logo, atau pengantar tanpa nilai. Penonton memutuskan bertahan atau pergi dalam 10 detik pertama.
- **Pattern interrupt setiap 30–45 detik:** Ganti sudut kamera, tambah teks layar, B-roll, atau ubah pencahayaan agar otak penonton tetap terjaga dan tidak bosan di bagian tengah video.
- **Pacing padat di segmen tengah:** Hindari jeda panjang dan kalimat bertele-tele. Potong repetisi dan tambah bukti visual jika grafik retention turun tajam di tengah.
- **Janji judul/thumbnail terpenuhi di awal:** Isi yang dijanjikan judul dan thumbnail harus muncul dalam 20 detik pertama, jangan menunda ke menit kedua.
- **Penutup singkat dan loop:** Tutup dengan rangkuman singkat dan satu ajakan yang jelas. Buat akhir yang nyambung kembali ke pembuka agar penonton menonton ulang (replay).
- **Setiap bagian harus membuat penasaran:** Setiap kalimat narasi harus memiliki pemicu ketertarikan (pertanyaan tersirat, kontras, janji penjelasan, atau glimps dari yang akan datang) sehingga penonton ingin mendengar kalimat berikutnya.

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

## SFX yang terikat langsung pada ucapan narator

Jika sound effect harus muncul tepat ketika narator mengucapkan kata atau frasa tertentu, arahan pemicunya wajib dicantumkan di `arahan-video.md` pada adegan terkait. Salin kutipan voice persis, lalu tandai kata/frasa pemicu, posisi suara (misalnya tepat setelah kata "terjatuh"), karakter suara, durasi/jeda, dan hubungan dengan aksi. Ketepatan terhadap ucapan adalah bagian dari sinkronisasi storyboard, bukan keputusan bebas saat editing.

`arahan-animasi.md` boleh menjelaskan realisasi teknis SFX tersebut—misalnya sumber/jenis aset suara, durasi final, fade, level, dan mixing—dengan merujuk pemicu di `arahan-video.md`; jangan menetapkan ulang atau menggeser titik pemicunya. Tulisan efek suara di layar (misalnya "GUPLAKK!"), gerakan tambahan, getaran kamera, atau efek visual pendukung bersifat opsional. Sound effect wajib tidak otomatis mewajibkan teks atau animasi tambahan.

## Arahan animasi dan audio per adegan

Setelah arahan visual utama selesai, susun atau perbarui `arahan-animasi.md` sebagai dokumen pelengkap. Dokumen ini tidak mengulang storyboard, prompt, komposisi, kamera, atau detail visual yang sudah ada di `arahan-video.md`. Isinya menjelaskan perilaku gerak objek dan rancangan audio pendukung yang tidak mengubah pemicu SFX terikat narasi. `arahan-animasi.md` disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan. Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal atau horizontal) agar Claude tahu orientasi yang harus dibuat.

- **Musik latar:** karakter/genre, suasana, tempo, intensitas, bagian mulai/berhenti, perubahan, dan transisi antarbagian. Musik harus mendukung emosi narasi tanpa memaksakan suasana yang tidak sesuai.
- **Ambience:** suara lingkungan seperti angin, hujan, hutan, air, keramaian, atau suasana ruang; tentukan lokasi, intensitas, kontinuitas, dan kapan berubah.
- **Efek suara (SFX) umum:** suara yang mengikuti aksi/peristiwa tanpa pemicu kata narator yang harus presisi, misalnya langkah kaki, daun jatuh, benda bergerak, atau ambience objek. SFX yang wajib tepat mengikuti kata/frasa narator ditentukan di `arahan-video.md`; di sini cukup jelaskan realisasi teknisnya dan rujuk titik pemicu tersebut.
- **Sinkronisasi:** untuk musik, ambience, dan SFX umum, tentukan posisi mulai, durasi, titik puncak, berhenti, fade, dan hubungan dengan aksi visual. Untuk SFX terikat narasi, ikuti pemicu persis yang sudah dicatat di `arahan-video.md`; rincian durasi/fade boleh ditambahkan di sini tanpa mengubah posisi pemicu. Gunakan timestamp atau rentang relatif adegan yang jelas; jangan mengarang timestamp final sebelum durasi media diketahui.
- **Mixing:** jelaskan prioritas dan keseimbangan narasi, musik, ambience, serta SFX; narasi harus tetap jelas dan elemen pendukung tidak boleh menutupinya.

Arahan audio adegan adalah rencana produksi/editing, bukan teks TTS dan bukan instruksi untuk mengubah kata-kata naskah. Jika suatu adegan tidak membutuhkan salah satu elemen, nyatakan tidak diperlukan daripada mengisi secara paksa. Musik, ambience, dan SFX boleh dirancang per adegan maupun berlanjut lintas adegan bila kontinuitasnya memang diperlukan.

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
**Kutipan voice:** "Teks persis dari naskah.md."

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
- Tidak ada narasi baru yang hanya muncul di arahan video.
- Timing memberi ruang bagi ucapan dan jeda.
- SFX yang harus mengikuti kata/frasa narator memiliki pemicu eksplisit di `arahan-video.md`; `arahan-animasi.md` tidak menggeser pemicu tersebut.
- Teks efek suara dan animasi tambahan tidak dianggap wajib hanya karena SFX diwajibkan.
- Visual tidak mengandung klaim atau detail yang tidak didukung.
- Karakter, lokasi, properti, dan gaya konsisten.
- Ritme dan variasi visual sesuai durasi panjang.
- Transisi antarbabak tidak membingungkan.
- Prompt sesuai kemampuan generator dan tidak mengarang parameter.

## Batas repository

File ini hanya berisi teks arahan dan prompt. Simpan semua hasil gambar, audio, animasi, dan render secara lokal di luar repository.


## Penggunaan file aset dan gerak foto

- Gunakan path file aset yang sudah dicatat di `arahan-video.md`; jangan menempelkan gambar ke `arahan-animasi.md`, menggandakan file, atau membuat ulang foto dokumentasi dengan AI.
- Perlakuan gerak harus merujuk aset yang jelas (misalnya Foto A atau Foto B) dan mengikuti urutan serta pemicu kemunculan pada `arahan-video.md`. Dokumen ini menjelaskan pan/zoom, crop, durasi gerak, transisi, dan perilaku visual; jangan menentukan ulang atau menggeser kapan foto pertama kali muncul.
- Jika satu foto muncul berulang, jelaskan gerak/framing untuk setiap kemunculan sesuai fungsi narasi. Gerak digital tidak boleh mengubah isi, bentuk, perspektif, atau konteks bukti pada foto.
- Bila aset tidak menunjukkan detail yang disebut narator, jangan menambahkan detail melalui generative fill atau animasi yang membuatnya tampak sebagai dokumentasi. Gunakan teks atau diagram berlabel **SKEMA PENJELASAN** jika diperlukan.
- Jika timing audio final belum tersedia, gunakan pemicu kalimat dari `arahan-video.md` dan tandai durasi sebagai perkiraan; finalisasi gerak setelah audio final diketahui.

