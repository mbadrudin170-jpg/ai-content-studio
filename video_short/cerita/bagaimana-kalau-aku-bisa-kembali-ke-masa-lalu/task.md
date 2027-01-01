# Peta Task Produksi — Bagaimana Kalau Aku Bisa Kembali ke Masa Lalu?

## Identitas Konten

- **Topik:** Bagaimana Kalau Aku Bisa Kembali ke Masa Lalu?
- **Kategori:** Cerita / Kehidupan Sehari-hari
- **Format:** YouTube Shorts mandiri, vertikal 9:16, cerita fiksi
- **Folder:** `video_short/cerita/bagaimana-kalau-aku-bisa-kembali-ke-masa-lalu`
- **Peta task aktif:** T00–T08 dan T16. Produksi media, editing, dan publikasi berada di luar peta task.
- **Status keseluruhan:** BERJALAN — naskah masih DRAF; arahan animasi memuat umum.md dan scene-01–09 sebagai draf; scene kini memanggil ID variabel dari umum.md sambil mempertahankan kutipan, aksi, shot, dan timing; keputusan kontinuitas utama sudah diambil (duduk di lantai di samping meja rendah, uang 30 lembar Rp100.000 total 3 juta tanpa koin, kontrakan sama dengan suasana imajinasi berbeda), tetapi area minum, warna, penuaan, dan beberapa status aset masih terbuka; audit menyeluruh masih diperlukan.
- **Task berikutnya:** T08 — audit ulang scene-01–09 terhadap naskah.md, umum.md, dan kontinuitas; selesaikan keputusan terbuka (timing 01/02, AMPLOP_LAIN, CATATAN_PENGELUARAN, GELAS_PEMAKAI, POSISI_BERDIRI, area minum/dapur, dan aset rak/lampu meja/tagihan/minuman) sebelum menutup T08.
- **Task terhambat:** T07/T08 menunggu audit ulang dan keputusan terbuka; T05–T06/T16 menunggu naskah final dan voice.
- **Dibuat:** 2027-01-01
- **Terakhir diperbarui:** 2027-01-01 (Asia/Jakarta)

## Brief Singkat

- **Tujuan:** membawa penonton melalui cerita fiksi tentang seorang pria yang membayangkan kembali ke hari pertama menerima gaji pertamanya, belajar mengatur uang, lalu menyadari bahwa pengalaman itu adalah bayangan; ia memutuskan mulai mengelola uang hari ini.
- **Audiens:** penonton umum yang suka cerita kehidupan sehari-hari yang natural dan relatable.
- **Sudut cerita:** satu perjalanan imaginer tentang kebiasaan mengelola uang dan kesadaran untuk mulai sekarang, tanpa kemewahan atau perubahan mendadak.
- **Pesan utama:** kebiasaan kecil menabung dan mengatur pengeluaran bisa membentuk kehidupan yang lebih tertata; kebiasaan itu bisa dimulai kapan saja.
- **Payoff:** tokoh menulis anggaran sederhana, memeriksa uang yang masih dimiliki, dan tampak lebih mantap/tenang; penutup menegaskan bahwa dia bisa mulai sekarang.
- **Batas klaim:** cerita fiksi; tidak ada tokoh atau peristiwa nyata yang diklaim. Jangan mengubahnya menjadi narasi nonfiksi atau menambah angka/kejadian faktual. Gambaran masa lalu adalah bayangan/imaginasi, bukan perjalanan waktu nyata.
- **Arah visual:** 3D sederhana, Blender Cycles via Google Colab, vertikal 9:16; satu kontrakan; karakter konsisten; imajinasi/masa lalu cerah dengan transisi menghayal; kenyataan cerah; aksen kuning muda untuk uang/tabungan dan hijau untuk pertumbuhan; transisi halus, SFX transisi, TTS ditahan saat transisi.
- **Batas produksi:** dokumen teks dan arahan animasi saja; pembuatan media, audio, editing, dan publikasi di luar repository dan di luar peta task.

## Daftar Task

Status menggambarkan penyelesaian pekerjaan dokumen/keputusan sesuai kriteria skill manajemen-task-konten. Status SELESAI tidak menyatakan bahwa media telah dibuat atau diperiksa.

