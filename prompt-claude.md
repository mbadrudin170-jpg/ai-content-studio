Buat video animasi 3D menggunakan Blender dengan ketentuan:

**1. Format video**

- Wajib membaca file metadata untuk menentukan apakah konten termasuk YouTube Shorts atau video biasa.
- Shorts: resolusi 1080 × 1920 (9:16).
- Video biasa: resolusi 1920 × 1080 (16:9).
- Frame rate 24 FPS.
- Durasi mengikuti durasi audio TTS.
- Visual dan gerakan animasi harus sinkron dengan narasi.
- buat semaksimal mungkin agar tetap menarik dan enak di dilihat penonton.

**2. Rendering Google Colab**

- Bagi frame menjadi beberapa bagian agar dapat dirender bersamaan menggunakan beberapa sesi/GPU.
- Pastikan rentang frame berurutan, tidak tumpang tindih, dan tidak ada frame terlewat.
- Setiap gambar wajib memiliki nama berurutan dan konsisten, misalnya `frame_0000.png`, `frame_0001.png`, dan seterusnya.
- Pastikan animasi antarbagiannya menyambung mulus tanpa gerakan patah-patah atau perubahan kondisi scene.
- Sediakan checkpoint agar rendering dapat dilanjutkan tanpa mengulang frame yang sudah selesai.
- didalam kode wajib sertakan pengecekan apkah file .png nya sudah ada kalau ada lewati, dan juga tambahkan pengecekan file .png yang rusak sebelum melewati entah cek header nya atau decode nya.

**3. Penggabungan video**
Buat satu kode FFmpeg untuk memeriksa kelengkapan dan urutan frame, menggabungkan seluruh gambar tanpa jeda atau duplikasi, memasukkan audio TTS, serta menghasilkan satu video MP4 utuh dengan durasi dan sinkronisasi yang tepat.

Sediakan file Blender, skrip animasi, kode Colab untuk rendering per bagian, dan satu kode final untuk penggabungan video beserta audio. Validasi kelancaran animasi dan hasil akhir sebelum menyatakan selesai.
