---
description: Cari riset tambahan untuk semua konten video short dan video panjang
agent: code
---

# Cari Riset Tambahan

Command ini melakukan pencarian riset tambahan untuk semua topik konten video short dan video panjang yang sudah ada di repository. Command mencari sumber baru, memverifikasi klaim, dan menyimpan hasil ke file riset topik yang sesuai.

## Argumen dan klarifikasi

Command menerima argumen setelah nama slash command. Gunakan seluruh teks setelah `/cari-riset-tambahan` sebagai permintaan utama.

Pertahankan:
- Folder/topik konten yang akan ditambahi riset (misalnya `video_short/kapal-kuno-vietnam/`). Bisa dikosongkan untuk memproses semua topik.
- Topik atau klaim spesifik yang ingin diteliti tambahan.
- Batas geografis, periode waktu, atau subjek yang relevan.

Jika argumen kosong atau tidak menyebutkan folder topik spesifik, proses riset tambahan dijalankan untuk SEMUA topik konten yang ada di bawah `video_short/` dan `video_panjang/`—tidak hanya satu topik yang dipilih. Jika folder konten atau topik belum jelas, ajukan satu klarifikasi dengan tool `question`—satu pertanyaan per kali. Jangan menanyakan repository kepada pengguna.

## Prasyarat wajib

Sebelum bekerja, baca file berikut:

1. `AGENTS.md` dan `README.md` di root repository.
2. Semua file di `.agents/rules/`.
3. File `riset-sumber.md` di folder topik yang akan ditambahi riset—baca seluruhnya, catat klaim, status, dan sumber yang sudah ada.
4. File `daftar-situs-terpercaya.md` di root repository—periksa situs yang sudah diverifikasi dan yang dalam proses verifikasi.
5. Jika ada file `gudang-riset.md` di folder topik, baca seluruh isinya.
6. Jika topik berada di bawah `video_short/` atau `video_panjang/`, periksa apakah ada folder `pertanyaan/` dan `riset/` dengan pasangan `Qxx`.

Skill yang wajib dimuat sebelum menjalankan riset:
- `verifikasi-fakta-dan-sumber` untuk setiap klaim faktual (seluruh konten).
- `video-pendek-produksi` jika topik berada di bawah `video_short/`.
- `video-panjang-produksi` jika topik berada di bawah `video_panjang/`.
Muat skill yang sesuai dengan format konten topik; jika topik mencakup kedua format, muat keduanya.

## Lokasi penyimpanan hasil

Simpan hasil riset tambahan pada file yang sesuai di dalam folder topik konten:

- `riset-sumber.md` — tambahkan baris baru pada tabel "Klaim dan status bukti" untuk setiap klaim terverifikasi baru. Sertakan klaim, status, bukti, batasan, dan sumber utama.
- `gudang-riset.md` — tambahkan entri `R-XXX` baru dengan format yang sama seperti entri yang sudah ada (ID pertanyaan, jawaban ringkas, temuan dan bukti, sumber).
- Jika topik menggunakan pola `pertanyaan/Qxx.md` dan `riset/Qxx.answer.md`, buat pasangan baru dengan ID berikutnya setelah nomor terakhir.
- `daftar-situs-terpercaya.md` — tambahkan situs baru ke tabel utama atau "Situs dalam Proses Verifikasi" jika sumber baru digunakan dan belum terdaftar.

Jangan menimpa atau menghapus isi yang sudah ada. Tambahkan catatan baru di bawah entri lama.

## Alur kerja riset tambahan

1. **Tentukan topik dan folder konten.** 
   - Jika pengguna menyebutkan folder topik spesifik (misalnya `video_short/kapal-kuno-vietnam/`), validasi bahwa folder tersebut benar-benar satu folder proyek konten topik spesifik di bawah `video_short/` atau `video_panjang/`, bukan root kategori itu sendiri.
   - Jika tidak ada folder topik spesifik, daftarkan SEMUA folder topik yang ada di bawah `video_short/` dan `video_panjang/` (setiap subfolder langsung di bawah masing-masing root adalah satu topik). Proses riset akan dijalankan untuk setiap folder topik tersebut secara berurutan, tidak hanya satu yang dipilih.
