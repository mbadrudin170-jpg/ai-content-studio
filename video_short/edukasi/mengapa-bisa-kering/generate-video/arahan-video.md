# Arahan Video — Mengapa Bisa Kering

## Status dokumen

- Scope aktif: **HOOK dan [REVEAL]**. [ESKALASI] dan setelahnya belum dikembangkan.
- Format: YouTube Shorts vertikal 9:16.
- Standar visual final: animasi 3D penuh di Blender 5.3.1.
- Narasi master: `../naskah.md`; kutipan hook dan [REVEAL] harus dipertahankan verbatim.
- Batas faktual: `../riset-sumber.md`.
- Arahan gerak dan audio (musik, ambience, SFX, sinkronisasi, mixing) ditentukan dalam `arahan-video.md` sendiri.
- Audio final belum tersedia. Gunakan jangkar frasa, bukan timestamp atau frame timing presisi.
- Semua model dan lingkungan pada bagian hook dan [REVEAL] merupakan rekonstruksi ilustratif 3D, bukan dokumentasi sumur, jalan, atap, atau kondisi geologi lokasi tertentu.

## Rancangan Hook

### Kutipan narasi

> Hujan deras, tapi sumur masih kering. Kok bisa?

### Tujuan dan pertanyaan visual

Membangun kontras yang langsung terbaca: hujan deras sedang membasahi lingkungan, tetapi dasar sumur tetap tidak memiliki air yang dapat dijangkau. Penonton harus memahami keanehan itu sebelum memperoleh penjelasan ilmiahnya.

**Ide visual utama:** satu gerakan kamera sinematik yang berkesinambungan dari lingkungan hujan, mendekati bibir sumur, turun ke dalam sumur, lalu bergerak keluar melalui bukaan cutaway untuk memperlihatkan sebagian kecil tanah di sekeliling sumur.

### Informasi yang boleh dan tidak boleh diperlihatkan

**Boleh diperlihatkan:**

- Hujan deras yang tampak jelas melalui tetesan, percikan, dan permukaan tanah basah.
- Sumur dengan dinding tanah liat yang sama sebagai objek utama dari awal hingga akhir hook.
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
|------|----------------------|------------------------------|----------------|--------------|
| H1 — Kontras hujan | "Hujan deras" | Frame pertama sudah memperlihatkan halaman/tanah basah, hujan deras, dan satu sumur dengan dinding tanah liat yang jelas terbaca. Kamera rendah dalam sudut tiga perempat; sumur menjadi focal point. | Tetesan hujan jatuh vertikal dengan sedikit pengaruh angin. Percikan kecil muncul saat mengenai permukaan. Air permukaan mengalir mengikuti kemiringan tanah menjauhi/menyusuri area sumur. Lingkungan dan konstruksi sumur tetap. | Kamera mulai mendekat ketika frasa beralih menuju "tapi sumur masih kering". |
| H2 — Sumur tetap kering | "tapi sumur masih kering" | Bibir sumur memenuhi frame, lalu bagian dalam sumur terlihat semakin jelas. | Kamera melakukan push-in terarah menuju mulut sumur, melewati bibir tanah liat, lalu turun di sumbu sumur. Dinding sumur tetap diam. Dasar sumur terlihat kering, tanpa air yang dapat dijangkau dan tanpa genangan. Hujan tetap terlihat samar di atas lubang, bukan berubah menjadi aliran air yang memenuhi sumur. | Kamera mencapai posisi rendah dekat dasar sumur saat pertanyaan "Kok bisa?" dimulai. |
| H3 — Reveal sebagian | "Kok bisa?" | Kamera bergerak keluar dari sudut dalam sumur ke sudut samping. Sebagian dinding tanah terbuka sebagai cutaway geometri 3D; sumur dan lapisan tanah dangkal tampak dalam satu komposisi. | Kamera melakukan gerakan pull-back dan sedikit arc ke samping melalui ruang cutaway yang memang terbuka pada geometri scene. Jangan membuat kamera menembus mesh tanah padat. Reveal dibatasi pada dinding sumur dan tanah dangkal; bagian lebih dalam tetap berada di luar frame/tertutup. Tahan komposisi setelah hubungan sumur dengan tanah terbaca. | Akhiri pada komposisi yang dapat diteruskan dengan membuka penampang lebih luas pada adegan penjelasan pertama. |

