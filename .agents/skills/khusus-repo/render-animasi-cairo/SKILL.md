---
name: render-animasi-cairo
description: Wajib digunakan saat merancang referensi visual, prompt animasi, potongan kode Python Cairo, atau implementasi rendering animasi untuk topik video di repositori ini.
metadata:
  scope: khusus-repo
  category: video-production
---

# Referensi Visual dan Rendering Animasi Cairo

## Model rujukan: video_panjang/ibnbattuta

Folder `video_panjang/ibnbattuta/generate-video/arahan-video.md` adalah model rujukan WAJIB untuk referensi visual **semua konten di folder `video_panjang/`** (tidak hanya video panjang, melainkan semua topik di dalamnya, termasuk `kertas`, `gajah-mada`, dan topik yang akan ditambahkan). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `video_panjang/ibnbattuta/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola yang harus diikuti di setiap topik `video_panjang/`:

- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, subtitle);
- Panduan kontinuitas — karakter pada tiga usia, pakaian, lokasi, palet warna, bahasa kamera, visual abstrak, musik, ambience;
- Struktur per adegan — kutipan voice persis dari naskah, subjek dan aksi, ekspresi/bahasa tubuh, latar dan suasana, pencahayaan/warna, kamera/komposisi, gerakan animasi, transisi, prompt gambar/keyframe, prompt video, batasan;
- Pemeriksaan sinkronisasi — status `LULUS`/`GAGAL` sebelum generate.

Topik yang sudah ada (`kertas`, `gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `video_panjang/ibnbattuta/`.

## Tujuan

Menjaga karakter, objek, latar, dan gaya animasi tetap sesuai rancangan melalui dokumen Markdown berisi instruksi visual serta skrip Python Cairo yang dapat dijalankan untuk menghasilkan visual.

**Alur default untuk video animasi procedural:** buat dokumen referensi Markdown dan skrip Python lengkap sebagai output. Dokumen Markdown menjelaskan prompt dan desain visual; skrip Python lengkap dibuat agar visual/animasi dapat dirender ulang. Skrip Python tidak dibuat bila pengguna menolak kode atau memakai jalur generate non-Python (mis. generator video AI); untuk referensi visual tanpa rendering cukup dokumen Markdown. Berlaku untuk seluruh topik video di repository.

## Prinsip utama

1. Prioritaskan visual 3D/depth sebisa mungkin; jika renderer hanya 2D, simulasikan kedalaman dengan shading, perspektif, parallax tanpa mengubah ciri visual.
2. Prompt menjelaskan hasil visual yang harus dibuat; potongan kode menunjukkan pola teknis yang diharapkan.
3. Jangan hanya mengandalkan deskripsi teks untuk karakter/objek yang bentuknya harus konsisten. Sertakan potongan kode yang memperjelas bentuk, proporsi, detail, atau cara menggambarnya.
4. Gunakan pola fungsi dan helper yang kompatibel dengan renderer PyCairo proyek.
5. Pisahkan referensi yang dapat digunakan ulang dari arahan yang khusus untuk satu topik.
6. Jangan membuat file media sebagai keluaran default; skrip Python lengkap boleh menjadi output standar untuk video animasi procedural.
7. Jangan mengubah naskah voice melalui dokumen atau kode visual. `naskah-voice.md` tetap sumber kebenaran ucapan.
8. Semua hasil render dan media disimpan lokal di luar repository.

## Kapan wajib digunakan

- Merancang karakter, objek, properti, latar, atau gaya visual dengan Python Cairo.
- Membuat dokumen prompt animasi yang akan diberikan kepada Claude Code.
- Menulis/memperbarui potongan kode referensi untuk menggambar karakter dan objek.
- Mengubah referensi visual menjadi skrip Python lengkap atas permintaan pengguna.
- Memeriksa kompatibilitas kode animasi dengan pola renderer proyek.

## Pilihan keluaran

### 1. Video animasi procedural (default untuk generate video)

