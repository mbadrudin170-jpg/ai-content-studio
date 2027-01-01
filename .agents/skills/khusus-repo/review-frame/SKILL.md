---
name: review-frame
description: >-
  Wajib dibaca saat membuat, meninjau, atau memperbaiki satu frame statis Blender Cycles untuk review dari `_` atau brief subjek di chat, terutama lewat command `/review-frame` di Cloud Shell. Sebelum menulis kode, wajib membaca semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebagai referensi. Skill ini mengatur pemilihan satu adegan/subjek, scene minimal, render 360p dengan rasio 9:16 atau 16:9, Blender 5.3.1, CPU fallback, verifikasi output di folder kerja proyek `/tmp/kilo2/review-frame/`, dan penyalinan `review_frame.png` ke root repository. Hasilnya satu frame review yang dapat diperiksa, bukan video, rangkaian frame, atau bukti animasi. Bukan untuk menulis naskah, arahan, TTS, riset, atau produksi video penuh; jangan memakai Colab, Drive, `/content`, atau file `.blend`.
metadata:
  scope: khusus-repo
  category: video-production
---

# Review Frame

## Pemicu penggunaan

- Membuat satu frame statis Blender Cycles untuk review dari `_` atau brief subjek di chat, termasuk lewat command `/review-frame`.
- Meninjau atau memperbaiki script frame, path output, atau verifikasi gambar yang sudah ada.
- Meminta "periksa satu adegan/subjek", "buat frame untuk review", atau "perbaiki render frame" tanpa meminta video atau animasi.

Skill ini tidak dipakai untuk menulis naskah, menyusun arahan visual, menyiapkan TTS, riset fakta, membuat skill, atau menghasilkan video/rangkaian frame.

## Tujuan

Memberikan satu frame statis yang dapat diperiksa untuk subjek, pose, latar, dan komposisi, dengan kode dan artefak kerja di luar repository. Frame ini alat review, bukan bukti bahwa animasi, timing, atau gerakan sudah benar. Skill ini adalah pelaksana review frame, bukan penulis naskah/arahan/TTS.

## Sumber dan batas

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, skill index, dan command `.kilo2/commands/review-frame.md` sebagai prosedur eksekusi. Muat skill yang relevan sebelum bekerja.
2. Gunakan `_` atau brief subjek dari chat. Jika keduanya ada, `_` menentukan scene, setting, dan pose; brief subjek menentukan definisi subjek/objek. Jika subjek bertentangan langsung, tanyakan satu hal: mana yang dipakai.
3. Jangan mengubah, menulis ulang, atau menyimpan perubahan ke `_`.
4. Untuk command ini, jangan membaca, menelusuri, atau memakai isi file di `referensi_github/`. Folder itu bukan sumber untuk menentukan scene, kode, atau hasil render.
5. Terapkan hanya satu subjek/objek yang diminta. Jangan menambahkan karakter, objek, properti, tulisan, dekorasi, atau detail cerita yang tidak disebutkan.
6. Jangan memakai file `.blend` yang ada sebagai scene; buat scene statis mandiri melalui `bpy`.
7. Kamera, pencahayaan, dan pengaturan render boleh dibuat seperlunya sebagai kebutuhan teknis, tetapi jangan menambahkan suasana visual baru yang bertentangan dengan arahan.
8. Jika detail penting tidak tersedia, tandai asumsi atau tanyakan satu hal yang benar-benar diperlukan. Jangan menebak.
9. Jika command dan skill ini berbeda, ikuti perintah pengguna terbaru dan perbaiki salah satu agar konsisten.
10. Wajib membaca semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebagai referensi sebelum menulis kode. Termasuk `.claude-plugin/plugin.json`, `skills/generate-animasi-video/SKILL.md`, dan `skills/generate-animasi-video/references/orang.md`; folder `skills/google-colab` kosong. Jangan menganggap folder ini sebagai sumber scene/subjek; gunakan hanya pola/teknik. Jika ada file yang tidak dapat dibaca, sampaikan dan hentikan bagian yang bergantung padanya.

## Prasyarat dan gerbang

