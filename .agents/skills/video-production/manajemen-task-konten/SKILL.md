---
name: manajemen-task-konten
description: >-
  Gunakan saat menyiapkan, memperbarui, atau mengevaluasi `task.md` sebagai peta SOP setiap konten YouTube Shorts. Skill ini mendefinisikan task T00–T19, dependensi, bukti, status, dan kriteria selesai dari brief hingga evaluasi Analytics. Setiap pekerjaan pada konten wajib menyinkronkan `task.md` setelah perubahan dan sebelum pekerjaan diakhiri, termasuk status, bukti, ringkasan, satu task berikutnya, serta hambatan. Gunakan ketika pengguna memilih ide, meminta daftar tugas, menentukan pekerjaan berikutnya, mencatat progres, atau memeriksa hambatan produksi. Untuk alur Kilo Code, T10, T12, dan T14 hanya dilacak berdasarkan konfirmasi pengguna; T11 dan T15 ditandai `TIDAK BERLAKU`, sedangkan T13 hanya memeriksa teks subtitle/caption tanpa validasi sinkronisasi dengan audio atau video. Kilo tidak membuka, memutar, mendengarkan, atau menonton media hasil produksi. Skill ini mengatur dependensi dan pencatatan progres; pekerjaan teknis produksi tetap mengikuti skill spesifik tanpa menugaskan Kilo memeriksa media.
metadata:
  scope: video-production
  category: workflow
---

# Manajemen Task Konten Video

## Tujuan

Menjadikan setiap konten memiliki satu file `task.md` yang berfungsi sebagai peta jalan kerja dan daftar pemeriksaan SOP. File ini menunjukkan pekerjaan yang harus dilakukan, alasan pekerjaan diperlukan, urutan dan ketergantungannya, bukti penyelesaian, hambatan, serta langkah berikutnya. Skill ini mengatur progres; kualitas teknis setiap pekerjaan tetap mengikuti skill produksi yang menjadi pemilik tahap tersebut.

## Format dan status

Setiap folder topik memiliki satu `task.md` dengan identitas, brief, task T00–T19, status, bukti, dependensi, hambatan, dan catatan progres. Template Shorts ada di `template/video_short/<kategori>/<contoh-topik>/task.md`. Jangan memindahkan folder konten lama demi menyeragamkan path.

Gunakan status: `BELUM DIMULAI`, `SEDANG DIKERJAKAN`, `PERLU AUDIT`, `GAGAL`, `TERTUNDA`, `BELUM DIVERIFIKASI`, `SELESAI`, dan `TIDAK BERLAKU`. File yang ada bukan bukti selesai: jika dokumen teks belum diperiksa, gunakan PERLU AUDIT. Aset lokal yang belum diperiksa berstatus BELUM DIVERIFIKASI. Kilo Code tidak membuka, memutar, atau menilai media; status pemeriksaan media hanya boleh dicatat berdasarkan hasil atau konfirmasi pengguna/operator yang benar-benar memeriksanya.

## Sinkronisasi wajib setiap kali ada pekerjaan

`task.md` adalah peta progres aktif untuk satu konten, bukan checklist yang hanya diperbarui saat pengguna meminta. Setiap pekerjaan yang menyentuh folder konten wajib membaca dan menyinkronkan `task.md` terkait.

### Pemicu sinkronisasi

- Sebelum melanjutkan pekerjaan pada konten: baca `task.md` dan cocokkan statusnya dengan artefak serta bukti terbaru.
- Setelah membuat, mengubah, menghapus, atau memindahkan artefak produksi.
- Setelah audit, revisi, generate/editing yang dilaporkan pengguna, publikasi, evaluasi Analytics, atau perubahan keputusan/brief.
- Saat menemukan kegagalan, ketidaksesuaian, file hilang, konflik, dependensi, atau keputusan yang menghambat.
- Sebelum mengakhiri setiap pekerjaan pada konten: pastikan seluruh `task.md` yang terdampak sudah diperbarui, meskipun pengguna tidak meminta pembaruan task secara terpisah.

### Prosedur sinkronisasi