## Spesifikasi aksi dan kamera

### H1 — Frame pembuka hujan

- **Frame pertama:** aksi hujan sudah berlangsung; tidak ada fade-in kosong, logo, judul, atau gerakan kamera mencari objek.
- **Langit harus terbaca sebagai ruang terbuka:** tampilkan bagian langit di atas lingkungan dengan perspektif luar ruang dan kedalaman atmosfer alami; jangan membuat bidang langit vertikal, backdrop studio, atau permukaan polos yang terlihat seperti dinding.
- **Subjek utama:** satu sumur dengan dinding tanah liat. Bentuk mulut, bibir, dinding, dan orientasinya harus tetap sama pada seluruh hook. Dinding sumur terbuat dari tanah liat dengan tekstur kasar dan warna coklat kehitaman-keabu-abuan, tidak beton. Bibir sumur harus bulat sempurna dan tidak boleh terpotong tepi frame selama kamera mendekat; biarkan seluruh lingkaran mulut sumur terbaca dari ujung kiri hingga ujung kanan frame.
- **Lingkungan:** tanah/halaman basah dengan kemiringan yang cukup terbaca untuk menunjukkan limpasan permukaan. Detail lingkungan hanya mendukung skala dan kedalaman.
- **Gerak:** hujan dan percikan bergerak; air permukaan mengalir mengikuti geometri. Sumur, tanah, dan elemen bangunan tetap.
- **Kamera:** low three-quarter wide/medium-wide, perspektif natural. Mulai push-in saat frasa hook mengarah pada kontras sumur.
- **Larangan:** jangan membuat badai ekstrem, banjir, kilat, atau debris dramatis yang tidak disebut narasi.

### H2 — Turun ke dalam sumur

- Kamera menjaga mulut sumur tetap menjadi pusat komposisi ketika mendekat. Bibir sumur harus tetap bulat utuh dan tidak terpotong tepi frame di seluruh gerak push-in.
- Saat kamera menghadap ke atas mulut sumur, tampilkan mulut sumur dalam kondisi gelap; detail dalam shaft belum terlihat.
- Saat kamera mulai turun ke dalam sumur, cahaya perlahan menembus shaft sumur dari mulut menuju bawah.
- Semakin dalam kamera turun, semakin terang bagian dasar sumur terlihat hingga dasar kering secara penuh terbaca.
- Lintasan masuk melalui ruang terbuka sumur; kamera tidak memotong atau menembus dinding tanah liat.
- Kamera turun dengan gerak terkendali pada sumbu sumur. Perubahan perspektif dinding harus membuat kedalaman terbaca, bukan menimbulkan kesan sumur tanpa batas.
- Saat kamera naik dari dasar sumur ke atas, pandangan kamera tetap lurus kedepan; jangan memiringkan kamera ke atas atau ke bawah selama gerak naik berlangsung.
- Setelah kamera berada di atas, putar kamera untuk menghadap ke bawah, lalu kamera turun meluncur ke bawah melalui bukaan sumur.
- Dasar sumur memiliki permukaan kering yang terbaca melalui tekstur tanah liat dan tidak memiliki refleksi air atau genangan.
- Dasar sumur menyatu dengan dinding tanah liat tanpa spasi, celah, atau pemisahan antar sisi dasar dengan dinding; transisi permukaan dasar ke dinding harus halus dan kontinu dalam satu geometri.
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

