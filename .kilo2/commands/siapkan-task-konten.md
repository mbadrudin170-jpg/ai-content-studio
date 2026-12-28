---
description: Membuat atau memperbarui task.md sebagai peta kerja sebelum produksi YouTube Shorts.
---

# Perintah: Siapkan Task Konten

## Tujuan dan batas tugas

Menyiapkan satu file `task.md` pada folder setiap konten sebagai peta jalan SOP produksi YouTube Shorts. Command mengidentifikasi target konten, membuat atau memperbarui task yang berlaku dari peta kanonis T00–T09 dan T11–T19, menginventarisasi artefak, menentukan status awal secara konservatif, dan menunjukkan pekerjaan berikutnya.

Command ini hanya menyiapkan dan mengelola task. Jangan menulis naskah, memperbaiki riset, membuat arahan visual, men-generate audio/video, mengedit, mengunggah, atau memublikasikan konten.

## Prasyarat dan skill wajib

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, seluruh aturan lokal, serta seluruh indeks skill yang berlaku.
2. Muat dan terapkan:
   - `.agents/skills/pemeliharaan-template/SKILL.md` — periksa paket template aktif dan sinkronkan ketidaksesuaian deterministik sebelum penyalinan.
   - `.agents/skills/video-production/manajemen-task-konten/SKILL.md`
   - `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`
   - `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md`
3. Jika topik memuat fakta/berita/sejarah/sains/angka/klaim, muat `verifikasi-fakta-dan-sumber`; command ini tidak melakukan riset penuh.
4. Periksa catatan revisi dan indeks pembelajaran lintas konten bila tersedia. Terapkan pelajaran yang relevan saja.

## Menentukan folder target

1. Gunakan path yang disebut pengguna atau dapat dipastikan dari konteks pemilihan topik terakhir.
2. Target aktif berada di `video_short/<kategori>/<slug-topik>/` atau folder topik Shorts lama yang valid. Pertahankan path lama; jangan memindahkan folder.
3. Pastikan target adalah satu folder topik, bukan kategori induk.
4. Jika topik baru sudah dipilih tetapi folder belum ada, tetapkan kategori dan slug dari informasi yang tersedia. Buat hanya folder topik dan `task.md`, bukan artefak produksi.
5. Jika identitas/kategori belum cukup jelas atau nama cocok dengan beberapa folder, ajukan satu pertanyaan paling penting dan berhenti.
6. Jangan membuat folder `shorts/`, memulai video panjang, atau menganggap clipping sebagai default. Video panjang hanya atas permintaan eksplisit.

## Membuat atau memperbarui task.md

### Jika belum tersedia

Sebelum menyalin file, pastikan skill pemeliharaan-template telah memeriksa seluruh paket template Shorts aktif pada sesi ini. Terapkan sinkronisasi yang sudah disetujui atau terverifikasi sebelum membuat folder produksi baru.

1. Gunakan `template/video_short/sejarah/prasasti-pucangan/task.md` sebagai pola struktur, bukan sumber fakta/topik.
2. Buat `task.md` pada folder target.
3. Isi identitas hanya dari informasi yang tersedia: topik, kategori, format, path, tanggal, dan status.
4. Isi brief hanya bila keputusan dapat ditelusuri. Jika belum, biarkan placeholder dan tandai T01 belum selesai.
5. Tambahkan task yang berlaku menurut peta kanonis (T00–T09 dan T11–T19) beserta status, artefak/bukti, dan dependensinya. Task yang tidak berlaku ditandai TIDAK BERLAKU dengan alasan.
6. Tandai T00 SELESAI hanya setelah target dan task.md berhasil disiapkan. Task lain tidak otomatis selesai.

### Jika sudah tersedia

1. Baca file secara lengkap.
2. Pertahankan status, brief, keputusan, bukti, dan catatan pengguna.
3. Jangan mengganti seluruh file dengan template. Tambahkan task yang benar-benar hilang tanpa menghapus catatan lama, termasuk baris T19 dan bagian Strategi Respons Penonton.
4. Jika struktur berbeda dari T00–T09 dan T11–T19, petakan informasi terlebih dahulu dan jelaskan perbedaannya.
5. Selalu ubah T11 dan T15 menjadi `TIDAK BERLAKU` dengan alasan Kilo tidak memeriksa audio/video. Ubah T13 menjadi penyiapan/pemeriksaan teks subtitle saja, tanpa sinkronisasi media. Pertahankan status dan catatan task lainnya.
6. Ubah status SELESAI hanya setelah konfirmasi pengguna atau bukti teks yang memang dapat diperiksa Kilo.

### Menyegarkan ringkasan operasional pada setiap pemanggilan

1. Sinkronkan ringkasan walaupun `task.md` sudah ada dan tidak perlu dibuat ulang.
2. Cocokkan status semua task dengan artefak dan bukti terkini; pertahankan hasil audit GAGAL sampai perbaikan benar-benar diperiksa ulang.
3. Jika brief atau artefak tersedia tetapi belum diperiksa, gunakan `PERLU AUDIT`; jika prasyarat gagal/keputusan belum ada, gunakan `TERTUNDA` untuk task yang belum dapat dimulai.
4. Isi `Task berikutnya` dengan tepat satu tindakan konkret pada task paling awal yang dapat dikerjakan sesuai dependensi, termasuk nama artefak/path. Jika ada task aktif yang masih dapat diteruskan, jangan menggantinya dengan task lain. Jangan memilih pekerjaan hilir yang masih terblokir.
5. Isi `Task terhambat` dengan ID dan alasan untuk semua hambatan aktif; tulis `Tidak ada` bila memang tidak ada.
6. Hitung ulang status keseluruhan dan perbarui tanggal `Terakhir diperbarui` menggunakan tanggal Asia/Jakarta hanya setelah sinkronisasi benar-benar dilakukan.
7. Jangan mengubah brief, keputusan editorial, atau catatan pengguna yang tidak terkait. Bila bukti tidak cukup, pertahankan ketidakpastian dan jelaskan di task.

