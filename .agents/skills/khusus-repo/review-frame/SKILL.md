---
name: review-frame
description: >-
  Wajib dibaca saat membuat, meninjau, atau memperbaiki satu frame statis Blender Cycles untuk review dari `_` atau brief subjek di chat di Cloud Shell. Sebelum menulis kode, wajib membaca semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebagai referensi dan menerapkan bagian yang relevan, serta mencari informasi di web mengenai rendering. Skill ini mengatur pemilihan satu adegan/subjek, scene minimal, render 360p dengan rasio 9:16 atau 16:9, Blender 5.3.1, CPU fallback, verifikasi output di folder kerja proyek `/tmp/kilo2/review-frame/` per run, dan penyalinan gambar dengan nama unik ke root repository agar beberapa sesi tidak menimpa artefak. Hasilnya satu frame review yang dapat diperiksa, bukan video, rangkaian frame, atau bukti animasi. Bukan untuk menulis naskah, arahan, TTS, atau produksi video penuh; riset web hanya untuk technical rendering, bukan riset konten. Jangan memakai Colab, Drive, `/content`, atau file `.blend`.
metadata:
  scope: khusus-repo
  category: video-production
---

# Review Frame

## Pemicu penggunaan

- Membuat satu frame statis Blender Cycles untuk review dari `_` atau brief subjek di chat.
- Meninjau atau memperbaiki script frame, path output, atau verifikasi gambar yang sudah ada.
- Meminta "periksa satu adegan/subjek", "buat frame untuk review", atau "perbaiki render frame" tanpa meminta video atau animasi.

Skill ini tidak dipakai untuk menulis naskah, menyusun arahan visual, menyiapkan TTS, riset fakta, membuat skill, atau menghasilkan video/rangkaian frame.

## Tujuan

Memberikan satu frame statis yang dapat diperiksa untuk subjek, pose, latar, dan komposisi, dengan kode dan artefak kerja di luar repository. Frame ini alat review, bukan bukti bahwa animasi, timing, atau gerakan sudah benar. Skill ini adalah pelaksana review frame, bukan penulis naskah/arahan/TTS.

## Sumber dan batas

