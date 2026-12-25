# Riset Sumber — Cara Kerja Scanner Barcode

Topik: Bagaimana mesin kasir membaca garis-garis barcode  
Folder: `video_short/cara-kerja-scanner-barcode/`  
Tanggal pemeriksaan: 24 Desember 2026

## Klaim Faktual dan Status Verifikasi

| #   | Klaim                                                                                                                                                                             | Status        | Sumber Utama                                              | Bukti Spesifik                                                                                                                                                                     |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Barcode adalah pola garis hitam dan putih yang merepresentasikan data angka dan huruf.                                                                                            | Terverifikasi | finoo.id, explainthatstuff.com                            | Barcode merupakan representasi data dalam bentuk garis atau pola yang dapat dipindai menggunakan cahaya; setiap digit direpresentasikan oleh pola blok hitam dan putih.            |
| 2   | Barcode scanner memancarkan cahaya (laser atau LED) ke permukaan barcode.                                                                                                         | Terverifikasi | finoo.id, teknikelektronika.com, explainthatstuff.com     | Sumber cahaya umumnya berupa sinar laser atau diode LED yang berfungsi untuk menerangi kode barcode.                                                                               |
| 3   | Garis hitam menyerap lebih banyak cahaya, sedangkan garis putih memantulkan lebih banyak cahaya.                                                                                  | Terverifikasi | finoo.id, teknikelektronika.com, explainthatstuff.com     | Garis hitam pada barcode menyerap lebih banyak cahaya dibandingkan garis putah, sehingga tercipta perbedaan intensitas cahaya yang dipantulkan.                                    |
| 4   | Sensor (fotodioda atau fotodetektor/CCD) mendeteksi perubahan intensitas cahaya yang dipantulkan dan mengubahnya menjadi sinyal listrik.                                          | Terverifikasi | finoo.id, teknikelektronika.com, explainthatstuff.com     | Sensor berupa fotodioda atau fotodetektor yang peka terhadap perubahan intensitas cahaya; saat cahaya memantul, sensor mengukur intensitas dan mengubahnya menjadi sinyal listrik. |
| 5   | Prosesor atau dekoder menganalisis pola sinyal listrik dan mengubahnya menjadi data digital yang dapat dibaca komputer.                                                           | Terverifikasi | finoo.id, teknikelektronika.com, explainthatstuff.com     | Prosesor menganalisis pola cahaya yang diterima dari sensor, menguraikan kode, dan mengubahnya menjadi informasi yang dapat dibaca oleh komputer.                                  |
| 6   | Sistem kasir mencocokkan data barcode dengan database produk untuk menampilkan nama dan harga.                                                                                    | Terverifikasi | finoo.id, explainthatstuff.com                            | Barcode scanner mengakses informasi terkait barang seperti nama vendor, nama produk, harga; komputer program mencari data barcode dalam database.                                  |
| 7   | Tipe scanner umum meliputi laser, CCD, wand/pen, dan imager (kamera).                                                                                                             | Terverifikasi | explainthatstuff.com, finoo.id                            | Terdapat scanner laser, CCD (Charge Coupled Device), wand, dan imager yang menggunakan kamera untuk mengambil gambar barcode.                                                      |
| 8   | Akurasi pembacaan barcode sangat tinggi, salah satu kesalahan per ratusan ribu karakter yang dipindai.                                                                            | Terverifikasi | explainthatstuff.com                                      | Akurasi UPC bervariasi antara 1 kesalahan per 394.000 hingga 1 kesalahan per 800.000 karakter yang dipindai.                                                                       |
| 9   | Pembaca barcode pertama kali digunakan di swalayan pada 26 Juni 1974 di Troy, Ohio, Amerika Serikat.                                                                              | Terverifikasi | explainthatstuff.com                                      | Pada 26 Juni 1974, pembaca barcode pertama kali digunakan di Marsh's Supermarket, Troy, Ohio; pembelian pertama adalah 10 bungkus gigi Wrigley's.                                  |
| 10  | Mayoritas scanner barcode 1D (laser dan CCD) menggunakan cahaya merah dengan panjang gelombang sekitar 650–660 nm.                                                                | Terverifikasi | free-barcode.com, Scanbot SDK                             | Panjang gelombang laser merah biasanya sekitar 650 nm; pada wilayah merah sekitar 660 nm, kontras antara hitam dan putih sangat baik.                                              |
| 11  | Cahaya merah memberikan kontras maksimal antara garis hitam dan putih pada barcode.                                                                                               | Terverifikasi | free-barcode.com                                          | Tinta hitam menyerap cahaya merah dengan kuat, sedangkan kertas putih memantulkannya dengan kuat, sehingga kontras di wilayah merah sangat baik.                                   |
| 12  | LED merah dan laser dioda merah murah, efisien, dan andal, sehingga banyak digunakan pada scanner barcode.                                                                        | Terverifikasi | free-barcode.com                                          | Komponen LED merah dan laser dioda merah mudah didapat, efisien, dan dapat diintegrasikan dengan baik.                                                                             |
| 13  | Cahaya merah memiliki panjang gelombang lebih panjang, sehingga lebih mampu menembus debu, goresan, dan noda pada barcode.                                                        | Terverifikasi | Maverick Label                                            | Cahaya merah (rentang merah spektrum) lebih mampu menembus kotoran dan goresan dibandingkan cahaya biru atau UV.                                                                   |
| 14  | Cahaya merah relatif aman bagi mata manusia dibandingkan cahaya biru atau UV.                                                                                                     | Terverifikasi | Maverick Label                                            | Cahaya merah pada 650 nm relatif aman untuk mata, tidak seperti cahaya biru atau UV yang dapat merusak retina.                                                                     |
| 15  | Barcode yang dicetak dengan tinta merah, oranye, kuning, atau cokelat muda tidak terbaca oleh scanner merah karena warna-warna tersebut memantulkan cahaya merah seperti putih.   | Terverifikasi | GS1 US, Scanbot SDK, Maverick Label                       | Bar merah, oranye, kuning, dan cokelat muda memantulkan cahaya merah sehingga menjadi "tidak terlihat" oleh scanner.                                                               |
| 16  | Tidak semua scanner menggunakan cahaya merah: imager 2D (kamera) bisa menggunakan cahaya putih atau infrared.                                                                     | Terverifikasi | explainthatstuff.com, Maverick Label                      | Imager 2D menggunakan kamera untuk memotret barcode lalu menganalisisnya secara digital; beberapa model menggunakan cahaya putih atau infrared.                                    |
| 17  | Barcode EAN-13 terdiri dari 13 digit: kode negara (2–3 digit), kode produsen (4–5 digit), kode produk (5 digit), dan check digit (1 digit).                                       | Terverifikasi | karuvigal.com, barcode.onl, Zebra                         | Struktur EAN-13: digit 1–3 kode negara/wilayah, digit 4–7/8 kode produsen, digit 8–12 kode produk, digit 13 check digit.                                                           |
| 18  | Check digit (digit terakhir barcode) dihitung secara matematis dari 12 digit lainnya untuk mendeteksi kesalahan pemindaian.                                                       | Terverifikasi | upcdatabase.org, Honeywell, Wikipedia                     | Jika barcode dipindai secara keliru, check digit tidak cocok dan sistem menolak pembacaan.                                                                                         |
| 19  | Dua set garis tipis (guard bars) di awal, tengah, dan akhir barcode membantu scanner mendeteksi batas kode dan orientasinya.                                                      | Terverifikasi | explainthatstuff.com                                      | Guard bars menunjukkan di mana barcode dimulai dan berakhir, serta membantu scanner menentukan arah pembacaan.                                                                     |
| 20  | Setiap digit dalam barcode direpresentasikan oleh 7 blok berukuran sama yang diwarnai hitam atau putih.                                                                           | Terverifikasi | explainthatstuff.com                                      | Pola 7 blok per digit dirancang agar tidak bisa tertukar meskipun barcode dibalik.                                                                                                 |
| 21  | Scanner barcode menggunakan algoritma edge detection untuk membaca barcode yang buram, rusak, atau tergores.                                                                      | Terverifikasi | explainthatstuff.com, rakinda.com                         | Edge detection mencari perubahan kecerahan (gelap ke terang) untuk merekonstruksi pola barcode yang rusak.                                                                         |
| 22  | Scanner 1D linear mampu membaca hingga 200 scan per detik.                                                                                                                        | Terverifikasi | kiosbarcode.com                                           | Scanner class 1D linear mampu memproses 200 scan per detik.                                                                                                                        |
| 23  | Pemindaian barcode komersial pertama terjadi pada 26 Juni 1974 pukul 08:01 di Marsh Supermarket, Troy, Ohio. Produk pertama: 10 bungkus Wrigley's Juicy Fruit gum seharga 67 sen. | Terverifikasi | history.com, si.edu, homegrowngreat.com                   | Clyde Dawson, direktur riset Marsh Supermarket, memindai 10-pack Wrigley's Juicy Fruit gum pada pukul 08:01 pagi.                                                                  |
| 24  | Scanner 1D (laser/CCD) hanya bisa membaca barcode garis (1D) seperti EAN-13, UPC, dan Code 128; tidak bisa membaca QR code.                                                       | Terverifikasi | tera-digital.com, kanasolusi.co.id, barcodeonline.co.id   | Scanner 1D bekerja dengan menembakkan seberkas sinar laser merah (atau LED linear) melintasi seluruh lebar garis barcode; hanya bisa membaca pola garis searah.                    |
| 25  | Scanner 2D (area imager/kamera) bisa membaca keduanya: barcode 1D dan QR code (2D).                                                                                               | Terverifikasi | tera-digital.com, syncotek.com, kanasolusi.co.id          | Scanner 2D menggunakan kamera/image sensor untuk memotret pola dua dimensi, sehingga mampu membaca QR Code, Data Matrix, dan PDF417 selain barcode 1D.                             |
| 26  | Barcode ditemukan oleh Norman Joseph Woodland dan Bernard Silver pada tahun 1949 (dipatenkan 1952). Kode pertama berbentuk "Bull's Eye" (target).                                 | Terverifikasi | Wikipedia, decisionpt.com, intisari.grid.id               | Woodland dan Silver mengembangkan sistem kode batang pada 1949; paten US #2,612,944 diberikan 7 Oktober 1952.                                                                      |
| 27  | UPC (Universal Product Code) dikembangkan oleh George J. Laurer di IBM pada tahun 1971, menggantikan pola bull's eye dengan garis vertikal.                                       | Terverifikasi | gs1.org, Wikipedia                                        | George Laurer menyempurnakan desain barcode Woodland menjadi UPC dengan garis-garis vertikal yang lebih praktis untuk dicetak.                                                     |
| 28  | Scanner barcode komersial pertama dikembangkan oleh NCR (National Cash Register) bekerja sama dengan IBM, menggunakan teknologi laser.                                            | Terverifikasi | old.kiosbarcode.com, indotek.id                           | NCR dan IBM mengembangkan scanner laser pertama yang dipasang di Marsh Supermarket, Troy, Ohio pada 1974.                                                                          |
| 29  | Setelah scan, sistem POS mencari produk berdasarkan kode barcode di database, lalu menampilkan nama produk, harga, diskon (jika ada), stok, dan kategori di layar kasir.          | Terverifikasi | turboly.com, kasirpintar.co.id, stoq.cloud, sadigit.co.id | Sistem POS secara otomatis menarik informasi produk dari database setelah barcode dipindai; semua informasi muncul dalam hitungan detik.                                           |
| 30  | Barcode berfungsi sebagai "identitas digital" produk — tanpa data produk yang terdaftar di database, scan tidak akan mengenali barang.                                            | Terverifikasi | kasirpintar.co.id, old.kiosbarcode.com                    | Database produk harus berisi kode barcode, nama, harga, satuan, dan stok; tanpa entri ini, scan tidak akan mengenali barang.                                                       |
| 31  | Produk sejenis (merk, ukuran, varian sama) memiliki barcode yang sama karena kode produsen dan kode produk identik.                                                               | Terverifikasi | SQLServerCentral, GoodUPC, Wikipedia                      | Barcode terdiri dari kode negara + kode produsen (sama untuk semua produk produsen) + kode produk (sama untuk varian yang sama) + check digit.                                     |
| 32  | Varian berbeda (ukuran, rasa, warna) dari produk yang sama mendapat kode produk yang berbeda, sehingga barcode-nya berbeda.                                                       | Terverifikasi | SQLServerCentral, GoodUPC                                 | Kode produk (5 digit terakhir sebelum check digit) unik per varian; perubahan ukuran atau rasa menghasilkan kode produk baru.                                                      |
| 33  | Barcode mengidentifikasi jenis produk, bukan item individual — semua unit produk yang identik berbagi barcode yang sama.                                                          | Terverifikasi | Wikipedia, GS1                                            | Barcode adalah kode tipe produk (GTIN), bukan serial number; setiap unit produk yang sama memiliki barcode identik.                                                                |

