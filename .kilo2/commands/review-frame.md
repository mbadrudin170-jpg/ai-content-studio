---
description: Buat satu frame statis Blender Cycles dari satu adegan di `_` atau brief subjek dari chat langsung di Cloud Shell untuk review
agent: code
---

- Baca terlebih dahulu `AGENTS.md` lalu patuhi semua perintah dan aturan yang ada di file itu.

## Tujuan

Buat kode Python Blender Cycles, jalankan langsung di Cloud Shell, dan hasilkan **tepat satu gambar/frame statis** tanpa file `.blend` yang mewakili satu adegan animasi dari `_` atau brief subjek dari chat. Simpan eksekusi Blender, arsip unduhan, dan kode di `/tmp/kilo2/review-frame/`, lalu salin gambar hasil ke root repository. Jangan membuat video atau rangkaian frame, dan jangan memakai Google Colab.

## Sumber arahan

1. Periksa konteks percakapan dan lampiran terlebih dahulu. Gunakan `_` yang sedang diberikan atau dibahas pengguna, atau gunakan brief subjek yang ditulis langsung di chat.
2. Jika file tidak dilampirkan, cari `_` pada folder topik aktif di repository. Gunakan konteks percakapan untuk menentukan folder yang benar; jangan mencari tanpa batas ke seluruh repository. Jika brief subjek sudah cukup dan tidak ada `_` yang relevan, jangan menanyakan path `_`.
3. Baca isi `_` secara lengkap dan/atau baca brief subjek secara lengkap sebelum menulis kode. Muat Skill Blender, Skill arahan video, dan Skill `review-frame` yang relevan. Wajib juga membaca semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebagai referensi; catat file yang tidak dapat dibaca dan jangan menganggap folder itu sebagai sumber scene/subjek.
4. Jangan menanyakan path file atau brief jika sumbernya sudah tersedia di lampiran, konteks, atau folder topik aktif. Jangan meminta pengguna menentukan adegan dan nomor frame jika keduanya dapat dipilih dari arahan.
5. Jika tidak ada sumber yang dapat diidentifikasi, atau ada beberapa file/brief yang sama-sama mungkin dan konteks tidak menentukan targetnya, tanyakan hanya satu hal yang benar-benar diperlukan. Jangan meminta tiga informasi sekaligus.

## Brief subjek dari chat

Jika pengguna memberi definisi karakter/objek langsung, perlakukan brief itu sebagai sumber subjek yang sah, bukan sekadar contoh.

1. Gunakan definisi persis: identitas, ciri tetap, ciri yang boleh berubah, dan batas. Jika brief memuat tabel, pakai kolom definisi, “tetap”, dan “boleh berubah”; jangan mengubah ciri yang tetap.
2. Terapkan hanya satu subjek/objek yang diminta. Jangan menambahkan karakter, objek, properti, atau detail cerita lain.
3. Jika brief memuat pose, komposisi, latar, dan format, pakai itu. Jika tidak ada, pilih default teknis: satu pose paling jelas, latar netral, kamera yang menampilkan bentuk subjek, 9:16 untuk Shorts dan 16:9 untuk video panjang. Nyatakan asumsi tersebut di output.
4. Jangan menambahkan detail yang tidak ada. Jika detail penting tidak tersedia, tandai sebagai asumsi atau tanyakan satu hal yang benar-benar diperlukan.
5. Jika `_` dan brief subjek sama-sama ada: `_` menentukan scene, setting, dan pose; brief subjek menentukan definisi subjek/objek. Jika keduanya bertentangan langsung pada subjek, tanyakan satu hal: mana yang dipakai.

## Pemilihan satu adegan atau brief subjek dan batas visual

