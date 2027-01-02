# Arahan Animasi Umum — Bagaimana Kalau Aku Bisa Kembali ke Masa Lalu?

## 1. Cara Pakai

- `umum.md` adalah sumber definisi utama untuk karakter, pose/state, aset yang dipakai ulang, aturan kontinuitas, dan format global.
- Scene memanggil ID variabel, bukan menulis ulang definisi yang sama. Scene tetap memuat kutipan naskah, aksi, shot/kamera, dan timing.
- Satu ID satu makna. Variasi memakai ID varian atau state, bukan ID baru untuk setiap kondisi.
- Jika tidak yakin dua hal sama atau berbeda, jangan disatukan. Buat varian eksplisit atau tanyakan.
- Perubahan definisi dilakukan di sini, lalu periksa scene yang terdampak. Perubahan lokal satu scene boleh ditulis di scene dengan catatan "perbedaan lokal" dan alasannya.
- Objek yang dipakai ulang didefinisikan di sini. Objek sekali pakai didefinisikan di scene.
- Status file: draf diperbarui (gaya *Stylized 3D Character* murni bawaan Blender). Audit kontinuitas dan timing masih terbuka.

## 2. Gaya, Format, dan Kualitas

### 2.1 Format dan Resolusi

- **Format:** Short (YouTube Shorts), vertikal `9:16`.
- **Resolusi review/pratinjau cepat:** `360 × 640`, minimal 64 samples.
- **Resolusi final:** `720 × 1280` (720p), 24 FPS, minimal 128 samples.

### 2.2 Mesin dan Gaya Visual

- Animasi 3D bergaya **Stylized 3D Character (vinyl toy / clay-style 3D)**.
- Seluruh pemodelan menggunakan 100% fitur bawaan Blender (`bpy` / `bmesh`).
- Tidak menggunakan addon atau plugin eksternal, termasuk MPFB2.

### 2.3 Pengaturan Render Cycles (Wajib)

- Aktifkan akselerasi GPU (`OPTIX` atau `CUDA`) melalui `cycles.preferences` dengan `scene.cycles.device = "GPU"`.
- Gunakan CPU hanya sebagai fallback jika GPU tidak tersedia.
- Wajib mengaktifkan `scene.cycles.use_denoising = True` agar hasil render bebas bintik (*noise*).
- Manajemen warna menggunakan `AgX` dengan look `AgX - Medium High Contrast`.

### 2.4 Aturan Pemodelan Karakter dan Properti

- **Dilarang** membuat karakter manusia dari tumpukan objek primitif terpisah (kapsul/bola yang tampak patah di sendi).
- Tubuh, lengan, dan kaki wajib dibentuk menyatu menggunakan **Skin Modifier / lofted mesh + Subdivision Surface (level 2–3) + Shade Smooth**, kemudian dipasangi **Armature** untuk pose tulang.
- Semua properti dan furnitur wajib memiliki tepi membulat halus menggunakan **Bevel Modifier**.
- Gunakan tekstur *matte* lembut dengan roughness `0.45–0.85`, kecuali kaca dan layar.

### 2.5 Transisi, Ritme, dan Skala

- Transisi antar-scene harus halus.
- Kecepatan animasi mengikuti ritme suara final per scene.
- Animasi harus terbaca, termotivasi oleh narasi, dan tidak patah-patah.
- Skala dunia: `1 unit = 1 meter`.
- Jarak pintu sekitar `2 m` dan tembok kanan sekitar `30 cm` mengikuti skala nyata.
- Timing dihitung berdasarkan audio final, jeda, dan komponen lain. Dasar timing harus disebutkan di scene.

## 3. Indeks Variabel

