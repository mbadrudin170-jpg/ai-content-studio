# Arahan Video — Mengapa Bisa Kering

## 1. Status dan standar produksi

- **Scope aktif:** HOOK dan [REVEAL]. [ESKALASI] dan setelahnya belum dikembangkan.
- **Format:** YouTube Shorts vertikal 9:16.
- **Standar visual final:** animasi 3D penuh di Blender 5.3.1.
- **Narasi master:** `../naskah.md`.
- **Batas faktual:** `../riset-sumber.md`.
- **Audio final:** belum tersedia.
- **Timestamp dan frame timing:** belum ditetapkan.
- **Referensi/model 3D aktual:** belum diperiksa seluruhnya.
- **Preview gerak dan QA:** belum dilakukan.

Kutipan narasi pada setiap Beat harus dipertahankan verbatim sesuai `naskah.md`.

Arahan gerak, kamera, musik, ambience, SFX, sinkronisasi, dan mixing ditentukan dalam dokumen ini.

Semua lingkungan, objek, dan model untuk HOOK dan [REVEAL] merupakan rekonstruksi ilustratif 3D, bukan dokumentasi sumur, jalan, atap, atau kondisi geologi di lokasi tertentu.

---

## 2. Struktur produksi: Scene → Beat → Shot

Hierarki arahan video menggunakan tiga tingkatan.

### SCENE — Kesatuan lingkungan dan adegan

Scene mengatur:

- Lingkungan dan tata letak objek.
- Objek 3D dan hubungan spasialnya.
- Material dan karakter visual.
- Pencahayaan, cuaca, dan atmosfer.
- Koleksi serta organisasi aset Blender.
- Kontinuitas lingkungan dan objek.
- Kondisi awal dan akhir lingkungan.

Satu Scene dapat memiliki beberapa Beat dan Shot.

### BEAT — Peristiwa dan perkembangan visual

Beat mengatur:

- Kutipan narasi yang sedang diucapkan.
- Informasi yang harus dipahami penonton.
- Perubahan keadaan visual.
- Aksi utama dan objek yang terlibat.
- Pemicu masuk dan titik keluar.
- Batas informasi yang boleh diperlihatkan.
- Hubungan dengan Beat sebelumnya dan berikutnya.

Satu Beat dapat menggunakan satu atau beberapa Shot.

### SHOT — Pengambilan gambar kamera

Shot mengatur:

- Komposisi dan framing.
- Posisi, sudut, dan focal length kamera.
- Pergerakan kamera.
- Aksi yang terlihat dari sudut kamera tersebut.
- Fokus dan depth of field.
- Arah gerak objek pada layar.
- Titik masuk dan keluar.
- Transisi ke Shot berikutnya.

Satu Shot adalah satu tampilan kamera yang berlangsung tanpa terputus. Beberapa Beat dapat berlangsung dalam satu Shot jika kamera bergerak secara kontinu dan tidak terjadi pergantian pengambilan gambar.

**Aturan penting:** perubahan informasi tidak otomatis berarti pergantian Shot. Pergantian Shot dilakukan saat membutuhkan sudut pandang, framing, atau pengambilan gambar baru.

---

# SCENE 01 — HOOK: Hujan Deras, Sumur Tetap Kering

## Tujuan Scene

Membangun kontras yang langsung terbaca: hujan deras sedang membasahi lingkungan, tetapi dasar sumur tetap tidak memiliki air yang dapat dijangkau.

Penonton harus memahami keanehan tersebut sebelum mendapatkan penjelasan ilmiahnya.

**Kutipan narasi Scene:**

> Hujan deras, tapi sumur masih kering. Kok bisa?

## Lingkungan dan konstruksi Scene

### Lingkungan

- Area halaman rumah .
- Tanah atau halaman basah.
- Satu sumur berdinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh.
- Langit mendung dengan ruang luar yang terbuka.
- Hujan deras .
- Air limpasan tipis di permukaan tanah.
- Geometri tanah dangkal yang dapat diperlihatkan melalui cutaway.
- menampilkan genangan air warna nya keruh.

### Objek 3D utama

• Satu model sumur dengan dinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh.
• Dinding beton sumur langsung tertanam ke permukaan tanah tanpa ada cincin, rim, torus, atau undakan tambahan di dasar luar sumur.
• Tanah dan halaman dengan kemiringan untuk mendukung limpasan, menggunakan mesh bersubdivisi tinggi (Subdivision Surface level 5–6 atau Adaptive Subdivision).
• Displace Modifier fisik ringan pada permukaan tanah (tekstur Noise skala besar–sedang, kekuatan 0.02–0.05 m) untuk menciptakan kontur gundukan alami dan cekungan mikro tempat air mengumpul.
• Pertemuan dinding luar sumur dan permukaan tanah menyatu secara organik mengikuti kontur tanah yang tidak rata.
• Bibir sumur berbentuk bulat sempurna.
• Geometri dasar sumur.
• Geometri cutaway tanah dangkal.
• Tetesan hujan.
• Percikan dan aliran air permukaan.

### Identitas dan kontinuitas aset

Sumur merupakan objek utama yang harus konsisten selama keseluruhan Scene.

- Bentuk mulut sumur tidak berubah.
- Diameter dan ketinggian bibir sumur tetap.
- Dinding sumur tetap menggunakan material beton.
- Posisi dan orientasi sumur tidak berubah.
- Dasar sumur tetap menyatu dengan dinding.
- Geometri cutaway merupakan bagian dari lingkungan yang sama.
- Tidak boleh muncul sumur kedua atau model sumur berbeda.

## Informasi yang boleh diperlihatkan

