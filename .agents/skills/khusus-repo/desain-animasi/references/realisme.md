# Panduan Realisme

Material prosedural dari `realisme.py` cukup untuk jarak sedang. Untuk close-up pakai tekstur foto (albedo, roughness, normal).

## Bentuk dan skala

- Pakai ukuran asli. Skala salah merusak fokus, fisika, dan cahaya.
- Bevel semua tepi keras (0,5-5 mm untuk benda seukuran tangan sampai perabot).
- Pecah keseragaman: rotasi, ukuran, dan jarak objek berulang diacak sedikit.
- Benda menyentuh permukaan, tidak melayang dan tidak tembus.

## Material (Principled BSDF)

| Material      | Albedo sRGB            | Roughness | Catatan             |
| ------------- | ---------------------- | --------- | ------------------- |
| Kayu          | 160,120,80             | 0,6-0,8   | pernis: tambah Coat |
| Beton         | 140                    | 0,8-0,95  | bump kasar          |
| Plastik hitam | 35-45                  | 0,3-0,6   |                     |
| Kain          | maks 230               | 0,8-1,0   | Sheen 0,3-0,6       |
| Kulit manusia | 230,180,160 / 90,60,45 | 0,4-0,6   | Subsurface, IOR 1,4 |
| Daun/rumput   | 75,110,45              | 0,6-0,8   |                     |
| Air           | putih, Transmission 1  | 0-0,05    | IOR 1,33            |
| Kaca          | putih, Transmission 1  | 0         | IOR 1,5             |
| Besi/baja     | 196,199,199            | 0,3-0,6   | Metallic 1          |
| Emas          | 255,226,155            | 0,1-0,35  | Metallic 1          |

- Metallic hanya 0 atau 1, kecuali batas campuran.
- Hindari hitam 0 atau putih 255.
- Roughness harus bervariasi. Ini pembeda terbesar antara "plastik" dan nyata.
- Tekstur warna: sRGB. Roughness, metallic, normal, height: Non-Color.
- Sumber tekstur dan HDRI bebas pakai (CC0): Poly Haven, ambientCG. Catat asal tiap aset.

## Cahaya

- Mulai dari satu sumber utama yang jelas, lalu isi secukupnya.
- HDRI untuk pantulan dan cahaya sekitar; matahari atau area light untuk bentuk.
- Sumber besar menghasilkan bayangan lembut, sumber kecil bayangan tajam.
- Rim light memisahkan objek dari latar.
- Jangan menambah lampu untuk menutupi exposure yang salah; atur exposure.
- View transform AgX.
- Langit fisik gelap di bawah horizon: selalu beri lantai dan latar, atau pakai HDRI.

## Kamera

| Kebutuhan        | Lensa     | f-stop |
| ---------------- | --------- | ------ |
| Tempat luas      | 24-35 mm  | 5,6-8  |
| Objek atau orang | 50-85 mm  | 2-4    |
| Makro            | 90-105 mm | 4-8    |

- Depth of field secukupnya; objek penting harus tajam.
- Motion blur aktif, shutter 0,5.
- Gerak kamera punya awal dan akhir yang halus. Handheld hanya jika ceritanya cocok.

## Atmosfer dan akhir

- Kabut tipis atau debu hanya jika tempatnya masuk akal dan tidak dilarang arahan.
- Glare, vignette, dan grain tipis saja. Jika terlihat sebagai efek, kurangi.

## Diagnosis

| Gejala                  | Penyebab umum                             | Perbaikan                                               |
| ----------------------- | ----------------------------------------- | ------------------------------------------------------- |
| Seperti plastik         | roughness seragam                         | variasi roughness, bump halus                           |
| Seperti mainan/miniatur | skala salah, blur berlebih                | ukuran asli, naikkan f-stop                             |
| Datar                   | cahaya dari depan, tanpa kontras          | key dari samping, kurangi fill                          |
| Melayang                | tanpa bayangan kontak                     | tempelkan ke permukaan, cek ukuran lampu                |
| Terlalu CG              | tepi tajam, terlalu bersih                | bevel, noda, ketidakteraturan                           |
| Gerak kaku              | interpolasi linear, semua mulai bersamaan | lihat `gerak.md`                                        |
| Bercak atau berkedip    | samples kurang, noise                     | naikkan samples, sumber cahaya lebih besar, cek denoise |