1. Posisi Awal (Low Three-Quarter View, Beat H1): Kamera berada di posisi rendah di atas tanah basah (sekitar Z = 0.4 m), menyorot sumur dan langit mendung di belakangnya.
2. Mendekat & Naik Melewati Bibir Sumur (Push-In & Rise Above Rim, Akhir H1 → Awal H2): Kamera meluncur maju sekaligus naik ke atas melampaui ketinggian bibir sumur (misalnya jika tinggi bibir sumur Z = 0.8 m, kamera naik hingga Z = 1.3–1.5 m tepat di atas pusat lubang).
3. Menghadap Tegak Lurus ke Bawah (Tilt Down / Look Into Shaft, Awal H2): Tepat di atas mulut sumur, kamera menunduk menghadap lurus ke bawah (top-down view ke dalam lubang), menampilkan bibir sumur sebagai lingkaran utuh di pinggir bingkai dan bagian dalam lubang yang masih gelap.
4. Meluncur Turun ke Dasar Sumur (Descend to Bottom, Tengah H2): Kamera meluncur turun vertikal tepat di sumbu tengah lubang sumur (X = 0, Y = 0), perlahan menyingkap dinding tanah liat dan dasar sumur kering hingga berhenti dekat dasar (misalnya Z = -2.2 m dari kedalaman 3.0 m).
5. Mundur Keluar Lewat Bukaan Cutaway (Pull-Back Through Cutaway, Awal H3): Dari dekat dasar sumur, kamera bergerak mundur menyamping keluar melewati ruang irisan cutaway yang sudah terbuka.
6. Bergeser Melengkung ke Samping (Arc, Tengah H3): Di luar sisi samping sumur, kamera bergerak melengkung sedikit untuk membingkai sumur berdampingan dengan lapisan tanah dangkal.
7. Berhenti Sejenak (Hold, Akhir H3): Kamera diam di posisi akhir untuk menahan komposisi sebelum masuk ke adegan penjelasan berikutnya.

Poin Teknis Penting di Blender Saat Kamera Menunduk Tegak Lurus (Tahap 3):

• Hindari Gimbal Lock / Putaran Aneh pada Track To: Saat kamera berada tepat di sumbu tengah sumur (X = 0, Y = 0) dan menunduk tegak lurus (90° ke bawah), constraint Track To standar kadang berputar mendadak jika posisi kamera dan Target Empty berada pada koordinat X dan Y yang sama persis.
• Solusinya: Beri sedikit selisih koordinat sangat kecil pada Target Empty (misalnya kamera di X = 0.0, Y = -0.02 dan Target Empty di X = 0.0, Y = 0.02), atau atur sumbu Up pada Track To ke arah Y agar kamera menunduk mulus tanpa berputar di tempat.

Gerakan harus halus dan terarah. Hindari orbit penuh, shake, zoom mendadak, atau perpindahan kamera yang membuat orientasi ruang membingungkan. Bila lintasan kontinu tidak dapat diwujudkan tanpa menembus geometri, ubah desain bukaan cutaway—jangan menyelesaikan masalah dengan kamera menembus objek padat.

## Spesifikasi Material per Scene (Hook)

### H1 — Tanah Basah Luar Sumur
- **Tanah liat basah (dinding sumur dan tepi mulut):** Base Color #8F4838, Roughness 0.40–0.50, Bump/Voronoi Strength 0.45–0.6 untuk tekstur butiran kasar. Tidak ada refleksi seperti kaca.
- **Tanah halaman basah (luar sumur):** Base Color campuran #8F4838 dan #B57060, Roughness 0.30–0.45, bump halus untuk menunjukkan gundukan tanah.
- **Permukaan air limpasan tipis (genangan):** Base Color #DFB9B0 hingga #C7998E (air lumpur kemerahan pucat), Roughness 0.02–0.05 (sangat rendah untuk memantulkan langit mendung), tanpa Normal/Bump (rata sempurna).
- **Tepi lumpur basah (batas air-genangan):** Base Color #632A1E, Roughness 0.35–0.45.
- **Masker genangan:** Noise Texture Scale 4.0, Detail 5.0, Roughness 0.55 + Color Ramp hitam di 0.42 dan putih di 0.52 sebagai faktor campuran antara tanah dan air melalui Mix Shader.

