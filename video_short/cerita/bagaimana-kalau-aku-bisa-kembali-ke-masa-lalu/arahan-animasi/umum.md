# Arahan Animasi Umum — Bagaimana Kalau Aku Bisa Kembali ke Masa Lalu?

## 1. Cara pakai

- `umum.md` adalah sumber definisi utama untuk karakter, pose/state, aset yang dipakai ulang, aturan kontinuitas, dan format global.
- Scene memanggil ID variabel, bukan menulis ulang definisi yang sama. Scene tetap memuat kutipan naskah, aksi, shot/kamera, dan timing.
- Satu ID satu makna. Variasi memakai ID varian atau state, bukan ID baru untuk setiap kondisi.
- Jika tidak yakin dua hal sama atau berbeda, jangan disatukan; buat varian eksplisit atau tanyakan.
- Perubahan definisi di sini, lalu periksa scene yang terdampak. Perubahan lokal satu scene boleh ditulis di scene dengan catatan “perbedaan lokal” dan alasannya.
- Objek yang dipakai ulang didefinisikan di sini; objek sekali pakai didefinisikan di scene.
- Status file: draf. Audit kontinuitas dan timing masih terbuka.

## 2. Gaya, format, dan kualitas

- Format: short (Shorts), vertikal 9:16.
- Resolusi final: 720×1280 (720p); 24 FPS.
- Animasi 3D, render Blender Cycles via Google Colab.
- Transisi antar scene halus; kecepatan animasi mengikuti ritme suara final per scene.
- Animasi realistis, terbaca, termotivasi narasi, dan menarik; hindari gerakan generik atau patah-patah.
- Skala dunia 1 unit = 1 meter; jarak pintu ±2 m dan tembok kanan ±30 cm mengikuti skala nyata.
- Timing per scene dihitung dari audio final, jeda, dan komponen lain; dasar timing disebutkan di scene.

## 3. Indeks variabel

| ID | Nama | Kategori | Status |
|---|---|---|---|
| `TOKOH_PRIA` | Tokoh pria utama | Karakter | Draf |
| `POSISI_DUDUK_SILA` | Posisi duduk sila | Pose/state | Draf |
| `POSISI_BERDIRI` | Posisi berdiri | Pose/state | Draf; detail perlu diisi |
| `HP` | Ponsel | Aset | Draf |
| `UANG_RP100K` | Set 30 lembar Rp100.000 | Uang | Draf |
| `KONTRAKAN` | Ruang utama | Ruangan | Draf |
| `LANTAI_UBIN` | Lantai ubin | Lantai | Draf |
| `CAHAYA_KENYATAAN` | Aturan cahaya kenyataan | Cahaya | Draf |
| `CAHAYA_IMAJINASI` | Aturan cahaya imajinasi | Cahaya | Draf |
| `EFFECT_IMAJINASI` | Efek imajinasi | Efek | Draf |
| `BUBBLE_THINKING` | Gelembung pikiran | Efek | Draf |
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

## 4. Karakter, pose, dan aset

Posisi relatif, tanpa koordinat; skala dunia 1 unit = 1 meter. Aset sama memakai versi, aset library, dan seed yang sama di semua scene.

### 4.1 Karakter dan pose

| ID | Definisi | Tetap | Boleh berubah / state |
|---|---|---|---|
| `TOKOH_PRIA` | Pria dewasa berkulit khas Indonesia; kaos polos, celana di atas lutut, rambut agak panjang tidak melebihi leher | Model, pakaian dasar, rambut, kulit | Palet/cahaya imajinasi; tidak berubah bentuk/model untuk duduk/berdiri |
| `POSISI_DUDUK_SILA` | Kaki kiri sila, lutut kanan naik, sikut tangan kanan tampak, beberapa jari tangan kanan di kening kanan di perbatasan rambut | Pose duduk sila | Detail tangan dan ekspresi per shot; wajah agak ke atas di scene-01 |
| `POSISI_BERDIRI` | Posisi berdiri | Posisi berdiri | Detail kaki/tangan masih perlu diisi; nyatakan posisi akhir per shot |

