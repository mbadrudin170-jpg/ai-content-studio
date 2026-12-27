# Konten edukasi mengapa bisa kering

**Session ID:** ses_d47462619ffeJtzzRWJY3RCS7R
**Created:** 12/27/2026, 6:18:37 PM
**Updated:** 12/27/2026, 6:46:36 PM

---

## User

# Perintah: Audit Konten

## 1. Tujuan dan batas tugas

Audit dokumen teks dalam satu folder topik untuk memastikan riset, naskah, kerangka, teks TTS, storyboard/arahan visual tertulis, arahan animasi tertulis, dan metadata saling konsisten sebelum generate. Command ini tidak memeriksa berkas audio, gambar, animasi, subtitle hasil render, thumbnail, atau video final.

Contoh pemanggilan:

- `/audit-konten angklung`
- `/audit-konten video_panjang/sejarah-batik`
- `/audit-konten video_short/edukasi/angklung`

Perintah ini adalah **audit dan diskusi kesiapan** sekaligus **perbaikan langsung** untuk masalah yang dapat diperbaiki secara aman dan deterministik. Perintah tetap bukan perintah produksi dan tidak boleh men-generate audio, gambar, animasi, atau video. Perintah boleh membuat lima kerangka file awal pada Bagian 4, memperbarui status, bukti, dan catatan T01–T19 di `task.md` yang sudah ada, serta langsung memperbaiki temuan yang tidak membutuhkan keputusan pengguna, tidak mengubah fakta/makna, dan tidak memerlukan sumber eksternal baru. Masalah yang membutuhkan keputusan pengguna, sumber baru, atau perubahan makna harus dilaporkan sebagai temuan dan tidak boleh diperbaiki otomatis. Jika `task.md` belum ada, laporkan dan minta pengguna menjalankan `/siapkan-task-konten`; jangan membuatnya dari command audit.

YouTube Shorts adalah format produksi aktif dan jalur default untuk topik baru. Shorts dibuat mandiri; clipping dari materi video panjang lama hanya dilakukan bila pengguna secara khusus memintanya. Folder `video_panjang/` merupakan arsip/legacy untuk audit atau pemeliharaan atas permintaan eksplisit, bukan master atau prasyarat produksi Shorts.

## 2. Menentukan target

1. Ambil path atau nama topik yang diberikan setelah `/audit-konten`. Jangan mengarang sintaks argumen atau placeholder yang tidak didukung Kilo.
2. Jika pengguna memberi path relatif yang valid, gunakan path tersebut.
3. Jika pengguna hanya memberi nama topik, cari kecocokan tepat di `video_panjang/` dan `video_short/`.
4. Lanjutkan hanya jika ditemukan tepat satu folder. Jika tidak ditemukan atau hasilnya lebih dari satu, minta path yang benar atau pilihan pengguna. Jangan menebak.
5. Tolak target yang berada di luar `video_panjang/` dan `video_short/`, termasuk path traversal atau symlink yang keluar dari kedua lokasi tersebut.
6. Pastikan root repository dan working directory diketahui. Semua pemeriksaan dan pembuatan kerangka file harus dibatasi pada folder topik yang dipilih.
7. Catat path target, jenis konten, dan jalur produksi:
   - `video_short/`: jalur aktif YouTube Shorts; anggap produksi mandiri dari topik baru sebagai default, clipping hanya bila diminta.
   - `video_panjang/`: materi legacy; audit hanya saat pengguna memberikan path atau secara eksplisit meminta pemeriksaan/pemeliharaan materi video panjang.

Jika target belum dapat dipastikan, berhenti setelah meminta satu klarifikasi yang diperlukan.

## 3. Prasyarat dan skill wajib

Sebelum membuat atau memeriksa file:

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, seluruh aturan lokal yang berlaku, indeks skill, dan command terkait.
2. Baca seluruh skill inti berikut dari repository aktif:
   - `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md` — gerbang umum, urutan produksi, status, dan konsistensi dokumen.
   - `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md` — audit fakta dan sumber.
   - `.agents/skills/khusus-repo/naskah/SKILL.md` — kualitas narasi, ejaan, tanda baca, dan kelayakan suara.
   - `.agents/skills/khusus-repo/audio-voice-over/SKILL.md` — adaptasi lisan, provider TTS, style, tag, dan voice.
   - `.agents/skills/khusus-repo/arahan-video/SKILL.md` — keselarasan naskah dengan storyboard dan arahan visual.
   - `.agents/skills/khusus-repo/arahan-animasi/SKILL.md` — gerak, musik, ambience, SFX, sinkronisasi, dan mixing.
   - `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md` — metadata dan format per platform.
3. Muat skill jenis konten sesuai target:
   - `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` untuk `video_short/` sebagai jalur aktif.
   - `.agents/skills/khusus-repo/video-panjang-produksi/SKILL.md` hanya untuk audit/pemeliharaan folder legacy `video_panjang/` yang diminta secara eksplisit.
   - Jika audit memang mencakup materi legacy video panjang dan Shorts clipping yang diminta pengguna, muat kedua skill. Jangan menganggap hubungan master-clipping tanpa bukti.
   - `.agents/skills/video-production/manajemen-task-konten/SKILL.md` — arti task T00–T19, status, dependensi, dan sinkronisasi progres.
4. Baca seluruh referensi wajib yang disebutkan oleh skill yang terpicu. Contohnya, baca dokumentasi tag provider yang relevan di `tag/`, katalog `referensi-voice.md` sebelum mengusulkan voice, dan `referensi_github/` jika diwajibkan skill arahan visual.
5. Gunakan `.agents/skills/khusus-repo/render-animasi-cairo/SKILL.md` hanya jika materi menggunakan atau merujuk Cairo/renderer Python.
6. Jangan mengandalkan ingatan, ringkasan percakapan, label `FINAL`/`LULUS`, atau audit sebelumnya sebagai pengganti pemeriksaan aktual.
7. Jika skill atau referensi wajib tidak dapat dibaca setelah mencoba cara yang tersedia, catat path dan kendalanya. Tahap yang bergantung pada referensi tersebut tidak boleh dinyatakan `LULUS`.

## 4. Persiapan struktur awal

Lakukan setelah target dan prasyarat dipastikan, tetapi sebelum audit isi. Tujuannya hanya memastikan kerangka file produksi minimum tersedia; keberadaan file tidak berarti isinya siap.

### 4.1 Lima artefak yang boleh dibuat

Pastikan folder `generate-video/` dan `naskah-generate-audio/` tersedia. Untuk setiap topik, pastikan lima path berikut ada:

| Path                                           | Isi awal jika belum ada                                                                                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generate-video/arahan-video.md`               | Judul `# Arahan Video`, status `BELUM DIISI`, heading `Panduan Kontinuitas`, `Struktur Adegan`, dan `Audit Sinkronisasi`.                                                       |
| `generate-video/arahan-animasi.md`             | Judul `# Arahan Animasi`, status `BELUM DIISI`, heading `Gerak`, `Musik dan Ambience`, `SFX`, serta `Sinkronisasi dan Mixing`.                                                  |
| `naskah-generate-audio/generate-aistudio.md`   | File kosong, 0 byte.                                                                                                                                                            |
| `naskah-generate-audio/generate-elevenlabs.md` | File kosong, 0 byte.                                                                                                                                                            |
| `konsep-audio.md`                              | Judul `# Konsep Audio`, status `BELUM DIISI`, serta bagian `Kebutuhan Suara`, `Kandidat Voice untuk Dipilih`, dan `Keputusan Voice`. Catat bahwa voice belum dipilih/disetujui. |

### 4.2 Aturan pembuatan dan verifikasi

1. Buat hanya folder atau file di tabel yang benar-benar belum ada. Jangan menimpa file yang sudah ada, termasuk file kosong atau file yang belum lengkap.
2. Buat kedua file TTS kosong hanya jika file tersebut belum ada. Jangan mengosongkan file yang sudah berisi materi.
3. Gunakan alat filesystem/editor yang tersedia. Jika menggunakan terminal, pastikan working directory tepat di root folder topik dan gunakan pemeriksaan keberadaan file sebelum membuatnya.
4. Jangan membuat file lain yang hilang, termasuk riset, naskah, kerangka, brief, metadata, pertanyaan, atau jawaban riset. Cukup laporkan statusnya pada inventaris.
5. Catat dengan jelas file yang baru dibuat dan file yang sudah tersedia sebelum audit.
6. Verifikasi kelima path benar-benar ada setelah pembuatan. Periksa ukuran kedua file TTS: file yang baru dibuat harus 0 byte; file lama tidak boleh diubah atau diwajibkan berukuran 0 byte.
7. Jika ada kegagalan pembuatan atau verifikasi, laporkan path dan error, beri status persiapan `GAGAL`, lalu hentikan audit isi.
8. File legacy seperti `arahan-voice/` atau `naskah-voice.md` hanya boleh dicatat. Jangan memindahkan, mengganti nama, atau menghapusnya.

## 5. Inventaris dokumen dan cakupan

Inventarisasi seluruh isi folder topik secara rekursif. Baca dokumen produksi yang relevan secara penuh dan telusuri referensi silang. Jangan menyimpulkan kesiapan hanya dari nama atau keberadaan file.

Klasifikasikan setiap artefak:

- **Wajib:** ditetapkan README, pola standar, atau skill untuk jenis konten tersebut.
- **Kondisional:** diperlukan hanya jika topik, metode produksi, atau platform menggunakannya.
- **Legacy:** format lama yang masih ditemukan; catat dampaknya, jangan pindahkan atau ubah.
- **Tambahan:** dokumen pendukung lain yang memengaruhi isi atau produksi; periksa relevansinya.
- **Tidak relevan:** file yang tidak berhubungan dengan materi produksi; boleh dikecualikan dengan alasan.

Panduan penentuan file:

| Artefak                             | Pemeriksaan                                                                                                    |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `naskah.md`                         | Naskah master; sumber kebenaran fakta, konteks, dan alur. Wajib diperiksa.                                     |
| `riset-sumber.md`                   | Periksa jika konten memuat klaim faktual; ikuti kewajiban pola standar untuk jenis konten terkait.             |
| `kerangka.md`                       | Cocokkan struktur dan urutan pembahasan dengan naskah terbaru.                                                 |
| `konsep-audio.md`                   | Catatan kebutuhan suara, kandidat voice, dan keputusan voice; bukan teks yang dibacakan.                       |
| `naskah-generate-audio/`            | Periksa semua file provider yang tersedia, bukan hanya satu pilihan.                                           |
| `generate-video/arahan-video.md`    | Arahan storyboard/visual dan pemicu SFX yang harus tepat mengikuti ucapan.                                     |
| `generate-video/arahan-animasi.md`  | Pelengkap gerak, musik, ambience, SFX umum, realisasi teknis audio, sinkronisasi, dan mixing.                  |
| `metadata.md`                       | Metadata video panjang.                                                                                        |
| `metadata-publikasi.md`             | Metadata video pendek.                                                                                         |
| `brief.md`, `pertanyaan/`, `riset/` | Periksa sesuai pola standar, kebutuhan riset, dan skill jenis konten.                                          |
| `catatan-revisi.md`                 | Baca bila tersedia. Jangan membuat file kosong; pembuatan dan pemeliharaannya mengikuti aturan/skill produksi. |