### H2 — Dinding Sumur dan Dasar Kering
- **Dinding tanah liat dalam sumur:** Base Color #8F4838 hingga #632A1E (gradasi gelap ke dalam shaft), Roughness 0.45–0.55, tanpa refleksi air.
- **Dasar sumur kering:** Base Color #8F4838, Roughness 0.50–0.60, tekstur tanah liat kasar tanpa genangan atau refleksi air. Transisi halus ke dinding tanpa celah atau pemisahan.

### H3 — Cutaway Tanah Dangkal dan Sisi Luar Sumur
- **Tanah dangkal konseptual (cutaway):** Base Color campuran #8F4838 dan #B57060, Roughness 0.40–0.50, volume 3D dengan ketebalan nyata (bukan bidang gambar 2D).
- **Sisi luar dinding sumur:** Sama dengan H1 tanah liat basah.
- **Geometri cutaway:** Volume 3D dengan ketebalan, batas geometri tidak boleh ditutup oleh bidang datar 2D sebagai pengganti volume.

## Aset dan konstruksi 3D

- Satu model sumur dengan dinding tanah liat dengan origin, skala, orientasi, dan identitas tetap.
- Lingkungan halaman/tanah dengan geometri kemiringan yang mendukung limpasan.
- Geometri cutaway tanah dangkal dengan volume dan ketebalan nyata.
- Material tanah liat, tanah, dan permukaan basah yang dibedakan melalui roughness, bump, refleksi, serta kontak cahaya.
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
- Pertahankan detail pada tanah liat dan tanah; hindari frame terlalu gelap.
- Bagian dalam sumur memiliki gradasi cahaya alami dari mulut menuju dasar, tetapi dasar tetap terbaca.
- Hindari volumetric tebal, glare berlebihan, glow, atau color grade bencana.
- Material basah harus tampak basah, tetapi jangan membuat seluruh permukaan seperti kaca.

## Audio dan timing

- Narasi master tetap: "Hujan deras, tapi sumur masih kering. Kok bisa?"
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
- Rancangan [REVEAL]: ditetapkan untuk tahap implementasi.
- Scope berikutnya: implementasi kode hook dan [REVEAL] sesuai rancangan masing-masing; adegan [ESKALASI] dan setelahnya dibahas satu per satu.

## Rancangan [REVEAL]

### Kutipan narasi

> Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah.

### Tujuan dan informasi visual

Menunjukkan bahwa hujan yang mengenai permukaan tertutup seperti jalan beraspal dan atap miring dapat menjadi limpasan yang bergerak di atas permukaan menuju bagian lebih rendah atau saluran pembuangan. Penonton harus melihat air tetap berada di atas permukaan dan bergerak mengikuti kemiringannya.

**Ide visual utama:** dua contoh permukaan tertutup—jalan dan atap—diperlihatkan melalui close-up 3D yang mengikuti arah aliran air. Keduanya dihubungkan dengan match cut berdasarkan arah gerak, bukan seolah-olah air yang sama berpindah secara fisik dari jalan ke atap. Bagian akhir memakai cutaway dangkal pada contoh permukaan jalan tertutup untuk memperjelas bahwa air mengalir di atasnya, tanpa membuka proses infiltrasi yang menjadi penjelasan berikutnya.

**Batas makna:** narasi menggunakan kata "cenderung". Visual hanya memakai contoh permukaan tertutup/tersegel yang sesuai; jangan menyiratkan bahwa semua jalan, atap, atau permukaan selalu memiliki perilaku identik. Jangan menampilkan air meresap melalui permukaan yang sedang dijadikan contoh, tetapi jangan pula membuat klaim bahwa semua air hujan di setiap kondisi tidak mungkin meresap.

### Urutan visual dan sinkronisasi narasi

Audio final belum tersedia. Gunakan pemicu frasa berikut, bukan timestamp atau frame timing presisi.

