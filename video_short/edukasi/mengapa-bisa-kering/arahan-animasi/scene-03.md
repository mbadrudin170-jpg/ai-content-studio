# Scene 03 — ESKALASI: Air yang Meresap

Ketentuan umum: `templates/00-umum.md`. Angka: `templates/parameter.md`.

## Tujuan Scene

Penonton memahami bahwa hujan yang jatuh di permukaan tanah tidak langsung menjadi cadangan air di bawah tanah — ada proses perantara yang memakan waktu. Air hujan yang meresap ke tanah bergerak sangat lambat melalui lapisan tanah dan batuan, tidak langsung mencapai sumur. Tidak ada visual akuifer atau sungai bawah tanah.

## Kutipan narasi

> Air yang meresap pun masih harus melewati lapisan tanah dan batuan sebelum menambah cadangan air di bawah tanah. Kecepatannya berbeda-beda. Di beberapa lapisan batuan, air bahkan bergerak sangat lambat.

## Lingkungan dan aset

- Lingkungan: Tanah dengan volume 3D, permukaan tanah basah oleh hujan, cutaway yang memperlihatkan ruang antara permukaan tanah dan lapisan bawah, air yang bergerak sangat lambat di antara lapisan tanah.
- Objek utama: Tanah dengan volume 3D, cutaway tanah yang memperlihatkan lapisan tanah dari permukaan hingga beberapa lapisan dalam, air di antara lapisan tanah yang bergerak sangat lambat tanpa terlihat sebagai sungai atau rongga besar.
- Koleksi Blender: SOIL, SOIL_LAYERS, CUTAWAY_SOIL, SURFACE_WATER, RAIN, CAMERA, LIGHTING, HELPERS

## Kontinuitas

- Tidak boleh berubah: Karakter hujan dari Scene 01 dan 02, palet atmosfer konsisten, material basah harus tetap memiliki karakter visual yang konsisten.
- Terbawa dari Scene sebelumnya: Karakter hujan dan palet atmosfer dari Scene 01 dan 02. Pindahkan focal point dari permukaan jalan ke tanah di bawah sumur.

## Informasi

- Boleh diperlihatkan: Tanah dengan volume 3D, cutaway yang memperlihatkan lapisan tanah, air di antara lapisan tanah yang bergerak sangat lambat, permukaan tanah basah oleh hujan.
- Ditahan: Posisi muka air tanah, zona penyimpan air tanah atau akuifer secara lengkap, jalur infiltrasi, sungai atau rongga air bawah tanah, jalur air yang menghubungkan hujan dengan sumur, air tanah sebagai sungai bawah tanah atau rongga besar berisi air.

## Material dan cahaya

| Bagian                | Warna (ID) | Roughness (ID) | Catatan                                                                       |
| --------------------- | ---------- | -------------- | ----------------------------------------------------------------------------- |
| Tanah basah permukaan | WRN-02     | RGH-02         | Coklat dengan berbagai nuansa, permukaan basah oleh hujan                     |
| Lapisan tanah dalam   | (baru)     | (baru)         | Coklat lebih gelap dari permukaan                                             |
| Air di antara lapisan | ANI-01     | RGH-02         | Partikel sangat kecil dan jarang, bergerak perlahan, bukan aliran atau sungai |
| CUTAWAY_TANAH         | WRN-07     | RGH-07         | Volume 3D dengan ketebalan nyata, coklat                                      |

- Cahaya: Dari atas seperti langit mendung agar permukaan tanah basah terlihat, tanpa gradasi dalam yang terlalu dramatis.
- Larangan atmosfer: Tidak menggunakan volumetric tebal, tidak menggunakan glare atau glow berlebihan, tidak menggunakan color grade bencana.

---

## Beat E1 — Hujan dan Permukaan Tanah Basah

- Narasi: (dari bagian ESKALASI naskah)
- Tujuan: Memperlihatkan hujan yang jatuh di permukaan tanah dan tanah yang menjadi basah.
- Aksi: Tetesan hujan jatuh vertikal, permukaan tanah basah oleh hujan, air mulai meresap sangat lambat ke dalam tanah.
- Larangan khusus: Tidak menampilkan air tanah sebagai sungai atau rongga besar, tidak menampilkan muka air tanah atau akuifer.
- Titik keluar: (lanjut ke E2 tanpa hard cut)

---

## Shot E-S01 — Wide Tinggi Di Atas Permukaan Tanah

- Beat yang dicakup: E1
- Framing: Wide tinggi
- Kamera: CAM-08
- Gerakan:
  1. Kamera berada di posisi tinggi di atas permukaan tanah, menampilkan wide shot hujan yang jatuh dan tanah basah.
