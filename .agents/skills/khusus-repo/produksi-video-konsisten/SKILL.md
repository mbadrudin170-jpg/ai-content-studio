---
name: produksi-video-konsisten
description: >-
  Wajib dibaca saat menyusun, menulis, merevisi, atau menyiapkan produksi konten video agar urutan kerja, pembagian file, verifikasi fakta naskah, pembaruan progres task.md, dan batas repository konsisten dengan AGENTS.md. Setiap pekerjaan pada konten wajib membaca serta menyinkronkan task.md terkait setelah perubahan dan sebelum pekerjaan diakhiri, termasuk status, bukti, hambatan, dependensi, dan satu tindakan berikutnya. Untuk proyek ini, YouTube Shorts mandiri dari topik baru adalah jalur produksi aktif dan default; satu peristiwa dapat memiliki beberapa Shorts dengan sudut berbeda. Materi video panjang diperlakukan sebagai legacy dan hanya ditangani bila pengguna secara eksplisit memintanya atau meminta clipping dari materi yang sudah tersedia. Audit Kilo Code dibatasi pada dokumen teks dan data yang dapat dibaca; Kilo tidak membuka atau memutar media hasil render. Pemeriksaan media aktual tetap menjadi tanggung jawab pengguna/operator atau alat lain yang mampu, dan Kilo hanya mencatat hasil yang dilaporkan. Skill ini menjadi gerbang umum dan tidak menggantikan skill riset, naskah, metadata, audio, maupun arahan visual.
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
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — input TTS sesuai provider yang digunakan;
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan riset.

Semua topik video panjang harus mengikuti pola dan standar ini, termasuk topik yang sudah ada (mis. `gajah-mada`) yang perlu diperbarui agar konsisten dengan `pola standar/`.

Untuk video short, setiap topik wajib memiliki file berikut agar konsisten:

- `task.md` — peta task T00–T08 dan T16 untuk tujuan, fungsi, dependensi, status, dan langkah berikutnya.
- `kerangka.md`
- `riset-sumber.md`
- `naskah.md`
- `metadata-publikasi.md`
- `subtitle-caption.md` — draft teks caption tanpa timestamp, opsional. Jika ada, teks harus persis dengan naskah master dan seluruh teks TTS per provider; timestamp serta sinkronisasi aktual hanya ditentukan setelah audio final tersedia dan diperiksa pengguna/operator. Posisi subtitle/caption untuk Shorts mengikuti zona 30–40% bagian bawah frame, bukan zona 10–20% yang berlaku untuk video panjang.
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

## Batas pekerjaan media

Pembuatan dan penggunaan media dilakukan di luar repository. Tidak ada audit audio, storyboard, animasi, atau verifikasi ketersediaan aset sebagai gerbang produksi.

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

- `task.md` — peta task T00–T08 dan T16 untuk tujuan, fungsi, dependensi, status, bukti, dan langkah berikutnya.
- `kerangka.md`
- `riset-sumber.md`
- `naskah.md`
- `metadata-publikasi.md`
- `subtitle-caption.md` — draft teks caption tanpa timestamp, opsional. Jika ada, teks harus persis dengan naskah master dan seluruh teks TTS per provider; timestamp serta sinkronisasi aktual hanya ditentukan setelah audio final tersedia dan diperiksa pengguna/operator. Posisi subtitle/caption untuk Shorts mengikuti zona 30–40% bagian bawah frame, bukan zona 10–20% yang berlaku untuk video panjang.
- `generate-video/arahan-video.md`
- `generate-video/arahan-animasi.md`
- `naskah-generate-audio/generate-aistudio.md`
- `naskah-generate-audio/generate-elevenlabs.md`

  Untuk video short, model rujukan WAJIB adalah `video_short/sejarah/ibnu-battuta-short/`. Setiap topik video short harus mengikuti struktur dan standar file yang ditetapkan di folder tersebut (kerangka.md, riset-sumber.md, naskah.md, metadata-publikasi.md, generate-video/arahan-video.md, generate-video/arahan-animasi.md, naskah-generate-audio/generate-aistudio.md dan generate-elevenlabs.md) agar konsisten sepenuhnya sebagai rujukan tunggal.

