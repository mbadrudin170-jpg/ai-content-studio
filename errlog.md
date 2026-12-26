## BELUM TERSELESAIKAN

_Tidak ada entri yang masih menunggu perbaikan dalam tiga catatan yang diproses pada 27 Desember 2026._

## RIWAYAT TERSELESAIKAN

- 2026-12-27
  - Salahnya: mencari ide konten berita tidak mencari dari berbagai sumber artikel berita.
  - Harusnya: memeriksa beberapa artikel dari website/media berbeda dan menelusuri sumber primer agar ide tidak dibangun dari informasi keliru.
  - Akar masalah: skill verifikasi sebelumnya mengatur verifikasi silang secara umum, tetapi belum memiliki prosedur operasional khusus untuk pencarian ide berita, pengujian independensi media, serta pembedaan tanggal kejadian, publikasi, dan pembaruan.
  - Perbaikan: memperbarui .agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md dan .kilo2/commands/cari_konten_video.md; README.md serta skill video-pendek-produksi juga diselaraskan dengan alur Shorts.
  - Verifikasi: pemeriksaan statis memastikan alur pencarian berita meminta beberapa laporan independen, sumber primer bila tersedia, pembukaan artikel asli, matriks sumber, dan penandaan keterbatasan. Uji runtime command Kilo belum dilakukan.

- 2026-12-27
  - Salahnya: .kilo2/commands/atasi-errlog.md saat dipanggil AI tidak meneliti seluruh isi errlog.md.
  - Harusnya: menganalisis semua entri, menemukan akar masalah, lalu memperbarui skill, aturan, command, dokumentasi, atau kode yang menjadi penyebab agar perilaku AI sesuai keinginan pengguna.
  - Akar masalah: command sudah ada di branch main, tetapi prosedurnya terlalu umum dan belum mewajibkan inventaris per entri, pemeriksaan independen atas klaim verifikasi lama, pemetaan sumber instruksi kanonik, serta uji pencegahan pengulangan.
  - Perbaikan: memperbarui .kilo2/commands/atasi-errlog.md dengan inventaris seluruh entri, penelusuran sumber, perbaikan akar masalah, verifikasi individual, serta pemisahan entri terbuka dan riwayat selesai.
  - Verifikasi: file command terbaca pada branch main dan isi revisi diperiksa secara statis. Uji eksekusi slash command di runtime Kilo belum dilakukan.

- 2026-12-27
  - Salahnya: saat menulis judul dan deskripsi metadata, hasilnya tidak menarik.
  - Harusnya: judul dan deskripsi membuat calon penonton memahami alasan emosional atau informasional mengapa video layak ditonton.
  - Akar masalah: skill metadata sebelumnya mengatur kelengkapan dan format platform, tetapi belum mewajibkan perumusan alasan menonton, variasi alternatif, pemilihan sudut emosi, dan evaluasi daya tarik.
  - Perbaikan: memperbarui .agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md serta indeks skill; README juga menetapkan standar metadata Shorts.
  - Verifikasi: pemeriksaan statis memastikan skill meminta minimal tiga alternatif judul, dua alternatif deskripsi, evaluasi alasan menonton, emosi yang didukung isi, relevansi, dan kejujuran tanpa clickbait.
