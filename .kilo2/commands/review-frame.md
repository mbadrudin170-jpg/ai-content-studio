---
description: Buat kode Python rendering satu frame Blender Cycles di Google Colab (360p, rasio menyesuaikan) untuk review
agent: code
---

Buat kode Python rendering satu frame statis Blender Cycles di Google Colab untuk review cepat. Tanpa animasi berurutan dan tanpa membuat video.

**Resolusi dan rasio**

- Resolusi 360p. Rasio 16:9 untuk video panjang, 9:16 untuk video short.
- Jika pengguna menentukan waktu dalam detik, gunakan untuk menentukan satu nomor frame.
- Jangan merender frame tambahan atau berurutan.

**Blender**

- Unduh Blender 5.3.1 dari `https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz`; lewati jika sudah ada. Jangan scraping (risiko HTTP 403 di Colab).
- Di Blender 5.3.x jangan pakai 'NISHITA' untuk sky_type; gunakan 'SINGLE_SCATTERING', 'MULTIPLE_SCATTERING', 'PREETHAM', atau 'HOSEK_WILKIE'.
- Pastikan world "World" tersedia; buat baru jika belum ada.
- Tambahkan `scene.render.image_settings.file_format = 'PNG'`.

**Kode Google Colab**

- Gabungkan seluruh kode Python dalam satu cell.
- Setiap revisi wajib menyertakan kode lengkap.
- Sebelum membuat kode, tanyakan pengguna: file mana, bagian mana, dan frame apa (nomor atau detik).
- Tambahkan print di setiap bagian kode.
- Cek `nvidia-smi` terlebih dahulu; jika tidak ada, gunakan CPU tanpa menghentikan proses.

**Path output**

- Isi `scene.render.filepath` dengan path akhir (inklusi `.png`) sebelum render; jangan placeholder atau belum terisi.
- Tidak boleh pakai f-string placeholder untuk path yang dievaluasi sebelum path akhir siap; set langsung setelah nama file dan direktori diketahui.
- Folder Google Drive harus bernama `review-frame`.
- Nama file frame wajib menggunakan timestamp milidetik.

**Render dan verifikasi**

- Sebelum render, verifikasi direktori output dibuat dan dapat diakses; tampilkan path absolutnya.
- Render ke `/content`, lalu salin ke Drive (`review-frame`) dengan `shutil.copy2()`; pastikan folder tersedia sebelum penyalinan.
- Tangkap stdout/stderr Blender untuk debugging; jangan hanya `subprocess.run(check=True)`.
- Verifikasi file ada di Drive dan ukurannya lebih dari 0 bytes setelah render dan salinan; jika tidak ada atau gagal, tampilkan pesan error yang jelas.