| ID | Nama | Kategori | Status |
|---|---|---|---|
| `TOKOH_PRIA` | Tokoh pria utama | Karakter | Diperbarui (Stylized 3D) |
| `POSISI_DUDUK_SILA` | Posisi duduk sila | Pose/state | Diperbarui (konflik dibersihkan) |
| `POSISI_BERDIRI` | Posisi berdiri | Pose/state | Draf; detail perlu diisi |
| `HP` | Ponsel | Aset | Diperbarui (Stylized 3D) |
| `UANG_RP100K` | Set 30 lembar Rp100.000 | Uang | Diperbarui (Stylized 3D) |
| `KONTRAKAN` | Ruang utama | Ruangan | Diperbarui (lengkap plafon/plint) |
| `LANTAI_UBIN` | Lantai ubin | Lantai | Diperbarui |
| `CAHAYA_KENYATAAN` | Aturan cahaya kenyataan | Cahaya | Diperbarui |
| `CAHAYA_IMAJINASI` | Aturan cahaya imajinasi | Cahaya | Diperbarui |
| `EFFECT_IMAJINASI` | Efek imajinasi | Efek | Diperbarui (Glare/Partikel) |
| `BUBBLE_THINKING` | Gelembung pikiran | Efek | Diperbarui (Stylized 3D) |
| `MEJA_RENDAH` | Meja rendah | Aset dipakai ulang | Draf; dari scene |
| `AMPLOP_KEBUTUHAN` | Amplop kebutuhan | Aset uang | Draf; dari scene |
| `AMPLOP_TABUNGAN` | Amplop tabungan | Aset uang | Draf; dari scene |
| `AMPLOP_LAIN` | Amplop keperluan lain | Aset uang | Belum ditetapkan |
| `KOTAK_TABUNGAN` | Kotak tabungan | Aset uang | Draf; dari scene |
| `LAPTOP_BELANJA` | Laptop belanja | Aset | Draf; dari scene |
| `DOMPET_SEDERHANA` | Dompet sederhana | Aset | Draf; dari scene |
| `CATATAN_PENGELUARAN` | Buku catatan pengeluaran | Aset | Draf; status perlu konfirmasi |
| `GELAS_PEMAKAI` | Gelas yang dipakai berulang | Aset | Draf; pemilihan perlu konfirmasi |
| `KALENDER` | Kalender dinding | Aset | Draf; dari scene |
| `PULPEN` | Pulpen sederhana | Aset | Draf; dari scene |

## 4. Karakter, Pose, dan Aset

Posisi relatif ditentukan tanpa koordinat. Skala dunia adalah `1 unit = 1 meter`.

Aset yang dipakai ulang disimpan dalam pustaka `.blend` induk atau dibangun menggunakan fungsi, parameter, dan *seed* yang sama persis di semua scene.

### 4.1 Karakter dan Pose

| ID | Definisi | Tetap | Boleh Berubah / State |
|---|---|---|---|
| `TOKOH_PRIA` | Karakter bergaya **Stylized 3D Cartoon (vinyl toy / clay-style 3D)** murni bawaan Blender, dengan perbandingan kepala sekitar `1 : 4.5` terhadap tinggi tubuh. Pria dewasa berkulit sawo matang khas Indonesia. Material kulit menggunakan Principled BSDF dengan Subsurface Weight `0.12` dan Roughness `0.55` agar menghasilkan tampilan matte alami. Memiliki mata kartun ekspresif dengan catchlight, alis dan mulut berbentuk kurva 3D ekspresif, serta rambut hitam bervolume dari pahatan mesh/kurva halus dengan poni rapi. Mengenakan kaus polos biru keabuan dan celana pendek abu-abu gelap di atas lutut, dengan ketebalan menggunakan Solidify dan lipatan rapi. | Proporsi kartun, wajah, rambut, warna kulit, desain kaus dan celana pendek. | Ekspresi wajah (alis, mata, mulut) dan pose tulang (Armature) sesuai adegan. |
| `POSISI_DUDUK_SILA` | Pinggul menapak penuh di lantai (`Z = 0`). Kaki kiri dilipat sila rata menyentuh lantai, lutut kanan ditekuk naik dengan telapak kaki kanan menapak lantai. Siku tangan kanan bertumpu wajar di lutut kanan. Ujung jari telunjuk dan jari tengah tangan kanan menyentuh pelipis kanan secara rileks di perbatasan rambut. Tangan kiri memegang `HP` di pangkuan. | Struktur pose duduk dengan kaki kiri dilipat sila, lutut kanan naik, dan tangan kanan di pelipis. | Detail ekspresi wajah, kemiringan kepala (agak mendongak menerawang di `scene-01`), dan genggaman jari. |
| `POSISI_BERDIRI` | Posisi berdiri tegak santai dengan kedua telapak kaki menapak penuh di lantai (`Z = 0`). | Posisi berdiri menapak lantai. | Detail posisi kaki, gerakan tangan, dan ekspresi per shot. |

