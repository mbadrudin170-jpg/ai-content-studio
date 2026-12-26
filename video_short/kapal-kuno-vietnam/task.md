# Peta Task Produksi — Kapal Kuno Vietnam

## Identitas Konten

- **Topik:** Kapal Kuno Vietnam
- **Kategori:** BELUM DITETAPKAN — folder topik saat ini berada langsung di video_short/
- **Format:** YouTube Shorts mandiri
- **Folder:** video_short/kapal-kuno-vietnam
- **Status keseluruhan:** BELUM SIAP PRODUKSI
- **Task berikutnya:** T01 — Brief, audiens, dan sudut cerita
- **Dibuat:** 2026-12-27
- **Terakhir diperbarui:** 2026-12-27

## Brief Singkat

- **Tujuan video:** Mengungkapkan temuan kapal kuno usia hampir 2.000 tahun di Bac Ninh, Vietnam, sebagai bukti teknik bangun kapal canggih abad ke-2–3 M, tanpa menambahkan klaim di luar bukti riset.
- **Audiens:** Penonton yang tertarik sejarah, arkeologi, dan warisan bahtera Asia Tenggara; umur dewasa muda, suka konten edukasi singkat dan fakta unik.
- **Sudut cerita:** Kapal double-hulled (pontoon) yang ditemukan oleh warga lokal di alas kolam ikan pedalaman Delta Sungai Merah — bukan di pantai, bukan kapal tempur — dengan teknik mortise-and-tenon tanpa besi.
- **Satu pesan utama:** Ribuan tahun lalu, masyarakat di Delta Sungai Merah sudah memahami teknik bangun kapal canggih yang kini layak diajukan sebagai warisan dunia.
- **Payoff yang harus diterima penonton:** Penonton paham bahwa sejarah laut dan sungai Asia kaya lebih dari yang biasa dibayangkan, dan temuan ini masih dalam proses verifikasi lanjutan.
- **Batasan atau keputusan penting:** Klaim "dirancang untuk transportasi barang, bukan kapal tempur" bertentangan dengan sumber riset (fungsi belum dipastikan, kemungkinan upacara/agama) — jangan gunakan di naskah. Klaim "tanpa besi" belum terverifikasi (tidak ada sumber eksplisit) — jangan sampaikan sebagai fakta. Tidak ada CTA paksa. Maksimal 55–60 detik sesuai kerangka.md.

## Daftar Task

Status hanya boleh menjadi **SELESAI** setelah hasil tugas diperiksa dan bukti penyelesaiannya dicatat. Keberadaan file saja tidak membuktikan tugas selesai.

