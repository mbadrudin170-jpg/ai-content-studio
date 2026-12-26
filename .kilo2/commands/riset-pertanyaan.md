---
description: Simpan pertanyaan konten dan lakukan riset faktual yang dapat ditelusuri, termasuk temuan tambahan yang berpotensi menjadi konten.
agent: code
---

# Riset Pertanyaan Konten

Tentukan format video dan folder proyek konten terlebih dahulu, simpan pertanyaan pengguna secara utuh, lalu teliti pertanyaan tersebut beserta temuan lain yang berpotensi menjadi bahan konten. Repository mengikuti workspace aktif dan tidak perlu ditanyakan. Catat semuanya pada file hasil riset yang sama.

## Alur klarifikasi wajib

Periksa argumen command dan konteks percakapan sebelum bertanya. Jangan meminta informasi yang sudah jelas diberikan. Gunakan repository/workspace aktif; jangan pernah menanyakan repository kepada pengguna. Jika command dipanggil tanpa informasi konten yang cukup, gunakan tool `question` dan ajukan pertanyaan secara berurutan, satu per satu:

1. **Format video:** jika belum dapat diketahui dari argumen, path folder, atau konteks, tanyakan apakah riset ditujukan untuk video pendek (YouTube Shorts) atau video panjang.
2. **Folder proyek konten:** tanyakan konten/proyek mana yang akan diteliti. Sebelum bertanya, periksa folder proyek yang benar-benar tersedia di workspace aktif pada root yang sesuai format, yaitu `video_short/` atau `video_panjang/`. Tampilkan nama dan path folder proyek sebagai pilihan, bukan nama repository. Gunakan path lengkap workspace bila tersedia, misalnya `/home/mbadrudin170/ai-content-studio/video_short/kapal-kuno-vietnam`. Jika daftar folder tidak dapat diperiksa atau tidak ada kandidat yang sesuai, minta pengguna menyebutkan path folder kontennya. Jangan mengarang pilihan dan jangan membuat folder baru.
3. **Topik/pertanyaan riset:** setelah folder konten dipilih, tanyakan topik atau pertanyaan yang ingin diteliti hanya jika belum tersedia secara jelas dalam argumen atau konteks percakapan.

Jangan menggabungkan pertanyaan yang belum terjawab dalam satu prompt. Jangan melanjutkan ke pertanyaan berikutnya sebelum jawaban sebelumnya diterima. Jika path folder sudah disebutkan secara jelas, validasi folder tersebut dan lewati pertanyaan format atau folder yang jawabannya sudah dapat diketahui. Pertahankan urutan format video, folder konten, lalu topik.

## Memilih skill sesuai format

Tentukan format berdasarkan pilihan pengguna atau root folder proyek yang telah dipastikan, lalu baca skill yang relevan sebelum melakukan riset:

- Folder di bawah `video_short/`: gunakan skill produksi video pendek.
- Folder di bawah `video_panjang/`: gunakan skill produksi video panjang.
- Keduanya: gunakan skill pertanyaan, riset, dan verifikasi fakta serta sumber.

Jangan menganggap video panjang sebagai format default. Jika pengguna memilih video panjang, ikuti pilihan itu. Jangan menjalankan produksi video; command ini hanya menyimpan pertanyaan dan hasil riset.

## Lokasi dan konteks proyek

1. Gunakan repository/workspace aktif tempat command dijalankan. Jangan meminta pengguna memilih repository.
2. Tentukan folder proyek konten dari path yang diberikan pengguna atau dari folder proyek yang tersedia di workspace. Contoh: `/home/mbadrudin170/ai-content-studio/video_short/kapal-kuno-vietnam/`.
3. Jika format video belum diketahui tetapi path folder sudah berada di bawah `video_short/` atau `video_panjang/`, tentukan format dari root folder tersebut.
4. Pastikan folder tersebut benar-benar satu folder proyek konten, bukan root `video_short/`, `video_panjang/`, atau folder kategori umum.
5. Jika ada beberapa kandidat, tampilkan path folder-folder tersebut dan minta pengguna memilih folder konten yang dimaksud. Jangan menanyakan repository. Jangan membuat folder baru atau memilih berdasarkan tebakan.
6. Gunakan dua file langsung di dalam folder proyek:
   - `gudang-pertanyaan.md`
   - `gudang-riset.md`
7. Buat file yang belum ada. Jika sudah ada, baca seluruh isinya dan pertahankan catatan lama. Jangan menimpa atau menghapus isi yang sudah tersimpan.