1. Periksa konteks percakapan dan lampiran terlebih dahulu, lalu baca `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, dan skill index sebagai konteks. Muat skill yang relevan sebelum bekerja.
2. Baca isi `_` secara lengkap dan/atau brief subjek secara lengkap, lalu gunakan sumber itu. Jika keduanya ada, `_` menentukan scene, setting, dan pose; brief subjek menentukan definisi subjek/objek. Jika subjek bertentangan langsung, tanyakan satu hal: mana yang dipakai.
3. Jika `_` tidak dilampirkan, cari `_` pada folder topik aktif yang ditentukan konteks; jangan mencari tanpa batas ke seluruh repository. Jika brief subjek sudah cukup dan tidak ada `_` relevan, jangan menanyakan path `_`.
4. Jangan menanyakan path file atau brief jika sumbernya tersedia di lampiran, konteks, atau folder topik aktif. Jangan meminta pengguna menentukan adegan dan nomor frame jika keduanya dapat dipilih dari arahan.
5. Jika tidak ada sumber yang dapat diidentifikasi, atau ada beberapa file/brief yang sama-sama mungkin dan konteks tidak menentukan targetnya, tanyakan hanya satu hal yang benar-benar diperlukan. Jangan meminta tiga informasi sekaligus.
6. Jangan mengubah, menulis ulang, atau menyimpan perubahan apa pun ke `_`. Arahan ini hanya membaca sumber dan membuat kode frame contoh.
7. Jangan membaca, menelusuri, atau memakai isi file di `referensi_github/`. Folder itu bukan sumber untuk menentukan scene, kode, atau hasil render. Sumber utama hanya `_`, brief subjek dari chat, dan aturan/skill yang relevan di luar folder itu.
8. Terapkan hanya satu subjek/objek yang diminta. Jangan menambahkan karakter, objek, properti, tulisan, dekorasi, atau detail cerita yang tidak disebutkan.
9. Jangan memakai file `.blend` yang ada sebagai scene; buat scene statis mandiri melalui `bpy`.
10. Kamera, pencahayaan, dan pengaturan render boleh dibuat seperlunya sebagai kebutuhan teknis, tetapi jangan menambahkan suasana visual baru yang bertentangan dengan arahan.
11. Jika detail penting tidak tersedia, tandai asumsi atau tanyakan satu hal yang benar-benar diperlukan. Jangan menebak.
12. Jika arahan pengguna dan skill ini berbeda, ikuti perintah pengguna terbaru dan perbaiki salah satu agar konsisten.
13. Wajib membaca semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebagai referensi sebelum menulis kode; rincian pemicu, penerapan, dan batas ada di "Referensi generate-animasi-video". Jangan menganggap folder ini sebagai sumber scene/subjek; gunakan hanya pola/teknik.

## Brief subjek dari chat

Jika pengguna memberi definisi karakter/objek langsung, perlakukan brief itu sebagai sumber subjek yang sah, bukan sekadar contoh.

1. Gunakan definisi persis: identitas, ciri tetap, ciri yang boleh berubah, dan batas. Jika brief memuat tabel, pakai kolom definisi, "tetap", dan "boleh berubah"; jangan mengubah ciri yang tetap.
2. Terapkan hanya satu subjek/objek yang diminta. Jangan menambahkan karakter, objek, properti, atau detail cerita lain.
3. Jika brief memuat pose, komposisi, latar, dan format, pakai itu. Jika tidak ada, pilih default teknis: satu pose paling jelas, latar netral, kamera yang menampilkan bentuk subjek, 9:16 untuk Shorts dan 16:9 untuk video panjang. Nyatakan asumsi tersebut di output.
4. Jangan menambahkan detail yang tidak ada. Jika detail penting tidak tersedia, tandai sebagai asumsi atau tanyakan satu hal yang benar-benar diperlukan.
5. Jika `_` dan brief subjek sama-sama ada: `_` menentukan scene, setting, dan pose; brief subjek menentukan definisi subjek/objek. Jika keduanya bertentangan langsung pada subjek, tanyakan satu hal: mana yang dipakai.

## Pemilihan satu adegan dan batas visual

1. Pilih satu adegan animasi saja dari `_`. Jika tidak ada `_` yang relevan, gunakan brief subjek dari chat dan buat scene statis minimal. Utamakan adegan/brief yang mewakili isi arahan, memiliki unsur visual penting, dan cukup terperinci untuk dibuat sebagai frame Blender. Jika pengguna sudah menunjuk adegan atau subjek tertentu, gunakan itu.
2. Tentukan satu pose atau momen paling informatif dari aksi yang dijelaskan. Jika ada rentang waktu atau timing, gunakan itu untuk menentukan posisi frame. Jika tidak ada, pilih pose yang paling jelas mewakili aksi; jangan meminta pengguna menentukan nomor frame atau detiknya.
3. Terjemahkan hanya subjek, objek, aksi yang dibekukan menjadi pose, latar, komposisi, warna, dan detail visual yang memang dijelaskan pada `_` atau brief subjek. Jangan menambahkan karakter, objek, properti, bangunan, tulisan, dekorasi, atau detail cerita yang tidak disebutkan dalam arahan.
4. Kamera, pencahayaan, dan pengaturan render boleh dibuat seperlunya sebagai kebutuhan teknis agar frame dapat terlihat, tetapi jangan menjadikannya elemen dekoratif atau menambahkan suasana visual baru yang bertentangan dengan arahan.
5. Jika adegan merujuk foto, peta, diagram, atau aset tertentu, gunakan hanya aset yang memang dirujuk dan tersedia. Jangan mengarang foto, mengganti bukti dokumentasi dengan rekonstruksi seolah-olah asli, atau mengisi detail yang tidak diketahui.
6. Jika detail penting tidak tersedia, jangan menebak. Pilih adegan lain yang memang dijelaskan dengan cukup apabila ada. Jika tidak ada, jelaskan detail yang belum tersedia dan hentikan bagian yang tidak mungkin dibuat secara akurat.
7. Jangan mengubah, menulis ulang, atau menyimpan perubahan apa pun ke `_`. Skill ini hanya membaca arahan dan membuat kode frame contoh.
8. Satu frame hanya dapat membantu memeriksa subjek, objek, pose, latar, dan komposisi visual. Jangan mengklaim bahwa satu frame membuktikan gerakan, transisi, timing, atau keseluruhan animasi sudah benar.

## Referensi generate-animasi-video

Folder `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` adalah referensi teknis, bukan sumber scene/subjek. Baca semua file di bawah ini lengkap dan satu per satu sebelum menulis kode; catat file yang tidak dapat dibaca.

- `.claude-plugin/plugin.json`
- `skills/generate-animasi-video/SKILL.md`
- `skills/generate-animasi-video/references/orang.md`

Folder `skills/google-colab` kosong.

Terapkan yang relevan:
- Blender 5.3.1, Cycles, pemeriksaan GPU, fallback CPU, dan prioritas kualitas atas kecepatan. Jangan turunkan samples, denoising, resolusi, atau color management hanya untuk mempercepat render.
- Gunakan Subsurface Scattering (SSS) pada material yang memintanya; jangan memaksakan SSS pada semua subjek tanpa kebutuhan visual.
- Untuk karakter manusia, baca dan terapkan `references/orang.md` sebelum merancang, menulis kode, atau menjalankan Blender: analisis adegan, gerak tubuh, wajah/tatapan, aktivitas/interaksi, mekanika, timing, dan pemeriksaan hasil. Gunakan MPFB2 bila kebutuhan karakter manusia menuntutnya; jangan mengarang rig, nama bone, atau kemampuan kontrol.
- Add-on/Extension hanya bila fitur bawaan tidak cukup atau memberi manfaat nyata; periksa kompatibilitas dengan Blender 5.3.1.
- Teknik modeling, tekstur, rigging, dan simulasi dipilih sesuai subjek dan kebutuhan frame; tidak semua wajib dipakai.
- Setiap revisi skrip menyimpan ulang seluruh skrip di folder kerja, bukan potongan/patch/diff.

Tidak dipakai untuk satu frame review:
- Pipeline Colab 4 bagian, finalisasi FFmpeg, pembagian video, dan penyimpanan persisten antar-sesi.
- Resolusi animasi 720×1280/1920×1080, 24 FPS, pola nama frame `<judul>_<nomor>.png`, dan metadata short/panjang.
- Kewajiban menjalankan/mereran di lingkungan ini dan larangan menampilkan penjelasan di luar blok kode; skill ini justru menjalankan frame di Cloud Shell dan tidak menampilkan kode.
- Kewajiban Sculpting, Tekstur, dan Rigging untuk setiap kode; terapkan hanya bila sesuai subjek dan kebutuhan frame, termasuk gerbang karakter manusia.

Jika file referensi tidak dapat dibaca, sampaikan dan hentikan penulisan kode sampai tersedia.

## Riset web rendering

Sebelum menulis skrip atau menjalankan render, wajib mencari informasi di web mengenai rendering yang relevan: Blender 5.3.1 dan Cycles, resolusi 360p, rasio 9:16/16:9, samples/denoise/color management, `World`/`sky_type`, output PNG, serta batasan Cloud Shell. Wajib:

1. Gunakan pencarian web untuk menemukan URL, lalu buka halaman yang relevan; jangan hanya menyimpulkan dari hasil pencarian.
2. Utamakan dokumentasi resmi dan sumber primer Blender; gunakan sumber sekunder tepercaya untuk konteks atau verifikasi silang.
3. Buka setiap sumber yang dipakai. Catat judul, penerbit, tanggal publikasi/pembaruan, URL, dan tanggal akses.
4. Pisahkan klaim terverifikasi, perlu konteks, dan belum terverifikasi. Jangan menganggap hasil pencarian, cuplikan, atau ringkasan sebagai bukti isi halaman.
5. Jika sumber gagal dibuka, bertentangan, atau tidak memadai, tandai belum terverifikasi dan tanyakan satu hal yang benar-benar diperlukan; jangan menebak atau memakai angka/API tanpa dasar.
6. Periksa kompatibilitas kode yang diambil atau disesuaikan dengan Blender 5.3.1 dan kondisi Cloud Shell; jangan menyalin kode tanpa verifikasi.
7. Sebutkan topik riset, sumber yang berhasil dibuka, dan klaim yang belum terverifikasi di output.

Riset web ini hanya untuk technical rendering; bukan riset konten, fakta video, atau penulisan naskah. Jika akses web tidak tersedia, sampaikan dan jangan mengklaim riset web selesai; tanyakan apakah melanjutkan dengan pengetahuan terbatas.

## Prasyarat dan gerbang

- Blender 5.3.1 ada di `/tmp/kilo2/review-frame/blender-5.3.1-linux-x64/blender`, atau dapat diunduh dan diekstrak ke folder itu dari URL resmi `https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz`. Jika executable 5.3.1 sudah ada, lewati unduhan dan jangan mengunduh ulang. Jangan memakai versi lain tanpa keputusan pengguna. Path ini boleh dibagi antarsesi; unduh/ekstrak hanya dengan lock sesuai bagian Lingkungan dan penyimpanan.
- Semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` dapat diakses dan dibaca; jika ada yang tidak dapat dibaca, jelaskan dan hentikan bagian yang bergantung padanya.
- Akses web tersedia untuk pencarian dan pembacaan sumber; jika tidak, sampaikan dan jangan mengklaim riset web selesai.
- Proses berjalan di Cloud Shell melalui terminal. Jangan memakai Google Colab, `google.colab`, `/content`, mount Google Drive, atau `IPython`.
- Folder kerja dan root repository dapat ditulis. Root repository ditentukan dengan `git rev-parse --show-toplevel`; bila tidak tersedia, gunakan direktori kerja.
- Cloud Shell umumnya tidak menyiapkan GPU. Cek `nvidia-smi`; gunakan GPU bila tersedia dan stabil, jika tidak ada atau gagal pakai CPU dan jangan hentikan proses.
- Jika prasyarat tidak terpenuhi, jelaskan yang kurang dan hentikan bagian yang bergantung padanya. Jangan mengklaim generate dimulai/selesai hanya karena prompt atau skrip ditulis.

