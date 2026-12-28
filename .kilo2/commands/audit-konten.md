---
description: Audit dokumen teks produksi, fakta, naskah, TTS, storyboard/arahan visual tertulis, arahan animasi tertulis, dan metadata; tidak memeriksa media hasil render.
---

# Perintah: Audit Konten

## 1. Tujuan dan batas tugas

Audit akhir dokumen teks dalam satu folder topik setelah riset tambahan pascadraf, rekomendasi pengayaan, audit skill naskah, keputusan voice, audit TTS, dan audit arahan video/animasi diselesaikan. Command memeriksa keselarasan riset, naskah, kerangka, teks TTS, storyboard/arahan visual, arahan animasi/audio, dan metadata sebelum generate. Command ini tidak memeriksa berkas audio, gambar, animasi, subtitle hasil render, thumbnail, atau video final.

Contoh pemanggilan:

- `/audit-konten angklung`
- `/audit-konten video_panjang/sejarah-batik`
- `/audit-konten video_short/edukasi/angklung`

Perintah ini adalah **audit dan diskusi kesiapan** sekaligus **perbaikan langsung** untuk masalah yang dapat diperbaiki secara aman dan deterministik. Perintah tetap bukan perintah produksi dan tidak boleh men-generate audio, gambar, animasi, atau video. Perintah boleh membuat lima kerangka file awal pada Bagian 4, memperbarui status, bukti, dan catatan task yang berlaku di `task.md` yang sudah ada, serta langsung memperbaiki temuan yang tidak membutuhkan keputusan pengguna, tidak mengubah fakta/makna, dan tidak memerlukan sumber eksternal baru. Masalah yang membutuhkan keputusan pengguna, sumber baru, atau perubahan makna harus dilaporkan sebagai temuan dan tidak boleh diperbaiki otomatis. Jika `task.md` belum ada, laporkan dan minta pengguna menjalankan `/siapkan-task-konten`; jangan membuatnya dari command audit.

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
   - `.agents/skills/video-production/manajemen-task-konten/SKILL.md` — arti task yang berlaku (T00–T09 dan T16), status, dependensi, dan sinkronisasi progres.
4. Baca seluruh referensi wajib yang disebutkan oleh skill yang terpicu. Contohnya, baca dokumentasi tag provider yang relevan di `tag/`, katalog `referensi-voice.md` sebelum mengusulkan voice, dan `referensi_github/` jika diwajibkan skill arahan visual.
5. Gunakan `.agents/skills/khusus-repo/render-animasi-cairo/SKILL.md` hanya jika materi menggunakan atau merujuk Cairo/renderer Python.
6. Jangan mengandalkan ingatan, ringkasan percakapan, label `FINAL`/`LULUS`, atau audit sebelumnya sebagai pengganti pemeriksaan aktual.
7. Jika skill atau referensi wajib tidak dapat dibaca setelah mencoba cara yang tersedia, catat path dan kendalanya. Tahap yang bergantung pada referensi tersebut tidak boleh dinyatakan `LULUS`.
8. Setiap file yang diaudit wajib dicantumkan skill pengaturnya. Peta file ke skill pengatur:

| File / area yang diaudit            | Skill pengatur (wajib dimuat dan diterapkan)                              |
| ----------------------------------- | ------------------------------------------------------------------------- |
| `task.md` (T00–T09 dan T16)         | `.agents/skills/video-production/manajemen-task-konten/SKILL.md`          |
| `riset-sumber.md` (Tahap 1)         | `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md`         |
| `naskah.md` (Tahap 2)               | `.agents/skills/khusus-repo/naskah/SKILL.md`                              |
| `kerangka.md` (Tahap 3)             | `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`            |
| `konsep-audio.md` + keputusan voice | `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`                    |
| `naskah-generate-audio/*` (Tahap 4) | `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`                    |
| `generate-video/arahan-video.md`    | `.agents/skills/khusus-repo/arahan-video/SKILL.md`                        |
| `generate-video/arahan-animasi.md`  | `.agents/skills/khusus-repo/arahan-animasi/SKILL.md`                      |
| `metadata-publikasi.md` (Shorts)    | `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`            |
| `metadata.md` (video panjang)       | `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`            |
| Content type `video_short/`         | `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md`               |
| Content type `video_panjang/`       | `.agents/skills/khusus-repo/video-panjang-produksi/SKILL.md`              |
| Cairo/renderer Python (jika ada)    | `.agents/skills/khusus-repo/render-animasi-cairo/SKILL.md`                |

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

