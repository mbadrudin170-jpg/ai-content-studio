# Format file cerita (episode.json)

Contoh lengkap yang sudah teruji: `examples/episode1.json`. Salin lalu ubah. Gunakan hanya properti yang dijelaskan di sini; jangan menambahkan field visual baru tanpa memperbarui engine secara sengaja.

## Bagian atas

| Kunci             | Isi                                                                               |
| ----------------- | --------------------------------------------------------------------------------- |
| `seri`, `episode` | judul seri dan nomor part                                                         |
| `tempat`          | teks pembuka, misal `"KOMPLEK MELATI • 17.05"`                                    |
| `judul_tips`      | judul kartu tips, misal `"BERTAHAN DARI BANJIR"`                                  |
| `pov`             | `nama`, `kulit`, `jaket`, `garis` (warna lengan), `suara`                         |
| `pemain`          | daftar tokoh, kuncinya id pendek                                                  |
| `adegan`          | daftar adegan berurutan                                                           |
| `pilihan`         | WAJIB `A` dan `B`, masing-masing `{"teks": ...}`; opsional `tanya`, `suara_tanya` |

## Identitas visual karakter

Tokoh: `nama`, `warna_teks`, `kulit`, `baju`, `celana`, `sepatu`, `garis`, `rambut` (warna rambut), `gaya_rambut` (pendek, panjang, kuncir, keriting, botak), `topi` (satpam, cap, helm), `warna_topi`, `kacamata`, `kumis`, `tinggi` (1.0 dewasa, 0.72 anak), `suara` `{"nada": 0.8-1.4, "kecepatan": 1.0, "ai_studio": "Puck", "gaya": "scared, trembling"}` (`nada` dan `kecepatan` hanya untuk suara otomatis). Expression tags TTS eksternal tidak boleh dimasukkan ke field `say`; lihat `references/tts-expression-guide.md`.

Warna karakter gunakan HEX enam digit (`#RRGGBB`). Pertahankan satu identitas per ID tokoh sepanjang seri: warna kulit, baju, celana, sepatu, rambut, gaya rambut, topi, aksesori, dan tinggi tidak boleh berubah antar-episode tanpa alasan cerita. Jangan membuat ID baru untuk tokoh yang sama. Jangan menukar ID antar tokoh.

Karena model karakter 3D dibangun oleh `engine.js`, kualitas karakter ditingkatkan lewat pemilihan atribut yang memang didukung, bukan lewat field tambahan yang tidak dikenali. Pilih kombinasi yang mudah dibedakan pada layar ponsel: siluet rambut/topi berbeda, warna baju kontras, dan aksesori khas yang tidak berlebihan. Hindari dua tokoh utama dengan kombinasi warna dan siluet hampir sama. Gunakan `warna_teks` yang kontras dengan latar dan berbeda antar tokoh.

`pov` memakai `kulit`, `jaket`, `garis`, dan `suara`; jangan mengasumsikan semua properti `pemain` berlaku untuk POV. `rambut` adalah warna rambut; `gaya_rambut` adalah bentuk rambut.

## Adegan

`lokasi`, `suasana` (siang, sore, malam, mendung, gelap), `bahaya` (banjir, gempa, kebakaran, abu, hujan), `pemain` `{id: titik}`, `kamera` (titik tempat POV berdiri), `lihat` (titik atau id tokoh), `aksi`, `beat`.

Titik per lokasi:

| lokasi    | titik                                                          |
| --------- | -------------------------------------------------------------- |
| `rumah`   | pintu, jendela, lemari, sofa, tengah, belakang                 |
| `jalan`   | awal, tengah, jauh, kiri, kanan, depan_rumah                   |
| `toko`    | pintu, kasir, rak, tengah, gudang                              |
| `halaman` | pintu, tengah, tangga, mobil, pagar                            |
| `atap`    | pintu, tengah, tepi, tangki, heli                              |
| `mobil`   | setir (sopir), samping (kursi tengah), depan (jalan), belakang |

Satu adegan sebaiknya memiliki satu tujuan visual yang jelas: memperkenalkan ancaman, memperlihatkan reaksi, melakukan tindakan, atau mengubah keadaan. Gunakan 2-3 tokoh yang terlihat per adegan bila memungkinkan. Jangan menempatkan semua tokoh di titik yang sama kecuali adegan memang membutuhkan kerumunan.

Lingkungan dan objek yang tampak berasal dari set lokasi bawaan `engine.js`. Untuk menjaga kompatibilitas, narasikan aksi sesuai benda dan titik yang tersedia; jangan menyebut objek baru seolah-olah objek itu akan muncul secara otomatis. Objek yang dapat dipindah saat ini hanya `lemari` di `rumah` dan `rak` di `toko`. Kualitas staging diperoleh dari pemilihan lokasi, titik, suasana, bahaya, arah kamera, dan urutan aksi yang konsisten.