## Menetapkan status awal

- Artefak ada tetapi belum diperiksa: `PERLU AUDIT`.
- Artefak wajib belum tersedia: `BELUM DIMULAI`.
- Status hasil media di luar repository belum dikonfirmasi pengguna: `BELUM DIVERIFIKASI`; jangan membuka atau memeriksa berkas media.
- Task tidak relevan: `TIDAK BERLAKU` dengan alasan.
- Jangan menandai SELESAI hanya karena file/folder ditemukan.

Periksa khusus:

- T01: brief, audiens, sudut, pesan utama.
- T02: `riset-sumber.md`; `gudang-riset.md` tidak otomatis menggantikannya.
- T03: `kerangka.md`.
- T04: `naskah.md`.
- T19: bagian `Strategi Respons Penonton` di `task.md` — alasan Like, alasan Subscribe berdasarkan janji channel, serta pertanyaan komentar yang relevan atau alasan tidak menggunakannya.
- T05: `konsep-audio.md` dan keputusan voice.
- T06: file provider di `naskah-generate-audio/`.
- T07–T08: `generate-video/arahan-video.md` dan `arahan-animasi.md`.
- T09: hasil audit `/audit-konten` terbaru.
- T12, T14: catat status hasil generate/edit hanya berdasarkan konfirmasi pengguna; jangan membuka, memutar, melihat, atau memeriksa berkas media. T11 dan T15: `TIDAK BERLAKU` untuk Kilo. T13: hanya teks subtitle/caption; periksa kata/ejaan terhadap naskah atau TTS, tanpa membuka audio/video atau memvalidasi sinkronisasi aktual.
- T16: `metadata-publikasi.md`.
- T17–T18: URL publikasi dan data evaluasi yang tersedia.

Jangan mengklaim telah memeriksa aset lokal yang tidak dapat diakses. Catat keterbatasannya pada task terkait.

## Urutan dan dependensi

1. T00 menyiapkan target dan task.
2. T01 menetapkan brief dan sudut.
3. T02 melakukan riset awal; T03 menyusun kerangka; T04 membuat draf naskah.
4. Setelah draf tersedia, T02 diulang untuk riset tambahan. Tambahkan bukti/temuan yang benar-benar diperiksa ke riset-sumber.md yang sama, cocokkan sumber pada kerangka, dan sampaikan rekomendasi apakah naskah perlu ditambah/diperjelas/dikoreksi. Jangan mengubah naskah sebelum pengguna menyetujui usulan.
5. Setelah keputusan rekomendasi selesai, T04 mengaudit dan memfinalkan naskah memakai skill naskah.
6. T05 menetapkan voice; T06 menyiapkan seluruh teks TTS dan mengauditnya dengan skill audio-voice-over.
7. Setelah T06 lulus, T07 menyusun/mengaudit arahan video; setelah T07 lulus, T08 menyusun/mengaudit arahan animasi/audio.
8. T13 menyiapkan teks subtitle/caption, T16 menyiapkan metadata draft, dan T19 mencatat strategi respons penonton. Selesaikan semuanya sebelum T09.
9. T09 menjalankan /audit-konten sebagai gerbang terakhir dan harus LULUS sebelum T12 dimulai.
10. T11 TIDAK BERLAKU. T12 mencatat generate visual setelah T09 LULUS; pembuatan audio voice-over, bila diperlukan, dikelola di luar peta task dan bukan prasyarat T12. T13 tetap hanya mencakup teks; T14 mencatat editing/perakitan berdasarkan konfirmasi pengguna.
11. T15 TIDAK BERLAKU; T17 publikasi berdasarkan instruksi pengguna; T18 evaluasi setelah data Analytics tersedia.

Subtitle tidak boleh disalin langsung dari naskah master atau teks TTS tanpa mendengarkan audio final. Detail pemeriksaan media aktual dilakukan pengguna/operator; Kilo hanya memeriksa kata/ejaan sebagai teks.

## Format laporan

Tampilkan path task.md, topik/format, jumlah task per status, satu tindakan pada task berikutnya beserta path artefak, task terhambat dan alasannya, tanggal pembaruan, artefak yang perlu diaudit atau belum ada, keterbatasan pemeriksaan aset lokal, serta tegaskan bahwa command tidak menjalankan produksi dan tidak memeriksa media.

## Larangan

- Jangan mengarang topik, kategori, brief, fakta, status, bukti, atau lokasi aset.
- Jangan mengubah riset, naskah, TTS, arahan, metadata, atau catatan revisi.
- Jangan menandai task selesai hanya berdasarkan keberadaan file.
- Jangan men-generate, mengedit, mengunggah, atau memublikasikan media.
- Jangan membuka, memutar, mendengarkan, menonton, atau memeriksa file audio, gambar, animasi, subtitle hasil render, proyek editing, maupun video final.
- Jangan menyimpan media hasil produksi ke repository.
- Jangan commit, push, merge, atau memicu workflow GitHub Actions.
- Jangan mengubah path folder lama tanpa instruksi eksplisit.
