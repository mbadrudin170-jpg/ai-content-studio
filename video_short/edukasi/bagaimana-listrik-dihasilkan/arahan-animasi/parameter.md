# Parameter Produksi: Bagaimana Listrik Dihasilkan

Status: T = tetap, C = contoh, A = asumsi, ? = belum diputuskan

## Kamera

| ID     | Objek/kamera      | X   | Y    | Z   | Lensa | f-stop | Arti dalam bahasa biasa                            | Status |
| ------ | ----------------- | --- | ---- | --- | ----- | ------ | -------------------------------------------------- | ------ |
| CAM-01 | Kamera awal       | 0   | -5   | 1   | 35 mm | 5,6    | Depan tengah, sedang, sedikit di atas turbin       | T      |
| CAM-02 | Kamera akhir zoom | 0   | -3.5 | 1.2 | 35 mm | 5,6    | Sedikit mendekat turbin setelah zoom               | T      |
| CAM-03 | Kamera Scene 02   | 0   | -6   | 1.5 | 35 mm | 5,6    | Depan tengah, sedang, rantai proses penuh          | T      |
| CAM-04 | Kamera Scene 03   | 0   | -6   | 1.5 | 35 mm | 5,6    | Depan tengah, sedang, gulungan dan magnet terlihat | A      |
| CAM-05 | Kamera Scene 04   | 0   | -7   | 1.5 | 35 mm | 5,6    | Depan tengah, sedang, kedua turbin terlihat        | T      |
| CAM-06 | Kamera Scene 05 awal       | 0   | -7   | 1.5 | 35 mm | 5,6    | Depan tengah, sedang, panel dan rumah terlihat | A      |
| CAM-07 | Kamera Scene 05 akhir zoom | 0   | -5   | 1.7 | 35 mm | 5,6    | Sedikit mendekat panel surya                   | A      |
| CAM-08 | Kamera Scene 06 awal       | 0   | -8   | 1.5 | 35 mm | 5,6    | Depan tengah, sedang, jalur listrik penuh      | A      |
| CAM-09 | Kamera Scene 06 akhir zoom | 0   | -5.5 | 1.7 | 35 mm | 5,6    | Sedikit mendekat transformator turun           | A      |
| CAM-10 | Kamera Scene 07 awal       | 0   | -8   | 1.5 | 35 mm | 5,6    | Depan tengah, sedang, semua sumber terlihat    | A      |
| CAM-11 | Kamera Scene 07 akhir zoom | 0   | -5.5 | 1.7 | 35 mm | 5,6    | Sedikit mendekat tengah                        | A      |

## Ukuran objek