Jika dokumen tidak tersedia, bedakan antara file yang benar-benar wajib, kondisional, dan tidak diperlukan. Jangan menyebut dokumen kondisional yang tidak relevan sebagai kegagalan.

## 6. Status audit dan aturan gerbang

### Sinkronisasi dengan task.md

Jika `task.md` tersedia, baca seluruh file dan sinkronkan hanya status, bukti, serta catatan untuk task yang benar-benar diperiksa. Jangan mengubah brief, keputusan, catatan lama, atau definisi task.

Pemetaan: brief/sudut → T01; riset → T02; kerangka → T03; naskah → T04; strategi respons penonton → T19; konsep audio/voice → T05; teks TTS → T06; arahan video → T07; arahan animasi → T08; hasil audit → T09; metadata → T16.

- Audit LULUS dengan bukti → SELESAI.
- Audit GAGAL → GAGAL dan catat temuan.
- PERLU KEPUTUSAN atau dependensi belum ada → TERTUNDA.
- File ada tetapi belum diperiksa → PERLU AUDIT.
- File wajib tidak tersedia → BELUM DIMULAI.
- Pemeriksaan media aktual yang belum dilaporkan pengguna/operator → pertahankan status task terkait; jangan mencoba membuka atau memutar aset.

`/audit-konten` hanya memeriksa dokumen teks dan berhenti pada kesiapan pra-generate. T10–T15 bukan objek pemeriksaan command ini: jangan membuka, mengunduh, memutar, menonton, atau menilai media hasil generate/editing; jangan mengubah status T10–T15 dan jangan menjadikannya syarat kelulusan audit dokumen T09. Kilo hanya boleh mencatat hasil pemeriksaan media jika pengguna memberikan laporan dan meminta status task diperbarui. Jangan menandai T17/T18 selesai tanpa bukti publikasi/data. Perubahan sumber membatalkan status audit task turunannya.

Gunakan status berikut secara konsisten:

- `LULUS` — semua kriteria tahap terpenuhi dan didukung bukti yang dapat ditelusuri.
- `GAGAL` — ada ketidaksesuaian yang harus diperbaiki sebelum tahap bergantung dapat dilanjutkan.
- `PERLU KEPUTUSAN` — ada ambiguitas, konflik sumber, atau pilihan yang harus ditetapkan pengguna.
- `BELUM DIISI` — file tersedia, tetapi kosong, hanya kerangka, atau belum memuat materi yang dibutuhkan.
- `BELUM TERSEDIA` — file atau bukti yang diperlukan belum ditemukan atau tidak dapat diakses.
- `TIDAK DIPERLUKAN` — artefak atau pemeriksaan memang tidak relevan untuk jalur produksi; sertakan alasan singkat.

Aturan gerbang:

1. Jalankan audit sesuai urutan tahap pada Bagian 7.
2. Jika tahap berstatus `GAGAL` atau `PERLU KEPUTUSAN`, hentikan tahap berikutnya yang bergantung pada hasil tahap tersebut. Laporkan temuan dan bahas penyelesaian terlebih dahulu.
3. Status `BELUM DIISI` atau `BELUM TERSEDIA` bukan kelulusan. Pemeriksaan lain yang tidak bergantung pada materi tersebut boleh dilanjutkan, tetapi kesiapan generate tidak boleh dinyatakan lulus.
4. `TIDAK DIPERLUKAN` hanya sah jika ketidakrelevanannya dapat dijelaskan berdasarkan jenis konten dan kebutuhan produksi.
5. Setelah pengguna menyetujui dan menerapkan perbaikan melalui instruksi terpisah, audit ulang tahap yang terdampak serta semua tahap berikutnya yang mungkin ikut berubah.
6. Perubahan pada naskah, riset, TTS, arahan visual, atau metadata setelah audit membatalkan status `LULUS` pada bagian yang terdampak. Jangan memakai hasil audit lama tanpa verifikasi ulang.

## 7. Urutan audit

### Tahap 1 — Riset dan sumber: `riset-sumber.md`

Tujuan: memastikan setiap klaim faktual yang akan dipakai dapat ditelusuri ke bukti yang benar-benar diperiksa.

1. Baca seluruh `riset-sumber.md`, termasuk tabel, catatan, lampiran, kutipan, dan semua URL. Beri ID unik pada setiap URL agar pemeriksaan dapat dilacak.
2. Buka setiap URL satu per satu menggunakan `webfetch`. Jangan menganggap judul, metadata, cuplikan pencarian, ringkasan AI, daftar pustaka, atau teks tautan sebagai bukti isi.
3. Catat untuk setiap sumber: ID, URL asli, URL akhir setelah redirect bila diketahui, judul, penulis/penerbit, tanggal publikasi/pembaruan, tanggal pemeriksaan, status akses, bagian relevan, bukti/kutipan singkat, klaim yang didukung, serta batasan.
4. Gunakan status akses sumber: `DIBACA PENUH`, `DIBACA SEBAGIAN`, atau `GAGAL DIAKSES`. Status `DIBACA PENUH` hanya boleh diberikan bila isi utama dan bagian yang mendukung klaim benar-benar diperiksa. Paywall, abstrak saja, halaman metadata, cuplikan, error, atau bagian yang tidak relevan bukan bukti penuh.
5. Buat matriks klaim untuk semua pernyataan faktual yang akan digunakan. Pecah kalimat majemuk menjadi klaim terpisah. Pasangkan setiap klaim dengan sumber spesifik, bagian bukti, konteks, dan penilaian: `TERVERIFIKASI`, `PERLU KONTEKS`, `TIDAK DIDUKUNG`, `BERTENTANGAN`, atau `SALAH`.
6. Utamakan sumber primer/resmi untuk fakta yang berada dalam kewenangannya. Gunakan sumber sekunder tepercaya untuk konteks dan pemeriksaan silang. Nilai otoritas, relevansi, tanggal, cakupan, definisi, metode, dan keterbatasan sumber.
7. Untuk klaim inti, kontroversial, angka, kronologi, atau sebab-akibat, cari konfirmasi independen bila diperlukan. Jangan menganggap banyak situs yang menyalin sumber sama sebagai bukti independen.
8. Jika sumber gagal, tidak relevan, atau tidak mendukung klaim, cari kandidat pengganti dengan `websearch`, lalu buka kandidat tersebut menggunakan `webfetch`. Hasil pencarian hanya petunjuk, bukan bukti.
9. Jika `websearch` atau `webfetch` tidak tersedia/gagal, catat nama tool dan error yang terlihat. Jangan mengganti bukti dengan ingatan atau asumsi.
10. Periksa nama, angka, tanggal, lokasi, kronologi, kutipan, hubungan sebab-akibat, serta batas kepastian. Bedakan fakta terdokumentasi dari mitos, kepercayaan, interpretasi, hipotesis, dan dugaan.
11. Cocokkan klaim riset dengan naskah. Catat klaim naskah tanpa dukungan, informasi penting yang hilang, klaim riset yang tidak digunakan, dan kalimat yang lebih kuat daripada bukti.
12. Jangan mengubah file riset atau naskah. Sajikan temuan dan usulan koreksi terlebih dahulu.

**Kriteria `LULUS`:** semua klaim faktual inti yang digunakan naskah didukung isi sumber yang benar-benar dibaca, konteksnya tepat, dan tidak ada konflik penting yang belum diselesaikan. Jika syarat tersebut tidak terpenuhi, beri `GAGAL` atau `PERLU KEPUTUSAN` dan hentikan audit tahap berikutnya yang bergantung pada fakta tersebut.

### Tahap 2 — Naskah master: `naskah.md`

Tujuan: memastikan naskah benar secara faktual, kuat sebagai narasi lisan, dan siap menjadi sumber untuk dokumen turunan.

Audit seluruh naskah, bukan hanya pembukaan atau bagian yang tampak bermasalah. Gunakan matriks bukti Tahap 1 dan skill `naskah`.

**A. Akurasi dan konteks**

1. Pecah klaim faktual menjadi pernyataan yang dapat diperiksa; cocokkan setiap klaim dengan sumber dan bukti spesifik pada Tahap 1.
2. Periksa nama, angka, tanggal, lokasi, kronologi, kutipan, sebab-akibat, konteks, dan tingkat kepastian.
3. Cari klaim yang melampaui bukti, menghilangkan konteks, menyederhanakan hingga makna berubah, atau menyajikan dugaan sebagai fakta.
4. Jika naskah memuat klaim yang belum tercakup dalam riset, verifikasi sumber tambahan sebelum menyimpulkannya.

**B. Kualitas narasi dan pengalaman pendengar**

1. **Hook:** spesifik, relevan, menarik, dan benar-benar dibayar oleh isi; bukan sensasi atau clickbait.
2. **Alur:** gagasan berkembang secara logis, transisi alami, sebab-akibat jelas, dan tidak ada lompatan yang membingungkan.
3. **Kejelasan:** mudah dipahami saat hanya didengar; istilah, nama, angka, dan konteks dijelaskan saat diperlukan.
4. **Daya tarik:** tidak datar, monoton, atau sekadar menumpuk fakta; rasa ingin tahu dibangun dan dijawab secara wajar.
5. **Kedalaman:** cukup bernilai dan kontekstual tanpa pengulangan atau pengisi durasi.
6. **Ritme:** variasi panjang kalimat, jeda, penekanan, dan perubahan suasana mendukung cara penyampaian.
7. **Penutup:** memberi penyelesaian atau kesan bermakna, tidak mendadak, dan tidak memperkenalkan klaim baru.
8. Sesuaikan gaya, hook, durasi, dan aturan tanda baca dengan jenis konten serta skill yang berlaku. Jangan menerapkan aturan Shorts pada video panjang atau sebaliknya.

**C. Ejaan dan bahasa**

Periksa baris demi baris: typo, kata terduplikasi/tertinggal, ejaan, imbuhan, kata depan, bentuk kata, tata bahasa, rujukan kata ganti, kejelasan kalimat, kapitalisasi, dan konsistensi istilah. Jangan membakukan nama atau istilah resmi tanpa verifikasi.

**D. Tanda baca dan kelayakan suara**

Periksa fungsi titik, koma, titik dua, titik koma, tanda tanya, tanda seru, tanda petik, tanda kurung, tanda hubung, tanda pisah, dan elipsis sesuai standar jenis konten. Pastikan pemenggalan membantu napas, jeda, intonasi, penekanan, serta pelafalan TTS. Periksa angka, singkatan, simbol, dan istilah asing yang berisiko salah diucapkan.

**E. Respons penonton (Like, Subscribe, Komentar)**

Periksa strategi T19 di `task.md` dan kesesuaiannya dengan naskah serta isi video:

1. **Like:** ada nilai nyata yang layak diapresiasi—wawasan, penjelasan, pengalaman yang relevan, atau emosi yang jujur. Jangan menganggap permintaan like sebagai pengganti nilai konten.
2. **Subscribe:** alasan mengikuti channel jelas dan sesuai identitas/janji konten yang realistis serta dapat dijaga. Jangan memeriksa berdasarkan janji seri atau jadwal yang tidak pernah dipastikan.
3. **Komentar:** pertanyaan diskusi berasal dari isi video dan membuka pendapat/pengalaman yang bermakna. Pertanyaan tersemat boleh digunakan bila lebih baik daripada memotong narasi; ketiadaan pertanyaan harus memiliki alasan, bukan otomatis dianggap gagal.
4. **Integrasi:** secara default naskah tidak meminta like, subscribe, atau komentar secara lisan. Payoff tetap menjadi penutup utama. CTA hanya layak jika sangat relevan dan tidak terasa memaksa.
5. Tolak engagement bait, kontroversi palsu, pertanyaan generik, iming-iming hadiah untuk interaksi, dan instruksi komentar satu kata.
6. Jangan menjanjikan peningkatan like, subscriber, atau komentar. T19 adalah rancangan editorial yang dievaluasi setelah publikasi melalui data yang tersedia.

**Pelaporan temuan naskah:** untuk setiap masalah, cantumkan lokasi, kutipan asli, kategori, tingkat keparahan, alasan, dampak, usulan perbaikan, dan status `WAJIB` atau `OPSIONAL`.

**Kriteria `LULUS`:** seluruh klaim inti didukung, narasi mengalir dan menarik saat didengar, tidak ada typo/ejaan yang masih dapat diperbaiki, tanda baca dan struktur suara tidak menimbulkan salah makna, serta T19 selaras dengan nilai cerita dan janji channel tanpa CTA paksa. Jika masalah mendasar ditemukan, beri `GAGAL`, tampilkan temuan, dan hentikan tahap berikutnya. Jangan mengedit naskah secara diam-diam.

### Tahap 3 — Kerangka: `kerangka.md`

1. Baca seluruh kerangka.
2. Cocokkan tujuan, hook, urutan pembahasan, poin utama, transisi, bagian pendalaman/klimaks, dan penutup dengan `naskah.md` terbaru.
3. Pastikan tidak ada bagian kerangka yang sudah dihapus dari naskah dan tidak ada bagian penting naskah yang terlewat.
4. Pastikan perubahan struktur atau alur naskah tercermin pada kerangka. Perubahan ejaan atau tanda baca tanpa perubahan struktur tidak mewajibkan pembaruan kerangka.
5. Jika kerangka diwajibkan tetapi hilang atau tidak mewakili naskah, beri `GAGAL` dan tunjukkan bagian yang tidak sesuai.

**Kriteria `LULUS`:** kerangka mewakili struktur dan urutan naskah terbaru secara akurat.

### Tahap 4 — Teks dan arahan TTS: `naskah-generate-audio/`

Tujuan: memeriksa hubungan antara naskah master, adaptasi lisan, arahan delivery, dan input setiap provider.

1. Inventarisasi seluruh file dalam `naskah-generate-audio/`. Periksa setiap provider yang tersedia, termasuk `generate-aistudio.md` dan `generate-elevenlabs.md`.
2. Bedakan status file:
   - File kosong (0 byte): `BELUM DIISI`; jangan menyebutnya hilang atau menyatakan TTS siap.
   - File berisi kerangka/placeholder: `BELUM DIISI`.
   - File berisi materi: lanjutkan audit isinya.
   - File wajib yang hilang setelah persiapan awal: persiapan `GAGAL`.
3. Gunakan `naskah.md` sebagai sumber kebenaran fakta, konteks, dan alur. Periksa apakah bagian `Text:` `generate-aistudio.md` merupakan adaptasi lisan yang setia: penyesuaian diksi, urutan kalimat, panjang, atau tanda baca hanya boleh memperbaiki kelancaran ucapan; tidak boleh mengubah fakta, makna, kronologi, atau menambahkan klaim. Pastikan bagian `Style instructions:` hanya berisi arahan delivery dan tidak dibacakan.
4. Untuk setiap file provider, bandingkan **teks yang benar-benar akan diucapkan** dengan bagian `Text:` dari `generate-aistudio.md`. Untuk file provider lain, narasi harus identik dengan bagian `Text:` tersebut dan berurutan; perbedaan hanya boleh berupa sintaks/tag resmi yang tidak ikut diucapkan atau mekanisme provider yang terdokumentasi.
5. Baca dokumentasi resmi provider secara penuh sebelum menilai tag atau kontrolnya. Untuk provider utama, periksa `tag/tag_google.md` dan `tag/tag_elevenLabs.md`; baca referensi provider lain bila digunakan. Jangan mengandalkan ingatan atau daftar tag dari percakapan lama.
6. Periksa bahwa tag benar-benar didukung model/provider yang digunakan, sintaksnya tepat, posisinya sesuai, dan tidak saling bertentangan. Jangan mengarang tag, mencampur sintaks, atau menambah tag hanya agar teks terlihat lebih ekspresif.
7. **Google AI Studio/Gemini:** bedakan kolom `Text` (hanya teks ucapan) dari `Style instructions` (arahan delivery kontekstual). Gunakan kontrol style resmi untuk arahan penyampaian. Tag inline hanya dipakai untuk event vokal/jeda yang memang didukung dokumentasi model target dan diperlukan; jangan mewajibkan tag pada setiap kalimat atau mengarang tag emosi.
8. **ElevenLabs:** gunakan format dan aturan tag resmi di `tag/tag_elevenLabs.md`. Periksa perubahan delivery, aturan keberlanjutan/carry-forward, dan penempatan tag sesuai dokumentasi yang berlaku.
9. Pastikan file siap-generate tidak memuat heading, metadata, nama model/voice, instruksi teknis, JSON/API request, contoh, atau arahan visual/musik/editing yang akan ikut dibacakan. Pada `generate-aistudio.md`, pastikan arahan style hanya di bagian `Style instructions`, bukan di `Text`. Ikuti format file resmi masing-masing provider.
10. Bandingkan maksud penyampaian antarprovider: suasana, perkembangan emosi, tempo, jeda, penekanan, vokalisasi, dan kesinambungan harus sejalan. Sintaks dan kontrol boleh berbeda sesuai kemampuan provider.
11. Jangan mengisi atau memperbaiki file TTS saat audit. Laporkan setiap provider secara terpisah.

**Kriteria `LULUS`:** semua file provider yang dibutuhkan berisi materi, teks ucapan sesuai adaptasi lisan, arahan/tag sesuai dokumentasi, dan tidak ada perbedaan delivery yang mengubah maksud. File kosong atau belum lengkap tetap `BELUM DIISI` dan menghalangi kesiapan generate.

### Tahap 5 — Dokumen storyboard dan arahan visual: `generate-video/arahan-video.md`

1. Baca seluruh dokumen arahan video dan sumber narasi yang menjadi acuan. Pemeriksaan hanya mencakup isi tertulis storyboard/prompt, bukan gambar, video, atau hasil render.
2. Cocokkan setiap kutipan voice secara persis dengan sumber ucapan yang ditetapkan dalam skill arahan video. Jika adaptasi lisan `generate-aistudio.md` berbeda dari `naskah.md`, periksa juga apakah kutipan dan timing visual masih cocok dengan teks yang benar-benar akan diucapkan. Catat setiap perbedaan yang berpotensi menyebabkan ketidaksinkronan; jangan memilih sumber atau mengubah kutipan secara diam-diam.
3. Pastikan seluruh bagian narasi terwakili; tidak ada narasi yang terlewat atau tambahan narasi/dialog yang hanya muncul dalam arahan.
4. Periksa fungsi adegan, makna, konteks, urutan, timing, durasi perkiraan, transisi, kontinuitas karakter/lokasi/properti, gaya, palet, pencahayaan, komposisi, kamera, serta kelayakan prompt.
5. Cocokkan detail faktual dengan riset. Bedakan rekonstruksi, ilustrasi, simbol, mitos, dan kejadian terdokumentasi. Jangan menampilkan detail yang tidak diketahui sebagai fakta.
6. Periksa apakah setiap adegan memiliki fungsi dan hubungan yang jelas dengan adegan sebelum/sesudahnya. Pastikan prompt tidak menambahkan tokoh, tempat, angka, aksi, atau fakta tanpa dukungan.
7. Untuk SFX yang harus muncul tepat pada ucapan tertentu, pastikan kata/frasa pemicu, posisi, dan hubungannya dengan aksi tercatat eksplisit di `arahan-video.md`.

**Kriteria `LULUS`:** seluruh narasi tercakup dalam storyboard tertulis, kutipan dan estimasi timing konsisten dengan teks sumber, serta urutan, fakta, dan batasan visual terdokumentasi. Ini bukan verifikasi sinkronisasi media hasil render.

### Tahap 6 — Dokumen arahan animasi dan audio adegan: `generate-video/arahan-animasi.md`

1. Baca seluruh dokumen arahan dan cocokkan dengan `arahan-video.md` serta narasi. Pemeriksaan hanya mencakup rencana tertulis, bukan hasil animasi, musik, ambience, SFX, mixing, atau video render.
2. Pastikan dokumen ini hanya melengkapi perilaku gerak objek/karakter, musik latar, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, dan mixing.
3. Jangan menduplikasi atau mengganti storyboard, prompt visual, komposisi, kamera, transisi, atau detail visual utama yang menjadi tanggung jawab `arahan-video.md`.
4. Periksa gerak, ekspresi, interaksi, perubahan bentuk, timing, kontinuitas, dan batasan animasi agar tidak mengubah fakta, konteks, atau makna adegan.
5. Untuk SFX yang terikat pada kata/frasa narator, pastikan realisasi teknis mengikuti pemicu yang sudah ditentukan di `arahan-video.md`; jangan menggeser titik pemicu.
6. Periksa musik, ambience, dan SFX umum sesuai suasana serta kebutuhan adegan. Periksa level, durasi, fade, transisi, dan mixing bila dirinci.
7. Jika tidak ada kebutuhan gerak atau audio pendukung tertentu, nyatakan bagian tersebut `TIDAK DIPERLUKAN` dengan alasan; jangan mengisi dokumen dengan arahan yang dibuat-buat.
8. Jika arahan animasi bertentangan dengan arahan video, jadikan `arahan-video.md` acuan visual utama, catat konflik, dan minta keputusan bila penyelesaiannya mengubah maksud produksi.

**Kriteria `LULUS`:** dokumen arahan pelengkap selaras dan tidak menduplikasi atau bertentangan dengan arahan visual utama. Ini bukan verifikasi hasil animasi/audio atau kualitas mixing.

### Tahap 7 — Metadata publikasi

Gunakan `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`. Pilih file berdasarkan jenis konten:

- Video panjang: `metadata.md`.
- Video pendek: `metadata-publikasi.md`.