| Artefak                             | Pemeriksaan                                                                                                    | Skill pengatur                                                                                            |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `naskah.md`                         | Naskah master; sumber kebenaran fakta, konteks, dan alur. Wajib diperiksa.                                     | `.agents/skills/khusus-repo/naskah/SKILL.md`                                                              |
| `riset-sumber.md`                   | Periksa jika konten memuat klaim faktual; ikuti kewajiban pola standar untuk jenis konten terkait.             | `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md`                                         |
| `kerangka.md`                       | Cocokkan struktur dan urutan pembahasan dengan naskah terbaru.                                                 | `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`                                            |
| `konsep-audio.md`                   | Catatan kebutuhan suara, kandidat voice, dan keputusan voice; bukan teks yang dibacakan.                       | `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`                                                    |
| `naskah-generate-audio/`            | Periksa semua file provider yang tersedia, bukan hanya satu pilihan.                                           | `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`                                                    |
| `generate-video/arahan-video.md`    | Arahan storyboard/visual dan pemicu SFX yang harus tepat mengikuti ucapan.                                     | `.agents/skills/khusus-repo/arahan-video/SKILL.md`                                                        |
| `generate-video/arahan-animasi.md`  | Pelengkap gerak, musik, ambience, SFX umum, realisasi teknis audio, sinkronisasi, dan mixing.                  | `.agents/skills/khusus-repo/arahan-animasi/SKILL.md`                                                      |
| `metadata.md`                       | Metadata video panjang.                                                                                        | `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`                                            |
| `metadata-publikasi.md`             | Metadata video pendek.                                                                                         | `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`                                            |
| `brief.md`, `pertanyaan/`, `riset/` | Periksa sesuai pola standar, kebutuhan riset, dan skill jenis konten.                                          | `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` (Shorts) / `video-panjang-produksi/SKILL.md` |
| `catatan-revisi.md`                 | Baca bila tersedia. Jangan membuat file kosong; pembuatan dan pemeliharaannya mengikuti aturan/skill produksi. | `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`                                            |
| `task.md`                           | Peta task T00–T09 dan T16; sinkronkan status, bukti, hambatan, task berikutnya.                                | `.agents/skills/video-production/manajemen-task-konten/SKILL.md`                                          |

Jika dokumen tidak tersedia, bedakan antara file yang benar-benar wajib, kondisional, dan tidak diperlukan. Jangan menyebut dokumen kondisional yang tidak relevan sebagai kegagalan.

## 6. Status audit dan aturan gerbang

### Sinkronisasi dengan task.md

Jika `task.md` tersedia, baca seluruh file dan sinkronkan status, bukti, serta catatan untuk task yang benar-benar diperiksa. Jangan mengubah brief, keputusan editorial, atau definisi task.

Pemetaan ID task kanonis: persiapan folder → T00; brief/sudut → T01; riset → T02; kerangka → T03; naskah → T04; konsep audio/voice → T05; teks TTS → T06; arahan video → T07; arahan animasi → T08; hasil audit pra-generate → T09; metadata → T16.

Nomor `Tahap 1–7` pada Bagian 7 hanya menunjukkan urutan pemeriksaan, bukan ID task. Jangan mengonversi nomor tahap menjadi angka Txx (contoh: `Tahap 2` → T04 dan `Tahap 3` → T03). Gunakan pemetaan kanonis di atas; saat melaporkan hasil, tulis `Tahap audit` dan `ID task` pada kolom terpisah. Untuk pekerjaan yang tidak memiliki tahap bernomor, isi `Tahap audit` dengan `—`.

- Audit LULUS dengan bukti → SELESAI.
- Audit GAGAL → GAGAL dan catat temuan.
- PERLU KEPUTUSAN atau dependensi belum ada → TERTUNDA.
- File ada tetapi belum diperiksa → PERLU AUDIT.
- File wajib tidak tersedia → BELUM DIMULAI.
- Pemeriksaan media aktual tidak dilakukan oleh Kilo; catat keterbatasan dan jangan mencoba membuka atau memutar aset.

`/audit-konten` hanya memeriksa dokumen teks dan berhenti pada kesiapan pra-produksi. Jangan membuka, mengunduh, memutar, menonton, atau menilai media hasil produksi. Jangan menandai publikasi atau evaluasi selesai tanpa bukti yang diberikan pengguna. Perubahan sumber membatalkan status audit task turunannya.

