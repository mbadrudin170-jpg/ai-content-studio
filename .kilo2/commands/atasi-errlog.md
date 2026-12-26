---
description: Baca seluruh errlog, telusuri setiap kesalahan sampai ke sumber penyebabnya, perbaiki instruksi atau implementasi yang tepat, lalu verifikasi dan catat hasil per entri.
---

# Perintah: Atasi Errlog

## Tujuan

Mengubah setiap catatan di errlog.md menjadi perbaikan yang dapat ditelusuri dan diuji. Jangan hanya membaca gejala atau menghapus catatan: temukan mengapa perilaku yang diinginkan tidak terjadi, perbaiki sumber instruksinya, dan buktikan bahwa instruksi baru menutup kasus yang dilaporkan.

## Batas tugas

- Proses seluruh entri dalam satu file target, bukan hanya entri pertama atau yang paling mudah.
- Perbaiki sumber masalah yang jelas pada skill, aturan, command, README/dokumentasi, konfigurasi, atau kode sesuai akar masalah.
- Jangan membuat skill, aturan, atau command baru bila materi yang ada dapat diperbaiki tanpa menimbulkan tanggung jawab ganda.
- Jangan mengerjakan masalah di luar isi errlog kecuali diperlukan langsung untuk memperbaiki akar masalah; laporkan temuan tambahan secara terpisah.
- Jangan commit, push, merge, memicu workflow, atau melakukan publikasi.

## Prasyarat

1. Pastikan repository aktif, root, branch, dan working directory. Jangan mencampur file dari repository atau branch lain.
2. Baca AGENTS.md, README.md, MEMORI.md bila tersedia, seluruh aturan yang berlaku, serta indeks skill yang relevan.
3. Muat skill pemeliharaan yang relevan sebelum mengubah sumbernya: panduan-pembuatan-command untuk command, panduan-pembuatan-skill dan skill-index untuk skill, panduan-pembuatan-aturan untuk aturan, serta skill domain yang prosedurnya terkait dengan entri.
4. Periksa symlink, submodule, dan sumber kanonik sebelum menentukan lokasi perubahan. Jangan mengedit mirror sebagai sumber utama.

## 1. Tentukan target dan baca seluruh file

1. Jika pengguna memberikan path errlog, gunakan path tersebut. Jika tidak, cari errlog.md pada root repository aktif.
2. Jika ada beberapa file yang mungkin menjadi target atau path tidak dapat dipastikan, minta satu klarifikasi. Jangan memilih file berdasarkan tebakan.
3. Baca seluruh isi file dari awal sampai akhir, termasuk semua tanggal, sub-bullet, kutipan, tautan, dan catatan verifikasi.
4. Jika pembacaan terpotong, lanjutkan sampai seluruh file selesai dibaca sebelum menganalisis atau mengedit.
5. Jangan menganggap entri selesai, duplikat, atau tidak relevan hanya berdasarkan judulnya. Jangan mengandalkan ringkasan percakapan sebagai pengganti file aktual.

## 2. Inventarisasi semua entri

Buat daftar kerja internal dengan ID berurutan E01, E02, dan seterusnya. Untuk setiap entri catat:

- teks kesalahan dan hasil yang sebenarnya diharapkan pengguna;
- tanggal serta path/file/fitur yang disebut;
- klaim verifikasi yang sudah tercatat;
- perilaku atau hasil yang seharusnya berubah;
- bukti dan file yang masih perlu diperiksa.

Hitung total entri dan pastikan jumlah entri pada daftar kerja sama dengan jumlah di file. Pertahankan entri yang formatnya tidak rapi; jangan melewatkannya karena tidak cocok dengan pola.

## 3. Telusuri setiap kesalahan secara terpisah

Untuk setiap ID:

1. Baca kembali maksud pengguna. Ubah kalimat “Harusnya” menjadi perilaku konkret yang bisa diamati dan diuji.
2. Cari seluruh referensi terkait di repository. Periksa path, ejaan, kapitalisasi, symlink, submodule, indeks, dan lokasi runtime. Jangan menyimpulkan file tidak ada hanya karena satu pencarian atau satu path gagal.
3. Baca penuh file yang menjadi kandidat sumber penyebab serta bagian terkait dari README, aturan, skill, command, konfigurasi, dan dokumentasi. Jangan memperbaiki berdasarkan cuplikan saja bila konteks lengkap memengaruhi keputusan.
4. Periksa apakah instruksi yang diharapkan sebenarnya sudah ada. Jika ada, telusuri mengapa instruksi itu tidak dijalankan: pemicu tidak dikenali, skill tidak dimuat, command tidak merujuknya, sumber kanonik berbeda dari mirror, instruksi saling bertentangan, urutan tidak jelas, atau verifikasi terlalu lemah.
5. Perlakukan klaim pada kolom Verifikasi sebagai petunjuk yang harus diperiksa ulang, bukan fakta. Periksa kondisi repository saat ini secara independen, terutama klaim bahwa file, command, skill, atau aturan tidak ditemukan.
6. Klasifikasikan akar masalah: instruksi belum ada, instruksi terlalu umum, pemicu pemuatan tidak tepat, konflik/duplikasi, sumber kanonik atau mirror keliru, prosedur tidak dapat diuji, atau keterbatasan tool.
7. Catat bukti yang mendukung akar masalah dan tentukan file pemilik yang paling tepat. Satu kewajiban harus memiliki satu sumber kanonik; file lain cukup merujuk bila diperlukan.

