# Perintah: Produksi Video Panjang

## Tujuan

Mengarahkan Kilo Code menyusun materi produksi video panjang secara bertahap dan konsisten dengan aturan repository.

## Prosedur

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, serta skill dan command yang relevan.
2. Tentukan topik, tujuan, audiens, cakupan, dan format. Jangan menetapkan batas satu menit sebagai default.
3. Gunakan skill `verifikasi-fakta-dan-sumber` untuk riset seluruh klaim faktual.
4. Susun kerangka pembahasan sebelum menulis naskah. Pastikan urutannya logis, tidak berulang, dan cukup konteks.
5. Tulis naskah voice panjang dengan skill `video-panjang-naskah` dan `peracikan-ucapan-natural`.
6. Periksa kelengkapan, akurasi, alur, transisi, pengulangan, dan kenyamanan saat didengar.
7. Simpan hanya teks ucapan final ke `naskah-voice.md`.
8. Buat arahan visual menggunakan `video-panjang-arahan-video`, dengan kutipan yang sama persis dengan naskah voice.
9. Simpan sumber di `riset-sumber.md` dan kerangka di `kerangka.md` bila diperlukan.
10. Periksa ulang sinkronisasi seluruh kutipan dan cakupan visual.
11. Jangan membuat atau menyimpan media hasil generate ke repository. Semua audio, gambar, animasi, dan video render disimpan lokal di luar repository.
12. Setelah video panjang master selesai, Shorts dapat dibuat melalui clipping lokal. Jangan membuat ulang seluruh voice atau animasi hanya untuk membuat Shorts.

## Aturan

- Jangan membuat file atau folder Shorts di repository.
- Jangan commit tanpa instruksi eksplisit.
- Jangan mengubah workflow, konfigurasi, atau file di luar cakupan.
- Jika ada fakta yang belum terverifikasi, jangan masukkan sebagai fakta dalam naskah final.
- Jika pengguna hanya meminta satu tahap, kerjakan tahap itu saja tanpa membuat seluruh paket produksi.