## Spesifikasi teknis

- Tepat satu frame statis, frame 1. Jangan membuat frame tambahan, rangkaian frame, preview tambahan, atau video.
- Resolusi 360p. Ikuti rasio di `_`/konteks: 9:16 untuk Shorts dan 16:9 untuk video panjang. Contoh teknis: 202×360 untuk 9:16 dan 640×360 untuk 16:9.
- Engine Cycles, output PNG, World bernama `World` (buat bila belum ada), dan `sky_type` bukan `NISHITA`; gunakan `SINGLE_SCATTERING`, `MULTIPLE_SCATTERING`, `PREETHAM`, atau `HOSEK_WILKIE`.
- Atur resolusi 100%, satu kamera statis, dan satu pose. Samples, denoising, dan color management boleh ditentukan secara teknis; contoh di proyek ini 64 samples dengan adaptive sampling dan OpenImageDenoise.
- Jangan membuat, menyimpan, atau meminta file `.blend`. Bangun scene statis mandiri melalui `bpy`.
- Atur `scene.render.image_settings.file_format = 'PNG'`; output utama hanya satu file PNG.
- Jangan mengarang API Blender. Periksa kompatibilitas kode dengan Blender 5.3.1.

## Lingkungan dan penyimpanan

1. Tetapkan `REPO_ROOT` dengan `git rev-parse --show-toplevel`; fallback ke direktori kerja.
2. Tetapkan `WORK_ROOT="/tmp/kilo2/review-frame"` dan buat folder itu bila belum ada (`mkdir -p "$WORK_ROOT"`). Buat folder unik per run dengan `RUN_ID="$(date -u +%Y%m%dT%H%M%SZ)-$$-$RANDOM"` lalu `RUN_DIR="$(mktemp -d "$WORK_ROOT/${RUN_ID}-XXXXXX")"`. Simpan kode `review_frame.py` (dan `render_blender.py` bila dipisah), log `$RUN_DIR/run.log`, dan gambar `review_frame.png` di `$RUN_DIR`; biner Blender dan arsip unduhan boleh di `$WORK_ROOT` dan bisa dibagi antarsesi. Jangan menulis path tetap `review_frame.py`/`review_frame.png` di `$WORK_ROOT`. Jangan menyimpan kode di root repository.
3. Tetapkan `scene.render.filepath` ke `"$RUN_DIR/review_frame.png"` sebelum render. Jangan pakai placeholder atau f-string sebelum path akhir siap.
4. Verifikasi `$RUN_DIR/review_frame.png` ada, ukurannya lebih dari 0 bytes, dan formatnya PNG. Tetapkan `FINAL="$REPO_ROOT/review_frame_${RUN_ID}.png"`; bila sudah ada, tambah sufiks sampai nama unik. Salin lewat file sementara (`"$FINAL.part"`) dengan `cp`, lalu `mv -f` agar tidak membuat file final parsial.
5. Verifikasi file final ada, ukurannya lebih dari 0 bytes, dan sama dengan `$RUN_DIR/review_frame.png` dengan `cmp` atau hash. Jangan mengklaim berhasil sebelum kedua file terverifikasi; jangan menimpa `review_frame.png` lama atau artefak sesi lain.
6. Jangan menghapus file milik sesi lain atau isi repository sebelum verifikasi. Bila membersihkan, hapus hanya `$RUN_DIR` milik sendiri setelah final terverifikasi; `/tmp` bersifat ephemeral, sehingga pendinginan otomatis tidak wajib. Jika gagal, jangan menyalin file parsial; perbaiki dan jalankan ulang.
7. Jangan menulis artefak render ke Google Drive. Gambar final unik di root adalah artefact review sesuai skill ini, bukan materi produksi permanen; jangan di-commit tanpa persetujuan eksplisit.

