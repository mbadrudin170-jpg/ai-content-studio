---
name: metadata-publikasi-video
description: >-
  Gunakan saat membuat, memeriksa, atau merevisi metadata publikasi YouTube Shorts, terutama judul, deskripsi, hashtag, tag, kategori, playlist, dan caption. Skill ini mengarahkan AI menemukan alasan penonton perlu menonton, memilih sudut emosi yang benar-benar didukung isi, membuat beberapa alternatif judul dan deskripsi, lalu membandingkan daya tarik, kejelasan, relevansi, dan kejujurannya. Skill ini memastikan metadata menarik tanpa clickbait dan tidak menambah klaim di luar naskah serta riset yang telah diverifikasi. Platform lain hanya disiapkan bila diminta secara eksplisit.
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

Sebelum membuat metadata dari template, muat skill pemeliharaan-template dan pastikan template aktif telah diselaraskan. Jika sumber standar atau preferensi pengguna berubah, periksa template metadata pada pekerjaan yang sama.

1. Setiap konten wajib memiliki file metadata khusus di folder kontennya.
2. Isi minimal: judul, deskripsi, tag, kategori.
3. Sebelum memilih kategori, periksa `daftar-playlist.md` di root repository terlebih dahulu. Pilih salah satu kategori yang tersedia bila relevan; jika tidak ada yang relevan, buat kategori baru dan tambahkan ke `daftar-playlist.md`. Kategori yang dipilih juga harus relevan dengan daftar resmi YouTube: Berita & Politik, Blog & Orang, Cara & Gaya, Film & Animasi, Game, Hewan & Peliharaan, Hiburan, Komedi, Mobil & Kendaraan, Musik, Nonprofit & Aktivisme, Olahraga, Pendidikan, Perjalanan & Acara.
4. Tambahkan playlist bila konten masuk seri/topik tertentu.
5. Caption: opsional. Jika tidak diperlukan, baris Caption dapat dihilangkan dari file metadata publikasi tanpa mengubah isi minimal (judul, deskripsi, tag, kategori). Jika disertakan, caption harus mengikuti standar `video-pendek-produksi` untuk YouTube Shorts: teks singkat dan sinkron, batas baris/kata, kata dalam satu unit muncul bersamaan, serta posisi pada zona 30–40% bagian terbawah frame. Jangan menerapkan standar posisi video panjang (10–20%) pada Shorts atau menganggap perbedaan kedua format sebagai konflik.
6. Jangan menulis ulang naskah pada metadata; gunakan ringkasan dan kata kunci.
7. Judul dan visual sampul harus koheren dengan isi. Untuk YouTube Shorts, janji utama judul harus mulai dibayar oleh hook pada 0–3 detik pertama bila konteks memungkinkan; jangan membuat penonton menunggu lama untuk informasi yang dijanjikan atau memelintir konteks demi klik.
8. Hanya jika pengguna secara eksplisit meminta metadata TikTok, ikuti format hashtag/tag TikTok yang berlaku pada saat publikasi. Jangan menyiapkan metadata TikTok atau Reels secara default.
9. YouTube: bagian Deskripsi wajib diakhiri blok berisi 3–5 hashtag yang relevan. Pisahkan isi deskripsi dan blok hashtag dengan satu baris kosong; setiap hashtag diawali `#` dan dipisahkan spasi. Pilih hashtag berdasarkan topik, tokoh, peristiwa, dan tema utama yang benar-benar dibahas; jangan memakai hashtag generik atau populer yang tidak berkaitan. Hashtag di Deskripsi berbeda dari bagian `Tag` yang tetap wajib dibuat terpisah dengan pemisah koma dan tanpa `#`.
10. Semua metadata video panjang mengikuti standar model rujukan `pola standar/` (`brief.md`, `naskah.md`, `kerangka.md`, `riset-sumber.md`, `arahan-video.md`); judul, deskripsi, tag, dan kategori tidak boleh menambahkan klaim di luar naskah final.
11. Video panjang legacy: platform publikasi hanya YouTube dan Facebook. Jangan membuat metadata Shorts/TikTok untuk video panjang. Aturan platform lain hanya diterapkan bila pengguna secara eksplisit memintanya.
12. Facebook: tag dimasukkan langsung ke deskripsi; jangan membuat bagian tag terpisah.
13. Deskripsi metadata tidak boleh memuat detail produksi (format, bahasa, durasi, dll.); hanya ringkasan isi dan kata kunci.
14. YouTube: kolom Tag wajib diisi dengan minimal 10 kata kunci dan istilah topik yang relevan, dalam format pemisah koma tanpa `#` (contoh: `kata kunci 1, kata kunci 2, variasi ejaan 3, istilah topik 4, ...`). Format ini wajib diikuti ketat. Tag berperan minimal dalam penemuan konten menurut YouTube, tetapi tetap diisi untuk membantu variasi ejaan dan pemetaan topik. Jangan biarkan kolom Tag kosong hanya karena tidak ada variasi ejaan umum, dan jangan menuliskan alasan panjang tentang keterlupakan pengisian. Jika tidak ada variasi ejaan atau istilah yang relevan, tanya pengguna sebelum melanjutkan; jangan biarkan kosong atau mengisi kata kunci generik. Isi hanya variasi ejaan/nama/istilah yang memang relevan dengan topik video. Tag wajib mencapai minimal 10 entri; jangan menganggap tag sebagai strategi utama SEO, tetapi tetap wajib diisi hingga terpenuhi. Sebelum audit T16/T09 dinyatakan lulus, verifikasi Tag: minimal 10 entri, pemisah koma, tanpa `#`, dan semua kata relevan topik video. Jika tidak terpenuhi, audit gagal dan harus diperbaiki terlebih dahulu.
15. Komentar tersemat: bila komentar tersemat dipasang, teks komentar lengkap wajib disimpan di file metadata publikasi topik (misal `metadata-publikasi.md`) sebagai bagian dari metadata T16, sebelum T09. Isi komentar tersemat harus mematuhi seluruh aturan di `komentar-tersemat.md`: menyapa semua penonton secara inklusif, relevan langsung dengan isi video dan playlist, partisipasi opsional tanpa paksaan ("silakan"/"kalau kalian mau", bukan "wajib"/"harus"), tidak memaksa jawaban satu kata, tidak mengandung engagement bait, kontroversi palsu, iming-iming hadiah, atau CTA generik. Komentar tersemat digunakan sebagai alternatif bila pertanyaan akan mengganggu alur narasi video; tidak boleh ada CTA lisan dalam naskah. Saat audit metadata (T16 dan T09), komentar tersemat harus diperiksa terhadap aturan `komentar-tersemat.md` dan hasil pemeriksaan dicatat.

