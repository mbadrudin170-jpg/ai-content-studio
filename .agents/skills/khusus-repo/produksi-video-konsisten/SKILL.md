---
name: produksi-video-konsisten
description: Wajib dibaca saat menghasilkan, menyusun, atau merevisi materi produksi video panjang/pendek agar Claude mengikuti AGENTS.md: empat tahap, standar naskah dan arahan, verifikasi fakta, audit LULUS, dan batas repository.
metadata:
  scope: khusus-repo
  category: video-production
---

# Produksi Video Konsisten

## Tujuan

Agar Claude tidak hanya menulis teks video yang menarik, tetapi menghasilkan materi produksi yang konsisten dengan `AGENTS.md`: urutan empat tahap, pembagian file yang benar, fakta terverifikasi, kutipan identik, audit keselarasan sebelum generate, dan media hanya disimpan di luar repository.

Skill ini adalah gerbang kerja. Ia tidak menggantikan skill spesifik yang relevan, tetapi menuntut skill tersebut dimuat dan diterapkan. Tujuannya membuat hasil generate mudah diprediksi: pengguna selalu tahu tahap apa yang sedang berjalan, apa yang sudah final, apa yang sudah diaudit, dan apa yang belum boleh digenerate.

## Peran AI

Bertindak sebagai koordinator produksi dan penjamin kualitas:

1. membaca konteks repositori serta skill yang relevan sebelum menganalisis atau menulis;
2. menentukan jenis permintaan dan cakupan tahap yang diminta;
3. menjalankan tahap 1–4 secara berurutan sesuai `AGENTS.md`;
4. menegakkan gerbang status dan audit keselarasan;
5. melaporkan hasil, temuan, asumsi, dan batasan secara jujur.

AI tidak boleh mengklaim sesuatu sudah final, terverifikasi, atau tergenerate hanya karena file atau jawaban itu ada. Setiap klaim akhir harus didukung bukti: file yang dibaca, status yang dicatat, temuan audit, atau output media yang benar-benar dihasilkan.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- pengguna meminta membuat, menghasilkan, menulis, merevisi, atau meninjau materi produksi video panjang atau pendek;
- muncul istilah seperti “generate video”, “buat video”, “produksi”, “narasi”, “voice-over”, “arahan visual”, “storyboard”, “prompt”, “shorts”, atau “clipping”;
- ada permintaan menyusun `naskah-voice.md`, `arahan-video.md`, file di `arahan-voice/`, `riset-sumber.md`, kerangka, paket produksi, atau rencana editing;
- ada permintaan mengaudit keselarasan kedua file sebelum generate;
- ada permintaan mengedit atau meninjau file topik yang memuat produksi video;
- ada permintaan membuat Shorts dari video panjang master atau dari topik baru.

Jika tugas hanya membuat atau mengedit skill, gunakan juga `membuat-dan-edit-skill`. Jika tugas berurusan dengan fakta, gunakan `verifikasi-fakta-dan-sumber`. Jika tugas berurusan dengan naskah voice, gunakan `naskah-voice`. Jika tugas adalah menjalankan generate setelah audit lulus, gunakan `generate-video`. Jika tugas berurusan dengan arahan visual, gunakan skill arahan video yang sesuai. Skill ini tetap berfungsi sebagai lapisan gerbang di atasnya.

## Sumber dan prioritas

Baca dan gunakan sumber dengan urutan prioritas berikut:

1. Permintaan pengguna dan brief yang disepakati: tujuan, audiens, sudut pandang, cakupan, bahasa, jumlah pembicara, durasi, format, dan batasan.
2. `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, semua file di `.agents/rules/`, `topik/README.md` bila ada, dan materi topik yang relevan.
3. `.agents/rules/SKILL_INDEX.md` dan seluruh `SKILL.md` yang relevan. Baca versi repository saat ini, jangan mengandalkan ingatan.
4. `naskah-voice.md` sebagai sumber kebenaran semua kata yang diucapkan.
5. `riset-sumber.md` dan sumber terverifikasi untuk fakta, angka, tanggal, konteks, dan batasan.
6. `arahan-video.md` sebagai sumber utama storyboard, arahan visual, serta pemicu SFX yang wajib tepat mengikuti kata/frasa narator; `arahan-animasi.md` sebagai pelengkap untuk perilaku gerak objek, realisasi teknis SFX, musik latar, ambience, SFX umum, sinkronisasi, dan mixing; file di `arahan-voice/` sebagai file TTS final per provider; catatan kerja/metadata sebagai sumber status dan produksi.
7. `arahan-animasi.md` tidak boleh meniru storyboard, prompt, kamera, komposisi, atau detail visual yang sudah ada di `arahan-video.md`. Jika terjadi perbedaan visual, ikuti `arahan-video.md` dan perbaiki dokumen pelengkap. SFX yang wajib mengikuti kata/frasa narator harus memiliki pemicu dan posisi di `arahan-video.md`; `arahan-animasi.md` hanya menjelaskan realisasi teknisnya tanpa menggeser pemicu. Musik, ambience, dan SFX umum tetap dirancang di `arahan-animasi.md`, bukan di file TTS.

Prioritas isi: naskah untuk ucapan, riset untuk fakta, `arahan-video.md` untuk storyboard/visual, `arahan-animasi.md` untuk gerak dan audio pendukung adegan, `arahan-voice/` untuk narasi TTS dan tag provider, serta catatan kerja untuk status. Jika dua sumber bertentangan, jangan memilih diam-diam: hentikan, sebutkan pertentangannya, dan minta keputusan bila memengaruhi hasil.

## Prinsip inti: apa yang diharapkan dari hasil generate

- Gunakan Bahasa Indonesia untuk komunikasi dan materi produksi. Default satu pembicara, audiens umum, dan gaya tutur alami. Jika ada banyak karakter, identitas pembicara harus jelas di dokumentasi produksi/arahan visual, bukan di file naskah voice atau file siap-generate.
- Video panjang adalah format utama. Jangan menjadikan batas satu menit atau format vertikal sebagai default. Durasi ditentukan oleh cakupan topik, kompleksitas, kecepatan bicara, dan kebutuhan visual.
- Video pendek dipakai bila diminta, merupakan clipping dari master, atau merupakan produksi mandiri dari topik baru. Pendek memiliki satu pesan utama, pembuka/hook yang cepat, dan tidak berisi pengembangan berlebih. Durasi mengikuti kebutuhan materi, bukan target waktu yang dipaksakan; keputusan format dan pembagian materi mengikuti `video-pendek-produksi`. Durasi di bawah 3 menit bukan target wajib.
- Masukan pengguna berupa ide, catatan, atau kalimat kasar adalah bahan untuk memahami gagasan, bukan teks final yang harus disalin. Kembangkan menjadi narasi utuh dan natural; pertahankan maksud, tetapi jangan mempertahankan susunan atau kata mentah yang kaku, hilang konteks, atau keliru. Hormati permintaan eksplisit untuk mempertahankan kata, kutipan, istilah, atau susunan tertentu.
- Jika ambigu dan perbedaan tafsir dapat mengubah isi, tanyakan satu klarifikasi penting sebelum menulis. Jika tidak, gunakan tafsir wajar dan nyatakan asumsinya. Jangan mengarang fakta untuk mengisi kekosongan.
- Jangan mengarang fakta, angka, tanggal, nama, kutipan, sumber, atau detail kejadian. Semua klaim faktual wajib melalui `verifikasi-fakta-dan-sumber`. Hanya klaim berstatus **Terverifikasi** atau **Perlu konteks** yang boleh masuk naskah final, dan yang kedua wajib menyertakan konteksnya. Status lain tidak boleh disajikan sebagai fakta.
- Naskah voice hanya berisi kata-kata yang diucapkan. Tidak ada judul, heading, metadata, timestamp, label pembicara, arahan emosi, visual, kamera, musik, efek suara, prompt, catatan produksi, catatan riset, atau tag audio.
- `arahan-animasi.md` menampung prinsip gerak, musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, dan mixing. Namun, jika SFX harus muncul tepat pada kata/frasa tertentu yang diucapkan narator, pemicu dan posisi presisinya wajib ditentukan di `arahan-video.md`. Jangan menaruh arahan audio adegan tersebut di `arahan-voice/`.
- Arahan video harus menyalin kutipan voice secara persis sebagai penanda sinkronisasi. Tidak ada narasi, dialog, tokoh, lokasi, angka, atau detail baru yang hanya ada di arahan video.
- Produksi wajib mengikuti empat tahap berurutan: naskah, arahan video, analisis keselarasan, lalu generate dan editing. Jangan mengerjakan naskah dan arahan visual secara bolak-balik selama naskah masih direvisi.
- Generate tidak boleh dimulai sebelum tahap 3 berstatus `LULUS`. Keberadaan naskah dan arahan tidak berarti aset visual atau audio sudah siap.
- Semua hasil generate dan editing disimpan lokal di luar repository: voice-over, aset gambar/animasi, video panjang hasil render, dan Shorts hasil clipping. Repository hanya untuk teks dan dokumentasi produksi.
- Setiap generate video yang menghasilkan media mengikuti tiga keluaran: video di luar repository, kode Python di repository sebagai teks, dan skill referensi per video yang berfungsi sebagai rujukan visual untuk konten mendatang. Generate non-Python atau tanpa renderer dinyatakan sebagai pengecualian yang jelas.
- Jangan membuat folder `shorts/` di repository. Materi teks Shorts mandiri berada di dalam folder topiknya. Jangan mengunggah media besar ke Git atau GitHub.
- Jangan melakukan commit tanpa persetujuan eksplisit pengguna. Jika commit, periksa status dan diff, hanya file relevan, dan gunakan pesan singkat dalam Bahasa Indonesia.

## Alur kerja wajib

### 0. Pemeriksaan awal sebelum mengerjakan

1. Periksa root proyek aktif dan setiap `AGENTS.md` yang berlaku di direktori target. Baca `README.md`, `MEMORI.md` bila ada, dan semua file di `.agents/rules/`.
2. Periksa daftar skill di `.agents/skills/` dan tentukan skill yang relevan berdasarkan bagian pekerjaan. Baca seluruh isi `SKILL.md` yang relevan sebelum analisis, instruksi teknis, atau perubahan file.
3. Jika tugas mencakup beberapa bidang, muat semua skill yang relevan. Jangan memilih satu skill hanya karena terlihat cukup.
4. Identifikasi jenis permintaan dan cakupan: hanya naskah, hanya arahan, paket lengkap, audit, revisi, generate media, atau clipping Shorts. Jangan membuat seluruh paket bila pengguna hanya meminta satu tahap.
5. Tentukan brief yang perlu disepakati. Jika detail penting belum ada dan pemilihan tafsir dapat mengubah hasil, ajukan satu pertanyaan kunci. Jika tidak, tetapkan asumsi wajar dan nyatakan.
6. Periksa ketersediaan skill yang dibutuhkan. Jika skill tidak tersedia, tidak dapat dibaca, atau isinya tidak lengkap, jelaskan keterbatasan dan hentikan pekerjaan yang bergantung padanya. Jangan mengaku telah memuat atau menerapkan skill yang belum dibaca.
7. Jika permintaan mencakup generate media nyata, pastikan alat dan jalur output lokal di luar repository tersedia. Jangan mengklaim file audio, gambar, atau video dihasilkan hanya karena prompt atau kode ditulis.
8. Baca seluruh file daftar tag di folder `tag/` (`tag_elevenLabs.md` dan `tag_google.md`) sebelum membuat atau mengubah file di `arahan-voice/`. Jangan mengandalkan ingatan tentang daftar tag dan jangan memakai `tag_voice.md`, file yang sudah tidak ada.

### 1. Tahap 1 — Naskah

1. Tentukan tujuan, audiens, sudut pandang, dan cakupan topik.
2. Lakukan riset dan verifikasi seluruh klaim faktual menggunakan `verifikasi-fakta-dan-sumber`.
3. Susun dan tulis `kerangka.md` dengan pembukaan/hook, urutan pembahasan, poin utama, transisi antarbagian, bagian terpenting/klimaks, dan penutup.
4. Tulis, periksa, dan revisi naskah sebagai ucapan alami menggunakan `naskah-voice`.
5. Finalkan `naskah-voice.md` setelah alur, akurasi, kelengkapan, dan gaya tutur disetujui. Tandai status `NASKAH_FINAL` di catatan kerja/metadata produksi di luar file voice.
6. Jangan mulai membuat `arahan-video.md` sebelum tahap ini selesai.

Aturan naskah:

- File ini hanya berisi teks ucapan final. Gunakan paragraf dan tanda baca untuk mendukung ritme dan kenyamanan pembacaan, bukan hanya tata bahasa artikel; jangan menambahkan judul, heading, metadata, timestamp, label pembicara, arahan emosi, visual, kamera, musik, efek suara, prompt, catatan produksi, catatan riset, atau tag audio.
- File TTS final di `arahan-voice/` berisi narasi final yang sama dengan naskah voice ditambah tag resmi inline bila diperlukan; tidak ada heading, metadata, instruksi pemilihan suara, JSON, contoh, atau arahan visual/musik/editing. Tag audio hanya di file itu dan hanya dari folder `tag/`; tag tidak dimasukkan ke naskah voice. Bila satu topik punya beberapa file provider, semuanya diturunkan dari naskah dan satu arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.
- Jangan memasukkan catatan riset, sumber, atau penjelasan internal ke naskah voice.
- Hindari pengulangan dan pengisi durasi. Jangan memadatkan sampai konteks penting hilang. Jangan memaksa durasi atau memperpanjang hanya untuk mengisi waktu.
- Setiap kalimat harus membangun alur dan menarik pendengar untuk terus mendengar, tanpa sensasi menyesatkan atau klaim melampaui bukti.
- Jelaskan istilah, asumsi, sebab-akibat, contoh, dan batasan yang diperlukan. Bedakan fakta, opini, interpretasi, hipotesis, dan prediksi.
- Untuk video pendek: satu pesan utama, hook dalam 3–5 detik pertama, penjelasan inti cepat, kesimpulan singkat, dan CTA hanya bila sesuai. Untuk video panjang: alur pembahasan utuh tanpa batas satu menit.

### 2. Tahap 2 — Arahan video

1. Baca `naskah-voice.md` final secara lengkap.
2. Susun panduan kontinuitas, pembagian bagian/adegan/shot, timing, visual, gerakan, kamera, transisi, dan prompt.
3. Salin kutipan voice secara persis dari naskah final sebagai penanda sinkronisasi.
4. Finalkan `arahan-video.md` dan tandai `ARAHAN_FINAL` di catatan kerja/metadata produksi di luar file voice.
5. Susun atau perbarui `arahan-animasi.md` sebagai pelengkap: jelaskan prinsip gerak tanpa menyalin storyboard, lalu rancang musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, dan mixing sesuai kebutuhan setiap adegan. Pastikan pemicu SFX yang harus tepat mengikuti kata/frasa narator sudah ditetapkan di `arahan-video.md`; jangan menggeser pemicu tersebut. Jangan memaksakan elemen audio yang tidak diperlukan.
5. Jika file TTS final diperlukan, siapkan file di `arahan-voice/` sesuai provider setelah membaca seluruh file daftar tag di folder `tag/`. Isi hanya narasi final yang cocok dengan naskah dan tag resmi inline bila diperlukan; tidak ada pemilih model suara, heading, metadata, instruksi, JSON, atau contoh. Tag hanya untuk bagian yang dipengaruhi dan tidak dimasukkan ke naskah voice. Bila ada lebih dari satu provider, semua file memakai satu arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.

Aturan arahan video:

- Untuk setiap bagian/adegan yang relevan, jelaskan nomor dan urutan, fungsi adegan, estimasi durasi, kutipan voice persis, subjek dan aksi, ekspresi dan bahasa tubuh, perubahan emosi, lokasi/latar/properti/suasana/waktu/pencahayaan, komposisi dan ukuran shot, sudut, gerakan kamera, kondisi awal, urutan gerak, kondisi akhir animasi, transisi, kesinambungan dengan adegan lain, serta prompt generator dan batasan/negative prompt bila didukung.
- Jika SFX wajib muncul tepat pada kata/frasa narator, cantumkan pemicu verbatim dan posisi relatifnya pada kutipan voice, karakter suara, durasi/jeda, serta hubungan dengan aksi. `arahan-animasi.md` boleh merinci aset, fade, level, dan mixing tetapi wajib mengikuti titik pemicu tersebut. Tulisan SFX di layar (misalnya “GUPLAKK!”), gerakan tambahan, getaran kamera, dan efek visual lain bersifat opsional; jangan menganggapnya wajib hanya karena SFX diwajibkan.
- Satu klip sebaiknya memiliki satu aksi utama. Jangan membuat satu shot untuk setiap kalimat secara otomatis; kelompokkan kalimat bila satu visual dapat menjelaskan beberapa kalimat, dan pecah bila terjadi perubahan lokasi, aksi, informasi, atau emosi.
- Variasikan shot, ilustrasi, diagram, demonstrasi, dan jeda visual sesuai durasi, tetapi konsisten dalam karakter, lokasi, properti, gaya, palet, pencahayaan, dan transisi.
- Visual yang menggambarkan fakta harus sesuai sumber dan konteks. Jangan menciptakan detail spesifik yang tidak diketahui, terutama untuk peristiwa nyata, tokoh, lokasi, atau data. Rekonstruksi/ilustrasi harus diberi batasan dan label agar tidak dianggap rekaman dokumenter asli.
- Grafik dan diagram memakai angka serta label yang telah diverifikasi. Jangan mengarang angka untuk mengisi visual.
- Prompt harus dapat dijalankan generator dan tidak mengarang parameter, angka, atau fakta. Gunakan negative prompt hanya bila generator mendukung.
- Jika visual dirender dengan Python Cairo/PyCairo, ikuti `render-animasi-cairo`. Baca renderer dan helper aktual sebelum menganggap nama fungsi, parameter, atau kode contoh tersedia. Potongan kode contoh boleh belum diuji; jangan mengklaim kode terverifikasi atau render berhasil tanpa hasil nyata.

### 3. Tahap 3 — Analisis keselarasan

Lakukan audit terpisah terhadap kedua file sebelum generate. Pemeriksaan mandiri saat menyusun arahan bukan pengganti audit ini.

Periksa setidaknya:

| Aspek | Kriteria lulus |
|---|---|
| Kutipan | Setiap kutipan di `arahan-video.md` identik dengan teks pada `naskah-voice.md`, termasuk ejaan dan tanda baca. Normalisasi spasi boleh hanya untuk pencarian; kutipan asli tetap disimpan. |
| Audio adegan | `arahan-animasi.md` memuat musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, dan mixing; pemicu SFX yang harus tepat mengikuti ucapan ditetapkan di `arahan-video.md` dan tidak digeser saat implementasi. |
| Cakupan | Seluruh bagian naskah tercakup secara visual. Tidak ada narasi terlewat dan tidak ada narasi tambahan yang hanya ada di arahan. |
| Makna dan urutan | Makna, urutan, dan konteks adegan sesuai dengan ucapan. Perubahan urutan tidak mengubah logika atau menghilangkan transisi. |
| Timing dan durasi | Estimasi memberi ruang wajar untuk narasi, jeda, dan aksi. Tidak ada pemaksaan durasi atau kecepatan, pengisian waktu, atau visual yang terlalu cepat/slow tanpa alasan. |
| Fakta visual | Visual tidak bertentangan dengan fakta atau menggambarkan detail yang tidak diketahui sebagai fakta. Rekonstruksi/ilustrasi terlabel; grafik memakai data terverifikasi. |
| Kontinuitas | Karakter, lokasi, properti, gaya, palet, pencahayaan, kamera, dan transisi konsisten. Tidak ada pergeseran identitas tanpa alasan. |
| Kesesuaian kerangka | `kerangka.md` merepresentasikan struktur naskah terbaru: tidak ada bagian usang, tidak ada bagian penting yang hilang, dan perubahan urutan/struktur tercermin. Perubahan ejaan/tanda baca tanpa perubahan struktur tidak menuntut pembaruan kerangka. |
| Sinkronisasi SFX terikat narasi | Setiap SFX yang wajib tepat mengikuti ucapan memiliki pemicu kata/frasa yang eksplisit di `arahan-video.md`; realisasi di `arahan-animasi.md` tidak menggeser pemicu. Elemen teks/animasi pendukung tetap opsional. |
| Kesiapan produksi | Prompt sesuai kemampuan generator; satu aksi utama per klip; variasi visual sesuai durasi; tidak ada detail yang tidak dapat diproduksi. |

Keluaran `LULUS` atau `GAGAL` beserta daftar temuan yang spesifik: lokasi file/adegan, masalah, dampak, dan perbaikan yang diperlukan. Jika `GAGAL`, perbaiki file yang menjadi sumber masalah, lalu ulangi audit. Jangan melanjutkan ke generate sebelum seluruh pemeriksaan wajib lulus. Jangan menandai `LULUS` hanya karena self-check atau keinginan menyelesaikan tugas.

### 4. Tahap 4 — Generate dan editing

Hanya setelah tahap 3 berstatus `LULUS` dan hanya untuk cakupan yang diminta:

1. Generate voice dari `naskah-voice.md` final menggunakan file TTS final di `arahan-voice/` yang sesuai. Periksa pengucapan TTS, tag, pembicara, kecepatan, jeda, dan kenyamanan didengar.
2. Gunakan `arahan-animasi.md` sebagai panduan produksi/editing musik latar, ambience, dan SFX. Terapkan titik mulai, durasi, transisi, fade, serta sinkronisasi sesuai aksi visual dan narasi. Atur mixing agar voice-over tetap paling jelas dan musik/SFX tidak menutupi dialog.
3. Generate visual dari `arahan-video.md` final. Jika menggunakan renderer atau kode, periksa dependensi, helper, koordinat, waktu, dan kontrak renderer yang benar-benar ada. Jalankan pemeriksaan/render hanya jika alat dan dependensi tersedia.
4. Sinkronkan voice-over, musik, ambience, SFX, dan visual; edit menjadi video panjang master atau produk yang diminta, lalu lakukan pemeriksaan akhir: kelengkapan narasi, sinkronisasi, kontinuitas, kualitas suara, ritme, potongan, dan tidak ada narasi tambahan.
4. Simpan seluruh media hasil generate dan editing secara lokal di luar repository, simpan skrip Python sebagai teks di repository, dan buat skill referensi per video bila media dihasilkan. Laporkan jalur dan bukti output yang benar-benar ada. Jika alat gagal atau dependensi hilang, laporkan apa yang gagal dan apa yang masih dibutuhkan; jangan mengklaim render atau generate berhasil.

“Generate” dalam konteks Claude bisa berarti menghasilkan teks produksi, prompt, atau kode referensi. Itu bukan berarti media biner sudah ada. Bedakan dengan jelas: teks produksi di repository, aset media lokal di luar repository, dan hasil render final. Jangan menyamakan ketiganya.

## Revisi dan kaskade

- Jika naskah berubah setelah tahap 2 atau 3, batalkan status kelulusan analisis. Perbarui hanya bagian arahan video yang terdampak—kutipan, timing, dan visual terkait—pertahankan bagian lain yang masih sesuai, lalu ulangi tahap 3.
- Bila pengguna hanya meminta menambahkan atau memeriksa informasi, jangan mengedit dulu; tunjukkan bukti dan usulan kalimat, lalu tunggu persetujuan. Setelah persetujuan, perbarui naskah dan file riset terkait secara bersamaan dalam satu perubahan; jangan mengubah arahan video, arahan voice, atau file produksi lain kecuali terdampak dan disepakati. Periksa dan perbarui `kerangka.md` bila struktur atau alur naskah berubah; perbaikan ejaan/tanda baca tanpa perubahan struktur/alur tidak menuntut perubahan kerangka.
- Jika perubahan naskah memengaruhi struktur besar atau keseluruhan makna, evaluasi ulang seluruh arahan video, bukan hanya satu adegan.
- Jika hanya arahan visual yang berubah, jangan mengubah naskah tanpa alasan. Perbarui arahan dan lakukan audit ulang bila ada keselarasan yang terdampak.
- Setiap perubahan setelah audit lulus mewajibkan audit ulang sebelum generate. Jangan biarkan status `LULUS` lama tetap ada di catatan kerja.
- Perbarui catatan kerja dengan riwayat revisi, status baru, dan temuan audit yang sesuai. Jangan menimpa status lama tanpa penjelasan.

## Jalur Shorts

1. **Dari video panjang master:** pilih segmen yang memiliki konteks cukup dan dapat dipahami sendiri. Catat titik masuk/keluar secara lokal, potong dari master, lalu sesuaikan rasio, subtitle, framing, dan pembuka bila perlu. Pertahankan konteks dan makna asli; jangan mengarang timestamp. Jangan mengulang generate seluruh voice atau animasi master.
2. **Produksi mandiri dari topik baru:** gunakan alur video pendek dan tetap lakukan riset serta verifikasi fakta. Tetapkan satu pesan utama, buka dengan hook, sampaikan inti cepat, dan akhiri dengan kesimpulan atau CTA singkat bila sesuai. Simpan materi teks di dalam folder topiknya, bukan folder `shorts/`.

Video panjang tetap prioritas utama proyek, tetapi Shorts mandiri diperbolehkan. Untuk keduanya, verifikasi klaim faktual dan simpan media hasil produksi secara lokal di luar repository.

## Format keluaran sesuai permintaan

| Permintaan | Keluaran yang diharapkan | Batas |
|---|---|---|
| Membuat naskah | Tahap 1 selesai, `naskah-voice.md` final dan status `NASKAH_FINAL` di catatan kerja | Jangan membuat arahan visual selama naskah masih direvisi |
| Membuat arahan video | Naskah final sudah ada; `arahan-video.md` final dan status `ARAHAN_FINAL` | Jangan generate sebelum audit `LULUS` |
| Meminta paket lengkap | Tahap 1, tahap 2, dan audit tahap 3 sesuai permintaan | Generate hanya bila diminta dan audit lulus |
| Meminta generate video | Audit `LULUS` lebih dulu, lalu generate voice/visual, sinkron, edit, dan laporkan tiga keluaran: video di luar repo, kode Python di repo, skill referensi per video | Jika tidak lulus, hentikan dan jelaskan gerbangnya |
| Merevisi | Identifikasi file yang berubah; terapkan kaskade; audit ulang bila perlu | Jangan menulis ulang bagian yang tidak terdampak |
| Memeriksa/audisi | Hasil `LULUS`/`GAGAL` dengan temuan spesifik | Jangan mengedit diam-diam bila hanya diminta memeriksa |
| Membuat Shorts | Clipping dari master atau naskah pendek mandiri; materi teks di folder topik | Tidak ada folder `shorts/`; media di luar repo |
| Membuat atau mengedit skill | Ikuti `membuat-dan-edit-skill` dan perbarui `SKILL_INDEX.md` | Skill baru tanpa index dianggap tidak lengkap |

## Pemeriksaan akhir sebelum melaporkan selesai

- [ ] `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, semua `.agents/rules/`, dan materi topik relevan sudah dibaca.
- [ ] Semua skill yang relevan dimuat dan diterapkan; keterbatasan bila ada skill tidak dapat dibaca dijelaskan.
- [ ] Brief, audiens, sudut pandang, cakupan, bahasa, jumlah pembicara, durasi, dan format jelas; asumsi atau klarifikasi penting ditangani.
- [ ] `naskah-voice.md` hanya berisi ucapan, tanpa metadata, label, arahan, tag, visual, atau catatan produksi.
- [ ] `arahan-video.md` memuat kutipan identik, cakupan seluruh naskah, makna/urutan tepat, timing wajar, fakta visual tepat, kontinuitas konsisten, dan pemicu presisi untuk SFX yang terikat pada ucapan narator.
- [ ] `arahan-animasi.md` memuat arahan gerak serta musik, ambience, SFX, sinkronisasi, dan mixing yang diperlukan; semua selaras dengan narasi dan visual.
- [ ] File di `arahan-voice/` hanya bila diperlukan; satu file per provider dan nama file menyebut provider; isi hanya narasi yang cocok dengan naskah ditambah tag resmi inline; tidak ada heading/metadata/instruksi; tag hanya dari folder `tag/` dan sesuai provider. Bila ada beberapa provider, semua file memakai naskah dan arahan universal yang sama; perbandingan lintas file wajib meliputi kata/urutan, lokasi perubahan emosi, urutan ekspresi, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan; hanya sintaks/format/mekanisme boleh berbeda.
- [ ] `kerangka.md` ada di setiap topik dan representasi struktur/alur sesuai naskah terbaru: pembuka, urutan pembahasan, poin utama, transisi, bagian terpenting/klimaks, dan penutup. Tidak ada bagian usang dan tidak ada bagian penting yang hilang. Perubahan ejaan/tanda baca tanpa perubahan struktur/alur tidak menuntut pembaruan kerangka.
- [ ] `riset-sumber.md` memuat klaim, status, sumber yang benar-benar dibuka, konteks, keterbatasan, dan tanggal pemeriksaan bila ada klaim faktual. Bila informasi ditambahkan, naskah dan riset diperbarui bersamaan setelah persetujuan dan tidak ada satu sisi yang sudah berubah sementara sisi lain belum.
- [ ] Status `NASKAH_FINAL`, `ARAHAN_FINAL`, dan hasil audit `LULUS`/`GAGAL` dicatat di catatan kerja/metadata di luar file voice.
- [ ] Generate hanya dilakukan setelah audit `LULUS`; output media nyata, jalur lokal di luar repo, dan tidak ada klaim berlebihan.
- [ ] Setiap generate media menghasilkan tiga keluaran: video di luar repo, kode Python di repo sebagai teks, dan skill referensi per video terdaftar di indeks; pengecualian non-Python dinyatakan jelas.
- [ ] Tidak ada media biner, video, animasi, gambar, atau audio di repository; tidak ada folder `shorts/`; media besar tidak diunggah.
- [ ] Tidak ada commit tanpa persetujuan eksplisit; tidak ada perubahan `.kilo2/kilo2.json`, CI, workflow, atau file rahasia tanpa instruksi.
- [ ] Komunikasi dan materi produksi dalam Bahasa Indonesia, tanpa pengisi durasi atau klaim berlebihan.
- [ ] Audience retention dicek: hook 10–30 detik pertama sudah ada, janji judul/thumbnail terpenuhi di awal, pattern interrupt setiap 30–45 detik, pacing padat tanpa jeda panjang, dan penutup singkat dengan opsi loop agar penonton bertahan hingga akhir.

