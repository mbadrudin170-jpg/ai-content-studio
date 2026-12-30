# Parameter Produksi: {{JUDUL_VIDEO}}

Status: T = tetap, C = contoh, A = asumsi, ? = belum diputuskan

## Kamera

| ID     | Shot        | Parameter              | Nilai     | Status |
| ------ | ----------- | ---------------------- | --------- | ------ |
| CAM-01 | {{ID_SHOT}} | Posisi awal (X, Y, Z)  | {{NILAI}} | ?      |
| CAM-02 | {{ID_SHOT}} | Posisi akhir (X, Y, Z) | {{NILAI}} | ?      |
| CAM-03 | {{ID_SHOT}} | Lensa                  | {{mm}}    | ?      |

## Ukuran objek

| ID     | Objek     | Parameter                         | Nilai | Status |
| ------ | --------- | --------------------------------- | ----- | ------ |
| UKR-01 | {{OBJEK}} | {{tinggi / diameter / kedalaman}} | {{m}} | ?      |

## Warna

| ID     | Bagian     | Hex         |
| ------ | ---------- | ----------- |
| WRN-01 | {{BAGIAN}} | {{#RRGGBB}} |

## Roughness

| ID     | Material     | Nilai         |
| ------ | ------------ | ------------- |
| RGH-01 | {{MATERIAL}} | {{0,00–1,00}} |

## Realisme

| ID     | Parameter                 | Nilai                       | Status |
| ------ | ------------------------- | --------------------------- | ------ |
| REA-01 | Referensi nyata           | {{FILE_ATAU_TAUTAN}}        | ?      |
| REA-02 | Aperture (f-stop) / fokus | {{f/ .. , objek}}           | ?      |
| REA-03 | Shutter motion blur       | 0,5                         | A      |
| REA-04 | HDRI / arah matahari      | {{NAMA / derajat}}          | ?      |
| REA-05 | Exposure                  | {{EV}}                      | ?      |
| REA-06 | Kamera                    | {{diam / dolly / handheld}} | ?      |

## Render

| ID     | Parameter | Nilai              |
| ------ | --------- | ------------------ |
| RND-01 | Resolusi  | {{LEBAR × TINGGI}} |
| RND-02 | Engine    | {{CYCLES / EEVEE}} |
| RND-03 | Samples   | {{JUMLAH}}         |
| RND-04 | Seed      | {{ANGKA}}          |
