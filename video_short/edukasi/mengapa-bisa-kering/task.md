# Peta Task Produksi — Mengapa Bisa Kering

## Identitas Konten

- Topik: Mengapa Bisa Kering
- Kategori utama: Fenomena alam dan ilmu pengetahuan
- Format: YouTube Shorts mandiri, vertikal 9:16
- Folder: video_short/edukasi/mengapa-bisa-kering
- Terakhir diperbarui: 28 Desember 2026 (Asia/Jakarta)
- Status keseluruhan: TERHAMBAT — T06 INPUT TTS BELUM SELARAS. Putaran riset tambahan T02 selesai; S-01–S-04 dibuka ulang dan klaim utama tetap didukung. Tidak ada pengayaan yang perlu dimasukkan, sehingga naskah dipertahankan dan T04 ditetapkan NASKAH_FINAL. Namun, file TTS, storyboard, arahan animasi, metadata, dan caption masih memuat narasi lama tentang kekeringan secara umum, bukan naskah terbaru tentang hujan deras dan sumur kering.
- Task berikutnya: T06 — susun ulang `naskah-generate-audio/generate-aistudio.md` dan `generate-elevenlabs.md` dari `naskah.md` final, lalu audit kesetiaan narasi dan arahan style per segmen. Setelah itu buka kembali T07, T08, dan T16 untuk sinkronisasi.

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
| T02 | Riset dan verifikasi fakta | SELESAI | S-01–S-04 dibuka ulang pada 28 Desember 2026. K-01–K-03 tetap didukung; temuan laju gerak air tanah yang sangat bervariasi dicatat sebagai konteks, tetapi tidak perlu ditambahkan ke naskah. Tidak ditemukan konflik yang mengubah kesimpulan. |
| T03 | Kerangka cerita | SELESAI | kerangka.md mengikuti narasi terbaru. |
| T04 | Naskah master | NASKAH_FINAL | Putaran riset tambahan T02 selesai; keputusan editorial: tidak ada pengayaan yang layak. Naskah dipertahankan setelah audit editorial; tidak ada perubahan isi. |
| T05 | Voice dan konsep audio | SELESAI | Voice Riko, Google AI Studio; karakter Confident and clear, pitch Deep. Catatan pemilihan speaker diselaraskan: voice dipilih melalui kontrol Voice/Speaker resmi, bukan dengan menyebut nama di Style instructions. Sampel khusus naskah ini belum digenerate/didengarkan. |
| T06 | Input TTS provider | PERLU AUDIT | Kedua file TTS masih berisi narasi lama tentang siklus air/kekeringan umum dan tidak cocok dengan `naskah.md` final. Susun ulang dari naskah final, periksa kesetiaan isi, style per segmen, bahasa instruksi AI Studio, dan tag resmi ElevenLabs. Belum ada audio hasil generate. |
| T07 | Storyboard dan arahan visual | TERTUNDA | `arahan-video.md` masih memuat tujuh adegan dan kutipan dari naskah lama; harus disusun ulang setelah T06 lulus. Aset kandidat belum diunduh/diperiksa. |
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


## Pembaruan setelah putaran riset tambahan — 28 Desember 2026

- T02 selesai: keempat sumber S-01–S-04 dibuka ulang langsung. K-01–K-03 tetap didukung. S-01 menjelaskan bahwa laju gerak air tanah sangat bervariasi menurut permeabilitas; contoh beberapa meter per hari hingga beberapa sentimeter per abad diatribusikan halaman USGS kepada Environment Canada. EPA S-03 menyebut sebagian akuifer dalam dapat memerlukan ribuan tahun untuk pulih. Kedua temuan dicatat sebagai konteks, tetapi tidak perlu ditambahkan ke Shorts ini.
- Keputusan T04: tidak ada pengayaan yang layak; naskah terbaru tentang hujan deras dan sumur kering dipertahankan sebagai NASKAH_FINAL.
- T05 dikonfirmasi: Riko tetap voice utama. Instruksi konsep audio dikoreksi agar pemilihan speaker dilakukan lewat kontrol Voice/Speaker AI Studio, bukan dengan menyebut nama voice di Style instructions.
- Temuan sinkronisasi penting: file TTS, storyboard, arahan animasi, metadata, dan caption yang saat ini ada masih berisi narasi versi lama tentang siklus air dan kekeringan secara umum. Karena itu, status T06 dibuka kembali menjadi PERLU AUDIT; T07 dan T08 ditunda sampai T06/T07 masing-masing lulus; T16 perlu audit ulang. Jangan generate sebelum dokumen tersebut diselaraskan dan pemeriksaan akhir pra-produksi lulus.
