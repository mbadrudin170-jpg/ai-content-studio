---
name: desain-animasi
description: Panduan membuat arahan animasi untuk kode Python Blender Cycles (Google Colab) berdasarkan naskah.
---

- `desain-animasi/templates` berisi template arahan animasi (contoh: `video_short/edukasi/mengapa-bisa-kering/arahan-animasi/scene-01.md` hingga scene terakhir). Ikuti format file tersebut; jangan terlalu detail, cukup agar Claude sesuai keinginan pengguna dan menyesuaikan kemampuannya untuk hasil maksimal.
- Tujuan: arahan animasi untuk Claude menghasilkan kode Python yang dirender Blender Cycles di Google Colab.
- File di `arahan-animasi` menentukan elemen yang harus dianimasikan. Setiap naskah wajib terdaftar di `arahan-animasi`; jika elemen tidak didefinisikan, hasil akan salah atau tidak sesuai.
- Setiap frasa/kata yang perlu animasi khusus harus didefinisikan (contoh: naskah "kamu mau kemana?" → animasi kamera zoom ke Andi yang sedang bertanya). Animasi harus sesuai alur naskah.
- Objek yang sama harus konsisten di setiap shot, beat, dan scene (contoh: rumah Andi merah di scene 1 dan scene 5), kecuali naskah menyatakan perbedaan. Selalu cek inkonsistensi — itu yang paling diinginkan pengguna agar animasi sesuai naskah, tidak monoton, dan membuat penonton betah. Jika ditemukan inkonsistensi, beritahu pengguna dengan saran perbaikan animasi atau naskah; keputusan ada di pengguna.
- Sertakan kata kunci pencarian gambar agar definisi gambar sesuai aslinya.
- Tidak perlu menambahkan koordinat; cukup jelaskan posisi (misal di bawah, atas).
- setiap file scene format nya harus sama dengan file yang ada di `desain-animasi/templates/scene-01.md`
- 