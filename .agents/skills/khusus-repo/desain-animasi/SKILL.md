---
name: desain-animasi
description: Panduan membuat arahan animasi untuk kode Python Blender Cycles (Google Colab) berdasarkan naskah.
---

- `desain-animasi/templates` berisi template arahan animasi, contoh: `video_short/edukasi/mengapa-bisa-kering/arahan-animasi/scene-01.md` hingga scene terakhir.
- Tujuan: arahan animasi untuk Claude menghasilkan kode Python yang dirender Blender Cycles di Google Colab.
- File di `arahan-animasi` menentukan elemen yang harus dianimasikan; jika tidak didefinisikan, hasil akan salah atau tidak sesuai.
- Ikuti format file di `desain-animasi/templates`. Jangan terlalu detail; cukup agar Claude sesuai keinginan pengguna dan menyesuaikan kemampuannya untuk hasil maksimal.
- Setiap naskah wajib terdaftar di `arahan-animasi`.
- Setiap frasa/kata yang perlu animasi khusus harus didefinisikan:
  - naskah: "kamu mau kemana?"
  - animasi: kamera zoom ke Andi yang sedang bertanya
- Animasi harus sesuai alur naskah.
- Objek yang sama harus konsisten di setiap shot, beat, dan scene (misal rumah Andi merah di scene 1 dan scene 5), kecuali naskah menyatakan perbedaan. Jika ditemukan inkonsistensi, beritahu pengguna dengan saran perbaikan animasi atau naskah.
- sertakan kata kunci untuk saya cari gambar gambar nya agar saya tahu definisi gambar nya sudah sesuai degan asli nya .
- tidak perlu menambahkan koordinat cukup jelaskan saja posisi nya misal nya di bawah, atasu atau lainnya.
- jika ada saran beritahu pengguna karena pengguna ingin agar animasi nya di koreksi cukup berikan saran saja keputusan ada di pengguna.
- selalu cek inkonsintensi karena itu yang paling di inginkan pengguna, agar animasi nya sesuai naskah tidak monoton dan membuat penonton merasa betah.