| Beat | Kutipan/pemicu narasi | Visual yang dilihat penonton | Aksi dan gerak | Titik keluar |
|------|----------------------|------------------------------|----------------|--------------|
| R1 — Limpasan di jalan | "Kalau hujan jatuh di jalan" | Close-up rendah permukaan jalan beraspal saat hujan. Kamera melihat tekstur aspal basah, garis kemiringan jalan, dan tepi trotoar/kerb sebagai acuan arah. | Tetesan hujan menghantam aspal dan membuat riak/percikan kecil. Lapisan air tipis berkumpul menjadi aliran dangkal yang bergerak mengikuti kemiringan permukaan menuju tepi jalan. Aspal dan kerb tetap diam. Hindari genangan besar atau banjir. | Saat narasi menyebut "atau atap", arah aliran diagonal menjadi dasar match cut. |
| R2 — Limpasan di atap | "atau atap" | Match cut ke bidang atap miring dengan genteng atau penutup atap yang tersusun jelas. Arah aliran air pada layar mempertahankan arah gerak visual R1. | Hujan mengenai bidang atap. Air mengalir di atas permukaan penutup atap mengikuti kemiringan menuju lisplang/talang. Aliran dapat terbagi menjadi beberapa alur kecil mengikuti bentuk permukaan; air tidak bergerak menembus genteng atau masuk ke rongga atap. | Kamera mendekat ke salah satu alur air ketika narator melanjutkan "airnya cenderung mengalir di permukaan". |
| R3 — Air tetap di atas permukaan | "airnya cenderung mengalir di permukaan" | Macro/close-up sangat rendah yang memperlihatkan lapisan air tipis di atas permukaan jalan atau atap. Tekstur material tetap tampak melalui air. | Kamera tracking sejajar permukaan mengikuti aliran. Aliran memperlihatkan perubahan kecepatan kecil karena kemiringan dan kontur, tetapi arahnya konsisten menuju bagian lebih rendah. Air tidak melompat, mengalir menanjak, atau berpindah tanpa sebab. | Pada frasa "bukan meresap ke tanah", kamera mulai membuka konteks permukaan melalui reveal geometri. |
| R4 — Penegasan limpasan, bukan infiltrasi | "bukan meresap ke tanah" | Cutaway 3D dangkal pada contoh jalan tertutup: lapisan permukaan jalan, lapisan pendukung tepat di bawahnya, dan sedikit tanah di bawah/tepinya. Aliran air terlihat berada di atas permukaan jalan dan bergerak menyamping menuju tepi. | Kamera pull-back/arc kecil untuk memperlihatkan hubungan air dengan permukaan. Jangan membuat jalur air menembus aspal, jangan menampilkan panah infiltrasi, pori tanah berisi air, muka air tanah, akuifer, atau aliran bawah tanah. Tahan komposisi setelah permukaan dan arah limpasan terbaca. | Akhiri dengan aliran di permukaan yang bergerak keluar frame menuju tepi. Adegan [ESKALASI] dapat membuka proses air yang benar-benar meresap hanya saat frasa berikutnya mulai diucapkan. |

### Spesifikasi aksi dan kamera

#### R1 — Jalan basah

- Mulai dengan jalan sudah basah dan hujan sudah berlangsung; jangan membuka dengan permukaan kering lalu menunggu hujan.
- Gunakan permukaan aspal tertutup dengan tekstur butiran halus, variasi roughness, dan pantulan basah yang terkendali. Jangan membuatnya seperti kaca.
- Tampilkan kemiringan jalan yang cukup untuk menjelaskan arah limpasan. Air bergerak sebagai lapisan tipis dan alur dangkal, bukan sebagai gelombang besar.
- Tetesan hujan dan percikan mengikuti skala permukaan; percikan hanya muncul di titik kontak.
- Kamera berada sangat rendah dalam sudut tiga perempat, kemudian tracking pendek mengikuti aliran menuju kerb.
- Kerb/trotoar menjadi acuan spasial. Jangan menambahkan kendaraan atau orang yang mengalihkan fokus.

#### R2 — Atap miring (bagian rumah)

