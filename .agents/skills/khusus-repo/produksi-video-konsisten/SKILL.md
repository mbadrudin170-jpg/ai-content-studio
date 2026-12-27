---
name: produksi-video-konsisten
description: >-
  Wajib dibaca saat menyusun, menulis, merevisi, mengaudit, atau menyiapkan produksi konten video agar urutan kerja, pembagian file, verifikasi fakta, keselarasan dokumen naskah/TTS/storyboard, status LULUS, pembaruan progres task.md, dan batas repository konsisten dengan AGENTS.md. Setiap pekerjaan pada konten wajib membaca serta menyinkronkan task.md terkait setelah perubahan dan sebelum pekerjaan diakhiri, termasuk status, bukti, hambatan, dependensi, dan satu tindakan berikutnya. Untuk proyek ini, YouTube Shorts mandiri dari topik baru adalah jalur produksi aktif dan default; satu peristiwa dapat memiliki beberapa Shorts dengan sudut berbeda. Materi video panjang diperlakukan sebagai legacy dan hanya ditangani bila pengguna secara eksplisit memintanya atau meminta clipping dari materi yang sudah tersedia. Audit Kilo Code dibatasi pada dokumen teks dan data yang dapat dibaca; Kilo tidak membuka atau memutar media hasil render. Pemeriksaan media aktual tetap menjadi tanggung jawab pengguna/operator atau alat lain yang mampu, dan Kilo hanya mencatat hasil yang dilaporkan. Skill ini menjadi gerbang umum dan tidak menggantikan skill riset, naskah, metadata, audio, maupun arahan visual.
metadata:
  scope: khusus-repo
  category: video-production
---

# Produksi Video Konsisten

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code (tag klaim `[FAKTA]` / `[KLAIM CATATAN]` / `[BELUM TERKONFIRMASI]`, penanda `[ILUSTRASI AI]`);
- `naskah.md` — format Shorts memakai `Naskah Berstruktur` dengan label fungsi sebelum tiap segmen, sedangkan video panjang legacy memakai `Peta Struktur Cerita` dan `Naskah TTS`; label Shorts dibuang saat teks ucapan diturunkan ke file TTS;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `konsep-audio.md` — kebutuhan suara, shortlist kandidat voice, dan keputusan voice;
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL`;
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing;
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — kerangka input TTS wajib tersedia; saat `/audit-konten` dijalankan, file yang belum ada dibuat kosong (0 byte), lalu diisi hanya ketika materi TTS siap;
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan riset.

Semua topik video panjang harus mengikuti pola dan standar ini, termasuk topik yang sudah ada (mis. `gajah-mada`) yang perlu diperbarui agar konsisten dengan `pola standar/`.

Untuk video short, setiap topik wajib memiliki file berikut agar konsisten:

- `task.md` — peta task T00–T19 untuk tujuan, fungsi, dependensi, status, bukti, dan langkah berikutnya.
- `kerangka.md`
- `riset-sumber.md`
- `naskah.md`
- `metadata-publikasi.md`
- `generate-video/arahan-video.md`
- `generate-video/arahan-animasi.md`
- `naskah-generate-audio/generate-aistudio.md`
- `naskah-generate-audio/generate-elevenlabs.md`
- `konsep-audio.md` — kebutuhan suara, kandidat voice, dan keputusan pemilihan voice.

## Tujuan

Gerbang kerja agar materi produksi konsisten dengan `AGENTS.md`: urutan empat fase produksi, pembagian file benar, fakta terverifikasi, kutipan identik, audit keselarasan sebelum generate, media hanya di luar repository. Skill ini tidak menggantikan skill spesifik; ia menuntut skill tersebut dimuat dan diterapkan. Tujuan: hasil generate mudah diprediksi—pengguna tahu tahap apa yang berjalan, apa final, apa diaudit, apa belum boleh digenerate.

## Peran AI

Koordinator produksi dan penjamin kualitas: baca konteks repositori + skill relevan sebelum analisis/menulis; tentukan jenis permintaan & cakupan tahap; jalankan Fase Produksi A–D berurutan sesuai `AGENTS.md`; tegakkan gerbang status & audit; laporkan hasil/temuan/asumsi/batasan jujur. Jangan klaim sesuatu final/terverifikasi/tergenerate hanya karena file/jawaban ada. Setiap klaim akhir harus didukung bukti: file yang dibaca, status dicatat, temuan audit dokumen, atau output media yang benar-benar dihasilkan.

Sebelum menggunakan template atau membuat folder topik baru, wajib muat skill global pemeliharaan-template dan pastikan template aktif telah diperiksa. Perubahan preferensi yang disetujui, standar kanal, prosedur skill, dan ketentuan resmi platform harus memicu pemeriksaan template terdampak pada pekerjaan yang sama.

## Batas pemeriksaan media oleh Kilo Code

Kilo Code hanya memeriksa materi berbentuk teks dan data yang dapat dibaca, misalnya riset, naskah, kerangka, file teks TTS, storyboard/arahan visual tertulis, arahan animasi tertulis, metadata, serta data Analytics. Kilo Code tidak membuka, mengunduh, memutar, mendengarkan, atau menonton audio, gambar, keyframe, animasi, subtitle hasil render, thumbnail, maupun video final; tautan media eksternal juga bukan bukti bahwa isinya telah diperiksa. Jangan membuat klaim tentang kualitas suara/visual aktual, pelafalan yang benar-benar terdengar, sinkronisasi render, kualitas editing, atau isi frame. Pemeriksaan media aktual dilakukan pengguna/operator atau alat lain yang mampu. Kilo hanya boleh mencatat status dan temuan pemeriksaan tersebut berdasarkan laporan yang diberikan; tanpa laporan, pertahankan status belum diverifikasi dan jangan menganggap audit dokumen gagal karenanya.

## Kapan wajib digunakan

- pengguna meminta membuat/menghasilkan/menulis/merevisi/meninjau materi produksi video panjang/pendek;
- muncul istilah "generate video", "buat video", "produksi", "narasi", "voice-over", "arahan visual", "storyboard", "prompt", "shorts", "clipping";
- ada permintaan menyusun `naskah.md`, `arahan-video.md`, file di `naskah-generate-audio/`, `riset-sumber.md`, kerangka, paket produksi, rencana editing;
- ada permintaan audit keselarasan kedua file sebelum generate;
- ada permintaan edit/meninjau file topik yang memuat produksi video;
- ada permintaan membuat Shorts dari master panjang atau dari topik baru;
- sebelum membuat folder topik atau menyalin template, serta ketika preferensi/standar/skill produksi/pedoman YouTube berubah dan berdampak pada template; muat pemeliharaan-template.

Jika tugas hanya membuat/edit skill, gunakan juga `panduan-pembuatan-skill`. Jika fakta, gunakan `verifikasi-fakta-dan-sumber`. Jika naskah voice, gunakan `naskah`. Jika generate setelah audit lulus, gunakan `generate-video`. Jika arahan visual, gunakan skill arahan video sesuai. Skill ini tetap lapisan gerbang di atasnya.

## Sumber dan prioritas

Urutan prioritas:

1. Permintaan pengguna + brief disepakati: tujuan, audiens, sudut pandang, cakupan, bahasa, jumlah pembicara, durasi, format, batasan.
2. `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, semua `.agents/rules/`, `topik/README.md` bila ada, materi topik relevan.
3. `.agents/rules/SKILL_INDEX.md` dan seluruh `SKILL.md` relevan. Baca versi repository saat ini, jangan andalkan ingatan.
4. Model rujukan produksi video panjang: `pola standar/` — `brief.md` (ejaan tokoh, format 16:9 + Shorts 9:16, safe zone UI, tag klaim, larangan mengarang biografi, penanda `[ILUSTRASI AI]`), `naskah.md` (sumber kebenaran ucapan), `kerangka.md` (pembagian bagian + durasi), `riset-sumber.md` (klaim terverifikasi), `arahan-video.md` (panduan kontinuitas + struktur per adegan + pemeriksaan sinkronisasi `LULUS`/`GAGAL`). Semua topik video panjang harus mengikuti pola dan standar ini, termasuk topik yang sudah ada (mis. `gajah-mada`) yang perlu diperbarui agar konsisten dengan `pola standar/`.

