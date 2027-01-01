---
name: desain-animasi
description: Panduan membuat arahan animasi untuk kode Python Blender Cycles (Google Colab) berdasarkan naskah.
---

- `desain-animasi/templates` berisi template arahan animasi (contoh: `video_short/edukasi/mengapa-bisa-kering/arahan-animasi/scene-01.md` hingga scene terakhir). Ikuti format file tersebut; jangan terlalu detail, cukup agar Claude sesuai keinginan pengguna dan menyesuaikan kemampuannya untuk hasil maksimal.
- Tujuan: arahan animasi untuk Claude menghasilkan kode Python yang dirender Blender Cycles di Google Colab.
- animasi harus 3D, 720p.
- Setiap naskah wajib terdaftar di `arahan-animasi`; elemen yang tidak didefinisikan menyebabkan hasil salah/tidak sesuai.
- Setiap frasa/kata yang perlu animasi khusus wajib didefinisikan (contoh: naskah "kamu mau kemana?" → animasi kamera zoom ke Andi yang sedang bertanya). Animasi harus sesuai alur naskah.
- Objek yang sama harus konsisten di setiap shot, beat, dan scene (contoh: rumah Andi merah di scene 1 dan scene 5), kecuali naskah menyatakan perbedaan. Cek inkonsistensi; jika ditemukan, beritahu pengguna dengan saran perbaikan animasi atau naskah; keputusan ada di pengguna.
- Sertakan kata kunci pencarian gambar agar definisi gambar sesuai aslinya.
- Tidak perlu koordinat; cukup jelaskan posisi (misal di bawah, atas).
- Setiap file scene harus mengikuti format `desain-animasi/templates/scene-01.md`.
- Bagian shot wajib menyertakan seluruh naskah per kamera (contoh: naskah "kopi itu enak" → Cam_01 naskah "kopi" animasi menampilkan satu cangkir kopi; Cam_02 naskah "itu enak" animasi menampilkan orang meminum kopi). Jangan hanya sebagian naskah, agar bagian tanpa shot tidak blank. Jangan masukkan semua naskah dalam satu kamera; pisah per kamera jika tiap naskah butuh shot berbeda.