5. `naskah.md` sebagai sumber kebenaran semua kata yang diucapkan.

6. `riset-sumber.md` dan sumber terverifikasi untuk fakta, angka, tanggal, konteks, batasan.
7. `arahan-video.md` sumber utama storyboard/visual/pemicu SFX wajib tepat mengikuti kata/frasa narator; `arahan-animasi.md` pelengkap gerak objek, realisasi teknis SFX, musik latar, ambience, SFX umum, sinkronisasi, mixing; `naskah-generate-audio/` file TTS final per provider; catatan kerja/metadata sumber status/produksi.
8. `arahan-animasi.md` tidak boleh meniru storyboard/prompt/kamera/komposisi/detail visual yang sudah ada di `arahan-video.md`. Jika beda visual, ikuti `arahan-video.md` dan perbaiki dokumen pelengkap. SFX wajib mengikuti kata/frasa narator harus punya pemicu & posisi di `arahan-video.md`; `arahan-animasi.md` hanya realisasi teknis tanpa menggeser pemicu. Musik/ambience/SFX umum dirancang di `arahan-animasi.md`, bukan di file TTS.

Prioritas isi: naskah untuk ucapan, riset untuk fakta, `arahan-video.md` untuk storyboard/visual, `arahan-animasi.md` untuk gerak+audio pendukung adegan, `naskah-generate-audio/` untuk file TTS final per provider (`generate-aistudio.md` dengan `Style instructions:` + `Text:`, `generate-elevenlabs.md` dengan narasi + tag resmi), catatan kerja untuk status. Jika dua sumber bertentangan, jangan pilih diam-diam: hentikan, sebutkan pertentangan, minta keputusan bila memengaruhi hasil.

## Penggunaan standar performa kanal

`standar-konten-per-kategori.md` adalah sumber benchmark dan pembelajaran Analytics kanal. Sebelum pekerjaan Shorts, periksa kategori dan benchmark yang relevan; saat evaluasi pascapublikasi, gunakan skill manajemen-task-konten dan simpan temuan per konten di catatan-revisi.md. Jangan menyalin angka snapshot ke aturan produksi atau mengubah hipotesis satu video menjadi kewajiban umum. Pembaruan standar kategori dan sintesis instruksi lintas konten dilakukan setelah audit statistik yang terstruktur, hanya pada skill/command/aturan pemilik topik yang benar-benar didukung bukti. Jendela pengukuran harus sepadan, Shorts dan video panjang dipisahkan, dan data demografi tingkat kanal tidak boleh diperlakukan sebagai demografi setiap video.

## Peta task wajib untuk setiap konten

Setiap folder topik Shorts wajib memiliki `task.md`. Sebelum produksi atau melanjutkan topik yang belum memiliki peta kerja, gunakan command `/siapkan-task-konten`. Skill `.agents/skills/video-production/manajemen-task-konten/SKILL.md` adalah sumber definisi T00–T08 dan T16: tujuan, fungsi, dependensi, bukti, kriteria selesai, dan pembukaan ulang task ketika materi berubah.