Gunakan status berikut secara konsisten:

- `LULUS` — semua kriteria tahap terpenuhi dan didukung bukti yang dapat ditelusuri.
- `GAGAL` — ada ketidaksesuaian yang harus diperbaiki sebelum tahap bergantung dapat dilanjutkan.
- `PERLU KEPUTUSAN` — ada ambiguitas, konflik sumber, atau pilihan yang harus ditetapkan pengguna.
- `BELUM DIISI` — file tersedia, tetapi kosong, hanya kerangka, atau belum memuat materi yang dibutuhkan.
- `BELUM TERSEDIA` — file atau bukti yang diperlukan belum ditemukan atau tidak dapat diakses.
- `TIDAK DIPERLUKAN` — artefak atau pemeriksaan memang tidak relevan untuk jalur produksi; sertakan alasan singkat.

Aturan gerbang:

1. Jalankan audit sesuai urutan tahap pada Bagian 7.
2. Jika tahap berstatus `GAGAL` atau `PERLU KEPUTUSAN`, hentikan **hanya pemeriksaan atau keputusan yang benar-benar bergantung** pada hasil yang gagal. Jangan menghentikan seluruh audit dokumen secara otomatis.
3. Jika satu tahap memiliki bagian yang bergantung dan bagian yang independen, lanjutkan bagian independen dan beri status terpisah pada tiap bagian. Contoh wajib: T02 riset GAGAL menghalangi verifikasi fakta pada T04, tetapi T04 tetap harus mengaudit format file menurut jenis konten, kepatuhan terhadap skill `naskah`, struktur cerita, hook, alur, retensi, bahasa, ejaan, tanda baca, dan kelayakan suara berdasarkan teks.
4. Catat bagian yang tidak dapat dinilai sebagai `TERTUNDA` atau `BELUM TERVERIFIKASI` beserta penyebabnya. Jangan menganggapnya lulus, tetapi jangan juga menyebutnya gagal bila belum diperiksa.
5. Status `BELUM DIISI` atau `BELUM TERSEDIA` bukan kelulusan. Pemeriksaan lain yang tidak bergantung pada materi tersebut boleh dilanjutkan, tetapi kesiapan generate tidak boleh dinyatakan lulus.
6. `TIDAK DIPERLUKAN` hanya sah jika ketidakrelevanannya dapat dijelaskan berdasarkan jenis konten dan kebutuhan produksi.
7. Setelah pengguna menyetujui dan menerapkan perbaikan melalui instruksi terpisah, audit ulang tahap yang terdampak serta semua tahap berikutnya yang mungkin ikut berubah.
8. Perubahan pada naskah, riset, TTS, arahan visual, atau metadata setelah audit membatalkan status `LULUS` pada bagian yang terdampak. Jangan memakai hasil audit lama tanpa verifikasi ulang.

### Ringkasan operasional wajib diperbarui sebelum laporan

Setelah audit selesai atau terhenti, selalu perbarui bagian identitas/ringkasan `task.md` terkait, bukan hanya baris status Txx:

1. Tetapkan status keseluruhan berdasarkan hasil dan gerbang aktual; jika T02/T04 atau tahap kritis lain GAGAL, jangan tampilkan status siap generate.
2. Isi `Task berikutnya` dengan tepat satu tindakan konkret yang dapat dikerjakan, berdasarkan urutan dependensi. Bila audit terhenti karena GAGAL, pilih langkah pertama yang bisa membuka hambatan; jangan arahkan ke task hilir.
3. Isi `Task terhambat` dengan seluruh ID dan alasan yang masih aktif, termasuk dependensi yang tertunda. Jangan menulis hambatan yang sudah diselesaikan.
4. Perbarui `Terakhir diperbarui` menggunakan tanggal Asia/Jakarta setelah perubahan disimpan.
5. Pertahankan status/bukti task yang tidak diperiksa dan jangan menafsirkan task hilir yang belum diaudit sebagai GAGAL hanya karena audit berhenti lebih awal.
6. Sebelum laporan akhir, pastikan ringkasan atas, tabel task yang berlaku (T00–T09 dan T16), bukti, dan rekomendasi satu pekerjaan berikutnya saling cocok. Jika task.md gagal diperbarui, laporkan path dan penyebabnya secara eksplisit.

