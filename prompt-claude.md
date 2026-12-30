Buat video animasi 3D menggunakan Blender dengan ketentuan:

**1. Format video**

- Baca metadata untuk menentukan YouTube Shorts atau video biasa.
- Shorts: 720 × 1280 (9:16, 720p). Video biasa: 1920 × 1080 (16:9).
- Frame rate 24 FPS. Durasi mengikuti audio TTS.
- Visual dan gerakan animasi sinkron narasi. Buat semaksimal mungkin agar menarik dan enak dilihat.
- Tanyakan lokasi rendering: Claude langsung atau Google Colab.
- Wajib Blender Cycles versi terbaru dan install dependensi yang dibutuhkan.
- Prioritaskan kualitas atas kecepatan rendering; jangan mengorbankan kualitas untuk mempercepat render.
- Sebelum membuat kode, tanyakan jika ada yang bingung.
- gunakan blender versi 5.3.1

**2. Rendering Google Colab**

- Bagi frame menjadi beberapa bagian untuk render bersamaan (beberapa sesi/GPU).
- Rentang frame berurutan, tidak tumpang tindih, tidak ada frame terlewat.
- Nama file berurutan dan konsisten, contoh: `frame_0000.png`, `frame_0001.png`, dst.
- Animasi antar bagian menyambung mulus, tanpa gerakan patah-patah atau perubahan kondisi scene.
- Sediakan checkpoint agar rendering dapat dilanjutkan tanpa mengulang frame yang selesai.
- Lewati jika file `.png` sudah ada. Periksa file `.png` rusak (cek header atau decode) sebelum melewati.

**3. Penggabungan video**

Buat satu kode FFmpeg untuk:

- Memeriksa kelengkapan dan urutan frame.
- Menggabungkan seluruh gambar tanpa jeda atau duplikasi.
- Memasukkan audio TTS.
- Menghasilkan satu video MP4 utuh dengan durasi dan sinkronisasi yang tepat.

**4. Hasil yang diharapkan**

- File Blender, skrip animasi, kode Colab untuk rendering per bagian, dan satu kode final untuk penggabungan video beserta audio.
- Validasi kelancaran animasi dan hasil akhir sebelum menyatakan selesai.

**5. Contoh kode Colab (pendahuluan)**

```py
import os
from google.colab import drive

if not os.path.exists("/content/drive/MyDrive"):
    drive.mount("/content/drive")

if not os.path.exists("/content/bv/bin/python"):
    print("Memasang Blender & dependensi...")
    !apt-get -qq install -y libxi6 libxrender1 libxkbcommon0 libsm6 > /dev/null
    !pip install -q uv
    !uv venv -q --clear -p 3.13 /content/bv
    !uv pip install -q -p /content/bv bpy==5.2.6
    print("Selesai terpasang!")
else:
    print("Blender (/content/bv) sudah siap, melewati instalasi.")

KERJA = "/content/drive/MyDrive/tes_4detik"
!mkdir -p {KERJA}/frames
```