1. Baca `task.md` lengkap sebelum bekerja. Jangan mengandalkan ringkasan percakapan atau status lama.
2. Periksa hanya bukti yang memang dapat diakses. Jangan menganggap keberadaan file sebagai bukti lulus dan jangan mengklaim pemeriksaan media yang tidak dilakukan.
3. Perbarui baris setiap task yang terdampak: status, artefak/path bukti, hasil pemeriksaan, alasan gagal/tertunda, dan dependensi yang berubah. Pertahankan status task yang tidak terdampak.
4. Jika sumber berubah, buka kembali status task turunan yang benar-benar terdampak menjadi `PERLU AUDIT`; bila pekerjaan belum dapat dimulai karena dependensi gagal atau keputusan belum ada, gunakan `TERTUNDA` dan tulis penyebabnya. Jangan mengubah `GAGAL` menjadi selesai sebelum perbaikan dan pemeriksaan ulang.
5. Perbarui ringkasan operasional di bagian identitas: status keseluruhan, tepat satu task berikutnya dengan tindakan konkret dan artefak/path yang harus dikerjakan, task terhambat beserta alasannya, serta tanggal pembaruan dalam zona waktu Asia/Jakarta.
6. Pilih task berikutnya menurut dependensi dan urutan alur produksi kanonis pada bagian Urutan kerja, bukan semata-mata urutan nomor ID: lanjutkan task aktif yang masih dapat dikerjakan; jika tidak ada, pilih task belum selesai paling awal dalam alur yang semua prasyaratnya terpenuhi. Jika gerbang gagal menghalangi semua pekerjaan, tunjukkan satu tindakan pembuka hambatan sebagai task berikutnya. Jangan memilih task hilir yang prasyaratnya belum lulus.
7. Hitung status keseluruhan dari task aktual: `TERHAMBAT` bila gerbang/dependensi kritis gagal atau menunggu keputusan; `SIAP GENERATE` hanya bila T09 LULUS; `SELESAI` hanya bila seluruh task yang berlaku selesai; selain itu nyatakan `BERJALAN` atau `BELUM DIMULAI` sesuai kondisi.
8. Jika satu perubahan memengaruhi beberapa konten, perbarui setiap `task.md` dari konten yang benar-benar terdampak. Jangan memperbarui task konten lain yang tidak berkaitan.
9. Jika file `task.md` tidak dapat diubah karena akses atau konflik, laporkan path dan penyebabnya secara eksplisit; jangan menyatakan sinkronisasi selesai.

## Pembedaan nomor tahap audit dan ID task

- `T00–T19` adalah ID task kanonis dan hanya boleh ditentukan dari peta task dalam skill ini serta pemetaan eksplisit pada command terkait.
- Nomor `Tahap 1`, `Tahap 2`, dan seterusnya pada command audit hanya menunjukkan urutan pemeriksaan. Nomor itu bukan nomor task dan tidak boleh dikonversi secara aritmetis menjadi `T01`, `T02`, dan seterusnya; contohnya, Tahap 2 pada audit dapat dipetakan ke T04, sedangkan Tahap 3 dapat dipetakan ke T03.
- Saat mencatat atau melaporkan hasil audit, pisahkan kolom `Tahap audit` dan `ID task`. Jika hubungan tahap dengan task tidak ditetapkan oleh pemetaan kanonis, jangan menebak; tandai untuk diverifikasi.
- Task hanya boleh berstatus `SELESAI` setelah seluruh kriteria penyelesaian pada peta task terkait terpenuhi dan bukti diperiksa. Perubahan file saja tidak membuktikan task selesai; jika perubahan membatalkan hasil audit sebelumnya, buka kembali task terdampak menjadi `PERLU AUDIT` sampai audit ulang lulus.

## Urutan kerja produksi kanonis

Urutan ini adalah urutan pelaksanaan, bukan perubahan ID task. ID T00–T19 tetap stabil agar catatan lama dan referensi lintas dokumen tidak rusak.

