---
name: video-pendek-produksi
description: >-
  Gunakan saat merancang, menulis, merevisi, atau mengevaluasi video pendek seperti YouTube Shorts, Reels, dan TikTok, baik sebagai turunan video panjang maupun konsep mandiri. Skill ini mengatur pemilihan satu pesan utama, kepadatan informasi, penguatan hook pada 0–3 detik pertama, penempatan fakta atau kejutan terkuat sejak awal, alur yang segera membayar rasa penasaran, serta payoff penutup tanpa basa-basi atau pengulangan. Gunakan juga saat mengevaluasi performa berdasarkan pilihan menonton versus menggeser dan grafik retensi audiens untuk menemukan titik penurunan perhatian serta memperbaiki naskah berikutnya. Semua hook wajib akurat, relevan dengan isi, dan tidak boleh mengarang atau melebih-lebihkan fakta; riset faktual tetap mengikuti skill verifikasi, sedangkan penulisan naskah mengikuti skill naskah.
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

Untuk video pendek, setiap topik wajib memiliki file berikut agar konsisten:

- `kerangka.md`
- `riset-sumber.md`
- `naskah.md`
- `metadata-publikasi.md`
- `generate-video/arahan-video.md`
- `generate-video/arahan-animasi.md`
- `naskah-generate-audio/generate-aistudio.md`
- `naskah-generate-audio/generate-elevenlabs.md`

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `naskah.md` — sumber kebenaran semua ucapan, teks murni tanpa judul/heading/metadata/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL` (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan).

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Memandu pembuatan satu video pendek yang padat informasi, mudah dipahami, dan mampu mempertahankan perhatian sejak detik pertama. Setiap kalimat harus menambah fakta, konteks yang diperlukan, perkembangan cerita, ketegangan, atau payoff; hapus kalimat yang hanya mengulang, mengulur waktu, atau menjelaskan hal yang sudah jelas.

Posisi video pendek dalam repositori ini adalah **turunan clipping dari video panjang master**. Jika ada video panjang master untuk topik yang sama, pilih segmen yang cukup mandiri dari master lalu potong dan sesuaikan secara lokal. Jangan mengulang generate seluruh voice atau animasi untuk membuat pendek.

## Hubungan dengan video panjang

- Video panjang adalah master. Pendek adalah clipping atau turunan kreatif dari master.
- Jika master belum ada, susun naskah dan arahan video panjang terlebih dahulu menggunakan skill `video-panjang-*`, baru kemudian ambil segmen untuk pendek.
- Jika pendek dibuat sebagai konsep mandiri tanpa master, tetap simpan di bawah `topik/` sebagai satu topik tersendiri dan jangan buat folder `shorts/`.

## Standar hook dan retensi audiens

Hook adalah prioritas utama pembuka Shorts. Tujuannya membuat penonton segera memahami mengapa topik ini layak ditonton, bukan sekadar memberi pengantar tentang siapa atau apa yang sedang dibahas.

1. **Detik 0–3 harus langsung kuat.** Mulai dengan fakta paling mengejutkan, konflik, konsekuensi, pertanyaan spesifik, atau pernyataan yang memancing rasa ingin tahu dan benar-benar dibayar oleh isi video.
2. **Pindahkan fakta terkuat ke depan.** Jangan menyimpan kejutan utama untuk detik ke-8 atau bagian tengah jika fakta itu dapat disampaikan sejak awal tanpa merusak konteks atau alur.
3. **Jangan membuka dengan basa-basi.** Hindari salam, perkenalan umum, definisi datar, latar belakang panjang, dan kalimat seperti “kali ini kita akan membahas”.
4. **Bayar rasa penasaran secepat mungkin.** Setelah hook, berikan konteks minimum yang diperlukan, lalu kembangkan cerita. Jangan membuat janji atau pertanyaan sensasional yang jawabannya tidak pernah diberikan.
5. **Hook harus spesifik dan relevan.** Gunakan detail konkret dari riset atau naskah, bukan klaim umum, hiperbola, clickbait, atau pertanyaan yang bisa ditempelkan ke topik apa pun.
6. **Jaga kesinambungan setelah hook.** Setiap kalimat berikutnya harus mempertahankan perhatian dengan informasi baru, perkembangan, konflik, konsekuensi, atau hubungan sebab-akibat. Jangan mengulang hook dengan kata berbeda.
7. **Akhiri dengan payoff.** Berikan jawaban, konsekuensi, kesimpulan bermakna, atau fakta penutup yang memenuhi rasa ingin tahu penonton. CTA hanya digunakan jika relevan dan tidak menggantikan payoff.
8. **Jangan menyamakan padat dengan terburu-buru.** Kalimat boleh memiliki panjang dan ritme berbeda. Beri ruang jeda dan intonasi saat dibutuhkan, tetapi jangan mempertahankan kalimat yang tidak memberi nilai.

### Cara menguji hook

Sebelum naskah dinyatakan final:

- Periksa apakah 1–3 detik pertama sudah menyampaikan alasan paling kuat untuk tetap menonton.
- Bandingkan beberapa alternatif pembuka berdasarkan kekuatan fakta, kejelasan, kekhususan, rasa penasaran, dan kesesuaiannya dengan isi.
- Pastikan penonton tidak perlu menunggu beberapa detik untuk mendengar informasi yang seharusnya menjadi daya tarik utama.
- Periksa apakah isi benar-benar menjawab pertanyaan atau memenuhi janji hook.
- Jika hook hanya terdengar dramatis tetapi tidak menyampaikan informasi atau pertanyaan yang jelas, tulis ulang.
- Jangan memindahkan fakta ke awal jika hasilnya membuat makna menyesatkan; tambahkan konteks singkat yang wajib agar tetap akurat.

## Fleksibilitas Durasi dan Pembagian Konten Shorts

Durasi Shorts wajib tetap di bawah batas platform: kurang dari 2,5 menit pada platform batas 2,5 menit, atau kurang dari 3 menit pada platform batas 3 menit. Batas itu wajib dan tidak boleh dilewati; isi dan pacing mengikuti kebutuhan materi, bukan target durasi yang dipaksakan.

1. Utamakan penyampaian informasi yang lengkap, jelas, dan menarik.
2. Jika naskah melebihi batas 2,5/3 menit, evaluasi apakah materi sebaiknya dibagi menjadi beberapa Shorts.
3. Pembagian harus berdasarkan kelompok informasi atau alur cerita yang logis, bukan sekadar memotong naskah berdasarkan jumlah kata atau durasi.
4. Setiap bagian harus memiliki konteks yang cukup, hook yang kuat, dan penutup yang sesuai.
5. Hindari pengulangan pembukaan atau informasi yang tidak diperlukan pada setiap bagian.
6. Jika materi tidak cocok dipecah tanpa kehilangan konteks, sarankan mengubahnya menjadi video panjang.
7. Jangan menghilangkan fakta penting hanya untuk memenuhi batas durasi.

Ketentuan tambahan:

- Batas durasi wajib dipenuhi; jangan memperpanjang naskah hanya untuk mencapai atau mendekati batas.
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

## Evaluasi retensi berdasarkan data YouTube

Gunakan data performa setelah tersedia untuk mendiagnosis naskah, bukan untuk membuat kesimpulan prematur.

- **Viewed vs swiped away (memilih menonton vs menggeser):** gunakan untuk menilai seberapa efektif pembuka membuat orang berhenti menggulir dan mulai menonton. Persentase ini bukan bukti tunggal bahwa topik menarik atau tidak menarik.
- **Audience retention (retensi audiens):** gunakan grafik untuk melihat bagian yang membuat penonton bertahan, mengulang, atau meninggalkan video. Data dapat belum tersedia segera setelah publikasi; tunggu pemrosesan YouTube sebelum menarik kesimpulan.
- Jika banyak penonton menggeser, periksa terlebih dahulu kekuatan, kejelasan, dan relevansi hook pada detik awal.
- Jika grafik turun tajam setelah pembuka, periksa apakah isi terlambat membayar rasa penasaran, bertele-tele, mengulang informasi, atau berpindah topik.
- Jika ada lonjakan atau bagian yang diputar ulang, periksa fakta, adegan, atau penyampaian pada bagian tersebut untuk menemukan pola yang dapat dipakai lagi.
- Bandingkan performa dengan konteks umur video, jumlah penayangan, sumber traffic, dan ketersediaan data. Jangan menyebut angka sebagai “bagus” atau “buruk” tanpa konteks atau pembanding yang memadai.
- Ubah temuan menjadi tindakan spesifik untuk naskah berikutnya: pindahkan fakta utama, tulis ulang hook, ringkas bagian yang turun, atau kembangkan bagian yang terbukti menarik.
- Jangan mengklaim sebab-akibat hanya dari satu grafik. Perlakukan data sebagai petunjuk untuk diuji pada konten berikutnya.

## Standar pengambilan keputusan

Sebelum naskah final, tentukan format konten:

1. Pahami keseluruhan materi.
2. Tentukan pesan utama.
3. Evaluasi apakah materi cocok untuk satu Shorts, serial Shorts, atau video panjang.
4. Jelaskan alasan pemilihan format kepada pengguna.
5. Jika memilih serial, susun pembagian berdasarkan alur informasi yang logis.
6. Perkirakan durasi berdasarkan naskah dan kecepatan voice-over, bukan jumlah kata secara kaku.

Jangan mengubah format konten secara sepihak jika berdampak besar pada ruang lingkup produksi; ajukan rekomendasi terlebih dahulu.

## Pembelajaran dari revisi konten

Sebelum merancang atau menulis Shorts, periksa `catatan-revisi.md` pada folder konten yang sedang dikerjakan. Terapkan pelajaran yang relevan pada hook, alur, karakter, kepadatan, payoff, dan keputusan produksi; jangan memaksakan pelajaran yang tidak sesuai konteks. Untuk konten baru, gunakan catatan konten lain hanya jika topik atau masalahnya relevan.Sebelum merancang atau menulis Shorts, periksa `catatan-revisi.md` pada folder konten yang sedang dikerjakan. Untuk konten baru, baca `.agents/knowledge/revisi/indeks.md` bila tersedia, lalu rangkuman kategori yang sesuai. Terapkan prinsip tervalidasi pada hook, alur, karakter, kepadatan, payoff, dan keputusan produksi; perlakukan temuan sementara sebagai hipotesis yang perlu diuji. Jangan memaksakan pelajaran yang tidak sesuai konteks dan buka catatan sumber jika detail kasus diperlukan.

Setiap revisi bermakna yang sudah diterapkan wajib dicatat di `catatan-revisi.md` pada folder konten yang sama. Jika file belum ada, buat saat revisi bermakna pertama, bukan sebagai file kosong. Catat masalah/masukan, penyebab yang didukung bukti, perubahan, hasil evaluasi, pelajaran, dan status apakah sudah terverifikasi atau masih perlu diuji. Koreksi kecil seperti typo tidak perlu dicatat satu per satu.

Saat mengevaluasi konten berikutnya, gunakan hasil baru untuk menguji kembali pelajaran terdahulu. Jika pola kesalahan berulang pada beberapa konten dan didukung bukti, rangkum aturan yang berlaku umum ke skill terkait. Jangan mengubah satu kasus menjadi aturan universal atau mengklaim dampak performa tanpa data. Riwayat per konten tetap disimpan; skill memuat prinsip yang sudah cukup tervalidasi.

## Alur produksi

### 1. Tetapkan brief pendek

Tentukan tujuan, audiens, topik, satu pesan utama, format (vertikal/horizontal), dan batas durasi platform (kurang dari 2,5 menit atau kurang dari 3 menit). Durasi wajib mematuhi batas itu; detail lain mengikuti kebutuhan materi. Jika detail belum cukup, tetapkan asumsi wajar dan ajukan satu klarifikasi jika perlu.

### 2. Pilih sumber materi

- **Dari master:** pilih bagian narasi yang memiliki konteks cukup dan dapat dipahami sendiri. Catat titik masuk/keluar secara lokal.
- **Tanpa master:** susun naskah pendek dari nol dengan satu ide inti, tanpa pengembangan berlebih.

### 3. Riset dan verifikasi

Gunakan skill `verifikasi-fakta-dan-sumber`. Pendek masih harus memenuhi standar kebenaran faktual meski durasi pendek. Jangan mengarang angka, kutipan, atau klaim untuk kepentingan hook.

### 4. Susun naskah pendek

Gunakan skill `naskah`. Terapkan standar hook 0–3 detik dan retensi audiens di atas. Naskah pendek harus:

- Membuka dengan fakta, konflik, konsekuensi, atau pertanyaan spesifik paling kuat yang akurat.
- Memindahkan kejutan utama ke awal jika konteks memungkinkan.
- Menyampaikan satu pesan utama dengan konteks secukupnya.
- Membayar rasa penasaran tanpa menunda jawaban secara tidak perlu.
- Menghindari pengantar panjang, pengulangan, dan pengisi durasi.
- Mengakhiri dengan payoff yang sesuai.

### 5. Susun arahan visual pendek

Gunakan skill `arahan-animasi`. Pendek membutuhkan variasi shot terbatas dan pacing cepat. Satu aksi utama per klip, transisi langsung, dan visual yang mendukung hook tanpa mengganggu. Visual pembuka harus memperkuat informasi atau konflik pada hook, bukan sekadar dekorasi.

### 6. Analisis keselarasan

Audit naskah dan arahan pendek sebelum generate. Periksa kecocokan klaim dengan riset, kekuatan hook 0–3 detik, ketepatan fakta utama, apakah rasa penasaran dibayar, kepadatan setiap kalimat, payoff, cakupan narasi, fakta visual, dan konsistensi gaya. Catat `LULUS` atau `GAGAL`.

### 7. Generate dan editing

Hasilkan voice dan visual sesuai arahan final. Potong dari master bila menggunakan clipping, sesuaikan rasio, framing, caption, dan pembuka secara lokal. Pastikan visual dan caption mendukung hook sejak frame awal. Simpan semua media di luar repository.

## File proyek

Untuk setiap topik pendek, siapkan:

- `naskah.md`: teks ucapan final saja, memakai paragraf terpisah dengan baris kosong agar mudah dibaca.
- `naskah-generate-audio/generate-aistudio.md`: dua bagian berlabel `Style instructions:` + `Text:`; `Text:` memuat narasi final satu blok tanpa baris kosong dan tanpa elipsis.
- `naskah-generate-audio/generate-elevenlabs.md`: narasi final satu blok + tag resmi inline, tanpa baris kosong dan tanpa elipsis.
- `arahan-video.md`: panduan visual yang tersinkron dengan naskah.
- `riset-sumber.md`: sumber dan verifikasi klaim bila diperlukan.

Jangan buat folder Shorts atau simpan media di repository.

## Pemeriksaan mutu

- Satu pesan utama yang jelas, padat, dan tidak berbelit-belit.
- Hook 0–3 detik langsung menyampaikan alasan kuat untuk menonton.
- Fakta atau kejutan terkuat muncul di awal bila konteks memungkinkan, bukan sengaja ditahan.
- Hook akurat, spesifik, relevan, dan dibayar oleh isi.
- Tidak ada salam, pengantar umum, pengulangan, atau kalimat pengisi.
- Setiap kalimat menambah nilai; hapus kalimat yang tidak memberi informasi atau dampak cerita.
- Isi segera mengembangkan dan membayar rasa penasaran setelah hook.
- Penutup memberi payoff yang memuaskan.
- Durasi wajib di bawah batas 2,5/3 menit platform; isi tidak dipaksa mengisi waktu.
- Data viewed vs swiped away dan grafik retensi digunakan setelah tersedia, dengan mempertimbangkan konteks dan keterbatasannya.
- Visual dan voice tersinkron, satu aksi utama per klip.
- Klaim faktual dapat ditelusuri ke sumber.
- Tidak ada media hasil generate yang masuk repository.
