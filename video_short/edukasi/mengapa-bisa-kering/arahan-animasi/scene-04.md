# Scene 04 — [KONTEKS]: Air Hujan Tidak Langsung Masuk Cadangan

Ketentuan umum: `templates/00-umum.md`. Angka: `templates/parameter.md`.

## Tujuan Scene

Penonton memahami bahwa hujan yang jatuh di permukaan tanah tidak langsung menjadi cadangan air di bawah tanah — ada proses perantara yang memakan waktu.

## Kutipan narasi

> Karena air hujan yang jatuh tidak otomatis masuk ke cadangan air tanah.

## Lingkungan dan aset

- Lingkungan: Tanah dengan volume 3D, permukaan tanah basah oleh hujan, cutaway yang memperlihatkan ruang antara permukaan tanah dan lapisan bawah, air yang tidak langsung mencapai lapisan bawah.
- Objek utama: Tanah dengan volume 3D, cutaway tanah yang memperlihatkan ruang antara permukaan dan lapisan bawah, air di antara lapisan tanah yang menunjukkan jeda waktu.
- Koleksi Blender: SOIL, SOIL_LAYERS, CUTAWAY_SOIL, SURFACE_WATER, RAIN, CAMERA, LIGHTING, HELPERS

## Kontinuitas

- Tidak boleh berubah: Karakter hujan dari Scene 01–03, palet atmosfer konsisten, material basah harus tetap memiliki karakter visual yang konsisten.
- Terbawa dari Scene sebelumnya: Karakter hujan dan palet atmosfer dari Scene 01–03. Pindahkan focal point dari lapisan tanah dalam ke konteks air hujan yang tidak langsung masuk cadangan.

## Informasi

- Boleh diperlihatkan: Tanah dengan volume 3D, cutaway yang memperlihatkan ruang antara permukaan dan lapisan bawah, permukaan tanah basah oleh hujan.
- Ditahan: Posisi muka air tanah, zona penyimpan air tanah atau akuifer secara lengkap, jalur infiltrasi, sungai atau rongga air bawah tanah.

## Material dan cahaya

| Bagian                | Warna (ID) | Roughness (ID) | Catatan                                                                       |
| --------------------- | ---------- | -------------- | ----------------------------------------------------------------------------- |
| Tanah basah permukaan | WRN-02     | RGH-02         | Coklat dengan berbagai nuansa, permukaan basah oleh hujan                     |
| Lapisan tanah dalam   | (baru)     | (baru)         | Coklat lebih gelap dari permukaan                                             |
| Air di antara lapisan | ANI-01     | RGH-02         | Partikel sangat kecil dan jarang, bergerak perlahan, bukan aliran atau sungai |
| CUTAWAY_TANAH_KONTEKS | WRN-07     | RGH-07         | Volume 3D dengan ketebalan nyata, coklat                                      |

- Cahaya: Dari atas seperti langit mendung agar permukaan tanah basah terlihat, tanpa gradasi dalam yang terlalu dramatis.
- Larangan atmosfer: Tidak menggunakan volumetric tebal, tidak menggunakan glare atau glow berlebihan, tidak menggunakan color grade bencana.

---

## Beat K1 — Hujan Di Permukaan Tanah

- Narasi: (dari bagian KONTEKS naskah)
- Tujuan: Memperlihatkan hujan yang jatuh di permukaan tanah.
- Aksi: Tetesan hujan jatuh vertikal, permukaan tanah basah oleh hujan.
- Larangan khusus: Tidak menampilkan air tanah sebagai sungai atau rongga besar.
- Titik keluar: (lanjut ke K2 tanpa hard cut)

---

## Shot K-S01 — Tinggi Di Atas Tanah Basah

- Beat yang dicakup: K1
- Framing: Wide tinggi
- Kamera: CAM-12
- Gerakan:
  1. Kamera berada di posisi tinggi di atas tanah basah, menampilkan wide shot hujan yang jatuh.
- Aksi objek: Tetesan hujan jatuh vertikal, permukaan tanah basah.
- Titik masuk: Frame pertama sudah memperlihatkan hujan dan tanah basah.
- Transisi keluar: Cut ke Shot berikutnya.