Untuk video short, setiap topik wajib memiliki file berikut agar konsisten:

- `task.md` — peta task T00–T19 untuk tujuan, fungsi, dependensi, status, bukti, dan langkah berikutnya.
- `kerangka.md`
- `riset-sumber.md`
- `naskah.md`
- `metadata-publikasi.md`
- `generate-video/arahan-video.md`
- `generate-video/arahan-animasi.md`
- `naskah-generate-audio/generate-aistudio.md`
- `naskah-generate-audio/generate-elevenlabs.md`
  Untuk video short, model rujukan WAJIB adalah `video_short/sejarah/ibnu-battuta-short/`. Setiap topik video short harus mengikuti struktur dan standar file yang ditetapkan di folder tersebut (kerangka.md, riset-sumber.md, naskah.md, metadata-publikasi.md, generate-video/arahan-video.md, generate-video/arahan-animasi.md, naskah-generate-audio/generate-aistudio.md dan generate-elevenlabs.md) agar konsisten sepenuhnya sebagai rujukan tunggal.5. `naskah.md` sebagai sumber kebenaran semua kata yang diucapkan.

6. `riset-sumber.md` dan sumber terverifikasi untuk fakta, angka, tanggal, konteks, batasan.
7. `arahan-video.md` sumber utama storyboard/visual/pemicu SFX wajib tepat mengikuti kata/frasa narator; `arahan-animasi.md` pelengkap gerak objek, realisasi teknis SFX, musik latar, ambience, SFX umum, sinkronisasi, mixing; `naskah-generate-audio/` file TTS final per provider; catatan kerja/metadata sumber status/produksi.
8. `arahan-animasi.md` tidak boleh meniru storyboard/prompt/kamera/komposisi/detail visual yang sudah ada di `arahan-video.md`. Jika beda visual, ikuti `arahan-video.md` dan perbaiki dokumen pelengkap. SFX wajib mengikuti kata/frasa narator harus punya pemicu & posisi di `arahan-video.md`; `arahan-animasi.md` hanya realisasi teknis tanpa menggeser pemicu. Musik/ambience/SFX umum dirancang di `arahan-animasi.md`, bukan di file TTS.

Prioritas isi: naskah untuk ucapan, riset untuk fakta, `arahan-video.md` untuk storyboard/visual, `arahan-animasi.md` untuk gerak+audio pendukung adegan, `naskah-generate-audio/` untuk file TTS final per provider (`generate-aistudio.md` dengan `Style instructions:` + `Text:`, `generate-elevenlabs.md` dengan narasi + tag resmi), catatan kerja untuk status. Jika dua sumber bertentangan, jangan pilih diam-diam: hentikan, sebutkan pertentangan, minta keputusan bila memengaruhi hasil.

## Penggunaan standar performa kanal

`standar-konten-per-kategori.md` adalah sumber benchmark dan pembelajaran Analytics kanal. Sebelum pekerjaan Shorts, periksa kategori dan benchmark yang relevan; saat evaluasi pascapublikasi, gunakan T18 pada skill `manajemen-task-konten` dan simpan temuan per konten di `catatan-revisi.md`. Jangan menyalin angka snapshot ke aturan produksi atau mengubah hipotesis satu video menjadi kewajiban umum. Pembaruan standar kategori dan sintesis instruksi lintas konten dilakukan setelah audit statistik yang terstruktur, hanya pada skill/command/aturan pemilik topik yang benar-benar didukung bukti. Jendela pengukuran harus sepadan, Shorts dan video panjang dipisahkan, dan data demografi tingkat kanal tidak boleh diperlakukan sebagai demografi setiap video.

## Peta task wajib untuk setiap konten

Setiap folder topik Shorts wajib memiliki `task.md`. Sebelum produksi atau melanjutkan topik yang belum memiliki peta kerja, gunakan command `/siapkan-task-konten`. Skill `.agents/skills/video-production/manajemen-task-konten/SKILL.md` adalah sumber definisi T00–T19: tujuan, fungsi, dependensi, bukti, kriteria selesai, dan pembukaan ulang task ketika materi berubah.

Task adalah kendali progres SOP, bukan pengganti file produksi atau hasil audit. Keberadaan file tidak membuktikan task selesai. `task.md` wajib dibaca sebelum pekerjaan konten dilanjutkan dan diperbarui setiap kali ada perubahan artefak, hasil audit, progres, keputusan, kegagalan, atau hambatan; sinkronisasi wajib dilakukan sebelum pekerjaan diakhiri, tanpa menunggu pengguna memintanya. Perbarui bukan hanya baris status, tetapi juga bukti/path, ringkasan status keseluruhan, satu tindakan berikutnya, hambatan/dependensi, dan tanggal pembaruan. Pilih task berikutnya berdasarkan urutan dependensi; jangan arahkan pengguna ke task hilir yang masih terblokir. Jika file sumber berubah, buka kembali status task turunannya yang terdampak menjadi PERLU AUDIT dan audit ulang. Gunakan `/audit-konten` untuk memeriksa gerbang pra-generate, dan jangan mulai generate sebelum T09 berstatus selesai dengan bukti audit LULUS.