Ekspresi umum: penasaran, senang, serius, tenang sesuai adegan. Ekspresi spesifik per shot tetap di scene.

### 4.2 Ruangan, lantai, dan cahaya

| ID | Definisi | Tetap | Boleh berubah / state |
|---|---|---|---|
| `KONTRAKAN` | Ruang kecil tanpa jendela; pintu kiri sekitar 2 m; tembok kanan sekitar 30 cm | Bentuk, luas, dimensi, posisi pintu | Suasana dan pencahayaan kenyataan/imajinasi, bukan arsitektur. Varian warna dinding, misalnya merah, hanya jika ada alasan dan didefinisikan sebagai ID terpisah. |
| `LANTAI_UBIN` | Ubin kotak putih, permukaan rata, material keramik | Warna dan bentuk ubin, permukaan | - |
| `CAHAYA_KENYATAAN` | Siang hari, cerah, soft light/ambient, tanpa jendela | Kondisi dasar | Intensitas boleh berubah halus |
| `CAHAYA_IMAJINASI` | Cerah, soft/blur lembut, lingkaran cahaya tipis, tidak memudar | Kesan imajinasi | Intensitas dan efek boleh berubah; jangan memudar |

### 4.3 Uang dan properti

| ID | Definisi | Tetap | Boleh berubah / state |
|---|---|---|---|
| `HP` | Perangkat sederhana, mati, dipegang tangan kiri | Perangkat sederhana | Mati/hidup; posisi tangan atau meja sesuai state |
| `UANG_RP100K` | Satu set 30 lembar kertas Rp100.000, total 3 juta, tanpa koin dan tanpa angka terbaca | Jumlah 30 lembar, nilai, tanpa koin | State: tangan, meja, amplop, kotak, atau dompet; tidak ada tambahan |
| `EFFECT_IMAJINASI` | Efek halus, transparan, volume lemah | Kesan efek | Intensitas |
| `BUBBLE_THINKING` | Gelembung berisi ikon baju, celana, komponen motor | Ikon | Tampilan dan tanda; silang merah lalu hilang sesuai adegan |
| `MEJA_RENDAH` | Meja kayu rendah, permukaan rata, di samping tokoh | Tinggi, bentuk, posisi | Permukaan untuk uang, laptop, gelas, dan catatan |
| `AMPLOP_KEBUTUHAN` | Amplop kertas untuk kebutuhan | Bahan dan ukuran dasar | Posisi kiri; isi uang sesuai state |
| `AMPLOP_TABUNGAN` | Amplop kertas untuk tabungan | Bahan dan ukuran dasar | Posisi tengah; isi uang sesuai state |
| `AMPLOP_LAIN` | Amplop kertas untuk keperluan lain | Bahan dan ukuran dasar | Posisi kanan; kebutuhan masih perlu konfirmasi |
| `KOTAK_TABUNGAN` | Wadah tabungan | Bentuk dan warna dasar | Isi dan state uang; kepadatan visual harus konsisten dengan aturan 30 lembar |
| `LAPTOP_BELANJA` | Laptop netral, layar aplikasi belanja abstrak | Netral, tanpa logo atau angka | Aplikasi dan state buka-tutup |
| `DOMPET_SEDERHANA` | Dompet sederhana, sedikit usang, tanpa angka terbaca | Bentuk dan warna dasar | Isi uang/kartu; keberadaan kartu perlu konfirmasi |
| `CATATAN_PENGELUARAN` | Buku catatan sederhana, tulisan pendek tanpa angka terbaca | Bentuk dan warna dasar | Terbuka atau ditutup; status sama dengan scene-05 perlu konfirmasi |
| `GELAS_PEMAKAI` | Gelas kaca transparan sederhana | Bentuk dan warna dasar | Mana yang dipakai dan dari mana ia datang perlu konfirmasi |
| `KALENDER` | Kalender dinding | Bentuk dan posisi dasar | Halaman dan waktu berubah; kalender tidak diganti yang baru |
| `PULPEN` | Pulpen sederhana | Bentuk dan warna dasar | - |