| ID    | Task                                                  | Status                 | Artefak atau bukti                                                                                                                                                                                                                                                                             |
| ----- | ----------------------------------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `T00` | Persiapan folder dan task.md                          | **SELESAI**            | task.md                                                                                                                                                                                                                                                                                        |
| `T01` | Brief, audiens, dan sudut cerita                      | **SELESAI**            | task.md — brief terisi: tujuan, audiens, sudut cerita, pesan utama, payoff, dan batasan/keputusan penting.                                                                                                                                                                                      |
| `T02` | Riset dan verifikasi fakta                            | **SELESAI**            | riset-sumber.md — 7 klaim hilang dari naskah.md ditambahkan ke tabel dengan status dan bukti: double-hulled/pontoon (Terverifikasi, VietnamPlus/DTiNews), tanpa besi (Belum terverifikasi — tidak ada sumber eksplisit), kolam ikan/warga lokal (Terverifikasi, DTiNews), pedalaman Delta Sungai Merah (Terverifikasi dengan konteks, VietnamPlus/DTiNews), Dong Son (Terverifikasi, VietnamPlus/DTiNews/Tuoi Tre), Luy Lau (Terverifikasi dengan konteks, VietnamPlus/VietnamNet), transportasi bukan kapal tempur (Bertentangan — Tuoi Tre/DTiNews sebutkan fungsi belum dipastikan/kemungkinan upacara). Sumber: 5 sumber dibuka via webfetch (DIBACA PENUH) + Vietnam.vn. |
| `T03` | Kerangka cerita                                       | **LULUS**              | kerangka.md — 5 bagian sesuai naskah.md, total 55 detik, sumber klaim tercantum.                                                                                                                                                                                                               |
| `T04` | Naskah master                                         | **PERLU AUDIT**    | naskah.md — riset-sumber.md sudah diperbarui (7 klaim ditambahkan), tetapi ada klaim bertentangan ("transportasi barang, bukan kapal tempur" ditandai Bertentangan karena sumber sebutkan fungsi belum dipastikan/kemungkinan upacara) dan klaim Belum terverifikasi ("tanpa besi"). Perlu keputusan apakah naskah.md disesuaikan dengan bukti riset.                                                                                                                 |
| `T05` | Konsep audio dan keputusan voice                      | **PERLU AUDIT**        | konsep-audio.md — telah dibuat (BELUM DIISI), voice belum dipilih/disetujui.                                                                                                                                                                                                                   |
| `T06` | Naskah TTS per provider                               | **GAGAL**              | generate-aistudio.md Text tidak sesuai naskah.md (mengabaikan 4 klaim penting dan mengubah urutan). generate-elevenlabs.md menggunakan tag `[voice: ...]` yang tidak ada di tag_elevenLabs.md. Keduanya tidak identik dengan naskah.md.                                                        |
| `T07` | Arahan visual per adegan                              | **GAGAL**              | arahan-video.md — kutipan Bagian 3, 4, 5 tidak disalin persis dari naskah.md (parafrase/penggabung/omisi). Melanggar aturan sinkronisasi kutipan persis.                                                                                                                                       |
| `T08` | Arahan animasi dan audio pendukung                    | **LULUS**              | arahan-animasi.md — musik, ambience, SFX, sinkronisasi, mixing konsisten; tidak menduplikasi arahan-video.md.                                                                                                                                                                                  |
| `T09` | Audit kesiapan sebelum generate                       | **BELUM DIMULAI**      | /audit-konten                                                                                                                                                                                                                                                                                  |
| `T10` | Generate audio voice-over                             | **BELUM DIVERIFIKASI** | aset audio lokal                                                                                                                                                                                                                                                                               |
| `T11` | Pemeriksaan hasil audio                               | **BELUM DIVERIFIKASI** | audio final lokal                                                                                                                                                                                                                                                                              |
| `T12` | Generate visual dan animasi                           | **BELUM DIVERIFIKASI** | aset visual lokal                                                                                                                                                                                                                                                                              |
| `T13` | Subtitle dan caption tersinkron                       | **BELUM DIVERIFIKASI** | subtitle.srt lokal; caption video                                                                                                                                                                                                                                                              |
| `T14` | Editing dan perakitan video                           | **BELUM DIVERIFIKASI** | proyek editing lokal                                                                                                                                                                                                                                                                           |
| `T15` | Pemeriksaan akhir video                               | **BELUM DIMULAI**      | video final lokal                                                                                                                                                                                                                                                                              |
| `T16` | Metadata publikasi                                    | **GAGAL**              | metadata-publikasi.md — kategori "Sejarah / Arkeologi" bukan daftar resmi YouTube, hanya 6 tag (wajib 10), deskripsi tanpa blok hashtag 3–5.                                                                                                                                                   |
| `T17` | Publikasi dan pencatatan                              | **BELUM DIMULAI**      | URL publikasi; tanggal unggah                                                                                                                                                                                                                                                                  |
| `T18` | Evaluasi performa dan pembelajaran                    | **BELUM DIMULAI**      | data analitik; catatan-revisi.md                                                                                                                                                                                                                                                               |
| `T19` | Strategi respons penonton (Like, Subscribe, Komentar) | **BELUM DIMULAI**      | task.md — Strategi Respons Penonton                                                                                                                                                                                                                                                            |