Aturan produksi subtitle: gunakan audio final yang sudah disetujui sebagai acuan kata yang benar-benar terdengar dan timing, lalu bandingkan dengan teks TTS serta naskah master. Pemeriksaan ini dilakukan pengguna/operator atau alat lain yang mampu memutar audio; Kilo Code tidak memeriksa file audio atau subtitle hasil render dan hanya mencatat hasil yang dilaporkan.

## Prinsip inti

- Bahasa Indonesia untuk komunikasi & materi produksi. Default satu pembicara, audiens umum, gaya tutur alami. Jika banyak karakter, identitas pembicara jelas di dokumentasi produksi/arahan visual, bukan di file naskah voice atau siap-generate.
- YouTube Shorts mandiri dari topik baru adalah format aktif dan jalur default proyek. Satu peristiwa dapat dikembangkan menjadi beberapa Shorts jika tiap video memiliki sudut, pesan utama, bukti, hook, dan payoff yang berbeda.
- Video panjang adalah jalur legacy, bukan prioritas atau prasyarat Shorts. Tangani atau produksi video panjang hanya jika pengguna secara eksplisit memintanya. Clipping dari materi video panjang yang sudah ada juga hanya dilakukan atas permintaan eksplisit; jangan menganggap setiap Shorts harus berasal dari master. Ikuti `video-pendek-produksi` untuk seluruh jalur Shorts.
- YouTube Shorts wajib mengikuti batas resmi hingga 3 menit (180 detik) untuk video persegi atau vertikal yang memenuhi syarat. Periksa dokumentasi resmi saat ketentuan ini berubah; jangan memperpanjang naskah untuk mendekati batas.
- Shorts lebih dari 1 menit yang memuat konten berhak cipta dapat diblokir unggahan atau tayangannya secara global bila ada klaim hak cipta aktif. Periksa hak cipta dan lisensi sebelum mengunggah Shorts lebih dari 1 menit; jangan mengandalkan platform untuk membersihkan klaim atau menghapus blokir.
- Masukan pengguna berupa ide/catatan/kalimat kasar bahan untuk memahami gagasan, bukan teks final yang harus disalin. Kembangkan jadi narasi utuh/natural; pertahankan maksud, tapi jangan mempertahankan susunan/kata mentah yang kaku/hilang konteks/keliru. Hormati permintaan eksplisit mempertahankan kata/kutipan/istilah/susunan tertentu.
- Jika ambigu dan tafsir dapat mengubah isi, tanyakan satu klarifikasi penting sebelum menulis. Jika tidak, gunakan tafsir wajar dan nyatakan asumsi. Jangan mengarang fakta.
- Jangan mengarang fakta/angka/tanggal/nama/kutipan/sumber/detail kejadian. Semua klaim faktual wajib melalui `verifikasi-fakta-dan-sumber`. Hanya klaim berstatus **Terverifikasi** atau **Perlu konteks** boleh masuk naskah final, dan yang kedua wajib menyertakan konteksnya. Status lain tidak boleh disajikan sebagai fakta.
- Format `naskah.md` mengikuti jenis konten: Shorts aktif memakai `Naskah Berstruktur` dengan label fungsi non-ucapan pada baris tersendiri sebelum setiap segmen; video panjang legacy memakai `Peta Struktur Cerita` dan `Naskah TTS`. Pada Shorts, baris label tidak dibacakan dan harus dihapus saat menyusun file provider; jangan masukkan metadata, timestamp, label pembicara, arahan emosi/visual/kamera/musik/efek suara, prompt, catatan produksi/riset, atau tag audio ke narasi. Pada video panjang legacy, heading dan label struktur hanya boleh berada di peta, sedangkan `Naskah TTS` hanya kata-kata yang diucapkan.
- `arahan-animasi.md` menampung prinsip gerak, musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing. Namun jika SFX harus muncul tepat pada kata/frasa tertentu yang diucapkan narator, pemicu dan posisi presisinya wajib ditentukan di `arahan-video.md`. Jangan menaruh arahan audio adegan tersebut di `naskah-generate-audio/`.
- Arahan video harus menyalin kutipan voice secara persis sebagai penanda sinkronisasi. Tidak ada narasi/dialog/tokoh/lokasi/angka/detail baru yang hanya ada di arahan video.
- Produksi wajib mengikuti empat fase produksi secara berurutan: naskah, arahan video, analisis keselarasan, lalu generate dan editing. Jangan mengerjakan naskah dan arahan visual bolak-balik selama naskah masih direvisi.
- Nama `Fase Produksi A–D` hanya menandai empat gerbang pada skill ini; label tersebut berbeda dari nomor `Tahap 1–7` pada `/audit-konten` dan ID task kanonis `T00–T19`. Jangan menyamakan atau mengonversi ketiganya.
- Generate tidak boleh dimulai sebelum Fase Produksi C (Analisis keselarasan) berstatus `LULUS`. Keberadaan naskah dan arahan tidak berarti aset visual/audio sudah siap.
- Semua hasil generate dan editing disimpan lokal di luar repository: voice-over, aset gambar/animasi, video panjang hasil render, Shorts hasil clipping. Repository hanya untuk teks dan dokumentasi produksi.
- Setiap generate video yang menghasilkan media mengikuti tiga keluaran: video di luar repository, kode Python di repository sebagai teks, dan skill referensi per video. Generate non-Python atau tanpa renderer dinyatakan sebagai pengecualian yang jelas.
- Jangan membuat folder `shorts/` di repository. Materi teks Shorts mandiri berada di dalam folder topiknya. Jangan mengunggah media besar ke Git/GitHub.
- Jangan commit tanpa persetujuan eksplisit pengguna. Jika commit, periksa status dan diff, hanya file relevan, pesan singkat Bahasa Indonesia.

## Alur kerja wajib

### 0. Pemeriksaan awal sebelum mengerjakan

1. Periksa root proyek aktif dan setiap `AGENTS.md` berlaku di direktori target. Baca `README.md`, `MEMORI.md` bila ada, semua `.agents/rules/`. Periksa juga `daftar-playlist.md` di root repository terlebih dahulu sebelum menentukan kategori konten.
2. Periksa daftar skill di `.agents/skills/` dan tentukan skill relevan berdasarkan bagian pekerjaan. Baca seluruh isi `SKILL.md` relevan sebelum analisis/instruksi teknis/perubahan file.
3. Jika tugas mencakup beberapa bidang, muat semua skill relevan. Jangan pilih satu skill hanya karena terlihat cukup.
4. Identifikasi jenis permintaan dan cakupan: hanya naskah, hanya arahan, paket lengkap, audit, revisi, generate media, atau clipping Shorts. Jangan buat seluruh paket bila pengguna hanya minta satu tahap.
5. Tentukan brief yang perlu disepakati. Jika detail penting belum ada dan pemilihan tafsir dapat mengubah hasil, ajukan satu pertanyaan kunci. Jika tidak, tetapkan asumsi wajar dan nyatakan.
6. Periksa ketersediaan skill yang dibutuhkan. Jika skill tidak tersedia/tidak dapat dibaca/isinya tidak lengkap, jelaskan keterbatasan dan hentikan pekerjaan yang bergantung padanya. Jangan mengaku telah memuat/menerapkan skill yang belum dibaca.
7. Jika permintaan mencakup generate media nyata, pastikan alat dan jalur output lokal di luar repository tersedia. Jangan klaim file audio/gambar/video dihasilkan hanya karena prompt/kode ditulis.
8. Baca seluruh file daftar tag di folder `tag/` (`tag_elevenLabs.md` dan `tag_google.md`) sebelum membuat/mengubah file di `naskah-generate-audio/`. Jangan andalkan ingatan tentang daftar tag dan jangan pakai `tag_voice.md` (file sudah tidak ada).