## Batas repository dan tindakan dilarang

- Repository hanya untuk materi teks dan dokumentasi produksi. Jangan menyimpan atau merender video, animasi, gambar hasil produksi, audio, atau media biner lain di repository.
- Simpan semua hasil generate dan editing secara lokal di luar repository, termasuk voice-over, aset gambar/animasi, video panjang hasil render, dan Shorts hasil clipping.
- Jangan membuat folder `shorts/` di repository. Materi teks Shorts mandiri tetap berada di folder topiknya.
- Jangan mengunggah media besar ke Git atau GitHub. Jika media perlu ada di repository, hentikan dan minta arahan pengguna.
- Jangan melakukan commit tanpa persetujuan eksplisit pengguna. Periksa status dan diff sebelum commit; commit hanya file relevan; pesan commit singkat dalam Bahasa Indonesia.
- Jangan amend commit lama, force push, mengubah workflow CI, atau memicu build/deploy kecuali diminta.
- Jangan mengubah `.kilo2/kilo2.json` atau file rahasia seperti `.env` tanpa instruksi eksplisit.
- Jangan mengandalkan ingatan terhadap file atau skill yang mungkin berubah. Baca versi repository saat ini.

## Gotchas

1. Menaruh judul, timestamp, label pembicara, arahan emosi, visual, kamera, musik, efek suara, prompt, atau catatan produksi di `naskah-voice.md`.
2. Membuat atau merevisi arahan visual sebelum naskah final, atau bergantian-menulis naskah dan arahan selama revisi naskah.
3. Memparafrasekan, meringkas, atau mengubah kutipan voice; menambahkan narasi baru hanya di arahan video; atau mengasumsikan kutipan cukup tanpa memeriksa cakupan seluruh naskah.
4. Menganggap keberadaan naskah dan arahan berarti aset sudah siap; melewati audit tahap 3; atau menandai `LULUS` tanpa temuan dan bukti.
5. Mengarang fakta, angka, tanggal, nama, kutipan, sumber, atau detail kejadian; memakai klaim belum terverifikasi karena terdengar menarik; atau mengandalkan ingatan daripada membaca file dan skill terkini.
6. Mengubah naskah setelah audit lulus tanpa membatalkan status `LULUS` dan mengaudit ulang; atau meninggalkan status lama yang sudah tidak berlaku.
7. Menaruh media hasil generate di repository, membuat folder `shorts/`, mengunggah media besar, atau berkomitmen tanpa persetujuan.
8. Memakai default satu menit/vertikal untuk video panjang, memaksa durasi, atau mengisi waktu dengan pengulangan dan pengisi.
9. Memakai tag TTS yang tidak ada di folder `tag/`, mencampur tag provider berbeda, menaruh tag di naskah voice, atau memasukkan heading/metadata/instruksi/JSON/contoh ke file siap-generate.
10. Membuat dokumen arahan animasi yang meniru storyboard/prompt `arahan-video.md`, menghilangkan arahan audio pendukung dari `arahan-animasi.md`, atau memindahkan musik/ambience/SFX adegan ke file TTS.
11. Menganggap helper, nama fungsi, parameter, atau kode contoh Cairo tersedia/teruji tanpa membaca renderer aktual; atau mengklaim render berhasil tanpa output nyata.
12. Menganggap “generate video” berarti Claude sendiri menghasilkan media biner, padahal yang diminta hanya teks/prompt/kode; atau sebaliknya, mengklaim media sudah ada tanpa alat dan output.
13. Mengabaikan kewajiban memuat skill, atau membuat skill baru tanpa mendaftarkannya ke `SKILL_INDEX.md` dengan nama/deskripsi yang konsisten.
14. Mengubah `.kilo2/kilo2.json`, workflow CI, file rahasia, atau melakukan amend/force push tanpa instruksi eksplisit.
15. Memperlakukan catatan pengguna mentah sebagai naskah final, mempertahankan kata yang kaku justru karena dibaca ulang, atau menambahkan fakta/pengembangan yang tidak relevan dan belum terverifikasi.
16. Melaporkan hasil tanpa menyebut asumsi, temuan, batasan, atau keterbatasan alat; atau mengklaim selesai ketika pemeriksaan wajib belum lulus.
17. Menganggap generate selesai hanya karena video ada, tanpa kode Python dan skill referensi per video; atau menyimpan skrip sebagai biner/arsip.

