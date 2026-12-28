# Peta Task Produksi — Mengapa Bisa Kering

## Identitas Konten

- Topik: Mengapa Bisa Kering
- Kategori utama: Fenomena alam dan ilmu pengetahuan
- Format: YouTube Shorts mandiri, vertikal 9:16
- Folder: video_short/edukasi/mengapa-bisa-kering
- Terakhir diperbarui: 28 Desember 2026 (Asia/Jakarta)
- Status keseluruhan: TERHAMBAT — INPUT TTS BELUM SELARAS DAN ASET BELUM SIAP. Naskah master sudah final dan storyboard serta arahan animasi kini disusun ulang mengikuti enam bagian naskah tentang hujan deras dan sumur yang tetap kering. Namun, kedua file input TTS masih menggunakan narasi lama. Aset visual masih berupa shortlist; footage belum diunduh/diperiksa dan visual sumur kering serta penampang 2.5D belum dipastikan tersedia.
- Task berikutnya: T06 — sinkronkan kedua input TTS dari naskah.md final, lalu audit kesetiaan narasi dan arahan style. Setelah T06 lulus, lakukan audit pra-generate untuk T07/T08 dan pemeriksaan aset.

## Brief Singkat

- Tujuan: menjelaskan mengapa sumur masih bisa kering meskipun hujan deras.
- Sudut cerita: air hujan tidak otomatis mengisi cadangan air tanah atau langsung menjangkau sumur.
- Pesan utama: hasilnya dipengaruhi jumlah air yang meresap, kecepatan pengisian cadangan melalui tanah/batuan, dan jumlah air tanah yang diambil.
- Batas fakta: jangan menyatakan semua air hujan gagal meresap, semua sumur kering disebabkan pemompaan, atau semua akuifer memiliki laju pengisian yang sama. Jangan membuat klaim lokal tanpa data.
- Arah visual: footage hujan dan limpasan, dipadukan dengan satu penampang bawah tanah 2.5D yang konsisten untuk menjelaskan infiltrasi, lapisan tanah/batuan, cadangan air tanah, sumur, pompa, dan muka air. Semua penampang harus diberi label ILUSTRASI/SKEMA PENJELASAN.
- Batas produksi: storyboard dan arahan animasi tertulis bukan bukti aset atau video sudah dibuat. Jangan generate final sebelum TTS terbaru dan aset aktual diperiksa.

## Status Task

| ID | Task | Status | Bukti / pekerjaan tersisa |
|---|---|---|---|
| T00 | Struktur folder dan task | SELESAI | Struktur folder topik tersedia. |
| T01 | Brief dan sudut cerita | SELESAI | Brief sudah mengikuti hook dan pesan utama naskah terbaru. |
| T02 | Riset dan verifikasi fakta | SELESAI | S-01–S-04 dibuka ulang pada 28 Desember 2026. K-01–K-03 didukung; tidak ada klaim lokal atau angka recharge yang ditambahkan. |
| T03 | Kerangka cerita | SELESAI | Enam bagian cerita mengikuti naskah master. |
| T04 | Naskah master | NASKAH_FINAL | Naskah tentang hujan deras dan sumur kering dipertahankan setelah audit; tidak ada pengayaan tambahan yang layak. |
| T05 | Voice dan konsep audio | SELESAI | Riko, Google AI Studio, tetap menjadi voice yang direncanakan. Audio final untuk naskah terbaru belum digenerate/didengarkan. |
| T06 | Input TTS provider | PERLU SINKRONISASI | naskah-generate-audio/generate-aistudio.md dan generate-elevenlabs.md masih berisi naskah lama tentang siklus air/kekeringan umum. Susun ulang dari naskah.md, lalu periksa kesetiaan narasi, instruksi bahasa/style, dan tag provider. |
| T07 | Storyboard dan arahan visual | DRAF TERSELARAS — MENUNGGU T06 | generate-video/arahan-video.md sudah disusun ulang menjadi enam adegan sesuai kutipan master. Belum lulus pra-generate: TTS lama belum sinkron, aset belum diunduh/diperiksa, visual sumur kering dan penampang 2.5D belum dipastikan tersedia. |
| T08 | Arahan gerak dan audio pendukung | DRAF TERSELARAS — MENUNGGU T06/T07 | generate-video/arahan-animasi.md sudah disusun ulang untuk gerak 2.5D, musik, ambience, SFX, sinkronisasi, dan mixing. Belum diuji terhadap audio final maupun aset aktual. |
| T16 | Metadata dan caption | PERLU AUDIT | metadata-publikasi.md dan caption-draf.md perlu diperiksa terhadap naskah terbaru. Timing caption final menunggu audio final. |