1. **Pra-produksi — selesaikan seluruh dokumen terlebih dahulu:** T00 → T01 → T02 → T03 → T04 → T05 → T06 → T07 → T08 → T13 → T16 → T19. Pastikan naskah master, konsep/keputusan voice, seluruh naskah TTS per provider, arahan video per adegan, arahan animasi dan audio pendukung, teks subtitle/caption, metadata draft, serta strategi respons penonton sudah final dan saling konsisten.
2. **Gerbang akhir pra-produksi:** T09. Audit dilakukan satu kali setelah seluruh dokumen pra-produksi siap. T09 harus LULUS sebelum satu pun audio, visual, atau video digenerate.
3. **Produksi media:** T10 generate audio voice-over terlebih dahulu; setelah audio final, T12 generate visual/footage/animasi mengikuti arahan yang sudah dikunci. T11 dan T15 tetap TIDAK BERLAKU karena Kilo tidak memeriksa media.
4. **Penyelesaian dan distribusi:** T14 editing/perakitan → T17 publikasi → T18 evaluasi.

Tujuan urutan ini adalah menghindari perubahan dokumen saat proses generate berjalan. Jangan memulai generate untuk menguji draft yang belum final. Jika setelah T09 ada perubahan materi, buka ulang hanya task yang terdampak dan lakukan audit ulang sebelum generate ulang bagian terkait.

## Peta task dan fungsi setiap task

### T00 — Persiapan folder dan task

**Tujuan:** memastikan pekerjaan dimulai pada folder yang benar dan peta task tersedia.
**Fungsi:** tetapkan path, nama topik, kategori, format, baca catatan revisi yang relevan, muat pemeliharaan-template untuk memeriksa dan menyinkronkan template aktif sebelum disalin, buat `task.md` dari template, inventarisasi artefak, dan tentukan status awal secara konservatif.
**Selesai jika:** target jelas, `task.md` tersedia, identitas tidak mengarang, dan seluruh T01–T19 tercatat.

### T01 — Brief, audiens, dan sudut cerita

**Tujuan:** mengunci alasan konten dibuat dan hal yang akan dipahami penonton.
**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu. Pilih salah satu kategori yang tersedia bila relevan; jika tidak ada yang relevan, buat playlist baru dan tambahkan ke `daftar-playlist.md` sebelum menentukan kategori. Tetapkan tujuan, audiens, pesan utama, sudut cerita, alasan menonton, hook potensial, dan payoff. Setiap Shorts dari peristiwa yang sama harus memiliki sudut mandiri.
**Selesai jika:** brief jelas dan tercatat di `task.md` atau `kerangka.md`.

### T02 — Riset dan verifikasi fakta

**Tujuan:** memastikan klaim yang digunakan didukung bukti.
**Fungsi:** kumpulkan sumber primer/sekunder, buka sumber asli, hubungkan klaim dengan bukti, catat konteks/batasan. Untuk berita, bedakan tanggal kejadian, publikasi, pembaruan, dan independensi media.
**Selesai jika:** `riset-sumber.md` memuat klaim, status, bukti, sumber yang diperiksa, tanggal relevan, dan batasan. Konten tanpa klaim faktual boleh TIDAK BERLAKU dengan alasan.

### T03 — Kerangka cerita

**Tujuan:** merancang alur sebelum naskah.
**Fungsi:** susun hook, konteks, urutan informasi, perkembangan, transisi, klimaks, dan payoff.
**Selesai jika:** `kerangka.md` menunjukkan satu pesan utama serta alur logis yang sesuai riset.

### T04 — Naskah master

**Tujuan:** menghasilkan naskah yang akurat dan menarik saat didengar.
**Fungsi:** tulis `naskah.md` sebagai sumber kebenaran isi, fakta, konteks, dan sebab-akibat. Gunakan hook kuat 0–3 detik, hindari pengantar umum/pengulangan, dan tutup dengan payoff tanpa CTA yang tidak diperlukan.
**Selesai jika:** naskah final sesuai riset/kerangka, nyaman didengar, dan status final tercatat.

### T05 — Konsep audio dan keputusan voice

**Tujuan:** menentukan identitas suara serta gaya penyampaian.
**Fungsi:** tetapkan kebutuhan suara, provider, kandidat voice, delivery, tempo, intonasi, jeda, dan perubahan emosi. Gunakan kembali voice yang sudah disetujui.
**Selesai jika:** `konsep-audio.md` mencatat kebutuhan dan keputusan voice, atau penggunaan ulang voice yang telah disetujui.

### T06 — Naskah TTS per provider

