# Scene 02 — REVEAL: Limpasan di Atas Permukaan

Ketentuan umum: `templates/00-umum.md`. Angka: `templates/parameter.md`.

## Tujuan Scene

Memperlihatkan bahwa hujan yang mengenai permukaan tertutup seperti jalan beraspal dan atap miring dapat menjadi limpasan yang bergerak di atas permukaan menuju bagian lebih rendah atau saluran pembuangan. Penonton harus memahami bahwa air dapat tetap berada di atas permukaan dan bergerak mengikuti kemiringannya.

## Kutipan narasi

> Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah.

## Lingkungan dan aset

- Lingkungan: Segmen jalan beraspal tertutup, kemiringan permukaan, kerb/trotoar, tepi limpasan, lapisan permukaan jalan, lapisan pendukung tepat di bawahnya. Satu bidang atap miring, genteng Plentong Bulat, profil gelombang S, lisplang, talang sederhana. Mesh/curve/instancing air permukaan, tetesan hujan 3D, percikan kecil di titik kontak, aliran dangkal mengikuti permukaan jalan dan atap.
- Objek utama: Segmen jalan beraspal tertutup dengan kemiringan permukaan, kerb/trotoar, segmen atap miring dengan genteng Plentong Bulat profil gelombang S, lisplang dan talang, geometri air permukaan, sistem hujan 3D, percikan air, cutaway jalan dangkal.
- Koleksi Blender: ROAD, ROAD_KERB, ROOF, ROOF_TILES, GUTTER, SURFACE_WATER, RAIN, SPLASH, ROAD_CUTAWAY, CAMERA, LIGHTING, HELPERS

## Kontinuitas

- Tidak boleh berubah: Karakter hujan dari Scene 01, palet atmosfer biru navy gelap, material basah harus tetap memiliki karakter visual yang konsisten.
- Terbawa dari Scene sebelumnya: Karakter hujan dan palet atmosfer dari Scene 01. Pindahkan focal point dari sumur menuju permukaan jalan.

## Informasi

- Boleh diperlihatkan: Jalan beraspal tertutup, atap miring dengan genteng, air limpasan di atas permukaan, aliran air menuju tepi, cutaway dangkal jalan.
- Ditahan: Air menembus aspal, jalur infiltrasi, animasi panah yang menunjukkan air masuk ke dalam tanah, pori tanah berisi air, muka air tanah, akuifer, aliran bawah tanah, profil geologi yang terlalu luas.

## Material dan cahaya

| Bagian                   | Warna (ID) | Roughness (ID) | Catatan                                                                                |
| ------------------------ | ---------- | -------------- | -------------------------------------------------------------------------------------- |
| Jalan beraspal tertutup  | WRN-08     | RGH-08         | Bump halus untuk tekstur butiran aspal, wetness meningkatkan kilau secara selektif     |
| Air limpasan jalan       | WRN-09     | RGH-09         | Tanpa normal/bump, memantulkan langit mendung secara halus                             |
| Kerb/trotoar             | WRN-10     | RGH-10         | —                                                                                      |
| Genteng Plentong Bulat   | WRN-11     | RGH-11         | Profil gelombang S, tidak menggunakan glazur atau kilap berlebihan, belang gelap alami |
| Air di permukaan atap    | WRN-12     | RGH-12         | Permukaan relatif rata, tidak menembus atau merembes                                   |
| Lapisan pendukung jalan  | WRN-13     | RGH-13         | —                                                                                      |
| Tanah konseptual cutaway | WRN-14     | RGH-14         | —                                                                                      |

- Cahaya: Sidelight/backlight lembut agar tetesan dan lapisan air terlihat. Langit hanya menjadi konteks atmosfer.
- Larangan atmosfer: Hindari kabut tebal, glare berlebihan, dan color grade bencana. Gunakan volumetric tipis dan terbatas hanya jika membantu membaca hujan.

---

## Beat R1 — Limpasan Air di Jalan

- Narasi: "Kalau hujan jatuh di jalan"
- Tujuan: Memperlihatkan hujan yang mengenai jalan tertutup dan membentuk limpasan di atas permukaan aspal.
- Aksi: Jalan sudah basah sejak awal Shot. Hujan sudah berlangsung. Tetesan menghantam permukaan aspal. Percikan kecil muncul saat terjadi kontak. Lapisan air tipis mulai berkumpul menjadi aliran dangkal. Air bergerak mengikuti kemiringan jalan. Aliran menuju tepi jalan. Kerb/trotoar menjadi acuan arah aliran.
- Larangan khusus: Jangan membuat genangan besar. Jangan membuat banjir. Jangan membuat air menghilang tanpa jalur yang terlihat. Jangan menunjukkan air menembus aspal.
- Titik keluar: Ketika narator menyebut "atau atap". Arah aliran diagonal menjadi dasar match cut ke Shot berikutnya.

