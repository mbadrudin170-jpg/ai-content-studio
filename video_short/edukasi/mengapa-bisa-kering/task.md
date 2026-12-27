# Peta Task Produksi — Mengapa Bisa Kering

## Identitas Konten

- **Topik:** Mengapa Bisa Kering
- **Kategori:** edukasi
- **Format:** YouTube Shorts mandiri
- **Folder:** video_short/edukasi/mengapa-bisa-kering
- **Status keseluruhan:** TERHAMBAT — T02 riset GAGAL (riset-sumber.md belum tersedia, klaim inti belum didukung), format naskah Shorts belum sesuai skill, dan artefak wajib banyak yang BELUM DIISI / BELUM TERSEDIA
- **Task berikutnya:** T02 — Susun riset-sumber.md berdasarkan sumber yang sudah ada di gudang-riset.md, verifikasi klaim inti naskah (pohon menahan air, air hujan lari ke laut tanpa pohon/tempat penampung), lalu ajukan koreksi klaim yang tidak didukung
- **Task terhambat:** T02 (riset-sumber.md belum tersedia dan klaim inti belum terverifikasi), T03 (kerangka.md belum tersedia, menunggu T02 dan revisi naskah), T04 (format naskah salah: Peta Struktur Cerita + Naskah TTS bukan Naskah Berstruktur; klaim faktual belum didukung), T05 (konsep-audio.md BELUM DIISI, voice belum dipilih), T06 (kedua file TTS 0 byte / BELUM DIISI), T07 (arahan-video.md BELUM DIISI), T08 (arahan-animasi.md BELUM DIISI), T09 (audit pra-generate GAGAL), T16 (metadata-publikasi.md BELUM TERSEDIA), T19 (strategi respons penonton belum diisi)
- **Dibuat:** 2026-12-27
- **Terakhir diperbarui:** 2026-12-27 (Asia/Jakarta)

## Brief Singkat

- **Tujuan video:** Menjelaskan mengapa tanah dan sumur tetap kering meski air dikembalikan ke tanah, dan mengedukasi penonton tentang siklus air, infiltrasi, serta peran pohon dan tempat penampung air dalam menyimpan air.
- **Audiens:** Penonton umum di YouTube Shorts, usia remaja ke atas, yang peduli dengan lingkungan, air, dan kehidupan sehari-hari.
- **Sudut cerita:** Paradoks air yang dikembalikan ke tanah tetapi sumur tetap kering — fokus pada ketersediaan, kelayakan, dan lokasi air, bukan keberadaan air itu sendiri.
- **Satu pesan utama:** Air tidak hilang, tapi belum segera bisa dipakai lagi; pohon dan tempat penampung air membantu menyimpan air untuk masa depan.
- **Payoff yang harus diterima penonton:** Kekeringan bukan artinya air tidak ada sama sekali, melainkan air tidak cukup, tidak bisa dipakai, atau tidak ada di tempat yang tepat saat dibutuhkan.
- **Batasan atau keputusan penting:** Format YouTube Shorts (maksimal 3 menit/180 detik), hook 0–3 detik, satu pesan utama, tanpa klaim yang melampaui bukti riset, tanpa CTA paksa.

## Daftar Task

Status hanya boleh menjadi **SELESAI** setelah hasil tugas diperiksa dan bukti penyelesaiannya dicatat. Keberadaan file saja tidak membuktikan tugas selesai.

