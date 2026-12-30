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

## Render

| ID     | Parameter | Nilai              |
| ------ | --------- | ------------------ |
| RND-01 | Resolusi  | {{LEBAR × TINGGI}} |
| RND-02 | Engine    | {{CYCLES / EEVEE}} |
| RND-03 | Samples   | {{JUMLAH}}         |
| RND-04 | Seed      | {{ANGKA}}          |
