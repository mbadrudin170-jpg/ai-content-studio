---
name: metadata-publikasi-video
description: Gunakan saat menyusun, memeriksa, atau merevisi metadata publikasi video (judul, deskripsi, tag, kategori, playlist, subtitle) agar konsisten dan siap unggah.
metadata:
  scope: khusus-repo
  category: video-production
---

# Skill Metadata Publikasi Video

## Model rujukan: video_panjang/ibnbattuta

Folder `video_panjang/ibnbattuta/` adalah model rujukan WAJIB untuk metadata **semua konten di folder `video_panjang/`** (tidak hanya video panjang, melainkan semua topik di dalamnya, termasuk `kertas`, `gajah-mada`, dan topik yang akan ditambahkan). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `video_panjang/ibnbattuta/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`) sebagai dasar judul dan deskripsi;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, subtitle);
- `naskah-voice.md` — sumber kebenaran ucapan; judul/deskripsi tidak boleh menambahkan klaim di luar naskah final;
- `kerangka.md` — struktur bagian sebagai referensi topik dan cakupan metadata;
- `riset-sumber.md` — klaim terverifikasi sebagai batas klaim yang boleh dimasukkan ke metadata.

Topik yang sudah ada (`kertas`, `gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `video_panjang/ibnbattuta/`.

## Tujuan

Memastikan setiap konten memiliki file metadata khusus (misal `metadata-publikasi.md`) berisi judul, deskripsi, tag, kategori, playlist, dan catatan subtitle yang siap dipakai untuk publikasi.

## Aturan

1. Setiap konten wajib memiliki file metadata khusus di folder kontennya.
2. Isi minimal: judul, deskripsi, tag, kategori.
3. Pilih kategori dari daftar resmi YouTube yang paling relevan: Berita & Politik, Blog & Orang, Cara & Gaya, Film & Animasi, Game, Hewan & Peliharaan, Hiburan, Komedi, Mobil & Kendaraan, Musik, Nonprofit & Aktivisme, Olahraga, Pendidikan, Perjalanan & Acara.
4. Tambahkan playlist bila konten masuk seri/topik tertentu.
5. Subtitle/caption: ikuti standar `arahan-video-konsisten` (teks singkat dan sinkron, batas baris/kata, kata muncul bersamaan, posisi aman dari 40% bagian bawah, tanpa mengubah isi naskah).
6. Jangan menulis ulang naskah pada metadata; gunakan ringkasan dan kata kunci.
7. Judul dan thumbnail harus kohéren dengan isi: janji judul/thumbnail harus terpenuhi dalam 20 detik pertama. Jangan menjanjikan topik di judul namun baru membahas di menit kedua, karena penonton merasa tertipu dan meninggalkan video dini.
8. Tag TikTok: lowercase, tanpa spasi, kata digabung tanpa pemisah (misal #madutahanlama) agar muncul dengan benar, kecuali pengguna secara eksplisit minta pemisah lain (misal `#alat_musik_bambu`). Instruksi eksplisit pengguna prioritas lebih tinggi. Tag relevan, banyak tapi tidak berlebihan.
9. YouTube: tambahkan hashtag (bukan tag), bedakan dengan `#`. Tambahkan juga bagian `Tag` terpisah dengan pemisah koma (tanpa `#`).
10. Semua metadata video panjang mengikuti standar model rujukan `video_panjang/ibnbattuta/` (brief.md, naskah-voice.md, kerangka.md, riset-sumber.md, arahan-video.md); judul, deskripsi, tag, dan kategori tidak boleh menambahkan klaim di luar naskah final.
11. Video panjang: platform publikasi hanya YouTube dan Facebook. Jangan membuat atau menyesuaikan metadata Shorts/TikTok untuk video panjang. Aturan tag TikTok pada nomor 8 berlaku untuk metadata video pendek/Shorts, bukan untuk video panjang.
12. Facebook: tag dimasukkan langsung ke deskripsi; jangan membuat bagian tag terpisah.
13. Deskripsi metadata tidak boleh memuat detail produksi (format, bahasa, durasi, dll.); hanya ringkasan isi dan kata kunci.
14. YouTube: bagian Tag (pemisah koma) diisi sebanyak mungkin namun tetap relevan dengan topik.
