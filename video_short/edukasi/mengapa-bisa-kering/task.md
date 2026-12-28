# Peta Task Produksi — Mengapa Bisa Kering

## Identitas Konten

- Topik: Mengapa Bisa Kering
- Kategori utama: Fenomena alam dan ilmu pengetahuan
- Format: YouTube Shorts mandiri, vertikal 9:16
- Folder: video_short/edukasi/mengapa-bisa-kering
- Terakhir diperbarui: 28 Desember 2026 (Asia/Jakarta)
- Status keseluruhan: TERHAMBAT — DOKUMEN TURUNAN SUDAH DISELARASKAN, TETAPI AUDIT T06–T09 BELUM LULUS DAN ASET VISUAL BELUM TERSEDIA/TERVERIFIKASI. Input kedua provider, konsep audio, caption, dan metadata kini mengikuti naskah terbaru. Audio belum digenerate/didengarkan; aset belum diunduh/diperiksa; storyboard dan arahan animasi masih memerlukan audit berurutan setelah T06.
- Task berikutnya: T06 — selesaikan audit teknis kedua input TTS terhadap skill audio-voice-over dan dokumentasi provider. Kesamaan teks dengan naskah master sudah diverifikasi; audio belum digenerate/didengarkan. Skill audio-voice-over tidak ditemukan pada lokasi yang dapat diakses, sehingga audit khusus skill tersebut masih terbuka.
- Task terhambat: T07 menunggu T06 lulus; T08 menunggu T07 lulus; T09 menunggu audit T06, T07, T08, dan T16. Produksi visual juga menunggu aset sumur kering dan penampang 2.5D yang belum tersedia serta belum diperiksa.

## Brief Singkat

- Tujuan: menjelaskan mengapa sumur masih bisa kering meskipun hujan deras.
- Sudut cerita: air hujan tidak otomatis mengisi cadangan air tanah atau langsung menjangkau sumur.
- Pesan utama: hasilnya dipengaruhi jumlah air yang meresap, kecepatan pengisian cadangan melalui tanah/batuan, dan jumlah air tanah yang diambil.
- Batas fakta: jangan menyatakan semua air hujan gagal meresap, semua sumur kering disebabkan pemompaan, atau semua akuifer memiliki laju pengisian yang sama. Jangan membuat klaim lokal tanpa data.
- Arah visual: footage hujan dan limpasan, dipadukan dengan satu penampang bawah tanah 2.5D yang konsisten untuk menjelaskan infiltrasi, lapisan tanah/batuan, cadangan air tanah, sumur, pompa, dan muka air. Semua penampang harus diberi label ILUSTRASI/SKEMA PENJELASAN.
- Batas produksi: dokumen storyboard dan arahan animasi bukan bukti aset atau media sudah dibuat. Jangan generate sebelum T09 lulus dan aset yang diperlukan diperoleh serta diperiksa.

## Status Task

| ID | Task | Status | Bukti / pekerjaan tersisa |
|---|---|---|---|
| T00 | Struktur folder dan task | SELESAI | Struktur folder topik tersedia. |
| T01 | Brief dan sudut cerita | SELESAI | Brief mengikuti hook hujan deras dan sumur yang tetap kering. |
| T02 | Riset dan verifikasi fakta | SELESAI | S-01–S-04 dibuka ulang pada 28 Desember 2026. K-01–K-03 didukung dengan batasan yang dicatat di riset-sumber.md. |
| T03 | Kerangka cerita | SELESAI | Enam bagian cerita mengikuti naskah master di kerangka.md. |
| T04 | Naskah master | NASKAH_FINAL | Naskah tentang hujan deras dan sumur kering dipertahankan setelah putaran riset tambahan; tidak ada pengayaan tambahan yang layak. |
| T05 | Voice dan konsep audio | SELESAI | Riko, Google AI Studio, dipilih sebagai voice utama kanal. Sampel khusus naskah ini belum digenerate/didengarkan. |
| T06 | Input TTS provider | TEKS TERSINKRONISASI — AUDIT TEKNIS TERTUNDA | Kedua file sudah diperiksa terhadap naskah.md: enam bagian ucapan sama persis dan urutannya terjaga. Instruksi Google AI Studio menyebut bahasa Indonesia; tag ElevenLabs memakai [curious], [thoughtful], dan [peaceful]. Audit khusus skill audio-voice-over belum dapat diselesaikan karena skill tersebut tidak ditemukan pada repository/lokasi yang dapat diakses. Audio belum digenerate atau diuji dengar. |
| T07 | Storyboard dan arahan visual | TERTUNDA | arahan-video.md sudah memiliki enam adegan dan kutipan sesuai naskah master, tetapi audit formal menunggu T06 lulus. Aset sumur kering dan penampang 2.5D belum tersedia/terverifikasi. |
| T08 | Arahan gerak dan audio pendukung | TERTUNDA | arahan-animasi.md sudah memuat gerak, musik, ambience, SFX, sinkronisasi, dan mixing untuk enam adegan; audit formal menunggu T07 lulus dan belum diuji terhadap audio/aset aktual. |
| T16 | Metadata dan caption | PERLU AUDIT | metadata-publikasi.md dan caption-draf.md telah diselaraskan dengan naskah terbaru; periksa judul, deskripsi, tag, kategori, playlist, dan urutan kata. Timing caption menunggu audio final. |
| T09 | Audit pra-generate | TERTUNDA | Belum dijalankan ulang setelah sinkronisasi dokumen. Menunggu T06, T07, T08, dan T16 lulus; aset aktual juga belum diperiksa oleh operator. |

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