## Menentukan pertanyaan

1. Gunakan pertanyaan yang diberikan secara eksplisit. Jika tidak ada pada argumen atau konteks percakapan setelah alur klarifikasi di atas, tanyakan pertanyaan yang hendak diteliti.
2. Simpan teks pertanyaan asli tanpa mengubah kata, maksud, batasan, atau sudut pertanyaannya. Boleh menambahkan ID dan metadata di sekelilingnya, tetapi jangan mengganti teks aslinya.
3. Baca seluruh entri di `gudang-pertanyaan.md` dan bagian terkait di `gudang-riset.md`. Bandingkan maksud, objek, batas geografis, periode waktu, subjek, kondisi, dan jenis jawaban yang diminta; jangan hanya membandingkan kata-katanya.
4. Terapkan klasifikasi pada bagian **Memeriksa Duplikasi dan Perubahan Konteks** sebelum menentukan apakah akan melewati pertanyaan, memperluas riset yang sudah ada, atau membuat pasangan pertanyaan-riset baru.
5. Jangan membuat ID baru untuk pertanyaan yang benar-benar duplikat. Jika perlu perluasan konteks, pertahankan teks pertanyaan asli dan catat redaksi lanjutan secara terpisah.
6. Jika memang merupakan pertanyaan baru, buat ID unik berurutan, misalnya `Q-001`, beserta ID hasil riset `R-001`. Periksa ID terakhir sebelum menentukan nomor dan hubungkan dengan pertanyaan terkait bila ada.

## Memeriksa Duplikasi dan Perubahan Konteks

Jangan menentukan duplikasi hanya dari kemiripan kata atau topik. Baca pertanyaan lama beserta hasil risetnya, lalu nilai apakah pertanyaan baru meminta jawaban dengan maksud dan ruang lingkup yang sama.

Bandingkan setidaknya:

- Inti yang ditanyakan dan jenis jawaban yang diharapkan.
- Objek, tokoh, tempat, atau peristiwa yang dibahas.
- Batas geografis, periode waktu, kelompok/populasi, kondisi, dan pengecualian.
- Apakah konteks tambahan mengubah bukti yang harus dicari atau kesimpulan yang mungkin dihasilkan.
- Apakah pertanyaan baru masih mendukung tujuan cerita yang sama atau sudah menjadi bahasan mandiri.

Kelompokkan hasil pemeriksaan ke dalam tiga kondisi berikut.

### A. Duplikat — lewati

Anggap duplikat jika redaksi berbeda tetapi maksud, objek, konteks, dan ruang lingkup jawabannya sama. Contohnya, pertanyaan lama dan pertanyaan baru hanya berbeda susunan kata, tetapi keduanya meminta fakta yang sama untuk cakupan yang sama.

Tindakan:

1. Jangan membuat entri Q baru atau hasil R baru.
2. Jangan mengulang riset yang sudah memadai.
3. Beri tahu pengguna bahwa pertanyaan sudah tercatat, sebutkan ID Q dan R, serta tunjukkan bagian/file tempat hasilnya tersimpan.
4. Jika riset lama memiliki kekosongan bukti, sumber sudah tidak memadai, atau pengguna secara eksplisit meminta pendalaman/pembaruan, lanjutkan hanya bagian yang diperlukan pada ID R yang sama. Jangan membuat pertanyaan duplikat.

### B. Perluasan konteks — gabungkan ke pertanyaan dan riset yang sudah ada

Gunakan kondisi ini jika inti pertanyaannya tetap sama, tetapi pengguna menambahkan batasan atau sudut yang masih menjadi bagian wajar dari pertanyaan lama. Pertanyaan baru tidak memerlukan tujuan cerita dan kesimpulan mandiri; jawabannya dapat ditempatkan sebagai subbagian yang jelas di riset lama.

Contoh: pertanyaan lama meneliti keberadaan laut secara umum, lalu pengguna menambahkan wilayah Sulawesi sebagai contoh wilayah yang perlu diperiksa. Ini **bukan duplikat** karena cakupan geografisnya bertambah dan bukti khusus Sulawesi tetap harus dicari.

Tindakan:

1. Jangan mengganti atau menghapus teks pertanyaan asli.
2. Catat redaksi pertanyaan lanjutan persis seperti yang disampaikan pengguna pada entri Q lama, di bagian `Variasi/Pertanyaan Lanjutan`, disertai tanggal dan konteks tambahan.
3. Tambahkan bagian `Riset Tambahan — [konteks baru]` pada entri R yang sama. Lakukan pencarian dan verifikasi khusus untuk konteks baru; jangan sekadar menambahkan kata atau klaim tanpa bukti.
4. Perbarui jawaban/kesimpulan hanya sejauh diperlukan. Pertahankan bukti dan kesimpulan lama, dan bedakan hasil awal dari hasil perluasan konteks.
5. Beri tahu pengguna bahwa pertanyaan digabung ke Q/R yang sudah ada, jelaskan alasan penggabungan, dan sebutkan konteks tambahan yang diteliti.

### C. Pertanyaan baru yang berkaitan — buat Q dan R baru

Gunakan kondisi ini jika tambahan konteks mengubah cakupan secara material sehingga membutuhkan jawaban, bukti, atau kesimpulan tersendiri. Termasuk ketika tempat, periode, tokoh, kelompok, kondisi, atau sudut yang ditambahkan dapat menjadi bahasan mandiri dan menggabungkannya akan membuat pertanyaan lama terlalu luas atau membingungkan.

Contoh: pertanyaan lama meneliti keberadaan laut secara umum, sedangkan pertanyaan baru secara khusus meneliti kondisi geografis atau jenis laut di Sulawesi sebagai bahasan tersendiri. Jangan melewatinya hanya karena kalimatnya mirip dengan pertanyaan lama.

Tindakan:

1. Buat Q baru di `gudang-pertanyaan.md` dan R baru yang berpasangan di `gudang-riset.md`.
2. Simpan redaksi pertanyaan baru secara utuh.
3. Cantumkan relasi ke Q/R lama sebagai `Pertanyaan terkait`, tetapi jangan menggabungkan jawaban atau mengubah pertanyaan lama.
4. Lakukan riset dengan bukti yang memang menjawab konteks baru. Sumber lama boleh digunakan kembali hanya setelah dibuka/diperiksa dan dipastikan relevan terhadap cakupan baru.
5. Beri tahu pengguna bahwa pertanyaan dibuat sebagai Q/R baru dan jelaskan mengapa cakupannya berbeda.

### Aturan keputusan jika masih meragukan

Jangan menebak dan jangan otomatis melewati pertanyaan. Jika belum jelas apakah konteks baru hanya perluasan dari riset lama atau sudah merupakan bahasan mandiri, ajukan satu pertanyaan klarifikasi dengan tool `question`. Tampilkan perbedaan cakupan dan tanyakan apakah pengguna ingin memperluas riset lama atau memisahkannya sebagai pertanyaan tersendiri.

Prinsip akhirnya: **pertanyaan dengan maksud dan cakupan sama dilewati; perubahan konteks wajib dievaluasi dan diteliti; pertanyaan mandiri mendapat Q/R baru.** Setiap keputusan harus dijelaskan kepada pengguna secara singkat.

## Menyimpan pertanyaan

Tambahkan entri ke `gudang-pertanyaan.md` dengan format:

```md
## Q-001 — [judul ringkas tanpa mengubah pertanyaan asli]

- Pertanyaan asli: "[salin persis pertanyaan pengguna]"
- Format video: Video pendek / Video panjang
- Folder konten: [path folder proyek]
- Tanggal dicatat: YYYY-MM-DD
- Status: Menunggu riset / Sudah diriset
- ID riset: R-001
- Pertanyaan terkait: [Q/R terkait jika ini pertanyaan baru; jika tidak, kosongkan]
- Variasi/Pertanyaan Lanjutan: [redaksi tambahan yang digabung ke Q ini, jika ada]
```

Judul hanya label pemindai; pertanyaan asli tetap menjadi acuan. Jangan mengubah pertanyaan asli menjadi judul atau ringkasan. Isian relasi dan pertanyaan lanjutan bersifat kondisional; jangan membuat relasi atau variasi jika tidak ada.

## Melakukan riset dan verifikasi