- Hujan deras yang tampak jelas.
- Permukaan tanah basah.
- Tetesan, percikan, dan limpasan permukaan.
- Sumur berdinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh.
- Bagian dalam sumur yang basah oleh air hujan.
- Dasar sumur yang telah tersiram air hujan.
- Sebagian dinding sumur dan lapisan tanah dangkal melalui cutaway.

## Informasi yang harus ditahan

- Posisi muka air tanah.
- Zona penyimpan air tanah atau akuifer secara lengkap.
- Jalur infiltrasi dan pergerakan air melalui pori atau rekahan.
- Perbandingan kecepatan pengisian dan pengambilan air.
- Kesimpulan penyebab sumur kering.

Jangan memperlihatkan seluruh penampang bawah tanah, sungai bawah tanah, atau pipa air besar.

Jangan memberi kesan bahwa semua air hujan otomatis masuk atau tidak pernah masuk ke sumur.

---

## Material Scene 01

### Beton — Dinding sumur dan bibir sumur

• Base Color: abu-abu beton #7A7A7A hingga #5A5A5A dengan variasi terkelupas melalui Noise Texture skala sedang agar warna tidak polos.
• Roughness: variasi dinamis 0.60–0.80 (dikendalikan oleh Noise Texture, bukan angka tunggal) untuk permukaan beton kasar dan tidak berlian.
• Bump/Displacement: Strength 0.40–0.60 dengan kombinasi Noise skala tinggi untuk tekstur permukaan beton kasar dan area terkelupas.
• Area terkelupas: tambahkan bintik-bintik gelap #3D2B1F dan retak kecil pada permukaan melalui masker Noise Texture untuk menunjukkan kerusakan permukaan beton.
• Tidak memiliki refleksi seperti kaca.

### Tanah halaman basah

• Base Color (Multi-skala): Campuran #8F4838, #B57060, dan bintik gelap #3D1A12 menggunakan dua Noise Texture (skala 3.5 untuk area lembap/kering dan skala 45.0 untuk butiran pasir/kerikil halus).
• Roughness dinamis: Jangan gunakan satu angka statis. Hubungkan Noise Texture (skala 4.0, Detail 6.0) melalui Color Ramp ke Roughness dengan rentang 0.08 (sangat basah di cekungan) hingga 0.55 (lembap-kasar di bagian menonjol) agar pantulan cahaya langit pecah secara alami.
• Bump berlapis: Gabungkan dua Bump node—lapisan pertama menggunakan Noise skala 6.0 (Strength 0.25) untuk gundukan mikro, dan lapisan kedua menggunakan Voronoi + Noise skala 50.0 (Strength 0.40–0.50) untuk tekstur butiran tanah.

### Tepi lumpur basah (Shader Mask, BUKAN Objek 3D)

• Diterapkan hanya sebagai masker campuran shader langsung pada mesh tanah di sekitar dasar sumur (menggunakan Ambient Occlusion atau perhitungan jarak radial dari sumbu pusat sumur X=0, Y=0), dilarang membuat objek mesh atau cincin 3D terpisah.
• Base Color: #4A1E15 hingga #632A1E dengan tepi transisi tidak rata (Noise distorsi skala 8.0).
• Roughness: 0.15–0.30 (lebih basah dan gelap akibat cipratan air dari dinding sumur).

### Air limpasan tipis

• Base Color: #DFB9B0 hingga #C7998E (transparan/transmisif tipis atau Principled BSDF dengan Coat Weight tinggi dan warna dasar gelap agar menyatu dengan tanah di bawahnya).
• Roughness: 0.02–0.05.
• Riak hujan mikro: Bump sangat halus (Strength 0.02–0.04) menggunakan tekstur Voronoi skala besar (25.0–35.0) untuk mensimulasikan riak kecil akibat tetesan hujan.
• Masker genangan alami: Kombinasikan posisi ketinggian permukaan tanah (Geometry → Position Z setelah Displace) dengan Noise Texture (Scale 4.0, Detail 5.0, Roughness 0.55) sehingga air mengumpul secara realistis di cekungan-cekungan rendah.
• Color Ramp hitam pada 0.42 dan putih pada 0.52 sebagai faktor campuran tanah dan air melalui Mix Shader.

### Dinding beton bagian dalam sumur

• Base Color: #7A7A7A hingga #5A5A5A dengan area terkelupas.
• Roughness: 0.60–0.80.
• Gradasi gelap menuju bagian dalam.
• Tidak memiliki refleksi air.

### Dasar sumur basah oleh air hujan

• Base Color: #7A7A7A hingga #5A5A5A dengan variasi basah #4A4A4A pada area yang tersiram.
• Roughness: 0.30–0.45 di area yang tersiram air hujan, 0.55–0.65 di area yang masih kering.
• Tekstur beton kasar dengan area basah yang menunjukkan reflet lembut air hujan.
• Air hujan telah menumpah di dasar sumur.
• Terhubung secara halus dengan dinding beton tanpa celah atau pemisahan.

### Tanah dangkal cutaway

• Base Color campuran #8F4838, #632A1E, dan #B57060 dengan tekstur berlapis vertikal.
• Roughness: 0.45–0.55.
• Volume 3D dengan ketebalan nyata.
• Bukan bidang gambar 2D.

### Sisi luar dinding sumur

Menggunakan material beton yang sama dengan bagian luar pada H1.

---

## Pencahayaan dan atmosfer Scene 01

### Langit

- Warna dasar langit biru navy sangat gelap mendekati hitam: `#0B1B33`.
- Bayangan awan biru hampir hitam: `#060B14`.
- Bidang awan yang menerima cahaya: `#172A43`.
- Tepi awan terpisah halus: `#243C5A`.
- Pantulan atmosfer dingin terbatas: `#314B68`.

