# Scene 05 — [MINI-PAYOFF]: Panel Surya dan Inverter

Ketentuan umum: `00-umum.md`. Angka: tidak ada file parameter terpisah.

## Tujuan Scene

Penonton memahami bahwa panel surya bekerja berbeda: cahaya matahari diubah menjadi listrik arus searah, lalu diubah oleh inverter menjadi arus bolak-balik.

## Kutipan narasi

> Panel surya bekerja dengan cara berbeda. Sel di dalam panel mengubah cahaya matahari menjadi listrik arus searah, yaitu listrik yang mengalir satu arah. Inverter mengubahnya menjadi arus bolak-balik, yang arah alirannya berubah-ubah.

## Lingkungan dan aset

- Lingkungan: atap rumah atau lapangan panel surya, terpapar matahari
- Objek utama: panel surya, sel surya, cahaya matahari, inverter
- Koleksi Blender: `koleksi-panel-surya`

## Kata Kunci Pencarian Gambar

- panel surya atap rumah cahaya matahari
- sel surya listrik arus searah
- inverter listrik arus bolak-balik

## Kontinuitas

- Tidak boleh berubah: bentuk panel surya, inverter
- Dibawa dari Scene sebelumnya: listrik yang sudah dihasilkan

## Informasi

- Boleh diperlihatkan: cahaya matahari menuju panel, aliran listrik dalam panel, inverter
- Ditahan: detail kimia dalam sel surya

## Material dan cahaya

| Bagian         | Warna (ID) | Roughness (ID)        | Catatan |
| -------------- | ---------- | --------------------- | ------- |
| WRN-13 | #000000 | RGH-13     | sel surya (hitam)     |
| WRN-14 | #FFFFFF | RGH-14     | panel surya (bingkai) |
| WRN-15 | #FFFF00 | RGH-15     | cahaya matahari       |
| WRN-16 | #2F4F4F | RGH-16     | inverter              |

- Cahaya: dari atas, cahaya matahari menyinari panel
- Larangan atmosfer: tidak ada awan yang menutupi matahari

---

## Beat 12 — Cahaya Matahari ke Panel

- Narasi: "Panel surya bekerja dengan cara berbeda."
- Tujuan: menunjukkan panel surya menerima cahaya matahari
- Aksi: cahaya matahari datang ke panel surya
- Larangan khusus: cahaya tidak boleh terlalu mencuat
- Titik keluar: kalimat "Sel di dalam panel mengubah cahaya matahari menjadi listrik arus searah"

---

## Beat 13 — Listrik Arus Searah

- Narasi: "Sel di dalam panel mengubah cahaya matahari menjadi listrik arus searah, yaitu listrik yang mengalir satu arah."
- Tujuan: menunjukkan aliran listrik satu arah dalam panel
- Aksi: garis aliran listrik berwarna satu arah dalam panel
- Larangan khusus: aliran tidak boleh balik-balik dalam panel
- Titik keluar: kalimat "Inverter mengubahnya menjadi arus bolak-balik"

---

## Beat 14 — Inverter Mengubah Arus

- Narasi: "Inverter mengubahnya menjadi arus bolak-balik, yang arah alirannya berubah-ubah."
- Tujuan: menunjukkan inverter mengubah aliran listrik
- Aksi: inverter menerima listrik satu arah, mengeluarkan listrik bolak-balik
- Larangan khusus: inverter tidak boleh mematikan aliran sepenuhnya
- Titik keluar: akhir scene 05

---

## Shot 08 — Panel Surya

- Beat yang dicakup: 12, 13
- Framing: WIDE
- Kamera: CAM-08
- Gerakan:
  1. Kamera diam, panel surya di bawah matahari
  2. Kamera zoom ke permukaan panel
- Aksi objek: cahaya matahari memantul di panel, aliran listrik muncul
- Titik masuk: awal scene
- Transisi keluar: MATCH CUT ke inverter

---

## Shot 09 — Inverter

- Beat yang dicakup: 14
- Framing: CLOSE-UP
- Kamera: CAM-09
- Gerakan:
  1. Kamera fokus pada inverter
  2. Garis listrik keluar dari inverter dengan arah berubah-ubah
- Aksi objek: inverter beroperasi, aliran listrik berubah arah
- Titik masuk: panel surya sudah menghasilkan listrik
- Transisi keluar: CUT ke scene 06

---

## Audio

- Ambience: bunyi angin sepi di luar ruang
- SFX: cahaya menyentuh panel (ringan), inverter berdenyun (hum halus)
- Musik: latar edukasi, optimis
- Jeda narasi: setelah frasa "yang arah alirannya berubah-ubah."
