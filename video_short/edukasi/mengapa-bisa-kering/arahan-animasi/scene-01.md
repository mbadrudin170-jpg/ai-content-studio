# Scene 01 — HOOK: Hujan Deras, Sumur Tetap Kering

Ketentuan umum: `templates/00-umum.md`. Angka: `templates/parameter.md`.

## Tujuan Scene

Membangun kontras yang langsung terbaca: hujan deras sedang membasahi lingkungan, tetapi dasar sumur tetap tidak memiliki air yang dapat dijangkau. Penonton harus memahami keanehan tersebut sebelum mendapatkan penjelasan ilmiahnya.

## Kutipan narasi

> Hujan deras, tapi sumur masih kering. Kok bisa?

## Lingkungan dan aset

- Lingkungan: Area halaman rumah, tanah atau halaman basah, satu sumur berdinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh, langit mendung dengan ruang luar yang terbuka, hujan deras, air limpasan tipis di permukaan tanah, geometri tanah dangkal yang dapat diperlihatkan melalui cutaway.
- Objek utama: Satu model sumur dengan dinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh, tanah dan halaman dengan kemiringan untuk mendukung limpasan menggunakan mesh bersubdivisi tinggi (Subdivision Surface level 5–6 atau Adaptive Subdivision), displace modifier fisik ringan pada permukaan tanah (tekstur Noise skala besar–sedang, kekuatan 0.02–0.05 m), pertemuan dinding luar sumur dan permukaan tanah menyatu secara organik mengikuti kontur tanah yang tidak rata, bibir sumur berbentuk bulat sempurna, geometri dasar sumur, geometri cutaway tanah dangkal, tetesan hujan, percikan dan aliran air permukaan.
- Koleksi Blender: WELL, GROUND_ENVIRONMENT, SURFACE_WATER, RAIN, CUTAWAY_SOIL, CAMERA, LIGHTING, HELPERS

## Kontinuitas

- Tidak boleh berubah: Bentuk mulut sumur tidak berubah, diameter dan ketinggian bibir sumur tetap, dinding sumur tetap menggunakan material beton, posisi dan orientasi sumur tidak berubah, dasar sumur tetap menyatu dengan dinding, geometri cutaway merupakan bagian dari lingkungan yang sama, tidak boleh muncul sumur kedua atau model sumur berbeda.
- Terbawa dari Scene sebelumnya: (tidak ada, scene pertama)

## Informasi

- Boleh diperlihatkan: Hujan deras yang tampak jelas, permukaan tanah basah, tetesan, percikan, dan limpasan permukaan, sumur berdinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh, bagian dalam sumur yang basah oleh air hujan, dasar sumur yang telah tersiram air hujan, sebagian dinding sumur dan lapisan tanah dangkal melalui cutaway.
- Ditahan: Posisi muka air tanah, zona penyimpan air tanah atau akuifer secara lengkap, jalur infiltrasi dan pergerakan air melalui pori atau rekahan, perbandingan kecepatan pengisian dan pengambilan air, kesimpulan penyebab sumur kering.

## Material dan cahaya

| Bagian                     | Warna (ID) | Roughness (ID) | Catatan                                                                                         |
| -------------------------- | ---------- | -------------- | ----------------------------------------------------------------------------------------------- |
| Dinding sumur dan bibir    | WRN-01     | RGH-01         | Variasi terkelupas melalui Noise Texture, area terkelupas dengan bintik #3D2B1F dan retak kecil |
| Tanah halaman basah        | WRN-02     | RGH-02         | Multi-skala Noise Texture, bump berlapis 2 lapis                                                |
| Tepi lumpur basah          | WRN-03     | RGH-03         | Shader mask, bukan objek 3D terpisah                                                            |
| Air limpasan tipis         | WRN-04     | RGH-04         | Transparan/transmisif tipis, riak hujan mikro Voronoi                                           |
| Dinding beton bagian dalam | WRN-05     | RGH-05         | Gradasi gelap menuju bagian dalam                                                               |
| Dasar sumur basah          | WRN-06     | RGH-06         | Refleksi lembut air hujan                                                                       |
| Tanah dangkal cutaway      | WRN-07     | RGH-07         | Volume 3D dengan ketebalan nyata                                                                |