## Beat (satu dialog atau satu kejadian)

| Kunci             | Isi                                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `who`, `say`      | pembicara (`kamu` = POV) dan dialognya, maksimal 90 huruf                                                                                                                                                                |
| `emosi`           | biasa, panik, takut, teriak, bisik                                                                                                                                                                                       |
| `kamera`, `lihat` | pindahkan POV / arahkan pandangan. Tanpa `lihat`, kamera menatap pembicara                                                                                                                                               |
| `gerak`           | `{id: titik}` tokoh berlari ke titik itu                                                                                                                                                                                 |
| `aksi`            | `{id: aksi}`. Tokoh: diam, dorong, jongkok, duduk, nangis, tunjuk, panik, pukul, lambai, luka. `kamu` (tangan POV): diam, dorong, tunjuk, angkat, pukul, jongkok. Aksi tokoh bertahan sampai diganti atau tokoh bergerak |
| `tips`            | ` ["judul", "penjelasan"]` kartu tips                                                                                                                                                                                    |
| `efek`            | gedor, jebol, kaca, langkah, geram, sirine, helikopter, mesin, ledakan, gemuruh, detak, air, api                                                                                                                         |
| `ubah`            | `{id: "luka"}` menandai tokoh terluka, `{id: "normal"}` reset status luka                                                                                                                                                |
| `objek`           | `{"lemari": "pintu"}` (rumah) atau `{"rak": "pintu"}` (toko)                                                                                                                                                             |
| `label`           | `{titik: "ATAP"}` penanda melayang untuk benda pilihan                                                                                                                                                                   |
| `keluar`          | `[id]` tokoh hilang dari adegan                                                                                                                                                                                          |
| `jeda`, `lama`    | jeda setelah dialog / durasi minimal (detik)                                                                                                                                                                             |

## Aturan cerita untuk visual

- Setiap beat harus punya satu aksi utama yang terbaca. Jangan menumpuk banyak gerakan kamera, gerak tokoh, dan efek dalam satu beat jika urutannya membingungkan.
- Saat tokoh berbicara, arahkan `lihat` ke ID tokoh itu atau ke titik yang relevan bila dialognya reaksi terhadap ancaman. Periksa hasilnya melalui storyboard.
- Gerakan karakter harus punya asal dan tujuan yang masuk akal. Jangan memindahkan tokoh melintasi ruangan tanpa alasan atau tanpa beat transisi bila perpindahan itu penting bagi cerita.
- Untuk aset lingkungan, manfaatkan suasana dan bahaya sesuai lokasi: jangan mengandalkan deskripsi teks untuk mengubah geometri yang tidak tersedia. Efek bencana yang terlihat harus didukung oleh `bahaya`/`efek` yang tersedia.
- Pilih titik kamera yang menjaga ancaman dan reaksi utama tetap terbaca dalam frame vertikal. Jangan menaruh terlalu banyak tokoh di foreground.
- Konsistensi waktu: pertahankan `suasana` antar-adegan yang berdekatan kecuali cerita menunjukkan perubahan waktu, lampu, atau cuaca.

## Catatan tata letak

- Layar 9:16 sempit: 2-3 tokoh per adegan paling enak dilihat.
- Efek `jebol` membuka pintu (rumah), rolling door (toko), atau pagar (halaman). Di rumah/toko, kalau pintu sudah diganjal, geser dulu lemari/raknya pada beat yang sama.
- Pintu belakang rumah ada di dinding kanan; arahkan pandangan dengan `"lihat": "belakang"`.

## Validasi otomatis

Jalankan `python3 scripts/make.py episode.json --cek` sebelum storyboard atau render. Naskah TTS bertag disimpan terpisah dari JSON episode; jangan memasukkan tag Google AI Studio atau ElevenLabs ke `say`. Validator memeriksa JSON yang dapat diparse, key duplikat, tipe objek/array, field wajib, pilihan A/B, ID tokoh, titik lokasi, aksi, efek, format warna, properti suara, tips, larangan elemen zombie, dan rentang durasi. Validator hanya membaca dan memeriksa data; ia tidak mengubah JSON dan tidak mengubah engine atau perilaku rendering.

## Batas genre dan identitas brand

Cerita wajib berfokus pada bencana, kecelakaan, kegagalan infrastruktur, atau penyelamatan yang realistis. Dilarang menggunakan zombie, mayat hidup, wabah zombie, transformasi manusia menjadi monster, atau gigitan yang menyebabkan transformasi. Jangan menambahkan unsur zombie lewat dialog, judul, pilihan, maupun deskripsi adegan. Jika dibutuhkan ancaman, gunakan bahaya yang realistis dan didukung format.

Nama **Ngonten AI** adalah identitas skill/dokumentasi saja. Jangan menambahkan logo, watermark, intro, outro, atau teks promosi Ngonten AI ke JSON episode atau video render.
