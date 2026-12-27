---
name: riset
description: Wajib digunakan saat menyusun, memeriksa, atau merevisi berkas jawaban riset di folder `riset/` untuk topik video panjang/pendek, termasuk format jawaban, tag klaim, sumber yang dibuka, kesimpulan, dan sinkronisasi ke riset-sumber.md.
metadata:
  scope: khusus-repo
  category: research
---

# Skill Riset

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `naskah.md` — sumber kebenaran narasi dengan `Peta Struktur Cerita` untuk penanda non-ucapan dan `Naskah TTS` untuk teks ucapan murni; bagian `Naskah TTS` tidak berisi heading/metadata/timestamp/label pembicara/arahan/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan);
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL` (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan).

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Mengatur pembuatan, pemeriksaan, dan pemeliharaan berkas jawaban riset di folder `riset/` sebagai pasangan dari berkas pertanyaan di `pertanyaan/`. Setiap jawaban riset harus berisi hasil verifikasi yang dapat ditelusuri ke sumber, ditandai dengan tag klaim yang tepat, dan sinkron dengan `riset-sumber.md` serta `naskah.md`.

## Kapan wajib digunakan

- Menyusun berkas jawaban riset baru (`riset/Qxx-<slug>.answer.md`).
- Merevisi atau memeriksa jawaban riset yang sudah ada.
- Memeriksa kecocokan antara jawaban riset, pertanyaan riset, dan `riset-sumber.md`.
- Menambahkan sumber baru atau klaim baru ke jawaban riset.
- Memperbarui status klaim (terverifikasi, belum terverifikasi, bertentangan).
- Memeriksa kelengkapan sinkronisasi ke `riset-sumber.md`.

## Sumber dan prioritas

1. `brief.md` dan `kerangka.md` — konteks topik dan struktur bagian.
2. `pertanyaan/Qxx-<slug>.md` — pertanyaan riset yang menjadi acuan jawaban.
3. `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber.
4. `naskah.md` — sumber kebenaran ucapan; jawaban harus mendukung narasi final.
5. `daftar-situs-terpercaya.md` — daftar situs yang sudah diverifikasi.
6. `sortir-kata/` — kumpulan kata/istilah yang perlu diverifikasi.
7. Sumber eksternal (situs terpercaya, dokumen resmi, jurnal, arsip) — bukti untuk jawaban.

## Struktur folder

- `riset/` — berisi berkas `Q01–Q15.answer.md` (jawaban riset).
- `pertanyaan/` — berisi berkas `Q01–Q15.md` (pertanyaan riset), pasangan dari `riset/`.
- Setiap `Qxx` di `riset/` harus memiliki pasangan `Qxx` di `pertanyaan/` dengan nama slug yang sama.
- Penomoran Q01–Q15 mengikuti urutan riset; boleh lebih dari 15 jika topik memerlukan.

## Prinsip membaca sumber dan menemukan materi tambahan

Pertanyaan riset adalah titik masuk pencarian, bukan batas informasi yang boleh ditemukan. Saat membuka artikel, buku, jurnal, arsip, atau sumber lain untuk menjawab pertanyaan, baca dan pahami keseluruhan sumber yang relevan. Jangan hanya mengambil paragraf yang langsung menjawab pertanyaan.

Selama membaca, secara aktif identifikasi informasi lain yang berpotensi menjadi materi konten, misalnya peristiwa tidak biasa, konflik, bahaya, tokoh terkait, kebiasaan masyarakat, kondisi kehidupan, fakta unik, perubahan tak terduga, atau konteks yang membuat cerita lebih mudah dipahami dan menarik bagi audiens.

Simpan temuan tersebut di **file jawaban riset yang sama** dengan pertanyaan yang sedang dikerjakan, bukan di file atau folder terpisah. Letakkan pada bagian tersendiri bernama `## Temuan Potensial Konten`, terpisah dari jawaban langsung. Satu file riset dengan demikian memuat jawaban pertanyaan dan temuan tambahan dari sumber yang dibaca.