Task adalah kendali progres SOP, bukan pengganti file produksi atau hasil audit. Keberadaan file tidak membuktikan task selesai. `task.md` wajib dibaca sebelum pekerjaan konten dilanjutkan dan diperbarui setiap kali ada perubahan artefak, hasil audit, progres, keputusan, kegagalan, atau hambatan; sinkronisasi wajib dilakukan sebelum pekerjaan diakhiri, tanpa menunggu pengguna memintanya. Perbarui bukan hanya baris status, tetapi juga bukti/path, ringkasan status keseluruhan, satu tindakan berikutnya, hambatan/dependensi, dan tanggal pembaruan. Pilih task berikutnya berdasarkan urutan dependensi; jangan arahkan pengguna ke task hilir yang masih terblokir. Jika file sumber berubah, buka kembali status task turunannya yang terdampak menjadi PERLU AUDIT dan audit ulang. Gunakan `/audit-konten` untuk memeriksa gerbang pra-generate, dan tidak ada gerbang pra-generate.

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
- Nama `Fase Produksi A–D` hanya menandai empat gerbang pada skill ini; label tersebut berbeda dari nomor `Tahap 1–7` pada `/audit-konten` dan ID task kanonis `T00–T08 dan T16`. Jangan menyamakan atau mengonversi ketiganya.
- Produksi audio dan visual dilakukan sesuai kebutuhan serta instruksi pengguna; pembuatan audio voice-over, bila diperlukan, dikelola di luar peta task dan bukan prasyarat generate visual. Keberadaan naskah dan arahan tidak berarti aset visual/audio sudah siap.
- File provider TTS di `naskah-generate-audio/` harus selalu tersedia untuk semua konten (Shorts maupun video panjang), baik sebagai berkas kosong 0 byte sebelum materi TTS siap, maupun berisi narasi final setelah TTS selesai. Keberadaan berkas tidak berarti audio sudah digenerate; pembuatan audio voice-over tetap bukan prasyarat generate visual. Saat `/audit-konten` dijalankan, berkas baru dibuat kosong (0 byte) dengan status `BELUM DIISI`, bukan dianggap hilang. Isi file TTS hanya diisi ketika materi TTS siap dan diverifikasi.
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

### Fase Produksi A — Riset, draf, dan finalisasi naskah

1. Tentukan tujuan, audiens, sudut pandang, dan cakupan topik.
2. Lakukan riset awal dan verifikasi klaim faktual menggunakan skill verifikasi-fakta-dan-sumber; susun riset-sumber.md dan kerangka.md.
3. Tulis draf naskah.md menggunakan skill naskah. Draf belum berstatus NASKAH_FINAL.
4. **Lakukan riset tambahan setelah draf tersedia:** baca ulang naskah, kerangka, dan riset-sumber; periksa kembali sumber yang sudah ada dan cari sumber tambahan bila diperlukan. Masukkan bukti yang benar-benar diperiksa ke file riset-sumber.md yang sama, pisahkan fakta terverifikasi dari temuan potensial/ketidakpastian, dan sinkronkan rujukan sumber pada kerangka.
5. **Sampaikan rekomendasi pengayaan naskah:** sebutkan bagian yang dapat ditambahkan/diperjelas/dikoreksi, bukti, alasan, batasan, dan contoh kalimat. Jika tidak ada tambahan yang layak, nyatakan tidak ada. Jangan mengubah naskah sebelum pengguna menyetujui usulan yang mengubah isi.
6. Setelah keputusan pengguna dicatat, perbarui naskah.md dan riset-sumber.md bersama-sama untuk perubahan faktual yang disetujui; perbarui kerangka.md jika struktur/alur berubah.
7. Audit seluruh naskah.md terhadap skill naskah: format Shorts, label fungsi, akurasi, hook, alur, retensi, gaya tutur, ejaan, tanda baca, ritme, dan kelayakan suara. Perbaiki temuan yang disetujui dan audit ulang.
8. Finalkan naskah.md dan tandai NASKAH_FINAL hanya setelah putaran riset tambahan, keputusan rekomendasi, dan pemeriksaan skill selesai.

### Fase Produksi B — Dokumen pendukung dan produksi media

1. Setelah naskah final, siapkan input TTS sesuai provider yang dipilih.
2. Susun storyboard tertulis berdasarkan naskah final.
3. Susun arahan animasi/audio sebagai pelengkap storyboard.
4. Siapkan metadata dan caption bila diperlukan.
5. Tidak ada audit teknis audio, audit storyboard/animasi, atau verifikasi ketersediaan aset sebagai prasyarat generate.

Produksi audio, visual, animasi, dan editing dilakukan sesuai kebutuhan serta instruksi pengguna. Gunakan naskah dan dokumen arahan yang tersedia sebagai panduan. Simpan media di luar repository dan jangan mengklaim output yang belum dibuat.

## Revisi dan kaskade

