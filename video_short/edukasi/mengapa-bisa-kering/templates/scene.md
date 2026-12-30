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

| Bagian                     | Warna (ID)                                     | Roughness (ID)                             | Catatan                                                                                         |
| -------------------------- | ---------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Dinding sumur dan bibir    | WRN-01 (#7A7A7A hingga #5A5A5A)                | RGH-01 (0.60–0.80)                         | Variasi terkelupas melalui Noise Texture, area terkelupas dengan bintik #3D2B1F dan retak kecil |
| Tanah halaman basah        | WRN-02 (#8F4838, #B57060, #3D1A12)             | RGH-02 (0.08–0.55 dinamis)                 | Multi-skala Noise Texture, bump berlapis 2 lapis                                                |
| Tepi lumpur basah          | WRN-03 (#4A1E15 hingga #632A1E)                | RGH-03 (0.15–0.30)                         | Shader mask, bukan objek 3D terpisah                                                            |
| Air limpasan tipis         | WRN-04 (#DFB9B0 hingga #C7998E)                | RGH-04 (0.02–0.05)                         | Transparan/transmisif tipis, riak hujan mikro Voronoi                                           |
| Dinding beton bagian dalam | WRN-05 (#7A7A7A hingga #5A5A5A)                | RGH-05 (0.60–0.80)                         | Gradasi gelap menuju bagian dalam                                                               |
| Dasar sumur basah          | WRN-06 (#7A7A7A hingga #5A5A5A, #4A4A4A basah) | RGH-06 (0.30–0.45 basah, 0.55–0.65 kering) | Refleksi lembut air hujan                                                                       |
| Tanah dangkal cutaway      | WRN-07 (#8F4838, #632A1E, #B57060)             | RGH-07 (0.45–0.55)                         | Volume 3D dengan ketebalan nyata                                                                |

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

---

# Scene 02 — REVEAL: Limpasan di Atas Permukaan

Ketentuan umum: `templates/00-umum.md`. Angka: `templates/parameter.md`.

## Tujuan Scene

Memperlihatkan bahwa hujan yang mengenai permukaan tertutup seperti jalan beraspal dan atap miring dapat menjadi limpasan yang bergerak di atas permukaan menuju bagian lebih rendah atau saluran pembuangan. Penonton harus memahami bahwa air dapat tetap berada di atas permukaan dan bergerak mengikuti kemiringannya.

## Kutipan narasi

> Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah.

## Lingkungan dan aset

- Lingkungan: Segmen jalan beraspal tertutup, kemiringan permukaan, kerb/trotoar, tepi limpasan, lapisan permukaan jalan, lapisan pendukung tepat di bawahnya. Satu bidang atap miring, genteng Plentong Bulat, profil gelombang S, lisplang, talang sederhana. Mesh/curve/instancing air permukaan, tetesan hujan 3D, percikan kecil di titik kontak, aliran dangkal mengikuti permukaan jalan dan atap.
- Objek utama: Segmen jalan beraspal tertutup dengan kemiringan permukaan, kerb/trotoar, segmen atap miring dengan genteng Plentong Bulat profil gelombang S, lisplang dan talang, geometri air permukaan, sistem hujan 3D, percikan air, cutaway jalan dangkal.
- Koleksi Blender: ROAD, ROAD_KERB, ROOF, ROOF_TILES, GUTTER, SURFACE_WATER, RAIN, SPLASH, ROAD_CUTAWAY, CAMERA, LIGHTING, HELPERS

## Kontinuitas

- Tidak boleh berubah: Karakter hujan dari Scene 01, palet atmosfer biru navy gelap, material basah harus tetap memiliki karakter visual yang konsisten.
- Terbawa dari Scene sebelumnya: Karakter hujan dan palet atmosfer dari Scene 01. Pindahkan focal point dari sumur menuju permukaan jalan.

## Informasi

- Boleh diperlihatkan: Jalan beraspal tertutup, atap miring dengan genteng, air limpasan di atas permukaan, aliran air menuju tepi, cutaway dangkal jalan.
- Ditahan: Air menembus aspal, jalur infiltrasi, animasi panah yang menunjukkan air masuk ke dalam tanah, pori tanah berisi air, muka air tanah, akuifer, aliran bawah tanah, profil geologi yang terlalu luas.

## Material dan cahaya

| Bagian                   | Warna (ID)                                                    | Roughness (ID)     | Catatan                                                                                |
| ------------------------ | ------------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------- |
| Jalan beraspal tertutup  | WRN-08 (coklat abu-abu gelap)                                 | RGH-08 (0.50–0.65) | Bump halus untuk tekstur butiran aspal, wetness meningkatkan kilau secara selektif     |
| Air limpasan jalan       | WRN-09 (#DFB9B0 hingga #C7998E)                               | RGH-09 (0.02–0.05) | Tanpa normal/bump, memantulkan langit mendung secara halus                             |
| Kerb/trotoar             | WRN-10 (abu-abu kehitaman)                                    | RGH-10 (0.60–0.70) | —                                                                                      |
| Genteng Plentong Bulat   | WRN-11 (terakota matte, merah bata hingga oranye kecokelatan) | RGH-11 (0.45–0.55) | Profil gelombang S, tidak menggunakan glazur atau kilap berlebihan, belang gelap alami |
| Air di permukaan atap    | WRN-12 (#DFB9B0)                                              | RGH-12 (0.03)      | Permukaan relatif rata, tidak menembus atau merembes                                   |
| Lapisan pendukung jalan  | WRN-13 (abu-abu kehitaman)                                    | RGH-13 (0.55–0.65) | —                                                                                      |
| Tanah konseptual cutaway | WRN-14 (#8F4838)                                              | RGH-14 (0.45–0.55) | —                                                                                      |

- Cahaya: Sidelight/backlight lembut agar tetesan dan lapisan air terlihat. Langit hanya menjadi konteks atmosfer.
- Larangan atmosfer: Hindari kabut tebal, glare berlebihan, dan color grade bencana. Gunakan volumetric tipis dan terbatas hanya jika membantu membaca hujan.

---

## Beat R1 — Limpasan Air di Jalan

- Narasi: "Kalau hujan jatuh di jalan"
- Tujuan: Memperlihatkan hujan yang mengenai jalan tertutup dan membentuk limpasan di atas permukaan aspal.
- Aksi: Jalan sudah basah sejak awal Shot. Hujan sudah berlangsung. Tetesan menghantam permukaan aspal. Percikan kecil muncul saat terjadi kontak. Lapisan air tipis mulai berkumpul menjadi aliran dangkal. Air bergerak mengikuti kemiringan jalan. Aliran menuju tepi jalan. Kerb/trotoar menjadi acuan arah aliran.
- Larangan khusus: Jangan membuat genangan besar. Jangan membuat banjir. Jangan membuat air menghilang tanpa jalur yang terlihat. Jangan menunjukkan air menembus aspal.
- Titik keluar: Ketika narator menyebut "atau atap". Arah aliran diagonal menjadi dasar match cut ke Shot berikutnya.

---

## Shot R-S01 — Close-up Rendah Jalan Basah

- Beat yang dicakup: R1
- Framing: Close-up rendah
- Kamera: CAM-02
- Gerakan:
  1. Kamera dekat dengan permukaan jalan, sudut tiga perempat. Tekstur aspal harus terlihat. Kemiringan jalan cukup terbaca. Kerb/trotoar menjadi acuan spasial.
  2. Kamera tracking pendek mengikuti air menuju kerb.
- Aksi objek: Hujan menghantam aspal. Percikan terjadi pada titik kontak. Air membentuk lapisan tipis. Lapisan air berkumpul menjadi aliran kecil.
- Titik masuk: Frame pertama jalan sudah basah, hujan sudah berlangsung.
- Transisi keluar: Match cut (arah aliran diagonal menjadi dasar match cut ke Shot berikutnya)

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: Ketika narator menyebut "atau atap"

---

## Beat R2 — Limpasan Air di Atap

- Narasi: "atau atap"
- Tujuan: Memperlihatkan contoh lain permukaan tertutup, yaitu atap miring. Penonton memahami bahwa air dapat mengikuti kemiringan permukaan atap menuju bagian tepi.
- Aksi: Bidang atap miring terlihat jelas. Genteng tersusun berulang. Hujan menghantam genteng. Air mengikuti kemiringan atap. Air mengalir melalui cekungan genteng. Aliran menuju lisplang atau talang. Aliran dapat terbagi menjadi beberapa alur kecil sesuai bentuk permukaan.
- Larangan khusus: Air tidak bergerak menembus genteng. Air tidak mengalir menanjak. Air tidak merembes ke dalam material. Jangan membuat talang tersumbat. Jangan membuat air meluap ekstrem. Jangan menambahkan pancuran besar yang tidak disebut narasi.
- Titik keluar: Saat narator melanjutkan "airnya cenderung mengalir di permukaan". Kamera mendekat ke salah satu alur air.

---

## Shot R-S02 — Match Cut ke Bidang Atap

- Beat yang dicakup: R2
- Framing: (bidang atap miring)
- Kamera: CAM-03
- Gerakan:
  1. Kamera memperlihatkan bidang atap miring. Kemiringan kamera harus membuat bentuk atap mudah dipahami. Arah gerak air pada layar mempertahankan arah diagonal Shot R-S01.
  2. Kamera mengikuti aliran dari bagian atas atap menuju tepi. Gerakan air mempertahankan screen direction dari Shot sebelumnya.
- Aksi objek: Air mengalir melalui cekungan genteng. Aliran menuju lisplang atau talang.
- Titik masuk: Match cut dari jalan menuju atap.
- Transisi keluar: Cut-in/close-up untuk mengikuti aliran air yang sudah terlihat.

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: Saat narator melanjutkan "airnya cenderung mengalir di permukaan"

---

## Beat R3 — Air Mengalir di Atas Permukaan

- Narasi: "airnya cenderung mengalir di permukaan"
- Tujuan: Memperjelas hubungan antara air dan permukaan material. Penonton harus dapat melihat bahwa air berada di atas material dan bergerak mengikuti kemiringannya.
- Aksi: Pilih salah satu permukaan yang sudah diperlihatkan pada R1 atau R2. Air tampak sebagai lapisan tipis. Beberapa alur kecil dapat menyatu atau berpisah secara wajar. Gerakan mengikuti kemiringan dan kontur permukaan. Tekstur material dasar tetap terlihat melalui air. Kecepatan air dapat berubah sedikit sesuai kemiringan dan kontur. Arah gerakan tetap konsisten menuju bagian lebih rendah.
- Larangan khusus: Air tidak boleh melompat. Air tidak boleh mengalir menanjak. Air tidak boleh berpindah tanpa sebab. Jangan membuat air menutupi seluruh tekstur material. Jangan menggunakan depth of field terlalu sempit sehingga arah aliran tidak terbaca.
- Titik keluar: Ketika narator mulai mengatakan "bukan meresap ke tanah". Kamera mulai membuka konteks permukaan melalui reveal geometri.

---

## Shot R-S03 — Macro Tracking Aliran Permukaan

- Beat yang dicakup: R3
- Framing: Macro/close-up sangat rendah
- Kamera: CAM-04
- Gerakan:
  1. Kamera sejajar dengan permukaan. Fokus pada bidang kontak air dan material. Tekstur material tetap terlihat. Depth of field harus cukup lebar untuk mempertahankan keterbacaan arah aliran.
  2. Kamera melakukan tracking sejajar permukaan. Kamera mengikuti aliran air. Gerakan kamera mengikuti screen direction yang sudah terbentuk. Tidak perlu orbit atau pergerakan tambahan yang tidak mendukung penjelasan.
- Aksi objek: Lapisan tipis bergerak. Alur kecil dapat bergabung. Aliran mengikuti kemiringan dan kontur. Refleksi dan highlight membantu menunjukkan bahwa air berada di atas material.
- Titik masuk: Kamera mendekat ke salah satu alur air.
- Transisi keluar: Reveal geometri saat frasa "bukan meresap ke tanah"

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: Ketika narator mulai mengatakan "bukan meresap ke tanah"

---

## Beat R4 — Penegasan Limpasan, Bukan Infiltrasi

- Narasi: "bukan meresap ke tanah."
- Tujuan: Menegaskan secara visual bahwa pada contoh jalan tertutup, air mengalir di atas permukaan dan bergerak menuju tepi, bukan menembus permukaan jalan.
- Aksi: Cutaway dangkal pada contoh jalan tertutup. Lapisan permukaan jalan terlihat. Lapisan pendukung tepat di bawah jalan terlihat. Sedikit tanah di bagian tepi terlihat. Air tetap berada di sisi atas permukaan jalan. Aliran bergerak menyamping menuju tepi.
- Larangan khusus: Jangan memperlihatkan air menembus aspal, jalur infiltrasi, animasi panah yang menunjukkan air masuk ke dalam tanah, pori tanah berisi air, muka air tanah, akuifer, aliran bawah tanah, profil geologi yang terlalu luas. Bagian bawah penampang tidak diperluas menjadi penjelasan geologi.
- Titik keluar: Tahan komposisi setelah hubungan permukaan, air, dan lapisan pendukung terbaca. Aliran air tetap bergerak keluar frame menuju tepi.

---

## Shot R-S04 — Reveal Cutaway Jalan

- Beat yang dicakup: R4
- Framing: Cutaway 3D dengan ketebalan dan volume nyata
- Kamera: CAM-05
- Gerakan:
  1. Kamera melakukan pull-back. Sedikit arc ke samping untuk memperlihatkan hubungan permukaan dengan lapisan di bawahnya. Tidak perlu orbit penuh. Pertahankan arah aliran yang sudah dibangun pada Shot sebelumnya.
  2. (tidak ada fase tambahan)
- Aksi objek: Air tetap bergerak lateral menuju tepi jalan. Tidak ada aliran yang menembus lapisan aspal. Tidak ada air yang menghilang tanpa jalur terlihat.
- Titik masuk: Kamera mulai membuka konteks permukaan melalui reveal geometri.
- Transisi keluar: Kontinuer (aliran air tetap bergerak keluar frame menuju tepi)

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: (tidak ditentukan spesifik untuk shot ini)

---

## Transisi antar-Scene dan Shot

### SCENE 01 ke SCENE 02

Transisi menggunakan hard cut yang disengaja pada awal kutipan [REVEAL]. Pertahankan karakter hujan, palet atmosfer, kualitas material basah. Pindahkan focal point dari sumur menuju permukaan jalan.

### SHOT R-S01 ke SHOT R-S02

Gunakan match cut arah gerak air dan komposisi diagonal. Perubahan jalan ke atap merupakan pergantian contoh, bukan perpindahan fisik air yang sama.

### SHOT R-S02 ke SHOT R-S03

Gunakan cut-in/close-up untuk mengikuti aliran air yang sudah terlihat. Pertahankan arah screen direction.

### SHOT R-S03 ke SHOT R-S04

Gunakan reveal geometri saat frasa "bukan meresap ke tanah". Perubahan skala harus menjelaskan posisi air di atas permukaan, bukan membuka mekanisme infiltrasi.

### SCENE 02 ke [ESKALASI]

Pertahankan arah aliran menuju tepi sebagai titik sambung. Penampang tanah yang lebih luas dan proses infiltrasi baru boleh diperlihatkan saat narator mulai mengucapkan "Air yang meresap pun..."