**Tujuan:** menyiapkan teks yang dimasukkan ke layanan text-to-speech.
**Fungsi:** turunkan teks dari naskah master sesuai provider. Adaptasi lisan boleh selama fakta, makna, kronologi, dan sebab-akibat tetap setia. Pisahkan arahan delivery dari teks yang dibacakan.
**Selesai jika:** file provider lengkap, format benar, teks ucapan disetujui, dan perbedaan terhadap naskah master diperiksa.

### T07 — Arahan visual per adegan

**Tujuan:** menerjemahkan narasi final menjadi rencana visual.
**Fungsi:** buat `generate-video/arahan-video.md` dengan urutan adegan, fungsi, kutipan narasi persis, timing, subjek/aksi, lokasi/properti, kamera, transisi, dan batasan fakta.
**Selesai jika:** semua narasi tercakup, kutipan identik, visual mendukung cerita, dan kontinuitas jelas.

### T08 — Arahan animasi dan audio pendukung

**Tujuan:** merencanakan gerak dan suara tambahan tanpa menggandakan storyboard.
**Fungsi:** isi `generate-video/arahan-animasi.md` dengan gerak, musik, ambience, SFX, sinkronisasi, dan mixing. Pemicu SFX yang mengikuti ucapan tetap ditetapkan pada arahan video.
**Selesai jika:** arahan pelengkap selaras; yang tidak diperlukan diberi alasan.

### T13 — Penyiapan teks subtitle/caption

**Tujuan:** menyiapkan teks subtitle/caption yang konsisten dengan narasi tertulis.
**Fungsi:** selesaikan pada tahap pra-produksi setelah naskah master dan teks TTS final, tetapi sebelum T09 dan sebelum generate media. Kilo hanya boleh menyusun atau memeriksa teks subtitle/caption sebagai teks, dengan membandingkan kata dan ejaan terhadap `naskah.md` atau file TTS. Jangan membuka atau mendengar audio/video, jangan memeriksa berkas media, dan jangan menyatakan timestamp atau sinkronisasi aktual sudah benar.
**Selesai jika:** teks subtitle/caption tersedia dan kesesuaian kata/ejaannya dengan sumber teks dicatat; sinkronisasi media tidak termasuk kriteria Kilo.

### T16 — Metadata publikasi

**Tujuan:** menyiapkan metadata yang akurat dan menarik.
**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu untuk kategori/playlist. Pilih salah satu yang tersedia bila relevan; jika tidak ada yang relevan, buat kategori baru dan tambahkan ke `daftar-playlist.md`. Siapkan draft judul/deskripsi, hashtag/tag, kategori, playlist, dan caption dari naskah serta riset pada tahap pra-produksi, sebelum T09. Setelah publikasi, sesuaikan metadata dengan hasil akhir hanya berdasarkan perubahan atau konfirmasi yang diberikan pengguna; Kilo Code tidak menonton video final.
**Selesai jika:** metadata-publikasi.md siap diaudit dan dikonfirmasi berdasarkan informasi publikasi yang diberikan pengguna; Kilo tidak memeriksa video final.

### T19 — Strategi respons penonton (Like, Subscribe, Komentar)

**Tujuan:** merancang alasan yang wajar bagi penonton untuk mengapresiasi video, mengikuti channel, dan ikut berdiskusi tanpa membuat narasi terasa seperti iklan atau permintaan interaksi.

**Fungsi:** setelah naskah master T04 final, catat strategi untuk tiga respons:

- **Like:** tentukan nilai yang benar-benar diterima penonton, misalnya wawasan baru, penjelasan yang membantu, pengalaman yang terasa dekat, atau emosi yang layak diapresiasi. Like harus menjadi akibat dari kualitas/nilai konten, bukan diminta berulang kali.
- **Subscribe:** jelaskan alasan penonton layak mengikuti channel berdasarkan janji konten dan pola nilai yang memang dapat dijaga secara konsisten. Jangan menjanjikan jenis, jadwal, atau kelanjutan konten yang belum pasti.
- **Komentar:** susun pertanyaan diskusi yang tumbuh dari isi video dan mengundang pendapat/pengalaman bermakna. Bila pertanyaan akan mengganggu alur narasi, tempatkan sebagai komentar tersemat; bila tidak ada diskusi yang relevan, tulis alasan dan jangan memaksakan pertanyaan.