Bila video dihasilkan dengan renderer Python (mis. PyCairo/FFmpeg), hasilkan keduanya:
1. **Dokumen referensi Markdown** di `visual/` pada folder topik, berisi desain, aturan konsistensi, potongan kode, prompt Claude Code. Nama menjelaskan isi, mis. `visual/karakter.md`, `visual/objek.md`, `visual/latar.md`, atau `visual/prompt-animasi.md`. Buat hanya dokumen yang dibutuhkan.
2. **Skrip Python lengkap** yang merender/menghasilkan video, disimpan sebagai teks di repository, mis. `visual/<slug>_render.py`. Skrip harus dapat dijalankan ulang dan memakai helper/renderer yang benar-benar tersedia. Jangan menduplikasi helper atau membuat sistem gambar baru bila renderer sudah menyediakan fungsi yang sesuai.

### 2. Referensi visual tanpa rendering

Jika pengguna hanya meminta rancangan karakter/objek/visual/prompt untuk Claude Code, atau memakai jalur generate non-Python (mis. generator video AI), buat/perbarui dokumen Markdown saja. Jangan buat skrip Python lengkap.

### 3. Saat membuat skrip atau merender

1. Baca seluruh dokumen referensi visual dan arahan video yang relevan.
2. Periksa helper, konstanta, struktur, kontrak renderer yang sudah tersedia.
3. Susun kode lengkap dengan mengikuti pola proyek.
4. Jangan menduplikasi helper atau membuat sistem gambar baru jika renderer sudah menyediakan fungsi yang sesuai.
5. Lakukan pemeriksaan/rendering hanya jika environment dan dependensi tersedia serta pengguna meminta tahap tersebut.
6. Simpan skrip sebagai teks di repository; simpan hasil render/media hanya di luar repository.

## Skill referensi per video

Setiap video yang dihasilkan menghasilkan satu skill referensi dengan pola `video-<slug>` di `.agents/skills/khusus-repo/` dan entri di `.agents/rules/skill_index/khusus-repo.md`. Skill ini referensi visual untuk konten mendatang, bukan untuk meregenerate video yang sama. Bersama dokumen referensi Markdown dan skrip Python, ini menyelesaikan tiga keluaran generate video: video di luar repository, skrip Python di repository sebagai teks, dan skill referensi per video.

Isi skill tersebut memuat:
- Konsep visual satu baris, gaya, palet, rasio.
- Desain karakter/objek/latar dan aturan konsistensi.
- Daftar adegan/shot beserta prompt dan timing.
- Jalur skrip Python (`visual/<slug>_render.py`) dan keterangan dependensi.
- Path video hasil render di luar repository (hanya dilaporkan, tidak disimpan di repo).
- Batasan dan hal yang tidak boleh diulang tanpa verifikasi.

Nama skill hanya huruf kecil, angka, tanda hubung. Daftarkan skill baru di indeks sesuai folder dan salin deskripsi frontmatter utuh. Jangan buat skill per video bila video tidak dihasilkan atau tidak ada konten visual yang direuse.

## Struktur isi dokumen referensi

Pilih bagian relevan. Dokumen referensi karakter, misalnya, dapat memuat:
1. **Tujuan dan penggunaan** — fungsi karakter serta adegan/topik tempat karakter digunakan.
2. **Deskripsi visual** — bentuk kepala, wajah, rambut, tubuh, pakaian, warna, proporsi, ciri pembeda.
3. **Aturan konsistensi** — detail yang tidak boleh berubah antaradegan dan variasi yang diperbolehkan.
4. **Potongan kode Python** — fungsi gambar karakter dan helper khusus yang diperlukan.
5. **Ekspresi dan pose** — contoh kode atau parameter untuk ekspresi, arah pandang, pose.
6. **Gerakan dasar** — pola fungsi atau parameter animasi yang dapat dipakai ulang.
7. **Contoh pemakaian** — contoh pemanggilan fungsi di dalam fungsi adegan.
8. **Prompt untuk Claude Code** — instruksi konkret tentang cara menggunakan referensi dan apa yang harus dihasilkan.

