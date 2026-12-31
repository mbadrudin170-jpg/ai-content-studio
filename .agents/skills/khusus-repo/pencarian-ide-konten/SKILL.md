---
name: pencarian-ide-konten
description: Gunakan saat mencari, mengembangkan, atau mengevaluasi ide konten untuk YouTube Shorts mandiri dari topik baru, termasuk berita dan peristiwa faktual. Skill ini memandu pemilihan sudut cerita yang mandiri, verifikasi awal fakta, identifikasi satu pesan utama, serta pemeriksaan kelayakan ide berdasarkan standar kategori, data YouTube Analytics, dan catatan revisi konten. Hasilnya adalah shortlist ide dengan alasannya, yang siap dipilih pengguna sebelum produksi dimulai. Tidak menggantikan riset mendalam, penulisan naskah, pembuatan kerangka, atau verifikasi faktual akhir; skill ini hanya menangani tahap awal pemilihan dan evaluasi ide konten.
metadata:
  scope: khusus-repo
  category: content-ideation
---

# Pencarian Ide Konten

## Pemicu penggunaan

- Pengguna ingin mencari ide konten YouTube Shorts dari topik baru.
- Pengguna ingin mengevaluasi apakah sebuah ide layak diproduksi sebagai Shorts mandiri.
- Pengguna ingin mengembangkan sudut cerita dari topik atau peristiwa yang sudah ada.
- Sebelum membuat folder topik baru atau menjalankan `/siapkan-task-konten`.

## Tujuan

Menghasilkan shortlist ide konten yang layak diproduksi sebagai YouTube Shorts mandiri, dengan satu pesan utama, sudut cerita yang jelas, dan dasar fakta yang cukup, sebelum memasuki tahap riset dan penulisan naskah.

## Langkah

1. **Periksa daftar kategori dan standar.** Baca `daftar-playlist.md` dan `standar-konten-per-kategori.md` di root repository. Tentukan kategori utama yang paling relevan untuk ide yang dicari.
2. **Periksa catatan revisi.** Baca `catatan-revisi.md` dan `.agents/knowledge/revisi/indeks.md` bila tersedia. Terapkan pelajaran yang tervalidasi dari konten sebelumnya; hindari mengulang sudut yang sama tanpa temuan baru.
3. **Kumpulkan kandidat ide.** Dari kategori yang dipilih, identifikasi topik yang memiliki fakta kuat, konflik, pertanyaan spesifik, perubahan, keunikan, atau konsekuensi yang jelas. Hindari topik yang hanya mengandalkan satu artikel atau sumber tunggal.
4. **Tentukan satu pesan utama per ide.** Setiap ide harus dapat diringkas menjadi satu pesan utama yang spesifik. Jangan menggabungkan banyak topik dalam satu ide.
5. **Verifikasi awal fakta.** Untuk setiap ide, pastikan ada setidaknya satu sumber yang dapat diperiksa untuk klaim inti. Pisahkan fakta terverifikasi dari dugaan. Jika bukti tidak cukup, tandai ide sebagai belum layak atau butuh riset tambahan.
6. **Periksa duplikasi dengan konten existing.** Bandingkan ide dengan daftar playlist dan konten yang sudah ada di `video_short/` dan `konten-sudah-produksi/`. Jangan usulkan ide yang hampir sama dengan sudut cerita identik kecuali ada temuan atau sudut baru.
7. **Susun shortlist ide.** Untuk setiap ide yang lolos, catat: topik, kategori, satu pesan utama, sudut cerita, alasan layak ditonton, sumber awal, dan estimasi duasi. Sajikan 3–5 opsi terbaik kepada pengguna dengan alasan masing-masing.
8. **Tunggu pilihan pengguna.** Jangan memulai produksi atau membuat folder topik sebelum pengguna memilih salah satu ide dari shortlist.

## Yang tidak dilakukan

- Jangan memulai riset mendalam, penulisan naskah, atau pembuatan kerangka sebelum ide dipilih pengguna.
- Jangan membuat folder topik baru atau menjalankan `/siapkan-task-konten` sebelum ide dipilih.
- Jangan menjanjikan fakta, kejutan, atau jawaban yang tidak didukung oleh bukti awal.
- Jangan mengulang sudut cerita yang sama dengan konten yang sudah ada tanpa temuan baru.
- Jangan menjadikan satu artikel sebagai satu-satunya dasar pemilihan ide.
- Jangan mengganti skill `verifikasi-fakta-dan-sumber`, `riset`, atau `naskah`; skill ini hanya untuk tahap awal pemilihan ide.

## Aturan wajib

- Setiap ide harus memiliki satu pesan utama yang spesifik dan satu sudut cerita yang mandiri.
- Setiap klaim inti dalam ide harus didukung oleh setidaknya satu sumber yang dapat diperiksa.
- Ide tidak boleh duplikasi sudut cerita dengan konten yang sudah ada kecuali ada temuan baru.
- Hasil akhir adalah shortlist ide yang menunggu pilihan pengguna, bukan keputusan final.
- Setelah ide dipilih, lanjutkan dengan `/siapkan-task-konten` sebelum produksi dimulai.
- Semua tugas terkait konten wajib menyinkronkan `task.md` sebelum pekerjaan diakhiri.