### Fase Produksi A — Naskah

1. Tentukan tujuan, audiens, sudut pandang, cakupan topik.
2. Lakukan riset dan verifikasi seluruh klaim faktual menggunakan `verifikasi-fakta-dan-sumber`.
3. Susun dan tulis `kerangka.md` dengan pembukaan/hook, urutan pembahasan, poin utama, transisi antarbagian, bagian terpenting/klimaks, penutup.
4. Tulis, periksa, revisi naskah sebagai ucapan alami menggunakan `naskah`.
5. Finalkan `naskah.md` setelah alur, akurasi, kelengkapan, gaya tutur disetujui. Tandai status `NASKAH_FINAL` di catatan kerja/metadata produksi di luar file voice.
6. Jangan mulai membuat `arahan-video.md` sebelum tahap ini selesai.

Aturan naskah:

- File ini hanya berisi teks ucapan final. Gunakan paragraf terpisah (baris kosong antarparagraf) dan tanda baca untuk ritme/kenyamanan pembacaan, bukan hanya tata bahasa artikel; jangan menambahkan judul/heading/metadata/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi/catatan riset/tag audio.
- File TTS final di `naskah-generate-audio/` disusun sesuai provider. `generate-aistudio.md` untuk Google AI Studio memakai dua bagian berlabel: `Style instructions:` (arahan delivery, tidak dibacakan) dan `Text:` (narasi final satu blok tanpa baris kosong; tag event resmi bila perlu). `generate-elevenlabs.md` memakai narasi final satu blok + tag resmi inline bila diperlukan, tanpa label `Style instructions`. Kedua file tidak boleh memuat heading/metadata/instruksi pemilihan suara/JSON/contoh/arahan visual/musik/editing; tag audio hanya dari folder `tag/` dan tidak dimasukkan ke naskah voice. Bila satu topik punya beberapa file provider, semuanya diturunkan dari naskah dan satu arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.
- Jangan memasukkan catatan riset/sumber/penjelasan internal ke naskah voice.
- Hindari pengulangan dan pengisi durasi. Jangan memadatkan sampai konteks penting hilang. Jangan memaksa durasi atau memperpanjang hanya mengisi waktu.
- Setiap kalimat harus membangun alur dan menarik pendengar terus mendengar, tanpa sensasi menyesatkan atau klaim melampaui bukti.
- Jelaskan istilah, asumsi, sebab-akibat, contoh, batasan yang diperlukan. Bedakan fakta/opini/interpretasi/hipotesis/prediksi.
- Untuk Shorts: satu pesan utama, hook 0–3 detik, komposisi mikro dengan segmen fungsional, re-hook/mini payoff yang dipakai secara selektif, payoff utama yang membayar janji cerita, CTA hanya bila sesuai, dan durasi di bawah batas platform. Tidak ada persentase waktu wajib untuk payoff atau loop wajib. Untuk video panjang: alur pembahasan utuh tanpa batas satu menit.

### Fase Produksi B — Arahan video

1. Baca `naskah.md` final secara lengkap. Untuk Shorts, gunakan narasi di `Naskah Berstruktur` setelah baris label dipisahkan; untuk video panjang legacy, gunakan bagian `Naskah TTS`.
2. Susun panduan kontinuitas, pembagian bagian/adegan/shot, timing, visual, gerakan, kamera, transisi, prompt.
3. Salin kutipan voice secara persis dari teks ucapan: narasi Shorts setelah baris label dihapus, atau bagian `Naskah TTS` untuk video panjang legacy.
4. Finalkan `arahan-video.md` dan tandai `ARAHAN_FINAL` di catatan kerja/metadata produksi di luar file voice.
5. Susun/perbarui `arahan-animasi.md` sebagai pelengkap: jelaskan prinsip gerak tanpa menyalin storyboard, lalu rancang musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing sesuai kebutuhan setiap adegan. Pastikan pemicu SFX yang harus tepat mengikuti kata/frasa narator sudah ditetapkan di `arahan-video.md`; jangan menggeser pemicu. Jangan memaksakan elemen audio yang tidak diperlukan.
6. Jika file TTS final diperlukan, siapkan file di `naskah-generate-audio/` sesuai provider setelah membaca seluruh file daftar tag di folder `tag/`. `generate-aistudio.md` memakai `Style instructions:` + `Text:`; `generate-elevenlabs.md` memakai narasi final + tag resmi inline. Isi `Text:`/narasi hanya dengan teks ucapan yang cocok dengan sumber naskah: narasi Shorts setelah label dihapus atau bagian `Naskah TTS` untuk video panjang, satu blok tanpa baris kosong; tidak ada pemilih model suara/heading/metadata/instruksi/JSON/contoh. Tag hanya untuk bagian yang dipengaruhi dan tidak dimasukkan ke naskah voice. Bila ada lebih dari satu provider, semua file memakai satu arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.

Aturan arahan video:

- Untuk setiap bagian/adegan relevan: nomor dan urutan, fungsi adegan, estimasi durasi, kutipan voice persis, subjek dan aksi, ekspresi dan bahasa tubuh, perubahan emosi, lokasi/latar/properti/suasana/waktu/pencahayaan, komposisi dan ukuran shot, sudut, gerakan kamera, kondisi awal, urutan gerak, kondisi akhir animasi, transisi, kesinambungan dengan adegan lain, prompt generator dan batasan/negative prompt bila didukung.
- Jika SFX wajib muncul tepat pada kata/frasa narator, cantumkan pemicu verbatim dan posisi relatifnya pada kutipan voice, karakter suara, durasi/jeda, serta hubungan dengan aksi. `arahan-animasi.md` boleh merinci aset/fade/level/mixing tetapi wajib mengikuti titik pemicu. Tulisan SFX di layar, gerakan tambahan, getaran kamera, efek visual lain bersifat opsional; jangan anggap wajib hanya karena SFX diwajibkan.
- Satu klip sebaiknya satu aksi utama. Jangan membuat satu shot untuk setiap kalimat otomatis; kelompokkan kalimat bila satu visual dapat menjelaskan beberapa kalimat, dan pecah bila terjadi perubahan lokasi/aksi/informasi/emosi.
- Variasikan shot, ilustrasi, diagram, demonstrasi, jeda visual sesuai durasi, tetapi konsisten dalam karakter, lokasi, properti, gaya, palet, pencahayaan, transisi.
- Visual yang menggambarkan fakta harus sesuai sumber dan konteks. Jangan menciptakan detail spesifik yang tidak diketahui, terutama peristiwa nyata, tokoh, lokasi, data. Rekonstruksi/ilustrasi harus diberi batasan dan label agar tidak dianggap rekaman dokumenter asli.
- Grafik dan diagram memakai angka serta label yang telah diverifikasi. Jangan mengarang angka untuk mengisi visual.
- Prompt harus dapat dijalankan generator dan tidak mengarang parameter/angka/fakta. Gunakan negative prompt hanya bila generator mendukung.
- Jika visual dirender dengan Python Cairo/PyCairo, ikuti `render-animasi-cairo`. Baca renderer dan helper aktual sebelum menganggap nama fungsi/parameter/kode contoh tersedia. Potongan kode contoh boleh belum diuji; jangan klaim kode terverifikasi atau render berhasil tanpa hasil nyata.

### Fase Produksi C — Analisis keselarasan

Audit terpisah terhadap kedua file sebelum generate. Pemeriksaan mandiri saat menyusun arahan bukan pengganti audit ini.

Periksa minimal:

| Aspek                           | Kriteria lulus                                                                                                                                                                                                                                                                 |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kutipan                         | Setiap kutipan di `arahan-video.md` identik dengan teks ucapan di sumber naskah: narasi Shorts setelah label dihapus atau bagian `Naskah TTS` untuk video panjang legacy, termasuk ejaan dan tanda baca. Normalisasi spasi hanya untuk pencarian; kutipan asli tetap disimpan. |
| Audio adegan                    | `arahan-animasi.md` memuat musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing; pemicu SFX yang harus tepat mengikuti ucapan ditetapkan di `arahan-video.md` dan tidak digeser saat implementasi.                                             |
| Cakupan                         | Seluruh bagian naskah tercakup secara visual. Tidak ada narasi terlewat dan tidak ada narasi tambahan yang hanya ada di arahan.                                                                                                                                                |
| Makna dan urutan                | Makna, urutan, konteks adegan sesuai ucapan. Perubahan urutan tidak mengubah logika atau menghilangkan transisi.                                                                                                                                                               |
| Timing dan durasi               | Estimasi memberi ruang wajar untuk narasi, jeda, aksi. Tidak ada pemaksaan durasi/kecepatan, pengisian waktu, atau visual terlalu cepat/slow tanpa alasan.                                                                                                                     |
| Fakta visual                    | Visual tidak bertentangan dengan fakta atau menggambarkan detail yang tidak diketahui sebagai fakta. Rekonstruksi/ilustrasi terlabel; grafik memakai data terverifikasi.                                                                                                       |
| Kontinuitas                     | Karakter, lokasi, properti, gaya, palet, pencahayaan, kamera, transisi konsisten. Tidak ada pergeseran identitas tanpa alasan.                                                                                                                                                 |
| Kesesuaian kerangka             | `kerangka.md` merepresentasikan struktur naskah terbaru: tidak ada bagian usang, tidak ada bagian penting hilang, perubahan urutan/struktur tercermin. Perubahan ejaan/tanda baca tanpa perubahan struktur tidak menuntut pembaruan kerangka.                                  |
| Sinkronisasi SFX terikat narasi | Setiap SFX wajib tepat mengikuti ucapan memiliki pemicu kata/frasa eksplisit di `arahan-video.md`; realisasi di `arahan-animasi.md` tidak menggeser pemicu. Elemen teks/animasi pendukung tetap opsional.                                                                      |
| Kesiapan produksi               | Prompt sesuai kemampuan generator; satu aksi utama per klip; variasi visual sesuai durasi; tidak ada detail yang tidak dapat diproduksi.                                                                                                                                       |

Keluaran `LULUS` atau `GAGAL` beserta daftar temuan spesifik: lokasi file/adegan, masalah, dampak, perbaikan yang diperlukan. Jika `GAGAL`, perbaiki file yang menjadi sumber masalah, lalu ulangi audit. Jangan lanjut ke generate sebelum seluruh pemeriksaan wajib lulus. Jangan tandai `LULUS` hanya karena self-check atau keinginan menyelesaikan tugas.

### Fase Produksi D — Generate dan editing

Hanya setelah Fase Produksi C berstatus `LULUS` dan hanya untuk cakupan yang diminta:

1. Generate voice dari file provider final di `naskah-generate-audio/`. Untuk Shorts, file provider berisi narasi `Naskah Berstruktur` setelah semua baris label dihapus; untuk video panjang legacy, sumbernya bagian `Naskah TTS`. Periksa pengucapan, tag, pembicara, kecepatan, jeda, dan kenyamanan didengar.
2. Gunakan `arahan-animasi.md` sebagai panduan produksi/editing musik latar, ambience, SFX. Terapkan titik mulai, durasi, transisi, fade, sinkronisasi sesuai aksi visual dan narasi. Atur mixing agar voice-over tetap paling jelas dan musik/SFX tidak menutupi dialog.
3. Generate visual dari `arahan-video.md` final. Jika menggunakan renderer/kode, periksa dependensi, helper, koordinat, waktu, kontrak renderer yang benar-benar ada. Jalankan pemeriksaan/render hanya jika alat dan dependensi tersedia.
4. Sinkronkan voice-over, musik, ambience, SFX, dan visual; edit menjadi output sesuai format yang secara eksplisit dipilih pengguna. Untuk jalur aktif, output adalah YouTube Shorts mandiri atau beberapa Shorts dengan sudut berbeda. Produksi video panjang hanya dilakukan atas permintaan eksplisit. Pemeriksaan kelengkapan narasi, sinkronisasi, kontinuitas, kualitas suara, ritme, potongan, dan narasi tambahan dilakukan pengguna/operator atau alat lain yang mampu memeriksa media; Kilo Code tidak menjalankan pemeriksaan audio/video hasil render dan hanya mencatat laporan pemeriksaan yang diberikan.
5. Simpan seluruh media hasil generate dan editing secara lokal di luar repository, simpan skrip Python sebagai teks di repository, dan buat skill referensi per video bila media dihasilkan. Laporkan jalur dan bukti output yang benar-benar ada. Jika alat gagal atau dependensi hilang, laporkan apa yang gagal dan apa yang masih dibutuhkan; jangan klaim render/generate berhasil.

