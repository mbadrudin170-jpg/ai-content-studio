# Scene 04 — [RE-HOOK]: Sumber Lainnya — Air dan Angin

Ketentuan umum: `00-umum.md`. Angka: tidak ada file parameter terpisah.

## Tujuan Scene

Penonton memahami bahwa turbin tidak selalu digerakkan uap; air dan angin juga bisa memutar turbin untuk menghasilkan listrik.

## Kutipan narasi

> Turbin tidak selalu digerakkan uap. Air yang mengalir memutar turbin di pembangkit listrik tenaga air. Putaran turbin itu kemudian menggerakkan generator untuk menghasilkan listrik. Angin juga bisa memutar turbin angin.

## Lingkungan dan aset

- Lingkungan: pembangkit listrik tenaga air (bendungan) dan turbin angin (lapangan terbuka)
- Objek utama: air yang mengalir, turbin air tiga bilah (putaran konstan dan sedang), turbin angin tiga bilah (putaran konstan dan sedang), generator
- Koleksi Blender: `koleksi-sumber-tenaga`

## Kata Kunci Pencarian Gambar

- pembangkit listrik tenaga air bendungan turbin air putih
- turbin angin tiga bilah putih lapangan terbuka berputar
- turbin air tiga bilah putih di bendungan
- air mengalir deras mendorong turbin

## Kontinuitas

- Tidak boleh berubah: bentuk turbin tiga bilah dan generator (sama dengan scene 02 dan 03)
- Dibawa dari Scene sebelumnya: generator yang menghasilkan listrik

## Informasi

- Boleh diperlihatkan: air mengalir, turbin air berputar, turbin angin berputar
- Ditahan: detail mekanisme dalam generator (sudah ditunjukkan scene 03)

## Material dan cahaya

| Bagian         | Warna (ID) | Roughness (ID)       | Catatan |
| -------------- | ---------- | -------------------- | ------- |
| WRN-10 | #0000FF | RGH-10     | air mengalir         |
| WRN-11 | #FFFFFF | RGH-11     | turbin angin tiga bilah (putih) |
| WRN-12 | #FFFFFF | RGH-12     | turbin air tiga bilah (putih)   |
| WRN-13 | #2F4F4F | RGH-13     | generator            |

- Cahaya: cerah, luar ruang untuk turbin angin
- Larangan atmosfer: tidak ada kabut yang menutupi turbin angin

---

## Beat 10 — Air Memutar Turbin

- Narasi: "Air yang mengalir memutar turbin di pembangkit listrik tenaga air."
- Tujuan: menunjukkan air mendorong turbin air
- Aksi: air mengalir deras, turbin air tiga bilah berputar konstan dan sedang
- Larangan khusus: air tidak boleh meluap dari frame
- Titik keluar: kalimat "Putaran turbin itu kemudian menggerakkan generator untuk menghasilkan listrik."

---

## Beat 11 — Angin Memutar Turbin

- Narasi: "Angin juga bisa memutar turbin angin."
- Tujuan: menunjukkan angin mendorong turbin angin
- Aksi: angin berhembus, bilah turbin angin tiga bilah berputar konstan dan sedang
- Larangan khusus: angin tidak ditampilkan sebagai objek fisik, hanya gerakan bilah
- Titik keluar: akhir scene 04

---

## Shot 06 — Turbin Air

- Beat yang dicakup: 10
- Framing: WIDE
- Kamera: CAM-06
- Gerakan:
  1. Kamera diam, air mengalir ke turbin
  2. Kamera mengikuti putaran turbin air
- Aksi objek: air mengalir, turbin air tiga bilah berputar konstan dan sedang
- Titik masuk: awal scene
- Transisi keluar: CUT ke turbin angin

---

## Shot 07 — Turbin Angin

- Beat yang dicakup: 11
- Framing: WIDE
- Kamera: CAM-07
- Gerakan:
  1. Kamera diam, lapangan terbuka dengan turbin angin
  2. Bilah turbin angin berputar karena angin
- Aksi objek: turbin angin tiga bilah berputar konstan dan sedang
- Titik masuk: turbin air sudah berputar
- Transisi keluar: CUT ke scene 05

---

## Audio

- Ambience: bunyi air mengalir, angin berhembus di lapangan
- SFX: air mendorong turbin (splash ringan), angin menggores bilah turbin
- Musik: latar edukasi, tempo ringan
- Jeda narasi: setelah frasa "turbin angin."
