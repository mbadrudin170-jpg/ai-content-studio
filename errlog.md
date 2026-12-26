## BELUM TERSELESAIKAN

Perbaikan instruksi sudah diterapkan dan lolos pemeriksaan statis, tetapi ketiga masalah masih menunggu uji perilaku pada runtime Kilo/produksi sebelum dipindahkan ke riwayat selesai.

- 2026-12-27
  - Salahnya: mencari ide konten berita tidak mencari dari berbagai sumber artikel berita.
  - Harusnya: memeriksa beberapa artikel dari website/media berbeda dan menelusuri sumber primer agar ide tidak dibangun dari informasi keliru.
  - Perbaikan diterapkan: menambahkan prosedur riset berita lintas media, uji independensi, sumber primer, pemisahan tanggal kejadian/publikasi/pembaruan pada `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md` dan `.kilo2/commands/cari_konten_video.md`; README serta skill Shorts diselaraskan.
  - Verifikasi: pembacaan ulang file dan pemeriksaan statis memastikan prosedur ada. **Status: MENUNGGU UJI RUNTIME** dengan menjalankan pencarian ide berita dan memeriksa apakah AI benar-benar membuka serta membandingkan sumber independen.

- 2026-12-27
  - Salahnya: `.kilo2/commands/atasi-errlog.md` saat dipanggil AI tidak meneliti seluruh isi `errlog.md`.
  - Harusnya: menganalisis semua entri, menemukan akar masalah, lalu memperbarui skill, aturan, command, dokumentasi, atau kode yang menjadi penyebab agar perilaku AI sesuai keinginan pengguna.
  - Perbaikan diterapkan: memperbarui `.kilo2/commands/atasi-errlog.md` dengan pembacaan penuh, inventaris per ID, penelusuran akar masalah, pemeriksaan ulang klaim verifikasi lama, perbaikan sumber kanonik, verifikasi individual, dan pemisahan entri terbuka/selesai.
  - Verifikasi: file command dibaca ulang dan prosedur diperiksa secara statis. **Status: MENUNGGU UJI RUNTIME** dengan menjalankan `/atasi-errlog` pada errlog yang berisi beberapa entri dan memastikan seluruh entri diteliti satu per satu.

- 2026-12-27
  - Salahnya: saat menulis judul dan deskripsi metadata, hasilnya tidak menarik.
  - Harusnya: judul dan deskripsi membuat calon penonton memahami alasan emosional atau informasional mengapa video layak ditonton.
  - Perbaikan diterapkan: memperbarui `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md` dan indeksnya agar AI merumuskan alasan menonton, memilih emosi yang sesuai isi, membuat sedikitnya tiga alternatif judul dan dua alternatif deskripsi, lalu mengevaluasi daya tarik, kejelasan, relevansi, dan kejujuran.
  - Verifikasi: frontmatter, indeks, dan prosedur baru diperiksa statis serta konsistensi deskripsi indeks sudah dicocokkan. **Status: MENUNGGU UJI PRODUKSI** dengan menghasilkan metadata dari naskah nyata lalu menilai apakah alternatif judul/deskripsi lebih menarik tanpa clickbait.

## RIWAYAT TERSELESAIKAN

_Belum ada entri yang telah lulus uji perilaku akhir. Pindahkan catatan ke bagian ini setelah uji yang sesuai berhasil._
