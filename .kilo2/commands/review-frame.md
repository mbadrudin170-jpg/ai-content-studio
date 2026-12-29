---
description: Buat kode Python rendering satu frame statis Blender Cycles di Google Colab (360p, 16:9 atau 9:16) untuk review
agent: code
---

- baca terlebih dahulu file `AGENTS.md` lalu patuhi semua perintah dan aturan yang ada di file itu.

Tujuan: render satu frame statis Blender Cycles di Google Colab untuk review cepat. Tanpa animasi berurutan dan tanpa video.

Resolusi dan rasio:

- 360p. Rasio 16:9 (video panjang) atau 9:16 (video short).
- Detik → satu nomor frame. Jangan render frame tambahan atau berurutan.

Blender:

- Unduh Blender 5.3.1 dari `https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz`; lewati jika sudah ada. Jangan scraping (risiko HTTP 403 di Colab).
- `sky_type` jangan `NISHITA`; gunakan `SINGLE_SCATTERING`, `MULTIPLE_SCATTERING`, `PREETHAM`, atau `HOSEK_WILKIE`.
- World `World` wajib tersedia; buat baru jika belum ada.
- `scene.render.image_settings.file_format = 'PNG'`.

Kode Google Colab:

- Semua kode Python dalam satu cell. Setiap revisi sertakan kode lengkap.
- Sebelum kode, tanyakan pengguna: file mana, bagian mana, frame berapa (nomor atau detik).
- Print di setiap bagian kode.
- Cek `nvidia-smi` dulu; tidak ada → gunakan CPU tanpa menghentikan proses.

Path output:

- `scene.render.filepath` = path akhir (inklusi `.png`) sebelum render; tidak boleh placeholder atau belum terisi. Tidak pakai f-string placeholder sebelum path akhir siap.
- Folder Google Drive: `review-frame`.
- Nama file: timestamp milidetik, contoh `review-frame_27_12_26-09_00.png`.

Render dan verifikasi:

- Sebelum render, verifikasi direktori output dibuat dan dapat diakses; tampilkan path absolut.
- Render ke `/content`, salin ke Drive (`review-frame`) dengan `shutil.copy2()`; pastikan folder tersedia sebelum salinan.
- Tangkap stdout/stderr Blender untuk debugging; jangan hanya `subprocess.run(check=True)`.
- Verifikasi file ada di Drive dan ukuran > 0 bytes setelah render dan salinan; tidak ada atau gagal → tampilkan pesan error yang jelas.