1. Pecah pertanyaan menjadi subpertanyaan faktual yang diperlukan untuk menjawabnya. Pertahankan ruang lingkup pertanyaan pengguna.
2. Periksa ketersediaan tool pencarian dan pembaca halaman web pada agent aktif. Gunakan pencarian web nyata dan baca halaman sumber, bukan hanya snippet hasil pencarian.
3. Utamakan sumber primer yang relevan: dokumen resmi, arsip, catatan asli, data, publikasi penelitian asli, artefak/katalog museum, atau pernyataan pihak terkait. Pilih sumber primer sesuai bidang dan konteks.
4. Silangkan temuan dengan sumber independen yang kredibel jika tersedia. Untuk berita/peristiwa terkini, utamakan sumber primer dan setidaknya tiga laporan media independen jika tersedia. Untuk topik sejarah/arkeologi, utamakan publikasi akademik, jurnal, lembaga penelitian, universitas, dan museum.
5. Jangan menganggap dua artikel yang menyalin siaran pers atau satu sumber yang sama sebagai dua konfirmasi independen.
6. Periksa tanggal publikasi/pembaruan sumber, tanggal peristiwa yang dibahas, penulis/penerbit, konteks, dan apakah sumber benar-benar mendukung klaim.
7. **Baca isi lengkap setiap artikel atau halaman sumber yang digunakan untuk menjawab pertanyaan.** Jangan berhenti setelah menemukan paragraf yang menjawab pertanyaan, dan jangan mengandalkan snippet hasil pencarian. Periksa seluruh isi substantif artikel, termasuk bagian lanjutan, rincian peristiwa, kutipan, data, latar belakang, dampak, dan penutup. Jika halaman tidak dapat dibaca seluruhnya, catat bagian yang tidak dapat diakses dan jangan mengklaim telah membaca keseluruhan sumber.
8. Saat membaca setiap sumber secara lengkap, jangan hanya mencari jawaban utama. Secara aktif tandai informasi lain yang mungkin menarik untuk konten, meskipun tidak berkaitan langsung dengan pertanyaan awal.
9. Cari kandidat temuan seperti fakta unik, kejadian tidak biasa, konflik, tokoh, keputusan penting, perubahan, kronologi, dampak, angka yang bermakna, kutipan penting, kejanggalan, atau sudut cerita lain yang didukung sumber. Jangan membuat kandidat hanya agar bagian ini terlihat terisi.
10. Catat setiap kandidat yang layak pada bagian `Temuan Potensial Konten` di file hasil riset yang sama. Sertakan inti temuan, alasan menarik untuk konten, sumber spesifik beserta bukti/lokasi informasinya, tanggal relevan jika ada, dan status verifikasinya.
11. Bedakan temuan yang baru ditemukan dalam satu sumber dari temuan yang telah dikonfirmasi sumber independen. Beri status seperti Terverifikasi, Perlu verifikasi silang, Diperdebatkan, atau Belum terverifikasi. Jangan menyajikan satu sumber sebagai konfirmasi independen.
12. Temuan potensial adalah bahan kandidat untuk dipilih kemudian, bukan instruksi untuk mengubah naskah. Jangan otomatis memasukkannya ke naskah, kerangka, subtitle, atau materi produksi.
13. Jika sumber primer tidak tersedia, nyatakan secara eksplisit. Jangan menggantinya dengan sumber sekunder seolah-olah primer.
14. Jika sumber saling bertentangan, catat masing-masing posisi dan bukti. Jangan memilih salah satu tanpa alasan yang dapat dipertanggungjawabkan.
15. Jangan mengisi celah informasi dengan dugaan, narasi dramatis, angka, kutipan, atau detail yang tidak didukung bukti.
16. Jika tool web tidak tersedia, ditolak, atau gagal, hentikan klaim bahwa riset telah diverifikasi. Simpan status keterbatasan dan laporkan kebutuhan riset lanjutan secara jelas.

## Menyimpan hasil riset

Tambahkan hasil pada `gudang-riset.md` dengan format yang konsisten:

```md
## R-001 — [topik riset]

- ID pertanyaan: Q-001
- Pertanyaan yang dijawab: [rujuk pertanyaan asli]
- Pertanyaan terkait: [Q/R terkait jika ini pertanyaan baru]
- Redaksi pertanyaan lanjutan: [redaksi dan konteks baru jika riset ini memperluas Q yang ada]
- Format video: Video pendek / Video panjang
- Folder konten: [path folder proyek]
- Tanggal riset: YYYY-MM-DD
- Status riset: Terverifikasi / Sebagian terverifikasi / Diperdebatkan / Belum terverifikasi

### Jawaban ringkas

[Jawaban langsung berdasarkan bukti, beserta batas kepastiannya.]

### Riwayat Pertanyaan Lanjutan dan Riset Tambahan

[Gunakan hanya jika ada perluasan konteks pada Q/R yang sama. Catat redaksi pertanyaan pengguna, tanggal, konteks tambahan, alasan digabung, dan ringkasan riset tambahan. Jangan menimpa jawaban atau bukti awal.]

### Temuan Potensial Konten

| ID    | Kandidat temuan | Informasi dan bukti dari sumber                                                | Potensi sudut konten                              | Status verifikasi                                                             |
| ----- | --------------- | ------------------------------------------------------------------------------ | ------------------------------------------------- | ----------------------------------------------------------------------------- |
| P-001 | ...             | [judul sumber, penerbit/penulis, tanggal, URL, bagian/paragraf yang mendukung] | [alasan temuan menarik atau berguna untuk konten] | Terverifikasi / Perlu verifikasi silang / Diperdebatkan / Belum terverifikasi |

[Catat setiap kandidat yang benar-benar layak. Jika setelah seluruh sumber diperiksa tidak ada temuan tambahan yang memadai, tulis: "Tidak ditemukan temuan potensial tambahan yang cukup didukung sumber."]

### Temuan dan bukti untuk pertanyaan utama

| ID    | Klaim/temuan | Status                                                         | Bukti dan batasan |
| ----- | ------------ | -------------------------------------------------------------- | ----------------- |
| F-001 | ...          | Terverifikasi / Sebagian / Diperdebatkan / Belum terverifikasi | ...               |

### Perbedaan atau kekosongan bukti

[Catat sumber yang bertentangan, hal yang belum diketahui, dan pertanyaan yang belum terjawab. Tulis "Tidak ditemukan" hanya setelah pemeriksaan yang memadai.]

### Sumber

1. [Judul] — [penerbit/penulis], [tanggal publikasi jika tersedia]. Jenis: [primer/sekunder]. Mendukung: [ID klaim atau kandidat]. URL: [tautan].
2. ...

### Batas penggunaan

[Hal yang aman dinyatakan, hal yang harus diberi konteks, dan klaim yang tidak boleh dinyatakan sebagai fakta.]
```

Jangan menulis status "Terverifikasi" jika sumber hanya berupa snippet, sumber tidak dapat dibaca, atau bukti tidak mendukung klaim. Bedakan fakta, interpretasi, estimasi, dan hipotesis. Temuan potensial yang hanya muncul di satu sumber harus tetap diberi status perlu verifikasi silang atau belum terverifikasi, kecuali jenis sumber dan sifat faktanya memang cukup untuk mendukung status lain.

## Batas tindakan

- Command ini boleh membuat atau memperbarui hanya `gudang-pertanyaan.md` dan `gudang-riset.md` pada folder proyek yang sudah dipastikan.
- Jangan membuat atau mengubah naskah, subtitle, audio, storyboard, prompt video, atau file produksi lain.
- Jangan memaksakan temuan agar sesuai dengan ide atau naskah yang sudah ada.
- Jangan menghapus hasil riset lama. Jika ada pembaruan, tambahkan catatan bertanggal dan jelaskan perubahan bukti.
- Jangan commit, push, atau memicu workflow dari command ini.

## Verifikasi dan laporan

Sebelum selesai, baca ulang kedua file dan pastikan:

- Format video dan folder konten sesuai pilihan atau konteks pengguna.
- Pertanyaan asli tersimpan persis dan tidak diubah oleh redaksi lanjutan.
- Pemeriksaan duplikasi membandingkan maksud serta cakupan, bukan kemiripan kata saja.
- Duplikat murni dilewati dan diberitahukan tanpa membuat Q/R baru.
- Perluasan konteks dicatat dan diteliti pada Q/R lama hanya jika memang satu tujuan riset.
- Pertanyaan dengan konteks mandiri mendapat pasangan Q/R baru dan relasi ke pertanyaan terkait.
- ID pertanyaan dan riset saling terhubung.
- Setiap klaim penting memiliki bukti dan sumber yang dapat ditelusuri.
- Artikel sumber yang digunakan telah dibaca sampai akhir konten substantifnya, atau keterbatasan aksesnya telah dicatat.
- Temuan potensial konten berasal dari sumber yang dibaca, memiliki bukti spesifik, dan status verifikasinya jelas.
- Tanggal publikasi dibedakan dari tanggal kejadian.
- Temuan yang belum pasti atau bertentangan diberi label.
- Tidak ada file produksi lain yang berubah.

Laporkan path folder konten dan kedua file riset, format video, ID yang dibuat atau digunakan ulang, ringkasan jawaban, temuan potensial yang ditemukan, status verifikasi, sumber utama, dan keterbatasan riset.
