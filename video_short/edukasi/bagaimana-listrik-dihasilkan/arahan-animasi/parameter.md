# Parameter Produksi: Bagaimana Listrik Dihasilkan

Status: T = tetap, C = contoh, A = asumsi, ? = belum diputuskan

## Kamera

| ID     | Objek/kamera      | X   | Y    | Z   | Lensa | Arti dalam bahasa biasa                            | Status |
| ------ | ----------------- | --- | ---- | --- | ----- | -------------------------------------------------- | ------ |
| CAM-01 | Kamera awal       | 0   | -5   | 1   | 35 mm | Depan tengah, sedang, sedikit di atas turbin       | tetap  |
| CAM-02 | Kamera akhir zoom | 0   | -3.5 | 1.2 | 35 mm | Sedikit mendekat turbin setelah zoom               | tetap  |
| CAM-03 | Kamera Scene 02   | 0   | -6   | 1.5 | 35 mm | Depan tengah, sedang, rantai proses penuh          | tetap  |
| CAM-04 | Kamera Scene 03   | 0   | -6   | 1.5 | 35 mm | Depan tengah, sedang, gulungan dan magnet terlihat | asumsi |
| CAM-05 | Kamera Scene 04   | 0   | -7   | 1.5 | 35 mm | Depan tengah, sedang, kedua turbin terlihat        | tetap  |

## Ukuran objek

| ID     | Objek                      | X    | Y    | Z   | Ukuran                    | Arti dalam bahasa biasa                        | Status |
| ------ | -------------------------- | ---- | ---- | --- | ------------------------- | ---------------------------------------------- | ------ |
| UKR-01 | Turbin                     | 0    | 0    | 0   | Ø 3 m, tinggi 3 m         | Pusat turbin di tengah ruang                   | tetap  |
| UKR-02 | Lampu                      | 1.2  | -1   | 0.3 | 0,2 m                     | Sudut kanan bawah, di papan kecil              | tetap  |
| UKR-03 | Papan lampu                | 1.2  | -0.5 | 0.5 | 0,5 × 0,3 m               | Di sisi kanan turbin, menahan lampu            | tetap  |
| UKR-04 | Dinding belakang           | 0    | 5    | 1   | Tinggi 4 m, lebar 6 m     | Ruang industri di belakang turbin              | tetap  |
| UKR-05 | Boiler Scene 02            | -3   | 0    | 0   | Tinggi 3 m, Ø 2 m         | Sisi kiri, air menjadi uap                     | tetap  |
| UKR-06 | Turbin Scene 02            | 0    | 0    | 0   | Ø 2 m, tinggi 2 m         | Pusat rantai, berputar konstan                 | tetap  |
| UKR-07 | Poros Scene 02             | 1.5  | 0    | 0   | Panjang 1,5 m, Ø 0,2 m    | Menghubungkan turbin ke generator              | tetap  |
| UKR-08 | Generator Scene 02         | 3    | 0    | 0   | Kubus 1,5 × 1,5 × 1,5 m   | Sisi kanan, indikator menyala                  | tetap  |
| UKR-09 | Sumber panas Scene 02      | -3   | 2    | 0   | Bentuk sederhana Ø 1 m    | Di belakang boiler, merah                      | tetap  |
| UKR-10 | Indikator listrik Scene 02 | 3.2  | 0    | 0.8 | Bol kecil Ø 0,1 m         | Di generator, menyala konstan                  | tetap  |
| UKR-11 | Gulungan kawat Scene 03    | 0    | 0    | 0   | Ø 1 m, tinggi 0,5 m       | Pusat frame, berwarna coklat keemasan          | asumsi |
| UKR-12 | Magnet Scene 03            | 1.5  | 0    | 0   | Ø 0,6 m, tinggi 0,6 m     | Sisi kanan gulungan, abu-abu logam berkilat    | asumsi |
| UKR-13 | Garis putih Scene 03       | 1    | 0    | 0   | Panjang 1 m, lebar 0,05 m | Dari magnet ke gulungan, putih terang          | asumsi |
| UKR-14 | Turbin air Scene 04        | -2.5 | 0    | 0   | Ø 2 m, tinggi 2 m         | Sisi kiri, di sungai                           | tetap  |
| UKR-15 | Turbin angin Scene 04      | 2.5  | 0    | 0   | Ø 2 m, tinggi 3 m         | Sisi kanan, di darat                           | tetap  |
| UKR-16 | Sungai Scene 04            | -2.5 | -1   | 0   | Lebar 3 m, panjang 6 m    | Aliran air di kiri                             | tetap  |
| UKR-17 | Dataran Scene 04           | 2.5  | -1   | 0   | Lebar 4 m, panjang 6 m    | Tanah di kanan                                 | tetap  |
| CAM-06 | Kamera Scene 05 awal       | 0    | -7   | 1.5 | 35 mm                     | Depan tengah, sedang, panel dan rumah terlihat | asumsi |
| CAM-07 | Kamera Scene 05 akhir zoom | 0    | -5   | 1.7 | 35 mm                     | Sedikit mendekat panel surya                   | asumsi |
| CAM-08 | Kamera Scene 06 awal       | 0    | -8   | 1.5 | 35 mm                     | Depan tengah, sedang, jalur listrik penuh      | asumsi |
| CAM-09 | Kamera Scene 06 akhir zoom | 0    | -5   | 1.7 | 35 mm                     | Sedikit mendekat transformator turun           | asumsi |
| CAM-10 | Kamera Scene 07 awal       | 0    | -8   | 1.5 | 35 mm                     | Depan tengah, sedang, semua sumber terlihat    | asumsi |
| CAM-11 | Kamera Scene 07 akhir zoom | 0    | -5.5 | 1.7 | 35 mm                     | Sedikit mendekat tengah                        | asumsi |

