# Memori Proyek video_short

> Diperbarui: 2026-12-23 02:40:14 WIB (Asia/Jakarta)

### Pembagian Dokumen Produksi

Untuk setiap topik, `arahan-video.md` menjadi sumber utama isi dan urutan adegan, storyboard, komposisi, kamera, transisi, serta prompt visual. Dokumen arahan animasi bersifat pelengkap: cukup menjelaskan prinsip dan perilaku gerak objek, tanpa menyalin storyboard, prompt, atau detail visual yang sudah tersedia. Jika terjadi perbedaan, ikuti arahan video. Pola ini diterapkan pada materi Angklung di `video_short/angklung/arahan-video.md` dan `video_short/angklung/arahan-animasi.md`.

### Contoh Kode Animasi

Potongan kode matematis dalam dokumen arahan hanya contoh konsep sampai diuji dan disesuaikan dengan renderer yang benar-benar digunakan. Sebelum integrasi, periksa helper gambar, sistem koordinat, titik pivot, dan kontrak waktu renderer. Contoh fungsi goyangan serta getaran tabung pada arahan animasi Angklung belum merupakan skrip renderer lengkap dan belum diuji; jangan menganggap helper tersebut sudah tersedia di proyek.

### Gerbang Sebelum Generate

Keberadaan naskah dan arahan visual/animasi belum berarti aset visual sudah dibuat atau siap digenerate. Audit keselarasan tahap 3 tetap wajib dilakukan secara terpisah sebelum generate, termasuk kecocokan kutipan voice, cakupan narasi, makna dan urutan adegan, timing, fakta, serta kontinuitas. Status audit Angklung pada dokumen arahan terakhir masih belum dilakukan; jangan menandainya lulus atau memulai generate sebelum audit menghasilkan status LULUS.