## File yang menjadi sumber kerja

- naskah.md — sumber ucapan dan fakta.
- riset-sumber.md — bukti dan batas klaim.
- kerangka.md — urutan dan fungsi cerita.
- konsep-audio.md — keputusan voice dan arahan pembawaan.
- naskah-generate-audio/generate-aistudio.md — input TTS utama.
- naskah-generate-audio/generate-elevenlabs.md — input alternatif.
- generate-video/arahan-video.md — storyboard.
- generate-video/arahan-animasi.md — gerak dan audio pendukung.
- aset-visual.md — shortlist media dan catatan lisensi.
- caption-draf.md — pemenggalan caption sementara.
- metadata-publikasi.md — metadata publikasi.

## Urutan pekerjaan tersisa

1. Sinkronkan kedua file TTS dari naskah.md final. Pertahankan instruksi style sesuai standar provider dan pastikan narasi sama persis dengan master.
2. Generate sampel TTS, dengarkan, dan periksa pelafalan, tempo, jeda, serta kelengkapan seluruh kalimat.
3. Unduh/peroleh aset footage dan ilustrasi yang dibutuhkan. Periksa frame, crop 9:16, lisensi, kredit, dan kesesuaian konteks; jangan gunakan shortlist sebagai bukti aset sudah siap.
4. Audit ulang storyboard T07 dan arahan animasi T08 terhadap audio dan aset aktual. Tetapkan timing hanya setelah audio final tersedia.
5. Periksa serta sinkronkan metadata dan caption (T16) dengan naskah final; finalisasi timing caption dari audio final.
6. Lakukan pemeriksaan pra-generate: kutipan, aset, hak penggunaan, orientasi, subtitle Shorts, gerak, musik, ambience, SFX, dan mixing.
7. Setelah seluruh gerbang lulus, generate video dan periksa hasil render secara visual serta audio.
8. Evaluasi Analytics setelah publikasi; jangan mengarang metrik yang belum tersedia.

## Catatan audit dan sinkronisasi — 28 Desember 2026

- Naskah master tetap menjadi sumber kebenaran. Naskah terbaru memiliki enam bagian: hook, konteks, reveal, eskalasi, bukti, dan penutup.
- Riset S-01–S-04 mendukung tiga mekanisme utama: perbedaan infiltrasi/recharge dan pergerakan air tanah (K-01), limpasan pada permukaan kedap (K-02), serta penurunan muka air akibat pengambilan air yang melampaui pengisian kembali (K-03).
- Jangan menggunakan materi lama tentang kekeringan sungai/waduk, siklus air global, atau pencemaran pada storyboard ini karena tidak terdapat dalam naskah master terbaru.
- P-03 dan P-04 adalah kandidat hujan di aspal dan limpasan; belum diperiksa sebagai file media. P-05 hanya menggambarkan aktivitas mengambil air dari sumur, bukan sumur kering. U-03 adalah dokumentasi pompa. Pilihan spesifik dari galeri U-02 belum ditetapkan.
- Belum ada aset terkonfirmasi untuk sumur kering dan penampang 2.5D yang dibutuhkan. Tandai sebagai kebutuhan aset; jangan mengarang nama file atau menyatakan aset tersedia.
- Kedua file TTS masih menggunakan narasi lama. Karena itu T06 tetap menghambat kelulusan pra-generate meskipun storyboard dan arahan animasi sudah diselaraskan.
- Arahan video dan animasi diperbarui pada putaran ini. File TTS, riset, naskah master, aset visual, caption, dan metadata tidak diubah.
- Status draf dokumen T07/T08 tidak menyatakan media telah digenerate, audio telah didengarkan, atau hasil render telah diuji.