**Ekspresi umum:** penasaran, menerawang, antusias/senang, serius, dan tenang sesuai adegan.

Ekspresi spesifik per shot ditulis di file scene.

### 4.2 Ruangan, Lantai, dan Cahaya

| ID | Definisi | Tetap | Boleh Berubah / State |
|---|---|---|---|
| `KONTRAKAN` | Ruang kontrakan sederhana bergaya Stylized 3D tanpa jendela. Memiliki dinding putih hangat bertekstur cat halus, plafon/langit-langit putih di ketinggian sekitar `2.8–3.0 m`, dan plint lantai (baseboard) tipis. Pintu kayu berada di sisi kiri, berjarak sekitar `2 m` dari tokoh. Tembok kanan berjarak sekitar `30 cm` dari bahu kanan tokoh. | Bentuk, luas, dimensi, plafon, plint lantai, dan posisi pintu. | Suasana pencahayaan kenyataan/imajinasi, bukan arsitektur. Varian warna dinding hanya jika didefinisikan sebagai ID terpisah. |
| `LANTAI_UBIN` | Lantai keramik kotak putih bersih dengan garis nat tipis dan pantulan lembut (roughness sekitar `0.22–0.25`). | Ukuran kotak keramik, warna putih bersih, dan ketinggian permukaan `Z = 0`. | Pantulan cahaya sekitar. |
| `CAHAYA_KENYATAAN` | Suasana siang hari dalam ruang tanpa jendela. Pencahayaan tiga titik (Key, Fill, dan Ceiling Bounce menggunakan AREA light lembut) sehingga ruangan dan plafon tampak terang merata. | Kondisi pencahayaan lembut dan merata. | Intensitas boleh berubah halus antar-scene. |
| `CAHAYA_IMAJINASI` | Pencahayaan cerah dan lembut dengan palet hangat-cerah tanpa bergeser menjadi gelap atau abu-abu. | Kesan imajinasi cerah. | Intensitas cahaya aksen. |

### 4.3 Uang dan Properti (Standar Stylized 3D)

Seluruh properti di bawah dibuat menggunakan fitur bawaan Blender (`bpy`/`bmesh`) dengan **Bevel Modifier** halus dan tekstur matte lembut.