1. Pilih **satu adegan animasi saja** dari `_`. Jika tidak ada `_` yang relevan, gunakan brief subjek dari chat dan buat scene statis minimal. Utamakan adegan/brief yang mewakili isi arahan, memiliki unsur visual penting, dan cukup terperinci untuk dibuat sebagai frame Blender. Jika pengguna sudah menunjuk adegan atau subjek tertentu, gunakan itu.
2. Tentukan satu pose atau momen paling informatif dari aksi yang dijelaskan. Jika ada rentang waktu atau timing, gunakan itu untuk menentukan posisi frame. Jika tidak ada, pilih pose yang paling jelas mewakili aksi; jangan meminta pengguna menentukan nomor frame atau detiknya.
3. Terjemahkan hanya subjek, objek, aksi yang dibekukan menjadi pose, latar, komposisi, warna, dan detail visual yang memang dijelaskan pada `_` atau brief subjek. **Jangan menambahkan karakter, objek, properti, bangunan, tulisan, dekorasi, atau detail cerita yang tidak disebutkan dalam arahan.**
4. Kamera, pencahayaan, dan pengaturan render boleh dibuat seperlunya sebagai kebutuhan teknis agar frame dapat terlihat, tetapi jangan menjadikannya elemen dekoratif atau menambahkan suasana visual baru yang bertentangan dengan arahan.
5. Jika adegan merujuk foto, peta, diagram, atau aset tertentu, gunakan hanya aset yang memang dirujuk dan tersedia. Jangan mengarang foto, mengganti bukti dokumentasi dengan rekonstruksi seolah-olah asli, atau mengisi detail yang tidak diketahui.
6. Jika detail penting tidak tersedia, jangan menebak. Pilih adegan lain yang memang dijelaskan dengan cukup apabila ada. Jika tidak ada, jelaskan detail yang belum tersedia dan hentikan bagian yang tidak mungkin dibuat secara akurat.
7. Jangan mengubah, menulis ulang, atau menyimpan perubahan apa pun ke `_`. Command ini hanya membaca arahan dan membuat kode frame contoh.
8. Satu frame hanya dapat membantu memeriksa subjek, objek, pose, latar, dan komposisi visual. Jangan mengklaim bahwa satu frame membuktikan gerakan, transisi, timing, atau keseluruhan animasi sudah benar.

## Spesifikasi render

- Render tepat satu frame statis. Jangan membuat frame tambahan, frame berurutan, preview render tambahan, atau video.
- Resolusi: 360p.
- Rasio: ikuti format di `_` atau konteks topik; gunakan 9:16 untuk Shorts dan 16:9 untuk video panjang.
- Gunakan versi Blender yang menjadi standar proyek, yaitu 5.3.1, dari URL resmi `https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz`. Jika executable 5.3.1 sudah ada di `/tmp/kilo2/review-frame/blender-5.3.1-linux-x64/blender`, lewati unduhan dan gunakan executable itu; jangan mengunduh ulang.
- Selalu pakai versi standar proyek. Jangan memakai versi Blender lain, termasuk versi paling baru, tanpa keputusan pengguna; jika versi lain benar-benar diperlukan, tanyakan dulu dan cantumkan alasannya.
- Jalankan di Cloud Shell, bukan Google Colab. Cloud Shell umumnya tidak menyiapkan GPU; gunakan CPU.
- Gunakan engine Cycles.
- `sky_type` tidak boleh `NISHITA`; gunakan `SINGLE_SCATTERING`, `MULTIPLE_SCATTERING`, `PREETHAM`, atau `HOSEK_WILKIE`.
- Pastikan World bernama `World` tersedia; buat jika belum ada.
- Atur `scene.render.image_settings.file_format = 'PNG'`.

## Lingkungan Cloud Shell dan `/tmp/kilo2/review-frame/`

1. Jalankan seluruh proses di Cloud Shell melalui terminal yang tersedia. Jangan memakai Google Colab, `google.colab`, `/content`, atau mount Google Drive.
2. Tentukan root repository aktif dan tetapkan `REPO_ROOT` ke nilainya. Gunakan `git rev-parse --show-toplevel` bila tersedia; jika tidak, gunakan direktori kerja. Simpan gambar final di root itu dengan nama `review_frame.png`.
3. Simpan eksekusi Blender di `/tmp/kilo2/review-frame/blender-5.3.1-linux-x64/blender`. Jika belum ada, buat folder `/tmp/kilo2/review-frame/`, unduh arsip resmi ke sana, ekstrak ke sana, dan verifikasi versi 5.3.1. Jika sudah ada dan versinya 5.3.1, lewati unduhan; jika tidak, unduh dan ekstrak ulang ke sana.
4. Simpan kode di `/tmp/kilo2/review-frame/review_frame.py` dan, bila dipisah, `/tmp/kilo2/review-frame/render_blender.py`. Jangan menyimpan kode di root repository.
5. Jangan membuat atau meminta file `.blend`; buat scene statis mandiri melalui `bpy` berdasarkan `_` atau brief subjek.
6. Render ke `/tmp/kilo2/review-frame/review_frame.png`, lalu salin ke root repository. Jangan menghapus file di `/tmp/kilo2/review-frame/` sebelum verifikasi berhasil.
7. Jika memuat skill render Blender, bagian yang menjelaskan Google Colab, `/content`, Drive, atau `IPython` tidak dipakai untuk command ini; ikuti batasan Cloud Shell di atas.