## Prasyarat alur sebelum audit akhir

Alur produksi Shorts melakukan dua putaran T02: riset awal sebelum kerangka/draf dan riset tambahan setelah draf tersedia. /audit-konten adalah audit silang akhir, bukan pengganti riset tambahan atau rekomendasi pengayaan.

Sebelum Tahap 1, baca catatan T02/T04 di task.md dan pastikan:
1. Draf naskah.md sudah tersedia.
2. Putaran riset tambahan setelah draf sudah dilakukan. Sumber baru yang benar-benar dibuka dan temuan yang ditemukan sudah ditambahkan ke file riset-sumber.md yang sama; rujukan sumber di kerangka.md sudah diselaraskan.
3. Rekomendasi apakah temuan baru layak ditambahkan, diperjelas, atau dikoreksi ke naskah sudah disampaikan kepada pengguna, lengkap dengan bukti, batasan, dan contoh kalimat. Keputusan pengguna (disetujui, ditolak, atau tidak ada tambahan layak) sudah dicatat.
4. Setelah keputusan itu, naskah sudah diaudit terhadap skill naskah dan status finalnya dicatat.
5. Keputusan voice T05 sudah disetujui sebelum T06 dianggap siap.

Jika riset tambahan atau rekomendasi belum selesai, catat T02 sebagai PERLU AUDIT/belum selesai dan T04 sebagai TERTUNDA bila finalisasi naskah bergantung pada keputusan itu. Jangan menyatakan T09 LULUS. Pemeriksaan independen tetap boleh dilanjutkan sesuai aturan gerbang, tetapi laporan harus menyebut kesiapan generate belum tercapai.

Command ini tidak melakukan putaran riset tambahan, tidak membuat rekomendasi pengayaan baru, dan tidak mengubah naskah secara diam-diam. Pekerjaan itu dilakukan sebelum command dipanggil.

## 7. Urutan audit

### Tahap 1 — Riset dan sumber: `riset-sumber.md`

Tujuan: memastikan setiap klaim faktual yang akan dipakai dapat ditelusuri ke bukti yang benar-benar diperiksa.
Skill pengatur: `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md`.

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
Skill pengatur: `.agents/skills/khusus-repo/naskah/SKILL.md`.

Audit seluruh `naskah.md`, bukan hanya pembukaan atau bagian yang tampak bermasalah. Gunakan skill `naskah` sebagai standar pemeriksaan wajib dan matriks bukti Tahap 1 untuk bagian faktual.

**Pemisahan pemeriksaan ketika T02 tidak LULUS:** jangan menghentikan T04 secara keseluruhan. Pemeriksaan format, struktur, hook, alur, retensi, bahasa, ejaan, tanda baca, dan kelayakan suara berdasarkan teks tetap wajib diselesaikan. Pada bagian akurasi, tandai klaim yang tidak didukung sebagai `TIDAK DIDUKUNG` atau `BELUM TERVERIFIKASI`; jangan mengarang verifikasi atau menyatakan klaim benar. T04 boleh berstatus `GAGAL` karena temuan format/narasi yang terbukti, sementara subpemeriksaan faktual diberi keterangan tertunda/tidak didukung. Jika bagian independen sudah diperiksa penuh, laporkan hasilnya secara terpisah meskipun T02 masih GAGAL.

**A0. Format file dan kepatuhan terhadap skill naskah — wajib dilakukan sebelum menilai kualitas**

1. Tentukan jenis konten dari path dan brief, bukan dari format yang kebetulan dipakai file: `video_short/` adalah Shorts mandiri; `video_panjang/` adalah video panjang legacy.
2. Untuk `video_short/`, pastikan `naskah.md` memakai satu bagian utama `## Naskah Berstruktur`. Setiap segmen narasi harus diawali label fungsi dalam tanda kurung siku pada baris tersendiri, misalnya `[HOOK]`, `[KONTEKS]`, `[RE-HOOK]`, `[REVEAL]`, `[MINI PAYOFF]`, `[ESKALASI]`, `[BUKTI]`, `[BATAS KEPASTIAN]`, `[PAYOFF UTAMA]`, atau `[PENUTUP]` hanya bila fungsinya memang dipakai. Daftar label bukan checklist; jumlah, pilihan, dan urutannya harus mengikuti kebutuhan cerita.
3. Format `## Peta Struktur Cerita` + `## Naskah TTS` adalah format video panjang legacy, bukan format Shorts aktif. Jika ditemukan pada `video_short/`, catat sebagai temuan format `GAGAL` meskipun isi narasinya menarik atau faktanya benar.
4. Untuk `video_panjang/`, gunakan `## Peta Struktur Cerita` dan `## Naskah TTS` sesuai skill; jangan memaksakan label `Naskah Berstruktur` Shorts.
5. Periksa bahwa label fungsi adalah metadata non-ucapan, ditempatkan sebelum segmen yang ditandai, dan tidak tercampur dalam teks narasi yang akan diturunkan ke provider TTS. Jangan membuat peta terpisah yang menduplikasi narasi Shorts.
6. Baca dan terapkan keseluruhan kriteria pada `.agents/skills/khusus-repo/naskah/SKILL.md`, bukan sekadar mencantumkan bahwa skill telah dimuat. Catat setiap pelanggaran dengan path, heading/paragraf/kalimat, aturan skill yang dilanggar, dampak, dan usulan koreksi.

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

