---
description: Membuat atau memperbarui task.md sebagai peta kerja sebelum produksi YouTube Shorts.
---

# Perintah: Siapkan Task Konten

## Tujuan dan batas tugas

Menyiapkan satu file `task.md` pada folder setiap konten sebagai peta jalan SOP produksi YouTube Shorts. Command mengidentifikasi target konten, membuat atau memperbarui task T00–T19, menginventarisasi artefak, menentukan status awal secara konservatif, dan menunjukkan pekerjaan berikutnya.

Command ini hanya menyiapkan dan mengelola task. Jangan menulis naskah, memperbaiki riset, membuat arahan visual, men-generate audio/video, mengedit, mengunggah, atau memublikasikan konten.

## Prasyarat dan skill wajib

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, seluruh aturan lokal, serta seluruh indeks skill yang berlaku.
2. Muat dan terapkan:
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

1. Gunakan `template/video_short/sejarah/prasasti-pucangan/task.md` sebagai pola struktur, bukan sumber fakta/topik.
2. Buat `task.md` pada folder target.
3. Isi identitas hanya dari informasi yang tersedia: topik, kategori, format, path, tanggal, dan status.
4. Isi brief hanya bila keputusan dapat ditelusuri. Jika belum, biarkan placeholder dan tandai T01 belum selesai.
5. Tambahkan task T00–T19 beserta status, artefak/bukti, dan dependensinya. Task yang tidak berlaku ditandai TIDAK BERLAKU dengan alasan.
6. Tandai T00 SELESAI hanya setelah target dan task.md berhasil disiapkan. Task lain tidak otomatis selesai.

### Jika sudah tersedia

1. Baca file secara lengkap.
2. Pertahankan status, brief, keputusan, bukti, dan catatan pengguna.
3. Jangan mengganti seluruh file dengan template. Tambahkan task yang benar-benar hilang tanpa menghapus catatan lama, termasuk baris T19 dan bagian Strategi Respons Penonton.
4. Jika struktur berbeda dari T00–T19, petakan informasi terlebih dahulu dan jelaskan perbedaannya.
5. Ubah status SELESAI hanya setelah pemeriksaan ulang dan bukti baru.

## Menetapkan status awal

- Artefak ada tetapi belum diperiksa: `PERLU AUDIT`.
- Artefak wajib belum tersedia: `BELUM DIMULAI`.
- Hasil di luar repository belum dapat diperiksa: `BELUM DIVERIFIKASI`.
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
- T10–T15: audio, visual, subtitle, proyek editing, video final di lokasi lokal yang dapat diakses.
- T16: `metadata-publikasi.md`.
- T17–T18: URL publikasi dan data evaluasi yang tersedia.

Jangan mengklaim telah memeriksa aset lokal yang tidak dapat diakses. Catat keterbatasannya pada task terkait.

## Urutan dan dependensi

1. T00 menyiapkan target dan task.
2. T01 menetapkan brief dan sudut.
3. T02 memverifikasi fakta; T03 menyusun kerangka; T04 memfinalkan naskah.
4. Setelah T04 final, selesaikan T19: rancang alasan Like, alasan Subscribe yang realistis, dan pemicu komentar yang relevan tanpa CTA paksa.
5. T05–T08 menyiapkan konsep/TTS dan arahan visual.
6. T16 menyiapkan draft metadata sebelum T09 karena audit memeriksa metadata; konfirmasi ulang setelah video final.
7. T09 menjalankan audit. T10 dan T12 tidak boleh dimulai sebelum audit wajib LULUS.
8. T10 menghasilkan audio; T11 memeriksa audio penuh.
9. T12 menghasilkan visual; T13 membuat subtitle dari audio final yang disetujui; T14 merakit video.
10. T15 memeriksa video; T17 publikasi; T18 evaluasi setelah data tersedia.

Subtitle tidak boleh disalin langsung dari naskah master atau teks TTS tanpa mendengarkan audio final. Detailnya diatur skill manajemen task.

## Format laporan

Tampilkan path task.md, topik/format, jumlah task per status, task berikutnya dan alasannya, artefak yang perlu diaudit atau belum ada, keterbatasan pemeriksaan aset lokal, serta tegaskan bahwa command tidak menjalankan produksi.

## Larangan

- Jangan mengarang topik, kategori, brief, fakta, status, bukti, atau lokasi aset.
- Jangan mengubah riset, naskah, TTS, arahan, metadata, atau catatan revisi.
- Jangan menandai task selesai hanya berdasarkan keberadaan file.
- Jangan men-generate, mengedit, mengunggah, atau memublikasikan media.
- Jangan menyimpan media hasil produksi ke repository.
- Jangan commit, push, merge, atau memicu workflow GitHub Actions.
- Jangan mengubah path folder lama tanpa instruksi eksplisit.