## Batas sumber

Jangan membaca, menelusuri, atau memakai isi file di folder `referensi_github/`. Folder itu bukan sumber untuk command ini; jangan dipakai untuk menentukan scene, kode, atau hasil render. Sumber utama hanya `_`, brief subjek dari chat, dan aturan/skill yang relevan di luar folder itu.

## Kode dan eksekusi Cloud Shell

- Jangan menampilkan kode Python di chat; tulis skrip utuh di `/tmp/kilo2/review-frame/review_frame.py`, jalankan langsung, dan jangan hanya menulis kode di chat. Setiap revisi menyimpan ulang seluruh skrip di folder kerja, bukan potongan, patch, atau diff.
- Simpan skrip di `/tmp/kilo2/review-frame/review_frame.py`; jangan hanya menulis kode di chat.
- Jangan membuat, menyimpan, atau meminta file `.blend`; buat scene statis mandiri melalui `bpy` berdasarkan `_` atau brief subjek. Output utama hanya satu file PNG.
- Atur scene pada satu pose/momen terpilih dan render satu kali saja.
- Berikan `print` yang informatif pada setiap tahap penting.
- Selalu periksa GPU dulu dengan `nvidia-smi`. Cloud Shell umumnya tidak punya GPU; jika GPU tidak tersedia atau tidak dapat digunakan, pakai CPU dan jangan hentikan proses.
- Tangkap stdout dan stderr Blender untuk debugging; jangan hanya menggunakan `subprocess.run(check=True)`.
- Jangan mengarang API Blender. Periksa kompatibilitas kode dengan versi standar proyek, yaitu Blender 5.3.1.
- Setelah render, verifikasi file di `/tmp/kilo2/review-frame/`, salin ke root repository, dan verifikasi ulang di sana. Jangan mengklaim berhasil sebelum kedua file terverifikasi.

## Penyimpanan dan verifikasi

- Simpan eksekusi Blender, arsip unduhan, dan kode di `/tmp/kilo2/review-frame/`; jangan menulis artefak render ke Google Drive.
- Tetapkan `scene.render.filepath` ke `/tmp/kilo2/review-frame/review_frame.png` sebelum render. Jangan memakai placeholder atau f-string placeholder sebelum path akhir siap.
- Render ke `/tmp/kilo2/review-frame/review_frame.png`.
- Verifikasi file di `/tmp/kilo2/review-frame/` ada dan berukuran lebih dari 0 bytes. Jika gagal, tampilkan pesan error yang jelas.
- Salin ke root repository dengan `cp /tmp/kilo2/review-frame/review_frame.png "$REPO_ROOT/review_frame.png"`.
- Verifikasi file di root ada, berukuran lebih dari 0 bytes, dan ukurannya sama dengan file di `/tmp/kilo2/review-frame/`.
- Jangan menghapus file di `/tmp/kilo2/review-frame/` atau root sebelum verifikasi; jangan menghapus isi repository.
- Jika proses gagal, jangan menyalin file parsial; perbaiki dan jalankan ulang.

## Keluaran

Sampaikan:

1. Sumber yang dipakai (`_`, brief subjek, atau keduanya), judul/bagian adegan atau subjek yang dipilih, alasan singkat pemilihannya, serta daftar file referensi `generate-animasi-video` yang dibaca dan yang tidak dapat dibaca.
2. Pose/momen atau deskripsi subjek yang akan ditampilkan dalam satu frame.
3. Path skrip Python yang disimpan di `/tmp/kilo2/review-frame/review_frame.py` (dan `/tmp/kilo2/review-frame/render_blender.py` bila dipisah) dan hasil eksekusinya; kode tidak ditampilkan di chat.
4. Definisi subjek/objek yang dipakai dan asumsi teknis yang ditambahkan jika detail brief tidak lengkap.
5. Elemen arahan yang tidak dapat diwujudkan karena aset atau detailnya tidak tersedia, jika ada.
6. Path eksekusi Blender, path kode dan gambar di `/tmp/kilo2/review-frame/`, path gambar final di root repository, dan hasil verifikasi keberadaan/ukuran. Jika tool teks seperti `chafa` tersedia, tampilkan pratinjau; jangan hanya menyebut status tanpa bukti verifikasi.

Jangan menyatakan gambar sudah berhasil dirender atau sesuai secara visual sebelum file final di root repository terverifikasi ada dan berukuran lebih dari 0 bytes. Keberadaan file dan ukuran lebih dari 0 bytes hanya membuktikan proses penyimpanan, bukan kesesuaian visualnya.