- Blender 5.3.1 ada di `/tmp/kilo2/review-frame/blender-5.3.1-linux-x64/blender`, atau dapat diunduh dan diekstrak ke folder itu dari URL resmi. Jangan memakai versi lain tanpa keputusan pengguna.
- Semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` dapat diakses dan dibaca; jika ada yang tidak dapat dibaca, jelaskan dan hentikan bagian yang bergantung padanya.
- Proses berjalan di Cloud Shell melalui terminal. Jangan memakai Google Colab, `google.colab`, `/content`, mount Google Drive, atau `IPython`.
- Folder kerja dan root repository dapat ditulis. Root repository ditentukan dengan `git rev-parse --show-toplevel`; bila tidak tersedia, gunakan direktori kerja.
- Cek `nvidia-smi`. Gunakan GPU bila tersedia dan stabil; jika tidak ada atau gagal, pakai CPU dan jangan hentikan proses.
- Jika prasyarat tidak terpenuhi, jelaskan yang kurang dan hentikan bagian yang bergantung padanya. Jangan mengklaim generate dimulai/selesai hanya karena prompt atau skrip ditulis.

## Spesifikasi teknis

- Tepat satu frame statis, frame 1. Jangan membuat frame tambahan, rangkaian frame, preview tambahan, atau video.
- Resolusi 360p. Ikuti rasio di `_`/konteks: 9:16 untuk Shorts dan 16:9 untuk video panjang. Contoh teknis: 202×360 untuk 9:16 dan 640×360 untuk 16:9.
- Engine Cycles, output PNG, World bernama `World` (buat bila belum ada), dan `sky_type` bukan `NISHITA`; gunakan `SINGLE_SCATTERING`, `MULTIPLE_SCATTERING`, `PREETHAM`, atau `HOSEK_WILKIE`.
- Atur resolusi 100%, satu kamera statis, dan satu pose. Samples, denoising, dan color management boleh ditentukan secara teknis; contoh di proyek ini 64 samples dengan adaptive sampling dan OpenImageDenoise.
- Jangan membuat, menyimpan, atau meminta file `.blend`. Bangun scene statis mandiri melalui `bpy`.

## Lingkungan dan penyimpanan

1. Tetapkan `REPO_ROOT` dengan `git rev-parse --show-toplevel`; fallback ke direktori kerja.
2. Gunakan folder kerja `/tmp/kilo2/review-frame/` pada proyek ini; pola umumnya `<tmp>/review-frame/`. Simpan eksekusi Blender, arsip unduhan, kode `review_frame.py` (dan `render_blender.py` bila dipisah), dan gambar `review_frame.png` di folder itu. Jangan menyimpan kode di root repository.
3. Tetapkan `scene.render.filepath` ke `/tmp/kilo2/review-frame/review_frame.png` sebelum render. Jangan pakai placeholder atau f-string sebelum path akhir siap.
4. Verifikasi file di folder kerja ada dan ukurannya lebih dari 0 bytes. Salin ke root dengan `cp /tmp/kilo2/review-frame/review_frame.png "$REPO_ROOT/review_frame.png"`.
5. Verifikasi file di root ada, ukurannya lebih dari 0 bytes, dan sama dengan file di folder kerja. Bisa memakai `cmp` atau hash.
6. Jangan menghapus file di folder kerja atau root sebelum verifikasi; jangan menghapus isi repository. Jika gagal, jangan menyalin file parsial; perbaiki dan jalankan ulang.
7. Jangan menulis artefak render ke Google Drive. Gambar final di root adalah artefact review sesuai command, bukan materi produksi permanen; jangan di-commit tanpa persetujuan eksplisit.

## Alur kerja

1. Baca konteks, command, skill relevan, dan semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebagai referensi. Tentukan sumber (`_`, brief, atau keduanya), satu adegan/subjek, pose/momen, dan asumsi teknis.
2. Siapkan lingkungan: buat folder kerja, cek/unduh/ekstrak Blender 5.3.1, verifikasi versi, cek GPU, dan pilih CPU/GPU.
3. Tulis skrip Python lengkap: bersihkan scene, set unit/collections, buat material dan subjek sesuai arahan, pasang kamera/lampu/world, atur render dan path, render sekali, lalu verifikasi output. Sertakan `print` pada tiap tahap penting.
4. Jalankan Blender headless, mis. `blender -b --python /tmp/kilo2/review-frame/review_frame.py`, dan tangkap stdout/stderr untuk debugging. Jangan hanya memakai `subprocess.run(check=True)`.
5. Verifikasi file di folder kerja, salin ke root, dan verifikasi ulang ukuran/kesamaan.
6. Laporkan sumber, adegan/subjek, pose, definisi subjek, asumsi, elemen yang tidak dapat diwujudkan, path, hasil verifikasi, dan batasan. Tampilkan pratinjau teks bila `chafa` tersedia; jangan hanya menyebut status tanpa bukti.
7. Jangan menampilkan kode Python di chat; jalankan skrip langsung di Cloud Shell dan laporkan hasil verifikasi serta pratinjau gambar. Bila render gagal, sampaikan pesan error yang relevan dan perbaiki tanpa menampilkan seluruh kode kecuali pengguna memintanya.

## Format pelaporan

Sampaikan sumber yang dipakai, daftar file referensi `generate-animasi-video` yang dibaca dan yang tidak dapat dibaca, judul/bagian adegan atau subjek, alasan singkat pemilihan, pose/momen, definisi subjek dan asumsi, elemen yang tidak dapat diwujudkan, path eksekusi dan gambar, hasil verifikasi keberadaan/ukuran, dan keterbatasan. Kode Python disimpan dan dijalankan di Cloud Shell, tidak ditampilkan di chat. Jangan klaim gambar benar secara visual sebelum file final terverifikasi; keberadaan dan ukuran lebih dari 0 bytes hanya membuktikan penyimpanan, bukan kesesuaian visual. Cloud Shell bersifat ephemeral; jangan mengandalkan file di `/tmp` setelah sesi berakhir, dan jadikan gambar final di root sebagai deliverable.

## Yang tidak dilakukan

- Menulis, merevisi, atau mengaudit naskah, arahan visual, TTS, riset, atau skill.
- Menampilkan kode Python di chat; jalankan langsung di Cloud Shell.
- Merender video, rangkaian frame, frame tambahan, atau preview tambahan.
- Memakai Google Colab, `google.colab`, `/content`, mount Drive, atau `IPython`.
- Membuat atau memakai file `.blend`.
- Membaca `referensi_github/` untuk command ini.
- Membaca sebagian file `generate-animasi-video` tanpa menyebutkan file yang tidak dapat diakses.
- Menganggap folder `generate-animasi-video` sebagai sumber scene/subjek atau menggantikan `_`/brief.
- Menambah detail cerita, karakter, objek, tulisan, atau dekorasi yang tidak ada di arahan.
- Mengklaim kesesuaian visual hanya dari keberadaan file atau ukuran lebih dari 0 bytes.
- Menyalin file parsial, menghapus isi repository, atau mengubah `_`.
- Memakai Blender lain selain 5.3.1 tanpa keputusan pengguna, memakai `NISHITA`, tidak memakai World, atau menghasilkan non-PNG.
- Meng-commit tanpa persetujuan eksplisit atau mengandalkan ingatan atas file/skill yang berubah.

## Aturan wajib

- Selalu Bahasa Indonesia.
- Satu frame statis, 360p, rasio 9:16 untuk Shorts dan 16:9 untuk video panjang.
- Blender 5.3.1 dari URL resmi; executable 5.3.1 yang sudah benar dilewati unduhannya; versi lain tidak dipakai tanpa keputusan pengguna.
- Cycles, PNG, World, dan `sky_type` bukan `NISHITA`.
- Tanpa `.blend`, tanpa video/rangkaian frame.
- Hanya Cloud Shell; tanpa Colab, Drive, `/content`, atau `IPython`.
- Kode disimpan dan dijalankan di folder kerja, bukan root; jangan menampilkan kode di chat.
- Path folder kerja `/tmp/kilo2/review-frame/`; gambar final di root `review_frame.png`.
- Verifikasi lebih dari 0 bytes dan kesamaan file sebelum menyatakan berhasil.
- Jangan menghapus sebelum verifikasi; jangan menyalin file parsial.
- Jangan simpan materi produksi/audio/video di repository; gambar review di root adalah artefact command dan tidak boleh di-commit tanpa persetujuan.
- Untuk command ini, jangan membaca `referensi_github/`.
- Wajib membaca semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebelum menulis kode; jika ada yang tidak dapat dibaca, sampaikan dan hentikan bagian yang bergantung.
- Folder `generate-animasi-video` bukan sumber scene/subjek; hanya referensi pola/teknik.
- Skill ini wajib terdaftar di `.agents/rules/skill_index/khusus-repo.md` dengan deskripsi sama; perubahan name/description/path wajib memperbarui indeks.