| ID | Definisi | Tetap | Boleh Berubah / State |
|---|---|---|---|
| `HP` | Ponsel pintar hitam sederhana bertepi membulat (bevel) dengan layar mati (roughness `0.25`). Dipegang santai oleh tangan kiri di pangkuan tokoh. | Bentuk, ukuran, warna hitam, dan layar mati. | Posisi genggaman sesuai pose tokoh. |
| `UANG_RP100K` | Satu set 30 lembar kertas uang Rp100.000 berwarna merah muda stylized (total Rp3 juta), tanpa koin dan tanpa angka/teks mikro rumit. Dibuat berlapis tipis dengan sedikit variasi sudut agar tampak alami. | Jumlah 30 lembar, warna merah muda khas, tanpa koin. | State posisi: di tangan, meja, amplop, kotak tabungan, atau dompet. Tidak ada tambahan lembar. |
| `EFFECT_IMAJINASI` | Sebaran partikel cahaya kecil emisif berwarna biru muda lembut di sekitar tokoh. Diproses melalui Compositor Glare (FOG_GLOW) untuk menghasilkan pendaran transparan halus, bukan objek kurva/lingkaran kawat padat. | Warna biru muda lembut dan sifat pendaran partikel tanpa garis kaku. | Kepadatan dan sebaran partikel sesuai intensitas lamunan. |
| `BUBBLE_THINKING` | Gelembung pikiran 3D membulat berwarna putih lembut, berisi ikon 3D timbul sederhana (baju, celana, komponen motor). | Bentuk gelembung dan tiga ikon utama. | Tampilan muncul/hilang dan tanda silang merah 3D sesuai adegan. |
| `MEJA_RENDAH` | Meja kayu rendah stylized bertepi bevel halus dengan permukaan rata, diletakkan di samping tokoh. | Tinggi, bentuk, material kayu matte, dan posisi. | Benda yang diletakkan di atasnya (uang, laptop, gelas, catatan). |
| `AMPLOP_KEBUTUHAN` | Amplop kertas stylized berketebalan tipis (Solidify) untuk pos kebutuhan. | Bahan kertas matte dan ukuran dasar. | Posisi kiri, ketebalan, dan isi uang sesuai state. |
| `AMPLOP_TABUNGAN` | Amplop kertas stylized berketebalan tipis (Solidify) untuk pos tabungan. | Bahan kertas matte dan ukuran dasar. | Posisi tengah, ketebalan, dan isi uang sesuai state. |
| `AMPLOP_LAIN` | Amplop kertas stylized berketebalan tipis (Solidify) untuk keperluan lain. | Bahan kertas matte dan ukuran dasar. | Posisi kanan. Label/kebutuhan masih perlu konfirmasi. |
| `KOTAK_TABUNGAN` | Wadah/kotak penyimpanan tabungan stylized dengan sudut membulat (bevel). | Bentuk dan warna dasar. | Kondisi buka/tutup dan isi uang, konsisten dengan aturan 30 lembar. |
| `LAPTOP_BELANJA` | Laptop stylized netral tanpa merek/angka. Layar menampilkan blok warna antarmuka toko daring abstrak. | Desain netral dan sudut membulat. | Sudut buka-tutup layar dan tampilan blok aplikasi. |
| `DOMPET_SEDERHANA` | Dompet lipat stylized bertekstur kulit matte sedikit usang, tanpa angka terbaca. | Bentuk dan warna dasar. | Kondisi terbuka/tertutup dan isi uang/kartu. |
| `CATATAN_PENGELUARAN` | Buku catatan sederhana stylized dengan garis tulisan abstrak pendek tanpa angka terbaca. | Bentuk dan warna dasar. | Terbuka atau ditutup. Status di scene-05 perlu konfirmasi. |
| `GELAS_PEMAKAI` | Gelas kaca transparan stylized (Transmission tinggi, roughness rendah, tepi bibir gelas membulat). | Bentuk dan ukuran dasar. | Isi minuman dan titik kemunculan perlu konfirmasi. |
| `KALENDER` | Kalender dinding stylized dengan blok tanggal abstrak tanpa teks rumit. | Bentuk dan posisi dasar di dinding. | Halaman/bulan yang ditampilkan berubah sesuai alur waktu. |
| `PULPEN` | Pulpen sederhana stylized berbentuk silinder halus dengan ujung tumpul rapi. | Bentuk dan warna dasar. | Posisi di meja atau dipegang tokoh. |

## 5. Palet dan Aksen

- **Kenyataan:** Cerah, siang hari, pencahayaan lembut merata. Kontrakan tanpa jendela dengan plafon putih cerah.
- **Imajinasi / Masa Lalu:** Cerah dan lembut, dengan pendaran partikel biru muda halus (Glare / FOG_GLOW). Warna dunia tetap cerah dan tidak memudar menjadi abu-abu.
- **Transisi ke Imajinasi:** Memberikan kesan melamun secara halus melalui kemunculan partikel cahaya. Palet warna tetap cerah.
- **Aksen warna:**
  - Kuning muda/emas lembut untuk sorotan tabungan.
  - Hijau lembut untuk pertumbuhan.
  - Merah muda untuk lembaran `UANG_RP100K`.
- **Konsistensi material:** Perubahan cahaya hanya digunakan untuk membangun suasana. Bentuk model dan material dasar tidak berubah tanpa alasan naratif.

## 6. Tipografi dan Teks Layar

- Gunakan font sans-serif bersih dan mudah dibaca di layar ponsel vertikal `9:16`.
- Maksimal enam kata per layar.
- Penempatan teks harus berada di area aman atas/bawah tanpa menutupi wajah tokoh.
- Teks layar hanya ditampilkan bila diminta oleh naskah atau aturan. Jangan menambahkan informasi di luar naskah.

## 7. Audio dan Mixing

- Musik latar lembut dengan volume rendah agar tidak mengganggu kejelasan suara narator.
- SFX harus sesuai dengan aksi visual, misalnya suara kertas uang, lipatan dompet, atau gesekan pulpen.
- Selama transisi ke/dari imajinasi, mainkan SFX transisi seperti whoosh atau soft riser.
- Audio narasi (TTS) dijeda hingga transisi selesai.
- Gunakan audio ducking saat narator berbicara.
- Level musik/SFX boleh naik secara halus saat jeda narasi.
- Jangan memotong atau mempercepat tempo audio narasi.