- Gunakan satu bidang atap miring dengan genteng Plentong Bulat, profil Gelombang S (S-Profile / Spanish S-tile), warna terakota matte (merah bata–oranye kecokelatan) tanpa glazur atau kilap.
- Efek belang gelap alami pada beberapa bagian genteng akibat weathered terracotta (cuaca dan kelembapan).
- Air mengikuti kemiringan atap dan detail permukaannya menuju cekungan genteng, lalu ke talang/tepi atap. Aliran air langsung ke cekungan, tidak merembes ke samping. Hindari aliran yang melawan gravitasi atau menembus material.
- Match cut mempertahankan arah gerak air pada layar dari R1 ke R2. Ini adalah perbandingan dua contoh, bukan perpindahan fisik satu tetes air yang sama.
- Kamera mengikuti aliran dari bagian atas bidang atap menuju tepi, dengan kemiringan kamera yang membuat bentuk atap mudah dipahami.
- Jangan membuat talang tersumbat, air meluap ekstrem, atau pancuran besar yang tidak disebut narasi.

#### R3 — Close-up aliran permukaan

- Pilih satu permukaan yang sudah diperlihatkan pada R1 atau R2; jangan membuat jenis material baru tanpa alasan.
- Tampilkan air sebagai film tipis dan beberapa alur kecil yang menyatu/berpisah secara wajar mengikuti permukaan.
- Gunakan tracking sejajar permukaan dengan fokus pada bidang kontak air dan material.
- Hindari depth of field terlalu sempit sehingga arah aliran atau tekstur permukaan hilang.
- Air harus tetap tampak berada di atas material, dengan refleksi dan highlight yang cukup untuk membaca geraknya.

#### R4 — Cutaway penegasan

- Buat potongan geometri 3D dengan volume dan ketebalan nyata, bukan bidang gambar 2D.
- Tampilkan hanya struktur dangkal contoh jalan tertutup: lapisan permukaan, lapisan pendukung langsung di bawahnya, dan sedikit tanah konseptual.
- Air tetap berada di sisi atas permukaan dan bergerak lateral menuju tepi. Jangan membuat animasi air masuk melalui retakan atau pori.
- Bagian bawah penampang tidak diperluas menjadi profil geologi; muka air tanah dan akuifer tetap ditahan.
- Kamera pull-back dan arc kecil secukupnya agar hubungan permukaan dan lapisan di bawahnya terbaca. Tidak perlu orbit penuh.
- Akhiri dengan aliran yang masih bergerak keluar frame sehingga adegan berikutnya dapat meneruskan perhatian menuju air yang benar-benar meresap.

## Spesifikasi Material per Scene ([REVEAL])

### R1 — Jalan Basah dan Limpasan
- **Aspal jalan tertutup:** Base Color coklat abu-abu gelap, Roughness 0.50–0.65, bump halus untuk tekstur butiran aspal. Jangan membuatnya seperti kaca.
- **Air limpaan tipis di permukaan jalan:** Base Color #DFB9B0 hingga #C7998E, Roughness 0.02–0.05, tanpa Normal/Bump (rata sempurna). Memantulkan langit mendung secara halus.
- **Kerb/trotoar:** Base Color abu-abu kehitaman, Roughness 0.60–0.70.

### R2 — Atap Miring dan Genteng
- **Genteng Plentong Bulat / Profil Gelombang S:** Base Color terakota matte (merah bata–oranye kecokelatan), Roughness 0.45–0.55, tanpa glazur atau kilap berlebihan. Efek belang gelap alami pada sebagian permukaan.
- **Air di atas permukaan atap:** Base Color #DFB9B0, Roughness 0.03, rata sempurna, mengikuti kemiringan atap tanpa merembes ke dalam material.

### R3 — Close-up Aliran Permukaan
- **Permukaan air tipis (jalan atau atap):** Sama dengan R1/R2 air limpaan—Base Color #DFB9B0, Roughness 0.02–0.05. Fokus pada bidang kontak air dengan material di bawahnya.
- **Tekstur material dasar tetap terbaca melalui air**, air tidak menyelimuti seluruh permukaan hingga tidak terlihat tekstur.

