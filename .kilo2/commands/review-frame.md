---
description: Buat satu frame statis Blender Cycles dari satu adegan di arahan-video.md melalui Google Colab untuk review
agent: code
---

- Baca terlebih dahulu `AGENTS.md` lalu patuhi semua perintah dan aturan yang ada di file itu.

## Tujuan

Buat kode Python Blender Cycles untuk menghasilkan **tepat satu gambar/frame statis** yang mewakili satu adegan animasi dari `arahan-video.md` yang diberikan pengguna. Gambar ini menjadi contoh visual untuk memeriksa apakah arahan adegan sudah cukup jelas dan dapat diterjemahkan sebelum `arahan-video.md` diberikan kepada Claude. Jangan membuat video atau rangkaian frame.

## Sumber arahan

1. Periksa konteks percakapan dan lampiran terlebih dahulu. Gunakan `arahan-video.md` yang sedang diberikan atau dibahas pengguna.
2. Jika file tidak dilampirkan, cari `arahan-video.md` pada folder topik aktif di repository. Gunakan konteks percakapan untuk menentukan folder yang benar; jangan mencari tanpa batas ke seluruh repository.
3. Baca isi `arahan-video.md` secara lengkap sebelum menulis kode. Muat Skill Blender dan Skill arahan video yang sesuai dengan jenis kontennya.
4. Jangan menanyakan path file jika file sudah tersedia di lampiran, konteks, atau folder topik aktif. Jangan meminta pengguna menentukan adegan dan nomor frame jika keduanya dapat dipilih dari arahan.
5. Jika tidak ada sumber yang dapat diidentifikasi, atau ada beberapa file yang sama-sama mungkin dan konteks tidak menentukan targetnya, tanyakan hanya satu hal yang benar-benar diperlukan. Jangan meminta tiga informasi sekaligus.

## Pemilihan satu adegan dan batas visual

1. Pilih **satu adegan animasi saja** dari `arahan-video.md`. Utamakan adegan yang mewakili isi arahan, memiliki unsur visual penting, dan cukup terperinci untuk dibuat sebagai frame Blender. Jika pengguna sudah menunjuk adegan tertentu, gunakan adegan tersebut.
2. Tentukan satu pose atau momen paling informatif dari aksi yang dijelaskan. Jika ada rentang waktu atau timing, gunakan itu untuk menentukan posisi frame. Jika tidak ada, pilih pose yang paling jelas mewakili aksi; jangan meminta pengguna menentukan nomor frame atau detiknya.
3. Terjemahkan hanya subjek, objek, aksi yang dibekukan menjadi pose, latar, komposisi, warna, dan detail visual yang memang dijelaskan pada adegan terpilih. **Jangan menambahkan karakter, objek, properti, bangunan, tulisan, dekorasi, atau detail cerita yang tidak disebutkan dalam arahan.**
4. Kamera, pencahayaan, dan pengaturan render boleh dibuat seperlunya sebagai kebutuhan teknis agar frame dapat terlihat, tetapi jangan menjadikannya elemen dekoratif atau menambahkan suasana visual baru yang bertentangan dengan arahan.
5. Jika adegan merujuk foto, peta, diagram, atau aset tertentu, gunakan hanya aset yang memang dirujuk dan tersedia. Jangan mengarang foto, mengganti bukti dokumentasi dengan rekonstruksi seolah-olah asli, atau mengisi detail yang tidak diketahui.
6. Jika detail penting tidak tersedia, jangan menebak. Pilih adegan lain yang memang dijelaskan dengan cukup apabila ada. Jika tidak ada, jelaskan detail yang belum tersedia dan hentikan bagian yang tidak mungkin dibuat secara akurat.
7. Jangan mengubah, menulis ulang, atau menyimpan perubahan apa pun ke `arahan-video.md`. Command ini hanya membaca arahan dan membuat kode frame contoh.
8. Satu frame hanya dapat membantu memeriksa subjek, objek, pose, latar, dan komposisi visual. Jangan mengklaim bahwa satu frame membuktikan gerakan, transisi, timing, atau keseluruhan animasi sudah benar.

