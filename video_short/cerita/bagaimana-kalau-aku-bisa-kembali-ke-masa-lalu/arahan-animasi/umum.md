# Arahan Animasi Umum — Bagaimana Kalau Aku Bisa Kembali ke Masa Lalu?

## 1. Gaya, Format, dan Kualitas
- Format: short (Shorts), vertikal 9:16.
- Resolusi final: 720×1280 (720p); 24 FPS.
- Animasi 3D, render Blender Cycles via Google Colab.
- Transisi antar scene halus; kecepatan animasi mengikuti ritme suara final per scene.
- Animasi realistis, terbaca, termotivasi narasi, dan menarik; hindari gerakan generik atau patah-patah.
- Skala dunia 1 unit = 1 meter; jarak pintu ±2 m dan tembok kanan ±30 cm mengikuti skala nyata.
- Timing per scene dihitung dari audio final, jeda, dan komponen lain; dasar timing disebutkan di scene.

## 2. Palet dan Pencahayaan
- Kenyataan: cerah, siang hari, soft light/ambient; kontrakan tanpa jendela.
- Imajinasi/masa lalu: cerah, soft/blur lembut, lingkaran cahaya tipis; tidak memudar.
- Transisi ke imajinasi: kesan menghayal, warna tetap cerah.
- Aksen: kuning muda untuk uang/tabungan; hijau untuk pertumbuhan.
- Perubahan palet atau cahaya untuk suasana; model, bentuk, dan material tidak berubah tanpa alasan.

## 3. Karakter dan Aset
| ID | Objek | Spesifikasi | Varian | Boleh berubah |
|---|---|---|---|---|
| TOKOH_PRIA | pria dewasa khas Indonesia | kaos polos, celana di atas lutut, rambut agak panjang | normal/imajinasi | palet/cahaya |
| HP | perangkat sederhana | mati, dipegang tangan kiri | mati/hidup | state |
| UANG_RP100K | 30 lembar Rp100.000 | total 3 juta, tanpa koin | jumlah/state | jumlah/state |
| KONTRAKAN | ruang kecil, tanpa jendela | layout dan dimensi tetap | kenyataan/imajinasi | suasana |
| LANTAI_UBIN | ubin kotak putih | permukaan rata, material keramik | - | - |
| EFFECT_IMAJINASI | efek halus | transparan, volume lemah | - | intensitas |
| BUBBLE_THINKING | gelembung berisi ikon | baju, celana, komponen motor | - | tampilan/tanda |

- Posisi relatif, tanpa koordinat; skala 1 unit = 1 meter.
- Aset sama memakai versi, aset library, dan seed yang sama di semua scene.
- Objek baru didefinisikan di scene dan dirujuk ke sini bila dipakai ulang.
- Ekspresi: penasaran, senang, serius, tenang sesuai adegan.

## 4. Tipografi dan Teks Layar
- Font sans-serif, mudah dibaca di ponsel vertikal.
- Maksimal 6 kata per layar; tidak menutupi wajah.
- Teks hanya bila ada di naskah atau aturan; jangan tambahkan informasi.

## 5. Audio dan Mixing
- Musik latar lemah, tidak mengganggu dialog.
- SFX sesuai aksi, misalnya kertas tulisan atau dompet dibuka.
- Selama transisi, mainkan SFX transisi seperti whoosh; TTS ditahan atau dijeda sampai transisi selesai.
- Saat narator bicara, musik/SFX/ambience tidak lebih keras; gunakan ducking.
- Saat narator jeda atau diam, level boleh disesuaikan.
- Jangan potong atau percepat audio narasi.

## 6. Kontinuitas
- Tokoh, pakaian, kontrakan, lantai, dan properti konsisten.
- Kontrakan: bentuk, laot, dan dimensi sama; yang berubah adalah suasana dan pencahayaan imajinasi, bukan arsitektur bangunan.
- Posisi duduk: tokoh duduk di lantai di samping meja rendah; meja tetap sebagai permukaan untuk uang, laptop, gelas, dan catatan.
- Uang: 30 lembar kertas Rp100.000, total 3 juta, tanpa koin; uang hanya berpindah, tidak muncul tambahan.
- Catat state awal dan akhir per scene; transisi sebutkan apa yang bertahan.
- Kamera boleh berubah; dunia dan objek tidak berubah hanya karena kamera bergerak.
- Perubahan yang diizinkan wajib punya alasan; perbedaan lain adalah inkonsistensi.
- Tidak menambahkan elemen visual di luar naskah.

## 7. Nama File, Folder, dan Notebook
- Frame: `<judul_konten>_<nomor_frame 4 digit>.png`, mulai 0000, tanpa celah atau duplikat.
- Folder: `<judul_konten>_bagian<angka>`; final: `<judul_konten>_final`.
- Setiap bagian render = notebook `.ipynb` terpisah; finalisasi = notebook terpisah.
- Tentukan total durasi dulu, lalu bagi 4 bagian; sisa frame diberikan ke bagian terakhir.

## 8. Status dan Belum Ditentukan
- Status keseluruhan: draf; audit kontinuitas dan timing masih terbuka.
- Belum ditentukan: area meja minum/dapur kecil di scene-09; warna baju/celana; penuaan; keterampilan/pengeluaran mendadak spesifik; durasi 60 detik vs 252 kata narasi.
- Pemilik: pengguna; langkah: konfirmasi di `task.md` sebelum scene terkait diubah.
