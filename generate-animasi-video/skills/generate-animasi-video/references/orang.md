# Animasi Karakter Manusia

## Tujuan

Standar merancang animasi manusia 3D sesuai konteks cerita, edukasi, sejarah, dokumenter, atau konten lain. Setiap gerakan mendukung aksi dan makna adegan; jangan pakai pola generik tanpa penyesuaian.

## Pipeline Pembuatan Karakter (MPFB2)

Bagian ini merangkum contoh skrip `build_karakter.py` untuk membuat base karakter 3D di Google Colab/MPFB2 (plugin MakeHuman untuk Blender). Skrip ini Colab-only dan memakai `/content`, bukan alur review frame Cloud Shell. Fungsinya menghasilkan base tubuh, wajah, aset, rig, dan dua gambar still; bukan animasi. Nilai, nama aset, dan target di bawah ini hanya satu contoh konfigurasi; ganti sesuai karakter, skin, pakaian, dan proporsi yang dipakai. Setelah base dan fittingnya stabil, lanjut ke analisis animasi di bagian 1–8.

### 1. Prasyarat dan aset

- Skrip ini ditulis untuk Google Colab dengan Blender/MPFB2; ia memakai `/content/system_assets.zip` dan menulis ke `/content/hasil`.
- Butuh skrip `build_karakter.py`, aset mata/alis/bulu mata/gigi/lidah/rambut/pakaian/sepatu, dan target kulit/anatomi yang sesuai versi MPFB2.
- Nama folder, file, target, dan skema macro wajib dicek pada versi MPFB2. Skrip sengaja error bila aset/target tidak ditemukan; jangan dianggap otomatis ada.
- Output: `badan.png`, `wajah.png`, `karakter.blend`, `karakter.glb`.

### 2. Konfigurasi contoh

- `MACRO` contoh: gender 1.0, age 0.5, muscle 0.68, weight 0.5, proportions 0.75, height 0.6, cupsize 0.5, firmness 0.5; rasio race asian 0.8, caucasian 0.1, african 0.1. Ini contoh satu profil, bukan standar; skema/rentang dan proporsi harus disesuaikan karakter dan versi MPFB2.
- `SKIN` disesuaikan karakter; contoh `young_asian_male.mhmat` hanya ilustrasi. Pastikan aset skin ada di folder yang dicari dan cocok dengan warna kulit, usia, dan proporsi karakter.
- `SCULPT` contoh: `torso-vshape-incr` 0.35, `torso-muscle-pectoral-incr` 0.30, `torso-muscle-dorsi-incr` 0.25, `measure-shoulder-dist-incr` 0.20, `neck-scale-horiz-incr` 0.20, `chin-width-incr` 0.20, `chin-bones-incr` 0.35, `chin-prominent-incr` 0.10, `l/r-cheek-bones-incr` 0.20. Target harus ada; kombinasi dan bobot 0.10–0.35 ini contoh, karakter dengan tubuh lain perlu penyesuaian.
- `ASSETS` contoh: mata `high-poly.mhclo`, alis `eyebrow001.mhclo`, bulu mata `eyelashes01.mhclo`, gigi `teeth_base.mhclo`, lidah `tongue01.mhclo`, rambut `short02.mhclo`, pakaian `male_casualsuit01.mhclo`, sepatu `shoes01.mhclo`. Nama aset ini hanya ilustrasi; untuk karakter lain, ganti pakaian, sepatu, rambut, dan aksesori sesuai karakter. Pastikan nama/folder benar dan aset cocok skala/kontur.
- `SAMPLES = 128` contoh untuk dua still; wajah/SSS mungkin butuh samples lebih tinggi.
- `cupsize`/`firmness` perlu dipastikan relevan dengan gender/karakter; bagi sebagian karakter, keduanya bisa tidak relevan atau mengubah siluet. Format `race` harus dicek; bentuk dict dengan rasio campuran mungkin tidak sesuai skema.

### 3. Build badan, skin, rig, dan aset