## Strategi Respons Penonton (T19)

Lengkapi setelah T04 (naskah master) final dan sebelum T09 (audit pra-generate). Strategi ini harus sesuai isi video dan janji channel. Jangan memaksakan CTA lisan; pertanyaan komentar dapat ditempatkan sebagai komentar tersemat.

- **Alasan penonton memberi Like:** [nilai, wawasan, penjelasan, pengalaman, atau emosi yang benar-benar diterima]
- **Alasan penonton Subscribe:** [janji channel dan jenis nilai konsisten yang realistis untuk diberikan]
- **Pemicu komentar:** [pertanyaan diskusi yang relevan / TIDAK DIPERLUKAN + alasan]
- **Penempatan:** [tertanam alami dalam cerita / komentar tersemat / CTA ringan bila benar-benar perlu]
- **Batasan:** tidak memakai CTA paksa, engagement bait, kontroversi palsu, pertanyaan generik, atau iming-iming hadiah untuk interaksi.

## Aturan Status

- **BELUM DIMULAI:** pekerjaan belum dimulai atau artefak wajib belum tersedia.
- **SEDANG DIKERJAKAN:** pekerjaan sedang berjalan.
- **PERLU AUDIT:** file/hasil sudah ada tetapi belum diperiksa terhadap kriteria tugas.
- **GAGAL:** hasil sudah diperiksa tetapi belum memenuhi kriteria; tulis masalahnya.
- **TERTUNDA:** tidak dapat dilanjutkan karena dependensi, konflik, atau keputusan yang belum ada.
- **BELUM DIVERIFIKASI:** hasil mungkin ada di luar repository, tetapi belum dapat diperiksa.
- **SELESAI:** kriteria tugas terpenuhi dan bukti dicatat.
- **TIDAK BERLAKU:** tugas memang tidak dibutuhkan; wajib tulis alasan.

## Catatan Progres

- **Penghambat saat ini:** [tidak ada / jelaskan]
- **Keputusan yang ditunggu:** [tidak ada / jelaskan]
- **Lokasi aset produksi lokal:** [path folder output di luar repository]
- **Catatan perubahan:** [tambahkan perubahan penting yang memengaruhi task]

## Aturan Penggunaan

1. Kerjakan task mengikuti urutan dan dependensi pada skill `manajemen-task-konten`.
2. Perbarui status dan bukti setelah setiap tahap selesai; jangan mencentang selesai hanya karena file sudah dibuat.
3. Jika file sumber berubah, tandai task turunan yang terdampak sebagai **PERLU AUDIT** dan ulangi pemeriksaan yang diwajibkan.
4. Semua audio, gambar, animasi, subtitle hasil produksi, proyek editing, dan video final disimpan di luar repository. File ini hanya melacak status serta lokasi/bukti hasilnya.
5. Jalankan `/audit-konten` sebelum generate. Status audit **LULUS** wajib dicatat pada T09.
6. Subtitle disusun dan diselaraskan dengan audio final yang telah disetujui, bukan disalin mentah dari `naskah.md` tanpa mendengar hasil audio.
7. Draft `metadata-publikasi.md` perlu tersedia saat audit pra-generate, lalu periksa kembali setelah video final.
8. Jangan menganggap task publikasi selesai sebelum URL dan tanggal publikasi benar-benar tersedia.
9. Selesaikan T19 setelah T04 final dan sebelum T09; jaga strategi respons tetap alami dan jangan memasukkan CTA lisan secara otomatis.

> Status awal dibuat dari inventaris file repository pada 27 Desember 2026. File yang sudah ada ditandai PERLU AUDIT; aset lokal yang tidak diperiksa ditandai BELUM DIVERIFIKASI.
