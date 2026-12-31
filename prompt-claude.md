Buat video animasi 3D menggunakan Blender dengan ketentuan:

**1. Format video**

- jika terjadi konflik gunakan petunjuk di file ini sebagai kebenaran.
- Baca metadata untuk menentukan YouTube Shorts atau video biasa. Jika metadata tidak ada, tanyakan.
- Shorts: 720 × 1280 (9:16, 720p). Video biasa: 1920 × 1080 (16:9).
- Frame rate 24 FPS. Durasi video = audio TTS + total jeda + [xps: jelaskan dan sebutkan lamanya]. Lama dan posisi tiap jeda: [isi]. Jumlah frame = durasi total × 24, dibulatkan ke atas.
- Visual dan gerakan animasi sinkron narasi. Buat semaksimal mungkin agar menarik dan enak dilihat.
- Wajib Blender 5.3.1 dengan Cycles, dan install dependensi yang dibutuhkan.
- Prioritaskan kualitas atas kecepatan rendering; jangan mengorbankan kualitas untuk mempercepat render.
- Sebelum membuat kode, tanyakan jika ada yang bingung.
- tolong sesuaikan animasi nya agar menjadi realistis, dan menarik banyak penonton.
  **2. Rendering Google Colab**

- Bagi frame menjadi beberapa bagian. Rentang berurutan, tidak tumpang tindih, tidak ada frame terlewat.
- Nama file berurutan dan konsisten, contoh: `frame_0000.png`, `frame_0001.png`, dst.
- Animasi antar bagian menyambung mulus, tanpa gerakan patah-patah atau perubahan kondisi scene.
- Semua bagian memakai scene, aset, dan seed yang sama, serta menyimpan ke folder Drive yang sama.
- Sediakan checkpoint agar rendering dapat dilanjutkan tanpa mengulang frame yang selesai.
- Lewati frame jika file `.png` sudah ada dan utuh. File rusak (cek decode) dirender ulang.
- Aktifkan GPU untuk Cycles, dan berhenti dengan pesan jelas jika GPU tidak terdeteksi.
- Jalankan render lewat `/content/bv/bin/python`, bukan `import bpy` di kernel Colab.

**3. Penggabungan video**

Buat satu kode Python yang memakai FFmpeg untuk:

- Memeriksa kelengkapan dan urutan frame.
- Menggabungkan seluruh gambar tanpa jeda atau duplikasi.
- Memasukkan audio TTS dengan menyisipkan hening pada posisi jeda yang sama dengan animasi, tanpa memotong atau mempercepat narasi.
- Menghasilkan satu video MP4 utuh dengan durasi dan sinkronisasi yang tepat.

**4. Hasil yang diharapkan**

- Satu cell Python untuk render di Google Colab, dengan variabel `BAGIAN`.
- Tiap bagian 30 detik = 720 frame: bagian 1 = frame 0000–0719, bagian 2 = 0720–1439, dan seterusnya.
- Bagian terakhir berhenti di frame terakhir sesuai durasi total video.
- Satu cell Python untuk menggabungkan semua frame menjadi video utuh.

**5. Contoh kode Colab (pendahuluan)**

Ganti `NAMA_KONTEN` dengan nama konten yang dikerjakan.

```py
import os
from google.colab import drive

if not os.path.exists("/content/drive/MyDrive"):
    drive.mount("/content/drive")

VERSI = "5.3.1"
cek = f"/content/bv/bin/python -c \"import bpy; assert bpy.app.version_string.startswith('{VERSI}')\""

if os.system(cek) != 0:
    print("Memasang Blender & dependensi...")
    !apt-get -qq install -y libxi6 libxrender1 libxkbcommon0 libsm6 > /dev/null
    !pip install -q uv
    !uv venv -q --clear -p 3.13 /content/bv
    !uv pip install -q -p /content/bv bpy=={VERSI}
    print("Selesai terpasang!")
else:
    print(f"Blender {VERSI} sudah siap, melewati instalasi.")

KERJA = "/content/drive/MyDrive/NAMA_KONTEN"
!mkdir -p {KERJA}/frames
```
