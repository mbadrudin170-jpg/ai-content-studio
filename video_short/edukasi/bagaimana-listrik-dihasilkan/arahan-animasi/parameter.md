# Parameter Produksi: Bagaimana Listrik Dihasilkan — Scene 01

Status: T = tetap, C = contoh, A = asumsi, ? = belum diputuskan

## Kamera

| ID     | Objek/kamera | X   | Y    | Z   | Lensa | f-stop | Arti dalam bahasa biasa                      | Status |
| ------ | ------------ | --- | ---- | --- | ----- | ------ | -------------------------------------------- | ------ |
| CAM-01 | Kamera awal  | 0   | -5   | 1   | 35 mm | 4      | Depan tengah, sedang, sedikit di atas turbin | T      |
| CAM-02 | Kamera akhir | 0   | -3.5 | 1.2 | 35 mm | 4      | Sedikit mendekat turbin setelah zoom         | T      |

## Ukuran objek

| ID     | Objek            | X   | Y    | Z   | Ukuran                | Arti dalam bahasa biasa             | Status |
| ------ | ---------------- | --- | ---- | --- | --------------------- | ----------------------------------- | ------ |
| UKR-01 | Turbin           | 0   | 0    | 0   | Ø 3 m, tinggi 3 m     | Pusat turbin di tengah ruang        | T      |
| UKR-02 | Lampu kecil      | 1.2 | -1   | 0.3 | Ø 0,2 m               | Sudut kanan bawah, di papan kecil   | T      |
| UKR-03 | Papan lampu      | 1.2 | -0.5 | 0.5 | 0,5 × 0,3 × 0,05 m    | Di sisi kanan turbin, menahan lampu | T      |
| UKR-04 | Dinding belakang | 0   | 5    | 1   | Tinggi 4 m, lebar 6 m | Ruang industri di belakang turbin   | T      |

## Warna (hex disimpan di sini, tidak ditampilkan di percakapan)

| ID     | Bagian           | Hex                 | Status |
| ------ | ---------------- | ------------------- | ------ |
| WRN-01 | Bilah turbin     | abu-abu logam       | T      |
| WRN-02 | Poros turbin     | abu-abu logam       | T      |
| WRN-03 | Lampu kecil      | kuning hangat       | T      |
| WRN-04 | Papan lampu      | abu-abu gelap       | T      |
| WRN-05 | Dinding belakang | abu-abu gelap beton | T      |

## Roughness

| ID     | Material         | Nilai     | Status |
| ------ | ---------------- | --------- | ------ |
| RGH-01 | Bilah turbin     | 0,3–0,6   | T      |
| RGH-02 | Poros turbin     | 0,4–0,6   | T      |
| RGH-03 | Papan lampu      | 0,8–0,9   | T      |
| RGH-04 | Dinding belakang | 0,85–0,95 | T      |

## Realisme

| ID     | Parameter                 | Nilai                           | Status |
| ------ | ------------------------- | ------------------------------- | ------ |
| REA-01 | Referensi nyata           | (belum ditetapkan)              | ?      |
| REA-02 | Aperture (f-stop) / fokus | f/4, turbin                     | T      |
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

- Kamera tidak menembus objek: Kamera di Y = -5, turbin di Y = 0, jarak 5 m di depan turbin.
- Objek tidak saling bertabrakan: Turbin (0,0,0) Ø 3 m, lampu (1.2,-1,0.3) Ø 0,2 m, papan (1.2,-0.5,0.5), dinding (0,5,1). Semua terpisah.
- Objek muat di frame 9:16: Turbin Ø 3 m pada jarak 5 m dengan lensa 35 mm, sensor vertikal 36 mm → lebar frame ≈ 5 × 20,25 / 35 ≈ 2,9 m. Turbin 3 m hampir muat penuh; beri ruang tepi 15% atau geser kamera sedikit mundur jika perlu.