Palet merupakan titik awal. Jaga gradasi dan detail setelah pengaturan exposure.

### Awan dan atmosfer

- Awan badai berbentuk massa 3D organik dan berlapis.
- Memiliki volume, skala, dan jarak yang berbeda.
- Tidak boleh tersusun seperti dinding vertikal.
- Langit harus terasa sebagai ruang luar yang terbuka.
- Gunakan horizon alami dan kedalaman atmosfer.
- Tidak menggunakan backdrop studio, plane tegak, atau awan yang menyerupai dinding.

### Pencahayaan lingkungan

- Gunakan backlight atau sidelight secukupnya agar volume awan dan partikel hujan terbaca.
- Hindari rim light berlebihan.
- Pertahankan detail beton dan tanah.
- Hindari frame terlalu gelap.
- Bagian dalam sumur memiliki gradasi cahaya alami dari mulut menuju dasar.
- Dasar sumur tetap harus terbaca.

### Larangan atmosfer

- Tidak menggunakan volumetric tebal.
- Tidak menggunakan glare atau glow berlebihan.
- Tidak menggunakan color grade bencana.
- Hujan tidak boleh berubah menjadi badai ekstrem, banjir, atau kilat dramatis.

---

# BEAT H1 — Kontras Hujan Deras

**Scene:** SCENE 01 — HOOK

**Kutipan narasi:**

> Hujan deras

## Tujuan Beat

Memperlihatkan kondisi hujan deras sejak frame pertama dan membangun konteks bahwa lingkungan sedang basah.

Sumur harus sudah terlihat sebagai objek utama sehingga penonton dapat memahami hubungan antara hujan dan sumur.

## Visual dan aksi

- Frame pertama sudah memperlihatkan halaman basah, hujan deras, dan satu sumur dengan dinding beton yang mulai terkelupas tapi bentuk lingkaran masih tetap utuh.
- Tetesan hujan jatuh vertikal dengan sedikit pengaruh angin.
- Percikan kecil muncul saat tetesan menghantam permukaan.
- Air permukaan mengalir mengikuti kemiringan tanah menjauhi atau menyusuri area sumur.
- Sumur, tanah, dan elemen bangunan tetap diam.
- Tidak ada fade-in kosong, logo, judul, atau gerakan kamera mencari objek.

## Batas visual

- Sumur menjadi focal point.
- Bibir sumur bulat sempurna dan terbaca utuh dari kiri hingga kanan frame.
- Jangan memotong lingkaran bibir sumur di tepi frame.
- Hujan dan percikan terlihat jelas.
- Tidak menambahkan banjir atau luapan ekstrem.
- Air permukaan tidak boleh terlihat memasuki sumur secara dramatis.

# SHOT H-S01 — Satu Pengambilan Gambar Kontinu

**Beat yang dicakup:** H1, H2, dan H3.

**Tipe:** Wide → Push-in → Top-down → Descend → Cutaway reveal.

**Keputusan utama:** seluruh HOOK menggunakan satu lintasan kamera kontinu tanpa hard cut antarbeat.

## Komposisi dan kamera awal

- Low three-quarter wide/medium-wide.
- Kamera berada rendah di atas tanah basah, sekitar Z = 0.4 m.
- Perspektif natural.
- Sumur menjadi focal point.
- Langit mendung terbaca di belakang lingkungan.
- Ruang visual tidak boleh terlalu didominasi langit.
- Seluruh lingkaran bibir sumur tetap terlihat saat kamera mendekat.

## Urutan gerakan kamera

### Fase 1 — Posisi awal

Kamera berada di posisi rendah di atas tanah basah dan menyorot sumur.

Aksi hujan sudah berlangsung ketika frame pertama muncul.

### Fase 2 — Push-in dan naik melewati bibir sumur

Kamera meluncur maju menuju mulut sumur sekaligus naik melewati ketinggian bibir sumur.

Contoh:

- Tinggi bibir sumur: Z = 0.8 m.
- Kamera naik menuju Z = 1.3–1.5 m.
- Posisi tetap berpusat pada lubang sumur.

Angka tersebut merupakan parameter rancangan, bukan ukuran lokasi nyata.

### Fase 3 — Menghadap tegak lurus ke bawah

Kamera berada tepat di atas mulut sumur.

- Kamera menunduk menghadap lurus ke bawah.
- Top-down view ke dalam lubang.
- Bibir sumur terlihat sebagai lingkaran utuh pada pinggir frame.
- Bagian dalam lubang masih gelap.
- Detail dasar belum seluruhnya terlihat.

### Fase 4 — Turun ke dasar sumur

Kamera meluncur turun secara vertikal tepat pada sumbu tengah sumur.

- Sumbu pusat: X = 0, Y = 0.
- Contoh kedalaman sumur: 3.0 m.
- Posisi akhir kamera: sekitar Z = -2.2 m.
- Dinding beton terlihat semakin jelas.
- Cahaya perlahan menembus dari mulut menuju bagian bawah.
- Dasar sumur basah oleh air hujan terlihat jelas.
- Kamera tidak menembus dinding beton.

Perubahan cahaya harus terasa alami, bukan seperti lampu yang tiba-tiba dinyalakan.

### Fase 5 — Mundur melalui bukaan cutaway

Dari dekat dasar sumur, kamera bergerak mundur menyamping melalui ruang cutaway yang telah disediakan oleh geometri Scene.

Kamera tidak boleh melewati mesh tanah padat.

### Fase 6 — Arc ke samping

Kamera bergerak melengkung sedikit untuk memperlihatkan:

- Sisi luar sumur.
- Dinding beton.
- Lapisan tanah dangkal.
- Hubungan geometris sumur dengan lingkungan.

Jangan melakukan orbit penuh.

### Fase 7 — Hold

Kamera berhenti di posisi akhir.

Tahan komposisi sampai penonton sempat memahami hubungan sumur yang tersiram hujan dengan tanah di sekelilingnya.

Adegan berikutnya dapat melanjutkan dengan memperluas penampang.

## Catatan teknis orientasi kamera

Saat kamera menunduk tepat di sumbu tengah sumur, hindari Gimbal Lock atau putaran mendadak pada Track To.

- Hindari posisi kamera dan Target Empty yang membuat arah pandang serta Up Vector tidak terdefinisi dengan baik.
- Salah satu opsi rancangan adalah memberikan selisih koordinat kecil pada target.
- Contoh: kamera X = 0.0, Y = -0.02 dan Target Empty X = 0.0, Y = 0.02.
- Alternatifnya, atur sumbu Up pada Track To ke arah Y sesuai orientasi kamera.
- Verifikasi implementasinya pada Blender 5.3.1 sebelum digunakan.

---

# BEAT H2 — Sumur Tetap Kering

**Scene:** SCENE 01 — HOOK

**Kutipan narasi:**

> tapi sumur masih kering

## Tujuan Beat

Menunjukkan keanehan utama hook: ketika hujan sedang berlangsung, bagian dalam sumur tetap kering.

## Visual dan aksi

- Kamera mendekati mulut sumur.
- Bibir sumur tetap menjadi pusat komposisi.
- Kamera melewati ruang terbuka mulut sumur.
- Dinding bagian dalam terlihat.
- Cahaya perlahan menyingkap bagian dasar sumur.
- Dasar sumur terlihat basah oleh air hujan yang telah memasuki area dalam.
- Air hujan telah menumpah di dasar sumur.
- Permukaan dasar beton menunjukkan refleksi lembut dari air hujan.
- Air hujan telah mencapai dasar sumur.

Dinding sumur tetap diam selama kamera bergerak.

## Batas visual

- Hujan tetap terlihat dari atas dan memasuki area dalam sumur.
- Tetesan hujan memasuki shaft dan mencapai dasar sumur.
- Simulasikan tetesan hujan masuk ke dalam sumur hingga mencapai dasar.
- Berikan kesan air hujan telah memasuki area dalam sumur.
- Dasar sumur harus menyatu dengan dinding beton tanpa celah atau pemisahan.
- Kamera masuk dan bergerak di ruang terbuka sumur, bukan menembus dinding.

## Titik keluar Beat

Saat kamera mencapai posisi rendah dekat dasar sumur dan narator mulai mengucapkan:

> Kok bisa?

Beat berikutnya dimulai tanpa hard cut.

---

# BEAT H3 — Reveal Sebagian Penampang

**Scene:** SCENE 01 — HOOK

**Kutipan narasi:**

> Kok bisa?

## Tujuan Beat

Mengubah sudut pandang agar penonton melihat bahwa sumur berada di dalam tanah, tetapi tetap menahan penjelasan ilmiah yang menjadi isi video.

## Visual dan aksi

- Kamera bergerak keluar dari sudut dalam sumur.
- Kamera melakukan pull-back dan sedikit arc ke samping.
- Sisi luar sumur terlihat.
- Sebagian dinding tanah dibuka secara cutaway.
- Lapisan tanah dangkal terlihat sebagai volume 3D.
- Bagian bawah penampang tetap tertutup atau berada di luar frame.

## Batas informasi

Jangan menampilkan:

- Posisi muka air tanah.
- Zona akuifer.
- Jalur infiltrasi.
- Sungai atau rongga air bawah tanah.
- Jalur air yang menghubungkan hujan dengan sumur.

## Batas geometris

- Bukaan cutaway harus tersedia sejak awal konstruksi geometri.
- Kamera tidak boleh menembus mesh tanah padat.
- Geometri harus memiliki ketebalan dan volume nyata.
- Jangan mengganti volume tanah dengan bidang gambar 2D.
- Bagian lebih dalam tetap tertutup atau berada di luar frame.

## Titik akhir Beat

Tahan komposisi ketika penonton sudah dapat melihat sumur, dindingnya, dan tanah dangkal di sekelilingnya.

Komposisi ini menjadi sambungan visual menuju Scene penjelasan berikutnya.

---

## Aset dan organisasi Blender Scene 01

### Aset utama

- Satu model sumur beton yang dapat dipakai kembali.
- Halaman/tanah dengan kemiringan.
- Geometri cutaway tanah dangkal.
- Material beton dan tanah basah.
- Air limpasan tipis.
- Sistem hujan deterministik.
- Percikan dan aliran permukaan.

### Koleksi Blender

Pisahkan koleksi secara semantik:

- `WELL`
- `GROUND_ENVIRONMENT`
- `SURFACE_WATER`
- `RAIN`
- `CUTAWAY_SOIL`
- `CAMERA`
- `LIGHTING`
- `HELPERS`

Satu identitas aset sumur dipertahankan dari awal sampai akhir Scene.

---

## Audio dan timing Scene 01

Kutipan master:

> Hujan deras, tapi sumur masih kering. Kok bisa?

Ketentuan:

- Audio final belum tersedia.
- Jangan mencantumkan timestamp.
- Jangan menetapkan durasi tiap Beat.
- Jangan menetapkan frame number.
- Gunakan jangkar frasa untuk sinkronisasi sementara.
- Ambience hujan berada di luar/sekitar sumur.
- Ambience dapat berkurang secara alami saat kamera turun ke dalam sumur.
- Musik mengikuti konsep audio proyek.
- Musik tidak boleh menutupi kata pertama.
- Jangan menambahkan suara gemericik bawah tanah.
- Jangan menambahkan SFX yang menyiratkan aliran air di akuifer.