## Spesifikasi render

- Render tepat satu frame statis. Jangan membuat frame tambahan, frame berurutan, preview render tambahan, atau video.
- Resolusi: 360p.
- Rasio: ikuti format di `arahan-video.md` atau konteks topik; gunakan 9:16 untuk Shorts dan 16:9 untuk video panjang.
- Gunakan Blender 5.3.1 dari URL resmi `https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz`; lewati unduhan jika executable sudah tersedia.
- Gunakan engine Cycles.
- `sky_type` tidak boleh `NISHITA`; gunakan `SINGLE_SCATTERING`, `MULTIPLE_SCATTERING`, `PREETHAM`, atau `HOSEK_WILKIE`.
- Pastikan World bernama `World` tersedia; buat jika belum ada.
- Atur `scene.render.image_settings.file_format = 'PNG'`.

## Kode Google Colab

- Berikan seluruh kode Python dalam **satu cell** dan sertakan kode lengkap setiap kali merevisi.
- Jika file `.blend` atau kode scene yang relevan sudah diberikan, periksa dan gunakan hanya jika sesuai dengan adegan terpilih. Jika tidak ada, buat scene statis mandiri melalui `bpy` berdasarkan arahan; file `.blend` bukan prasyarat dan jangan meminta path-nya.
- Atur scene pada satu pose/momen terpilih dan render satu kali saja.
- Berikan `print` yang informatif pada setiap tahap penting.
- Periksa GPU dengan `nvidia-smi`; jika tidak tersedia, lanjutkan menggunakan CPU tanpa menghentikan proses.
- Tangkap stdout dan stderr Blender untuk debugging; jangan hanya menggunakan `subprocess.run(check=True)`.
- Jangan mengarang API Blender. Periksa kompatibilitas kode dengan Blender 5.3.1.

## Penyimpanan dan verifikasi

- Mount Google Drive secara aman menggunakan mekanisme resmi Colab.
- Folder tujuan: `/content/drive/MyDrive/review-frame`.
- Jangan menghapus isi Google Drive, folder mount, atau file lama. **Dilarang menggunakan `shutil.rmtree('/content/drive')` atau perintah penghapusan lain pada folder mount Drive.**
- Pastikan folder tujuan dibuat dan dapat diakses; tampilkan path absolutnya.
- Tetapkan `scene.render.filepath` ke path akhir yang sudah lengkap termasuk `.png` sebelum render. Jangan memakai placeholder atau f-string placeholder sebelum path akhir siap.
- Render ke `/content`, lalu salin hasilnya ke folder Drive `review-frame` menggunakan `shutil.copy2()`.
- Gunakan nama file dengan timestamp milidetik, misalnya `review-frame_30_12_26-09_00_00_123.png`.
- Verifikasi file hasil render di `/content` dan file salinan di Drive benar-benar ada serta berukuran lebih dari 0 bytes. Jika gagal, tampilkan pesan error yang jelas.
- Jika mount gagal karena mount point sudah berisi file, jangan menghapus folder tersebut. Gunakan penanganan remount/unmount yang aman sesuai Skill Blender.

## Keluaran

Sampaikan:

1. Judul atau bagian adegan yang dipilih dan alasan singkat pemilihannya.
2. Pose/momen yang akan ditampilkan dalam satu frame.
3. Kode Python lengkap dalam satu cell Google Colab.
4. Elemen arahan yang tidak dapat diwujudkan karena aset atau detailnya tidak tersedia, jika ada.
5. Path dan cara memeriksa hasil setelah pengguna menjalankan cell.

Jangan menyatakan gambar sudah berhasil dirender atau sudah sesuai secara visual sebelum hasil aktual diperiksa. Keberadaan file dan ukuran lebih dari 0 bytes hanya membuktikan proses penyimpanan, bukan kesesuaian visualnya.