Untuk setiap temuan, catat:

- Judul atau inti temuan.
- Ringkasan informasi sesuai isi sumber, tanpa menambahkan detail yang tidak disebutkan.
- Alasan temuan berpotensi menarik atau berguna bagi cerita.
- Sumber spesifik yang memuat temuan (judul, penerbit/penulis, tanggal bila tersedia, URL, dan bagian/halaman bila tersedia).
- Status pemeriksaan: terverifikasi, perlu verifikasi silang, belum terkonfirmasi, atau bertentangan.

Temuan potensial bukan otomatis fakta terverifikasi dan bukan otomatis materi video. Verifikasi setiap klaim sebelum menyajikannya sebagai fakta. Jika bukti belum cukup, tandai `[BELUM TERKONFIRMASI]`; jika sumber hanya mendukung dengan batasan, gunakan `[KLAIM CATATAN]`. Jangan memasukkan temuan yang belum diperiksa ke daftar klaim terverifikasi dalam `riset-sumber.md`. Setelah diverifikasi, sinkronkan klaim yang layak ke `riset-sumber.md` sesuai aturan sinkronisasi.

Jangan memaksakan semua temuan ke `kerangka.md` atau `naskah.md`. Temuan hanya menjadi calon materi. Evaluasi relevansi, kekuatan bukti, nilai cerita, dan kesesuaiannya dengan tujuan video sebelum mengusulkan pemakaian. Perubahan pada `naskah.md` tetap memerlukan persetujuan pengguna.

## Format berkas jawaban (`riset/Qxx-<slug>.answer.md`)

1. `# Jawaban Riset — Qxx <Judul>` — judul utama.
2. Metadata: tanggal pemeriksaan (WIB), pertanyaan, sumber yang dibuka.
3. `## Hasil Verifikasi` — sub-bagian per topik verifikasi, masing-masing dengan tag klaim yang tepat.
4. `## Kesimpulan` — ringkasan temuan utama dan batas kepastian.
5. `## Sinkronisasi ke riset-sumber.md` — daftar klaim yang diperbarui, klaim yang tidak ditambahkan, dan perubahan pada `daftar-situs-terpercaya.md` jika ada.

## Tag klaim

Setiap klaim dalam jawaban harus ditandai dengan salah satu tag berikut:

- `[FAKTA]` — bukti yang relevan dan memadai mendukung klaim dalam batas konteksnya.
- `[KLAIM CATATAN]` — inti informasi didukung, tetapi perlu batasan, periode, definisi, atau penjelasan agar tidak menyesatkan.
- `[BELUM TERKONFIRMASI]` — bukti belum cukup, sumber tidak dapat diperiksa, atau konfirmasi penting belum ditemukan.
- `[ILUSTRASI AI]` — visual/animasi/rekonstruksi yang bukan rekaman dokumenter asli.

## Aturan inti

1. Setiap jawaban harus memiliki pasangan pertanyaan; jangan buat jawaban tanpa pertanyaan.
2. Setiap klaim harus ditandai dengan tag yang tepat dan dapat ditelusuri ke sumber yang dibuka.
3. Sumber yang dibuka harus disebut secara spesifik: judul, penerbit/penulis, tanggal, dan URL.
4. Jawaban harus menyebut batas kepastian dan konteks yang diperlukan (periode, cakupan, definisi).
5. Sinkronisasi ke `riset-sumber.md` wajib dilakukan setelah jawaban selesai; jangan biarkan jawaban tanpa sinkronisasi.
6. Jangan mengarang detail yang tidak didukung sumber; nyatakan ketidakpastian secara eksplisit.
7. Jangan menambahkan sumber yang tidak dibuka secara langsung ke daftar sumber.
8. Jangan mengubah `naskah.md` berdasarkan jawaban tanpa persetujuan pengguna.
9. Jika sumber saling bertentangan, jelaskan konflik dan tahan klaim jika belum terselesaikan.
10. Jangan anggap banyak artikel yang menyalin satu sumber sebagai bukti independen.

