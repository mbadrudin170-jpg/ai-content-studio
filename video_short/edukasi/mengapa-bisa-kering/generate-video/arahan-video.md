# Arahan Video — Mengapa Bisa Kering

## Status dokumen

- Scope aktif: **HOOK saja**. Adegan setelah hook belum dikembangkan dalam dokumen ini.
- Format: YouTube Shorts vertikal 9:16.
- Standar visual final: animasi 3D penuh di Blender 5.3.1.
- Narasi master: `../naskah.md`; kutipan hook di bawah harus dipertahankan verbatim.
- Batas faktual: `../riset-sumber.md`.
- Arahan gerak dan audio: `arahan-animasi.md` (perlu disinkronkan pada tahap animasi berikutnya).
- Audio final belum tersedia. Gunakan jangkar frasa, bukan timestamp atau frame timing presisi.
- Semua model dan lingkungan pada bagian hook merupakan rekonstruksi ilustratif 3D, bukan dokumentasi sumur tertentu atau kondisi geologi lokasi tertentu.

## Rancangan Hook

### Kutipan narasi

> Hujan deras, tapi sumur masih kering. Kok bisa?

### Tujuan dan pertanyaan visual

Membangun kontras yang langsung terbaca: hujan deras sedang membasahi lingkungan, tetapi dasar sumur tetap tidak memiliki air yang dapat dijangkau. Penonton harus memahami keanehan itu sebelum memperoleh penjelasan ilmiahnya.

**Ide visual utama:** satu gerakan kamera sinematik yang berkesinambungan dari lingkungan hujan, mendekati bibir sumur, turun ke dalam sumur, lalu bergerak keluar melalui bukaan cutaway untuk memperlihatkan sebagian kecil tanah di sekeliling sumur.

### Informasi yang boleh dan tidak boleh diperlihatkan

**Boleh diperlihatkan:**
- Hujan deras yang tampak jelas melalui tetesan, percikan, dan permukaan tanah basah.
- Sumur beton yang sama sebagai objek utama dari awal hingga akhir hook.
- Bagian dalam sumur yang kering dan dasar yang tidak memiliki genangan.
- Penampang geometri 3D terbatas di sekitar sumur: dinding sumur dan lapisan tanah dangkal secara konseptual.
- Perbedaan antara lingkungan permukaan yang basah dan bagian dalam sumur yang kering.

**Harus ditahan untuk bagian isi:**
- Posisi muka air tanah.
- Zona penyimpan air tanah/akuifer secara lengkap.
- Jalur infiltrasi dan pergerakan air melalui pori atau rekahan.
- Perbandingan kecepatan pengisian dan pengambilan air.
- Kesimpulan penyebab sumur kering.

Jangan memperlihatkan seluruh penampang bawah tanah, jangan menampilkan sungai atau pipa air besar di bawah tanah, dan jangan memberi kesan bahwa semua air hujan otomatis masuk atau tidak pernah masuk ke sumur.

## Urutan visual dan sinkronisasi narasi

Tidak ada timestamp karena audio final belum diperiksa. Perubahan visual mengikuti pemicu kutipan yang disebutkan.

| Beat | Kutipan/pemicu narasi | Visual yang dilihat penonton | Aksi dan gerak | Titik keluar |
|---|---|---|---|---|
| H1 — Kontras hujan | “Hujan deras” | Frame pertama sudah memperlihatkan halaman/tanah basah, hujan deras, dan satu sumur beton yang jelas terbaca. Kamera rendah dalam sudut tiga perempat; sumur menjadi focal point. | Tetesan hujan jatuh vertikal dengan sedikit pengaruh angin. Percikan kecil muncul saat mengenai permukaan. Air permukaan mengalir mengikuti kemiringan tanah menjauhi/menyusuri area sumur. Lingkungan dan konstruksi sumur tetap. | Kamera mulai mendekat ketika frasa beralih menuju “tapi sumur masih kering”. |
| H2 — Sumur tetap kering | “tapi sumur masih kering” | Bibir sumur memenuhi frame, lalu bagian dalam sumur terlihat semakin jelas. | Kamera melakukan push-in terarah menuju mulut sumur, melewati bibir beton, lalu turun di sumbu sumur. Dinding sumur tetap diam. Dasar sumur terlihat kering, tanpa air yang dapat dijangkau dan tanpa genangan. Hujan tetap terlihat samar di atas lubang, bukan berubah menjadi aliran air yang memenuhi sumur. | Kamera mencapai posisi rendah dekat dasar sumur saat pertanyaan “Kok bisa?” dimulai. |
| H3 — Reveal sebagian | “Kok bisa?” | Kamera bergerak keluar dari sudut dalam sumur ke sudut samping. Sebagian dinding tanah terbuka sebagai cutaway geometri 3D; sumur dan lapisan tanah dangkal tampak dalam satu komposisi. | Kamera melakukan gerakan pull-back dan sedikit arc ke samping melalui ruang cutaway yang memang terbuka pada geometri scene. Jangan membuat kamera menembus mesh tanah padat. Reveal dibatasi pada dinding sumur dan tanah dangkal; bagian lebih dalam tetap berada di luar frame/tertutup. Tahan komposisi setelah hubungan sumur dengan tanah terbaca. | Akhiri pada komposisi yang dapat diteruskan dengan membuka penampang lebih luas pada adegan penjelasan pertama. |