- Cahaya: Backlight atau sidelight secukupnya agar volume awan dan partikel hujan terbaca, gradasi cahaya alami dari mulut menuju dasar sumur.
- Larangan atmosfer: Tidak menggunakan volumetric tebal, tidak menggunakan glare atau glow berlebihan, tidak menggunakan color grade bencana, hujan tidak boleh berubah menjadi badai ekstrem, banjir, atau kilat dramatis.

---

## Beat H1 — Kontras Hujan Deras

- Narasi: "Hujan deras"
- Tujuan: Memperlihatkan kondisi hujan deras sejak frame pertama dan membangun konteks bahwa lingkungan sedang basah. Sumur harus sudah terlihat sebagai objek utama sehingga penonton dapat memahami hubungan antara hujan dan sumur.
- Aksi: Frame pertama sudah memperlihatkan halaman basah, hujan deras, dan satu sumur dengan dinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh. Tetesan hujan jatuh vertikal dengan sedikit pengaruh angin. Percikan kecil muncul saat tetesan menghantam permukaan. Air permukaan mengalir mengikuti kemiringan tanah menjauhi atau menyusuri area sumur. Sumur, tanah, dan elemen bangunan tetap diam. Tidak ada fade-in kosong, logo, judul, atau gerakan kamera mencari objek.
- Larangan khusus: Tidak menambahkan banjir atau luapan ekstrem. Air permukaan tidak boleh terlihat memasuki sumur secara dramatis.
- Titik keluar: (lanjut ke H2 tanpa hard cut)

---

## Shot H-S01 — Satu Pengambilan Gambar Kontinu

- Beat yang dicakup: H1, H2, dan H3
- Framing: Wide → Push-in → Top-down → Descend → Cutaway reveal
- Kamera: CAM-01
- Gerakan:
  1. Fase 1 — Posisi awal: Kamera berada di posisi rendah di atas tanah basah dan menyorot sumur. Aksi hujan sudah berlangsung ketika frame pertama muncul.
  2. Fase 2 — Push-in dan naik melewati bibir sumur: Kamera meluncur maju menuju mulut sumur sekaligus naik melewati ketinggian bibir sumur. Tinggi bibir sumur: Z = 0.8 m. Kamera naik menuju Z = 1.3–1.5 m. Posisi tetap berpusat pada lubang sumur.
  3. Fase 3 — Menghadap tegak lurus ke bawah: Kamera berada tepat di atas mulut sumur. Kamera menunduk menghadap lurus ke bawah. Top-down view ke dalam lubang. Bibir sumur terlihat sebagai lingkaran utuh pada pinggir frame.
  4. Fase 4 — Turun ke dasar sumur: Kamera meluncur turun secara vertikal tepat pada sumbu tengah sumur. Sumbu pusat: X = 0, Y = 0. Contoh kedalaman sumur: 3.0 m. Posisi akhir kamera: sekitar Z = -2.2 m. Dinding beton terlihat semakin jelas. Cahaya perlahan menembus dari mulut menuju bagian bawah. Dasar sumur basah oleh air hujan terlihat jelas. Kamera tidak menembus dinding beton.
  5. Fase 5 — Mundur melalui bukaan cutaway: Dari dekat dasar sumur, kamera bergerak mundur menyamping melalui ruang cutaway yang telah disediakan oleh geometri Scene. Kamera tidak boleh melewati mesh tanah padat.
  6. Fase 6 — Arc ke samping: Kamera bergerak melengkung sedikit untuk memperlihatkan sisi luar sumur, dinding beton, lapisan tanah dangkal, hubungan geometris sumur dengan lingkungan. Jangan melakukan orbit penuh.
  7. Fase 7 — Hold: Kamera berhenti di posisi akhir. Tahan komposisi sampai penonton sempat memahami hubungan sumur yang tersiram hujan dengan tanah di sekelilingnya.
