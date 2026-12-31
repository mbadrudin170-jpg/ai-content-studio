# Scene 01 — [HOOK]: Putaran Turbin Menjadi Listrik

Ketentuan umum: `00-umum.md`. Angka: tidak ada file parameter terpisah.

## Tujuan Scene

Penonton memahami bahwa putaran turbin bisa berubah menjadi listrik yang menyalakan lampu rumah, dan tertarik tahu caranya.

## Kutipan narasi

> Turbin hanya berputar. Tapi bagaimana putaran itu bisa berubah menjadi listrik yang menyalakan lampu di rumah kita?

## Lingkungan dan aset

- Lingkungan: ruang mesin pembangkit listrik, suasana industri
- Objek utama: turbin (berputar), lampu rumah (mati, kemudian menyala)
- Koleksi Blender: `koleksi-turbidan-lampu`
- Posisi turbin: X=0, Y=0, Z=0 (pusat scene, di tengah frame)
- Posisi lampu rumah: X=4, Y=0, Z=0 (di samping kanan turbin)

## Kontinuitas

- Tidak boleh berubah: bentuk turbin, warna lampu
- Dibawa dari Scene sebelumnya: tidak ada (scene pertama)

## Informasi

- Boleh diperlihatkan: putaran turbin, cahaya lampu menyala
- Ditahan: detail internal generator, magnet, gulungan kawat

## Material dan cahaya

| Bagian | Warna (ID) | Roughness (ID) | Catatan      |
| ------ | ---------- | -------------- | ------------ |
| WRN-01 | #4A4A4A    | RGH-01         | badan turbin |
| WRN-02 | #FFD700    | RGH-02         | cahaya lampu |

- Cahaya: dari samping, menyorot turbin yang berputar
- Larangan atmosfer: tidak ada kabut atau asap yang menutupi turbin

---

## Beat 01 — Turbin Berputar

- Narasi: "Turbin hanya berputar."
- Tujuan: menunjukkan turbin dalam gerakan
- Aksi: turbin berputar konstan
- Larangan khusus: tidak ada api atau uap dalam scene ini
- Titik keluar: kalimat "Tapi bagaimana putaran itu bisa berubah menjadi listrik"

---

## Shot 01 — Tampilan Turbin

- Beat yang dicakup: 01
- Framing: WIDE
- Kamera: CAM-01
- Gerakan:
  1. Kamera diam, turbin berputar di tengah frame
  2. Zoom perlahan ke turbin selama 2 detik
- Aksi objek: turbin berputar konstan
- Titik masuk: awal scene
- Transisi keluar: CUT ke scene 02

---

## Audio

- Ambience: bunyi mesin berdering ringan
- SFX: putaran turbin (ringing mechanis halus)
- Musik: latar edukasi ringan, tidak mengganggu narasi
- Jeda narasi: setelah frasa "lampu di rumah kita?"