## Spesifikasi aksi dan kamera

### H1 — Frame pembuka hujan

- **Frame pertama:** aksi hujan sudah berlangsung; tidak ada fade-in kosong, logo, judul, atau gerakan kamera mencari objek.
- **Langit harus terbaca sebagai ruang terbuka:** tampilkan bagian langit di atas lingkungan dengan perspektif luar ruang dan kedalaman atmosfer alami; jangan membuat bidang langit vertikal, backdrop studio, atau permukaan polos yang terlihat seperti dinding.
- **Subjek utama:** satu sumur beton. Bentuk mulut, bibir, dinding, dan orientasinya harus tetap sama pada seluruh hook.
- **Lingkungan:** tanah/halaman basah dengan kemiringan yang cukup terbaca untuk menunjukkan limpasan permukaan. Detail lingkungan hanya mendukung skala dan kedalaman.
- **Gerak:** hujan dan percikan bergerak; air permukaan mengalir mengikuti geometri. Sumur, tanah, dan elemen bangunan tetap.
- **Kamera:** low three-quarter wide/medium-wide, perspektif natural. Mulai push-in saat frasa hook mengarah pada kontras sumur.
- **Larangan:** jangan membuat badai ekstrem, banjir, kilat, atau debris dramatis yang tidak disebut narasi.

### H2 — Turun ke dalam sumur

- Kamera menjaga mulut sumur tetap menjadi pusat komposisi ketika mendekat.
- Lintasan masuk melalui ruang terbuka sumur; kamera tidak memotong atau menembus dinding beton.
- Kamera turun dengan gerak terkendali pada sumbu sumur. Perubahan perspektif dinding harus membuat kedalaman terbaca, bukan menimbulkan kesan sumur tanpa batas.
- Dasar sumur memiliki permukaan kering yang terbaca melalui tekstur tanah/beton dan tidak memiliki refleksi air atau genangan.
- Cahaya dari mulut sumur menjadi sumber arah utama; bagian dasar tetap cukup terang agar kondisi kering terlihat.
- Tetesan hujan tidak perlu disimulasikan masuk ke shaft. Jangan memberi klaim bahwa tidak ada satu tetes pun dapat masuk ke sumur pada kondisi nyata.

### H3 — Reveal sebagian melalui cutaway

- Gerakan kamera berlanjut tanpa hard cut dari posisi dekat dasar sumur.
- Gunakan geometri cutaway 3D yang sejak awal menyediakan bukaan/rute kamera. Kamera tidak boleh melewati mesh padat secara tidak masuk akal.
- Kamera pull-back dan bergerak ke samping sampai sisi luar sumur serta lapisan tanah dangkal terlihat.
- Hanya bagian dangkal yang terlihat. Jangan memperlihatkan garis muka air tanah atau zona akuifer.
- Sisakan bagian bawah penampang tertutup, berada di luar frame, atau terpotong oleh batas geometri; jangan menggunakan bidang gambar 2D sebagai pengganti volume.
- Reveal berakhir dengan hold singkat agar penonton sempat memahami kontras permukaan basah dan sumur kering.

## Gerakan kamera kontinu

**Keputusan kamera:** seluruh hook memakai satu lintasan kamera kontinu tanpa cut antarbeat.

Urutan lintasan:
1. Low three-quarter view pada lingkungan hujan.
2. Push-in menuju bibir sumur.
3. Descend melalui bukaan sumur hingga dekat dasar.
4. Pull-back melalui bukaan cutaway yang telah dirancang pada geometri scene.
5. Arc kecil ke samping untuk menampilkan sumur dan sebagian tanah dangkal.
6. Hold pada frame akhir.

Gerakan harus halus dan terarah. Hindari orbit penuh, shake, zoom mendadak, atau perpindahan kamera yang membuat orientasi ruang membingungkan. Bila lintasan kontinu tidak dapat diwujudkan tanpa menembus geometri, ubah desain bukaan cutaway—jangan menyelesaikan masalah dengan kamera menembus objek padat.

## Aset dan konstruksi 3D