Setelah audio final tersedia, sesuaikan panjang lintasan kamera dan hold berdasarkan ucapan aktual.

Jangan memotong atau mempercepat narasi agar cocok dengan animasi.

---

# SCENE 02 — REVEAL: Limpasan di Atas Permukaan

## Tujuan Scene

Memperlihatkan bahwa hujan yang mengenai permukaan tertutup seperti jalan beraspal dan atap miring dapat menjadi limpasan yang bergerak di atas permukaan menuju bagian lebih rendah atau saluran pembuangan.

Penonton harus memahami bahwa air dapat tetap berada di atas permukaan dan bergerak mengikuti kemiringannya.

**Kutipan narasi Scene:**

> Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah.

## Konsep visual utama

Dua contoh permukaan tertutup diperlihatkan melalui animasi 3D:

1. Jalan beraspal.
2. Atap miring dengan genteng.

Keduanya dihubungkan menggunakan match cut berdasarkan arah gerakan air.

Match cut merupakan perbandingan dua contoh visual, bukan perpindahan fisik tetesan air yang sama dari jalan ke atap.

Bagian akhir memperlihatkan cutaway dangkal pada contoh permukaan jalan tertutup untuk memperjelas bahwa air mengalir di atas permukaan.

## Lingkungan dan aset Scene 02

### Aset jalan

- Segmen jalan beraspal tertutup.
- Kemiringan permukaan.
- Kerb/trotoar.
- Tepi limpasan.
- Lapisan permukaan jalan.
- Lapisan pendukung tepat di bawahnya.

### Aset atap

- Satu bidang atap miring.
- Genteng Plentong Bulat.
- Profil Gelombang S (S-Profile / Spanish S-tile).
- Lisplang.
- Talang sederhana.

### Aset air dan hujan

- Mesh/curve/instancing air permukaan.
- Tetesan hujan 3D.
- Percikan kecil di titik kontak.
- Aliran dangkal mengikuti permukaan jalan dan atap.

### Aset cutaway

- Geometri jalan.
- Lapisan permukaan aspal.
- Lapisan pendukung langsung di bawah jalan.
- Sedikit tanah konseptual di tepi.

## Kontinuitas Scene 02

- Pertahankan karakter hujan dari Scene 01.
- Pertahankan palet atmosfer biru navy gelap.
- Material basah harus tetap memiliki karakter visual yang konsisten.
- Jangan menciptakan perpindahan fisik air dari jalan menuju atap.
- Setiap permukaan memiliki sistem aliran yang sesuai dengan geometrinya.

---

## Material Scene 02

### Material jalan beraspal tertutup

- Base Color coklat abu-abu gelap.
- Roughness: 0.50–0.65.
- Bump halus untuk tekstur butiran aspal.
- Wetness meningkatkan kilau secara selektif.
- Jangan membuat permukaan seperti kaca.

### Material air limpasan jalan

- Base Color: `#DFB9B0` hingga `#C7998E`.
- Roughness: 0.02–0.05.
- Tanpa Normal/Bump.
- Permukaan air tipis dan relatif rata.
- Memantulkan langit mendung secara halus.

### Material kerb/trotoar

- Base Color abu-abu kehitaman.
- Roughness: 0.60–0.70.

### Material genteng Plentong Bulat

- Profil Gelombang S / S-Profile / Spanish S-tile.
- Warna terakota matte, merah bata hingga oranye kecokelatan.
- Roughness: 0.45–0.55.
- Tidak menggunakan glazur atau kilap berlebihan.
- Sebagian genteng memiliki belang gelap alami akibat weathering dan kelembapan.

### Material air di permukaan atap

- Base Color: `#DFB9B0`.
- Roughness: 0.03.
- Permukaan relatif rata.
- Air mengikuti kemiringan atap.
- Tidak menembus atau merembes ke dalam material.

### Material lapisan pendukung jalan

- Base Color abu-abu kehitaman.
- Roughness: 0.55–0.65.

### Material tanah konseptual pada cutaway

- Base Color: `#8F4838`.
- Roughness: 0.45–0.55.

---

## Pencahayaan dan atmosfer Scene 02

- Pertahankan kesinambungan karakter hujan dan palet biru navy gelap dari Scene 01.
- Jalan, atap, dan aliran air harus tetap terbaca.
- Gunakan sidelight/backlight lembut agar tetesan dan lapisan air terlihat.
- Aspal tetap memiliki roughness dan bump yang menunjukkan teksturnya.
- Wetness tidak boleh membuat seluruh jalan reflektif seperti cermin.
- Sambungan dan kontur genteng harus jelas.
- Langit hanya menjadi konteks atmosfer.
- Fokus visual berada pada jalan, atap, dan aliran air.
- Gunakan volumetric tipis dan terbatas hanya jika membantu membaca hujan.
- Hindari kabut tebal, glare berlebihan, dan color grade bencana.

---

# BEAT R1 — Limpasan Air di Jalan

**Scene:** SCENE 02 — REVEAL

**Kutipan narasi:**

> Kalau hujan jatuh di jalan

## Tujuan Beat

Memperlihatkan hujan yang mengenai jalan tertutup dan membentuk limpasan di atas permukaan aspal.

## Visual dan aksi