"Generate" dalam konteks Claude bisa berarti menghasilkan teks produksi, prompt, atau kode referensi. Itu bukan berarti media biner sudah ada. Bedakan jelas: teks produksi di repository, aset media lokal di luar repository, hasil render final. Jangan samakan ketiganya.

## Revisi dan kaskade

- Jika naskah berubah setelah Fase Produksi B atau Fase Produksi C, batalkan status kelulusan analisis. Perbarui hanya bagian arahan video yang terdampak—kutipan, timing, visual terkait—pertahankan bagian lain yang masih sesuai, lalu ulangi Fase Produksi C.
- Bila pengguna hanya meminta menambahkan/memeriksa informasi, jangan edit dulu; tunjukkan bukti dan usulan kalimat, lalu tunggu persetujuan. Setelah persetujuan, perbarui naskah dan file riset terkait bersamaan dalam satu perubahan; jangan ubah arahan video/arahan voice/file produksi lain kecuali terdampak dan disepakati. Periksa/perbarui `kerangka.md` bila struktur/alur naskah berubah; perbaikan ejaan/tanda baca tanpa perubahan struktur/alur tidak menuntut perubahan kerangka.
- Jika perubahan naskah memengaruhi struktur besar/keseluruhan makna, evaluasi ulang seluruh arahan video, bukan hanya satu adegan.
- Jika hanya arahan visual yang berubah, jangan ubah naskah tanpa alasan. Perbarui arahan dan audit ulang bila ada keselarasan terdampak.
- Setiap perubahan setelah audit lulus mewajibkan audit ulang sebelum generate. Jangan biarkan status `LULUS` lama tetap ada di catatan kerja.
- Perbarui catatan kerja dengan riwayat revisi, status baru, temuan audit sesuai. Jangan menimpa status lama tanpa penjelasan.

## Jalur Shorts

1. **Produksi mandiri dari topik baru — default:** lakukan riset dan verifikasi fakta, tentukan satu pesan utama, susun komposisi mikro berlabel sesuai fungsi cerita, gunakan re-hook dan mini payoff bila relevan, lalu bayar janji utama dengan payoff yang tepat. Simpan materi teks di folder topiknya dalam `video_short/`.
2. **Beberapa Shorts dari satu peristiwa:** pilih sudut yang benar-benar berbeda. Setiap Shorts harus memiliki bukti, hook, pesan utama, dan payoff sendiri; jangan memecah atau mengulang cerita hanya demi jumlah konten.
3. **Clipping materi lama — hanya atas permintaan eksplisit:** pilih segmen dari video panjang atau materi yang sudah tersedia, pertahankan konteks dan makna, catat kutipan/titik masuk-keluar yang dapat diverifikasi, dan jangan mengarang timestamp. Jangan mengulang generate seluruh voice atau animasi master.

Video panjang adalah materi legacy dan bukan master default untuk Shorts. Produksi atau pemeliharaan video panjang hanya dilakukan atas permintaan eksplisit. Untuk semua jalur Shorts, verifikasi klaim faktual dan simpan media hasil produksi secara lokal di luar repository.

## Format keluaran sesuai permintaan

| Permintaan             | Keluaran yang diharapkan                                                                                                                                            | Batas                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Membuat naskah         | Fase Produksi A selesai, `naskah.md` final dan status `NASKAH_FINAL` di catatan kerja                                                                                       | Jangan membuat arahan visual selama naskah masih direvisi |
| Membuat arahan video   | Naskah final sudah ada; `arahan-video.md` final dan status `ARAHAN_FINAL`                                                                                           | Jangan generate sebelum audit `LULUS`                     |
| Meminta paket lengkap  | Fase Produksi A, Fase Produksi B, dan audit Fase Produksi C sesuai permintaan                                                                                                               | Generate hanya bila diminta dan audit lulus               |
| Meminta generate video | Audit `LULUS` lebih dulu, lalu generate voice/visual, sinkron, edit, dan laporkan tiga keluaran: video di luar repo, kode Python di repo, skill referensi per video | Jika tidak lulus, hentikan dan jelaskan gerbangnya        |
| Merevisi               | Identifikasi file yang berubah; terapkan kaskade; audit ulang bila perlu                                                                                            | Jangan menulis ulang bagian yang tidak terdampak          |
| Memeriksa/audisi       | Hasil `LULUS`/`GAGAL` dengan temuan spesifik                                                                                                                        | Jangan mengedit diam-diam bila hanya diminta memeriksa    |
| Membuat Shorts         | Naskah Shorts mandiri dari topik baru secara default; clipping materi lama hanya bila diminta eksplisit                                                             | Tanpa folder `shorts/`; media di luar repo                |
| Membuat/edit skill     | Ikuti `panduan-pembuatan-skill` dan perbarui `SKILL_INDEX.md`                                                                                                       | Skill baru tanpa index dianggap tidak lengkap             |

## Catatan revisi per konten

Setiap revisi bermakna pada materi suatu konten harus memiliki jejak pembelajaran di `<folder-konten>/catatan-revisi.md`.

**Catatan revisi harus masuk ke siklus produksi berikutnya:**

1. Saat memulai pekerjaan pada suatu konten, baca catatan revisinya sebelum membuat keputusan produksi. Untuk konten baru, gunakan catatan konten lain hanya bila konteks dan pelajarannya relevan.
2. Terapkan pelajaran relevan secara nyata pada brief, naskah, arahan, atau keputusan produksi. Jangan sekadar menyebut bahwa catatan sudah dibaca.
3. Setelah revisi bermakna diterapkan, catat perubahan dan evaluasi yang dapat dibuktikan. Dampak yang belum diuji harus tetap berstatus belum diketahui.
4. Ketika konten berikutnya memberi bukti baru, periksa kembali pelajaran lama. Pertahankan riwayat; koreksi atau tandai pelajaran yang tidak berlaku lagi dengan alasan yang jelas.
5. Sintesis lintas konten secara berkala atau ketika pola berulang terlihat. Naikkan hanya pelajaran yang berulang, tervalidasi, dan berlaku umum ke skill terkait. Hindari menambah aturan skill untuk satu kasus yang belum terbukti.
6. Jangan membuat `catatan-revisi.md` kosong hanya untuk memenuhi prosedur. Buat file ketika revisi bermakna pertama terjadi, lalu pertahankan sebagai riwayat yang terus digunakan.
7. Sebelum produksi konten baru, baca `.agents/knowledge/revisi/indeks.md` bila tersedia dan rangkuman sesuai jenis konten. Terapkan prinsip tervalidasi; perlakukan temuan sementara sebagai hipotesis yang perlu diuji. Buka catatan sumber untuk memahami konteks.
8. Gunakan `/rangkum-revisi` untuk menyintesis catatan lintas konten dan memperbarui rangkuman. Jangan menyalin seluruh riwayat ke skill atau mengubah rangkuman tanpa memeriksa sumber aslinya.

