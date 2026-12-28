Buat video animasi 3D menggunakan Blender dengan ketentuan:

- Resolusi 1920 × 1080 (Full HD, 16:9).
- Frame rate 24 FPS.
- Durasi mengikuti durasi audio TTS.
- Visual dan gerakan animasi harus sinkron dengan narasi.

**Rendering Google Colab:**

- Bagi frame menjadi beberapa bagian agar dapat dirender bersamaan menggunakan beberapa sesi/GPU.
- Pastikan rentang frame setiap bagian berurutan, tidak tumpang tindih, dan tidak ada frame yang terlewat.
- Setiap gambar wajib memiliki nama berurutan dan konsisten, misalnya `frame_0000.png`, `frame_0001.png`, dan seterusnya, meskipun dirender di bagian berbeda.
- Animasi antarbagiannya harus menyambung mulus tanpa gerakan patah-patah atau perubahan kondisi scene.
- Sediakan checkpoint agar rendering bisa dilanjutkan tanpa mengulang frame yang sudah selesai.

**Penggabungan video:**
Buat satu kode FFmpeg untuk memeriksa kelengkapan dan urutan frame, menggabungkan seluruh gambar tanpa jeda atau duplikasi, memasukkan audio TTS, dan menghasilkan satu video MP4 utuh dengan durasi serta sinkronisasi yang tepat.

Sediakan file Blender, skrip animasi, kode Colab untuk rendering per bagian, dan satu kode final untuk penggabungan video beserta audio. Validasi kelancaran animasi dan hasil akhir sebelum menyatakan selesai.