- Jalan sudah basah sejak awal Shot.
- Hujan sudah berlangsung.
- Tetesan menghantam permukaan aspal.
- Percikan kecil muncul saat terjadi kontak.
- Lapisan air tipis mulai berkumpul menjadi aliran dangkal.
- Air bergerak mengikuti kemiringan jalan.
- Aliran menuju tepi jalan.
- Kerb/trotoar menjadi acuan arah aliran.

## Batas visual

- Jangan membuat genangan besar.
- Jangan membuat banjir.
- Jangan membuat air menghilang tanpa jalur yang terlihat.
- Jangan menunjukkan air menembus aspal.

# SHOT R-S01 — Close-up Rendah Jalan Basah

## Kamera dan komposisi

- Close-up rendah.
- Sudut tiga perempat.
- Kamera dekat dengan permukaan jalan.
- Tekstur aspal harus terlihat.
- Kemiringan jalan cukup terbaca.
- Kerb/trotoar menjadi acuan spasial.

## Aksi

- Hujan menghantam aspal.
- Percikan terjadi pada titik kontak.
- Air membentuk lapisan tipis.
- Lapisan air berkumpul menjadi aliran kecil.
- Kamera tracking pendek mengikuti air menuju kerb.

## Titik keluar

Ketika narator menyebut:

> atau atap

Arah aliran diagonal menjadi dasar match cut ke Shot berikutnya.

---

# BEAT R2 — Limpasan Air di Atap

**Scene:** SCENE 02 — REVEAL

**Kutipan narasi:**

> atau atap

## Tujuan Beat

Memperlihatkan contoh lain permukaan tertutup, yaitu atap miring.

Penonton memahami bahwa air dapat mengikuti kemiringan permukaan atap menuju bagian tepi.

## Visual dan aksi

- Bidang atap miring terlihat jelas.
- Genteng tersusun berulang.
- Hujan menghantam genteng.
- Air mengikuti kemiringan atap.
- Air mengalir melalui cekungan genteng.
- Aliran menuju lisplang atau talang.
- Aliran dapat terbagi menjadi beberapa alur kecil sesuai bentuk permukaan.

## Spesifikasi objek

- Genteng Plentong Bulat.
- Profil Gelombang S.
- Warna terakota matte.
- Efek belang gelap alami pada beberapa bagian.
- Lisplang dan talang sederhana.

## Batas visual

- Air tidak bergerak menembus genteng.
- Air tidak mengalir menanjak.
- Air tidak merembes ke dalam material.
- Jangan membuat talang tersumbat.
- Jangan membuat air meluap ekstrem.
- Jangan menambahkan pancuran besar yang tidak disebut narasi.

# SHOT R-S02 — Match Cut ke Bidang Atap

## Kamera dan komposisi

- Kamera memperlihatkan bidang atap miring.
- Kemiringan kamera harus membuat bentuk atap mudah dipahami.
- Arah gerak air pada layar mempertahankan arah diagonal Shot R-S01.
- Fokus berada pada permukaan genteng dan aliran air.

## Aksi kamera

- Gunakan match cut dari jalan menuju atap.
- Kamera mengikuti aliran dari bagian atas atap menuju tepi.
- Gerakan air mempertahankan screen direction dari Shot sebelumnya.

## Ketentuan match cut

Match cut hanya mempertahankan kesamaan arah gerak dan komposisi.

Jangan membuat seolah-olah tetesan air yang sama berpindah secara fisik dari jalan ke atap.

## Titik keluar

Saat narator melanjutkan:

> airnya cenderung mengalir di permukaan

Kamera mendekat ke salah satu alur air.

---

# BEAT R3 — Air Mengalir di Atas Permukaan

**Scene:** SCENE 02 — REVEAL

**Kutipan narasi:**

> airnya cenderung mengalir di permukaan

## Tujuan Beat

Memperjelas hubungan antara air dan permukaan material.

Penonton harus dapat melihat bahwa air berada di atas material dan bergerak mengikuti kemiringannya.

## Visual dan aksi

- Pilih salah satu permukaan yang sudah diperlihatkan pada R1 atau R2.
- Air tampak sebagai lapisan tipis.
- Beberapa alur kecil dapat menyatu atau berpisah secara wajar.
- Gerakan mengikuti kemiringan dan kontur permukaan.
- Tekstur material dasar tetap terlihat melalui air.
- Kecepatan air dapat berubah sedikit sesuai kemiringan dan kontur.
- Arah gerakan tetap konsisten menuju bagian lebih rendah.

## Batas visual

- Air tidak boleh melompat.
- Air tidak boleh mengalir menanjak.
- Air tidak boleh berpindah tanpa sebab.
- Jangan membuat air menutupi seluruh tekstur material.
- Jangan menggunakan depth of field terlalu sempit sehingga arah aliran tidak terbaca.

# SHOT R-S03 — Macro Tracking Aliran Permukaan

## Kamera dan komposisi

- Macro/close-up sangat rendah.
- Kamera sejajar dengan permukaan.
- Fokus pada bidang kontak air dan material.
- Tekstur material tetap terlihat.
- Depth of field harus cukup lebar untuk mempertahankan keterbacaan arah aliran.

## Aksi kamera

- Kamera melakukan tracking sejajar permukaan.
- Kamera mengikuti aliran air.
- Gerakan kamera mengikuti screen direction yang sudah terbentuk.
- Tidak perlu orbit atau pergerakan tambahan yang tidak mendukung penjelasan.

## Aksi air

- Lapisan tipis bergerak.
- Alur kecil dapat bergabung.
- Aliran mengikuti kemiringan dan kontur.
- Refleksi dan highlight membantu menunjukkan bahwa air berada di atas material.

## Titik keluar

Ketika narator mulai mengatakan:

> bukan meresap ke tanah

Kamera mulai membuka konteks permukaan melalui reveal geometri.