| ID    | Task                                       | Status            | Artefak atau bukti |
| ----- | ------------------------------------------ | ----------------- | ------------------ |
| `T00` | Persiapan folder dan task                  | **SELESAI**       | Folder topik dan `task.md` tersedia. |
| `T01` | Brief, audiens, dan sudut cerita           | **SELESAI**       | Brief, audiens, sudut, pesan utama, payoff, dan batas klaim tercatat di task.md ini. |
| `T02` | Riset awal, tambahan, dan pengayaan temuan | **TIDAK BERLAKU** | Cerita fiksi; tidak ada klaim faktual eksternal yang memerlukan sumber. |
| `T03` | Kerangka cerita                            | **PERLU AUDIT**   | `naskah.md` memuat 9 segmen, tetapi belum ada `kerangka.md` terpisah; struktur perlu dipastikan/dokumentasi. |
| `T04` | Draf, rekomendasi, dan audit naskah master | **SEDANG DIKERJAKAN** | `naskah.md` status DRAF, 9 segmen, 252 kata narasi; belum final; kelayakan suara dan kesesuaian dengan audio final memeriksa setelah audio tersedia. |
| `T05` | Konsep audio dan keputusan voice           | **BELUM DIMULAI** | Belum ada `konsep-audio.md` dan keputusan voice. |
| `T06` | Penyiapan input TTS                       | **BELUM DIMULAI** | Belum ada file input TTS. |
| `T07` | Penyusunan storyboard | **PERLU AUDIT**   | `scene-01.md`–`scene-09.md` memuat shot/kamera/aksi dan seluruh naskah per scene; perlu audit terhadap naskah dan kontinuitas. |
| `T08` | Penyusunan arahan animasi/audio            | **SEDANG DIKERJAKAN** | `umum.md` dan `scene-01.md`–`scene-09.md` tersedia; scene kini memanggil ID variabel (mis. `TOKOH_PRIA`, `POSISI_DUDUK_SILA`, `UANG_RP100K`, `MEJA_RENDAH`) dan mempertahankan kutipan, aksi, shot, serta timing; audit kontinuitas dan keputusan terbuka masih harus dilakukan. |
| `T16` | Metadata publikasi                        | **BELUM DIMULAI** | Belum ada `metadata-publikasi.md`. |

## Aturan Status

- **BELUM DIMULAI:** pekerjaan belum dimulai atau dependensi belum tersedia.
- **SEDANG DIKERJAKAN:** pekerjaan sedang berlangsung.
- **PERLU AUDIT:** artefak dokumen sudah ada tetapi perlu diperiksa atau diselaraskan terhadap kriteria skill pemilik.
- **GAGAL:** hasil dokumen sudah diperiksa tetapi belum memenuhi kriteria; jelaskan masalahnya.
- **TERTUNDA:** pekerjaan belum dapat dilanjutkan karena dependensi atau keputusan yang belum tersedia; tulis penyebabnya.
- **SELESAI:** kriteria pekerjaan dokumen/keputusan terpenuhi dan bukti dicatat.
- **TIDAK BERLAKU:** task memang tidak dibutuhkan; tulis alasannya.

Tidak ada status LULUS atau BELUM DIVERIFIKASI dalam peta task. Status task tidak digunakan untuk menilai media hasil produksi.

## Catatan Progres

- **Sinkronisasi awal (1 Januari 2027):** Membuat `task.md` karena folder ini belum punya peta task. Status diturunkan dari kondisi aktual: `naskah.md` DRAF; `arahan-animasi` memuat `umum.md`, `scene-01.md`, dan `scene-02.md`. Scene-03–09 dan `task.md` kemudian ditambahkan sebagai draf; `umum.md`, `scene-01.md`, dan `scene-02.md` tidak diubah.
- **Pembaruan variabel (1 Januari 2027):** `scene-01.md`–`scene-09.md` diperbarui memanggil ID dari `umum.md` (`TOKOH_PRIA`, `POSISI_DUDUK_SILA`, `POSISI_BERDIRI`, `HP`, `UANG_RP100K`, `KONTRAKAN`, `LANTAI_UBIN`, `CAHAYA_KENYATAAN`, `CAHAYA_IMAJINASI`, `EFFECT_IMAJINASI`, `BUBBLE_THINKING`, `MEJA_RENDAH`, `AMPLOP_KEBUTUHAN`, `AMPLOP_TABUNGAN`, `AMPLOP_LAIN`, `KOTAK_TABUNGAN`, `LAPTOP_BELANJA`, `DOMPET_SEDERHANA`, `CATATAN_PENGELUARAN`, `GELAS_PEMAKAI`, `KALENDER`, `PULPEN`). Kutipan naskah, aksi, shot, dan timing yang ada dipertahankan. Keputusan terbuka tetap ditandai, terutama `AMPLOP_LAIN`, `CATATAN_PENGELUARAN`, `GELAS_PEMAKAI`, `POSISI_BERDIRI`, area minum/dapur, dan aset rak/lampu meja/tagihan/minuman.
- **Keputusan yang sudah terkunci dari riwayat:** karakter pria dewasa dengan ciri khas Indonesia, kaos polos, celana pendek ujung atas lutut, rambut agak panjang tidak melebihi leher; duduk di lantai dengan kaki kiri sila dan lutut kanan naik; tangan kanan sikut/fingers di kening kanan; wajah lurus agak lebih tinggi; HP mati di tangan kiri di pangkuan tokoh; lantai ubin putih, tembok belakang, tembok kanan ±30 cm, pintu kiri ±2 m, kontrakan tanpa jendela, cahaya siang + soft light/ambient; imajinasi/masa lalu cerah, transisi menghayal; uang 30 lembar Rp100.000, total 3 juta, tanpa koin; gelembung ikon baju/celana/komponen motor lalu silang merah dan hilang.
- **Keputusan yang sudah ada di scene:** duduk sila di lantai di samping meja rendah di scene-03/04/05, dengan meja rendah tetap sebagai permukaan; scene-06–09 sudah di tempat semula dengan meja di samping; HP mati plus laptop belanja di scene-03; dompet di scene-07; amplop di scene-03 lalu kotak di scene-04; dua gelas pembanding di scene-03; catatan pengeluaran di scene-08/09; aktivitas menyiapkan minuman sederhana di scene-09.
- **Keputusan yang masih terbuka:** "area meja minum/dapur kecil" di scene-09; warna baju/celana; penuaan; keterampilan/pengeluaran mendadak spesifik. Uang 30 lembar Rp100.000 total 3 juta tanpa koin sudah disetujui.