Jika sumber penyebab belum dapat dibuktikan, jangan mengubah file berdasarkan dugaan. Catat bukti yang belum tersedia dan status BELUM DAPAT DIVERIFIKASI.

## 4. Perbaiki sumber penyebab

1. Perbaiki setiap entri secara individual. Jangan berhenti setelah satu entri selesai.
2. Utamakan memperbarui skill, aturan, atau command yang sudah ada. Buat file baru hanya bila tidak ada pemilik yang tepat dan kebutuhan memang berulang atau memerlukan pemicu/prosedur terpisah.
3. Tulis instruksi yang operasional: kapan berlaku, apa yang harus dibaca, urutan tindakan, kondisi berhenti, hasil yang diharapkan, dan cara verifikasi.
4. Untuk perubahan skill, perbarui deskripsi frontmatter dan indeks yang sesuai bila metadata atau pemicu berubah. Untuk command, periksa frontmatter, nama pemanggilan, sumber kanonik, mirror, serta dukungan input aktual.
5. Sinkronkan setiap referensi dan mirror yang memang digunakan repository. Jangan membuat salinan instruksi hanya agar teks terlihat sama bila mekanisme repository menggunakan symlink atau submodule.
6. Pertahankan isi yang masih benar. Jangan mengubah file yang tidak berkaitan atau memperluas standar melebihi maksud pengguna.
7. Jika dua instruksi bertentangan, telusuri pemilik dan cakupannya lalu perbaiki pada sumber yang benar. Jangan menambahkan aturan baru yang justru menambah konflik.
8. Jika perbaikan memerlukan keputusan pengguna, berhenti hanya pada bagian yang bergantung pada keputusan tersebut; entri lain yang tidak bergantung tetap dapat ditangani.

## 5. Verifikasi setiap perbaikan

Untuk setiap entri:

1. Baca ulang seluruh file yang diubah dan pastikan hasilnya sesuai dengan harapan pengguna.
2. Periksa format/frontmatter, path, referensi, indeks skill, tautan, serta konsistensi sumber kanonik dan mirror.
3. Susun skenario uji yang mereproduksi kesalahan semula. Telusuri apakah instruksi baru secara eksplisit mengarahkan AI pada tindakan yang benar dan mencegah perilaku salah yang sama.
4. Jalankan tes atau pemeriksaan yang tersedia dan diizinkan oleh aturan repository. Jangan menjalankan build lokal atau memicu workflow bila dilarang.
5. Bedakan validasi statis, simulasi skenario, dan pengujian runtime. Jangan menyebut command telah berhasil dijalankan di Kilo bila yang dilakukan hanya membaca atau memeriksa Markdown.
6. Jika pengujian gagal atau bukti belum cukup, jangan tandai selesai. Perbaiki lagi bila akar masalah tetap jelas, lalu ulangi pemeriksaan.

## 6. Perbarui errlog tanpa menghilangkan riwayat

Gunakan dua bagian:

- BELUM TERSELESAIKAN: entri yang belum diperbaiki, masih gagal diverifikasi, atau memerlukan keputusan.
- RIWAYAT TERSELESAIKAN: entri yang perbaikannya sudah diverifikasi.

Untuk setiap entri yang dipindahkan ke riwayat, pertahankan tanggal dan deskripsi asli, lalu tambahkan akar masalah, file yang diperbaiki, jenis verifikasi, serta bukti/status. Jangan mengklaim uji runtime bila belum dilakukan. Entri yang memerlukan keputusan tetap berada pada bagian belum terselesaikan dengan alasan yang jelas.

Jika errlog lama belum memiliki dua bagian tersebut, rapikan strukturnya tanpa menghilangkan satu pun catatan atau konteks. Jangan membuat riwayat penyelesaian tanpa bukti.

## 7. Format laporan

Laporkan path errlog dan branch yang diproses, jumlah total entri, akar masalah dan file perbaikan per ID, jenis verifikasi, entri yang masih menunggu keputusan/bukti, serta keterbatasan yang belum dapat diuji. Jangan menyatakan seluruh errlog selesai jika masih ada entri yang belum ditangani atau belum terverifikasi.
