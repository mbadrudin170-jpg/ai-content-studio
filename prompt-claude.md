Buat video animasi 3D menggunakan Blender dengan ketentuan:

**1. Format video**

- Konflik: gunakan petunjuk di file ini sebagai kebenaran.
- Metadata: baca untuk menentukan YouTube Shorts atau video biasa. Jika tidak ada, tanyakan.
- Resolusi: Shorts 720 × 1280 (9:16, 720p); video biasa 1920 × 1080 (16:9).
- Frame rate 24 FPS. Durasi = audio TTS + total jeda + [xps: jelaskan dan sebutkan lamanya]. Lama dan posisi jeda: [isi]. Jumlah frame = durasi total × 24, dibulatkan ke atas.
- Visual dan gerakan animasi sinkron narasi; buat menarik dan enak dilihat.
- Wajib Blender 5.3.1 dengan Cycles; install dependensi yang dibutuhkan.
- Prioritaskan kualitas atas kecepatan rendering; jangan mengorbankan kualitas untuk mempercepat render.
- Sebelum membuat kode, tanyakan jika ada yang bingung.
- Animasi harus realistis dan menarik banyak penonton.
- Wajib pakai **Sculpting**, **Tekstur**, **Rigging**.
- Wajib pakai Subsurface Scattering (SSS).

**2. Rendering Google Colab**

- Bagi frame menjadi beberapa bagian: rentang berurutan, tidak tumpang tindih, tidak ada frame terlewat.
- Nama file berurutan dan konsisten (contoh: `frame_0000.png`, `frame_0001.png`).
- Animasi antar bagian menyambung mulus, tanpa gerakan patah-patah atau perubahan kondisi scene.
- Semua bagian pakai scene, aset, dan seed yang sama; simpan ke folder Drive yang sama.
- Sediakan checkpoint agar rendering dapat dilanjutkan tanpa mengulang frame selesai.
- Lewati frame jika `.png` sudah ada dan utuh; file rusak (cek decode) dirender ulang.
- Aktifkan GPU untuk Cycles; berhenti dengan pesan jelas jika GPU tidak terdeteksi.
- Jalankan render lewat `/content/bv/bin/python`, bukan `import bpy` di kernel Colab.
- Saat narator berbicara, suara SFX/musik/ambience tidak boleh lebih keras dari narator (kecuali narator jeda atau diam).

**3. Penggabungan video**

Satu kode Python dengan FFmpeg untuk:

- Memeriksa kelengkapan dan urutan frame.
- Menggabungkan seluruh gambar tanpa jeda atau duplikasi.
- Memasukkan audio TTS dengan hening pada posisi jeda yang sama dengan animasi, tanpa memotong atau mempercepat narasi.
- Menghasilkan satu video MP4 utuh dengan durasi dan sinkronisasi yang tepat.

**4. Hasil yang diharapkan**

- Satu cell Python untuk render di Google Colab, dengan variabel `BAGIAN`.
- Tiap bagian 30 detik = 720 frame: bagian 1 = frame 0000–0719, bagian 2 = 0720–1439, dan seterusnya.
- bagian satu nya khusus untuk menyambungkan semua frame itu, jadi di bagian ini tidak ada render frame,
- Bagian terakhir berhenti di frame terakhir sesuai durasi total video.
- Satu cell Python untuk menggabungkan semua frame menjadi video utuh.
- tiap bagian bisa di jalanakan bersamaan di notebook berbeda atau akun google colab berbeda,
- tiap bagian wajib ada install blender dan dependensi nya karena tiap bagian akan di render di notebook berbeda.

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
