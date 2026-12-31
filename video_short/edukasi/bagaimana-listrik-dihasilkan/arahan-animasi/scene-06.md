# Scene 06 — [BUKTI]: Kabel dan Transformator

Ketentuan umum: `00-umum.md`. Angka: tidak ada file parameter terpisah.

## Tujuan Scene

Penonton memahami bahwa listrik dikirim melalui kabel dan transformator mengubah tegangan agar efisien untuk jarak jauh sebelum dibagikan ke rumah.

## Kutipan narasi

> Listrik kemudian dikirim melalui kabel. Transformator adalah alat yang mengubah tegangan listrik. Alat ini menaikkan tegangan agar listrik lebih efisien dikirim jauh, lalu menurunkannya lagi sebelum listrik dibagikan ke rumah.

## Lingkungan dan aset

- Lingkungan: jaringan kabel listrik, tiang listrik, transformator, rumah
- Objek utama: kabel listrik, transformator, rumah, lampu rumah
- Koleksi Blender: `koleksi-jaringan-listrik`

## Kata Kunci Pencarian Gambar

- kabel listrik jaringan distribusi
- transformator listrik tegangan tiang
- rumah lampu listrik menyala

## Kontinuitas

- Tidak boleh berubah: bentuk kabel dan transformator
- Dibawa dari Scene sebelumnya: listrik yang sudah diubah oleh inverter

## Informasi

- Boleh diperlihatkan: aliran listrik dalam kabel, transformator menaikkan dan menurunkan tegangan, lampu rumah menyala
- Ditahan: detail internal transformator

## Material dan cahaya

| Bagian         | Warna (ID) | Roughness (ID) | Catatan |
| -------------- | ---------- | -------------- | ------- |
| WRN-17 | #FFFFFF | RGH-17     | kabel listrik  |
| WRN-18 | #2F4F4F | RGH-18     | transformator  |
| WRN-19 | #FFD700 | RGH-19     | lampu rumah    |
| WRN-20 | #FFFFFF | RGH-20     | tiang listrik (putih)  |

- Cahaya: dari transformator dan lampu rumah
- Larangan atmosfer: tidak ada hujan atau badai yang mengganggu kabel

---

## Beat 15 — Listrik dalam Kabel

- Narasi: "Listrik kemudian dikirim melalui kabel."
- Tujuan: menunjukkan aliran listrik dalam kabel
- Aksi: listrik mengalir melalui kabel dari pembangkit
- Larangan khusus: kabel tidak boleh terputus
- Titik keluar: kalimat "Transformator adalah alat yang mengubah tegangan listrik."

---

## Beat 16 — Transformator Menaikkan Tegangan

- Narasi: "Alat ini menaikkan tegangan agar listrik lebih efisien dikirim jauh,"
- Tujuan: menunjukkan transformator menaikkan tegangan
- Aksi: listrik melewati transformator, tegangan naik
- Larangan khusus: tegangan tidak boleh turun di sini
- Titik keluar: kalimat "lalu menurunkannya lagi sebelum listrik dibagikan ke rumah."

---

## Beat 17 — Transformator Menurunkan Tegangan dan Lampu Menyala

- Narasi: "lalu menurunkannya lagi sebelum listrik dibagikan ke rumah."
- Tujuan: menunjukkan tegangan diturunkan dan listrik sampai ke rumah
- Aksi: listrik keluar dari transformator dengan tegangan rendah, lampu rumah menyala
- Larangan khusus: lampu tidak boleh mati kembali
- Titik keluar: akhir scene 06

---

## Shot 10 — Kabel Listrik

- Beat yang dicakup: 15
- Framing: WIDE
- Kamera: CAM-10
- Gerakan:
  1. Kamera mengikuti kabel dari pembangkit ke transformator
  2. Aliran listrik terlihat dalam kabel
- Aksi objek: listrik mengalir dalam kabel
- Titik masuk: awal scene
- Transisi keluar: MATCH CUT ke transformator

---

## Shot 11 — Transformator dan Rumah

- Beat yang dicakup: 16, 17
- Framing: WIDE
- Kamera: CAM-11
- Gerakan:
  1. Kamera fokus pada transformator
  2. Kamera panor ke rumah, lampu menyala
- Aksi objek: transformator mengubah tegangan, lampu rumah menyala
- Titik masuk: listrik sudah dalam kabel
- Transisi keluar: CUT ke scene 07

---

## Audio

- Ambience: bunyi listrik berdenyun di kabel (hum halus)
- SFX: transformator bekerja (click ringan), lampu menyala (nyala halus)
- Musik: latar edukasi, tenang
- Jeda narasi: setelah frasa "ke rumah."