2. **Baca riset yang sudah ada.** Pahami klaim yang sudah terverifikasi, sumber yang sudah dibuka, dan kekosongan bukti yang sudah dicatat untuk setiap topik.
3. **Tentukan riset apa yang diperlukan.** Identifikasi klaim yang perlu ditambahkan, klaim yang perlu diperbarui, atau topik baru yang perlu divalidasi untuk setiap topik.
4. **Lakukan pencarian web.** Gunakan `websearch` untuk menemukan sumber, lalu `webfetch` untuk membaca isi lengkap halaman sumber. Jangan mengandalkan snippet hasil pencarian.
5. **Verifikasi setiap klaim.** Sertakan tag klaim yang tepat:
   - `[FAKTA]` — bukti relevan dan memadai.
   - `[KLAIM CATATAN]` — didukung tetapi perlu batasan/periode/definisi.
   - `[BELUM TERKONFIRMASI]` — bukti belum cukup atau sumber tidak dapat diperiksa.
   - `[ILUSTRASI AI]` — visual/animasi/rekonstruksi non-dokumen asli.
6. **Silangkan sumber.** Untuk berita/peristiwa terkini, utamakan sumber primer dan setidaknya tiga laporan media independen. Jangan anggap dua artikel yang menyalin siaran pers yang sama sebagai dua konfirmasi independen.
7. **Catat temuan potensial konten.** Di bagian `## Temuan Potensial Konten` (atau setara di `gudang-riset.md`), catat fakta unik, konflik, tokoh, atau sudut cerita lain yang ditemukan saat membaca sumber, terpisah dari jawaban langsung.
8. **Sinkronkan ke file riset.** Tambahkan klaim baru ke `riset-sumber.md`, entri baru ke `gudang-riset.md`, dan situs baru ke `daftar-situs-terpercaya.md` jika perlu.
9. **Jangan mengubah `naskah.md` atau `kerangka.md`.** Klaim baru hanya usulan; pemasukan ke naskah memerlukan persetujuan pengguna.

## Batas tindakan

- Hanya membuat atau memperbarui file riset di folder topik yang sudah dipastikan.
- Jangan membuat atau mengubah naskah, subtitle, audio, storyboard, prompt video, atau file produksi lain.
- Jangan memaksakan temuan agar sesuai dengan ide atau naskah yang sudah ada.
- Jangan menghapus hasil riset lama. Tambahkan catatan bertanggal jika ada pembaruan.
- Jangan commit, push, atau memicu workflow dari command ini.
- Jangan menyimpan token, password, atau secret pada command.

## Instruksi tambahan: mencari sebanyak banyaknya untuk masing-masing konten

Selama proses riset untuk setiap topik konten yang diproses, agent wajib mencari sebanyak banyaknya di setiap langkah pencarian dan verifikasi. Tindakan mencari dilakukan sebagai bagian dari alur kerja command ini dan tidak dibatasi oleh jumlah pencarian atau jumlah sumber yang dibuka. Instruksi ini berlaku untuk masing-masing konten secara individu—jika diproses banyak topik, masing-masing topik harus mendapatkan pencauan yang mencukupi dan tidak boleh dilewati atau dicampur dengan topik lain.

## Verifikasi dan laporan

Sebelum selesai, pastikan:

- Setiap folder konten yang diproses (satu spesifik atau semua topik di bawah `video_short/` dan `video_panjang/`) sesuai konteks pengguna.
- Setiap klaim baru di setiap topik memiliki tag klaim yang tepat dan dapat ditelusuri ke sumber yang dibuka.
- Sumber yang dibuka disebut secara spesifik: judul, penerbit/penulis, tanggal, dan URL.
- Tanggal publikasi dibedakan dari tanggal kejadian.
- Sinkronisasi ke `riset-sumber.md` dan `daftar-situs-terpercaya.md` telah dilakukan jika ada sumber baru untuk setiap topik.
- Tidak ada klaim yang melampaui bukti.
- Tidak ada file produksi lain yang berubah.

Laporkan: daftar path folder konten yang diproses, file riset yang diperbarui per topik, ID entri baru yang dibuat, ringkasan klaim baru dengan status verifikasi per topik, sumber utama, dan keterbatasan riset.