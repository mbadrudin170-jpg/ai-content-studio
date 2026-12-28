---
name: video-panjang-produksi
description: >-
  Gunakan hanya ketika pengguna secara eksplisit meminta membuat, melanjutkan, atau memelihara materi video panjang pada folder legacy `video_panjang/`. Skill ini mengatur brief, riset, kerangka, naskah, storyboard, audio, audit keselarasan, generate, dan editing untuk format video panjang. Video panjang bukan format utama atau jalur default proyek ini; produksi aktif adalah YouTube Shorts mandiri dari topik baru. Skill ini tidak mengatur produksi Shorts mandiri dan tidak boleh digunakan untuk menyimpulkan bahwa Shorts harus menunggu video panjang master; gunakan `video-pendek-produksi` untuk Shorts.
metadata:
  scope: khusus-repo
  category: video-production
---

# Produksi Video Panjang Animasi AI

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code (tag klaim `[FAKTA]` / `[KLAIM CATATAN]` / `[BELUM TERKONFIRMASI]`, larangan mengarang detail biografi, penanda `[ILUSTRASI AI]` untuk rekonstruksi);
- `naskah.md` — sumber kebenaran narasi dengan `Peta Struktur Cerita` non-ucapan dan `Naskah TTS` berisi ucapan murni; bagian TTS tanpa heading/metadata/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/tag audio;
- `kerangka.md` — Brief (asumsi) dengan tujuan/audiens/topik/sudut pembahasan/cakupan/format/asumsi, Struktur bagian (tiap bagian: Tujuan + isi + sumber/klaim), Catatan verifikasi dan batasan, Estimasi durasi parsial;
- `riset-sumber.md` — Topik dan asumsi, Klaim yang akan digunakan (setiap klaim: status/bukti/batasan/sumber yang dibuka langsung), Klaim yang sengaja TIDAK digunakan, Sumber yang dibuka langsung (tabel), Catatan metode, Status pencarian pertanyaan Q01–Q15;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `generate-video/arahan-video.md` — Panduan kontinuitas (karakter, pakaian, lokasi, palet warna, bahasa kamera, visual abstrak, musik/ambience), Struktur bagian dan adegan (tiap adegan: kutipan voice persis/subjek dan aksi/ekspresi dan bahasa tubuh/latar dan suasana/pencahayaan dan warna/kamera dan komposisi/gerakan animasi/transisi/prompt gambar/keyframe/prompt video/batasan), Pemeriksaan sinkronisasi dengan status `LULUS`/`GAGAL`;
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, mixing;
- `naskah-generate-audio/generate-aistudio.md` dan `generate-elevenlabs.md` — file siap-generate TTS per provider (kosong di model, diisi sesuai kebutuhan topik);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Konteks wajib