## 5. Palet dan aksen

- Kenyataan: cerah, siang hari, soft light/ambient; kontrakan tanpa jendela.
- Imajinasi/masa lalu: cerah, soft/blur lembut, lingkaran cahaya tipis; tidak memudar.
- Transisi ke imajinasi: kesan menghayal, warna tetap cerah.
- Aksen: kuning muda untuk uang/tabungan; hijau untuk pertumbuhan.
- Perubahan palet atau cahaya untuk suasana; model, bentuk, dan material tidak berubah tanpa alasan.
- Varian warna dinding, misalnya merah, belum diputuskan; bila dipakai, definisikan sebagai ID varian terpisah, bukan mengubah `KONTRAKAN`.

## 6. Tipografi dan teks layar

- Font sans-serif, mudah dibaca di ponsel vertikal.
- Maksimal 6 kata per layar; tidak menutupi wajah.
- Teks hanya bila ada di naskah atau aturan; jangan tambahkan informasi.

## 7. Audio dan mixing

- Musik latar lemah, tidak mengganggu dialog.
- SFX sesuai aksi, misalnya kertas tulisan atau dompet dibuka.
- Selama transisi, mainkan SFX transisi seperti whoosh; TTS (text-to-speech) ditahan atau dijeda sampai transisi selesai.
- Saat narator bicara, musik/SFX/ambience tidak lebih keras; gunakan ducking.
- Saat narator jeda atau diam, level boleh disesuaikan.
- Jangan potong atau percepat audio narasi.

## 8. Kontinuitas

- Tokoh, pakaian, kontrakan, lantai, dan properti konsisten.
- Kontrakan: bentuk, luas, dan dimensi sama; yang berubah adalah suasana dan pencahayaan imajinasi, bukan arsitektur bangunan.
- Posisi duduk: tokoh duduk di lantai di samping meja rendah; meja tetap sebagai permukaan untuk uang, laptop, gelas, dan catatan.
- Pose duduk dan berdiri adalah state berbeda; identitas tokoh tetap.
- Uang: 30 lembar kertas Rp100.000, total 3 juta, tanpa koin; uang hanya berpindah, tidak muncul tambahan.
- Catat state awal dan akhir per scene; transisi sebutkan apa yang bertahan.
- Kamera boleh berubah; dunia dan objek tidak berubah hanya karena kamera bergerak.
- Perubahan yang diizinkan wajib punya alasan; perbedaan lain adalah inkonsistensi.
- Tidak menambahkan elemen visual di luar naskah.

## 9. Nama file, folder, dan notebook

- Frame: `<judul_konten>_<nomor_frame 4 digit>.png`, mulai 0000, tanpa celah atau duplikat.
- Folder: `<judul_konten>_bagian<angka>`; final: `<judul_konten>_final`.
- Setiap bagian render = notebook `.ipynb` terpisah; finalisasi = notebook terpisah.
- Tentukan total durasi dulu, lalu bagi 4 bagian; sisa frame diberikan ke bagian terakhir.

## 10. Status, belum ditentukan, dan riwayat

- Status keseluruhan: draf; audit kontinuitas dan timing masih terbuka.
- Belum ditentukan: area meja minum/dapur kecil di scene-09; warna baju/celana; penuaan; keterampilan/pengeluaran mendadak spesifik; durasi 60 detik vs 252 kata narasi.
- Perlu konfirmasi aset: amplop ketiga untuk keperluan lain; rak; lampu meja; kartu di dalam dompet; status catatan di scene-05; detail minuman dan area minum di scene-09.
- Pemilik: pengguna; langkah: konfirmasi di `task.md` sebelum scene terkait diubah.
- Riwayat: revisi struktur; menambahkan indeks variabel dan entri pose/aset; keputusan produksi yang ada dipertahankan; tidak ada perubahan naskah.