### R4 — Cutaway Jalan dan Lapisan Pendukung
- **Lapisan permukaan jalan:** Base Color coklat abu-abu aspal, Roughness 0.50–0.65.
- **Lapisan pendukung di bawah jalan:** Base Color abu-abu kehitaman, Roughness 0.55–0.65.
- **Tanah konseptual di tepian:** Base Color #8F4838, Roughness 0.45–0.55.
- **Air di atas permukaan:** Base Color #DFB9B0, Roughness 0.02–0.05, tetap berada di sisi atas permukaan, tidak menembus lapisan bawah.

### Transisi dan kesinambungan

- Dari hook ke R1: gunakan hard cut yang disengaja pada awal kutipan [REVEAL]. Pertahankan karakter hujan, palet atmosfer, dan kualitas material basah dari adegan sebelumnya, tetapi pindahkan fokus dari sumur ke permukaan jalan.
- R1 ke R2: match cut arah gerak aliran dan komposisi diagonal. Nyatakan sebagai pergantian contoh visual, bukan perpindahan fisik air yang sama.
- R2 ke R3: cut-in/close-up mengikuti aliran yang sudah terlihat; pertahankan arah screen direction.
- R3 ke R4: reveal geometri dangkal ketika frasa "bukan meresap ke tanah" terdengar. Perubahan skala harus membantu menjelaskan posisi air di atas permukaan, bukan membuka mekanisme bagian berikutnya.
- Transisi ke [ESKALASI]: pertahankan arah aliran menuju tepi sebagai titik sambung. Penampang tanah yang lebih luas dan proses infiltrasi baru boleh diperlihatkan saat narator mulai menyebut "Air yang meresap pun...".

### Aset dan konstruksi 3D

- Satu segmen jalan beraspal tertutup dengan kemiringan, kerb/trotoar, dan tepi limpasan.
- Satu segmen atap miring dengan penutup atap berulang, lisplang, dan talang sederhana.
- Geometri permukaan air berupa mesh/curve/instancing deterministik yang mengikuti permukaan jalan dan atap.
- Sistem hujan 3D dengan seed tetap; jumlah dan ukuran tetesan disesuaikan agar terbaca pada output vertikal.
- Percikan kecil pada titik kontak hujan dan permukaan, dengan arah serta gravitasi yang masuk akal.
- Cutaway dangkal 3D untuk contoh jalan tertutup, terpisah dari geometri jalan utuh agar mudah dikontrol.
- Koleksi scene terpisah secara semantik: jalan/kerb, atap/talang, air permukaan, hujan/percikan, cutaway, kamera, lampu, dan helper.
- Utamakan gerak air prosedural/keyframe deterministik; jangan memakai simulasi fluida berat jika aliran yang diperlukan dapat ditampilkan dengan lebih stabil melalui geometri/driver.
- Semua visual final berupa geometri, material, pencahayaan, kamera, dan animasi 3D Blender 5.3.1.

### Cahaya, warna, dan atmosfer

- Pertahankan kesinambungan hujan dan karakter palet biru navy gelap dari hook, tetapi jangan sampai jalan, atap, dan aliran air kehilangan detail.
- Gunakan sidelight/backlight lembut untuk memperjelas tetesan dan lapisan air di atas permukaan.
- Material aspal harus memiliki roughness dan bump yang menunjukkan tekstur; wetness meningkatkan kilau secara selektif, bukan membuat seluruh permukaan reflektif seperti cermin.
- Material genteng/penutup atap memiliki roughness dan sambungan yang cukup jelas agar aliran air terlihat mengikuti bentuk permukaan.
- Jaga langit sebagai konteks; ruang visual utama tetap berada pada jalan, atap, dan aliran air.
- Gunakan volumetric tipis dan terbatas hanya jika membantu membaca hujan. Hindari kabut tebal, glare berlebihan, dan color grade bencana.

