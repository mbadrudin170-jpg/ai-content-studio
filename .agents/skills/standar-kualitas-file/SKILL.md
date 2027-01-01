---
name: standar-kualitas-file
description: Skill ini dipakai saat menulis, memperbarui, memeriksa, atau merawat file teks di repository agar mudah dibaca, mudah ditemukan bagiannya, dan mudah dirawat. Menjaga struktur judul dan satu gagasan per bagian, konsistensi nama file, path, dan istilah, satu sumber kanonik per topik, serta pembaruan referensi dan indeks saat ada perubahan. Menerapkan standar penuh pada dokumentasi, konfigurasi, command, dan skill, sedangkan file kode hanya mematuhi konsistensi, komentar, dan standar bahasa atau framework yang berlaku. Mencakup pengecualian untuk file biner, media, hasil-generate, lockfile, dan referensi eksternal, serta aksi bila topik beririsan dengan skill lain.
metadata:
  scope: global
  category: documentation
---

# Standar Kualitas File

## Pemicu penggunaan

- Pengguna meminta menulis, memperbarui, memeriksa, atau merawat file teks di repository.
- Perubahan menyangkut struktur, nama file, path, metadata, atau rujukan antarfile.
- Perlu menilai apakah bagian file mudah ditemukan dan mudah dipelihara.
- Terdapat kecurigaan duplikasi topik atau ketidakkonsistenan dengan skill, command, atau dokumentasi lain.

Skill ini bukan untuk menulis substansi baru tanpa dasar, mengganti skill spesifik, atau mengubah keputusan yang sudah disepakati.

## Tujuan

Menjamin setiap file teks yang dikelola repository mudah dibaca, mudah ditemukan bagiannya, dan mudah dirawat. Perubahan yang diarahkan harus bersifat lokal, dapat dilacak, dan tidak merusak referensi lain tanpa penyesuaian yang tersurat.

## Langkah

L1. Tentukan jenis file dan tingkat standar yang berlaku: dokumen, konfigurasi, command, skill, atau kode.
L2. Baca file yang berubah serta rujukan terkait; identifikasi topik, sumber kanonik, dan entri indeks bila ada.
L3. Periksa struktur, judul, paragraf, butir, konsistensi istilah, dan kemudahan pencarian bagian.
L4. Periksa duplikasi dan rujukan; pastikan satu topik tidak punya sumber yang bertabrakan.
L5. Perbarui indeks atau rujukan hanya bila nama, path, metadata, atau struktur berubah.
L6. Lakukan uji singkat: pembaca dapat memahami isi dari judul dan daftar aturan; pencarian kata kunci menemukan bagian yang tepat; perubahan satu bagian tidak memicu perubahan tak terkait.
L7. Laporkan bagian yang diubah, pengecualian yang diterapkan, dan verifikasi yang sudah dilakukan.

## Batasan dan varian

### File teks berstruktur

Untuk dokumentasi, konfigurasi, command, dan skill, terapkan standar penuh. Gunakan judul deskriptif dan hierarki heading konsisten, satu gagasan per paragraf atau butir, dan format sesuai isi: tabel untuk perbandingan, daftar untuk langkah atau aturan, blok kode untuk konfigurasi atau kode.

Beri label stabil pada aturan wajib dan langkah kunci bila label itu akan dipakai untuk rujukan atau laporan, misalnya `R1`, `R2` untuk aturan dan `L1`, `L2` untuk langkah. Label tidak wajib untuk setiap butir. Jangan mengubah label bila teks bergeser; ubah hanya bila aturan atau langkah dihapus atau diganti, dan cantumkan penggantinya.

Letakkan hal yang sering dicari di awal: pemicu, tujuan, batasan, dan aturan wajib. Definisikan istilah khusus di tempat pertama dan gunakan istilah yang sama setelahnya.

### File kode

