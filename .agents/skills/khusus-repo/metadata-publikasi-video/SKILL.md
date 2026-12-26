---
name: metadata-publikasi-video
description: >-
  Gunakan saat membuat, memeriksa, atau merevisi metadata siap unggah untuk video panjang maupun pendek, termasuk judul, deskripsi, hashtag per platform, kolom Tag, kategori, playlist, dan caption. Muat ketika menyiapkan `metadata.md` atau `metadata-publikasi.md`, menyusun paket publikasi YouTube/Facebook/TikTok, atau memeriksa kesesuaian metadata dengan naskah final, riset, dan pola standar proyek. Skill ini mengatur penempatan serta jumlah hashtag, relevansi kata kunci, pemisahan hashtag di deskripsi dari kolom Tag YouTube, dan perbedaan format antarplatform agar metadata siap disalin ke masing-masing platform. Skill ini tidak menulis naskah atau menetapkan klaim faktual; gunakan naskah dan riset sebagai batas isi, serta skill produksi atau naskah untuk menyelesaikan materi sumber.
metadata:
  scope: khusus-repo
  category: video-production
---

# Skill Metadata Publikasi Video

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk metadata **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`) sebagai dasar judul dan deskripsi;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `naskah.md` — sumber kebenaran ucapan; judul/deskripsi tidak boleh menambahkan klaim di luar naskah final;
- `kerangka.md` — struktur bagian sebagai referensi topik dan cakupan metadata;
- `riset-sumber.md` — klaim terverifikasi sebagai batas klaim yang boleh dimasukkan ke metadata.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Memastikan setiap konten memiliki file metadata khusus (misal `metadata.md`) berisi judul, deskripsi, tag, kategori, playlist, dan catatan caption yang siap dipakai untuk publikasi.

## Aturan

1. Setiap konten wajib memiliki file metadata khusus di folder kontennya.
2. Isi minimal: judul, deskripsi, tag, kategori.
3. Pilih kategori dari daftar resmi YouTube yang paling relevan: Berita & Politik, Blog & Orang, Cara & Gaya, Film & Animasi, Game, Hewan & Peliharaan, Hiburan, Komedi, Mobil & Kendaraan, Musik, Nonprofit & Aktivisme, Olahraga, Pendidikan, Perjalanan & Acara.
4. Tambahkan playlist bila konten masuk seri/topik tertentu.
5. Caption/caption: ikuti standar `arahan-video` (teks singkat dan sinkron, batas baris/kata, kata muncul bersamaan, posisi aman dari 40% bagian bawah, tanpa mengubah isi naskah).
6. Jangan menulis ulang naskah pada metadata; gunakan ringkasan dan kata kunci.
7. Judul dan thumbnail harus kohéren dengan isi: janji judul/thumbnail harus terpenuhi dalam 20 detik pertama. Jangan menjanjikan topik di judul namun baru membahas di menit kedua, karena penonton merasa tertipu dan meninggalkan video dini.
8. Tag TikTok: lowercase, tanpa spasi, kata digabung tanpa pemisah (misal #madutahanlama) agar muncul dengan benar, kecuali pengguna secara eksplisit minta pemisah lain (misal `#alat_musik_bambu`). Instruksi eksplisit pengguna prioritas lebih tinggi. Tag relevan, banyak tapi tidak berlebihan.
9. YouTube: bagian Deskripsi wajib diakhiri blok berisi 3–5 hashtag yang relevan. Pisahkan isi deskripsi dan blok hashtag dengan satu baris kosong; setiap hashtag diawali `#` dan dipisahkan spasi. Pilih hashtag berdasarkan topik, tokoh, peristiwa, dan tema utama yang benar-benar dibahas; jangan memakai hashtag generik atau populer yang tidak berkaitan. Hashtag di Deskripsi berbeda dari bagian `Tag` yang tetap wajib dibuat terpisah dengan pemisah koma dan tanpa `#`.
10. Semua metadata video panjang mengikuti standar model rujukan `pola standar/` (`brief.md`, `naskah.md`, `kerangka.md`, `riset-sumber.md`, `arahan-video.md`); judul, deskripsi, tag, dan kategori tidak boleh menambahkan klaim di luar naskah final.
11. Video panjang: platform publikasi hanya YouTube dan Facebook. Jangan membuat atau menyesuaikan metadata Shorts/TikTok untuk video panjang. Aturan tag TikTok pada nomor 8 berlaku untuk metadata video pendek/Shorts, bukan untuk video panjang.
12. Facebook: tag dimasukkan langsung ke deskripsi; jangan membuat bagian tag terpisah.
13. Deskripsi metadata tidak boleh memuat detail produksi (format, bahasa, durasi, dll.); hanya ringkasan isi dan kata kunci.
14. YouTube: bagian Tag diisi 10 tag relevan, dipisahkan koma dan tanpa tanda `#`. Jangan membatasi kolom Tag menjadi 5; ketentuan 3–5 hanya berlaku untuk hashtag di Deskripsi.
