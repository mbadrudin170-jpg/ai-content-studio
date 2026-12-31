---
name: desain-animasi
description: tw
---

- setiap konten standar nya memiliki file file yang ada di seperti `desain-animasi/templates` cntoh nya `video_short/edukasi/mengapa-bisa-kering/arahan-animasi/scene-01.md` hinggan scene terakhir.
- tujuan nya itu membuat arahan animasi yang akan di berikan ke claude untuk di buatkan kode python untuk di render menggunakan blender cycles di google colab.
- jadi isi file file yang ada di folder `arahan-animasi` hanya berisi misalnya apakah jika tidak di definisikan clude akan salah atau jika tidak di definisikan akan tidak sesuai.
- untuk format ikuti file file yang ada di `desain-animasi/templates`
- jadi tidak perlu terlalu detail asalh cukup membuat claude sesuai dengan apa yang diinginkan pengguna, agar claude menyesuaikan dengan kemampuan claudenya untuk hasil yang maksimal.
- setiap naskah wajib terdaftar di arahan-animasi.
- setiap frasa/kata yang membutuhkan animasi khusus harus di definsikan misalnya naskah
  - naskah : kamu mau kemana?
  - animasi : kamera zoom ke andi yang sedang bertanya
- setiap animasi harus sesuai dengan naskahnya baik dari segi alur, dan lain lain.
- setiap objek harus sama jika sedang menampilkan objek yang sama, misalnya di scene 1 rumah andi berwarna merah lalu di scene 5 rumah andi berwarna putih, itu tidak boleh terkecuali ada dibagian naskah, misal nya di naskah rumah andi berwarna merah lalu di naskah terakhir rumah andi berwarna putih, nah jika menemukan kejadian seperti ini beritahu ke pengguna, saran dan rekomendasi nya, apakah perlu perbaiki animasi atau naskah nya.