### Banyak sesi sekaligus

1. Setiap run memakai `RUN_DIR` unik di `$WORK_ROOT` dan nama final unik di root; jangan memakai path tetap `review_frame.py`/`review_frame.png` atau menimpa file final.
2. Simpan skrip, log, dan gambar hanya di `$RUN_DIR`; input `_` dibaca saja dan tidak ditulis ulang.
3. Bila Blender belum ada, serialisasi unduh/ekstrak dengan `flock` pada `$WORK_ROOT/.blender-setup.lock`; sesi lain menunggu lalu memakai executable yang sama. Jika `flock` tidak tersedia, jangan dua sesi mengekstrak bersamaan; biarkan satu sesi menyelesaikan setup lalu jalankan ulang.
4. Render bersamaan boleh memperlambat mesin; jangan turunkan kualitas atau samples hanya untuk kompetisi. Jangan menghapus atau menulis ulang artefak milik sesi lain; bila membersihkan, hapus hanya `$RUN_DIR` milik sendiri setelah final terverifikasi.

## Alur kerja

1. Baca konteks, skill relevan, dan semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebagai referensi, satu per satu; catat file yang tidak dapat dibaca. Lakukan riset web mengenai rendering dan catat topik, sumber, dan status verifikasi. Tentukan sumber (`_`, brief, atau keduanya), satu adegan/subjek, pose/momen, dan asumsi teknis.
2. Siapkan lingkungan: tetapkan `WORK_ROOT`/`RUN_DIR`, cek/unduh/ekstrak Blender 5.3.1 (dengan lock bila perlu), verifikasi versi, cek GPU, dan pilih CPU/GPU.
3. Tulis skrip Python lengkap di `$RUN_DIR/review_frame.py`: bersihkan scene, set unit/collections, buat material dan subjek sesuai arahan, pasang kamera/lampu/world, atur render dan path, render sekali, lalu verifikasi output. Sertakan `print` pada tiap tahap penting. Setiap revisi menyimpan ulang seluruh skrip di `$RUN_DIR`, bukan potongan, patch, atau diff.
4. Jalankan Blender headless, mis. `blender -b --python "$RUN_DIR/review_frame.py"`, dan tangkap stdout/stderr ke `$RUN_DIR/run.log` untuk debugging. Jangan hanya memakai `subprocess.run(check=True)`.
5. Verifikasi `$RUN_DIR/review_frame.png`, salin ke root dengan nama unik `$REPO_ROOT/review_frame_${RUN_ID}.png`, lalu verifikasi ulang ukuran/kesamaan.
6. Laporkan sumber, adegan/subjek, pose, definisi subjek, asumsi, elemen yang tidak dapat diwujudkan, `RUN_ID`, path, hasil verifikasi, dan batasan. Tampilkan pratinjau teks bila `chafa` tersedia; jangan hanya menyebut status tanpa bukti.
7. Jangan menampilkan kode Python di chat; jalankan skrip langsung di Cloud Shell dan laporkan hasil verifikasi serta pratinjau gambar. Bila render gagal, sampaikan pesan error yang relevan dan perbaiki tanpa menampilkan seluruh kode kecuali pengguna memintanya.