Secara default, jangan memasukkan CTA lisan seperti permintaan like/subscribe/komentar ke naskah. Biarkan cerita dan payoff menyampaikan nilainya. CTA hanya boleh dipakai bila benar-benar relevan, alami, dan tidak menggantikan isi. Hindari engagement bait, kontroversi palsu, pertanyaan generik, iming-iming hadiah untuk interaksi, atau instruksi komentar satu kata.

**Selesai jika:** alasan Like, alasan Subscribe, dan pemicu komentar atau alasan tidak menggunakannya dicatat pada bagian T19 di `task.md`; semuanya sesuai isi dan kemampuan channel, tanpa klaim performa yang dijamin.

### T09 — Audit kesiapan sebelum generate

**Tujuan:** mencegah produksi media dimulai dari materi yang belum siap.
**Fungsi:** jalankan `/audit-konten` sebagai gerbang terakhir pra-produksi setelah T05, T06, T07, T08, T13, T16, dan T19 selesai. Periksa riset, kerangka, naskah master, keputusan voice, seluruh naskah TTS per provider, arahan video/animasi/audio, teks subtitle/caption, metadata draft, dan strategi respons penonton. T09 wajib LULUS sebelum T10 atau T12 dimulai.
**Selesai jika:** semua pemeriksaan wajib LULUS, tidak ada konflik/keputusan tertunda, dan bukti audit tercatat.

### T10 — Generate audio voice-over

**Tujuan:** mencatat tahap pembuatan audio dari teks TTS dan voice yang disetujui.
**Fungsi:** lakukan setelah seluruh dokumen pra-produksi selesai dan T09 LULUS. Gunakan provider, voice, teks TTS, dan delivery yang sudah dikunci; simpan audio di luar repository. Kilo tidak membuka, memutar, atau memeriksa file audio. Status dan lokasi output hanya dicatat berdasarkan konfirmasi pengguna. Jangan generate dari draft atau mengubah teks/voice saat generate berlangsung.
**Selesai jika:** pengguna mengonfirmasi audio berhasil dibuat dan versi teks/voice ditetapkan; Kilo tidak memverifikasi isi file.

### T11 — Tidak digunakan: pemeriksaan audio

**Tujuan:** mempertahankan ID task T00–T19 tanpa menugaskan pemeriksaan media kepada Kilo.
**Fungsi:** tandai `TIDAK BERLAKU` dengan alasan Kilo Code tidak membuka atau memutar audio. Jangan meminta file, tautan, atau lokasi audio untuk diperiksa.
**Selesai jika:** task dicatat `TIDAK BERLAKU` dengan alasan tersebut.

### T12 — Generate visual dan animasi

**Tujuan:** mencatat tahap pembuatan aset visual dan animasi sesuai arahan tertulis.
**Fungsi:** lakukan setelah T09 LULUS dan audio T10 final, menggunakan `arahan-video.md` serta `arahan-animasi.md` yang sudah dikunci. Tahap generate dilakukan di luar audit dokumen Kilo. Kilo tidak membuka, melihat, memutar, atau menilai gambar, footage, keyframe, maupun animasi. Status dan lokasi output hanya dicatat berdasarkan konfirmasi pengguna. Jangan mengubah arahan saat generate berlangsung kecuali ada masalah yang terbukti.
**Selesai jika:** pengguna mengonfirmasi hasil generate selesai; Kilo tidak memverifikasi isi media.

### T15 — Tidak digunakan: pemeriksaan video

**Tujuan:** mempertahankan ID task T00–T19 tanpa menugaskan pemeriksaan media kepada Kilo.
**Fungsi:** tandai `TIDAK BERLAKU` dengan alasan Kilo Code tidak membuka atau menonton video final. Jangan meminta file, tautan, atau lokasi video untuk diperiksa.
**Selesai jika:** task dicatat `TIDAK BERLAKU` dengan alasan tersebut.

### T14 — Editing dan perakitan video

