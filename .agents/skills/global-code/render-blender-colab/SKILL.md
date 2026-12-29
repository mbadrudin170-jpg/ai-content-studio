---
name: render-blender-colab
description: >-
  Membuat dan menjalankan kode Python dalam satu cell Google Colab untuk merender satu
  frame statis menggunakan Blender Cycles tanpa animasi berurutan. Mengatur unduhan
  Blender 5.3.1, deteksi GPU melalui nvidia-smi dengan fallback CPU, konfigurasi resolusi
  360p 16:9 atau 9:16, format PNG, world World, sky_type bukan NISHITA, penentuan satu
  nomor frame dari detik atau integer, nama file dengan timestamp milidetik, path output
  akhir termasuk .png, verifikasi direktori output, render ke /content, salin ke folder
  Drive review-frame dengan shutil.copy2, serta verifikasi keberadaan dan ukuran file
  lebih dari 0 bytes setelah render dan penyalinan.
metadata:
  scope: global-code
  category: automation
---

# Render Blender Colab

## Tujuan

Membuat skrip Python tunggal di Google Colab yang merender satu frame statis Blender
Cycles untuk review cepat, tanpa animasi berurutan dan tanpa membuat video.

## Format yang dipakai

Satu cell Python di Google Colab yang berisi seluruh kode rendering Blender,
unduhan Blender 5.3.1 dari URL resmi, konfigurasi scene, render, dan verifikasi output.

## Pola

Contoh struktur kode: cek nvidia-smi → unduh Blender → buat direktori output →
tentukan resolusi dan frame → tulis skrip Blender → jalankan render → verifikasi file
→ salin ke Drive → verifikasi ukuran > 0 bytes.

### Contoh kode: cek Blender sudah ada belum

```python
import os

blender_dir = "/content/blender-5.3.1-linux-x64"
blender_exec = blender_dir + "/blender"

if os.path.exists(blender_exec):
    print("Blender sudah ada di: " + blender_exec)
else:
    print("Blender belum ditemukan di: " + blender_exec + ", akan diunduh.")
```

### Contoh kode: cek GPU ada tidak

```python
import subprocess

try:
    gpu_check = subprocess.run(["nvidia-smi"], capture_output=True, text=True, timeout=30)
    print("nvidia-smi tersedia:\n" + gpu_check.stdout)
    use_gpu = True
except Exception as e:
    print("nvidia-smi tidak tersedia, menggunakan CPU: " + str(e))
    use_gpu = False
```

## Langkah

1. Cek ketersediaan GPU dengan nvidia-smi; fallback ke CPU jika tidak tersedia.
2. Unduh Blender 5.3.1 linux-x64 jika belum ada di /content.
3. Buat direktori output di /content dan folder review-frame di Google Drive.
4. Set resolusi 360p (16:9 atau 9:16) dan satu nomor frame.
5. Tulis skrip Python Blender yang mengatur engine Cycles, format PNG, world World,
   sky_type bukan NISHITA, dan filepath akhir dengan .png.
6. Jalankan Blender dengan --background --python dan tangkap stdout/stderr.
7. Verifikasi file render ada dan ukuran > 0 bytes di /content.
8. Salin file ke Drive review-frame dengan shutil.copy2.
9. Verifikasi file di Drive ada dan ukuran > 0 bytes.
10. Tampilkan gambar hasil render di output Colab dengan `from IPython.display import display` dan `from PIL import Image; display(Image.open(path_file))` setelah verifikasi file berhasil.

## Pemicu penggunaan

- Pengguna ingin merender satu frame statis Blender Cycles di Google Colab untuk review cepat.
- Pengguna membutuhkan kode Python tunggal dalam satu cell Colab.
- Pengguna ingin rendering tanpa animasi berurutan dan tanpa membuat video.

## Yang tidak dilakukan

- Tidak merender berurutan atau multiple frames.
- Tidak membuat video atau animasi.
- Tidak menggunakan sky_type NISHITA di Blender 5.3.x.
- Tidak menyimpan file biner media besar di repository GitHub.
- Tidak menggunakan f-string placeholder untuk path yang dievaluasi sebelum path akhir siap.

## Aturan wajib