## Keluaran

Sampaikan:

1. Sumber yang dipakai (`_`, brief subjek, atau keduanya), judul/bagian adegan atau subjek yang dipilih, alasan singkat pemilihannya, daftar file referensi `generate-animasi-video` yang dibaca dan yang tidak dapat dibaca, topik riset web rendering, serta sumber web yang berhasil atau tidak dapat dibuka.
2. Pose/momen atau deskripsi subjek yang akan ditampilkan dalam satu frame.
3. Path skrip Python yang disimpan di `$RUN_DIR/review_frame.py` (dan `$RUN_DIR/render_blender.py` bila dipisah) dan hasil eksekusinya; kode tidak ditampilkan di chat.
4. Definisi subjek/objek yang dipakai dan asumsi teknis yang ditambahkan jika detail brief tidak lengkap.
5. Elemen arahan yang tidak dapat diwujudkan karena aset atau detailnya tidak tersedia, jika ada.
6. Path eksekusi Blender, path kode dan gambar di `$RUN_DIR/`, `RUN_ID`, path gambar final unik di root repository, dan hasil verifikasi keberadaan/ukuran. Jika tool teks seperti `chafa` tersedia, tampilkan pratinjau; jangan hanya menyebut status tanpa bukti verifikasi.

Kode Python disimpan dan dijalankan di Cloud Shell, tidak ditampilkan di chat. Jangan klaim gambar benar secara visual sebelum file final terverifikasi; keberadaan file dan ukuran lebih dari 0 bytes hanya membuktikan penyimpanan, bukan kesesuaian visual. Cloud Shell bersifat ephemeral; jangan mengandalkan file di `/tmp` setelah sesi berakhir, dan jadikan gambar final unik di root sebagai deliverable.

