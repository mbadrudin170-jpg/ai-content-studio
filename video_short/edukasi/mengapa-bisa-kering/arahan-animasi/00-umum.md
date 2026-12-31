# Arahan Animasi Umum — mengapa-bisa-kering

## Tujuan

Arahan animasi untuk Claude menghasilkan kode Python yang dirender Blender Cycles di Google Colab berdasarkan naskah `naskah.md`. Setiap elemen yang perlu dianimasikan harus didefinisikan di file scene agar hasil sesuai naskah, tidak monoton, dan objek konsisten lintas scene.

## Aturan

- Setiap frasa/kata yang perlu animasi khusus harus didefinisikan; animasi sesuai alur naskah.
- Objek yang sama harus konsisten di setiap shot, beat, dan scene (warna, bentuk, posisi relatif), kecuali naskah menyatakan perbedaan.
- Sertakan kata kunci pencarian gambar agar definisi gambar sesuai aslinya.
- Tidak perlu koordinat; cukup jelaskan posisi (misal di bawah, atas, di samping, di tengah).
- Objek konsisten di semua scene: awan hujan (abu-biru), hujan (biru), tanah permukaan (coklat), lapisan tanah/batuan (coklat tua/abu), cadangan air tanah (biru), sumur (abu), jalan (abu gelap), atap (merah).

## Sumber naskah

`video_short/edukasi/mengapa-bisa-kering/naskah.md`