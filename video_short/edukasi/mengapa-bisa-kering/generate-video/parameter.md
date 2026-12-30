# Parameter Produksi: Mengapa Bisa Kering

Status: T = tetap, C = contoh, A = asumsi, ? = belum diputuskan

## Kamera

| ID     | Shot  | Parameter              | Nilai              | Status |
| ------ | ----- | ---------------------- | ------------------ | ------ |
| CAM-01 | H-S01 | Posisi awal (X, Y, Z)  | (?, ?, 0.4)        | C      |
| CAM-02 | H-S01 | Posisi akhir (X, Y, Z) | (0, 0, -2.2)       | C      |
| CAM-03 | H-S01 | Lensa                  | (tidak ditentukan) | ?      |
| CAM-04 | R-S01 | Posisi awal (X, Y, Z)  | (tidak ditentukan) | ?      |
| CAM-05 | R-S02 | Posisi awal (X, Y, Z)  | (tidak ditentukan) | ?      |
| CAM-06 | R-S03 | Posisi awal (X, Y, Z)  | (tidak ditentukan) | ?      |
| CAM-07 | R-S04 | Posisi awal (X, Y, Z)  | (tidak ditentukan) | ?      |

## Ukuran objek

| ID     | Objek           | Parameter         | Nilai       | Status |
| ------ | --------------- | ----------------- | ----------- | ------ |
| UKR-01 | Bibir sumur     | Tinggi            | 0.8 m       | C      |
| UKR-02 | Sumur           | Kedalaman         | 3.0 m       | C      |
| UKR-03 | Kamera (fase 2) | Posisi Z          | 1.3–1.5 m   | C      |
| UKR-04 | Kamera (fase 4) | Posisi Z akhir    | -2.2 m      | C      |
| UKR-05 | Tanah           | Displace strength | 0.02–0.05 m | C      |

## Warna

| ID     | Bagian                     | Hex                                                  |
| ------ | -------------------------- | ---------------------------------------------------- |
| WRN-01 | Dinding sumur dan bibir    | #7A7A7A hingga #5A5A5A                               |
| WRN-02 | Tanah halaman basah        | #8F4838, #B57060, #3D1A12                            |
| WRN-03 | Tepi lumpur basah          | #4A1E15 hingga #632A1E                               |
| WRN-04 | Air limpasan tipis         | #DFB9B0 hingga #C7998E                               |
| WRN-05 | Dinding beton bagian dalam | #7A7A7A hingga #5A5A5A                               |
| WRN-06 | Dasar sumur basah          | #7A7A7A hingga #5A5A5A, #4A4A4A (basah)              |
| WRN-07 | Tanah dangkal cutaway      | #8F4838, #632A1E, #B57060                            |
| WRN-08 | Jalan beraspal tertutup    | Coklat abu-abu gelap                                 |
| WRN-09 | Air limpasan jalan         | #DFB9B0 hingga #C7998E                               |
| WRN-10 | Kerb/trotoar               | Abu-abu kehitaman                                    |
| WRN-11 | Genteng Plentong Bulat     | Terakota matte, merah bata hingga oranye kecokelatan |
| WRN-12 | Air di permukaan atap      | #DFB9B0                                              |
| WRN-13 | Lapisan pendukung jalan    | Abu-abu kehitaman                                    |
| WRN-14 | Tanah konseptual cutaway   | #8F4838                                              |
| WRN-15 | Langit dasar               | #0B1B33                                              |
| WRN-16 | Bayangan awan              | #060B14                                              |
| WRN-17 | Bidang awan terang         | #172A43                                              |
| WRN-18 | Tepi awan                  | #243C5A                                              |
| WRN-19 | Pantulan atmosfer dingin   | #314B68                                              |

## Roughness

| ID     | Material                   | Nilai                                 |
| ------ | -------------------------- | ------------------------------------- |
| RGH-01 | Dinding sumur dan bibir    | 0.60–0.80                             |
| RGH-02 | Tanah halaman basah        | 0.08–0.55                             |
| RGH-03 | Tepi lumpur basah          | 0.15–0.30                             |
| RGH-04 | Air limpasan tipis         | 0.02–0.05                             |
| RGH-05 | Dinding beton bagian dalam | 0.60–0.80                             |
| RGH-06 | Dasar sumur basah          | 0.30–0.45 (basah), 0.55–0.65 (kering) |
| RGH-07 | Tanah dangkal cutaway      | 0.45–0.55                             |
| RGH-08 | Jalan beraspal tertutup    | 0.50–0.65                             |
| RGH-09 | Air limpasan jalan         | 0.02–0.05                             |
| RGH-10 | Kerb/trotoar               | 0.60–0.70                             |
| RGH-11 | Genteng Plentong Bulat     | 0.45–0.55                             |
| RGH-12 | Air di permukaan atap      | 0.03                                  |
| RGH-13 | Lapisan pendukung jalan    | 0.55–0.65                             |
| RGH-14 | Tanah konseptual cutaway   | 0.45–0.55                             |

## Render

| ID     | Parameter | Nilai              | Status |
| ------ | --------- | ------------------ | ------ |
| RND-01 | Resolusi  | 1080 × 1920 (9:16) | T      |
| RND-02 | Engine    | CYCLES / EEVEE     | ?      |
| RND-03 | Samples   | (tidak ditentukan) | ?      |
| RND-04 | Seed      | (tidak ditentukan) | ?      |