## Contoh Format File Metadata

Berikut contoh struktur lengkap file metadata publikasi untuk konten YouTube Shorts:

```markdown
# Metadata Publikasi — [Nama Topik]

## Alasan penonton perlu menonton

[Satu kalimat yang menjelaskan nilai cerita yang akan dipahami penonton setelah menonton.]

## Judul YouTube Shorts

**Pilihan utama — gunakan sebagai judul publikasi:**

[Judul utama]

**Alternatif:**

1. [Judul alternatif 1]
2. [Judul alternatif 2]

## Deskripsi YouTube Shorts

**Pilihan utama — gunakan sebagai deskripsi publikasi:**

[Deskripsi singkat yang menjelaskan mengapa cerita layak diketahui, tanpa menyalin naskah.]

#Hashtag1 #Hashtag2 #Hashtag3 #Hashtag4 #Hashtag5

**Alternatif:**

[Deskripsi alternatif dengan sudut berbeda.]

## Tag YouTube (wajib 10 tag, format: kata kunci/istilah dipisah koma, tanpa #)

kata kunci 1, kata kunci 2, variasi ejaan 3, istilah topik 4, istilah topik 5, kata kunci 6, kata kunci 7, variasi ejaan 8, istilah topik 9, istilah topik 10

## Kategori

Pendidikan

## Playlist

[Nama playlist]

Playlist ini sudah tersedia pada `daftar-playlist.md`; tidak perlu membuat playlist baru.

## Platform target

YouTube Shorts.

## Caption

[Opsional] Teks caption pra-produksi tersedia di `subtitle-caption.md`: [jumlah kata] kata, [jumlah unit] unit, maksimal empat kata per baris. Posisi caption untuk Shorts: zona 30–40% bagian terbawah frame.

## Bahasa

Bahasa Indonesia.

## Komentar Tersemat (jika dipasang)

**Komentar tersemat:**

[Teks komentar sesuai aturan `komentar-tersemat.md`: menyapa semua penonton, relevan topik, partisipasi opsional, tidak ada CTA generik.]

**Mengapa relevan:**

[Alasan komentar relevan dengan topik dan playlist.]

## Status

**T16 SELESAI untuk metadata draft.** Judul, deskripsi, hashtag, tag, kategori, playlist, serta komentar tersemat (jika ada) telah ditetapkan. Dokumen ini tidak berarti video siap dipublikasikan: timestamp/sinkronisasi caption masih menunggu audio final dan T09 audit pra-generate belum dijalankan.
```