### Audio dan timing

- Kutipan narasi master tetap verbatim: "Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah."
- Audio final belum tersedia. Jangan mencantumkan timestamp, frame number, atau durasi presisi per beat.
- Pergantian R1–R4 mengikuti pemicu frasa pada tabel. Setelah audio final tersedia, sesuaikan panjang tiap gerak dan hold dengan ucapan aktual.
- Jangan memotong atau mempercepat narasi agar cocok dengan animasi.

### Referensi visual bentuk dan proses

Referensi berikut hanya untuk memeriksa bentuk limpasan di atas jalan dan atap. Gambar tidak boleh digunakan sebagai visual final; lisensi penggunaan ulang belum diperiksa.

- **Jalan — limpasan di atas permukaan keras:** [Stormwater Program Support — ERG](https://www.erg.com/project/stormwater-program-support). Foto memperlihatkan air melintasi permukaan jalan dan melewati tepi kerb. Cocok untuk arah aliran di permukaan; bukan acuan ukuran atau desain jalan tertentu.
- **Atap — air mengikuti bidang atap menuju talang:** [Wateroverlast — Vereniging Eigen Huis](https://www.eigenhuis.nl/huis-verbeteren/veilig-wonen/klimaatverandering/wateroverlast). Foto memperlihatkan hujan dan aliran air dari genteng ke talang. Cocok untuk hubungan bidang miring, tepi atap, dan talang; bukan spesifikasi konstruksi untuk semua atap.

### Batas faktual dan larangan produksi

- Rancangan jalan, atap, dan cutaway adalah rekonstruksi ilustratif, bukan dokumentasi lokasi tertentu.
- Fokus pada contoh permukaan tertutup/kedap yang sesuai dengan klaim riset K-02. Jangan menyamaratakan semua jalan atau atap.
- Jangan menggambarkan air mengalir menanjak, menembus material tertutup, atau menghilang tanpa jalur yang terlihat.
- Jangan menambahkan banjir, luapan ekstrem, saluran bawah tanah besar, pipa, sungai bawah tanah, muka air tanah, atau akuifer.
- Jangan menampilkan proses infiltrasi pada beat ini; proses tersebut menjadi isi [ESKALASI].
- Jangan menyimpulkan seluruh air hujan menjadi limpasan. Kata "cenderung" pada narasi harus tetap terjaga dalam visual dan staging.
- Jangan menggunakan footage live-action, foto, diagram datar, billboard, atau komposit 2.5D sebagai visual final.
- Semua visual final wajib berupa animasi 3D penuh di Blender 5.3.1.

### Rencana teknis produksi

- Format: YouTube Shorts vertikal 9:16.
- Target Blender: 5.3.1.
- FPS: mengikuti konfigurasi produksi proyek; jangan menetapkan timing shot final sebelum audio diperiksa.
- Durasi/frame range: mengikuti audio final. Saat audio belum tersedia, gunakan parameter durasi sementara yang mudah diubah dan tandai belum final.
- Render: render per shot/rentang agar shot yang gagal dapat diulang tanpa merender keseluruhan adegan.
- Preview gerak: periksa frame awal, tengah, akhir, arah aliran, kontak air dengan permukaan, serta minimal tiga frame berurutan pada hujan/percikan untuk memeriksa flicker.

### Status rancangan [REVEAL]

- Rancangan visual: ditetapkan untuk tahap implementasi.
- Urutan: jalan → atap → close-up aliran permukaan → cutaway dangkal penegasan.
- Transisi: hard cut termotivasi dari hook; match cut arah aliran dari jalan ke atap; cut-in; reveal geometri.
- Audio final: belum tersedia.
- Timestamp/frame timing: belum ditetapkan.
- Referensi/model 3D aktual: foto referensi awal telah ditinjau; model 3D aktual belum diperiksa.
- Preview gerak dan QA: belum dilakukan.
- Batas ke [ESKALASI]: infiltrasi dan profil bawah tanah tetap ditahan sampai frasa berikutnya dimulai.
