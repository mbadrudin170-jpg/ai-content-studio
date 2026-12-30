# Parameter Produksi: Bagaimana Listrik Dihasilkan

Status: T = tetap, C = contoh, A = asumsi, ? = belum diputuskan

## Kamera

| ID | Objek/kamera | X | Y | Z | Lensa | Arti dalam bahasa biasa | Status |
|----|--------------|---|---|---|-------|-------------------------|--------|
| CAM-01 | Kamera awal | 0 | -5 | 1 | 35 mm | Depan tengah, sedang, sedikit di atas turbin | asumsi |
| CAM-02 | Kamera akhir zoom | 0 | -3.5 | 1.2 | 35 mm | Sedikit mendekat turbin setelah zoom | asumsi |

## Ukuran objek

| ID | Objek | X | Y | Z | Ukuran | Arti dalam bahasa biasa | Status |
|----|-------|---|---|---|--------|-------------------------|--------|
| UKR-01 | Turbin | 0 | 0 | 0 | Ø 3 m, tinggi 3 m | Pusat turbin di tengah ruang | asumsi |
| UKR-02 | Lampu | 1.2 | -1 | 0.3 | 0,2 m | Sudut kanan bawah, di papan kecil | asumsi |
| UKR-03 | Papan lampu | 1.2 | -0.5 | 0.5 | 0,5 × 0,3 m | Di sisi kanan turbin, menahan lampu | asumsi |
| UKR-04 | Dinding belakang | 0 | 5 | 1 | Tinggi 4 m, lebar 6 m | Ruang industri di belakang turbin | asumsi |

## Pemeriksaan sebelum penulisan

- Frame 9:16: Turbin berdiameter 3 m pada jarak 5 m dari kamera dengan lensa 35 mm. Turbin meliputi sekitar 62% lebar frame, muat dengan baik.
- Kamera tidak menembus objek: Kamera berada di Y = -5, turbin di Y = 0, jarak 5 m di depan turbin.
- Objek tidak saling bertabrakan: Turbin (0,0,0), lampu (1,2,-1,0,3), papan lampu (1,2,-0,5,0,5), dinding belakang (0,5,1). Semua terpisah.
