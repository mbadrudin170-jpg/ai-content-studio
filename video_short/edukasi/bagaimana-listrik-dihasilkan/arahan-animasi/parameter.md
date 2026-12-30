# Parameter Produksi: Bagaimana Listrik Dihasilkan

Status: T = tetap, C = contoh, A = asumsi, ? = belum diputuskan

## Kamera

| ID | Objek/kamera | X | Y | Z | Lensa | Arti dalam bahasa biasa | Status |
|----|--------------|---|---|---|-------|-------------------------|--------|
| CAM-01 | Kamera awal | 0 | -5 | 1 | 35 mm | Depan tengah, sedang, sedikit di atas turbin | tetap |
| CAM-02 | Kamera akhir zoom | 0 | -3.5 | 1.2 | 35 mm | Sedikit mendekat turbin setelah zoom | tetap |
| CAM-03 | Kamera Scene 02 | 0 | -6 | 1.5 | 35 mm | Depan tengah, sedang, rantai proses penuh | tetap |
| CAM-04 | Kamera Scene 03 | 0 | -6 | 1.5 | 35 mm | Depan tengah, sedang, gulungan dan magnet terlihat | asumsi |

## Ukuran objek

| ID | Objek | X | Y | Z | Ukuran | Arti dalam bahasa biasa | Status |
|----|-------|---|---|---|--------|-------------------------|--------|
| UKR-01 | Turbin | 0 | 0 | 0 | Ø 3 m, tinggi 3 m | Pusat turbin di tengah ruang | tetap |
| UKR-02 | Lampu | 1.2 | -1 | 0.3 | 0,2 m | Sudut kanan bawah, di papan kecil | tetap |
| UKR-03 | Papan lampu | 1.2 | -0.5 | 0.5 | 0,5 × 0,3 m | Di sisi kanan turbin, menahan lampu | tetap |
| UKR-04 | Dinding belakang | 0 | 5 | 1 | Tinggi 4 m, lebar 6 m | Ruang industri di belakang turbin | tetap |
| UKR-05 | Boiler Scene 02 | -3 | 0 | 0 | Tinggi 3 m, Ø 2 m | Sisi kiri, air menjadi uap | tetap |
| UKR-06 | Turbin Scene 02 | 0 | 0 | 0 | Ø 2 m, tinggi 2 m | Pusat rantai, berputar konstan | tetap |
| UKR-07 | Poros Scene 02 | 1.5 | 0 | 0 | Panjang 1,5 m, Ø 0,2 m | Menghubungkan turbin ke generator | tetap |
| UKR-08 | Generator Scene 02 | 3 | 0 | 0 | Kubus 1,5 × 1,5 × 1,5 m | Sisi kanan, indikator menyala | tetap |
| UKR-09 | Sumber panas Scene 02 | -3 | 2 | 0 | Bentuk sederhana Ø 1 m | Di belakang boiler, merah | tetap |
| UKR-10 | Indikator listrik Scene 02 | 3.2 | 0 | 0.8 | Bol kecil Ø 0,1 m | Di generator, menyala konstan | tetap |
| UKR-11 | Gulungan kawat Scene 03 | 0 | 0 | 0 | Ø 1 m, tinggi 0,5 m | Pusat frame, berwarna coklat keemasan | asumsi |
| UKR-12 | Magnet Scene 03 | 1.5 | 0 | 0 | Ø 0,6 m, tinggi 0,6 m | Sisi kanan gulungan, abu-abu logam berkilat | asumsi |
| UKR-13 | Garis putih Scene 03 | 1 | 0 | 0 | Panjang 1 m, lebar 0,05 m | Dari magnet ke gulungan, putih terang | asumsi |

## Pemeriksaan sebelum penulisan

- Frame 9:16: Turbin berdiameter 3 m pada jarak 5 m dari kamera dengan lensa 35 mm. Turbin meliputi sekitar 62% lebar frame, muat dengan baik.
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