---

## Beat K2 — Air Tidak Langsung Mencapai Lapisan Bawah

- Narasi: (dari bagian KONTEKS naskah)
- Tujuan: Memperlihatkan bahwa air hujan tidak langsung mencapai cadangan air di bawah tanah.
- Aksi: Air meresap sangat lambat di antara lapisan tanah, tidak terlihat sebagai aliran atau sungai, menunjukkan jeda waktu.
- Larangan khusus: Tidak menampilkan air sebagai aliran mencolok, tidak menampilkan muka air tanah atau akuifer.
- Titik keluar: (lanjut ke K3 tanpa hard cut)

---

## Shot K-S02 — Dekat Permukaan Tanah

- Beat yang dicakup: K2
- Framing: Close-up dekat permukaan
- Kamera: CAM-13
- Gerakan:
  1. Kamera dekat dengan permukaan tanah, menampilkan detail tetesan hujan dan tanah basah.
- Aksi objek: Tetesan hujan menghantam permukaan, air mulai meresap sangat lambat.
- Titik masuk: Cut dari Shot sebelumnya.
- Transisi keluar: Cut ke Shot berikutnya.

---

## Beat K3 — Cutaway Tanah, Ruang Antara Lapisan

- Narasi: (dari bagian KONTEKS naskah)
- Tujuan: Memperlihatkan ruang antara permukaan tanah dan lapisan bawah melalui cutaway.
- Aksi: Cutaway tanah memperlihatkan volume 3D tanah dan ruang di antara lapisan, air tidak langsung mencapai lapisan bawah.
- Larangan khusus: Tidak menampilkan air tanah sebagai sungai atau rongga besar, tidak menampilkan muka air tanah atau akuifer.
- Titik keluar: (lanjut ke K4 tanpa hard cut)

---

## Shot K-S03 — Di Samping Tanah, Volume 3D

- Beat yang dicakup: K3
- Framing: Di samping tanah, menampilkan volume 3D
- Kamera: CAM-14
- Gerakan:
  1. Kamera berada di samping tanah, menampilkan cutaway tanah dengan volume 3D.
- Aksi objek: Tanah dengan volume 3D, cutaway yang memperlihatkan ruang antara lapisan.
- Titik masuk: Cut dari Shot sebelumnya.
- Transisi keluar: Cut ke Shot berikutnya.

---

## Beat K4 — Jeda Waktu Antara Hujan dan Air Di Bawah

- Narasi: (dari bagian KONTEKS naskah)
- Tujuan: Memperlihatkan adanya jeda waktu antara hujan turun dan air mencapai lapisan bawah tanah.
- Aksi: Air di antara lapisan tanah bergerak sangat lambat, menunjukkan jeda waktu.
- Larangan khusus: Tidak menampilkan air sebagai aliran mencolok, tidak menampilkan muka air tanah atau akuifer.
- Titik keluar: Tahan komposisi ketika penonton memahami bahwa hujan tidak langsung menjadi cadangan air di bawah tanah.

---

## Shot K-S04 — Dekat Bagian Dalam Lapisan Tanah

- Beat yang dicakup: K4
- Framing: Dekat bagian dalam lapisan tanah
- Kamera: CAM-15
- Gerakan:
  1. Kamera dekat dengan bagian dalam lapisan tanah, menampilkan air yang bergerak sangat lambat di antara lapisan.
- Aksi objek: Air di antara lapisan tanah bergerak sangat lambat, permukaan tanah basah oleh hujan.
- Titik masuk: Cut dari Shot sebelumnya.
- Transisi keluar: Kontinuer (akhir dari Scene 04, sambungan ke Scene berikutnya)

---

## Audio

- Ambience: Hujan di sekitar tanah, suara lembas tanpa suara gemericik bawah tanah.
- SFX: Tidak ada suara gemericik bawah tanah, tidak ada SFX yang menyiratkan aliran air di akuifer.
- Musik: Mengikuti konsep audio proyek, tidak boleh menutupi kata pertama.
- Jeda narasi: Setelah audio final tersedia, sesuaikan panjang shot berdasarkan ucapan aktual.