**Tujuan:** mencatat tahap perakitan hasil audio, visual, animasi, subtitle, musik, dan efek oleh proses editing di luar audit Kilo.
**Fungsi:** Kilo tidak membuka proyek editing, tidak memutar video hasil render, dan tidak memeriksa sinkronisasi media. Status penyelesaian hanya dicatat setelah pengguna mengonfirmasi tahap editing selesai.
**Selesai jika:** pengguna mengonfirmasi proses editing selesai; Kilo tidak memverifikasi video hasil render.

### T17 — Publikasi dan pencatatan

**Tujuan:** memastikan konten benar-benar dipublikasikan dan dapat dilacak.
**Fungsi:** unggah/jadwalkan hanya sesuai instruksi. Catat platform, URL, tanggal, judul final, dan lokasi aset.
**Selesai jika:** publikasi terlihat di platform dan URL/tanggal tercatat.

### T18 — Evaluasi performa dan pembelajaran

**Tujuan:** menggunakan hasil publikasi untuk memperbaiki konten berikutnya.
**Fungsi:** setelah data tersedia, baca `standar-konten-per-kategori.md` dan pilih benchmark sesuai kategori serta jenis video. Bandingkan video pada umur publikasi, jendela waktu, sumber traffic, dan skala penayangan yang sepadan. Untuk Shorts, periksa viewed-versus-swiped-away, engaged views, audience retention, titik penurunan/kenaikan, replay, average percentage viewed, likes, komentar, shares, dan subscriber; untuk video panjang, gunakan CTR, impressions, watch time, dan retensi video panjang secara terpisah. Jangan mencampur metrik atau benchmark Shorts dengan video panjang. Analisis isi hanya dari dokumen teks yang dapat dibaca, seperti naskah, kerangka, teks TTS, storyboard/arahan adegan tertulis, arahan animasi tertulis, dan metadata. Jangan membuka, mengunduh, memutar, atau memeriksa audio/gambar/animasi/subtitle hasil render/thumbnail/video final, termasuk melalui tautan eksternal. Jangan menyimpulkan kualitas suara, visual aktual, sinkronisasi render, atau penyebab spesifik timestamp dari media yang tidak diperiksa; petakan waktu retensi ke dokumen teks hanya bila bukti waktunya jelas, selain itu nyatakan sebagai hipotesis. Gunakan hanya demografi tingkat video untuk kesimpulan individual; data tingkat kanal harus diberi label dan tidak boleh dipakai sebagai pengganti. Catat data, tanggal pengambilan, jendela, perbandingan, dokumen teks yang dirujuk, temuan, hipotesis, dan batasan pada `catatan-revisi.md`. Jika standar kategori belum memuat kategori terkait, catat kekosongan dan jangan membuat benchmark dari asumsi.

Definisi views publik, engaged views, stayed to watch, dan cara membaca like rate mengikuti bagian **Metrik engagement, views publik, dan like rate** pada `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md`; jangan memakai views publik sebagai pengganti engaged views.

**Selesai jika:** data performa dan benchmark yang sebanding ditinjau, keterbatasan serta temuan/hipotesis dicatat, dan keputusan pembelajaran untuk konten berikutnya ditulis.


## Dependensi dan pembukaan ulang

- T01 mendahului T02–T04; T02 menjadi dasar T03 dan T04.
- T04 harus final sebelum T05–T08, T13, dan T19 difinalkan.
- T05 (konsep audio/voice), T06 (seluruh teks TTS per provider), T07 (arahan video), T08 (arahan animasi/audio), T13 (teks subtitle/caption), T16 (metadata draft), dan T19 (strategi respons) wajib selesai sebelum T09.
- T09 adalah gerbang akhir pra-produksi dan wajib LULUS sebelum T10 atau T12.
- T10 generate audio dilakukan setelah T09; T12 generate visual/video dilakukan setelah audio final agar arahan dan durasi media tidak perlu bolak-balik diubah.
- T11 dan T15 `TIDAK BERLAKU`; keduanya bukan pekerjaan aktif maupun gerbang produksi.
- T14 dilakukan setelah T10 dan T12; T14 mendahului T17 dan tidak memerlukan pemeriksaan video oleh Kilo.
- T18 dilakukan setelah publikasi dan data Analytics tersedia.
- Perubahan riset, naskah, TTS/audio, atau arahan visual membatalkan status task turunannya sesuai dampak. Tandai PERLU AUDIT dan tulis alasan.