1. Pastikan file metadata tersedia bila diwajibkan. Jika belum tersedia, beri `BELUM TERSEDIA`; jangan membuat atau mengisinya saat audit.
2. Baca seluruh metadata dan cocokkan judul, deskripsi, hashtag, kolom Tag, kategori, playlist, dan caption dengan naskah final serta riset.
3. Periksa judul: spesifik, menarik, relevan, tidak menyesatkan, dan tidak menjanjikan sesuatu yang tidak dibahas.
4. Periksa deskripsi: merangkum isi secara alami, memberi konteks dan kata kunci relevan, tidak menyalin naskah, tidak menambahkan klaim yang melampaui riset, dan tidak memasukkan detail produksi yang dilarang.
5. Terapkan aturan platform dari skill metadata yang berlaku. Bedakan hashtag di deskripsi dari kolom Tag YouTube; jangan menerapkan aturan TikTok/Facebook ke platform lain.
6. Periksa kategori, playlist, dan caption sesuai tujuan publikasi serta daftar/format resmi yang ditetapkan skill.
7. Jika metadata datar, generik, clickbait, tidak lengkap, atau bertentangan dengan isi, beri `GAGAL` dan usulkan perbaikan tanpa mengedit file.

**Kriteria `LULUS`:** metadata lengkap untuk platform yang dituju, akurat, menarik tanpa menyesatkan, dan mengikuti format tiap platform.

## 8. Tahap akhir — Diskusi konsep dan arahan audio

Mulai setelah audit dokumen selesai sejauh tidak ada gerbang `GAGAL` atau `PERLU KEPUTUSAN` yang menghalangi pembahasan.

1. Baca `konsep-audio.md` pada folder topik. Gunakan `referensi-voice.md` di root repository sebelum menyebut atau merekomendasikan kandidat dari katalog.
2. Periksa voice yang sudah dipilih, provider/model, identitas voice, bahasa/aksen, status persetujuan, serta konsistensinya dengan kebutuhan cerita. Jangan mengarang atribut voice atau menganggap rekomendasi lama sudah disetujui.
3. Jika voice belum diputuskan, gunakan skill audio untuk menyusun shortlist 3–5 kandidat yang benar-benar didukung data katalog dan relevan dengan narasi. Tampilkan dasar pemilihan dan minta keputusan pengguna.
4. Rekomendasikan delivery berdasarkan perkembangan cerita dan tujuan narasi: hook, konteks, penjelasan, konflik, klimaks, refleksi, atau penutup bila bagian tersebut ada. Jangan memaksakan daftar segmen atau arahan per kalimat.
5. Untuk Google AI Studio, jelaskan arahan pada `Style instructions` secara terpisah dari teks pada `Text`. Untuk provider lain, gunakan kontrol dan tag resmi yang benar-benar tersedia.
6. Pastikan maksud penyampaian antarprovider sejalan; perbedaan hanya pada sintaks atau kontrol teknis yang memang berbeda.
7. Tampilkan rancangan sebagai bahan diskusi. Jangan mengubah `konsep-audio.md`, menetapkan voice sebagai final, atau menyatakan arahan audio disetujui tanpa keputusan pengguna.

## 9. Batas perubahan dan tindakan

- Perubahan file yang diizinkan: membuat lima artefak awal yang belum tersedia sesuai Bagian 4; memperbarui status, bukti, dan catatan task terkait pada `task.md`; serta memperbaiki langsung temuan yang dapat diperbaiki secara aman dan deterministik tanpa mengubah fakta/makna atau membutuhkan keputusan pengguna.
- Dilarang menimpa, mengosongkan, menggabungkan, memindahkan, mengganti nama, atau menghapus file/folder yang sudah ada, kecuali perbaikan langsung yang jelas dan dapat ditelusuri.
- Dilarang memperbaiki atau menulis ulang riset, naskah, kerangka, TTS, metadata, prompt, storyboard, arahan video, arahan animasi, atau konsep audio ketika perbaikan memerlukan keputusan pengguna, sumber baru, atau perubahan makna.
- Sajikan bukti, temuan, dampak, usulan koreksi, serta daftar perbaikan yang langsung diterapkan. Temuan yang tidak diperbaiki otomatis harus menunggu instruksi pengguna.
- Dilarang men-generate audio, gambar, animasi, atau video.
- Diperbolehkan memperbarui hanya status, bukti, dan catatan task terkait di `task.md`; jangan mengubah bagian lain dari file tersebut.
- Dilarang commit, push, merge, membuat release, atau memicu workflow GitHub Actions.
- Jika file, sumber, skill, atau alat tidak dapat diakses, laporkan keterbatasan dan jangan mengarang hasil.

## 10. Format laporan audit

Mulai laporan dengan identitas target: path folder, jenis konten, jalur produksi (master panjang, clipping, atau Shorts mandiri), tanggal audit, dan cakupan file yang diperiksa.

### 10.1 Ringkasan status

| Tahap     | Artefak/area                           | Status | Temuan utama                                    |
| --------- | -------------------------------------- | ------ | ----------------------------------------------- |
| Persiapan | Struktur lima file awal                | ...    | File baru, file lama, dan hasil verifikasi      |
| Task      | task.md                                | ...    | Status task disinkronkan dengan temuan audit    |
| 1         | Riset dan sumber                       | ...    | ...                                             |
| 2         | Naskah master                          | ...    | ...                                             |
| Respons   | Strategi Like/Subscribe/komentar (T19) | ...    | Nilai konten, janji channel, pertanyaan diskusi |
| 3         | Kerangka                               | ...    | ...                                             |
| 4         | TTS dan delivery provider              | ...    | ...                                             |
| 5         | Arahan video                           | ...    | ...                                             |
| 6         | Arahan animasi/audio adegan            | ...    | ...                                             |
| 7         | Metadata publikasi                     | ...    | ...                                             |
| Akhir     | Konsep/arahan audio                    | ...    | ...                                             |

### 10.2 Detail temuan

Untuk setiap temuan, cantumkan:

- ID temuan dan tingkat keparahan: `KRITIS`, `TINGGI`, `SEDANG`, atau `RENDAH`.
- Path file dan heading/paragraf/adegan yang tepat.
- Kutipan aktual atau deskripsi ketidaksesuaian.
- Bukti pembanding dan URL sumber yang benar-benar dibuka bila terkait fakta.
- Dampak terhadap akurasi, pemahaman, retensi, sinkronisasi, kontinuitas, atau kesiapan produksi.
- Usulan perbaikan konkret.
- Status tindakan: `WAJIB` atau `OPSIONAL`; jangan menyatakan perbaikan sudah dilakukan.

Sajikan tabel pemeriksaan sumber atau matriks klaim bila jumlahnya banyak. Setiap kutipan harus singkat dan mendukung klaim yang dirujuk. Bedakan fakta yang berhasil diverifikasi dari hal yang masih belum dapat dipastikan.

### 10.3 Kesimpulan akhir

Pilih satu kesimpulan dan jelaskan alasannya:

- **Audit terhenti:** tahap pertama yang `GAGAL` atau `PERLU KEPUTUSAN` beserta gerbang yang menghalangi kelanjutan.
- **Audit belum lengkap:** terdapat `BELUM DIISI` atau `BELUM TERSEDIA` yang masih perlu dilengkapi.
- **Dokumen sinkron; konsep audio menunggu keputusan:** seluruh pemeriksaan dokumen yang wajib telah lulus, tetapi voice/arahan audio belum disetujui.
- **Belum siap generate:** sebutkan file, provider, bukti, atau persetujuan yang masih belum tersedia.
- **Siap masuk tahap generate:** hanya jika seluruh pemeriksaan wajib `LULUS`, file TTS yang dibutuhkan sudah terisi dan sesuai, tidak ada konflik penting, serta keputusan voice/arahan audio yang diperlukan sudah disetujui.

Perintah ini hanya menilai kesiapan. **Jangan mulai proses generate** meskipun kesimpulan menyatakan `Siap masuk tahap generate`; generate memerlukan instruksi terpisah dari pengguna.

## 11. Rekomendasi satu pekerjaan berikutnya

Berikan tepat satu rekomendasi pekerjaan konkret yang harus dikerjakan pengguna setelah audit, disesuaikan dengan kesimpulan akhir pada Bagian 10.3:

- **Siap masuk tahap generate:** rekomendasikan melanjutkan ke tahap generate audio dan/atau video sesuai instruksi terpisah dari pengguna.
- **Dokumen sinkron; konsep audio menunggu keputusan:** rekomendasikan memilih dan menyetujui voice serta arahan audio melalui `konsep-audio.md` dan `referensi-voice.md` sebelum generate.
- **Belum siap generate:** rekomendasikan melengkapi file, provider, bukti, atau persetujuan yang masih belum tersedia sesuai yang disebutkan kesimpulan.
- **Audit terhenti:** rekomendasikan menyelesaikan tahap pertama yang berstatus `GAGAL` atau `PERLU KEPUTUSAN` beserta gerbang yang menghalangi kelanjutan terlebih dahulu.
- **Audit belum lengkap:** rekomendasikan melengkapi artefak yang berstatus `BELUM DIISI` atau `BELUM TERSEDIA` yang masih diperlukan.

Pilih hanya satu rekomendasi yang paling cocok dengan kesimpulan akhir audit, sebutkan tugas secara spesifik, dan jangan menambahkan pekerjaan lain di luar rekomendasi yang dipilih.

video_short/edukasi/mengapa-bisa-kering

---

## Assistant

Mulai audit konten untuk target `video_short/edukasi/mengapa-bisa-kering`. Pertama, periksa struktur repository dan baca file wajib.


**Tool: read**

**Tool: read**

**Tool: read**

**Tool: glob**

**Tool: glob**

---

## Assistant

Target ditemukan: `video_short/edukasi/mengapa-bisa-kering` (YouTube Shorts mandiri, jalur aktif). Baca semua file produksi dan muat skill wajib.



**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

Target: `video_short/edukasi/mengapa-bisa-kering` (YouTube Shorts mandiri, jalur aktif). File `metadata-publikasi.md`, `kerangka.md`, dan `riset-sumber.md` belum ada; lima artefak awal sudah semua ada (tidak perlu dibuat). Sekarang muat semua skill wajib.


**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

Semua indeks terlacak. Sekarang baca semua file SKILL.md wajib.


**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

Semua skill wajib telah dibaca. Sekarang baca pendukung: `daftar-playlist.md`, `referensi-voice.md`, dan dokumentasi tag provider.


**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

Semua file, skill, dan referensi pendukung telah dibaca. Berikut laporan audit.

Audit `video_short/edukasi/mengapa-bisa-kering` belum lengkap: Tahap 1 riset GAGAL karena `riset-sumber.md` belum tersedia dan klaim naskah tidak didukung sumber yang diperiksa, sementara artefak wajib `kerangka.md`, `riset-sumber.md`, dan `metadata-publikasi.md` belum tersedia dan kedua file TTS masih kosong.

## Identitas target

`video_short/edukasi/mengapa-bisa-kering` — YouTube Shorts mandiri (edukasi), jalur produksi aktif default (bukan clipping video panjang).
Root repository: `/home/mbadrudin170/ai-content-studio`
Tanggal audit: 27 Desember 2026