- Selalu gunakan Bahasa Indonesia.
- Kode dalam satu cell Google Colab.
- Setiap revisi wajib menyertakan kode lengkap.
- Tambahkan print di setiap bagian kode.
- Cek nvidia-smi terlebih dahulu; jika tidak ada, gunakan CPU tanpa menghentikan proses.
- Isi scene.render.filepath dengan path akhir (inklusi .png) sebelum render.
- Tidak boleh pakai f-string placeholder untuk path yang dievaluasi sebelum path akhir siap.
- Saat menuliskan skrip Blender di dalam string Python yang diproses dengan `.format()`, gunakan `{{}}` untuk kurung kurawal literal dalam skrip Blender agar tidak menyebabkan `IndexError: Replacement index out of range` pada outer `.format()`.
- Folder Google Drive harus bernama review-frame.
- Nama file frame wajib menggunakan timestamp milidetik.
- Sebelum render, verifikasi direktori output dibuat dan dapat diakses; tampilkan path absolutnya.
- Render ke /content, lalu salin ke Drive (review-frame) dengan shutil.copy2().
- Pastikan folder tersedia sebelum penyalinan.
- Tangkap stdout/stderr Blender untuk debugging; jangan hanya subprocess.run(check=True).
- Verifikasi file ada di Drive dan ukurannya lebih dari 0 bytes setelah render dan salinan;
  jika tidak ada atau gagal, tampilkan pesan error yang jelas.
- Blender 5.3.1 diunduh dari https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz;
  lewati jika sudah ada. Jangan scraping.
- Di Blender 5.3.x jangan pakai NISHITA untuk sky_type; gunakan SINGLE_SCATTERING,
  MULTIPLE_SCATTERING, PREETHAM, atau HOSEK_WILKIE.
- Pastikan world World tersedia; buat baru jika belum ada.
- Tambahkan scene.render.image_settings.file_format = 'PNG'.
- Di Blender 5.3.1, `MusgraveTexture` tidak memiliki atribut `scale`; jangan menggunakan `tex.scale` pada tekstur node. Gunakan plane dengan subsurf atau pendekatan lain tanpa tekstur displasi yang tidak kompatibel dengan Blender 5.3.x.
- Setelah verifikasi file render dan salinan Drive berhasil, tampilkan gambar di output Colab dengan `from IPython.display import display` dan `from PIL import Image; display(Image.open(path_file))` agar pengguna dapat meninjau visual langsung.

### Troubleshooting verifikasi Drive

- Jika file tidak muncul di Drive setelah penyalinan, pastikan Google Drive telah di-mount dengan `from google.colab import drive; drive.mount('/content/drive')` sebelum menjalankan kode.
- Jika Drive belum di-mount, `os.makedirs(drive_review_dir, exist_ok=True)` akan membuat folder di `/content/drive/MyDrive/review-frame` yang hanya bersifat lokal `/content`, bukan Google Drive asli, sehingga file hilang saat runtime Colab dimulai ulang.
- Verifikasi dengan `os.path.exists("/content/drive/MyDrive/review-frame/<nama-file>.png")` dan `os.path.getsize()` setelah penyalinan.
- Jika file ada di `/content` tapi tidak di Drive, jalankan ulang `shutil.copy2()` setelah Drive ter-mount.
- Jika `drive.mount('/content/drive')` gagal dengan `ValueError: Mountpoint must not already contain files`, jangan pernah gunakan `shutil.rmtree('/content/drive')` karena itu akan menghapus isi Google Drive yang sudah ter-mount. Gunakan salah satu dari ini:
  ```python
  # Opsi 1: force remount (aman, tidak menghapus file)
  from google.colab import drive
  drive.mount('/content/drive', force_remount=True)
  ```
  ```python
  # Opsi 2: flush dan unmount dulu, baru mount ulang
  from google.colab import drive
  drive.flush_and_unmount()
  drive.mount('/content/drive')
  ```
  ```python
  # Opsi 3: jika /content/drive kosong (belum ada mount), buat direktori kosong lalu mount
  import os
  if not os.path.exists('/content/drive') or not os.listdir('/content/drive'):
      os.makedirs('/content/drive', exist_ok=True)
      from google.colab import drive
      drive.mount('/content/drive')
  ```