## Detail Sumber

### Sumber 1 — finoo.id

- **Judul:** Apa itu Barcode Scanner? Fungsi, Jenis & Cara Kerjanya
- **Penerbit/Penulis:** finoo.id (administrator)
- **Tanggal publikasi:** 11 Februari 2026
- **Tanggal diakses:** 24 Desember 2026
- **Tautan:** https://finoo.id/apa-itu-barcode-scanner
- **Digunakan untuk:** Klaim 1, 2, 3, 4, 5, 6, 7
- **Bagian bukti:**
  - Barcode adalah representasi data dalam bentuk garis atau pola yang dapat dipindai menggunakan cahaya.
  - Sumber cahaya berupa sinar laser atau diode LED untuk menerangi kode barcode.
  - Garis hitam menyerap lebih banyak cahaya daripada garis putih, menciptakan perbedaan intensitas.
  - Sensor (fotodioda atau fotodetektor) mendeteksi perubahan intensitas cahaya dan mengubahnya menjadi sinyal listrik.
  - Prosesor menganalisis pola cahaya dan menguraikan kode menjadi informasi digital.
  - Scanner mengakses informasi barang seperti nama produk, harga, dan data pendukung.
- **Konteks/Keterbatasan:** Artikel menjelaskan secara umum tanpa menyebutkan spesifikasi teknis chip sensor atau frekuensi pemindaian tertentu.