Jangan menambahkan bagian yang tidak relevan hanya untuk memenuhi daftar.

## Standar potongan kode referensi

Potongan kode harus cukup konkret untuk mengurangi penafsiran bebas oleh Claude Code.
- Tampilkan fungsi utuh untuk satu bagian visual yang sedang dijelaskan, bukan pseudocode.
- Gunakan nama fungsi, parameter, pola pemanggilan konsisten dengan renderer proyek.
- Jelaskan dependensi yang diperlukan, seperti helper gambar, konstanta warna, ukuran, atau koordinat.
- Nyatakan sistem koordinat, titik acuan, skala, proporsi jika memengaruhi hasil.
- Jika fungsi membutuhkan helper yang sudah ada, sebutkan nama dan kontrak helper tersebut; jangan salin implementasinya tanpa kebutuhan.
- Jika contoh hanya ilustrasi dan belum diuji, nyatakan sebagai contoh referensi yang perlu disesuaikan, bukan kode terverifikasi.
- Hindari placeholder seperti `...` pada potongan kode yang dimaksudkan sebagai implementasi acuan.
- Jangan membuat fungsi yang saling bertentangan atau memiliki parameter berbeda untuk menggambar subjek yang sama.

Contoh bentuk referensi fungsi karakter:

```python
def gambar_orang_botak(c, x, y, skala, warna_kulit, warna_baju):
    # Kepala
    circ(c, x, y, 30 * skala, warna_kulit)

    # Tubuh
    rect(
        c,
        x - 20 * skala,
        y + 30 * skala,
        40 * skala,
        65 * skala,
        warna_baju,
    )

    # Mata
    circ(c, x - 10 * skala, y - 5 * skala, 3 * skala, HITAM)
    circ(c, x + 10 * skala, y - 5 * skala, 3 * skala, HITAM)
```

Contoh tersebut hanya menunjukkan tingkat kekonkretan yang diharapkan. Sebelum digunakan, pastikan helper `circ`, `rect`, dan konstanta warna sesuai dengan implementasi renderer yang sebenarnya. Lengkapi detail visual berdasarkan rancangan karakter; jangan anggap contoh sederhana tersebut sebagai karakter final.

## Standar prompt untuk Claude Code

Prompt di dokumen Markdown harus mengarahkan Claude Code untuk:
1. Membaca dokumen referensi visual, `arahan-video.md`, dan naskah final yang relevan sebelum menulis kode.
2. Menggunakan potongan kode sebagai acuan implementasi, bukan sekadar inspirasi yang boleh diabaikan.
3. Mempertahankan ciri karakter, proporsi, warna, pakaian, dan detail pembeda pada seluruh adegan.
4. Mengembangkan ekspresi, pose, dan gerakan dengan tetap mempertahankan desain dasar karakter.
5. Menggunakan helper dan pola renderer yang sudah tersedia.
6. Tidak mengganti bentuk atau detail penting tanpa alasan yang dijelaskan.
7. Memastikan visual mengikuti isi narasi dan tidak menambahkan dialog atau klaim faktual baru.
8. Memeriksa hasil implementasi terhadap semua ketentuan referensi sebelum menyatakan selesai.

Jika potongan kode tidak kompatibel dengan renderer aktual, Claude Code harus menjelaskan ketidakcocokan dan menyesuaikannya dengan helper yang benar-benar tersedia, tanpa menghilangkan ciri visual yang diwajibkan.

## Referensi teknis renderer

Renderer menggunakan Python 3, PyCairo (`cairo`), NumPy, dan FFmpeg untuk enkode MP4. Pastikan struktur aktual proyek diperiksa sebelum menggunakan/menambah helper.