1. Temukan/baca skill audio-voice-over yang benar jika tersedia, lalu tuntaskan audit teknis kedua input TTS terhadap standar provider. Kesamaan teks dan urutan dengan naskah master sudah diverifikasi.
2. Setelah T06 lulus, audit storyboard T07 dan arahan animasi T08 secara berurutan.
3. Periksa metadata dan caption T16 terhadap naskah master serta standar metadata; tentukan playlist hanya dari daftar playlist kanal yang benar-benar tersedia.
4. Jalankan /audit-konten untuk T09 setelah semua dokumen wajib lulus.
5. Peroleh aset hujan, limpasan, pompa, visual sumur kering, dan penampang 2.5D; unduh/periksa frame, crop 9:16, lisensi, kredit, serta kesesuaian konteks sebelum produksi visual.
6. Setelah T09 lulus dan aset siap, generate audio dengan Riko atas instruksi terpisah, dengarkan dan periksa pelafalan/ritme; audio final menjadi acuan timing.
7. Setelah audio final dan arahan siap, generate visual/video dan lakukan pemeriksaan hasil render oleh operator.
8. Evaluasi Analytics setelah publikasi; jangan mengarang metrik yang belum tersedia.

## Catatan sinkronisasi — 28 Desember 2026

- Naskah master dan riset tidak diubah. Naskah tetap memiliki enam segmen: hook, konteks, reveal, eskalasi, bukti, dan penutup.
- Riset S-01–S-04 mendukung tiga mekanisme utama: perbedaan infiltrasi/recharge dan pergerakan air tanah (K-01), limpasan pada permukaan kedap (K-02), serta penurunan muka air akibat pengambilan yang melampaui pengisian kembali (K-03).
- generate-aistudio.md dan generate-elevenlabs.md telah diperiksa: teks ucapan keduanya sama persis dengan enam bagian naskah master dan urutannya terjaga. Voice utama tetap Riko; ElevenLabs tetap alternatif dan voice-nya belum dipilih. Instruksi Google AI Studio menetapkan bahasa narasi Indonesia; ElevenLabs memakai tag delivery [curious], [thoughtful], dan [peaceful].
- konsep-audio.md diperbarui agar istilah dan delivery sesuai topik sumur kering; referensi lama tentang pencemaran dihapus dari arahan pembawaan.
- caption-draf.md diperbarui dengan pemenggalan maksimal empat kata per tampilan; timing belum ditentukan.
- metadata-publikasi.md diperbarui dengan judul, deskripsi, tag, hashtag, dan teks sampul yang sesuai dengan hook serta tiga mekanisme utama.
- aset-visual.md dibersihkan dari rencana lama tentang sungai kering, siklus air global, dan pencemaran. Kandidat yang tersisa adalah hujan di aspal, limpasan jalan, aktivitas pompa, dan referensi diagram air tanah. Aset sumur kering dan penampang 2.5D tetap merupakan kebutuhan yang belum terpenuhi.
- arahan-video.md dan arahan-animasi.md sudah mengikuti enam bagian naskah master, tetapi belum diaudit ulang setelah input TTS diperbarui. Tidak ada audio, gambar, animasi, atau video yang digenerate dalam pekerjaan ini.
- Teks input TTS telah tersinkronisasi, tetapi T06 belum dinyatakan lulus penuh karena skill audio-voice-over yang dirujuk tidak berhasil ditemukan dan audio belum diuji dengar. Status T07, T08, T16, dan T09 juga belum dinyatakan lulus hanya berdasarkan perubahan dokumen.