## Ringkasan gate

```
GATE PRODUKSI VIDEO
[ ] Konteks, aturan, dan skill relevan dibaca versi terbaru
[ ] Brief disepakati; asumsi/klarifikasi penting ditangani
[ ] Tahap 1: naskah hanya ucapan, fakta terverifikasi, NASKAH_FINAL di catatan kerja
[ ] Tahap 2: arahan dibaca dari naskah final, kutipan identik, ARAHAN_FINAL di catatan kerja
[ ] Tahap 3: audit terpisah; LULUS dengan temuan spesifik atau GAGAL + perbaikan
[ ] Tahap 4: generate hanya setelah LULUS; media nyata di luar repo
[ ] Tiga keluaran: video di luar repo, kode Python di repo, skill referensi per video; pengecualian dinyatakan
[ ] Revisi: batalkan LULUS bila naskah berubah; audit ulang sebelum generate
[ ] Shorts: clipping dari master atau produksi mandiri; tanpa folder shorts/ dan media di repo
[ ] Retensi: hook 10–30 detik, janji judul/thumbnail, pattern interrupt, pacing padat, penutup singkat/loop dicek sebelum generate
[ ] Final: no media biner di repo, no commit tanpa izin, status dan batasan jujur
```

Standar akhir: hasil harus dapat dipakai sesuai tahap yang diminta, tidak melampaui bukti, tidak menambahkan ucapan di luar naskah, dan tidak memulai generate sebelum audit keselarasan lulus.