1. Ekstrak `/content/system_assets.zip` ke user data MPFB2.
2. `HumanService.create_human(macro_detail_dict=MACRO)` membuat base karakter.
3. Muat target `SCULPT` dengan `TargetService.load_target(... weight=...)`; jika target tidak ada, hentikan.
4. Pasang skin via `HumanService.set_character_skin(..., skin_type="MAKESKIN")`; pastikan path/folder aset benar.
5. `enhance_skin` memakai Subsurface Scattering (SSS) untuk mimik kulit: set Subsurface Weight 1.0, Scale 0.004, Radius (1.0, 0.45, 0.25), Roughness 0.48; tambah Noise scale 900/detail 3 lalu Bump strength 0.25/distance 0.0006, dan hubungkan ke Normal. Ini contoh, bukan jaminan fotoreal; bisa terlalu waxy atau salah skala. Skrip menerapkan ke semua material body dan mengasumsikan ada Principled BSDF; material non-skin/tanpa BSDF bisa error.
6. Tambah rig bawaan `game_engine`, lalu tambahkan aset MHCLO (format berkas MakeHuman yang dipakai MPFB2) sesuai daftar.
7. Tambah subsurf levels 1/render 2.

Catatan: skrip ini tidak memposekan, tidak melakukan weight paint, dan tidak menyesuaikan pakaian/sepatu/rambut/mata. Rig default/rest pose bisa kaku; aset bisa clip, lepas, atau melenceng. Fitting dan pose harus dilakukan setelah base siap.

### 4. Lighting, kamera, dan render

- Bersihkan kamera/lampu/objek "Cube"; hitung bounds dari mesh body, bukan seluruh aset, sehingga aset yang melebihi tubuh bisa terpotong.
- Gunakan Cycles, 128 samples, denoising, dan GPU OPTIX/CUDA bila tersedia; fallback CPU. World "Studio" berwarna abu-abu gelap.
- Tiga area light (utama/pengisi/tepi) dengan watt/ukuran tetap; ini contoh, perlu kalibrasi exposure/color management.
- Kamera statis dengan dua shot contoh: badan (70 mm, framing 1.12×tinggi badan, target tengah, 1080×1600) dan wajah (105 mm, framing 0.22×tinggi badan, target dekat atas, 1200×1500). Jarak kamera dihitung dari framing, tetapi hasilnya bisa kurang pas. 1080×1600 bukan rasio 9:16.
- Contoh hasil dua PNG still, bukan video/animasi. 128 samples + denoise mungkin cepat, tetapi wajah/SSS bisa berbolak-balik; uji resolusi final dan naikkan samples bila perlu.

### 5. Ekspor

- `bpy.ops.file.pack_all()`, simpan `karakter.blend`.
- Buat salinan karakter, bake modifiers/hapus helper/proxy, pilih root/children, ekspor GLB (format 3D) tanpa animasi.
- GLB tidak menjamin identik dengan render Cycles, terutama SSS/procedural/normal; periksa material/tekstur/node di viewer lain. Ekspor bisa terlewat bila hierarki/selection tidak lengkap.

### 6. Batas dan urutan lanjutan

- Ini pipeline base/struktural, bukan animasi. Tidak ada blocking, timing, urutan gerakan, atau pemeriksaan kontak.
- Setelah base/fitting stabil, lanjut ke analisis adegan (bagian 1), gerak tubuh (2), wajah/tatapan (3), aktivitas/interaksi (4), mekanika (5), kerja Blender (6), timing/kualitas (7), dan pemeriksaan hasil (8).
- Periksa rig/bone/kontrol wajah/batas deformasi; jangan tebak nama/kemampuan kontrol. Skrip yang berhasil dijalankan tidak membuktikan animasi atau hasil realistis.
- Untuk target fotoreal, perlakukan nilai contoh sebagai titik awal, bukan final; verifikasi aset, skala, material, lighting, dan render di resolusi akhir.

## 1. Analisis Adegan

Tentukan sebelum animasi:

- **Situasi:** apa yang terjadi dan informasi apa yang harus terlihat.
- **Karakter:** peran, tujuan, kondisi fisik, kebiasaan, hubungan dengan karakter lain.
- **Emosi:** jenis, intensitas, pemicu, perubahan.
- **Aksi dan dialog:** tindakan, lawan bicara, maksud, intonasi.
- **Lingkungan:** ruang, permukaan, properti, hambatan, jarak.
- **Kontinuitas:** posisi, pose, arah pandang, properti, kondisi dari shot sebelumnya.

