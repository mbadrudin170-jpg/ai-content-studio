# Scene 03 — REVEAL: Cara Kerja Generator

Ketentuan umum: `templates/00-umum.md`. Angka: `templates/parameter.md`.

## Tujuan Scene

Menjelaskan gulungan kawat, medan magnet, gerakan relatif, dan induksi elektromagnetik tanpa mengasumsikan penonton memahami istilah teknik. Penonton harus memahami bahwa magnet berputar di dekat gulungan kawat, gulungan adalah kawat yang dililit berkali-kali, magnet diam tidak menghasilkan arus, listrik baru muncul saat magnet dan gulungan bergerak terhadap satu sama lain, dan perubahan medan magnet yang melewati gulungan disebut induksi elektromagnetik.

Istilah asing: gulungan kawat (kawat yang dililit membentuk lingkaran berulang), medan magnet (area di sekitar magnet yang mempengaruhi objek magnetik), induksi elektromagnetik (proses timbulnya listrik karena perubahan medan magnet).

## Kutipan narasi

> Pada salah satu jenis generator, magnet berputar di dekat gulungan kawat. Gulungan ini dibuat dengan melilitkan kawat berkali-kali. Pengaruh magnet di sekitarnya disebut medan magnet. Magnet saja belum menghasilkan arus. Listrik baru muncul saat magnet dan gulungan bergerak terhadap satu sama lain. Gerakan itu membuat medan magnet yang melewati gulungan berubah. Proses ini disebut induksi elektromagnetik.

## Lingkungan dan aset

- Lingkungan: Ruang generator, background netral tanpa detail ruang tambahan, tanpa hujan dan air karena scena terjadi di dalam generator.
- Objek utama: Gulungan kawat berlapis di tengah (stator, diam, berwarna coklat keemasan), magnet silinder berputar di samping kanan (rotor, berwarna abu-abu logam polos berkilat), garis putih mewakili medan magnet yang bergerak dari magnet menuju gulungan.
- Koleksi Blender: COIL, MAGNET, MAGNETIC_FIELD_LINE, GENERATOR_ROOM, CAMERA, LIGHTING, HELPERS

## Kontinuitas

- Tidak boleh berubah: Bentuk gulungan tidak berubah, jumlah lilitan tetap, bentuk magnet tidak berubah, garis putih selalu mengalir dari magnet ke gulungan, posisi dan orientasi objek tidak berubah, magnet tetap berputar konstan, gulungan tetap diam.
- Terbawa dari Scene sebelumnya: Karakter logam berkilat dari Scene 02, palet abu-abu gelap background. Pindahkan focal point dari rantai pembangkit ke mekanisme generator.

## Informasi

- Boleh diperlihatkan: Gulungan kawat berlapis, magnet silinder berputar, garis putih dari magnet ke gulungan, background netral.
- Ditahan: Detail komponen internal generator lain (slip ring, brush, komutator), jenis bahan bakar, reaksi nuklir, angka teknis (tegangan, frekuensi, kapasitas), visual air atau hujan, cutaway yang menunjukkan internal generator terlalu detail.

## Material dan cahaya

| Bagian                     | Warna                         | Catatan                           |
| -------------------------- | ----------------------------- | --------------------------------- |
| Gulungan kawat             | Coklat keemasan (tembaga)     | Berlapis, kawat terlihat jelas    |
| Magnet silinder            | Abu-abu logam polos, berkilat | Berputar konstan, kilat bergerak  |
| Garis putih (medan magnet) | Putih terang                  | Bergerak mengikuti putaran magnet |
| Background                 | Abu-abu netral                | Tanpa detail tambahan             |

- Cahaya: Depan, terang, semua objek terlihat jelas dari depan, garis putih kontras terhadap background.

---

## Shot S3-S01 — Satu Pengambilan Gambar Kontinu

- Beat yang dicakup: Reveal (25–49 detik)
- Framing: Depan tengah, sedang; gulungan di tengah, magnet di samping kanan, keduanya terlihat lengkap
- Kamera: CAM-04 (diam sepenuhnya)
- Gerakan:
  1. Kamera diam di depan tengah, semua objek terlihat dalam satu frame.
- Aksi objek: Magnet berputar konstan, gulungan diam, garis putih bergerak mengikuti putaran magnet.
- Titik masuk: Frame pertama sudah memperlihatkan gulungan dan magnet.
- Transisi keluar: Fade singkat ke Scene 04 (RE-HOOK: Turbin air dan angin)

## Audio

- Ambience: Mesin generator berdenyut di latar.
- SFX: Tidak ada suara air atau hujan.
- Musik: Mengikuti konsep audio proyek, tidak boleh menutupi kata pertama.
- Jeda narasi: Sesuai pembacaan narasi aktual dalam 24 detik.