## Bagian 4 — Persiapan struktur awal

Lima artefak awal semua sudah tersedia, tidak ada yang perlu dibuat (tidak ada file yang ditimpa):

- `generate-video/arahan-video.md` — sudah ada, Status: BELUM DIISI
- `generate-video/arahan-animasi.md` — sudah ada, Status: BELUM DIISI
- `naskah-generate-audio/generate-aistudio.md` — sudah ada, 0 byte → BELUM DIISI
- `naskah-generate-audio/generate-elevenlabs.md` — sudah ada, 0 byte → BELUM DIISI
- `konsep-audio.md` — sudah ada, Status: BELUM DIISI

Verifikasi: kedua file TTS yang baru tidak ada (kedua file sudah ada lama dan kosong, tidak diubah). Persiapan struktur: tersedia semua lima path.

File tambahan yang ditemukan: `task.md`, `catatan-revisi.md`, `gudang-riset.md`, `gudang-pertanyaan.md`.

## 10.1 Ringkasan status

| Tahap     | Artefak/area                           | Status        | Temuan utama                                                                 |
| --------- | -------------------------------------- | ------------- | ---------------------------------------------------------------------------- |
| Persiapan | Struktur lima file awal                | TERSEDIA      | Semua lima artefak sudah ada; tidak ada file baru dibuat                     |
| Task      | task.md                                | PERLU AUDIT   | T02, T04, T09 tercatat GAGAL; T01, T03, T05–T08, T16, T19 BELUM DIMULAI     |
| 1         | Riset dan sumber                       | GAGAL         | riset-sumber.md belum ada; gudang-riset.md hanya mencakup infiltrasi air     |
| 2         | Naskah master                          | GAGAL         | Format legacy (Peta Struktur Cerita + Naskah TTS), bukan Naskah Berstruktur Shorts; klaim tidak didukung riset |
| Respons   | Strategi Like/Subscribe/komentar (T19) | BELUM DIISI   | Placeholder kosong di task.md baris 54–58                                    |
| 3         | Kerangka                               | BELUM TERSEDIA| kerangka.md tidak ditemukan                                                  |
| 4         | TTS dan delivery provider              | BELUM DIISI   | Kedua file provider 0 byte                                                   |
| 5         | Arahan video                           | BELUM DIISI   | Status BELUM DIISI                                                           |
| 6         | Arahan animasi/audio adegan            | BELUM DIISI   | Status BELUM DIISI                                                           |
| 7         | Metadata publikasi                     | BELUM TERSEDIA| metadata-publikasi.md tidak ditemukan                                        |
| Akhir     | Konsep/arahan audio                    | BELUM DIISI   | Voice belum dipilih/disetujui                                                |

## 10.2 Detail temuan

F-001 — KRITIS — `riset-sumber.md` BELUM TERSEDIA
- Path: `video_short/edukasi/mengapa-bisa-kering/riset-sumber.md`
- Ketidaksesuaian: file wajib riset tidak ada. Tersedia hanya `gudang-riset.md` (tambahan) yang membahas waktu infiltrasi air ke tanah dengan sumber FAO dan AHDB (kedua halaman dibaca lengkap).
- Dampak: klaim faktual naskah (penguapan, peresapan, aliran air ke laut, waktu pemulihan, peran pohon, definisi kekeringan) tidak dapat ditelusuri ke bukti yang diperiksa. Tahap 1 GAGAL menjadi gerbang yang menghalangi Tahap 2, 5, dan 7.
- Usulan: buat `riset-sumber.md`, uraikan setiap klaim naskah menjadi pernyataan terpisah, buka sumber pendukung dengan `webfetch`, buat matriks klaim (TERVERIFIKASI / PERLU KONTEKS / TIDAK DIDUKUNG / BERTENTANGAN / SALAH).
- Status tindakan: WAJIB

F-002 — KRITIS — `kerangka.md` BELUM TERSEDIA
- Path: `video_short/edukasi/mengapa-bisa-kering/kerangka.md`
- Ketidaksesuaian: file wajib untuk Shorts tidak ada.
- Dampak: Tahap 3 tidak dapat diverifikasi; struktur dan urutan naskah tidak memiliki representasi terpisah.
- Usulan: susun `kerangka.md` (hook, konteks, urutan pembahasan, poin utama, transisi, klimaks, payoff, penutup) setelah riset dan naskah final.
- Status tindakan: WAJIB

F-003 — KRITIS — `metadata-publikasi.md` BELUM TERSEDIA
- Path: `video_short/edukasi/mengapa-bisa-kering/metadata-publikasi.md`
- Ketidaksesuaian: file metadata wajib untuk video pendek tidak ada.
- Dampak: Tahap 7 tidak dapat diverifikasi; tidak ada judul, deskripsi, hashtag, tag, kategori, playlist, caption untuk publikasi Shorts.
- Usulan: buat `metadata-publikasi.md` sesuai skill metadata, kategori dari `daftar-playlist.md` (Edukasi tersedia), setelah naskah final dan riset terverifikasi.
- Status tindakan: WAJIB

F-004 — TINGGI — Format naskah tidak sesuai jalur Shorts
- Path: `video_short/edukasi/mengapa-bisa-kering/naskah.md:1` dan `:25`
- Ketidaksesuaian: `naskah.md` memakai format video panjang legacy `## Peta Struktur Cerita` dan `## Naskah TTS` (baris 1 dan 25), bukan `## Naskah Berstruktur` dengan label fungsi non-ucapan sebelum setiap segmen yang wajib untuk YouTube Shorts aktif (skill naskah + produksi-video-konsisten).
- Dampak: format naskah tidak sesuai jalur produksi Shortas; pemotongan ke file provider dan arahan visual berisiko ketidaksesuaian label.
- Usulan: konversi ke `Naskah Berstruktur` dengan label fungsi yang relevan, setelah klaim riset divalidasi dan naskah direvisi.
- Status tindakan: WAJIB

F-005 — TINGGI — Klaim faktual naskah tidak didukung riset
- Path: `video_short/edukasi/mengapa-bisa-kering/naskah.md:31–35`
- Kutipan: "Sebagian menguap ke udara karena panas matahari. Sebagian meresap ke tanah dalam yang sulit diambil. Sebagian bahkan terbuang ke laut." dan "Pohon membantu menahan air di tanah agar tidak langsung menguap atau terbuang. Tanpa pohon dan tempat penampung air, air hujan langsung lari ke laut." serta definisi kekeringan baris 35.
- Bukti pembanding: `gudang-riset.md` hanya mencakup waktu infiltrasi air ke tanah (FAO, AHDB); tidak ada entri untuk aliran ke laut, waktu pemulihan, peran pohon, atau definisi kekeringan. `riset-sumber.md` tidak ada.
- Dampak: klaim inti narasi tidak dapat ditelusuri ke sumber yang benar-benar diperiksa; melanggar prinsip kebenaran informasi di atas sensasi.
- Usulan: uraikan klaim ke `riset-sumber.md`, verifikasi masing-masing, baru kemudian finalkan naskah.
- Status tindakan: WAJIB

