---
description: Buat kode Python rendering satu frame Blender Cycles di Google Colab (750p, 9:16) untuk review
agent: code
---

Buat kode Python rendering animasi video 3D dengan Blender Cycles di Google Colab untuk satu frame review.

**Resolusi dan output**
- Resolusi 750p, rasio 9:16.
- Render satu frame statis saja; tanpa animasi berurutan dan tanpa membuat video.
- Jika pengguna menentukan waktu dalam detik, gunakan waktu tersebut untuk menentukan satu nomor frame.
- Jangan merender frame tambahan atau frame berurutan.

**Blender**
- Unduh Blender 5.3.1 dari `https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz`; lewati jika sudah ada. Jangan scraping website resmi karena Google Colab dapat mendapat HTTP 403.
- Di Blender 5.3.x jangan pakai 'NISHITA' untuk sky_type; gunakan 'SINGLE_SCATTERING', 'MULTIPLE_SCATTERING', 'PREETHAM', atau 'HOSEK_WILKIE'.
- Pastikan world "World" tersedia sebelum mengakses propertinya; buat baru jika belum ada.
- Tambahkan `scene.render.image_settings.file_format = 'PNG'`.

**Kode Google Colab**
- Gabungkan seluruh kode Python dalam satu cell Google Colab.
- Setiap revisi kode wajib menyertakan kode lengkap.
- Sebelum membuat kode, tanyakan pengguna: file mana yang akan dibuatkan frame, bagian mana, dan frame apa (nomor frame atau waktu dalam detik).
- Tambahkan print di setiap bagian kode.
- Saat pemeriksaan GPU, cek `nvidia-smi` terlebih dahulu; jika tidak ada, gunakan CPU tanpa menghentikan proses.

**Path output**
- Pastikan `scene.render.filepath` diisi dengan path output akhir (termasuk `.png`) sebelum render dieksekusi; jangan biarkan placeholder atau belum terisi.
- Tidak boleh pakai f-string placeholder untuk path output yang dievaluasi sebelum path akhir siap; set path langsung setelah nama file dan direktori diketahui.
- Folder di Google Drive harus bernama `review-frame`.
- Nama file frame wajib menggunakan timestamp milidetik.

**Render dan verifikasi**
- Sebelum render, verifikasi direktori output sudah dibuat dan dapat diakses; tampilkan path absolutnya.
- Render ke `/content` terlebih dahulu, lalu salin PNG ke Google Drive dengan `shutil.copy2()`.
- Tangkap output Blender (stdout/stderr) untuk debugging; jangan hanya mengandalkan `subprocess.run(check=True)`.
- Setelah render, verifikasi file ada di Drive dan ukurannya lebih dari 0 bytes; jika tidak ada, tampilkan pesan error yang jelas.
- Pastikan folder `review-frame` tersedia sebelum penyalinan ke Drive.
- Verifikasi file hasil salinan benar-benar muncul di Drive dan ukurannya lebih dari 0 bytes.
- Jika penyalinan gagal, tampilkan pesan error yang jelas.
