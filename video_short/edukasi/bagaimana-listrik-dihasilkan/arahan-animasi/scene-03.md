# Scene 03 — [REVEAL]: Induktri Elektromagnetik

Ketentuan umum: `00-umum.md`. Angka: tidak ada file parameter terpisah.

## Tujuan Scene

Penonton memahami bahwa magnet berputar di dekat gulungan kawat menciptakan medan magnet yang berubah, menghasilkan listrik melalui induksi elektromagnetik.

## Kutipan narasi

> Pada salah satu jenis generator, magnet berputar di dekat gulungan kawat. Gulungan ini dibuat dengan melilitkan kawat berkali-kali. Pengaruh magnet di sekitarnya disebut medan magnet. Magnet saja belum menghasilkan arus. Listrik baru muncul saat magnet dan gulungan bergerak terhadap satu sama lain. Gerakan itu membuat medan magnet yang melewati gulungan berubah. Proses ini disebut induksi elektromagnetik.

## Lingkungan dan aset

- Lingkungan: bagian dalam generator, tampilan memperbesar (cutaway)
- Objek utama: magnet (berputar), gulungan kawat (melilit), garis medan magnet (visualisasi)
- Koleksi Blender: `koleksi-generator-detail`

## Kata Kunci Pencarian Gambar

- generator magnet berputar gulungan kawat
- medan magnet garis flux magnetik
- induksi elektromagnetik generator listrik
- kutub magnet utara selatan

## Kontinuitas

- Tidak boleh berubah: bentuk magnet dan gulungan kawat (konsisten dengan generator scene 02)
- Dibawa dari Scene sebelumnya: generator yang sudah beroperasi

## Informasi

- Boleh diperlihatkan: magnet berputar, gulungan kawat, garis medan magnet berubah
- Ditahan: aliran listrik dalam kabel (disimpan untuk scene 06)

## Material dan cahaya

| Bagian         | Warna (ID) | Roughness (ID)     | Catatan          |
| -------------- | ---------- | ------------------ | ---------------- |
| WRN-06         | #FF0000    | RGH-06             | magnet (utara)   |
| WRN-07         | #0000FF    | RGH-07             | magnet (selatan) |
| WRN-08 #C0C0C0 | RGH-08     | kawat gulungan     |
| WRN-09 #00FF00 | RGH-09     | garis medan magnet |

- Cahaya: dari dalam, menyorot magnet dan gulungan
- Larangan atmosfer: tidak ada bayangan yang menutupi garis medan magnet

---

## Beat 06 — Magnet Berputar

- Narasi: "magnet berputar di dekat gulungan kawat."
- Tujuan: menunjukkan magnet dalam gerakan putar
- Aksi: magnet berputar di sekitar gulungan kawat
- Larangan khusus: magnet tidak boleh berhenti berputar
- Titik keluar: kalimat "Gulungan ini dibuat dengan melilitkan kawat berkali-kali."

---

## Beat 07 — Gulungan Kawat

- Narasi: "Gulungan ini dibuat dengan melilitkan kawat berkali-kali."
- Tujuan: menunjukkan struktur gulungan kawat
- Aksi: kawat melilit terbentuk gulungan
- Larangan khusus: kawat tidak boleh terputus
- Titik keluar: kalimat "Pengaruh magnet di sekitarnya disebut medan magnet."

---

## Beat 08 — Medan Magnet

- Narasi: "Pengaruh magnet di sekitarnya disebut medan magnet."
- Tujuan: visualisasi medan magnet di sekitar gulungan
- Aksi: garis medan magnet muncul di sekitar gulungan
- Larangan khusus: garis medan tidak boleh Bergerak tanpa magnet berputar
- Titik keluar: kalimat "Magnet saja belum menghasilkan arus."

---

## Beat 09 — Induktri Elektromagnetik

- Narasi: "Listrik baru muncul saat magnet dan gulungan bergerak terhadap satu sama lain. Gerakan itu membuat medan magnet yang melewati gulungan berubah. Proses ini disebut induksi elektromagnetik."
- Tujuan: menunjukkan listrik muncul dari gerakan relatif
- Aksi: magnet dan gulungan bergerak, garis medan berubah, spark listrik kecil
- Larangan khusus: spark tidak boleh terlalu besar atau mengganggu
- Titik keluar: kalimat "Proses ini disebut induksi elektromagnetik."

---

## Shot 04 — Magnet dan Gulungan

- Beat yang dicakup: 06, 07
- Framing: CLOSE-UP
- Kamera: CAM-04
- Gerakan:
  1. Kamera fokus pada magnet berputar
  2. Kamera panor ke gulungan kawat di sekitarnya
- Aksi objek: magnet berputar, kawat melilit gulungan
- Titik masuk: awal scene
- Transisi keluar: MATCH CUT ke garis medan

---

## Shot 05 — Garis Medan Magnet

- Beat yang dicakup: 08, 09
- Framing: MACRO
- Kamera: CAM-05
- Gerakan:
  1. Kamera diam, garis medan magnet berubah di sekitar gulungan
  2. Zoom ke area di mana garis medan berinteraksi dengan kawat
- Aksi objek: garis medan berubah, spark listrik kecil muncul
- Titik masuk: magnet sudah berputar
- Transisi keluar: CUT ke scene 04

---

## Audio

- Ambience: bunyi generator berdenyun, elektrik ringan
- SFX: magnet berputar (mechanical hum), garis medan berubah (zap halus)
- Musik: latar edukasi, tension naik perlahan
- Jeda narasi: setelah frasa "induksi elektromagnetik."