---

# BEAT R4 — Penegasan Limpasan, Bukan Infiltrasi

**Scene:** SCENE 02 — REVEAL

**Kutipan narasi:**

> bukan meresap ke tanah.

## Tujuan Beat

Menegaskan secara visual bahwa pada contoh jalan tertutup, air mengalir di atas permukaan dan bergerak menuju tepi, bukan menembus permukaan jalan.

## Visual dan aksi

- Cutaway dangkal pada contoh jalan tertutup.
- Lapisan permukaan jalan terlihat.
- Lapisan pendukung tepat di bawah jalan terlihat.
- Sedikit tanah di bagian tepi terlihat.
- Air tetap berada di sisi atas permukaan jalan.
- Aliran bergerak menyamping menuju tepi.

## Batas visual

Jangan memperlihatkan:

- Air menembus aspal.
- Jalur infiltrasi.
- Animasi panah yang menunjukkan air masuk ke dalam tanah.
- Pori tanah berisi air.
- Muka air tanah.
- Akuifer.
- Aliran bawah tanah.
- Profil geologi yang terlalu luas.

Bagian bawah penampang tidak diperluas menjadi penjelasan geologi.

# SHOT R-S04 — Reveal Cutaway Jalan

## Kamera dan komposisi

- Cutaway 3D dengan ketebalan dan volume nyata.
- Permukaan jalan berada di bagian atas komposisi.
- Lapisan pendukung berada tepat di bawahnya.
- Sedikit tanah konseptual terlihat pada sisi tepi.
- Air terlihat tetap berada di sisi atas permukaan.

## Aksi kamera

- Kamera melakukan pull-back.
- Sedikit arc ke samping untuk memperlihatkan hubungan permukaan dengan lapisan di bawahnya.
- Tidak perlu orbit penuh.
- Pertahankan arah aliran yang sudah dibangun pada Shot sebelumnya.

## Aksi air

- Air tetap bergerak lateral menuju tepi jalan.
- Tidak ada aliran yang menembus lapisan aspal.
- Tidak ada air yang menghilang tanpa jalur terlihat.

## Geometri cutaway

- Gunakan volume 3D dengan ketebalan nyata.
- Jangan menggunakan bidang gambar datar 2D.
- Bagian bawah penampang tetap tertutup atau di luar frame.
- Jangan membuka profil geologi lebih dalam.

## Titik keluar

Tahan komposisi setelah hubungan permukaan, air, dan lapisan pendukung terbaca.

Aliran air tetap bergerak keluar frame menuju tepi.

Adegan berikutnya dapat melanjutkan perhatian penonton menuju air yang benar-benar meresap ke tanah.

---

## Aset dan organisasi Blender Scene 02

### Aset utama

- Segmen jalan beraspal tertutup.
- Kerb/trotoar.
- Segmen atap miring.
- Genteng Plentong Bulat.
- Lisplang dan talang.
- Geometri air permukaan.
- Sistem hujan 3D.
- Percikan air.
- Cutaway jalan dangkal.

### Koleksi Blender

Pisahkan secara semantik:

- `ROAD`
- `ROAD_KERB`
- `ROOF`
- `ROOF_TILES`
- `GUTTER`
- `SURFACE_WATER`
- `RAIN`
- `SPLASH`
- `ROAD_CUTAWAY`
- `CAMERA`
- `LIGHTING`
- `HELPERS`

### Sistem gerak air

- Utamakan mesh, curve, atau instancing deterministik.
- Air mengikuti geometri jalan dan atap.
- Gunakan keyframe/driver untuk mengatur pergerakan.
- Percikan mengikuti titik kontak hujan.
- Gunakan seed tetap pada sistem hujan.
- Hindari simulasi fluida berat bila gerakan yang diperlukan dapat dibuat lebih stabil secara prosedural.

---

## Audio dan timing Scene 02

Kutipan master tetap verbatim:

> Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah.

Ketentuan:

- Audio final belum tersedia.
- Jangan menetapkan timestamp.
- Jangan menetapkan frame number.
- Jangan menentukan durasi presisi per Beat.
- Gunakan pemicu frasa pada tabel Beat.
- Setelah audio tersedia, sesuaikan panjang masing-masing Shot dengan ucapan aktual.
- Jangan memotong atau mempercepat narasi agar cocok dengan animasi.

---

## Transisi antar-Scene dan Shot

### SCENE 01 ke SCENE 02

Transisi menggunakan hard cut yang disengaja pada awal kutipan [REVEAL].

Pertahankan:

- Karakter hujan.
- Palet atmosfer.
- Kualitas material basah.

Pindahkan focal point dari sumur menuju permukaan jalan.

### SHOT R-S01 ke SHOT R-S02

Gunakan match cut arah gerak air dan komposisi diagonal.

Perubahan jalan ke atap merupakan pergantian contoh, bukan perpindahan fisik air yang sama.

### SHOT R-S02 ke SHOT R-S03

Gunakan cut-in/close-up untuk mengikuti aliran air yang sudah terlihat.

Pertahankan arah screen direction.

### SHOT R-S03 ke SHOT R-S04

Gunakan reveal geometri saat frasa:

> bukan meresap ke tanah

Perubahan skala harus menjelaskan posisi air di atas permukaan, bukan membuka mekanisme infiltrasi.

### SCENE 02 ke [ESKALASI]

Pertahankan arah aliran menuju tepi sebagai titik sambung.

Penampang tanah yang lebih luas dan proses infiltrasi baru boleh diperlihatkan saat narator mulai mengucapkan:

> Air yang meresap pun...

---

## Referensi visual Scene 02