## 8. Kontinuitas

### 8.1 Konsistensi Aset Utama

`TOKOH_PRIA`, pakaian, `KONTRAKAN`, `LANTAI_UBIN`, dan properti berulang wajib menggunakan file `.blend` induk atau parameter/seed yang sama persis di setiap scene.

### 8.2 Kontinuitas Antar-Shot dalam Satu Scene

Shot lanjutan (misalnya `CAM_02`) wajib memuat ulang file `.blend` dari shot sebelumnya (`CAM_01`) dan hanya mengubah kamera serta ekspresi/aksi yang diminta naskah.

### 8.3 Kontinuitas Pose Duduk

`POSISI_DUDUK_SILA` harus mengikuti ketentuan berikut:

- Pinggul menapak penuh di lantai (`Z = 0`).
- Kaki kiri dilipat sila rata di lantai.
- Lutut kanan naik dengan telapak kaki kanan menapak lantai.
- Siku kanan bertumpu di lutut kanan.
- Ujung jari telunjuk dan jari tengah menyentuh pelipis kanan secara rileks.
- Tangan kiri memegang `HP` di pangkuan.

### 8.4 Kontinuitas Uang

`UANG_RP100K` selalu berjumlah 30 lembar (total Rp3 juta), tanpa koin.

Uang hanya boleh berpindah wadah/state tanpa pernah bertambah atau berkurang secara misterius.

### 8.5 Kontinuitas Kamera dan Dunia

- Kamera boleh berpindah sudut/jarak (Medium ke Close-Up).
- Posisi objek di ruangan tidak boleh bergeser hanya karena perpindahan kamera.

### 8.6 Batasan Elemen

Tidak boleh menambahkan objek dekoratif atau elemen visual di luar kebutuhan naskah.

## 9. Nama File, Folder, dan Notebook

### 9.1 Penamaan Frame

- Format utama: `<judul_konten>_<nomor_frame 4 digit>.png`.
- Format review: `SC<nomor_scene>_CAM_<nomor_cam>_FRAME_<4 digit>.png`.
- Penomoran dimulai dari `0000` atau `0001`, tanpa celah atau duplikat.

### 9.2 Penamaan Folder

- Folder bagian render: `<judul_konten>_bagian<angka>`.
- Folder hasil akhir: `<judul_konten>_final`.

### 9.3 Notebook

- Setiap bagian render menggunakan notebook `.ipynb` terpisah.
- Penggabungan audio-video final menggunakan notebook terpisah.

### 9.4 Pembagian Render

- Tentukan total durasi dari audio final terlebih dahulu.
- Bagi proses render menjadi empat bagian.
- Masukkan sisa frame ke bagian terakhir.

## 10. Status, Belum Ditentukan, dan Riwayat

### 10.1 Status Keseluruhan

Draf versi 2 (standar Stylized 3D murni Blender), siap digunakan sebagai acuan pembuatan skrip scene.

### 10.2 Hal yang Belum Ditentukan

- Area meja minum/dapur kecil di `scene-09`.
- Detail penuaan visual.
- Jenis pengeluaran mendadak yang spesifik.
- Durasi final per scene, menunggu audio TTS final.

### 10.3 Aset yang Perlu Konfirmasi

- Isi/label `AMPLOP_LAIN`.
- Keberadaan rak atau lampu meja tambahan.
- Kartu di dalam `DOMPET_SEDERHANA`.
- Status `CATATAN_PENGELUARAN` di `scene-05`.
- Jenis minuman dan asal `GELAS_PEMAKAI` di `scene-09`.

### 10.4 Riwayat Perubahan

- Menghapus ketergantungan addon MPFB2 dan menggantinya dengan standar Stylized 3D Character (vinyl toy / clay-style 3D) berbasis fitur bawaan Blender (Skin Modifier, Subdivision Surface, Bevel, Armature).
- Menyeragamkan definisi `POSISI_DUDUK_SILA` antara Bagian 4 dan Bagian 8, dengan menghapus konflik antara kaki menyilang rata dan lutut kanan naik.
- Menambahkan aturan wajib GPU Cycles, `use_denoising = True`, Color Management AgX, plafon ruangan, dan Compositor Glare untuk `EFFECT_IMAJINASI`.