**Pelaporan temuan naskah:** untuk setiap masalah, cantumkan lokasi, kutipan asli, kategori, tingkat keparahan, alasan, dampak, usulan perbaikan, dan status `WAJIB` atau `OPSIONAL`.

**Kriteria `LULUS`:** format file sesuai jenis konten; seluruh ketentuan skill `naskah` yang relevan terpenuhi; semua klaim inti didukung; narasi mengalir dan menarik saat didengar; tidak ada typo/ejaan yang masih dapat diperbaiki; tanda baca dan struktur suara tidak menimbulkan salah makna. Catat hasil subpemeriksaan format, faktual, narasi, bahasa, dan suara secara terpisah. Bila T02 GAGAL, T04 tidak boleh LULUS pada bagian faktual, tetapi bagian independen tetap harus diaudit. Jika masalah mendasar ditemukan, beri `GAGAL`, tampilkan temuan, dan hentikan hanya tahap berikutnya yang bergantung pada hasil tersebut. Jangan mengedit naskah secara diam-diam.

### Tahap 3 — Kerangka: `kerangka.md`

Skill pengatur: `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`.

1. Baca seluruh kerangka.
2. Cocokkan tujuan, hook, urutan pembahasan, poin utama, transisi, bagian pendalaman/klimaks, dan penutup dengan `naskah.md` terbaru.
3. Pastikan tidak ada bagian kerangka yang sudah dihapus dari naskah dan tidak ada bagian penting naskah yang terlewat.
4. Pastikan perubahan struktur atau alur naskah tercermin pada kerangka. Perubahan ejaan atau tanda baca tanpa perubahan struktur tidak mewajibkan pembaruan kerangka.
5. Jika kerangka diwajibkan tetapi hilang atau tidak mewakili naskah, beri `GAGAL` dan tunjukkan bagian yang tidak sesuai.

**Kriteria `LULUS`:** kerangka mewakili struktur dan urutan naskah terbaru secara akurat.

### Gerbang T05 — Konsep audio dan keputusan voice (sebelum Tahap 4)

Skill pengatur: `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`.

Selesaikan keputusan voice setelah audit naskah/kerangka dan sebelum audit teks TTS:
1. Baca konsep-audio.md pada folder topik. Gunakan referensi-voice.md di root repository sebelum menyebut atau merekomendasikan kandidat dari katalog.
2. Periksa provider/model, identitas voice, bahasa/aksen, status persetujuan, dan kesesuaiannya dengan kebutuhan cerita. Jangan mengarang atribut voice atau menganggap rekomendasi lama sudah disetujui.
3. Jika voice belum diputuskan, gunakan skill audio untuk menyusun shortlist 3–5 kandidat yang benar-benar didukung data katalog dan relevan dengan narasi. Tampilkan dasar pemilihan dan minta keputusan pengguna.
4. Rekomendasikan delivery berdasarkan perkembangan cerita dan tujuan narasi; jangan memaksakan daftar segmen atau arahan per kalimat.
5. Untuk Google AI Studio, pisahkan arahan Style instructions dari teks Text. Untuk provider lain, gunakan kontrol dan tag resmi yang benar-benar tersedia.
6. Jangan mulai atau menyatakan T06 LULUS sebelum voice disetujui. Jika keputusan belum ada, catat T05 dan T06 sebagai TERTUNDA.
7. Jangan mengubah konsep-audio.md, menetapkan voice sebagai final, atau menyatakan arahan audio disetujui tanpa keputusan pengguna.