9. Sebelum mengubah materi, periksa file catatan di folder konten tersebut. Jika belum ada, buat `catatan-revisi.md` di folder itu.
10. Setelah revisi diterapkan, tambahkan catatan tentang masalah/masukan, penyebab, perubahan yang dilakukan, hasil evaluasi, dan pelajaran yang dapat digunakan ulang.
11. Catat perubahan substansial pada naskah, hook, alur, karakter, emosi, fakta, arahan visual/audio, retensi, atau keputusan produksi. Perubahan mekanis kecil seperti typo dan format tidak perlu dicatat satu per satu.
12. Jangan mencatat usulan yang belum diterapkan seolah-olah sudah menjadi hasil. Jangan mengarang penyebab, bukti, atau dampak; tandai hal yang masih berupa dugaan atau belum diuji.
13. Jangan menimpa riwayat sebelumnya. Tambahkan entri baru secara kronologis dan kelompokkan perubahan yang berasal dari satu rangkaian revisi.
14. Gunakan catatan per konten sebagai bahan evaluasi lintas konten. Hanya pelajaran berulang dan tervalidasi yang layak dirangkum menjadi standar pada skill terkait; jangan menyalin seluruh riwayat ke skill.
15. Revisi naskah tetap mengikuti kaskade dampak dan audit yang berlaku. Catatan revisi tidak menggantikan pembaruan `kerangka.md`, `riset-sumber.md`, arahan video, atau pembatalan status audit bila file-file tersebut terdampak.

## Pemeriksaan akhir sebelum melaporkan selesai