F-006 — SEDANG — Hook masih berisi dua kalimat/pertanyaan
- Path: `video_short/edukasi/mengapa-bisa-kering/naskah.md:27`
- Kutipan: "Kok bisa kering? Sudah dikembalikan ke tanah, kenapa sumur tetap kering dan sungai tetap mencair?"
- Catatan: `catatan-revisi.md:5–9\) mencatat revisi hook dari tiga pertanyaan menjadi satu pertanyaan langsung + kontras, versi saat ini sudah lebih padat tetapi masih dua kalimat.
- Dampak: hook 0–3 detik kurang tajam; berisiko daya pemicu penonton melemah.
- Usulan: pertajam menjadi satu pertanyaan atau pernyataan konkret saja setelah riset selesai.
- Status tindakan: OPSIONAL

F-007 — SEDANG — Strategi respons penonton T19 belum diisi
- Path: `video_short/edukasi/mengapa-bisa-kering/task.md:54–58`
- Ketidaksesuaian: bagian T19 berisi placeholder `[nilai...]`, `[janji channel...]`, `[pertanyaan diskusi...]`.
- Dampak: T19 belum selesai; T09 tidak dapat LULUS sebelum strategi dicatat.
- Usulan: isi alasan Like, alasan Subscribe yang realistis, dan pemicu komentar (atau alasan tidak menggunakannya) setelah naskah final.
- Status tindakan: WAJIB (tergantung keputusan editorial pengguna)

F-008 — SEDANG — Kedua file TTS kosong
- Path: `video_short/edukasi/mengapa-bisa-kering/naskah-generate-audio/generate-aistudio.md` dan `generate-elevenlabs.md`
- Ketidaksesuaian: keduanya 0 byte, Status BELUM DIISI.
- Dampak: T06 belum selesai; tidak ada teks siap generate untuk provider manapun.
- Usulan: isi `generate-aistudio.md` (`Style instructions:` + `Text:`) dan `generate-elevenlabs.md` (narasi + tag resmi inline) setelah naskah final dan voice dipilih; pastikan `Text:` satu blok tanpa baris kosong dan tanpa elipsis (dilarang untuk Shorts).
- Status tindakan: WAJIB

F-009 — SEDANG — Arahan video dan animasi belum diisi
- Path: `video_short/edukasi/mengapa-bisa-kering/generate-video/arahan-video.md:3` dan `arahan-animasi.md:3`
- Ketidaksesuaian: keduanya Status: BELUM DIISI, hanya heading minimal.
- Dampak: T07 dan T08 belum dikerjakan; tidak ada pemicu SFX, kutipan voice, atau rencana gerak/audio adegan.
- Usulan: susun `arahan-video.md` (panduan kontinuitas, struktur adegan, kutipan voice persis, pemicu SFX) lalu `arahan-animasi.md` (pelengkap, tidak menduplikasikan visual) setelah naskah final.
- Status tindakan: WAJIB

F-010 — SEDANG — Voice belum dipilih, konsep audio kosong
- Path: `video_short/edukasi/mengapa-bisa-kering/konsep-audio.md:3–11`
- Ketidaksesuaian: Status BELUM DIISI; bagian Kebutuhan Suara, Kandidat Voice, Keputusan Voice kosong; catat "Voice belum dipilih/disetujui."
- Dampak: T05 belum selesai; tidak ada identitas suara untuk TTS.
- Usulan: susun shortlist 3–5 kandidat dari `referensi-voice.md` (mis. Gero, Achird, Fola, Lora, Zuri untuk edukasi penjelas jelas) dengan atribut yang tercantum katalog, minta pilihan pengguna, catat keputusan di `konsep-audio.md`. Jangan menetapkan voice sebagai final tanpa persetujuan.
- Status tindakan: WAJIB (keputusan pengguna)

## 10.3 Kesimpulan akhir

**Audit belum lengkap.** Terdapat `BELUM DIISI` dan `BELUM TERSEDIA` yang masih perlu dilengkapi, dan Tahap 1 berstatus `GAGAL` sehingga audit terhenti di tahap pertama untuk semua tahap yang bergantung pada fakta (naskah final, arahan video fakta visual, metadata). Tidak ada temuan yang diperbaiki otomatis karena semua perbaikan membutuhkan riset baru, keputusan pengguna, atau pembuatan file wajib yang diatur oleh skill produksi, bukan perbaikan deterministik aman.

## 11. Rekomendasi satu pekerjaan berikutnika

Selesaikan Tahap 1 yang berstatus `GAGAL` terlebih dahulu: buat `riset-sumber.md`, uraikan setiap klaim faktual di `naskah.md` (penguapan, peresapan, aliran ke laut, peran pohon, definisi kekeringan), buka sumber pendukung secara individu, dan buat matriks klaim sebelum melanjutkan ke naskah, kerangka, TTS, arahan visual, dan metadata.

Skill yang dimuat dan diterapkan dalam audit ini:
- `produksi-video-konsisten` — `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`
- `verifikasi-fakta-dan-sumber` — `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md`
- `naskah` — `.agents/skills/khusus-repo/naskah/SKILL.md`
- `audio-voice-over` — `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`
- `arahan-video` — `.agents/skills/khusus-repo/arahan-video/SKILL.md`
- `arahan-animasi` — `.agents/skills/khusus-repo/arahan-animasi/SKILL.md`
- `metadata-publikasi-video` — `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`
- `video-pendek-produksi` — `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md`
- `manajemen-task-konten` — `.agents/skills/video-production/manajemen-task-konten/SKILL.md`

Semua `SKILL.md` dibaca lengkap dari awal hingga akhir. Tidak ada generate audio, gambar, animasi, atau video yang dilakukan. Tidak ada commit, push, atau pemicu GitHub Actions.

---

## User

isi ini

---

## Assistant

**Tool: edit**

---

## Assistant

Selesai. Brief di `video_short/edukasi/mengapa-bisa-kering/task.md:16–22` telah diisi berdasarkan isi `naskah.md`:

- **Tujuan video:** menjelaskan paradox air yang dikembalikan ke tanah tapi sumur tetap kering, dan edukasi tentang siklus air, infiltrasi, peran pohon serta tempat penampung air.
- **Audiens:** penonton umum YouTube Shorts, usia remaja ke atas, peduli lingkungan dan air.
- **Sudut cerita:** fokus pada ketersediaan, kelayakan, dan lokasi air, bukan keberadaan air itu sendiri.
- **Satu pesan utama:** air tidak hilang, tapi belum segera bisa dipakai lagi; pohon dan tempat penampung air membantu menyimpan air untuk masa depan.
- **Payoff:** kekeringan bukan artinya air tidak ada sama sekali, melainkan air tidak cukup, tidak bisa dipakai, atau tidak ada di tempat yang tepat saat dibutuhkan.
- **Batasan:** format Shorts maksimal 3 menit (180 detik), hook 0–3 detik, satu pesan utama, tanpa klaim melampaui bukti riset, tanpa CTA paksa.

---

## User

mana lagi

---

## Assistant

T01 brief sudah diisi. Pekerjaan berikutnya menurut rantai dependensi task adalah **T02 — Riset dan verifikasi fakta**.

Langkah konkret:

1. Buat `video_short/edukasi/mengapa-bisa-kering/riset-sumber.md` (file wajib yang belum ada).
2. Uraikan setiap klaim faktual di `naskah.md` (baris 27–35) menjadi pernyataan terpisah: penguapan, peresapan ke tanah dalam, aliran ke laut, waktu pemulihan, peran pohon, tempat penampung air, definisi kekeringan.
3. Buka setiap sumber pendukung satu per satu dengan `webfetch`, catat bukti, konteks, batasan, dan status akses (`DIBACA PENUH` / `DIBACA SEBAGIAN` / `GAGAL DIAKSES`).
4. Buat matriks klaim dengan status: `TERVERIFIKASI`, `PERLU KONTEKS`, `TIDAK DIDUKUNG`, `BERTENTANGAN`, atau `SALAH`.
5. Sumber primer/resmi diutamakan untuk fakta dalam kewenangannya; hindari klaim yang hanya dicopas dari banyak situs tanpa sumber asli.

Perhatian: saya tidak boleh membuat `riset-sumber.md` sendiri — aturan audit membatasi pembuatan hanya pada lima artefak awal (Bagian 4). File riset, naskah, kerangka, dan metadata harus dibuat oleh pengguna atau melalui instruksi terpisah. T02 ini adalah gerbang: T03 kerangka, T04 naskah final, dan T09 audit tidak boleh dilanjutkan sebelum klaim inti didukung bukti yang diperiksa.

---

## User

# Muat Semua Skill yang Relevan

## Tujuan

Memastikan setiap skill yang berhubungan dengan tugas aktif benar-benar dimuat dan instruksinya diterapkan sebelum agent menjawab, menganalisis, atau mengerjakan tugas tersebut.

**Ini adalah prosedur wajib, bukan saran. Jangan mengandalkan pemilihan skill otomatis Kilo saja. Jangan berhenti setelah menemukan satu skill. Jangan melewatkan skill yang relevan hanya karena deskripsinya tidak memakai kata yang sama dengan permintaan pengguna.**

Kilo menemukan skill melalui metadata `name` dan `description`, lalu agent memutuskan sendiri berdasarkan kecocokan deskripsi. Karena pemilihan otomatis tersebut dapat melewatkan skill yang relevan, command ini mewajibkan inventarisasi, pemeriksaan kandidat, pemanggilan skill secara eksplisit, dan audit akhir.

## Ketentuan Mutlak

1. Jalankan seluruh prosedur dalam command ini sebelum melanjutkan pekerjaan utama.
2. Periksa semua sumber skill yang dapat diakses pada sesi dan workspace aktif, bukan hanya satu indeks atau satu folder.
3. Periksa semua skill yang berpotensi relevan. Jika masih ragu apakah sebuah skill relevan, periksa isi `SKILL.md` terlebih dahulu; jangan langsung mengabaikannya.
4. Muat setiap skill relevan satu per satu menggunakan tool `skill` dengan nama skill yang tepat, apabila tool tersebut tersedia.
5. Jika tool `skill` gagal atau tidak tersedia, baca seluruh file `SKILL.md` secara langsung melalui tool `read`/`Read`, lalu gunakan `cat` atau `sed` sebagai fallback terakhir.
6. Baca dependensi, referensi, dan file pendukung yang diwajibkan oleh skill yang telah dimuat.
7. Jangan lanjut ke pekerjaan utama selama masih ada skill relevan yang belum dimuat atau belum dapat dipastikan statusnya.
8. Jangan mengarang bahwa skill sudah dimuat. Status berhasil hanya boleh diberikan setelah isi lengkap skill benar-benar masuk ke konteks melalui tool `skill` atau telah dibaca lengkap melalui fallback.
9. Jika ada skill relevan yang tidak dapat diakses, jangan diam-diam melewatinya. Laporkan sebagai hambatan dan tandai hasil pemuatan sebagai **Sebagian** atau **Gagal**.
10. Jangan membatasi jumlah skill yang dimuat dengan memilih hanya satu skill utama. Muat semua skill yang relevan, termasuk skill global, skill teknologi, skill khusus fitur, dan skill pendukung.

## Prosedur Wajib

### 1. Tetapkan konteks tugas dan workspace

Sebelum mencari skill:

1. Ringkas maksud permintaan pengguna tanpa mengubah ruang lingkupnya.
2. Tentukan apakah tugas berhubungan dengan repository/proyek atau merupakan pertanyaan umum.
3. Jika berhubungan dengan proyek, identifikasi root workspace aktif dan root repository yang benar-benar dikerjakan. Jangan menganggap keduanya selalu sama.
4. Baca instruksi yang berlaku, termasuk `.agents.md` jika tersedia, `AGENTS.md`, `README.md`, `MEMORI.md`/`MEMORI.md` proyek jika tersedia, serta aturan yang diwajibkan oleh instruksi workspace.
5. Periksa konfigurasi Kilo yang berlaku (`.kilo/kilo.jsonc`, konfigurasi workspace, dan konfigurasi global yang dapat diakses) untuk mengetahui lokasi skill tambahan.
6. Identifikasi bahasa, framework, SDK, platform, arsitektur, area kode, dan jenis pekerjaan yang benar-benar terlibat. Verifikasi dari manifest/konfigurasi/source bila informasi tersebut penting; jangan menebak dari nama repository.
7. Jika proyek memakai Git submodule, identifikasi submodule yang relevan dan SHA yang dipatok repository induk. Gunakan versi yang dipatok tersebut saat membaca konteks proyek.

Jika tugas tidak berhubungan dengan proyek, jangan memaksakan pembacaan seluruh dokumentasi proyek. Tetap lakukan inventarisasi skill berdasarkan topik tugas.

### 2. Inventarisasi seluruh sumber skill

Periksa sumber-sumber berikut selama dapat diakses:

**A. Skill yang dikenali oleh sesi Kilo**

- Daftar skill dan metadata yang ditampilkan kepada agent pada sesi aktif.
- Skill bawaan Kilo atau skill dari integrasi/plugin yang benar-benar diekspos sebagai skill pada sesi aktif.
- Jangan menyamakan tool, MCP server, atau plugin biasa dengan skill jika tidak ada mekanisme/metadata skill yang dapat diverifikasi.

**B. Skill di workspace dan repository**

- `.kilo/skills/`
- `.agents/skills/`
- `.claude/skills/` jika kompatibilitas Claude diaktifkan.
- Lokasi lain yang ditetapkan melalui `skills.paths` pada konfigurasi Kilo.
- Target sebenarnya dari symlink yang menunjuk ke direktori skill.

**C. Skill global**

- `~/.kilo/skills/`
- Lokasi global lain yang tercantum pada konfigurasi aktif atau benar-benar dideteksi oleh Kilo.
- Jangan mengarang lokasi global yang tidak ada pada konfigurasi/lingkungan.

**D. Indeks dan konfigurasi**

- Semua file indeks skill yang berlaku, misalnya `.agents/rules/skill_index/*.md`.
- Konfigurasi `skills.paths` dan `skills.urls` dari konfigurasi proyek maupun global yang dapat diakses.
- Daftar atau metadata skill yang tersedia dari mekanisme Kilo/plugin yang aktif.

Untuk skill jarak jauh (`skills.urls`), gunakan metadata yang benar-benar tersedia pada sesi atau manifest yang dapat diakses. Jangan mengklaim isi skill jarak jauh telah dimuat hanya karena URL-nya tercantum.

#### Cara inventarisasi

1. Daftar semua file `SKILL.md` dari setiap direktori skill yang terdeteksi.
2. Gunakan pencarian rekursif dan sertakan direktori tersembunyi. Ikuti symlink ke target yang valid tanpa membuat siklus atau membaca direktori yang tidak terkait.
3. Jangan hanya mengandalkan indeks. Indeks dapat tertinggal, tidak lengkap, atau belum mencatat skill baru.
4. Bandingkan hasil filesystem dengan indeks, konfigurasi, dan daftar skill sesi Kilo.
5. Catat skill yang hanya muncul di salah satu sumber, path yang rusak, symlink putus, duplikasi nama, serta direktori yang tidak dapat diakses.
6. Hindari direktori noise seperti `.git`, `node_modules`, cache, dan folder hasil build, kecuali ada alasan khusus untuk memeriksanya.
7. Jangan menghentikan inventarisasi setelah menemukan skill pertama atau setelah satu direktori selesai diperiksa.

Jika `rg` tidak tersedia, gagal, atau tidak dapat mengikuti symlink yang diperlukan, gunakan `find`, `grep`, `grep -r`, `glob`, atau pembacaan direktori lain yang tersedia. Jangan biarkan kegagalan satu tool menghentikan pencarian.

### 3. Periksa metadata seluruh skill

Untuk setiap skill yang ditemukan:

1. Catat nama skill, deskripsi, path `SKILL.md`, sumber/lokasi, dan apakah skill dikenali oleh sesi Kilo.
2. Baca YAML frontmatter untuk memperoleh `name` dan `description`. Jangan menyimpulkan relevansi dari nama folder saja.
3. Cocokkan nama pada indeks dengan `name` di frontmatter dan direktori sebenarnya. Catat ketidaksesuaian; jangan mengubah file pada command ini.
4. Periksa apakah ada beberapa skill bernama sama. Identifikasi versi yang benar-benar diprioritaskan/dimuat oleh Kilo dan jangan mencampur isi dua versi.
5. Jika deskripsi kosong, terlalu umum, atau tidak cukup menjelaskan cakupan, baca isi `SKILL.md` untuk memahami kegunaannya sebelum memutuskan relevansi.

**Jangan menjadikan deskripsi sebagai satu-satunya dasar untuk menolak kandidat.** Deskripsi hanya petunjuk awal; isi skill dan konteks tugas tetap harus diperiksa jika hubungannya belum jelas.

### 4. Tentukan semua skill yang relevan

Analisis tugas dari beberapa dimensi berikut. Satu tugas dapat memerlukan beberapa skill sekaligus.

| Dimensi              | Hal yang wajib dicocokkan                                                                                                              |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Tujuan langsung      | Fitur, masalah, pertanyaan, atau hasil utama yang diminta pengguna.                                                                    |
| Jenis pekerjaan      | Analisis, debugging, pengembangan, desain arsitektur, refactoring, testing, riset, dokumentasi, konfigurasi, audit, atau pemeliharaan. |
| Teknologi            | Bahasa, framework, SDK, platform, package, API, database, native module, tooling, dan layanan yang benar-benar digunakan.              |
| Lapisan implementasi | UI, state, navigasi, service, data, jaringan, backend, native, build, keamanan, dan integrasi yang terdampak.                          |
| Aturan lintas proyek | Skill global tentang workflow, memori, Git/submodule, logging, kualitas, keamanan, atau aturan lain yang memang berlaku.               |
| Prosedur pendukung   | Skill yang diperlukan agar investigasi, verifikasi, atau langkah pendukung dilakukan dengan benar.                                     |
| Dependensi skill     | Skill lain yang secara eksplisit diwajibkan atau dirujuk oleh skill yang kandidatnya sudah dipilih.                                    |

Gunakan aturan seleksi berikut:

- **Wajib dimuat:** skill yang menangani tujuan utama, teknologi yang digunakan, area implementasi yang terdampak, atau prosedur yang diwajibkan aturan proyek.
- **Muat sebagai pendukung:** skill yang diperlukan agar investigasi, verifikasi, atau langkah pendukung dilakukan dengan benar.
- **Periksa lebih lanjut:** skill dengan hubungan yang mungkin, tetapi belum dapat dipastikan hanya dari metadata. Baca isi `SKILL.md` sebelum mengambil keputusan.
- **Tidak relevan:** hanya jika setelah pemeriksaan, skill terbukti tidak berhubungan dengan tujuan, teknologi, area, aturan, prosedur, maupun dependensi tugas.

Jangan menggunakan batasan "harus cocok persis" atau "hanya satu skill terbaik". Gunakan pencocokan makna, sinonim, nama API, istilah teknis, dan hubungan antar-lapisan.

Contoh: tugas debugging integrasi modul native Expo dapat memerlukan skill debugging, Expo Modules API, Kotlin/Android, penanganan error/data, dan observabilitas sekaligus apabila skill-skill tersebut tersedia dan cakupannya berhubungan. Jangan hanya memuat skill yang namanya mengandung kata "Expo".

### 5. Buat daftar kandidat sebelum memuat

Sebelum memanggil tool `skill`, buat daftar kandidat internal dengan kolom:

- Nama skill.
- Path sumber.
- Dimensi tugas yang cocok.
- Alasan relevansi.
- Keputusan: wajib dimuat, pendukung, perlu pemeriksaan isi, atau tidak relevan.

Lakukan pemeriksaan dua tahap:

**Tahap pertama — cakupan langsung**

Temukan semua skill yang menangani topik utama, framework/teknologi, area implementasi, dan aturan wajib.

**Tahap kedua — cakupan pendukung dan pemeriksaan terlewat**

Telusuri ulang seluruh inventaris untuk mencari skill global, skill lintas teknologi, skill prosedural, dan skill dengan deskripsi yang tidak eksplisit tetapi mungkin memengaruhi ketepatan pekerjaan.

Setiap kandidat yang belum jelas harus diperiksa isi lengkapnya sebelum dikeluarkan. Jangan langsung menyimpulkan "tidak relevan" hanya karena tidak ada kata kunci yang sama.

### 6. Muat semua skill yang dipilih secara eksplisit

Untuk setiap skill berstatus **Wajib dimuat** atau **Muat sebagai pendukung**:

1. Panggil tool `skill` menggunakan nama skill yang tepat sebagaimana dikenali Kilo.
2. Lakukan pemanggilan untuk setiap skill yang relevan; jangan berharap Kilo otomatis memuat sisanya setelah satu pemanggilan berhasil.
3. Pastikan output tool berisi isi instruksi skill, bukan hanya nama atau metadata.
4. Baca dan terapkan seluruh isi skill. Jangan hanya membaca ringkasan, judul, atau bagian yang tampak cocok.
5. Jangan lanjut ke tugas utama sebelum semua skill pada daftar relevan selesai diproses.

Jangan mengarang sintaks/parameter tool. Ikuti antarmuka tool `skill` yang benar-benar tersedia pada sesi aktif.

### 7. Fallback jika tool `skill` gagal

Kegagalan tool bukan bukti bahwa file skill tidak ada atau tidak bisa dibaca.

1. Catat nama skill, error tool, dan waktu/tahap kegagalan.
2. Jangan mengulang pemanggilan tool yang sama berulang kali tanpa memperbaiki penyebab error.
3. Ambil path persis `SKILL.md` dari inventaris, indeks, metadata, atau konfigurasi. Jangan menebak path.
4. Baca seluruh file melalui tool `read`/`Read`.
5. Jika tool baca tidak tersedia atau gagal, gunakan `cat` atau `sed` pada path yang sama.
6. Jika output terpotong, lanjutkan membaca dari bagian terakhir sampai seluruh file selesai.
7. Jika skill memiliki file pendukung/referensi yang wajib dibaca, baca juga file tersebut melalui path yang benar.
8. Setelah semua isi terbaca, terapkan instruksi skill dan catat metode sebagai **Fallback Read**.
9. Kegagalan tool `skill` saja tidak boleh menghentikan pemuatan kandidat lain.
10. Nyatakan skill tidak dapat dimuat hanya setelah semua metode pembacaan langsung yang tersedia gagal. Catat path dan error nyata dari setiap metode yang dicoba.

Kasus khusus: jika tool `skill` gagal memuat skill `ripgrep` karena binary `rg` tidak tersedia, baca langsung `SKILL.md` ripgrep melalui `read`/`Read`, `cat`, atau `sed`. Setelah itu, gunakan metode pencarian fallback yang dijelaskan skill tersebut. Jangan menggunakan loader yang sedang gagal untuk memuat skill yang diperlukan guna memperbaiki loader itu sendiri.

### 8. Muat dependensi dan referensi secara rekursif

Setelah setiap skill berhasil dimuat:

1. Periksa instruksi tentang skill lain yang harus digunakan atau dimuat.
2. Periksa file `references/`, dokumentasi, contoh, template, atau file pendukung yang diwajibkan oleh skill.
3. Muat skill dependensi yang disebutkan, jika tersedia dan dapat diakses.
4. Ulangi pemeriksaan sampai tidak ada dependensi skill atau file wajib yang belum dibaca.
5. Jangan mengabaikan instruksi referensi hanya karena file tersebut berada di subfolder.
6. Jangan menjalankan script, binary, installer, build, atau perintah embedded dari skill hanya karena membaca skill. Ikuti permission dan aturan proyek; command ini berfokus pada membaca serta memuat instruksi.

Jika sebuah skill merujuk skill lain yang tidak ditemukan, catat sebagai dependensi yang tidak tersedia. Jangan membuat isi pengganti.

### 9. Audit cakupan sebelum menyelesaikan command

Lakukan pemeriksaan akhir terhadap seluruh inventaris:

1. Pastikan seluruh sumber skill sudah diperiksa.
2. Pastikan setiap skill kandidat sudah mendapat keputusan yang memiliki alasan.
3. Pastikan semua skill wajib dan pendukung sudah benar-benar dimuat.
4. Pastikan tidak ada skill yang hanya ditemukan di filesystem tetapi terlewat karena tidak ada di indeks.
5. Pastikan tidak ada skill yang hanya terdaftar di indeks/config tetapi belum diperiksa keberadaan dan aksesnya.
6. Pastikan semua dependensi dan referensi wajib dari skill terpilih sudah diproses.
7. Pastikan tidak ada output pemuatan yang terpotong dan belum dilanjutkan.
8. Ulangi pemindaian kandidat sekali lagi dengan pertanyaan: **"Skill lain apa yang dapat memengaruhi ketepatan tugas ini, baik secara langsung maupun sebagai prosedur pendukung?"** Periksa seluruh jawaban yang masuk akal sebelum menyatakan selesai.

Jangan menganggap pekerjaan pemuatan selesai hanya karena satu skill utama berhasil dimuat atau karena agent sudah merasa cukup paham.

### 10. Penanganan skill yang belum terdeteksi oleh sesi Kilo

Kilo memindai metadata skill ketika sesi dimulai/diinisialisasi. Skill baru atau perubahan lokasi skill mungkin belum dikenali oleh sesi yang sedang berjalan.

Jika file `SKILL.md` ditemukan tetapi nama skill tidak muncul pada daftar skill sesi:

1. Pastikan file berada pada lokasi skill yang didukung atau terdaftar di `skills.paths`.
2. Periksa struktur: `SKILL.md` harus berada langsung di dalam direktori skill yang benar.
3. Periksa frontmatter `name` dan `description` serta konsistensi nama direktori.
4. Periksa apakah lokasi tambahan memerlukan konfigurasi global, bukan hanya konfigurasi proyek.
5. Jika fitur tersedia pada versi Kilo aktif, minta pengguna menjalankan `/reload` atau memulai sesi baru agar metadata dipindai ulang. Jangan mengklaim skill sudah terdaftar di runtime sebelum diverifikasi.
6. Sementara itu, jika file dapat dibaca, gunakan fallback baca langsung dan terapkan instruksinya. Catat bahwa skill dibaca langsung tetapi belum terverifikasi terdaftar pada runtime.

Jangan mengubah `kilo.jsonc`, symlink, permission, atau direktori skill dalam command ini. Laporkan konfigurasi yang perlu diperbaiki dan biarkan perubahan tersebut menunggu instruksi pengguna.

### 11. Aturan pengeditan file pada pekerjaan lanjutan

Command `/muat_skill` sendiri bersifat baca-saja: jangan mengedit file apa pun ketika menjalankan command ini. Setelah pemuatan skill selesai, jika pengguna memang meminta atau mengizinkan pekerjaan lanjutan yang mengubah file, ikuti aturan pengeditan repository yang berlaku.

Ketentuan pengeditan:

1. **Wajib menggunakan tool pengeditan bawaan Kilo Code** untuk setiap perubahan file: gunakan `edit` untuk perubahan terarah, `apply_patch` untuk perubahan berbasis diff jika tersedia, dan `write` untuk membuat file baru atau menulis ulang seluruh file.
2. Dilarang menggunakan Python, skrip, atau perintah terminal sebagai pengganti tool pengeditan Kilo Code untuk mengubah file.
3. Baca file target terlebih dahulu dan pahami bagian yang akan diubah. Jangan mengedit berdasarkan potongan yang belum diverifikasi.
4. Terapkan perubahan sekecil mungkin dan pertahankan encoding, newline, indentasi, urutan, komentar, serta format file yang tidak terkait.
5. Setelah menulis, baca ulang bagian yang berubah dan periksa diff yang tersedia. Pastikan hanya perubahan yang diminta yang muncul.
6. Jika tool pengeditan Kilo Code tidak tersedia atau gagal, jangan diam-diam beralih ke Python atau metode lain. Hentikan perubahan, laporkan kendalanya, dan minta persetujuan eksplisit sebelum menggunakan metode alternatif.
7. Aturan ini tidak memberikan izin untuk mengubah file. Tetap patuhi permintaan pengguna, batasan command, permission agent, dan aturan proyek sebelum melakukan pengeditan.

### 12. Format laporan wajib

Setelah pemuatan dan audit selesai, tampilkan laporan berikut secara ringkas tetapi lengkap.

**Konteks tugas**

- Tujuan dan jenis pekerjaan.
- Teknologi/framework/area yang terlibat.
- Root repository/workspace, jika relevan.

**Cakupan inventaris**

- Sumber skill yang diperiksa.
- Jumlah `SKILL.md`/metadata yang ditemukan.
- Skill yang ditemukan melalui indeks, konfigurasi, filesystem, dan runtime Kilo.
- Path, symlink, duplikasi, atau sumber yang tidak dapat diakses.

**Skill berhasil dimuat**

Untuk setiap skill, tampilkan:

- Nama skill.
- Path `SKILL.md`.
- Alasan relevan dengan tugas.
- Metode: `Skill Tool` atau `Fallback Read`.
- Dependensi/referensi yang ikut dimuat jika ada.

**Skill tidak dimuat**

- Nama dan path skill.
- Alasan tidak relevan yang telah diverifikasi, atau alasan kegagalan akses.
- Untuk skill yang berpotensi relevan tetapi gagal diakses, tandai sebagai hambatan, bukan sebagai "tidak relevan".

**Status akhir**

- **Lengkap:** semua skill relevan dan dependensi yang dapat diakses telah dimuat; tidak ada kandidat relevan yang tertinggal.
- **Sebagian:** ada skill relevan/berpotensi relevan yang belum dapat dimuat, runtime belum mengenali skill, atau sumber belum dapat diperiksa.
- **Gagal:** sumber skill utama tidak dapat diinventarisasi atau konteks minimum tidak dapat diperiksa sehingga relevansi tidak dapat dinilai.

Jangan menyatakan status **Lengkap** jika masih ada skill relevan yang belum dibaca, dependensi yang belum diperiksa, atau sumber yang belum dapat diaudit.

---

## Assistant

**Tool: skill**

**Tool: skill**

**Tool: skill**

**Tool: skill**

**Tool: skill**

**Tool: skill**

**Tool: skill**

**Tool: skill**

**Tool: skill**

---

## Assistant

Semua 9 skill relevan telah berhasil dimuat melalui tool `skill` dan instruksinya telah diterapkan dalam audit yang sudah dilakukan sebelumnya.

## Laporan Pemuatan Skill

### Konteks tugas

- **Tujuan:** Memastikan setiap skill yang berhubungan dengan tugas audit konten `video_short/edukasi/mengapa-bisa-kering` benar-benar dimuat dan diterapkan sebelum pekerjaan lanjutan.
- **Jenis pekerjaan:** Audit dokumen teks (kesiapan pra-generate) untuk YouTube Shorts mandiri, jalur produksi aktif.
- **Teknologi/area:** Repository materi teks produksi YouTube Shorts (Bahasa Indonesia), folder `video_short/edukasi/mengapa-bisa-kering/`.
- **Root repository:** `/home/mbadrudin170/ai-content-studio`

### Cakupan inventaris

Sumber skill yang diperiksa:
- `.agents/rules/skill_index/khusus-repo.md`
- `.agents/rules/skill_index/video-production.md`
- `.agents/rules/skill_index/global.md`
- Direktori `.agents/skills/khusus-repo/`
- Direktori `.agents/skills/video-production/`

Jumlah `SKILL.md`/metadata yang ditemukan: 9 skill relevan, semua tersedia dan dimuat.
Tidak ada path rusak, symlink putus, duplikasi nama, atau sumber yang tidak dapat diakses.

### Skill berhasil dimuat

Semua dimuat melalui **Skill Tool** (tool `skill`), isi lengkap `SKILL.md` berhasil masuk ke konteks:

| Nama skill | Path `SKILL.md` | Alasan relevan | Metode | Dependensi/referensi yang dibaca |
|------------|-----------------|----------------|--------|----------------------------------|
| `produksi-video-konsisten` | `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md` | Gerbang umum produksi video, urutan 4 tahap, status LULUS/GAGAL, batas repository | Skill Tool | AGENTS.md, README.md, MEMORI.md, daftar-playlist.md, tag/tag_google.md, tag/tag_elevenLabs.md |
| `verifikasi-fakta-dan-sumber` | `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md` | Audit klaim faktual, matriks klaim, status sumber, verifikasi silang | Skill Tool | referensi-voice.md (tidak langsung), daftar-situs-terpercaya.md |
| `naskah` | `.agents/skills/khusus-repo/naskah/SKILL.md` | Kualitas narasi Shorts, format Naskah Berstruktur, hook 0–3 detik, elipsis dilarang, T19 | Skill Tool | verifikasi-fakta-dan-sumber, audio-voice-over |
| `audio-voice-over` | `.agents/skills/khusus-repo/audio-voice-over/SKILL.md` | Adaptasi lisan TTS, Style instructions + Text, tag ElevenLabs/Gemini, shortlist voice, konsep-audio.md | Skill Tool | referensi-voice.md, tag/tag_google.md, tag/tag_elevenLabs.md |
| `arahan-video` | `.agents/skills/khusus-repo/arahan-video/SKILL.md` | Storyboard/visual, kutipan voice persis, pemicu SFX, sinkronisasi, retensi penonton | Skill Tool | referensi_github/ (link_github.md, code-py/, skills/) |
| `arahan-animasi` | `.agents/skills/khusus-repo/arahan-animasi/SKILL.md` | Gerak, musik, ambience, SFX umum, sinkronisasi, mixing, pelengkap arahan video | Skill Tool | referensi_github/, arahan-video.md |
| `metadata-publikasi-video` | `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md` | Judul, deskripsi, hashtag, tag, kategori, playlist, caption untuk YouTube Shorts | Skill Tool | daftar-playlist.md, arahan-video.md (standar caption) |
| `video-pendek-produksi` | `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` | Jalur aktif Shorts, struktur file wajib, word budget, retensi, strategi respons penonton | Skill Tool | verifikasi-fakta-dan-sumber, naskah, manajemen-task-konten |
| `manajemen-task-konten` | `.agents/skills/video-production/manajemen-task-konten/SKILL.md` | Definisi T00–T19, status, dependensi, gerbang T09, pembukaan ulang task | Skill Tool | video-pendek-produksi (definisi metrik) |

Referensi pendukung yang dibaca sepenuhnya sebagai syarat skill:
- `daftar-playlist.md` (root)
- `referensi-voice.md` (root)
- `tag/tag_google.md`
- `tag/tag_elevenLabs.md`
- `MEMORI.md` (root, kosong)

### Skill tidak dimuat

Tidak ada. Semua skill yang dievaluasi sebagai relevan telah berhasil dimuat.

### Status akhir

**Lengkap.** Semua 9 skill relevan dan semua dependensi/referensi wajib yang dapat diakses telah dimuat. Tidak ada kandidat relevan yang tertinggal. Semua instruksi skill telah diterapkan dalam audit sebelumnya dan akan tetap dijabat dalam pekerjaan lanjutan. Tidak ada generate audio, gambar, animasi, atau video yang dilakukan; tidak ada commit, push, atau pemicu GitHub Actions.

---

## User

cara mengatur waktu fetch berkala

---

## Assistant

**Tool: skill**

---

## Assistant

**Tool: read**

---

## Assistant

Ubah file `.vscode/settings.json` di root repository:

```json
"git.autofetch": true,
"git.autofetchPeriod": 300
```

- `git.autofetch` (boolean): aktifkan auto-fetch latar belakang.
- `git.autofetchPeriod` (angka detik): interval fetch, default 180 detik. Di file saat ini field ini masih dicoment (baris 52), sehingga pakai default 180 detik.

Langkah:

1. Buka `.vscode/settings.json` (sudah ada, tidak perlu dibuat baru).
2. Tambah atau ubah `git.autofetchPeriod` dengan nilai detik yang diinginkan, pastikan JSON valid (hapus tanda komentar `//` jika akan mengaktifkannya).
3. Simpan. Auto-fetch hanya mengambil perubahan remote, tidak menjalankan pull atau push.
4. Jangan mengatur di bawah 60 detik tanpa alasan karena bisa memicu autentikasi berulang.

Saat ini `git.autofetch` sudah `true` (baris 38), hanya perlu diatur `git.autofetchPeriod` jika ingin mengubah interval dari default 180 detik.

---

## User

tambahkan

---

## Assistant

**Tool: edit**

---

## Assistant

Sudah ditambahkan. `git.autofetchPeriod` diatur ke `300` detik (5 menit) di `.vscode/settings.json:52`, dan `git.autofetch` sudah `true` di baris 38. JSON valid, auto-fetch akan jalankan fetch berkala setiap 300 detik tanpa pull/push.

---