- Aksi objek: Tetesan hujan jatuh vertikal, permukaan tanah basah.
- Titik masuk: Frame pertama sudah memperlihatkan hujan dan tanah basah.
- Transisi keluar: Cut ke Shot berikutnya.

---

## Beat E2 — Air Meresap Ke Dalam Tanah

- Narasi: (dari bagian ESKALASI naskah)
- Tujuan: Memperlihatkan air yang meresap ke dalam tanah dengan kecepatan sangat lambat.
- Aksi: Air meresap sangat lambat di antara lapisan tanah, tidak terlihat sebagai aliran atau sungai, permukaan tanah tetap basah oleh hujan.
- Larangan khusus: Tidak menampilkan air sebagai aliran mencolok, tidak menampilkan muka air tanah atau akuifer.
- Titik keluar: (lanjut ke E3 tanpa hard cut)

---

## Shot E-S02 — Close-up Dekat Permukaan Tanah

- Beat yang dicakup: E2
- Framing: Close-up dekat permukaan
- Kamera: CAM-09
- Gerakan:
  1. Kamera dekat dengan permukaan tanah, menampilkan detail tetesan hujan dan tanah basah.
- Aksi objek: Tetesan hujan menghantam permukaan, air mulai meresap sangat lambat.
- Titik masuk: Cut dari Shot sebelumnya.
- Transisi keluar: Cut ke Shot berikutnya.

---

## Beat E3 — Cutaway Tanah Volume 3D

- Narasi: (dari bagian ESKALASI naskah)
- Tujuan: Memperlihatkan lapisan tanah dengan volume 3D melalui cutaway.
- Aksi: Cutaway tanah memperlihatkan lapisan tanah dari permukaan hingga beberapa lapisan dalam, ruang di antara lapisan terlihat gelap tanpa air sungai.
- Larangan khusus: Tidak menampilkan air tanah sebagai sungai atau rongga besar, tidak menampilkan muka air tanah atau akuifer.
- Titik keluar: (lanjut ke E4 tanpa hard cut)

---

## Shot E-S03 — Di Samping Tanah, Volume 3D

- Beat yang dicakup: E3
- Framing: Di samping tanah, menampilkan volume 3D
- Kamera: CAM-10
- Gerakan:
  1. Kamera berada di samping tanah, menampilkan cutaway tanah dengan volume 3D dan lapisan tanah.
- Aksi objek: Tanah dengan volume 3D, cutaway yang memperlihatkan lapisan tanah.
- Titik masuk: Cut dari Shot sebelumnya.
- Transisi keluar: Cut ke Shot berikutnya.

---

## Beat E4 — Air Di Antara Lapisan Tanah

- Narasi: (dari bagian ESKALASI naskah)
- Tujuan: Memperlihatkan air yang bergerak sangat lambat di antara lapisan tanah, tidak langsung mencapai sumur.
- Aksi: Air di antara lapisan tanah bergerak sangat lambat tanpa gerak mencolok, menunjukkan adanya jeda waktu antara hujan turun dan air mencapai lapisan bawah.
- Larangan khusus: Tidak menampilkan air sebagai aliran mencolok, tidak menampilkan muka air tanah atau akuifer.
- Titik keluar: Tahan komposisi ketika penonton memahami jeda waktu antara hujan dan air di bawah tanah.

---

## Shot E-S04 — Dekat Bagian Dalam Lapisan Tanah

- Beat yang dicakup: E4
- Framing: Dekat bagian dalam lapisan tanah
- Kamera: CAM-11
- Gerakan:
  1. Kamera dekat dengan bagian dalam lapisan tanah, menampilkan air yang bergerak sangat lambat di antara lapisan.
- Aksi objek: Air di antara lapisan tanah bergerak sangat lambat, permukaan tanah basah oleh hujan.
- Titik masuk: Cut dari Shot sebelumnya.
- Transisi keluar: Kontinuer (akhir dari Scene 03, sambungan ke Scene berikutnya)

---

## Audio

- Ambience: Hujan di sekitar tanah, suara lembas tanpa suara gemericik bawah tanah.
- SFX: Tidak ada suara gemericik bawah tanah, tidak ada SFX yang menyiratkan aliran air di akuifer.
- Musik: Mengikuti konsep audio proyek, tidak boleh menutupi kata pertama.
- Jeda narasi: Setelah audio final tersedia, sesuaikan panjang shot berdasarkan ucapan aktual.