### Sumber 2 — teknikelektronika.com

- **Judul:** Cara Kerja Barcode Scanner dan Komponen Utamanya
- **Penerbit/Penulis:** Teknik Elektronika (Dickson Kho)
- **Tanggal publikasi:** Tidak secara eksplisit disebutkan (artikel di situs yang aktif hingga 2026)
- **Tanggal diakses:** 24 Desember 2026
- **Tautan:** https://teknikelektronika.com/cara-kerja-barcode-scanner-dan-komponen-utamanya
- **Digunakan untuk:** Klaim 2, 3, 4, 5
- **Bagian bukti:**
  - Sumber cahaya berupa sinar laser atau diode LED.
  - Garis hitam menyerap lebih banyak cahaya daripada garis putih.
  - Sensor fotodioda atau fotodetektor peka terhadap perubahan intensitas cahaya.
  - Prosesor menganalisis pola cahaya dan menguraikan kode.
- **Konteks/Keterbatasan:** Artikel fokus pada komponen dan tahap kerja secara umum, tidak menyebutkan model scanner spesifik atau detail algoritma dekoder.

### Sumber 3 — explainthatstuff.com

- **Judul:** Barcodes and barcode scanners
- **Penerbit/Penulis:** Chris Woodford, Explain that Stuff
- **Tanggal publikasi:** 2008, diperbarui 13 Februari 2025
- **Tanggal diakses:** 24 Desember 2026
- **Tautan:** https://www.explainthatstuff.com/barcodescanners.html
- **Digunakan untuk:** Klaim 1, 2, 3, 4, 5, 6, 7, 8, 9
- **Bagian bukti:**
  - Setiap digit direpresentasikan oleh 7 blok berukuran sama berwarna hitam atau putih.
  - Sumber cahaya LED atau laser memancarkan cahaya ke barcode; area putih memantulkan sebagian besar cahaya, area hitam menyerap sebagian besar.
  - Fotoelektrik sel menghasilkan pola pulsa on-off yang sesuai dengan garis hitam dan putih.
  - Rangkaian elektronik mengubah pulsa on-off menjadi digit.
  - Data digital dikirim ke program komputer yang mencari barcode akhir dalam database.
  - Tipe scanner: wand, laser (dengan cermin berputar), CCD, dan kamera video (2D imager).
  - Akurasi UPC: 1 kesalahan per 394.000 hingga 800.000 karakter.
  - Sejarah: Bernard Silver dan Norman Joseph Woodland (1948), George Laurer mengembangkan UPC (1971), pemindaian pertama 26 Juni 1974 di Marsh's Supermarket.
- **Konteks/Keterbatasan:** Artikel dalam bahasa Inggris, ditulis untuk audiens umum, beberapa data historis berfokus pada konteks Amerika Serikat.

## Catatan Tambahan

- Ketiga sumber konsisten mengenai mekanisme dasar: cahaya dipantulkan dari barcode, garis hitam menyerap lebih banyak cahaya daripada garis putih, sensor mengubah pola pantulan menjadi sinyal listrik, dan prosesor/dekoder mengubah sinyal menjadi data digital.
- Tidak terdapat pertentangan data antara ketiga sumber.
- Untuk narasi video pendek, klaim yang digunakan adalah klaim berstatus **Terverifikasi** di atas. Hindari menyebutkan detail teknis yang tidak ada dalam sumber (misalnya spesifikasi tegangan sensor, frekuensi pemindaian exact, atau nama chip produsen tertentu) karena belum ada bukti dalam sumber yang telah dibaca.

## Berkas Terkait

- `video_short/cara-kerja-scanner-barcode/naskah-voice.md` — naskah voice final (belum dibuat)
- `video_short/cara-kerja-scanner-barcode/arahan-video.md` — arahan video dan storyboard (belum dibuat)