File kode tidak wajib memakai heading Markdown, daftar butir dokumen, atau label `R`/`L` sebagai struktur. Terapkan konsistensi nama file, fungsi, variabel, dan modul; pisahkan tanggung jawab bila wajar; gunakan komentar hanya untuk alasan, batasan, atau informasi yang tidak terlihat dari kode. Dokumentasi publik disesuaikan dengan kebutuhan API atau komponen. Format, lint, type check, dan analyzer tetap mengikuti standar bahasa atau framework yang berlaku. Jangan menambahkan komentar yang sekadar mengulang isi kode.

### Pengecualian

File biner dan media tidak wajib memenuhi standar penulisan teks. File hasil-generate, lockfile, dan materi vendored/referensi eksternal tidak dipaksa diubah manual hanya untuk kepatuhan format. Jika sebuah file termasuk dua kategori, terapkan standar teks bila isinya bersifat teks yang dikelola dan tetap menghormati batasan pembuat file tersebut.

## Prinsip kesetiaan informasi

Saat menata, merapikan, atau memadatkan file, jangan menghilangkan fakta, keputusan, syarat, batasan, larangan, pengecualian, urutan kritis, contoh, path, perintah, nama API, atau kriteria verifikasi yang memengaruhi hasil. Hapus hanya pengulangan, pembukaan nonfungsional, kata pengisi, dan penjelasan yang sudah jelas disampaikan di tempat lain. Jika informasi penting tidak dapat dipindahkan dengan aman, jangan dipadatkan; cantumkan bahwa bagian itu tidak boleh dihapus. Periksa hasil terhadap sumber sebelum selesai dan jangan menambahkan keputusan, kewajiban, atau asumsi baru.

## Yang tidak dilakukan

- Jangan mengubah substansi, keputusan, fakta, atau batasan hanya agar teks lebih ringkas atau rapi.
- Jangan menghilangkan poin penting hanya untuk memenuhi standar kerapian; pertahankan informasi yang memengaruhi keputusan dan pelaksanaan.
- Jangan memaksakan struktur dokumen ke kode atau file yang dirancang untuk format lain.
- Jangan membuat salinan topik yang berpotensi menjadi sumber berbeda; pertahankan satu sumber kanonik dan arahkan salinan ke sumber itu.
- Jangan menghapus rujukan, indeks, atau aturan tanpa menggantinya atau menjelaskan alasannya.
- Jangan mengubah konfigurasi linter, analyzer, atau aturan tetap tanpa dasar dan persetujuan yang sesuai.
- Jangan menebak jenis file atau pengecualian bila ketidakjelasan itu dapat mengubah hasil.

## Aturan wajib

R1. Setiap file teks yang dikelola repository wajib memenuhi standar ini, kecuali pengecualian yang jelas dan diberi catatan.
R2. Gunakan nama file, folder, path, identifier, dan istilah yang konsisten dengan konteksnya.
R3. Satu topik memiliki satu sumber kanonik; salinan atau ringkasan harus merujuk ke sumber tersebut.
R4. Perubahan metadata, nama file, path, atau struktur wajib memperbarui indeks dan rujukan terkait.
R5. File kode wajib mematuhi standar bahasa atau framework, linter, formatter, dan analyzer yang berlaku, ditambah konsistensi dan komentar yang wajar.
R6. Perubahan yang tidak berhubungan dengan tujuan sebaiknya tidak digabung agar efek perubahan tetap mudah dilacak.
R7. Sebelum selesai, lakukan uji keterbacaan, pencarian, dan pemeriksaan rujukan; laporkan bagian yang belum terverifikasi.
R8. Jika topik beririsan dengan skill lain, gunakan pemilik topik yang sesuai dan hindari duplikasi kewajiban.
R9. Setiap penataan atau pemadatan wajib mempertahankan informasi yang memengaruhi keputusan, perilaku, keamanan, kompatibilitas, dan pelaksanaan; pengurangan hanya untuk pengulangan atau isi.