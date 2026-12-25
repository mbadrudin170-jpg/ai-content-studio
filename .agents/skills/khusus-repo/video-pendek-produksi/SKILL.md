---
name: video-pendek-produksi
description: Gunakan saat merancang dan memproduksi video pendek (Shorts/Reels/TikTok) dari master video panjang atau sebagai konsep pendek mandiri yang merujuk topik master.
metadata:
  scope: khusus-repo
  category: video-production
---

# Produksi Video Pendek

## Konteks wajib

Sumber proyek adalah `mbadrudin170-jpg/video_short`, branch `main`. Sebelum tugas proyek, baca `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, skill terkait, command terkait, dan materi topik yang sedang dikerjakan. Jangan mengandalkan ingatan dari sesi sebelumnya.

Gunakan repository hanya untuk materi teks. Semua audio, gambar, animasi, video render, dan Shorts disimpan lokal di luar repository. Jangan commit tanpa permintaan eksplisit.

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Untuk video short, setiap topik wajib memiliki file berikut agar konsisten:

- `kerangka.md`
- `riset-sumber.md`
- `naskah.md`
- `metadata-publikasi.md`
- `generate-video/arahan-video.md`
- `generate-video/arahan-animasi.md`
- `naskah-generate-audio/generate-aistudio.md`
- `naskah-generate-audio/generate-elevenlabs.md`Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, subtitle);
- `naskah.md` — sumber kebenaran semua ucapan, teks murni tanpa judul/heading/metadata/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL` (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan).

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Memandu pembuatan satu video pendek yang inti, cepat difahami, dan mengikat penonton dari detik pertama. Video pendek memiliki satu pesan utama saja, tanpa pengembangan panjang.

Posisi video pendek dalam repositori ini adalah **turunan clipping dari video panjang master**. Jika ada video panjang master untuk topik yang sama, pilih segmen yang cukup mandiri dari master lalu potong dan sesuaikan secara lokal. Jangan mengulang generate seluruh voice atau animasi untuk membuat pendek.

## Hubungan dengan video panjang

- Video panjang adalah master. Pendek adalah clipping atau turunan kreatif dari master.
- Jika master belum ada, susun naskah dan arahan video panjang terlebih dahulu menggunakan skill `video-panjang-*`, baru kemudian ambil segmen untuk pendek.
- Jika pendek dibuat sebagai konsep mandiri tanpa master, tetap simpan di bawah `topik/` sebagai satu topik tersendiri dan jangan buat folder `shorts/`.

## Fleksibilitas Durasi dan Pembagian Konten Shorts

Durasi Shorts harus mengikuti kebutuhan materi, bukan target durasi yang kaku.

1. Utamakan penyampaian informasi yang lengkap, jelas, dan menarik.
2. Jika naskah melebihi 3 menit, evaluasi apakah materi sebaiknya dibagi menjadi beberapa Shorts.
3. Pembagian harus berdasarkan kelompok informasi atau alur cerita yang logis, bukan sekadar memotong naskah berdasarkan jumlah kata atau durasi.
4. Setiap bagian harus memiliki konteks yang cukup, hook yang menarik, dan penutup yang sesuai.
5. Hindari pengulangan pembukaan atau informasi yang tidak diperlukan pada setiap bagian.
6. Jika materi tidak cocok dipecah tanpa kehilangan konteks, sarankan mengubahnya menjadi video panjang.
7. Jangan menghilangkan fakta penting hanya untuk memenuhi batas durasi.

Ketentuan tambahan:

- Durasi di bawah 3 menit bukan target wajib.
- Jangan memperpanjang naskah hanya untuk mencapai durasi tertentu.
- Jangan memendekkan naskah dengan menghilangkan konteks atau informasi penting.
- Jika materi dapat disampaikan dengan baik dalam satu Shorts, pertahankan sebagai satu video.
- Jika materi memiliki beberapa bagian yang menarik dan dapat berdiri sendiri, pertimbangkan serial Shorts.
- Jika materi membutuhkan penjelasan panjang dan saling bergantung, pertimbangkan video panjang.
- Keputusan harus mempertimbangkan kekuatan cerita, kelengkapan informasi, kesinambungan, dan kenyamanan penonton.

### Standar pengambilan keputusan

Sebelum naskah final, tentukan format konten:

1. Pahami keseluruhan materi.
2. Tentukan pesan utama.
3. Evaluasi apakah materi cocok untuk satu Shorts, serial Shorts, atau video panjang.
4. Jelaskan alasan pemilihan format kepada pengguna.
5. Jika memilih serial, susun pembagian berdasarkan alur informasi yang logis.
6. Perkirakan durasi berdasarkan naskah dan kecepatan voice-over, bukan jumlah kata secara kaku.

Jangan mengubah format konten secara sepihak jika berdampak besar pada ruang lingkup produksi; ajukan rekomendasi terlebih dahulu.

## Alur produksi

### 1. Tetapkan brief pendek

Tentukan tujuan, audiens, topik, satu pesan utama, format (vertikal/horizontal), dan durasi yang fleksibel mengikuti kebutuhan materi (bukan target kaku). Jika detail belum cukup, tetapkan asumsi wajar dan ajukan satu klarifikasi jika perlu.

### 2. Pilih sumber materi

- **Dari master:** pilih bagian narasi yang memiliki konteks cukup dan dapat dipahami sendiri. Catat titik masuk/keluar secara lokal.
- **Tanpa master:** susun naskah pendek dari nol dengan satu ide inti, tanpa pengembangan berlebih.

### 3. Riset dan verifikasi

Gunakan skill `verifikasi-fakta-dan-sumber`. Pendek masih harus memenuhi standar kebenaran faktual meski durasi pendek. Jangan mengarang angka, kutipan, atau klaim untuk kepentingan hook.

### 4. Susun naskah pendek

Gunakan skill `naskah`. Naskah pendek harus:

- Buka dengan hook dalam 3-5 detik pertama.
- Sampaikan satu pesan utama saja.
- Hindari pengantar panjang, pengulangan, dan pengisi durasi.
- Akhiri dengan kesimpulan atau CTA yang singkat.

### 5. Susun arahan visual pendek

Gunakan skill `arahan-animasi`. Pendek membutuhkan variasi shot terbatas dan pacing cepat. Satu aksi utama per klip, transisi langsung, dan visual yang mendukung hook tanpa mengganggu.

### 6. Analisis keselarasan

Audit naskah dan arahan pendek sebelum generate. Periksa kecocokan kutipan, cakupan narasi, fakta visual, dan konsistensi gaya. Catat `LULUS` atau `GAGAL`.

### 7. Generate dan editing

Hasilkan voice dan visual sesuai arahan final. Potong dari master bila menggunakan clipping, sesuaikan rasio, framing, subtitle, dan pembuka secara lokal. Simpan semua media di luar repository.

## File proyek

Untuk setiap topik pendek, siapkan:

- `naskah.md`: teks ucapan final saja.
- `arahan-video.md`: panduan visual yang tersinkron dengan naskah.
- `riset-sumber.md`: sumber dan verifikasi klaim bila diperlukan.

Jangan buat folder Shorts atau simpan media di repository.

## Pemeriksaan mutu

- Satu pesan utama yang jelas, tidak berbelit-belit.
- Hook menarik tanpa membesar-besarkan fakta.
- Durasi mengikuti kebutuhan materi dan tidak dipaksa mengisi waktu.
- Visual dan voice tersinkron, satu aksi utama per klip.
- Klaim faktual dapat ditelusuri ke sumber.
- Tidak ada media hasil generate yang masuk repository.