## Alur kerja

1. Baca pertanyaan riset (`pertanyaan/Qxx-<slug>.md`) yang menjadi acuan.
2. Baca `brief.md`, `daftar-situs-terpercaya.md`, dan `sortir-kata/` sebelum menulis jawaban.
3. Buka sumber primer dan sekunder; verifikasi setiap klaim satu per satu.
4. Cocokkan setiap klaim dengan bukti, konteks, waktu, cakupan, dan batasan sumber.
5. Verifikasi silang klaim penting; selesaikan perbedaan data jika memungkinkan.
6. Beri status pada setiap klaim dan tulis jawaban dengan tag klaim yang tepat.
7. Tulis `## Kesimpulan` dengan ringkasan temuan dan batas kepastian.
8. Sinkronkan ke `riset-sumber.md`: tambahkan/ubah klaim, sumber, dan batasan.
9. Jika ada klaim baru yang perlu masuk naskah, usulkan penambahan ke `naskah.md` setelah `kerangka.md` siap dan dengan persetujuan pengguna.
10. Perbarui status frontmatter pertanyaan (`verified`, `pending`, `rejected`).
11. Jika pertanyaan baru ditemukan saat riset, buat berkas pertanyaan baru dan ulangi dari langkah 1.

## Pemeriksaan mutu

- Setiap `riset/Qxx-<slug>.answer.md` memiliki pasangan `pertanyaan/Qxx-<slug>.md`.
- Tanggal pemeriksaan (WIB) dicantumkan.
- Sumber yang dibuka disebut secara spesifik (judul, penerbit, tanggal, URL).
- Setiap klaim ditandai dengan tag yang tepat.
- Batas kepastian dan konteks dicantumkan.
- Sinkronisasi ke `riset-sumber.md` dilakukan.
- Tidak ada klaim yang melampaui bukti.
- Visual/animasi ditandai sebagai `[ILUSTRASI AI]`.
- Konflik sumber dijelaskan jika ada.
- Tidak ada sumber yang tidak dibuka secara langsung.

## Batas repository

- Berkas jawaban riset adalah teks produksi; simpan di folder topik sesuai struktur repository.
- Jangan menaruh media biner di repository.
- Jangan membuat folder `shorts/`.
- Jangan mengubah `naskah.md` tanpa persetujuan pengguna.

## Gotchas

- Membuat jawaban tanpa pasangan pertanyaan.
- Tidak menyebut sumber yang dibuka secara spesifik.
- Mengarang detail yang tidak didukung sumber.
- Tidak menandai klaim dengan tag yang tepat.
- Lupa sinkronisasi ke `riset-sumber.md` setelah jawaban selesai.
- Menganggap banyak artikel yang menyalin satu sumber sebagai bukti independen.
- Tidak menyebut batas kepastian dan konteks.
- Mengubah `naskah.md` tanpa persetujuan pengguna.
- Tidak memperbarui status frontmatter pertanyaan setelah jawaban selesai.
- Mencampur pertanyaan dan jawaban dalam satu berkas.
- Tidak menandai visual/animasi sebagai `[ILUSTRASI AI]`.
- Tidak membaca `brief.md`, `daftar-situs-terpercaya.md`, dan `sortir-kata/` sebelum menulis jawaban.
- Menganggap klaim terverifikasi hanya karena terdengar masuk akal.\n- Hanya membaca cuplikan yang menjawab pertanyaan dan melewatkan informasi penting lain dalam sumber.\n- Tidak mencatat temuan potensial konten di file riset yang sedang dikerjakan.\n- Mencampur temuan potensial dengan jawaban langsung sehingga asal dan fungsinya tidak jelas.\n- Memperlakukan semua temuan potensial sebagai fakta terverifikasi atau otomatis memasukkannya ke naskah.
- Tidak menjelaskan konflik sumber jika ada.
