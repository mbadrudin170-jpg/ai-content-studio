# Peta Task Produksi — Mengapa Bisa Kering

## Identitas Konten

- Topik: Mengapa Bisa Kering
- Kategori utama: Fenomena alam dan ilmu pengetahuan
- Format: YouTube Shorts mandiri, vertikal 9:16
- Folder: video_short/edukasi/mengapa-bisa-kering
- Terakhir diperbarui: 28 Desember 2026 (Asia/Jakarta)
- Status keseluruhan: TERHAMBAT — AUDIT ULANG NASKAH. File riset kanonis `riset-sumber.md` tidak ditemukan pada folder topik, sementara gudang riset memiliki pemetaan klaim yang belum konsisten. T02 dan T04 perlu dibuka kembali sebelum status final naskah dapat dipertahankan. TTS dan dokumen visual yang sudah ada belum diaudit ulang terhadap naskah setelah masalah ini diselesaikan.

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
| T02 | Riset dan verifikasi fakta | PERLU AUDIT | `gudang-riset.md` tersedia, tetapi `riset-sumber.md` yang dirujuk README/kerangka/task tidak ditemukan; pemetaan K-01–K-07 di gudang tidak memiliki matriks sumber yang dapat diperiksa. |
| T03 | Kerangka cerita | SELESAI | kerangka.md mengikuti narasi terbaru. |
| T04 | Naskah master | PERLU AUDIT | Audit ulang menemukan klaim narasi belum dapat dicocokkan ke matriks riset kanonis; naskah belum boleh dianggap final sampai T02 dipulihkan dan audit klaim diulang. |
| T05 | Voice dan konsep audio | VOICE DIPILIH | Riko, Google AI Studio; karakter Confident and clear, pitch Deep. Sampel khusus naskah ini belum digenerate/didengarkan. |
| T06 | Input TTS provider | SIAP GENERATE | generate-aistudio.md disusun per bagian dengan Style instructions dan Text; generate-elevenlabs.md disiapkan sebagai alternatif bertag resmi. Belum ada audio hasil generate. |
| T07 | Storyboard dan arahan visual | DRAF OPERASIONAL | Kutipan diselaraskan dengan naskah. Daftar aset dan lisensi kandidat ada di aset-visual.md; file aktual belum diunduh dan diperiksa. |
| T08 | Arahan gerak dan audio pendukung | SELESAI | generate-video/arahan-animasi.md direvisi lengkap untuk tujuh adegan dengan musik latar, ambience, SFX umum, gerak diagram 2D, sinkronisasi relatif, dan mixing sesuai skill arahan-animasi-shorts. Dokumen berupa prompt untuk Claude AI dengan orientasi layar vertikal 9:16. Finalisasi timing menunggu audio final. |
| T16 | Metadata dan caption | DRAF | metadata-publikasi.md diperbarui; caption-draf.md dibuat, tetapi timing menunggu audio final. |
| T18 | Evaluasi performa | BELUM DIMULAI | Menunggu video dipublikasikan dan data Analytics tersedia. |
| T19 | Respons penonton | BELUM DISETEL | Naskah tidak memakai CTA lisan; keputusan respons penonton dapat dibuat setelah strategi publikasi disetujui. |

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

1. Generate sampel dan seluruh narasi di Google AI Studio menggunakan voice Riko.
2. Dengarkan audio, periksa pelafalan dan tempo, lalu revisi bila perlu.
3. Unduh aset yang dipilih dari aset-visual.md; periksa file, frame, crop 9:16, lisensi, dan kredit.
4. Sinkronkan storyboard, gerak, ambience, dan musik terhadap audio serta footage aktual.
5. Buat subtitle final dari audio final dan periksa zona caption Shorts.
6. Jalankan audit pra-generate; generate video hanya setelah seluruh pemeriksaan wajib lulus.
7. Finalisasi metadata dan publikasi setelah hasil audio/video diperiksa.
8. Evaluasi Analytics setelah publikasi; jangan mengarang metrik yang belum tersedia.


## Catatan Audit Ulang — 28 Desember 2026

- Hasil: GAGAL / TERHAMBAT untuk penetapan final naskah, bukan karena hook atau alur utama, melainkan karena bahan bukti kanonis tidak lengkap.
- `riset-sumber.md` tidak ditemukan pada folder topik dengan nama yang diwajibkan README dan skill produksi. `riset_sumber.md` juga tidak ditemukan. Jangan menganggap `gudang-riset.md` sebagai pengganti matriks klaim tanpa menyelaraskan struktur dan rujukannya.
- `gudang-riset.md` menyebut K-01–K-07 pada bagian hubungan dengan naskah, tetapi isi yang tersedia memakai R-001–R-007 dan tidak mendefinisikan matriks K tersebut. R-007 juga mengandung typo “pengomoran” yang perlu diperiksa.
- Naskah saat ini tetap dipertahankan; tidak ada perubahan pada naskah, riset, atau kerangka dalam audit ini.
- Task berikutnya: pulihkan/susun matriks `riset-sumber.md` dari sumber dan bukti yang benar-benar dapat diperiksa, selaraskan ID klaim dengan kerangka/naskah/gudang riset, lalu ulangi audit T02–T04.
- Pemeriksaan web tidak dilakukan; audit dibatasi pada dokumen repository yang dapat dibaca.