- Aksi objek: Tetesan hujan jatuh vertikal dengan sedikit pengaruh angin, percikan kecil saat kontak, air permukaan mengalir mengikuti kemiringan tanah.
- Titik masuk: Frame pertama sudah memperlihatkan halaman basah, hujan deras, dan satu sumur.
- Transisi keluar: Kontinuer (satu lintasan kamera kontinu tanpa hard cut antarbeat)

---

## Audio

- Ambience: Hujan berada di luar/sekitar sumur, dapat berkurang secara alami saat kamera turun ke dalam sumur.
- SFX: Tidak ada suara gemericik bawah tanah, tidak ada SFX yang menyiratkan aliran air di akuifer.
- Musik: Mengikuti konsep audio proyek, tidak boleh menutupi kata pertama.
- Jeda narasi: Setelah audio final tersedia, sesuaikan panjang lintasan kamera dan hold berdasarkan ucapan aktual.

---

## Beat H2 — Sumur Tetap Kering

- Narasi: "tapi sumur masih kering"
- Tujuan: Menunjukkan keanehan utama hook: ketika hujan sedang berlangsung, bagian dalam sumur tetap kering.
- Aksi: Kamera mendekati mulut sumur. Bibir sumur tetap menjadi pusat komposisi. Kamera melewati ruang terbuka mulut sumur. Dinding bagian dalam terlihat. Cahaya perlahan menyingkap bagian dasar sumur. Dasar sumur terlihat basah oleh air hujan yang telah memasuki area dalam. Air hujan telah menumpah di dasar sumur. Permukaan dasar beton menunjukkan refleksi lembut dari air hujan. Air hujan telah mencapai dasar sumur. Dinding sumur tetap diam selama kamera bergerak.
- Larangan khusus: Hujan tetap terlihat dari atas dan memasuki area dalam sumur. Tetesan hujan memasuki shaft dan mencapai dasar sumur. Simulasikan tetesan hujan masuk ke dalam sumur hingga mencapai dasar. Berikan kesan air hujan telah memasuki area dalam sumur. Dasar sumur harus menyatu dengan dinding beton tanpa celah atau pemisahan. Kamera masuk dan bergerak di ruang terbuka sumur, bukan menembus dinding.
- Titik keluar: Saat kamera mencapai posisi rendah dekat dasar sumur dan narator mulai mengucapkan "Kok bisa?"

---

## Beat H3 — Reveal Sebagian Penampang

- Narasi: "Kok bisa?"
- Tujuan: Mengubah sudut pandang agar penonton melihat bahwa sumur berada di dalam tanah, tetapi tetap menahan penjelasan ilmiah yang menjadi isi video.
- Aksi: Kamera bergerak keluar dari sudut dalam sumur. Kamera melakukan pull-back dan sedikit arc ke samping. Sisi luar sumur terlihat. Sebagian dinding tanah dibuka secara cutaway. Lapisan tanah dangkal terlihat sebagai volume 3D. Bagian bawah penampang tetap tertutup atau berada di luar frame.
- Larangan khusus: Jangan menampilkan posisi muka air tanah, zona akuifer, jalur infiltrasi, sungai atau rongga air bawah tanah, jalur air yang menghubungkan hujan dengan sumur. Bukaan cutaway harus tersedia sejak awal konstruksi geometri. Kamera tidak boleh menembus mesh tanah padat. Geometri harus memiliki ketebalan dan volume nyata. Jangan mengganti volume tanah dengan bidang gambar 2D. Bagian lebih dalam tetap tertutup atau berada di luar frame.
- Titik keluar: Tahan komposisi ketika penonton sudah dapat melihat sumur, dindingnya, dan tanah dangkal di sekelilingnya. Komposisi ini menjadi sambungan visual menuju Scene penjelasan berikutnya.
