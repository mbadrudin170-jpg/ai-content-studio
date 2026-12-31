# Scene 02 — [KONTEKS]: Pembangkit Listrik Tenaga Uap

Ketentuan umum: `00-umum.md`. Angka: tidak ada file parameter terpisah.

## Tujuan Scene

Penonton memahami alur energi: panas → uap → turbin berputar → poros → generator → listrik.

## Kutipan narasi

> Di pembangkit listrik tenaga uap, panas mengubah air menjadi uap. Uap mendorong bilah-bilah pada turbin, yaitu mesin yang berputar saat terkena aliran uap. Putaran turbin diteruskan lewat poros, yaitu batang yang menghubungkan turbin dengan generator. Generator mengubah gerakan itu menjadi listrik. Panasnya bisa berasal dari pembakaran bahan bakar atau reaksi nuklir di dalam reaktor.

## Lingkungan dan aset

- Lingkungan: bagian dalam pembangkit listrik tenaga uap, kamar boiler dan turbin
- Objek utama: air, uap, turbin tiga bilah (putaran konstan dan sedang), poros, generator, reaktor/bakar
- Koleksi Blender: `koleksi-pembangkit-uap`

## Kata Kunci Pencarian Gambar

- pembangkit listrik tenaga uap boiler
- uap air mendidih naik ke atas
- turbin tiga bilah putih di dalam pembangkit
- poros logam generator listrik
- reaktor nuklir pembangkit listrik

## Kontinuitas

- Tidak boleh berubah: bentuk turbin tiga bilah dan generator (sama dengan scene 01)
- Dibawa dari Scene sebelumnya: turbin yang sudah berputar

## Informasi

- Boleh diperlihatkan: uap keluar, poros berputar, generator beroperasi
- Ditahan: detail magnet dan gulungan kawat (disimpan untuk scene 03)

## Material dan cahaya

| Bagian | Warna (ID) | Roughness (ID) | Catatan          |
| ------ | ---------- | -------------- | ---------------- |
| WRN-03 | #FFFFFF    | RGH-03         | uap (transparan)     |
| WRN-04 | #FFFFFF    | RGH-04         | turbin tiga bilah (putih) |
| WRN-05 | #2F4F4F    | RGH-05         | generator            |

- Cahaya: hangat, menyorot area boiler dan uap
- Larangan atmosfer: tidak ada cahaya terlalu cerah yang menyembunyikan uap

---

## Beat 02 — Air Menjadi Uap

- Narasi: "panas mengubah air menjadi uap."
- Tujuan: visualisasi air berubah menjadi uap
- Aksi: air mendidih, uap naik ke atas
- Larangan khusus: api terbang tidak ditampilkan langsung
- Titik keluar: kalimat "Uap mendorong bilah-bilah pada turbin"

---

## Beat 03 — Uap Mendorong Turbin

- Narasi: "Uap mendorong bilah-bilah pada turbin."
- Tujuan: menunjukkan uap menekan bilah turbin
- Aksi: uap mengalir ke bilah turbin, turbin tiga bilah berputar konstan dan sedang
- Larangan khusus: uap tidak boleh menghilang tiba-tiba
- Titik keluar: kalimat "Putaran turbin diteruskan lewat poros"

---

## Beat 04 — Poros Menyalurkan Gerakan

- Narasi: "Putaran turbin diteruskan lewat poros."
- Tujuan: menunjukkan poros sebagai penghubung gerakan
- Aksi: poros berputar, menghubungkan turbin dan generator
- Larangan khusus: poros tidak boleh terputus atau lentur
- Titik keluar: kalimat "Generator mengubah gerakan itu menjadi listrik"

---

## Beat 05 — Generator Menghasilkan Listrik

- Narasi: "Generator mengubah gerakan itu menjadi listrik."
- Tujuan: menunjukkan generator menghasilkan listrik
- Aksi: generator beroperasi, cahaya listrik kecil muncul
- Larangan khusus: jangan tunjukkan magnet dan gulungan kawat secara detail
- Titik keluar: kalimat "Panasnya bisa berasal dari pembakaran bahan bakar atau reaksi nuklir di dalam reaktor."

---

## Shot 02 — Uap dan Turbin

- Beat yang dicakup: 02, 03
- Framing: WIDE
- Kamera: CAM-02
- Gerakan:
  1. Kamera diam, uap naik dari bawah
  2. Kamera mengikuti arah aliran uap ke bilah turbin
- Aksi objek: uap mendorong turbin tiga bilah, turbin berputar konstan dan sedang
- Titik masuk: setelah scene 01
- Transisi keluar: CUT ke scene 03

---

## Shot 03 — Poros dan Generator

- Beat yang dicakup: 04, 05
- Framing: CLOSE-UP
- Kamera: CAM-03
- Gerakan:
  1. Kamera fokus pada poros berputar
  2. Kamera panor ke generator yang menyala
- Aksi objek: poros berputar, generator beroperasi
- Titik masuk: uap sudah mencapai turbin
- Transisi keluar: CUT ke scene 03

---

## Audio

- Ambience: bunyi uap berdesis, mesin besar berdering
- SFX: uap mendorong (hiss), poros berputar (mechanical whir)
- Musik: latar edukasi, tempo sedang
- Jeda narasi: setelah frasa "di dalam reaktor."