## Ukuran objek

| ID     | Objek                               | X   | Y    | Z   | Ukuran                    | Arti dalam bahasa biasa                       | Status |
| ------ | ----------------------------------- | --- | ---- | --- | ------------------------- | --------------------------------------------- | ------ |
| UKR-18 | Panel surya Scene 05                | 0   | 1    | 0   | Lebar 2 m, tinggi 1 m     | Di atap rumah, biru tua                       | asumsi |
| UKR-19 | Inverter Scene 05                   | 1   | 0.5  | 0   | Kubus 0,5 × 0,5 × 0,5 m   | Samping kanan panel, abu-abu                  | asumsi |
| UKR-20 | Rumah Scene 05                      | 0   | -0.5 | 0   | Kubus 2 × 2 × 2 m         | Di bawah panel, coklat kayak                  | asumsi |
| UKR-21 | Simbol arus panel→inverter Scene 05 | 0.5 | 0.75 | 0   | Panjang 1 m, lebar 0,05 m | Garis tebal satu arah                         | asumsi |
| UKR-22 | Simbol arus inverter→rumah Scene 05 | 0.5 | 0.25 | 0   | Panjang 1 m, lebar 0,05 m | Garis tebal bolak-balik                       | asumsi |
| UKR-23 | Transformator naik Scene 06         | -3  | 0    | 0   | Kubus 1 × 1 × 1 m         | Sisi kiri, menaikkan tegangan                 | asumsi |
| UKR-24 | Kabel panjang Scene 06              | 0   | 0    | 0   | Panjang 6 m, lebar 0,1 m  | Tengah layar, menghubungkan dua transformator | asumsi |
| UKR-25 | Transformator turun Scene 06        | 3   | 0    | 0   | Kubus 1 × 1 × 1 m         | Sisi kanan, menurunkan tegangan               | asumsi |
| UKR-26 | Rumah Scene 06                      | 4   | -0.5 | 0   | Kubus 1,5 × 1,5 × 1,5 m   | Ujung kanan, penerima listrik                 | asumsi |
| UKR-27 | Panel surya Scene 07                | -3  | 1    | 0   | Lebar 2 m, tinggi 1 m     | Di kiri, biru tua                             | asumsi |
| UKR-28 | Turbin air Scene 07                 | 0   | 0    | 0   | Ø 2 m, tinggi 2 m         | Di tengah, abu-abu beton                      | asumsi |
| UKR-29 | Turbin angin Scene 07               | 3   | 0    | 0   | Ø 2 m, tinggi 3 m         | Di kanan, abu-abu logam                       | asumsi |
| UKR-30 | Lampu Scene 07                      | 4.2 | -1   | 0.5 | Ø 0,2 m                   | Sudut kanan bawah, kuning hangat              | asumsi |

## Pemeriksaan sebelum penulisan

- Kamera tidak menembus objek: Kamera berada di Y = -5, turbin di Y = 0, jarak 5 m di depan turbin.
- Objek tidak saling bertabrakan: Turbin (0,0,0), lampu (1,2,-1,0,3), papan lampu (1,2,-0,5,0,5), dinding belakang (0,5,1). Semua terpisah.