Pola umum yang dapat dijadikan acuan:
- Ukuran kanvas dan FPS ditentukan oleh kebutuhan produksi.
- Fungsi gambar dasar seperti `rect`, `circ`, `line`, dan `text` digunakan ulang jika tersedia.
- Fungsi adegan menerima Cairo context, waktu lokal adegan, dan durasi.
- Waktu animasi adegan dihitung secara lokal; pemetaan waktu global ditangani renderer.
- Palet warna dan helper topik dipisahkan dari fungsi adegan.
- Sinkronisasi akhir disesuaikan dengan audio hasil generate.

Jangan menganggap nama, parameter, atau implementasi helper di atas pasti tersedia. Baca kode renderer aktual sebelum membuat skrip lengkap.

## Sinkronisasi visual dan naskah

1. `naskah-voice.md` adalah sumber kebenaran semua kata yang diucapkan.
2. Kutipan narasi di `arahan-video.md` harus identik dengan naskah final.
3. Kode visual tidak boleh menambahkan dialog, narasi, atau teks seolah-olah diucapkan.
4. Setiap bagian naskah harus memiliki cakupan visual yang sesuai.
5. Jika naskah berubah, periksa kembali adegan dan referensi yang terdampak.
6. Karakter, properti, lokasi, dan gaya visual harus konsisten sepanjang video.
- Model rujukan visual video panjang: `video_panjang/ibnbattuta/arahan-video.md` — panduan kontinuitas karakter pada tiga usia, pakaian, lokasi, palet warna, bahasa kamera, visual abstrak, musik, ambience; struktur per adegan dengan kutipan voice persis dan pemeriksaan sinkronisasi `LULUS`/`GAGAL`.

## Penyimpanan dan batas repository

- Repository hanya menyimpan dokumen teks, prompt, skrip Python, dan skill referensi per video.
- Skrip Python hasil produksi boleh disimpan di repository sebagai teks (mis. `visual/<slug>_render.py`) agar dapat dirender ulang.
- Jangan menyimpan/merender video, animasi, gambar hasil produksi, audio, atau media biner di repository.
- Simpan semua hasil generate dan editing secara lokal di luar repository; path video dilaporkan, tidak disimpan di repo.
- Jangan membuat folder `shorts/` di repository.
- Jangan ubah `.kilo2/kilo2.json` tanpa instruksi eksplisit.
- Jangan commit tanpa persetujuan eksplisit pengguna.

## Alur kerja

### Saat membuat referensi visual

1. Baca `AGENTS.md`, aturan repository, skill terkait, serta materi topik yang relevan.
2. Baca `arahan-video.md` dan dokumen visual yang sudah ada agar tidak membuat desain yang bertentangan.
3. Tentukan subjek dan detail visual yang harus konsisten.
4. Periksa helper renderer yang benar-benar tersedia sebelum menulis potongan kode.
5. Buat/perbarui dokumen Markdown yang berisi deskripsi, aturan konsistensi, potongan kode konkret, dan prompt Claude Code; bila video dihasilkan, buat juga skrip Python lengkap dan skill referensi per video.
6. Periksa keterkaitan nama fungsi, parameter, konstanta, helper, dan contoh pemakaian.
7. Pastikan dokumen tidak memuat klaim bahwa kode sudah diuji jika belum dijalankan.

### Saat membuat skrip atau merender

1. Pastikan pengguna memang meminta implementasi atau rendering.
2. Baca semua referensi Markdown dan arahan visual yang relevan.
3. Periksa dependensi, helper, serta renderer aktual.
4. Implementasikan fungsi karakter/objek dan adegan sesuai referensi.
5. Periksa sinkronisasi narasi dan kontinuitas visual.
6. Simpan skrip Python sebagai teks di repository (mis. `visual/<slug>_render.py`).
7. Jalankan pemeriksaan atau render hanya jika alat dan dependensi tersedia.
8. Simpan seluruh hasil media di luar repository dan buat skill referensi per video bila video dihasilkan.

## Jika informasi atau implementasi tidak tersedia

Jelaskan file, helper, dependensi, atau detail yang tidak dapat diperiksa. Jangan mengarang struktur renderer, mengklaim kode kompatibel tanpa bukti, atau menyatakan render berhasil tanpa hasil nyata.