Catatan: bagian `Playlist`, `Durasi perkiraan`, `Caption`, `Bahasa`, `Sumber naskah`, dan `Komentar Tersemat` diisi bila relevan. `Tag` wajib selalu diisi sesuai aturan 14 dan tidak boleh dikosongkan. Jika tidak ada variasi ejaan atau istilah yang relevan, tanya pengguna sebelum melanjutkan; jangan biarkan kosong atau mengisi kata kunci generik.

## Standar Daya Tarik Judul dan Deskripsi

Tujuan judul dan deskripsi adalah menjawab alasan nyata calon penonton untuk berhenti menggulir dan menonton, bukan sekadar menyebutkan topik. Daya tarik harus berasal dari nilai cerita yang benar-benar ada di dalam video.

### 1. Temukan alasan penonton perlu menonton

Sebelum menulis, baca naskah final dan riset. Rumuskan satu kalimat internal yang menjawab: **Apa yang akan dipahami, diketahui, atau dirasakan penonton setelah menonton Shorts ini yang membuat waktunya layak diberikan?**

Cari alasan yang memang didukung materi: fakta mengejutkan atau jarang diketahui, pertanyaan spesifik yang dijawab video, konflik/perubahan/konsekuensi, perbedaan anggapan umum dan fakta tercatat, dampak nyata, sisi manusiawi, keunikan budaya, atau keajaiban alam. Jangan menciptakan konflik, bahaya, urgensi, atau manfaat yang tidak ada di dalam materi.

### 2. Pilih sudut emosi yang sesuai

Pilih emosi berdasarkan isi, bukan memaksakan formula. Sudut yang dapat digunakan antara lain rasa penasaran, keterkejutan, empati, kekaguman, kekhawatiran yang beralasan, atau rasa ingin memahami. Untuk berita, jangan mengeksploitasi ketakutan, kemarahan, tragedi, korban, atau penderitaan demi klik. Jangan membuat dugaan terdengar sebagai fakta.

### 3. Buat alternatif judul

Buat minimal tiga kandidat judul dengan sudut yang sungguh berbeda, misalnya pertanyaan spesifik, fakta/kontras mengejutkan, atau dampak penting. Jangan hanya mengganti satu atau dua kata pada judul yang sama. Periksa apakah topik jelas, rasa penasaran spesifik, alasan menonton nyata, klaim didukung sumber, janji dibayar oleh hook, dan teks terbaca di layar ponsel. Pilih satu judul utama dan pertahankan alternatif terbaik. Jangan menggunakan skor numerik buatan atau menjanjikan viral.

### 4. Tulis deskripsi yang memberi alasan untuk menonton

Buat minimal dua alternatif deskripsi. Deskripsi utama dibuka dengan kalimat yang menarik dan relevan, menjelaskan mengapa cerita layak diketahui, memberi gambaran tentang apa yang akan dipahami tanpa menyalin naskah atau membocorkan seluruh payoff, memakai kata kunci secara alami, serta menjaga konteks dan batas klaim. Hindari pembuka generik seperti "Video ini membahas", pengulangan judul, klaim tambahan, CTA generik, dan kalimat pengisi.

### 5. Uji judul dan deskripsi sebelum final

Periksa alasan menonton, daya tarik, kejelasan untuk orang awam, kesesuaian dengan isi Shorts, pembayaran janji oleh hook, dan kejujuran tanpa hiperbola/clickbait. Judul harus koheren dengan hook 0–3 detik pertama dan payoff di akhir; jangan menjanjikan di judul sesuatu yang tidak ada di isi. Satu angka konkret diperbolehkan di judul bila didukung riset dan divalidasi via `verifikasi-fakta-dan-sumber`. Simpan satu judul dan deskripsi terpilih sebagai metadata utama serta alternatifnya sebagai bahan pemilihan.