| ID    | Task                                                  | Status                 | Artefak atau bukti                                                                                                       |
| ----- | ----------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `T00` | Persiapan folder dan task.md                          | **SELESAI**            | task.md                                                                                                                  |
| `T01` | Brief, audiens, dan sudut cerita                      | **SELESAI**            | task.md — brief, audiens, sudut cerita, satu pesan utama, payoff, dan batasan sudah tercatat lengkap                      |
| `T02` | Riset dan verifikasi fakta                            | **GAGAL**              | riset-sumber.md BELUM TERSEDIA (hanya gudang-riset.md sebagai tambahan). Sumber FAO + AHDB dibaca lengkap di gudang-riset.md tapi belum tersusun dalam riset-sumber.md standar. Websearch+webfetch menemukan sumber pendukung: Gramedia Literasi (mengutip KLHK) — "Pohon dan hutan tropis berfungsi sebagai spons alami bumi... pohon menyerap air hujan saat musim basah dan menyimpannya di dalam tanah sebagai cadangan air tanah (akuifer)" dan "Tanpa tutupan vegetasi: Air hujan langsung mengalir sebagai air permukaan (runoff) menuju laut tanpa sempat meresap ke dalam tanah." Kedua klaim inti naskah (pohon menahan air; air hujan lari ke laut tanpa pohon/tempat penampung) didukung sumber ini, tetapi riset-sumber.md belum tersusun. Detail lihat laporan audit Tahap 1. |
| `T03` | Kerangka cerita                                       | **BELUM TERSEDIA**     | kerangka.md tidak ditemukan                                                                                              |
| `T04` | Naskah master                                         | **GAGAL**              | naskah.md — format video panjang legacy (`Peta Struktur Cerita` + `Naskah TTS`), bukan `Naskah Berstruktur` dengan label fungsi Shorts. Klaim faktual inti belum didukung riset (T02 GAGAL). Aspek narasi, bahasa, tanda baca, dan suara telah diaudit secara independen (lihat laporan audit Tahap 2). |
| `T05` | Konsep audio dan keputusan voice                      | **BELUM DIISI**        | konsep-audio.md tersedia tetapi Status BELUM DIISI; voice belum dipilih/disetujui                                        |
| `T06` | Naskah TTS per provider                               | **BELUM DIISI**        | generate-aistudio.md dan generate-elevenlabs.md tersedia tetapi 0 byte (kosong)                                          |
| `T07` | Arahan visual per adegan                              | **BELUM DIISI**        | generate-video/arahan-video.md tersedia tetapi Status BELUM DIISI, hanya heading kosong                                  |
| `T08` | Arahan animasi dan audio pendukung                    | **BELUM DIISI**        | generate-video/arahan-animisi.md tersedia tetapi Status BELUM DIISI, hanya heading kosong                                |
| `T09` | Audit kesiapan sebelum generate                       | **GAGAL**              | /audit-konten — T02 riset GAGAL; T04 format GAGAL; T03/T05/T06/T07/T08/T16 BELUM DIISI/BELUM TERSEDIA; audit pra-generate tidak lulus |
| `T10` | Generate audio voice-over                             | **BELUM DIVERIFIKASI** | Output generate audio; status hanya berdasarkan konfirmasi pengguna, tanpa membuka atau memutar file                     |
| `T11` | Tidak digunakan: pemeriksaan audio                    | **TIDAK BERLAKU**      | Di luar cakupan Kilo Code; tidak membuka atau memutar audio                                                              |
| `T12` | Generate visual dan animasi                           | **BELUM DIVERIFIKASI** | Output generate visual; status hanya berdasarkan konfirmasi pengguna, tanpa membuka atau melihat media                   |
| `T13` | Penyiapan teks subtitle/caption                       | **BELUM DIVERIFIKASI** | Subtitle sebagai teks; periksa kata/ejaan terhadap naskah atau TTS saja, tanpa validasi audio/video                      |
| `T14` | Editing dan perakitan video                           | **BELUM DIVERIFIKASI** | Status output editing hanya berdasarkan konfirmasi pengguna; Kilo tidak memutar video                                    |
| `T15` | Tidak digunakan: pemeriksaan video                    | **TIDAK BERLAKU**      | Di luar cakupan Kilo Code; tidak membuka atau menonton video                                                             |
| `T16` | Metadata publikasi                                    | **BELUM TERSEDIA**     | metadata-publikasi.md tidak ditemukan                                                                                    |
| `T17` | Publikasi dan pencatatan                              | **BELUM DIMULAI**      | URL publikasi; tanggal unggah                                                                                            |
| `T18` | Evaluasi performa dan pembelajaran                    | **BELUM DIMULAI**      | data analitik; catatan-revisi.md                                                                                         |
| `T19` | Strategi respons penonton (Like, Subscribe, Komentar) | **BELUM DIISI**        | Bagian T19 sudah ada di task.md tetapi semua field masih dalam kurung kosong `[...]`, belum diisi                        |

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
- **BELUM DIVERIFIKASI:** status hasil media di luar repository belum dikonfirmasi pengguna; Kilo tidak membuka atau memeriksa berkas media.
- **SELESAI:** kriteria tugas terpenuhi dan bukti dicatat.
- **TIDAK BERLAKU:** tugas memang tidak dibutuhkan; wajib tulis alasan.