Jika informasi penting tidak tersedia, gunakan asumsi wajar dan jangan tambahkan fakta cerita yang tidak didukung.

## 2. Gerak Tubuh

Atur postur, gestur, perpindahan berat sesuai tujuan, emosi, kondisi. Perhatikan kepala, torso, pinggul, tangan, jari, kaki, arah tubuh, keseimbangan, tumpuan. Pakai anticipation, aksi utama, reaksi, follow-through, overlap, settling bila mendukung. Pola berjalan santai, takut, lelah, terburu-buru harus berbeda kualitas geraknya.

## 3. Wajah dan Tatapan

Sesuaikan mata, alis, kelopak, pipi, rahang, mulut dengan emosi dan dialog. Atur arah pandang, fokus, kedipan, jeda, perubahan ekspresi bertahap. Hindari tatapan kosong, ekspresi statis, atau berlebihan tak sesuai konteks.

## 4. Aktivitas dan Interaksi

Setiap aktivitas punya tujuan, urutan, kontak, hasil terbaca.

- Sesuaikan gerak dengan aktivitas (berjalan, bekerja, makan, berbicara, pakai benda).
- Perhitungkan ukuran, posisi, berat, pegangan, respons properti.
- Interaksi: jarak, orientasi tubuh, giliran bicara, perhatian, respons, kontak fisik.
- Karakter mendengarkan cukup reaksi kecil relevan; jangan gerak tanpa alasan.
- Pertahankan posisi relatif karakter dan properti antarshot.

## 5. Mekanika Tubuh

Jaga anatomi, batas sendi, keseimbangan, gravitasi, momentum, inersia, respons kontak:

- Kaki menapak, tidak meluncur tanpa alasan.
- Tangan mencapai dan menggenggam benda tepat.
- Tubuh merespons beban, benturan, dorongan, perpindahan tumpuan.
- Tidak ada penetrasi mesh atau pose melebihi kemampuan rig.

Secondary motion hanya jika mendukung gerak utama.

## 6. Pengerjaan di Blender

1. Periksa rig, bone, kontrol wajah, batas deformasi, skala, orientasi. Jangan tebak nama/kemampuan kontrol.
2. Blocking pose kunci sebelum perhalus timing, spacing, kurva, transisi.
3. Pilih keyframe, constraint, driver, atau metode lain sesuai kemampuan rig.
4. Pose/gerak dasar yang dapat dipakai ulang hanya titik awal; sesuaikan dengan adegan.
5. Sinkronkan gerak mulut dengan audio bila tersedia; selaraskan gestur, ekspresi, tatapan, jeda dengan makna dan intonasi dialog.
6. Pertahankan identitas, proporsi, pakaian, material, karakteristik rig.
7. Hindari rig, simulasi, atau detail teknis yang tidak dibutuhkan hasil visual.

## 7. Timing dan Kualitas

Atur timing dan spacing untuk bobot, tenaga, kondisi fisik, urgensi, emosi. Pakai easing, anticipation, overlap, follow-through, jeda sesuai kebutuhan. Hindari gerakan tanpa motivasi, repetisi terlihat, transisi tersentak tanpa sebab, gerakan terlalu halus kehilangan bobot, detail kecil mengalihkan perhatian.

## 8. Pemeriksaan Hasil

Periksa pose awal, pose ekstrem, titik kontak, transisi, pose akhir. Pastikan:

- Aksi terbaca dan sesuai konteks serta emosi.
- Tubuh, wajah, tatapan, dialog, tindakan saling mendukung.
- Keseimbangan, tumpuan, kontak, beban, momentum masuk akal.
- Interaksi dengan karakter, properti, lingkungan meyakinkan.
- Timing dan kontinuitas antarshot terjaga.
- Tidak ada foot sliding, penetrasi mesh, popping, jitter, pose patah, repetisi tidak disengaja.
- Gerakan terbaca dari kamera dan dalam durasi shot.

Perbaiki penyebab kesalahan pada animasi terlebih dahulu. Jangan menutupinya dengan kamera atau efek. Skrip yang berhasil dijalankan tidak membuktikan animasi sudah benar.