---

## Shot R-S01 — Close-up Rendah Jalan Basah

- Beat yang dicakup: R1
- Framing: Close-up rendah
- Kamera: CAM-04
- Gerakan:
  1. Kamera dekat dengan permukaan jalan, sudut tiga perempat. Tekstur aspal harus terlihat. Kemiringan jalan cukup terbaca. Kerb/trotoar menjadi acuan spasial.
  2. Kamera tracking pendek mengikuti air menuju kerb.
- Aksi objek: Hujan menghantam aspal. Percikan terjadi pada titik kontak. Air membentuk lapisan tipis. Lapisan air berkumpul menjadi aliran kecil.
- Titik masuk: Frame pertama jalan sudah basah, hujan sudah berlangsung.
- Transisi keluar: Match cut (arah aliran diagonal menjadi dasar match cut ke Shot berikutnya)

---

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: Ketika narator menyebut "atau atap"

---

## Beat R2 — Limpasan Air di Atap

- Narasi: "atau atap"
- Tujuan: Memperlihatkan contoh lain permukaan tertutup, yaitu atap miring. Penonton memahami bahwa air dapat mengikuti kemiringan permukaan atap menuju bagian tepi.
- Aksi: Bidang atap miring terlihat jelas. Genteng tersusun berulang. Hujan menghantam genteng. Air mengikuti kemiringan atap. Air mengalir melalui cekungan genteng. Aliran menuju lisplang atau talang. Aliran dapat terbagi menjadi beberapa alur kecil sesuai bentuk permukaan.
- Larangan khusus: Air tidak bergerak menembus genteng. Air tidak mengalir menanjak. Air tidak merembes ke dalam material. Jangan membuat talang tersumbat. Jangan membuat air meluap ekstrem. Jangan menambahkan pancuran besar yang tidak disebut narasi.
- Titik keluar: Saat narator melanjutkan "airnya cenderung mengalir di permukaan". Kamera mendekat ke salah satu alur air.

---

## Shot R-S02 — Match Cut ke Bidang Atap

- Beat yang dicakup: R2
- Framing: (bidang atap miring)
- Kamera: CAM-05
- Gerakan:
  1. Kamera memperlihatkan bidang atap miring. Kemiringan kamera harus membuat bentuk atap mudah dipahami. Arah gerak air pada layar mempertahankan arah diagonal Shot R-S01.
  2. Kamera mengikuti aliran dari bagian atas atap menuju tepi. Gerakan air mempertahankan screen direction dari Shot sebelumnya.
- Aksi objek: Air mengalir melalui cekungan genteng. Aliran menuju lisplang atau talang.
- Titik masuk: Match cut dari jalan menuju atap.
- Transisi keluar: Cut-in/close-up untuk mengikuti aliran air yang sudah terlihat.

---

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: Saat narator melanjutkan "airnya cenderung mengalir di permukaan"

---

## Beat R3 — Air Mengalir di Atas Permukaan

- Narasi: "airnya cenderung mengalir di permukaan"
- Tujuan: Memperjelas hubungan antara air dan permukaan material. Penonton harus dapat melihat bahwa air berada di atas material dan bergerak mengikuti kemiringannya.
- Aksi: Pilih salah satu permukaan yang sudah diperlihatkan pada R1 atau R2. Air tampak sebagai lapisan tipis. Beberapa alur kecil dapat menyatu atau berpisah secara wajar. Gerakan mengikuti kemiringan dan kontur permukaan. Tekstur material dasar tetap terlihat melalui air. Kecepatan air dapat berubah sedikit sesuai kemiringan dan kontur. Arah gerakan tetap konsisten menuju bagian lebih rendah.
- Larangan khusus: Air tidak boleh melompat. Air tidak boleh mengalir menanjak. Air tidak boleh berpindah tanpa sebab. Jangan membuat air menutupi seluruh tekstur material. Jangan menggunakan depth of field terlalu sempit sehingga arah aliran tidak terbaca.
- Titik keluar: Ketika narator mulai mengatakan "bukan meresap ke tanah". Kamera mulai membuka konteks permukaan melalui reveal geometri.

---

## Shot R-S03 — Macro Tracking Aliran Permukaan