## Langkah Berikutnya

1. Audit ulang `scene-01.md`–`scene-09.md` terhadap naskah, `umum.md`, dan kontinuitas; pastikan setiap ID yang dipakai tersedia di indeks `umum.md` dan setiap perbedaan lokal eksplisit.
2. Selesaikan keputusan terbuka: timing `scene-01`/`scene-02`; `AMPLOP_LAIN`; status `CATATAN_PENGELUARAN` terhadap scene-05/08/09; pemilihan `GELAS_PEMAKAI`; detail dan posisi akhir `POSISI_BERDIRI`; area minum/dapur dan detail minuman; serta aset `rak`, `lampu meja`, tagihan, dan penuaan/warna baju bila relevan.
3. Perbaiki sisa inkonsistensi yang terbukti, bukan mengubah keputusan tanpa persetujuan; perbarui `umum.md` bila definisi berubah.
4. Sinkronkan `task.md` setelah audit dan keputusan.

## Aturan Penggunaan

1. Baca `task.md` sebelum melanjutkan pekerjaan pada konten.
2. Sinkronkan status, bukti/path, hambatan, dependensi, ringkasan operasional, satu task berikutnya, dan tanggal Asia/Jakarta setiap kali ada perubahan atau progres, serta sebelum pekerjaan diakhiri.
3. Jika riset atau naskah berubah, buka kembali hanya task dokumen turunan yang terdampak menjadi PERLU AUDIT.
4. Ikuti urutan dan kriteria pada skill manajemen-task-konten serta skill pemilik tahap; jangan membuat gerbang baru.
5. T05–T08 menyiapkan keputusan dan dokumen teks sesuai kebutuhan. Tidak ada kewajiban membuat atau menguji sampel audio, mendengarkan audio, mengaudit storyboard/animasi sebagai gerbang, atau memverifikasi ketersediaan aset sebelum produksi media.
6. Produksi media, editing, caption final, dan publikasi berada di luar peta task. Task.md hanya melacak pekerjaan dokumen dan keputusan.
7. T16 menyiapkan metadata dan teks caption bila diperlukan. Jangan mengklaim timing atau sinkronisasi media telah diperiksa hanya dari teks.
8. Jangan menandai task selesai hanya karena file ada; pastikan kriteria dokumen/keputusan task terpenuhi.

## Catatan sinkronisasi — 1 Januari 2027

- `task.md` dibuat sebagai peta kerja pertama untuk folder ini; belum ada file lama yang dihapus atau diganti.
- `scene-03.md`–`scene-09.md` ditambahkan sebagai draf arahan animasi; pada saat itu `umum.md`, `scene-01.md`, dan `scene-02.md` belum diubah.
- Status T04, T07, dan T08 mencerminkan naskah DRAF, keberadaan scene-01–09, dan perlunya audit kontinuitas.
- Sebagian konsistensi masih terbuka; scene-03–09 adalah draf dan harus dikonfirmasi sebelum final.
- **Keputusan dari scene-03/07 (1 Januari 2027):** duduk sila di lantai di samping meja rendah, dengan meja rendah tetap sebagai permukaan; HP mati plus laptop belanja di scene-03; dompet di scene-07; amplop di scene-03 lalu kotak di scene-04; dua gelas pembanding di scene-03; catatan pengeluaran di scene-08/09; aktivitas menyiapkan minuman sederhana di scene-09.
- **Format catatan:** kutipan naskah; lokasi SCxx/CAM_xx; masalah (tidak didukung/tidak nyambung/kontinuitas/timing); opsi (revisi naskah, revisi visual, pindah/pecah scene, ganjel); keputusan pengguna; file yang berubah; hasil audit.
- **Status:** keputusan di atas telah diterapkan pada naskah baris 30, `scene-02.md`, `scene-03.md`–`scene-05.md`, dan `umum.md`. T04/T07/T08 tetap sesuai tabel; aset lain masih terbuka.
- **Pembaruan variabel (1 Januari 2027):** `scene-01.md`–`scene-09.md` diperbarui memakai ID dari `umum.md`; kutipan naskah, aksi, shot, dan timing tetap ada. T08 tetap `SEDANG DIKERJAKAN` karena audit dan keputusan terbuka belum selesai.