Sumber proyek adalah `mbadrudin170-jpg/ai-content-studio`, branch `main`. Sebelum tugas proyek, baca `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, skill terkait, command terkait, dan materi topik yang sedang dikerjakan. Jangan mengandalkan ingatan dari sesi sebelumnya.

Gunakan repository hanya untuk materi teks. Semua audio, gambar, animasi, video render, dan Shorts disimpan lokal di luar repository. Jangan commit tanpa permintaan eksplisit.

## Tujuan

Memandu pembuatan atau pemeliharaan video panjang yang memang diminta pengguna secara eksplisit. Skill ini adalah panduan legacy untuk folder `video_panjang/`, bukan alur produksi default proyek. YouTube Shorts mandiri dari topik baru adalah format aktif; gunakan `video-pendek-produksi` untuk membuat Shorts.

Skill ini tidak menetapkan video panjang sebagai master wajib. Clipping dari materi video panjang yang sudah tersedia hanya dilakukan bila pengguna secara khusus memintanya; bila diminta, gunakan skill `video-pendek-produksi` untuk menyiapkan potongan yang konteks dan maknanya tetap utuh.

Jangan mengasumsikan durasi, rasio, platform, atau gaya visual. Tentukan sesuai topik, audiens, kedalaman materi, dan alat yang digunakan. Bahasa Indonesia dan satu pembicara adalah default, kecuali pengguna menentukan lain.

## Posisi subtitle/caption

Untuk video panjang, tempatkan subtitle/caption pada zona 10–20% bagian terbawah frame (rentang diukur dari tepi bawah ke arah atas). Jaga keterbacaan dan hindari tombol/UI platform serta elemen visual penting. Jangan menerapkan posisi Shorts 30–40% bagian terbawah pada video panjang.

## Alur produksi

### 1. Tetapkan brief

Tentukan tujuan, audiens, topik, sudut pandang, cakupan, format, dan batasan. Tulis ke `brief.md` dengan frontmatter dan Standar Istilah & Batas Format sesuai pola `pola standar/brief.md`. Tag setiap klaim dengan `[FAKTA]`, `[KLAIM CATATAN]`, atau `[BELUM TERKONFIRMASI]`. Jangan mengarang detail biografi. Tandai rekonstruksi/ilustrasi sebagai `[ILUSTRASI AI]`.

### 2. Riset dan verifikasi

Gunakan skill `verifikasi-fakta-dan-sumber`. Pecah topik menjadi klaim yang dapat diperiksa. Utamakan sumber primer, periksa tanggal dan konteks, verifikasi angka, serta catat ketidakpastian. Jangan menulis kesimpulan sebelum bukti memadai. Tulis hasil riset ke `riset-sumber.md` dengan pola klaim terverifikasi (status, bukti, batasan, sumber) dan Klaim yang sengaja TIDAK digunakan.

### 3. Susun kerangka pembahasan

Buat struktur yang membantu penonton memahami topik dari awal sampai akhir. Tulis ke `kerangka.md` dengan pola `pola standar/kerangka.md`:

- Brief (asumsi): tujuan, audiens, topik, sudut pembahasan, cakupan, format, asumsi yang perlu dikonfirmasi pengguna;
- Struktur bagian: setiap bagian dengan Tujuan, isi, dan sumber/klaim;
- Catatan verifikasi dan batasan;
- Estimasi durasi parsial.

Setiap bagian harus memiliki tujuan dan kontribusi yang jelas. Hindari pengulangan dan subtopik yang tidak mendukung fokus utama.

### 4. Tahap 1 — Finalisasi naskah

Gunakan masukan pengguna sebagai bahan untuk memahami gagasan, bukan teks yang harus disalin. Kembangkan dan susun gagasan menjadi narasi utuh; pertahankan maksudnya, perbaiki urutan dan penjelasan, serta tambahkan konteks atau contoh hanya jika relevan dan terverifikasi. Hormati permintaan eksplisit untuk mempertahankan kata-kata tertentu.

Gunakan skill `naskah`. Riset dan verifikasi klaim, susun kerangka, tulis, revisi, lalu periksa alur, konteks, pengulangan, transisi, istilah, angka, pengucapan TTS, dan kenyamanan saat didengar. Finalkan `naskah.md` sebelum membuat arahan visual. Jangan bolak-balik memperbarui dua file selama naskah masih dalam proses revisi.

File `naskah.md` memiliki `Peta Struktur Cerita` berisi label dan rentang paragraf non-ucapan, lalu `Naskah TTS` berisi ucapan final dalam paragraf terpisah. Simpan timestamp, arahan suara, dan catatan produksi di luar bagian TTS. Jika ada dialog multi-karakter atau kebutuhan TTS, siapkan file siap-generate di `naskah-generate-audio/` sesuai provider menggunakan skill `audio-voice-over`. `generate-aistudio.md` memakai `Style instructions:` + `Text:` (narasi pada bagian `Text:`); `generate-elevenlabs.md` memakai narasi final ditambah tag resmi inline bila perlu, satu blok teks tanpa baris kosong; tidak ada heading, metadata, instruksi pemilihan suara, JSON, contoh, atau arahan visual/musik/editing. Jangan masukkan label pembicara, instruksi pemilihan suara, atau tag audio ke `naskah.md`.

### 5. Tahap 2 — Pembuatan arahan video

Gunakan skill `arahan-animasi` setelah naskah final tersedia. Tetapkan panduan karakter, lokasi, gaya, palet, properti, dan aturan kontinuitas. Pecah naskah menjadi bagian, adegan, dan klip yang dapat diproduksi. Variasikan shot, ilustrasi, diagram, demonstrasi, dan visual pendukung agar video panjang tidak monoton. Kutipan voice harus disalin persis dari naskah final. Tulis ke `generate-video/arahan-video.md` dengan pola `pola standar/generate-video/arahan-video.md`.

### 6. Tahap 3 — Analisis keselarasan

Audit kedua file setelah arahan video selesai. Periksa kecocokan kutipan persis, cakupan semua narasi, kesesuaian makna/urutan adegan, timing, fakta visual, dan kontinuitas. Catat hasil `LULUS` atau `GAGAL` beserta temuan. Perbaiki bagian yang gagal dan ulangi audit. Generate dilarang sebelum status `LULUS`.

### 7. Tahap 4 — Generate dan editing

Hanya setelah analisis lulus, generate voice dan visual, sinkronkan, lalu edit menjadi video panjang master. Gunakan skill audio yang relevan. Pisahkan voice-over, musik, dan efek suara. Tentukan timing, jeda, tempo, dan titik sinkronisasi. Jangan menganggap generator visual otomatis menghasilkan audio yang tepat.

### 8. Produksi dan editing

Generate voice dan aset visual sesuai kemampuan alat. Gabungkan berdasarkan urutan naskah dan storyboard. Periksa sinkronisasi, kontinuitas, kualitas suara, ritme, dan kelengkapan isi. Jangan mengklaim media telah dirender jika tidak ada alat yang benar-benar menghasilkan berkas.

### 9. Clipping Shorts dari materi legacy — hanya bila diminta

Jalankan bagian ini hanya bila pengguna secara khusus meminta mengambil Shorts dari video panjang yang sudah tersedia atau yang sedang dibuat atas permintaan eksplisit. Pilih bagian yang memiliki konteks cukup dan dapat dipahami sendiri. Catat titik masuk/keluar berdasarkan media atau catatan editing yang benar-benar tersedia, potong secara lokal, lalu sesuaikan rasio, caption, framing, dan pembuka bila diperlukan. Jangan mengarang timestamp atau mengulang generate seluruh voice/animasi. Shorts mandiri dari topik baru tetap mengikuti skill `video-pendek-produksi`, bukan prosedur clipping ini.

## File proyek

Untuk setiap topik video panjang, siapkan semua file sesuai pola `pola standar/`:

- `brief.md`: standar istilah, batas format, aturan wajib Kilo Code;
- `naskah.md`: peta struktur non-ucapan dan bagian `Naskah TTS` yang memuat teks ucapan final saja;
- `kerangka.md`: outline pembahasan dengan struktur bagian;
- `riset-sumber.md`: sumber dan verifikasi klaim bila ada klaim faktual;
- `generate-video/arahan-video.md`: panduan visual yang tersinkron dengan naskah;
- `generate-video/arahan-animasi.md`: pelengkap gerak dan audio pendukung;
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md`: file siap-generate TTS per provider bila diperlukan;
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md`: pasangan riset bila diperlukan.

Jangan buat folder Shorts atau simpan media di repository.

## Format paket produksi

Sesuaikan keluaran dengan permintaan. Untuk paket lengkap, susun:

1. Brief dan tujuan (`brief.md`).
2. Hasil riset serta batasan fakta (`riset-sumber.md`).
3. Kerangka pembahasan (`kerangka.md`).
4. Naskah voice panjang (`naskah.md`).
5. Panduan kontinuitas karakter dan visual (`generate-video/arahan-video.md`).
6. Storyboard/daftar adegan (`generate-video/arahan-video.md`).
7. Prompt gambar dan video per klip (`generate-video/arahan-video.md`).
8. Rencana voice, musik, dan efek suara; sertakan file TTS final di `naskah-generate-audio/` bila diperlukan.
9. Timeline editing dan caption.
10. Checklist final dan rencana clipping Shorts.

Jangan memaksakan semua bagian bila pengguna hanya meminta satu tahap.

## Pemeriksaan mutu

- Pembahasan memiliki alur utuh dan tidak melompat tanpa transisi.
- Setiap bagian menambah pemahaman, bukan mengulang.
- Klaim faktual dapat ditelusuri dan disampaikan sesuai konteks.
- Naskah nyaman didengar dan tidak terasa seperti artikel.
- Semua bagian naskah memiliki cakupan visual yang memadai.
- Karakter, lokasi, properti, dan gaya visual konsisten.
- Ritme visual cukup bervariasi untuk durasi panjang.
- Voice, musik, efek suara, dan visual tersinkron.
- Tidak ada media hasil generate yang masuk repository.
- Shorts mengambil materi master kecuali ada alasan untuk membuat ulang segmen.