### Tahap 4 — Teks dan arahan TTS: `naskah-generate-audio/`

Tujuan: memeriksa hubungan antara naskah master, adaptasi lisan, arahan delivery, dan input setiap provider.
Skill pengatur: `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`.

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

Skill pengatur: `.agents/skills/khusus-repo/arahan-video/SKILL.md`.

1. Baca seluruh dokumen arahan video dan sumber narasi yang menjadi acuan. Pemeriksaan hanya mencakup isi tertulis storyboard/prompt, bukan gambar, video, atau hasil render.
2. Cocokkan setiap kutipan voice secara persis dengan sumber ucapan yang ditetapkan dalam skill arahan video. Jika adaptasi lisan `generate-aistudio.md` berbeda dari `naskah.md`, periksa juga apakah kutipan dan timing visual masih cocok dengan teks yang benar-benar akan diucapkan. Catat setiap perbedaan yang berpotensi menyebabkan ketidaksinkronan; jangan memilih sumber atau mengubah kutipan secara diam-diam.
3. Pastikan seluruh bagian narasi terwakili; tidak ada narasi yang terlewat atau tambahan narasi/dialog yang hanya muncul dalam arahan.
4. Periksa fungsi adegan, makna, konteks, urutan, timing, durasi perkiraan, transisi, kontinuitas karakter/lokasi/properti, gaya, palet, pencahayaan, komposisi, kamera, serta kelayakan prompt.
5. Cocokkan detail faktual dengan riset. Bedakan rekonstruksi, ilustrasi, simbol, mitos, dan kejadian terdokumentasi. Jangan menampilkan detail yang tidak diketahui sebagai fakta.
6. Periksa apakah setiap adegan memiliki fungsi dan hubungan yang jelas dengan adegan sebelum/sesudahnya. Pastikan prompt tidak menambahkan tokoh, tempat, angka, aksi, atau fakta tanpa dukungan.
7. Untuk SFX yang harus muncul tepat pada ucapan tertentu, pastikan kata/frasa pemicu, posisi, dan hubungannya dengan aksi tercatat eksplisit di `arahan-video.md`.

**Kriteria `LULUS`:** seluruh narasi tercakup dalam storyboard tertulis, kutipan dan estimasi timing konsisten dengan teks sumber, serta urutan, fakta, dan batasan visual terdokumentasi. Ini bukan verifikasi sinkronisasi media hasil render.

### Tahap 6 — Dokumen arahan animasi dan audio adegan: `generate-video/arahan-animasi.md`

Skill pengatur: `.agents/skills/khusus-repo/arahan-animasi/SKILL.md`.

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

Skill pengatur: `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`.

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


## 8. Batas perubahan dan tindakan

- Perubahan file yang diizinkan: membuat lima artefak awal yang belum tersedia sesuai Bagian 4; memperbarui status, bukti, dan catatan task terkait pada `task.md`; serta memperbaiki langsung temuan yang dapat diperbaiki secara aman dan deterministik tanpa mengubah fakta/makna atau membutuhkan keputusan pengguna.
- Dilarang menimpa, mengosongkan, menggabungkan, memindahkan, mengganti nama, atau menghapus file/folder yang sudah ada, kecuali perbaikan langsung yang jelas dan dapat ditelusuri.
- Dilarang memperbaiki atau menulis ulang riset, naskah, kerangka, TTS, metadata, prompt, storyboard, arahan video, arahan animasi, atau konsep audio ketika perbaikan memerlukan keputusan pengguna, sumber baru, atau perubahan makna.
- Sajikan bukti, temuan, dampak, usulan koreksi, serta daftar perbaikan yang langsung diterapkan. Temuan yang tidak diperbaiki otomatis harus menunggu instruksi pengguna.
- Dilarang men-generate audio, gambar, animasi, atau video.
- Diperbolehkan memperbarui status, bukti, catatan task terkait, dan ringkasan operasional (`Status keseluruhan`, `Task berikutnya`, `Task terhambat`, `Terakhir diperbarui`) di `task.md`. Jangan mengubah brief, keputusan editorial, atau bagian lain yang tidak terkait.
- Dilarang commit, push, merge, membuat release, atau memicu workflow GitHub Actions.
- Jika file, sumber, skill, atau alat tidak dapat diakses, laporkan keterbatasan dan jangan mengarang hasil.