| ID     | Objek                      | X    | Y    | Z   | Ukuran                    | Arti dalam bahasa biasa                        | Status |
| ------ | -------------------------- | ---- | ---- | --- | ------------------------- | ---------------------------------------------- | ------ |
| UKR-01 | Turbin                     | 0    | 0    | 0   | Ø 3 m, tinggi 3 m         | Pusat turbin di tengah ruang                   | T      |
| UKR-02 | Lampu                      | 1.2  | -1   | 0.3 | 0,2 m                     | Sudut kanan bawah, di papan kecil              | T      |
| UKR-03 | Papan lampu                | 1.2  | -0.5 | 0.5 | 0,5 × 0,3 m               | Di sisi kanan turbin, menahan lampu            | T      |
| UKR-04 | Dinding belakang           | 0    | 5    | 1   | Tinggi 4 m, lebar 6 m     | Ruang industri di belakang turbin              | T      |
| UKR-05 | Boiler Scene 02            | -3   | 0    | 0   | Tinggi 3 m, Ø 2 m         | Sisi kiri, air menjadi uap                     | T      |
| UKR-06 | Turbin Scene 02            | 0    | 0    | 0   | Ø 2 m, tinggi 2 m         | Pusat rantai, berputar konstan                 | T      |
| UKR-07 | Poros Scene 02             | 1.5  | 0    | 0   | Panjang 1,5 m, Ø 0,2 m    | Menghubungkan turbin ke generator              | T      |
| UKR-08 | Generator Scene 02         | 3    | 0    | 0   | Kubus 1,5 × 1,5 × 1,5 m   | Sisi kanan, indikator menyala                  | T      |
| UKR-09 | Sumber panas Scene 02      | -3   | 2    | 0   | Bentuk sederhana Ø 1 m    | Di belakang boiler, merah                      | T      |
| UKR-10 | Indikator listrik Scene 02 | 3.2  | 0    | 0.8 | Bol kecil Ø 0,1 m         | Di generator, menyala konstan                  | T      |
| UKR-11 | Gulungan kawat Scene 03    | 0    | 0    | 0   | Ø 1 m, tinggi 0,5 m       | Pusat frame, berwarna coklat keemasan          | A      |
| UKR-12 | Magnet Scene 03            | 1.5  | 0    | 0   | Ø 0,6 m, tinggi 0,6 m     | Sisi kanan gulungan, abu-abu logam berkilat    | A      |
| UKR-13 | Garis putih Scene 03       | 1    | 0    | 0   | Panjang 1 m, lebar 0,05 m | Dari magnet ke gulungan, putih terang          | A      |
| UKR-14 | Turbin air Scene 04        | -2.5 | 0    | 0   | Ø 2 m, tinggi 2 m         | Sisi kiri, di sungai                           | T      |
| UKR-15 | Turbin angin Scene 04      | 2.5  | 0    | 0   | Ø 2 m, tinggi 3 m         | Sisi kanan, di darat                           | T      |
| UKR-16 | Sungai Scene 04            | -2.5 | -1   | 0   | Lebar 3 m, panjang 6 m    | Aliran air di kiri                             | T      |
| UKR-17 | Dataran Scene 04           | 2.5  | -1   | 0   | Lebar 4 m, panjang 6 m    | Tanah di kanan                                 | T      |
| UKR-18 | Panel surya Scene 05       | 0    | 1    | 0   | Lebar 2 m, tinggi 1 m     | Di atap rumah, biru tua                        | A      |
| UKR-19 | Inverter Scene 05          | 1    | 0.5  | 0   | Kubus 0,5 × 0,5 × 0,5 m   | Samping kanan panel, abu-abu                   | A      |
| UKR-20 | Rumah Scene 05             | 0    | -0.5 | 0   | Kubus 2 × 2 × 2 m         | Di bawah panel, coklat kayak                   | A      |
| UKR-21 | Simbol arus panel→inverter Scene 05 | 0.5 | 0.75 | 0 | Panjang 1 m, lebar 0,05 m | Garis tebal satu arah                         | A      |
| UKR-22 | Simbol arus inverter→rumah Scene 05 | 0.5 | 0.25 | 0 | Panjang 1 m, lebar 0,05 m | Garis tebal bolak-balik                       | A      |
| UKR-23 | Transformator naik Scene 06         | -3  | 0    | 0   | Kubus 1 × 1 × 1 m         | Sisi kiri, menaikkan tegangan                 | A      |
| UKR-24 | Kabel panjang Scene 06              | 0   | 0    | 0   | Panjang 6 m, lebar 0,1 m  | Tengah layar, menghubungkan dua transformator | A      |
| UKR-25 | Transformator turun Scene 06        | 3   | 0    | 0   | Kubus 1 × 1 × 1 m         | Sisi kanan, menurunkan tegangan               | A      |
| UKR-26 | Rumah Scene 06                      | 4   | -0.5 | 0   | Kubus 1,5 × 1,5 × 1,5 m   | Ujung kanan, penerima listrik                 | A      |
| UKR-27 | Panel surya Scene 07                | -3  | 1    | 0   | Lebar 2 m, tinggi 1 m     | Di kiri, biru tua                             | A      |
| UKR-28 | Turbin air Scene 07                 | 0   | 0    | 0   | Ø 2 m, tinggi 2 m         | Di tengah, abu-abu beton                      | A      |
| UKR-29 | Turbin angin Scene 07               | 3   | 0    | 0   | Ø 2 m, tinggi 3 m         | Di kanan, abu-abu logam                       | A      |
| UKR-30 | Lampu Scene 07                      | 4.2 | -1   | 0.5 | Ø 0,2 m                   | Sudut kanan bawah, kuning hangat              | A      |

## Warna (hex disimpan di sini, tidak ditampilkan di percakapan)

| ID     | Bagian         | Hex                 | Status |
| ------ | -------------- | ------------------- | ------ |
| WRN-01 | Bilah turbin     | abu-abu logam       | T      |
| WRN-02 | Poros turbin     | abu-abu logam       | T      |
| WRN-03 | Lampu kecil      | kuning hangat       | T      |
| WRN-04 | Papan lampu      | abu-abu gelap       | T      |
| WRN-05 | Dinding belakang | abu-abu gelap beton | T      |

## Roughness

| ID     | Material       | Nilai     | Status |
| ------ | -------------- | --------- | ------ |
| RGH-01 | Bilah turbin   | 0,3–0,6   | T      |
| RGH-02 | Poros turbin   | 0,4–0,6   | T      |
| RGH-03 | Papan lampu    | 0,8–0,9   | T      |
| RGH-04 | Dinding belakang | 0,85–0,95 | T      |

## Realisme

| ID     | Parameter                 | Nilai                           | Status |
| ------ | ------------------------- | ------------------------------- | ------ |
| REA-01 | Referensi nyata           | (belum ditetapkan)              | ?      |
| REA-02 | Aperture (f-stop) / fokus | f/5,6, semua objek utama        | T      |
| REA-03 | Shutter motion blur       | 0,5                             | T      |
| REA-04 | HDRI / arah matahari      | Lampu industri atap, atas-depan | T      |
| REA-05 | Exposure                  | EV 12–14 (disesuaikan uji)      | ?      |
| REA-06 | Kamera                    | dolly (zoom kontinu)            | T      |

## Render

| ID     | Parameter | Nilai       |
| ------ | --------- | ----------- |
| RND-01 | Resolusi  | 1080 × 1920 |
| RND-02 | Engine    | CYCLES      |
| RND-03 | Samples   | 128         |
| RND-04 | Seed      | 0           |

## Pemeriksaan sebelum penulisan

- Kamera tidak menembus objek: Kamera di Y = -5 (CAM-01) atau Y = -6/-7/-8 (Scene lain), objek di Y = 0, jarak cukup di depan objek.
- Objek tidak saling bertabrakan: Semua objek terpisah berdasarkan koordinat X, Y, Z yang tercatat.
- Objek muat di frame 9:16: Perlu verifikasi di blockout untuk setiap Scene.