## Catatan Progres

- **Penghambat saat ini:** T02 GAGAL karena `riset-sumber.md` belum tersedia (file wajib untuk Shorts faktual, tidak boleh dibuat oleh Kilo per Section 4.2, hanya dapat dilaporkan). Klaim inti naskah sekarang DIDUKUNG oleh sumber eksternal yang ditemukan via websearch+webfetch (Gramedia Literasi mengutip KLHK: pohon sebagai spons alami menyimpan air hujan di tanah; tanpa vegetasi air hujan langsung runoff ke laut), tetapi belum tersusun dalam `riset-sumber.md`. T04 GAGAL karena format naskah masih memakai format video panjang legacy (`Peta Struktur Cerita` + `Naskah TTS`) bukan `Naskah Berstruktur` Shorts (perubahan struktur membutuhkan keputusan pengguna). T03, T05, T06, T07, T08, T16, T19 masih BELUM DIISI / BELUM TERSEDIA. T09 GAGAL.
- **Keputusan yang ditunggu:** (1) Pengguna membuat `riset-sumber.md` dan menyusun matriks klaim berdasarkan sumber yang sudah ditemukan (Gramedia/KLHK, FAO, AHDB); (2) Pengguna menyetujui revisi `naskah.md` ke format `Naskah Berstruktur` Shorts; (3) Pengguna memilih voice via `konsep-audio.md` dan `referensi-voice.md`.
- **Lokasi aset produksi lokal:** [belum dicatat]
- **Catatan perubahan:** 2026-12-27 (Asia/Jakarta) — Audit `/audit-konten` selesai dan riset eksternal dilakukan. Lima artefak awal sudah tersedia (kedua file TTS 0 byte, arahan video/animasi hanya heading, konsep-audio BELUM DIISI). `riset-sumber.md`, `kerangka.md`, dan `metadata-publikasi.md` belum tersedia. T01 SELESAI. Dua klaim inti naskah sekarang didukung sumber eksternal tetapi belum tersusun dalam `riset-sumber.md`.

## Aturan Penggunaan

1. Kerjakan task mengikuti urutan dan dependensi pada skill `manajemen-task-konten`.
2. Perbarui status dan bukti setelah setiap tahap selesai; jangan mencentang selesai hanya karena file sudah dibuat.
3. Jika file sumber berubah, tandai task turunan yang terdampak sebagai **PERLU AUDIT** dan ulangi pemeriksaan yang diwajibkan.
4. Semua audio, gambar, animasi, subtitle hasil produksi, proyek editing, dan video final disimpan di luar repository. File ini hanya melacak status serta lokasi/bukti hasilnya.
5. Jalankan `/audit-konten` sebelum generate. Status audit **LULUS** wajib dicatat pada T09.
6. Kilo hanya menyiapkan atau memeriksa teks subtitle/caption terhadap `naskah.md` atau teks TTS. Kilo tidak mendengar audio, memeriksa video, atau menyatakan timing/sinkronisasi media sudah benar.
7. Draft `metadata-publikasi.md` perlu tersedia saat audit pra-generate. Pembaruan setelah produksi hanya berdasarkan informasi final yang diberikan pengguna; Kilo tidak menonton video.
8. Jangan menganggap task publikasi selesai sebelum URL dan tanggal publikasi benar-benar tersedia.
9. Selesaikan T19 setelah T04 final dan sebelum T09; jaga strategi respons tetap alami dan jangan memasukkan CTA lisan secara otomatis.
10. T11 dan T15 selalu `TIDAK BERLAKU` untuk alur Kilo. T10, T12, dan T14 hanya diperbarui berdasarkan konfirmasi pengguna; T13 hanya mencakup teks subtitle/caption.

> Status awal dibuat dari inventaris file repository pada 27 Desember 2026. File yang sudah ada ditandai PERLU AUDIT; aset lokal yang tidak diperiksa ditandai BELUM DIVERIFIKASI.