## 9. Format laporan audit

Mulai laporan dengan identitas target: path folder, jenis konten, jalur produksi (master panjang, clipping, atau Shorts mandiri), tanggal audit, dan cakupan file yang diperiksa.

### 10.1 Ringkasan status

| Tahap audit  | ID task | Artefak/area                     | Skill pengatur                                                                                            | Status | Temuan utama                                                                 |
| ------------ | ------- | -------------------------------- | --------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------- |
| Persiapan    | T00     | Struktur lima file awal          | `.agents/skills/video-production/manajemen-task-konten/SKILL.md`                                          | ...    | File baru, file lama, dan hasil verifikasi                                   |
| Brief        | T01     | Brief dan sudut cerita           | `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` (Shorts) / `video-panjang-produksi/SKILL.md` | ...    | ...                                                                          |
| Sinkronisasi | task yang berlaku (T00–T09 dan T16) | task.md                          | `.agents/skills/video-production/manajemen-task-konten/SKILL.md`                                          | ...    | Status, bukti, hambatan, task berikutnya, dan tanggal pembaruan disinkronkan |
| Persiapan    | T00     | Struktur lima file awal          | `.agents/skills/video-production/manajemen-task-konten/SKILL.md`                                          | ...    | File baru, file lama, dan hasil verifikasi                                   |
| Brief        | T01     | Brief dan sudut cerita           | `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` (Shorts) / `video-panjang-produksi/SKILL.md` | ...    | ...                                                                          |
| Sinkronisasi | task yang berlaku (T00–T09 dan T16) | task.md                          | `.agents/skills/video-production/manajemen-task-konten/SKILL.md`                                          | ...    | Status, bukti, hambatan, task berikutnya, dan tanggal pembaruan disinkronkan |
| 1            | T02     | Riset dan sumber                 | `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md`                                         | ...    | ...                                                                          |
| 2            | T04     | Naskah master                    | `.agents/skills/khusus-repo/naskah/SKILL.md`                                                              | ...    | ...                                                                          |
| 3            | T03     | Kerangka                         | `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`                                            | ...    | ...                                                                          |
| 4            | T06     | TTS dan delivery provider        | `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`                                                    | ...    | ...                                                                          |
| 5            | T07     | Arahan video                     | `.agents/skills/khusus-repo/arahan-video/SKILL.md`                                                        | ...    | ...                                                                          |
| 6            | T08     | Arahan animasi/audio adegan      | `.agents/skills/khusus-repo/arahan-animasi/SKILL.md`                                                      | ...    | ...                                                                          |
| 7            | T16     | Metadata publikasi               | `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`                                            | ...    | ...                                                                          |
| Pra-4        | T05     | Konsep audio dan keputusan voice | `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`                                                    | ...    | Voice harus disetujui sebelum teks TTS diaudit sebagai siap-generate          |
| Keseluruhan  | T09     | Audit kesiapan pra-generate      | `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`                                            | ...    | ...                                                                          |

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

## 10. Rekomendasi satu pekerjaan berikutnya

Berikan tepat satu rekomendasi pekerjaan konkret yang harus dikerjakan pengguna setelah audit, disesuaikan dengan kesimpulan akhir pada Bagian 10.3:

- **Siap masuk tahap generate:** rekomendasikan melanjutkan ke tahap generate audio dan/atau video sesuai instruksi terpisah dari pengguna.
- **Dokumen sinkron; konsep audio menunggu keputusan:** rekomendasikan memilih dan menyetujui voice serta arahan audio melalui `konsep-audio.md` dan `referensi-voice.md` sebelum generate.
- **Belum siap generate:** rekomendasikan melengkapi file, provider, bukti, atau persetujuan yang masih belum tersedia sesuai yang disebutkan kesimpulan.
- **Audit terhenti:** rekomendasikan menyelesaikan tahap pertama yang berstatus `GAGAL` atau `PERLU KEPUTUSAN` beserta gerbang yang menghalangi kelanjutan terlebih dahulu.
- **Audit belum lengkap:** rekomendasikan melengkapi artefak yang berstatus `BELUM DIISI` atau `BELUM TERSEDIA` yang masih diperlukan.

Pilih hanya satu rekomendasi yang paling cocok dengan kesimpulan akhir audit, sebutkan tugas secara spesifik, dan jangan menambahkan pekerjaan lain di luar rekomendasi yang dipilih.