- Satu model sumur beton dengan origin, skala, orientasi, dan identitas tetap.
- Lingkungan halaman/tanah dengan geometri kemiringan yang mendukung limpasan.
- Geometri cutaway tanah dangkal dengan volume dan ketebalan nyata.
- Material beton, tanah, dan permukaan basah yang dibedakan melalui roughness, bump, refleksi, serta kontak cahaya.
- Sistem hujan 3D deterministik untuk konsistensi antar-frame.
- Percikan dan aliran permukaan dibuat sebagai efek 3D ringan yang mengikuti permukaan.
- Koleksi scene dipisah secara semantik: sumur, tanah/lingkungan, air permukaan, hujan, kamera, lampu, dan helper.
- Foto/diagram nyata hanya sebagai referensi bentuk dan konstruksi; tidak boleh masuk ke visual final.

## Cahaya, warna, dan atmosfer

- Langit menggambarkan ruang luar yang terbuka dan luas, bukan bidang vertikal di belakang sumur. Gunakan horizon alami dan kedalaman atmosfer; jangan memakai backdrop studio, plane tegak, atau awan yang tersusun seperti dinding.
- Warna dasar langit biru navy sangat gelap mendekati hitam (`#0B1B33`), dengan bayangan awan biru hampir hitam (`#060B14`). Hindari hitam polos, abu-abu rata, dan biru cerah.
- Awan badai berupa massa awan 3D organik yang berlapis dan memiliki volume, skala, serta jarak berbeda. Bidang yang menerima cahaya dapat memakai biru gelap (`#172A43`), dengan tepi awan terpisah halus (`#243C5A`) dan pantulan atmosfer dingin terbatas (`#314B68`). Palet adalah titik awal; jaga gradasi dan detail setelah pengaturan exposure.
- Komposisi H1 memperlihatkan langit berada di atas lingkungan secara alami. Langit tetap menjadi konteks atmosfer, tidak mengambil ruang berlebihan atau mengalahkan sumur sebagai focal point.
- Gunakan backlight atau sidelight secukupnya agar volume awan dan partikel hujan terbaca tanpa membentuk rim light berlebihan.
- Pertahankan detail pada beton dan tanah; hindari frame terlalu gelap.
- Bagian dalam sumur memiliki gradasi cahaya alami dari mulut menuju dasar, tetapi dasar tetap terbaca.
- Hindari volumetric tebal, glare berlebihan, glow, atau color grade bencana.
- Material basah harus tampak basah, tetapi jangan membuat seluruh permukaan seperti kaca.

## Audio dan timing

- Narasi master tetap: “Hujan deras, tapi sumur masih kering. Kok bisa?”
- Audio final belum tersedia; jangan mencantumkan timestamp, durasi tiap beat, frame number, atau sinkronisasi presisi.
- Ambience hujan berada di luar/sekitar sumur dan dapat berkurang secara natural ketika kamera turun ke bagian dalam.
- Musik latar mengikuti konsep audio proyek dan tidak boleh menutupi kata pertama.
- Jangan menambahkan suara gemericik bawah tanah atau SFX yang menyiratkan aliran air di akuifer.
- Setelah audio final tersedia, sesuaikan panjang lintasan kamera dan hold berdasarkan ucapan aktual; jangan memotong atau mempercepat narasi.

## Transisi ke adegan berikutnya

Frame akhir hook memperlihatkan sumur dan hanya sebagian lapisan tanah dangkal. Adegan isi dapat meneruskan arah kamera yang sama dengan memperlebar penampang secara bertahap ketika narator mulai mengatakan:

> Karena air hujan yang jatuh tidak otomatis masuk ke cadangan air tanah.

Jangan membuka jalur infiltrasi, posisi muka air, atau seluruh akuifer sebelum kalimat penjelasan tersebut dimulai.

## Batas faktual dan larangan produksi

- Penampang tanah adalah ilustrasi konseptual, bukan rekonstruksi geologi lokasi atau sumur tertentu.
- Jangan memberi ukuran kedalaman, jenis batuan, atau posisi akuifer yang tidak didukung data.
- Jangan menyiratkan semua sumur kering disebabkan pemompaan berlebihan.
- Jangan menunjukkan air tanah sebagai sungai bawah tanah, rongga besar berisi air, atau pipa.
- Jangan menambahkan fakta visual yang belum disebut narasi.
- Jangan menggunakan footage live-action, foto, diagram datar, billboard, atau komposit 2.5D sebagai visual final.
- Semua visual final berupa geometri, material, pencahayaan, kamera, dan animasi 3D Blender 5.3.1.

## Status produksi

- Rancangan hook: ditetapkan untuk tahap implementasi.
- Pilihan reveal: **A — reveal sebagian**.
- Kamera: **satu gerakan kontinu tanpa cut**.
- Audio final: belum tersedia.
- Timestamp/frame timing: belum ditetapkan.
- Referensi/model 3D aktual: belum diperiksa.
- Preview gerak dan QA: belum dilakukan.
- Scope berikutnya: implementasi kode hook sesuai rancangan ini; adegan body dibahas satu per satu setelah hook selesai.


[REVEAL]

Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah.