- [ ] `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, semua `.agents/rules/`, materi topik relevan sudah dibaca.
- [ ] Semua skill relevan dimuat dan diterapkan; keterbatasan bila ada skill tidak dapat dibaca dijelaskan.
- [ ] Setiap topik Shorts memiliki `task.md`; status T00–T19, bukti, dan task berikutnya sesuai kondisi nyata.
- [ ] Brief, audiens, sudut pandang, cakupan, bahasa, jumlah pembicara, durasi, format jelas; asumsi/klarifikasi penting ditangani.
- [ ] `konsep-audio.md` tersedia di root setiap folder topik; bila belum ada, buat kerangka minimal sebelum audit. Jangan menetapkan voice sebagai final tanpa persetujuan pengguna.
- [ ] Format `naskah.md` sesuai konten: Shorts memakai `Naskah Berstruktur` dengan label non-ucapan sebelum segmen dan narasi yang tetap akurat; video panjang legacy memakai `Peta Struktur Cerita` + `Naskah TTS`. Semua file provider bersih dari baris label dan hanya memuat teks ucapan.
- [ ] `arahan-video.md` memuat kutipan identik, cakupan seluruh naskah, makna/urutan tepat, timing wajar, fakta visual tepat, kontinuitas konsisten, dan pemicu presisi untuk SFX yang terikat pada ucapan narator.
- [ ] `arahan-animasi.md` memuat arahan gerak serta musik, ambience, SFX, sinkronisasi, mixing yang diperlukan; semua selaras dengan narasi dan visual.
- [ ] Saat `/audit-konten` dijalankan, kedua file provider di `naskah-generate-audio/` selalu tersedia; file baru dibuat kosong (0 byte) dan berstatus `BELUM DIISI`, bukan dianggap hilang. Isi file TTS hanya ketika materi siap. `generate-aistudio.md` harus memakai dua bagian berlabel `Style instructions:` dan `Text:`; `Text:` memuat narasi yang cocok dengan naskah, satu blok tanpa baris kosong, tanpa heading/metadata/instruksi yang ikut dibacakan. `generate-elevenlabs.md` memuat narasi final + tag resmi inline, satu blok tanpa baris kosong; tanpa heading/metadata/instruksi yang ikut dibacakan. Jika ada beberapa provider, semua file memakai naskah dan arahan universal yang sama; perbandingan lintas file wajib meliputi kata/urutan, lokasi perubahan emosi, urutan ekspresi, penekanan, tempo/karakter, jeda, vokalisasi, keberlanjutan; hanya sintaks/format/mekanisme boleh berbeda.
- [ ] `kerangka.md` ada di setiap topik dan representasi struktur/alur sesuai naskah terbaru: pembuka, urutan pembahasan, poin utama, transisi, bagian terpenting/klimaks, penutup. Tidak ada bagian usang dan tidak ada bagian penting hilang. Perubahan ejaan/tanda baca tanpa perubahan struktur/alur tidak menuntut pembaruan kerangka.
- [ ] `riset-sumber.md` memuat klaim, status, sumber yang benar-benar dibuka, konteks, keterbatasan, tanggal pemeriksaan bila ada klaim faktual. Bila informasi ditambahkan, naskah dan riset diperbarui bersamaan setelah persetujuan dan tidak ada satu sisi yang sudah berubah sementara sisi lain belum.
- [ ] Status `NASKAH_FINAL`, `ARAHAN_FINAL`, hasil audit `LULUS`/`GAGAL` dicatat di catatan kerja/metadata di luar file voice.
- [ ] Generate hanya dilakukan setelah audit `LULUS`; output media nyata, jalur lokal di luar repo, tidak ada klaim berlebihan.
- [ ] Setiap generate media menghasilkan tiga keluaran: video di luar repo, kode Python di repo sebagai teks, skill referensi per video terdaftar di indeks; pengecualian non-Python dinyatakan jelas.
- [ ] Tidak ada media biner/video/animasi/gambar/audio di repository; tidak ada folder `shorts/`; media besar tidak diunggah.
- [ ] Tidak ada commit tanpa persetujuan eksplisit; tidak ada perubahan `.kilo2/kilo2.json`, CI, workflow, file rahasia tanpa instruksi.
- [ ] Komunikasi dan materi produksi dalam Bahasa Indonesia, tanpa pengisi durasi atau klaim berlebihan.
- [ ] Retensi dicek: hook 0–3 detik, janji awal dibayar, segmen mikro memberi perkembangan bernilai, re-hook/mini payoff tidak dipaksakan, serta pacing dan penutup terasa alami; tidak ada interval pattern interrupt atau loop wajib.
- [ ] Word budget terpenuhi: sekitar 60–80 kata untuk 30 detik, 120 kata untuk 45 detik, 140–160 kata untuk 60 detik (pada kecepatan ~150 kata/menit), diukur dengan membaca keras-keras.
- [ ] Payoff utama membayar pesan/pertanyaan utama pada saat yang tepat; loop hanya dipakai bila alami, tanpa target persentase durasi atau Next/Loop wajib.
- [ ] Teks layar di frame pertama memperkuat hook; setiap kalimat caption maksimal 6–15 kata; posisi teks aman dari 20% bawah frame dan tepi kanan.

## Batas repository dan tindakan dilarang

- Repository hanya untuk materi teks dan dokumentasi produksi. Jangan menyimpan/merender video, animasi, gambar hasil produksi, audio, media biner lain di repository.
- Simpan semua hasil generate dan editing secara lokal di luar repository, termasuk voice-over, aset gambar/animasi, video panjang hasil render, Shorts hasil clipping.
- Jangan membuat folder `shorts/` di repository. Materi teks Shorts mandiri tetap berada di folder topiknya.
- Jangan mengunggah media besar ke Git/GitHub. Jika media perlu ada di repository, hentikan dan minta arahan pengguna.
- Jangan commit tanpa persetujuan eksplisit pengguna. Periksa status dan diff sebelum commit; commit hanya file relevan; pesan commit singkat Bahasa Indonesia.
- Jangan amend commit lama, force push, ubah workflow CI, atau picu build/deploy kecuali diminta.
- Jangan ubah `.kilo2/kilo2.json` atau file rahasia seperti `.env` tanpa instruksi eksplisit.
- Jangan andalkan ingatan terhadap file atau skill yang mungkin berubah. Baca versi repository saat ini.

## Gotchas

1. Menaruh judul/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi di `naskah.md`.
2. Membuat/merevisi arahan visual sebelum naskah final, atau bolak-balik naskah dan arahan selama revisi naskah.
3. Memparafrasekan/meringkas/mengubah kutipan voice; menambah narasi baru hanya di arahan video; atau mengasumsikan kutipan cukup tanpa memeriksa cakupan seluruh naskah.
4. Menganggap keberadaan naskah dan arahan berarti aset sudah siap; melewati audit Fase Produksi C; atau menandai `LULUS` tanpa temuan dan bukti.
5. Mengarang fakta/angka/tanggal/nama/kutipan/sumber/detail kejadian; memakai klaim belum terverifikasi karena terdengar menarik; atau mengandalkan ingatan daripada membaca file dan skill terkini.
6. Mengubah naskah setelah audit lulus tanpa membatalkan status `LULUS` dan mengaudit ulang; atau meninggalkan status lama yang sudah tidak berlaku.
7. Menaruh media hasil generate di repository, membuat folder `shorts/`, mengunggah media besar, atau berkomitmen tanpa persetujuan.
8. Memakai default satu menit/vertikal untuk video panjang, memaksa durasi, mengisi waktu dengan pengulangan dan pengisi, atau membiarkan YouTube Shorts melebihi batas resmi 3 menit.
9. Memakai tag TTS yang tidak ada di folder `tag/`, mencampur tag provider berbeda, menaruh tag di naskah voice, memasukkan arahan style ke bagian `Text:`/narasi, atau memasukkan heading/metadata/instruksi/JSON/contoh ke file siap-generate.
10. Membuat dokumen arahan animasi yang meniru storyboard/prompt `arahan-video.md`, menghilangkan arahan audio pendukung dari `arahan-animasi.md`, atau memindahkan musik/ambience/SFX adegan ke file TTS.
11. Menganggap helper/nama fungsi/parameter/kode contoh Cairo tersedia/teruji tanpa membaca renderer aktual; atau mengklaim render berhasil tanpa output nyata.
12. Menganggap "generate video" berarti Claude sendiri menghasilkan media biner, padahal yang diminta hanya teks/prompt/kode; atau sebaliknya, mengklaim media sudah ada tanpa alat dan output.
13. Mengabaikan kewajiban memuat skill, atau membuat skill baru tanpa mendaftarkannya ke `SKILL_INDEX.md` dengan nama/deskripsi konsisten.
14. Mengubah `.kilo2/kilo2.json`, workflow CI, file rahasia, atau melakukan amend/force push tanpa instruksi eksplisit.
15. Memperlakukan catatan pengguna mentah sebagai naskah final, mempertahankan kata yang kaku justru karena dibaca ulang, atau menambahkan fakta/pengembangan yang tidak relevan dan belum terverifikasi.
16. Melaporkan hasil tanpa menyebut asumsi, temuan, batasan, atau keterbatasan alat; atau mengklaim selesai ketika pemeriksaan wajib belum lulus.
17. Menganggap generate selesai hanya karena video ada, tanpa kode Python dan skill referensi per video; atau menyimpan skrip sebagai biner/arsip.
18. Memakai konten berhak cipta tanpa pengecekan lisensi pada Shorts lebih dari 1 menit, lalu menganggap blokir global tidak akan terjadi atau menunggu platform untuk membersihkan klaim.

## Ringkasan gate

```
GATE PRODUKSI VIDEO
[ ] Konteks, aturan, dan skill relevan dibaca versi terbaru
[ ] task.md tersedia; setiap perubahan pekerjaan sudah disinkronkan ke status, bukti, hambatan, ringkasan, dan satu task berikutnya
[ ] Brief disepakati; asumsi/klarifikasi penting ditangani
[ ] Fase Produksi A: naskah sesuai format Shorts berstruktur / video panjang legacy, fakta terverifikasi, NASKAH_FINAL di catatan kerja
[ ] Fase Produksi B: arahan dibaca dari naskah final, kutipan identik, ARAHAN_FINAL di catatan kerja
[ ] Fase Produksi C: audit terpisah; LULUS dengan temuan spesifik atau GAGAL + perbaikan
[ ] Fase Produksi D: generate hanya setelah LULUS; media nyata di luar repo
[ ] Tiga keluaran: video di luar repo, kode Python di repo, skill referensi per video; pengecualian dinyatakan
[ ] Revisi: batalkan LULUS bila naskah berubah; audit ulang sebelum generate
[ ] Shorts: produksi mandiri sebagai default; clipping materi lama hanya bila diminta; tanpa folder shorts/ dan media di repo
[ ] Retensi: hook 0–3 detik, janji awal, segmen mikro fungsional, re-hook/mini payoff selektif, pacing dan penutup alami
[ ] Word budget terpenuhi dan diukur dengan membaca keras-keras
[ ] Payoff utama membayar janji cerita; loop opsional bila alami, tanpa persentase waktu atau label penutup wajib
[ ] Teks layar di frame pertama memperkuat hook; caption maksimal 6–15 kata
[ ] Final: no media biner di repo, no commit tanpa izin, status dan batasan jujur
```

Standar akhir: hasil harus dapat dipakai sesuai tahap yang diminta, tidak melampaui bukti, tidak menambahkan ucapan di luar naskah, dan tidak memulai generate sebelum audit keselarasan lulus.
