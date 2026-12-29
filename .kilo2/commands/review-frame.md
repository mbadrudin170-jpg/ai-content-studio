---
description: Buat kode Python rendering animasi video 3D dengan Blender Cycles di Google Colab (750p, 9:16, satu frame review)
agent: code
---

Buat kode Python rendering animasi video 3D dengan Blender Cycles.
- Resolusi 750p, rasio 9:16.
- Jalankan di Google Colab dan simpan hasilnya ke Drive.
- Render satu frame saja (satu gambar statis) untuk review cepat; tanpa animasi berurutan dan tanpa membuat video.
- Unduh Blender 5.3.1 (versi stabil terbaru, 8 Desember 2026) dari `https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz`; jangan scraping website resmi karena Google Colab dapat mendapat HTTP 403. Lewati jika Blender sudah ada.
- Di Blender 5.3.x jangan pakai 'NISHITA' untuk sky_type; gunakan 'SINGLE_SCATTERING' (pengganti Nishita), 'MULTIPLE_SCATTERING', 'PREETHAM', atau 'HOSEK_WILKIE'.
- Gabungkan seluruh kode Python dalam satu cell Google Colab.
- Setiap revisi kode wajib menyertakan kode lengkap.
- Saat pemeriksaan GPU, cek apakah `nvidia-smi` tersedia terlebih dahulu; jika tidak ada, gunakan CPU tanpa menghentikan proses.
- Sebelum membuat kode, tanyakan ke pengguna frame apa yang akan dibuat (nomor frame atau waktu dalam detik).
- Tambahkan print di setiap bagian kode agar diketahui bagian mana yang sudah dieksekusi dan bagian mana yang akan dieksekusi.
- Folder di Google Drive harus bernama `review-frame`.
- Nama file frame wajib menggunakan timestamp milidetik (millisecond).