## Yang tidak dilakukan

- Menulis, merevisi, atau mengaudit naskah, arahan visual, TTS, riset, atau skill.
- Menampilkan kode Python di chat; jalankan langsung di Cloud Shell.
- Merender video, rangkaian frame, frame tambahan, atau preview tambahan.
- Memakai Google Colab, `google.colab`, `/content`, mount Drive, atau `IPython`.
- Membuat atau memakai file `.blend`.
- Membaca `referensi_github/` untuk skill ini.
- Membaca sebagian file `generate-animasi-video` tanpa menyebutkan file yang tidak dapat diakses.
- Menganggap folder `generate-animasi-video` sebagai sumber scene/subjek atau menggantikan `_`/brief.
- Menjalankan pipeline animasi 4 bagian, finalisasi FFmpeg, resolusi 720p/1080p, 24 FPS, atau pola nama frame untuk satu frame review.
- Mengandalkan pengetahuan umum, hasil pencarian, atau cuplikan tanpa membuka/memeriksa sumber web.
- Melakukan riset web lalu tidak mencantumkan topik, sumber, dan status verifikasi.
- Menambah detail cerita, karakter, objek, tulisan, atau dekorasi yang tidak ada di arahan.
- Mengklaim kesesuaian visual hanya dari keberadaan file atau ukuran lebih dari 0 bytes.
- Menyalin file parsial, menghapus isi repository, atau mengubah `_`.
- Menulis ke path tetap `/tmp/kilo2/review-frame/review_frame.py` atau `/tmp/kilo2/review-frame/review_frame.png`, menimpa file final di root, atau menghapus/mengubah artefak milik sesi lain.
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
- Setiap revisi menyimpan ulang seluruh skrip di `$RUN_DIR`, bukan potongan, patch, atau diff.
- Jangan mengarang API Blender; periksa kompatibilitas kode dengan Blender 5.3.1.
- Cloud Shell umumnya tidak menyiapkan GPU; gunakan CPU bila GPU tidak tersedia atau tidak stabil.
- Path folder kerja `/tmp/kilo2/review-frame/`; setiap run memakai `RUN_DIR` unik, dan gambar final di root memakai nama unik (`review_frame_<timestamp>_<run-id>.png`), bukan `review_frame.png` tetap.
- Setiap run memakai `RUN_DIR` dan nama final unik; jangan menimpa artefak sesi lain atau path tetap.
- Verifikasi lebih dari 0 bytes dan kesamaan file sebelum menyatakan berhasil.
- Jangan menghapus sebelum verifikasi; jangan menyalin file parsial. Jangan menghapus file milik sesi lain.
- Jangan simpan materi produksi/audio/video di repository; gambar review di root adalah artefact skill dan tidak boleh di-commit tanpa persetujuan.
- Untuk skill ini, jangan membaca `referensi_github/`.
- Wajib membaca semua file di `/home/thefarmercompanyba/ai-content-studio/generate-animasi-video` sebelum menulis kode; jika ada yang tidak dapat dibaca, sampaikan dan hentikan bagian yang bergantung.
- Folder `generate-animasi-video` bukan sumber scene/subjek; hanya referensi pola/teknik.
- Baca semua file `generate-animasi-video` satu per satu dan terapkan bagian yang relevan, termasuk gerbang karakter manusia ke `references/orang.md`; jangan memakai pipeline animasi, resolusi 720p/1080p, 24 FPS, atau pola nama frame untuk satu frame review.
- Wajib mencari informasi di web mengenai rendering sebelum menulis kode; cantumkan topik, sumber yang dibuka, dan status verifikasi.
- Skill ini wajib terdaftar di `.agents/rules/skill_index/khusus-repo.md` dengan deskripsi sama; perubahan name/description/path wajib memperbarui indeks.