- Jika riset tambahan atau persetujuan pengguna mengubah naskah sebelum NASKAH_FINAL, sinkronkan riset/kerangka dan ulangi audit naskah. Jika naskah atau TTS berubah setelah arahan video/animasi dibuat, batalkan status kelulusan dokumen turunan yang terdampak; perbarui kutipan, timing, visual, dan audio terkait, lalu ulangi audit skill pemilik tahap serta Fase Produksi C.
- Bila pengguna hanya meminta menambahkan/memeriksa informasi, jangan edit dulu; tunjukkan bukti dan usulan kalimat, lalu tunggu persetujuan. Setelah persetujuan, perbarui naskah dan file riset terkait bersamaan dalam satu perubahan; jangan ubah arahan video/arahan voice/file produksi lain kecuali terdampak dan disepakati. Periksa/perbarui `kerangka.md` bila struktur/alur naskah berubah; perbaikan ejaan/tanda baca tanpa perubahan struktur/alur tidak menuntut perubahan kerangka.
- Jika perubahan naskah memengaruhi struktur besar/keseluruhan makna, evaluasi ulang seluruh arahan video, bukan hanya satu adegan.
- Jika hanya arahan visual yang berubah, jangan ubah naskah tanpa alasan. Perbarui arahan dan audit ulang bila ada keselarasan terdampak.
-  Jangan biarkan status `LULUS` lama tetap ada di catatan kerja.
- Perbarui catatan kerja dengan riwayat revisi, status baru, temuan audit sesuai. Jangan menimpa status lama tanpa penjelasan.

## Jalur Shorts

1. **Produksi mandiri dari topik baru — default:** lakukan riset dan verifikasi fakta, tentukan satu pesan utama, susun komposisi mikro berlabel sesuai fungsi cerita, gunakan re-hook dan mini payoff bila relevan, lalu bayar janji utama dengan payoff yang tepat. Simpan materi teks di folder topiknya dalam `video_short/`.
2. **Beberapa Shorts dari satu peristiwa:** pilih sudut yang benar-benar berbeda. Setiap Shorts harus memiliki bukti, hook, pesan utama, dan payoff sendiri; jangan memecah atau mengulang cerita hanya demi jumlah konten.
3. **Clipping materi lama — hanya atas permintaan eksplisit:** pilih segmen dari video panjang atau materi yang sudah tersedia, pertahankan konteks dan makna, catat kutipan/titik masuk-keluar yang dapat diverifikasi, dan jangan mengarang timestamp. Jangan mengulang generate seluruh voice atau animasi master.

Video panjang adalah materi legacy dan bukan master default untuk Shorts. Produksi atau pemeliharaan video panjang hanya dilakukan atas permintaan eksplisit. Untuk semua jalur Shorts, verifikasi klaim faktual dan simpan media hasil produksi secara lokal di luar repository.

## Format keluaran sesuai permintaan

| Permintaan             | Keluaran yang diharapkan                                                                                                                                            | Batas                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Membuat naskah         | Fase Produksi A selesai, `naskah.md` final dan status `NASKAH_FINAL` di catatan kerja                                                                               | Jangan membuat arahan visual selama naskah masih direvisi |
| Membuat arahan video   | Naskah final sudah ada; `arahan-video.md` final dan status `ARAHAN_FINAL`                                                                                           | Jangan generate sebelum audit `LULUS`                     |
| Meminta paket lengkap  | Fase Produksi A, Fase Produksi B, dan audit Fase Produksi C sesuai permintaan                                                                                       | Generate hanya bila diminta dan audit lulus               |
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

- [ ] Instruksi repository, aturan, dan skill relevan dibaca.
- [ ] task.md disinkronkan untuk perubahan dokumen.
- [ ] Riset dan naskah memenuhi standar fakta serta bahasa.
- [ ] Kerangka dan metadata diselaraskan bila terdampak.
- [ ] Dokumen TTS, storyboard, dan arahan animasi disiapkan sesuai kebutuhan.
- [ ] Tidak ada pemeriksaan audio, storyboard, animasi, atau aset sebagai gerbang generate.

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

## Ringkasan alur kerja

1. Baca konteks, aturan, dan skill relevan.
2. Siapkan riset, kerangka, dan naskah final.
3. Siapkan input TTS, storyboard, arahan animasi, dan metadata sesuai kebutuhan.
4. Generate dan editing sesuai instruksi pengguna; simpan media di luar repository.