Referensi hanya digunakan untuk memeriksa bentuk limpasan di atas jalan dan atap.

Foto bukan visual final. Lisensi penggunaan ulang belum diperiksa.

### Jalan — limpasan permukaan keras

[Stormwater Program Support — ERG](https://www.erg.com/project/stormwater-program-support)

Foto memperlihatkan air melintasi permukaan jalan dan melewati tepi kerb.

Kegunaan:

- Memahami arah limpasan.
- Hubungan aliran air dengan permukaan jalan.
- Hubungan jalan dan kerb.

Bukan acuan ukuran atau desain jalan tertentu.

### Atap — aliran dari genteng ke talang

[Wateroverlast — Vereniging Eigen Huis](https://www.eigenhuis.nl/huis-verbeteren/veilig-wonen/klimaatverandering/wateroverlast)

Foto memperlihatkan hujan dan aliran air dari genteng ke talang.

Kegunaan:

- Bentuk bidang miring.
- Hubungan genteng dengan talang.
- Arah aliran menuju tepi atap.

Bukan spesifikasi konstruksi untuk semua atap.

---

# 3. Batas Faktual Global

Ketentuan berikut berlaku untuk semua Scene, Beat, dan Shot pada scope aktif.

1. Seluruh lingkungan dan objek merupakan rekonstruksi ilustratif 3D, bukan dokumentasi lokasi tertentu.
2. Jangan menambahkan ukuran kedalaman, jenis batuan, atau posisi akuifer tanpa data pendukung.
3. Jangan menyiratkan bahwa semua sumur kering disebabkan pemompaan berlebihan.
4. Jangan menampilkan air tanah sebagai sungai bawah tanah, rongga besar berisi air, atau pipa.
5. Jangan menyamaratakan perilaku semua jalan dan atap.
6. Kata "cenderung" pada narasi harus tetap dijaga dalam visual.
7. Jangan menampilkan proses infiltrasi selama Beat R1–R4.
8. Jangan memperlihatkan jalur air yang menembus material tertutup pada contoh yang sedang digunakan.
9. Jangan menambahkan banjir, luapan ekstrem, atau kejadian dramatis yang tidak disebut narasi.
10. Jangan menambahkan fakta visual yang belum didukung narasi atau riset.

# 4. Standar Visual Final

- Semua visual final berupa animasi 3D penuh di Blender 5.3.1.
- Tidak menggunakan footage live-action.
- Tidak menggunakan foto sebagai visual final.
- Tidak menggunakan diagram datar.
- Tidak menggunakan billboard atau komposit 2.5D sebagai pengganti lingkungan 3D.
- Foto, peta, diagram, dan video nyata hanya digunakan sebagai referensi bentuk, komponen, dan mekanisme.
- Semua permukaan, objek, material, pencahayaan, kamera, dan animasi dibentuk dalam lingkungan 3D Blender.

# 5. Rencana Teknis Produksi

- Format: YouTube Shorts vertikal 9:16.
- Target Blender: 5.3.1.
- FPS: mengikuti konfigurasi produksi proyek.
- Durasi: mengikuti audio final.
- Frame range: ditentukan berdasarkan durasi audio × FPS dengan konvensi frame boundary yang konsisten.
- Audio tidak boleh dipotong agar cocok dengan durasi animasi.
- Render dilakukan per Shot atau rentang frame agar Shot yang gagal dapat diulang tanpa merender seluruh video.
- Gunakan sistem animasi deterministik untuk hujan, percikan, dan limpasan.
- Preview gerak wajib memeriksa frame awal, tengah, dan akhir.
- Periksa arah aliran air serta kontak air dengan permukaan.
- Periksa minimal tiga frame berurutan pada bagian hujan dan percikan untuk mengetahui kemungkinan flicker.

Jika audio belum tersedia, gunakan parameter durasi sementara yang mudah diubah dan tandai belum final.

# 6. Status Produksi

## SCENE 01 — HOOK

- [x] Konsep visual hook ditetapkan.
- [x] Tiga Beat H1–H3 dirancang.
- [x] Satu Shot kontinu tanpa cut ditetapkan.
- [x] Pilihan reveal sebagian ditetapkan.
- [x] Material dan atmosfer dirancang.
- [x] Batas faktual ditentukan.
- [ ] Konflik lintasan kamera H2 diselesaikan.
- [ ] Referensi/model 3D aktual diperiksa.
- [ ] Implementasi Blender 5.3.1.
- [ ] Preview gerak.
- [ ] QA visual dan kontinuitas.

## SCENE 02 — REVEAL

- [x] Konsep visual ditetapkan.
- [x] Empat Beat R1–R4 dirancang.
- [x] Urutan jalan → atap → close-up → cutaway ditetapkan.
- [x] Match cut arah gerak ditetapkan.
- [x] Material dan pencahayaan dirancang.
- [x] Referensi visual awal ditetapkan.
- [x] Batas faktual dan informasi yang ditahan ditentukan.
- [ ] Model 3D aktual diperiksa.
- [ ] Implementasi Blender 5.3.1.
- [ ] Preview gerak.
- [ ] QA visual dan kontinuitas.

## Status keseluruhan

- Rancangan HOOK: ditetapkan untuk tahap implementasi, dengan satu konflik lintasan kamera yang perlu dipastikan.
- Rancangan [REVEAL]: ditetapkan untuk tahap implementasi.
- Audio final: belum tersedia.
- Timestamp/frame timing: belum ditetapkan.
- Referensi/model 3D aktual: belum seluruhnya diperiksa.
- Preview gerak dan QA: belum dilakukan.
- Scope berikutnya: [ESKALASI] dan bagian setelahnya dibahas satu per satu.