## Langkah penggunaan

1. Identifikasi folder dan jenis konten; sebelum menyalin template atau membuat task.md baru, muat pemeliharaan-template dan pastikan template aktif sudah sesuai.
2. Baca `task.md`; bila belum ada, gunakan `/siapkan-task-konten`.
3. Periksa dokumen teks dan data yang tersedia; untuk pemeriksaan media aktual, jangan membuka atau memutarnya. Catat hanya hasil yang dilaporkan pengguna/operator.
4. Setelah T04 final, selesaikan T05–T08, T13, T16, dan T19. Jangan generate audio atau video selama dokumen pra-produksi masih disusun atau direvisi.
5. Jalankan T09 hanya setelah semua dokumen pra-produksi lengkap; T09 LULUS menjadi izin mulai generate.
6. Setelah T09 LULUS, lakukan T10 generate audio, lalu T12 generate visual/video setelah audio final; lanjutkan T14 editing.
7. Sebelum mengakhiri pekerjaan, jalankan prosedur **Sinkronisasi wajib**: perbarui seluruh baris task yang terdampak, ringkasan operasional, task berikutnya, hambatan, dan tanggal pembaruan.
8. Setelah audit, sinkronkan T09 serta task dokumen yang diperiksa; buka kembali task turunan yang terdampak perubahan.
9. Laporkan kesiapan hanya untuk tahap yang seluruh task wajibnya selesai.

## Pemicu penggunaan

- Sebelum memulai produksi konten baru atau menyiapkan folder topik.
- Saat pengguna meminta task, todo, roadmap, checklist, atau SOP per konten.
- Saat menentukan pekerjaan berikutnya, memperbarui progres, atau memeriksa hambatan.
- Saat revisi mengubah artefak yang menjadi dependensi task lain.

## Yang tidak dilakukan

- Tidak menggantikan skill riset, naskah, audio, visual, animasi, generate, audit, atau metadata.
- Tidak otomatis menulis naskah, generate, editing, upload, atau publikasi karena task dibuat.
- Tidak menyimpan media atau subtitle hasil produksi di repository.
- Tidak membuka, memutar, mendengarkan, atau menonton media hasil produksi.
- Tidak menjalankan pemeriksaan audio T11 atau video T15; keduanya `TIDAK BERLAKU` dalam alur Kilo.
- Tidak memverifikasi sinkronisasi subtitle terhadap audio/video pada T13; T13 hanya menangani teks.
- Tidak mengubah status SELESAI tanpa kriteria dan bukti.
- Tidak memindahkan atau mengganti nama folder topik lama hanya untuk mengikuti contoh.

## Aturan wajib

1. Setiap folder konten aktif memiliki satu `task.md`.
2. T00–T19 menggunakan ID stabil; task yang tidak berlaku diberi alasan, bukan dihapus.
3. Setiap pekerjaan pada konten wajib membaca dan menyinkronkan `task.md` sebelum pekerjaan dilanjutkan dan sebelum pekerjaan diakhiri; pembaruan tidak menunggu permintaan khusus pengguna.
4. Status, bukti, ringkasan operasional, satu task berikutnya, dan hambatan diperbarui setelah perubahan artefak, audit, revisi, keputusan, kegagalan, atau konfirmasi progres.
5. Keberadaan artefak tidak sama dengan kelulusan audit.
6. Semua dokumen pra-produksi (T05, T06, T07, T08, T13, T16, T19) wajib final sebelum T09. Audit pra-generate wajib LULUS sebelum generate audio/visual; jangan generate untuk menguji draft.
7. T13 hanya memeriksa atau menyiapkan teks subtitle/caption terhadap naskah/TTS tertulis. Kilo tidak memeriksa audio/video atau sinkronisasi aktual.
8. Semua media serta file editing disimpan di luar repository.
9. T15 `TIDAK BERLAKU` untuk Kilo dan bukan gerbang produksi/publikasi. Status T10, T12, dan T14 hanya diperbarui berdasarkan konfirmasi pengguna; publikasi selesai hanya setelah T17 memiliki bukti.
10. Strategi T19 harus berasal dari nilai cerita dan janji channel yang realistis; jangan memaksakan CTA atau mengakali interaksi.