- Beat yang dicakup: R3
- Framing: Macro/close-up sangat rendah
- Kamera: CAM-06
- Gerakan:
  1. Kamera sejajar dengan permukaan. Fokus pada bidang kontak air dan material. Tekstur material tetap terlihat. Depth of field harus cukup lebar untuk mempertahankan keterbacaan arah aliran.
  2. Kamera melakukan tracking sejajar permukaan. Kamera mengikuti aliran air. Gerakan kamera mengikuti screen direction yang sudah terbentuk. Tidak perlu orbit atau pergerakan tambahan yang tidak mendukung penjelasan.
- Aksi objek: Lapisan tipis bergerak. Alur kecil dapat bergabung. Aliran mengikuti kemiringan dan kontur. Refleksi dan highlight membantu menunjukkan bahwa air berada di atas material.
- Titik masuk: Kamera mendekat ke salah satu alur air.
- Transisi keluar: Reveal geometri saat frasa "bukan meresap ke tanah"

---

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: Ketika narator mulai mengatakan "bukan meresap ke tanah"

---

## Beat R4 — Penegasan Limpasan, Bukan Infiltrasi

- Narasi: "bukan meresap ke tanah."
- Tujuan: Menegaskan secara visual bahwa pada contoh jalan tertutup, air mengalir di atas permukaan dan bergerak menuju tepi, bukan menembus permukaan jalan.
- Aksi: Cutaway dangkal pada contoh jalan tertutup. Lapisan permukaan jalan terlihat. Lapisan pendukung tepat di bawah jalan terlihat. Sedikit tanah di bagian tepi terlihat. Air tetap berada di sisi atas permukaan jalan. Aliran bergerak menyamping menuju tepi.
- Larangan khusus: Jangan memperlihatkan air menembus aspal, jalur infiltrasi, animasi panah yang menunjukkan air masuk ke dalam tanah, pori tanah berisi air, muka air tanah, akuifer, aliran bawah tanah, profil geologi yang terlalu luas. Bagian bawah penampang tidak diperluas menjadi penjelasan geologi.
- Titik keluar: Tahan komposisi setelah hubungan permukaan, air, dan lapisan pendukung terbaca. Aliran air tetap bergerak keluar frame menuju tepi.

---

## Shot R-S04 — Reveal Cutaway Jalan

- Beat yang dicakup: R4
- Framing: Cutaway 3D dengan ketebalan dan volume nyata
- Kamera: CAM-07
- Gerakan:
  1. Kamera melakukan pull-back. Sedikit arc ke samping untuk memperlihatkan hubungan permukaan dengan lapisan di bawahnya. Tidak perlu orbit penuh. Pertahankan arah aliran yang sudah dibangun pada Shot sebelumnya.
  2. (tidak ada fase tambahan)
- Aksi objek: Air tetap bergerak lateral menuju tepi jalan. Tidak ada aliran yang menembus lapisan aspal. Tidak ada air yang menghilang tanpa jalur terlihat.
- Titik masuk: Kamera mulai membuka konteks permukaan melalui reveal geometri.
- Transisi keluar: Kontinuer (aliran air tetap bergerak keluar frame menuju tepi)

---

## Audio

- Ambience: (tidak ditentukan spesifik untuk shot ini)
- SFX: (tidak ditentukan spesifik untuk shot ini)
- Musik: (tidak ditentukan spesifik untuk shot ini)
- Jeda narasi: (tidak ditentukan spesifik untuk shot ini)

---

## Transisi antar-Scene dan Shot

### SCENE 01 ke SCENE 02

Transisi menggunakan hard cut yang disengaja pada awal kutipan [REVEAL]. Pertahankan karakter hujan, palet atmosfer, kualitas material basah. Pindahkan focal point dari sumur menuju permukaan jalan.

### SHOT R-S01 ke SHOT R-S02

Gunakan match cut arah gerak air dan komposisi diagonal. Perubahan jalan ke atap merupakan pergantian contoh, bukan perpindahan fisik air yang sama.

### SHOT R-S02 ke SHOT R-S03

Gunakan cut-in/close-up untuk mengikuti aliran air yang sudah terlihat. Pertahankan arah screen direction.

### SHOT R-S03 ke SHOT R-S04

Gunakan reveal geometri saat frasa "bukan meresap ke tanah". Perubahan skala harus menjelaskan posisi air di atas permukaan, bukan membuka mekanisme infiltrasi.

### SCENE 02 ke [ESKALASI]

Pertahankan arah aliran menuju tepi sebagai titik sambung. Penampang tanah yang lebih luas dan proses infiltrasi baru boleh diperlihatkan saat narator mulai mengucapkan "Air yang meresap pun..."