## Pemeriksaan Scene 02

- Frame 9:16: Rantai proses dari boiler (-3) hingga generator (3) lebar 6 m pada jarak 6 m dari kamera dengan lensa 35 mm. Muat dengan baik di frame vertikal.
- Kamera tidak menembus objek: Kamera berada di Y = -6, objek terdekat di Y = 0, jarak 6 m di depan rantai proses.
- Objek tidak saling bertabrakan: Boiler (-3,0,0) hingga X=-2, turbin (0,0,0) hingga X=-1 dan 1, poros (1.5,0,0) hingga X=1.4–1.6, generator (3,0,0) hingga X=2.25–3.75, sumber panas (-3,2,0). Semua terpisah.

## Pemeriksaan Scene 03

- Frame 9:16: Gulungan (Ø 1 m) dan magnet (Ø 0,6 m) pada jarak 6 m dari kamera dengan lensa 35 mm. Keduanya meliputi sekitar 20% lebar frame, muat dengan baik.
- Kamera tidak menembus objek: Kamera berada di Y = -6, gulungan di Y = 0, jarak 6 m di depan objek.
- Objek tidak saling bertabrakan: Gulungan (0,0,0) hingga X=-0.5 dan 0.5, magnet (1.5,0,0) hingga X=1.2 dan 1.8, garis putih (1,0,0) hingga X=0.5 dan 1.5. Semua terpisah.

## Pemeriksaan Scene 04

- Frame 9:16: Kedua turbin (Ø 2 m masing-masing) pada jarak 7 m dari kamera dengan lensa 35 mm. Lebar total 5 m, muat dengan baik di frame vertikal.
- Kamera tidak menembus objek: Kamera berada di Y = -7, objek terdekat di Y = 0, jarak 7 m di depan kedua turbin.
- Objek tidak saling bertabrakan: Turbin air (-2.5,0,0) hingga X=-3.5 dan -1.5, turbin angin (2.5,0,0) hingga X=1.5 dan 3.5, sungai (-2.5,-1,0), dataran (2.5,-1,0). Semua terpisah.

## Pemeriksaan Scene 05

- Frame 9:16: Panel surya (lebar 2 m) dan rumah (lebar 2 m) pada jarak 7 m dari kamera dengan lensa 35 mm. Semua objek muat dengan baik di frame vertikal.
- Kamera tidak menembus objek: Kamera berada di Y = -7, objek terdekat di Y = 0, jarak 7 m di depan panel dan rumah.
- Objek tidak saling bertabrakan: Panel surya (0,1,0) hingga X=-1 dan 1, inverter (1,0.5,0) hingga X=0.75 dan 1.25, rumah (0,-0.5,0) hingga X=-1 dan 1, simbol arus (0.5,0.75,0) dan (0.5,0.25,0). Semua terpisah.

## Pemeriksaan Scene 06

- Frame 9:16: Jalur listrik dari transformator naik (-3) hingga rumah (4) lebar 7 m pada jarak 8 m dari kamera dengan lensa 35 mm. Muat dengan baik di frame vertikal.
- Kamera tidak menembus objek: Kamera berada di Y = -8, objek terdekat di Y = 0, jarak 8 m di depan jalur listrik.
- Objek tidak saling bertabrakan: Transformator naik (-3,0,0) hingga X=-3.5 dan -2.5, kabel (0,0,0) hingga X=-0.05 dan 0.05, transformator turun (3,0,0) hingga X=2.5 dan 3.5, rumah (4,-0.5,0) hingga X=3.25 dan 4.75. Semua terpisah.

## Pemeriksaan Scene 07

- Frame 9:16: Semua sumber (lebar total 7,2 m dari panel kiri -4 hingga lampu kanan 4.4) pada jarak 8 m dari kamera dengan lensa 35 mm. Semua objek muat dengan baik di frame vertikal.
- Kamera tidak menembus objek: Kamera berada di Y = -8, objek terdekat di Y = 0, jarak 8 m di depan semua sumber.
- Objek tidak saling bertabrakan: Panel surya (-3,1,0) hingga X=-4 dan -2, turbin air (0,0,0) hingga X=-1 dan 1, turbin angin (3,0,0) hingga X=2 dan 4, lampu (4.2,-1,0.5). Semua terpisah.
