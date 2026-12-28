# Peta Task Produksi — Mengapa Bisa Kering

## Identitas Konten

- Topik: Mengapa Bisa Kering
- Kategori utama: Fenomena alam dan ilmu pengetahuan
- Format: YouTube Shorts mandiri, vertikal 9:16
- Folder: video_short/edukasi/mengapa-bisa-kering
- Terakhir diperbarui: 28 Desember 2026 (Asia/Jakarta)
- Status keseluruhan: TERHAMBAT — T02 RISET TAMBAHAN. `riset-sumber.md` tersedia dan pemetaan K-01–K-07 telah diselaraskan dengan gudang riset. T02 masih perlu audit karena pemeriksaan langsung ulang sumber dan pencarian pengayaan setelah draf belum dilakukan pada pekerjaan ini. T04 tetap PERLU AUDIT sampai gerbang T02 dan keputusan pengayaan selesai.
- Task berikutnya: T02 — buka ulang sumber S-01–S-04 yang relevan, cocokkan bukti dengan K-01–K-03 pada naskah dan kerangka, lalu tentukan apakah ada pengayaan yang layak. Jangan mengubah naskah tanpa persetujuan.

## Brief Singkat

- Tujuan: menjelaskan mengapa kekeringan tetap terjadi meskipun air terus bergerak dalam siklus air.
- Sudut cerita: air bersih tidak selalu tersedia pada tempat dan waktu yang dibutuhkan karena jumlah, lokasi, pengisian cadangan, dan kualitas air berbeda.
- Pesan utama: air tidak menghilang dari Bumi, tetapi air bersih tidak selalu tersedia ketika dibutuhkan.
- Batasan: jangan menyamakan pencemaran dengan penyebab langsung kekeringan; jangan menyatakan semua sumur kering karena pemompaan; jangan menambah klaim lokal tanpa riset.
- Arah visual: footage dokumentasi/stock, foto sumber resmi, teks singkat, dan skema air tanah 2D sederhana. Tidak bergantung pada animasi kompleks.

## Status Task

| ID | Task | Status | Bukti / pekerjaan tersisa |
|---|---|---|---|
| T00 | Struktur folder dan task | SELESAI | Struktur folder topik tersedia. |
| T01 | Brief dan sudut cerita | SELESAI | Brief dan kerangka mengikuti naskah master. |
| T02 | Riset dan verifikasi fakta | PERLU AUDIT | `riset-sumber.md` tersedia. Pemetaan K-01–K-03, K-06, dan K-07 telah diselaraskan ke R-005, R-004, R-005, R-007, dan R-004. Pemeriksaan langsung ulang sumber S-01–S-04 serta putaran riset tambahan setelah draf masih harus dilakukan. |
| T03 | Kerangka cerita | SELESAI | kerangka.md mengikuti narasi terbaru. |
| T04 | Naskah master | PERLU AUDIT | Audit editorial sebelumnya tidak menemukan revisi substantif; hook, alur, bahasa, dan payoff dipertahankan. Finalisasi T04 menunggu T02 selesai dan keputusan atas rekomendasi pengayaan dicatat. |
| T05 | Voice dan konsep audio | VOICE DIPILIH | Riko, Google AI Studio; karakter Confident and clear, pitch Deep. Sampel khusus naskah ini belum digenerate/didengarkan. |
| T06 | Input TTS provider | SIAP GENERATE | generate-aistudio.md disusun per bagian dengan Style instructions dan Text; generate-elevenlabs.md disiapkan sebagai alternatif bertag resmi. Belum ada audio hasil generate. |
| T07 | Storyboard dan arahan visual | DRAF OPERASIONAL | Kutipan diselaraskan dengan naskah. Daftar aset dan lisensi kandidat ada di aset-visual.md; file aktual belum diunduh dan diperiksa. |
| T08 | Arahan gerak dan audio pendukung | SELESAI | generate-video/arahan-animasi.md direvisi lengkap untuk tujuh adegan dengan musik latar, ambience, SFX umum, gerak diagram 2D, sinkronisasi relatif, dan mixing sesuai skill arahan-animasi-shorts. Dokumen berupa prompt untuk Claude AI dengan orientasi layar vertikal 9:16. Finalisasi timing menunggu audio final. |
| T16 | Metadata dan caption | DRAF | metadata-publikasi.md diperbarui; caption-draf.md dibuat, tetapi timing menunggu audio final. |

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

1. Selesaikan putaran riset tambahan T02: buka ulang sumber S-01–S-04 yang relevan, cocokkan bukti dengan klaim naskah/kerangka, dan cari pengayaan yang benar-benar bernilai.
2. Sampaikan rekomendasi pengayaan atau nyatakan tidak ada tambahan yang layak; setelah keputusan dicatat, audit dan finalkan T04.
3. Setelah T04 NASKAH_FINAL, audit T05–T08 sesuai dependensi dan skill masing-masing.
4. Selesaikan T16 dan audit pra-generate sebelum produksi media.
5. Generate sampel dan narasi di Google AI Studio menggunakan voice Riko; dengarkan audio dan periksa pelafalan serta tempo.
6. Periksa aset, lisensi, storyboard, gerak, ambience, musik, dan sinkronisasi terhadap audio final.
7. Buat subtitle final dari audio final, periksa zona caption Shorts, lalu finalisasi metadata dan publikasi.
8. Evaluasi Analytics setelah publikasi; jangan mengarang metrik yang belum tersedia.


## Catatan Audit dan Rekonsiliasi — 28 Desember 2026

- Koreksi temuan audit sebelumnya: `riset-sumber.md` ternyata tersedia. Pernyataan sebelumnya bahwa file tersebut hilang adalah keliru dan tidak lagi berlaku.
- Pemetaan klaim di `gudang-riset.md` telah diperbaiki: K-01 → R-005; K-02 → R-004; K-03 → R-005; K-06 → R-007; K-07 → R-004. R-006 tetap khusus membahas pencemaran/kualitas air dan tidak menjadi bukti penyebab sumur kering.
- Uraian R-007 diperjelas agar tidak mencampur permukaan kedap sebagai bagian dari bukti R-007; klaim permukaan kedap dipetakan ke R-004.
- Audit editorial naskah: tidak ada revisi substantif; hook, alur, bahasa, dan payoff dipertahankan. Klaim utama K-01–K-03 memiliki pasangan sumber pada matriks.
- T02 belum selesai: sumber S-01–S-04 belum dibuka ulang dalam putaran riset tambahan pada pekerjaan ini. Karena T02 belum memenuhi seluruh kriteria, T04 tetap PERLU AUDIT sampai rekomendasi pengayaan (atau keputusan tidak ada tambahan) dicatat dan audit final dilakukan.
- Tidak ada perubahan pada `naskah.md`, `riset-sumber.md`, atau `kerangka.md`; perubahan hanya pada pemetaan gudang riset dan sinkronisasi status task.
- Pemeriksaan ulang sumber eksternal belum dilakukan; jangan menganggap audit dokumen ini sebagai putaran riset tambahan T02.
