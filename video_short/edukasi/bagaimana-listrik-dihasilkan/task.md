# Peta Task Produksi — Bagaimana Listrik Dihasilkan

## Identitas Konten

- **Topik:** Bagaimana Listrik Dihasilkan
- **Kategori:** edukasi
- **Format:** YouTube Shorts mandiri
- **Folder:** video_short/edukasi/bagaimana-listrik-dihasilkan
- **Status keseluruhan:** TERTUNDA
- **Task berikutnya:** T02 — selesaikan putaran riset tambahan setelah draf, evaluasi temuan R-001/R-002, lalu sampaikan rekomendasi pengayaan atau pernyataan eksplisit bahwa tidak ada tambahan yang layak. Jangan mengubah naskah sebelum keputusan pengguna.
- **Task terhambat:** T02 (riset tambahan dan rekomendasi belum terdokumentasi); T04 (finalisasi menunggu keputusan T02); T05 (voice belum dipilih/disetujui); T06 (menunggu T04 dan T05); T07 (prompt per adegan belum lengkap); T08 (rencana gerak/audio per adegan belum lengkap); T16 (metadata belum memenuhi standar).
- **Dibuat:** 2026-12-27
- **Terakhir diperbarui:** 28 Desember 2026 (WIB)

## Brief Singkat

- **Tujuan video:** [isi]
- **Audiens:** [isi]
- **Sudut cerita:** [isi]
- **Satu pesan utama:** [isi]
- **Payoff yang harus diterima penonton:** [isi]
- **Batasan atau keputusan penting:** [isi]

## Daftar Task

Status hanya boleh menjadi **SELESAI** setelah hasil tugas diperiksa dan bukti penyelesaiannya dicatat. Keberadaan file saja tidak membuktikan tugas selesai.

| ID    | Task                                                  | Status                   | Artefak atau bukti |
| ----- | ----------------------------------------------------- | ------------------------ | ----------------- |
| `T00` | Persiapan folder dan task.md                          | **SELESAI**              | Struktur folder dan task.md tersedia. |
| `T01` | Brief, audiens, dan sudut cerita                      | **SELESAI**              | kerangka.md memuat topik, format, audiens umum, pesan utama, alasan menonton, target durasi, dan batasan. |
| `T02` | Riset dan verifikasi fakta                            | **PERLU AUDIT**          | riset-sumber.md memuat 8 klaim K1–K8 dari 5 sumber resmi EIA/DOE. Namun isinya hanya mencatat riset awal; putaran riset tambahan setelah draf, sinkronisasi temuan dari gudang-riset.md, dan rekomendasi pengayaan/keputusan pengguna belum tercatat di riset-sumber.md. |
| `T03` | Kerangka cerita                                       | **SELESAI**              | kerangka.md — 7 bagian mengikuti 6 paragraf narasi; urutan dan klaim utama selaras dengan draf serta riset awal. |
| `T04` | Naskah master                                         | **TERTUNDA**             | naskah.md — 144 kata, format Naskah Berstruktur, tanpa elipsis dan CTA lisan. Audit struktur/bahasa sementara baik, tetapi status final menunggu putaran tambahan T02, rekomendasi pengayaan, keputusan pengguna, dan audit final skill naskah. |
| `T05` | Konsep audio dan keputusan voice                      | **TERTUNDA**             | konsep-audio.md — shortlist 5 kandidat cocok dengan atribut katalog referensi-voice.md; voice utama, provider/model, dan persetujuan pengguna belum ditetapkan. |
| `T06` | Naskah TTS per provider                               | **TERTUNDA**             | generate-aistudio.md dan generate-elevenlabs.md — teks ucapan cocok persis dengan naskah master setelah label dihapus; format blok provider benar. Belum dapat dianggap siap karena T04 belum final dan T05 belum disetujui. |
| `T07` | Arahan visual per adegan                              | **GAGAL**                 | arahan-video.md — tujuh adegan dan seluruh kutipan cocok persis dengan narasi; batas fakta visual baik. Namun belum ada prompt gambar/keyframe dan prompt video yang dapat dijalankan untuk tiap adegan sebagaimana diwajibkan skill arahan-video. Status audit internal juga masih BELUM DIAUDIT. |
| `T08` | Arahan animasi dan audio pendukung                    | **GAGAL**                 | arahan-animasi.md — prinsip gerak dan audio umum tersedia, tetapi belum ada arahan gerak, musik, ambience, SFX, timing, dan mixing yang dipetakan per adegan. Skill arahan-animasi yang terdaftar hanya menyebut video panjang, padahal alur Shorts juga mewajibkan skill ini; cakupan aturannya perlu diselaraskan. |
| `T09` | Audit kesiapan sebelum generate                       | **TERTUNDA**              | Audit 28 Desember 2026 — T02 belum menyelesaikan putaran tambahan; T04/T05/T06 tertunda; T07/T08 gagal; T16 gagal. Generate belum boleh dimulai. |
| `T10` | Generate audio voice-over                             | **BELUM DIVERIFIKASI**    | Output generate audio; status hanya berdasarkan konfirmasi pengguna, tanpa membuka atau memutar file. |
| `T11` | Tidak digunakan: pemeriksaan audio                    | **TIDAK BERLAKU**         | Di luar cakupan Kilo Code; tidak membuka atau memutar audio. |
| `T12` | Generate visual dan animasi                           | **BELUM DIVERIFIKASI**    | Output generate visual; status hanya berdasarkan konfirmasi pengguna, tanpa membuka atau melihat media. |
| `T13` | Penyiapan teks subtitle/caption                       | **BELUM DIVERIFIKASI**    | Subtitle sebagai teks; periksa kata/ejaan terhadap naskah atau TTS saja, tanpa validasi audio/video. Caption belum tersedia pada metadata; status T13 tidak diubah dalam audit ini. |
| `T14` | Editing dan perakitan video                           | **BELUM DIVERIFIKASI**    | Status output editing hanya berdasarkan konfirmasi pengguna; Kilo tidak memutar video. |
| `T15` | Tidak digunakan: pemeriksaan video                    | **TIDAK BERLAKU**         | Di luar cakupan Kilo Code; tidak membuka atau menonton video. |
| `T16` | Metadata publikasi                                    | **GAGAL**                 | metadata-publikasi.md — judul/deskripsi masih DRAFT; 10 Tag YouTube berupa kata kunci generik, bukan variasi ejaan yang memang diperlukan menurut aturan opsional; playlist belum dipilih padahal daftar-playlist.md menyediakan Edukasi. Skill metadata sendiri masih bertentangan tentang wajib/opsionalnya kolom Tag. Caption belum tersedia dan tetap perlu diselesaikan melalui T13. |
| `T17` | Publikasi dan pencatatan                              | **BELUM DIMULAI**         | URL publikasi; tanggal unggah. |
| `T18` | Evaluasi performa dan pembelajaran                    | **BELUM DIMULAI**         | Data analitik; catatan-revisi.md. |
| `T19` | Strategi respons penonton (Like, Subscribe, Komentar) | **SELESAI**               | task.md T19 — alasan Like/Subscribe dan pertanyaan komentar tersemat relevan dengan materi; tanpa CTA lisan paksa atau engagement bait. |

## Strategi Respons Penonton (T19)

Lengkapi setelah T04 (naskah master) final dan sebelum T09 (audit pra-generate). Strategi ini harus sesuai isi video dan janji channel. Jangan memaksakan CTA lisan; pertanyaan komentar dapat ditempatkan sebagai komentar tersemat.

- **Alasan penonton memberi Like:** Penonton menerima wawasan baru tentang bagaimana listrik dihasilkan dari sumber energi berbeda, serta penjelasan yang menjadikan proses teknik yang biasanya tidak terlihat lebih mudah dipahami. Nilai ini berasal langsung dari isi video, bukan permintaan interaksi.
- **Alasan penonton Subscribe:** Janji channel menyediakan penjelasan konsep sains dan teknologi dalam bahasa mudah dipahami, secara konsisten, tanpa janji seri atau jadwal yang belum dapat dipenuhi.
- **Pemicu komentar:** Pertanyaan diskusi yang relevan: "Sumber listrik mana yang paling menarik menurut Anda: uap, air, angin, atau panel surya?" Pertanyaan ini tumbuh dari isi video dan mengundang pendapat/pengalaman. Dipasang sebagai komentar tersemat agar tidak memotong alur narasi.
- **Penempatan:** Komentar tersemat. Tidak ada CTA lisan untuk like, subscribe, atau komentar dalam narasi. Payoff tetap menjadi penutup utama.
- **Batasan:** tidak memakai CTA paksa, engagement bait, kontroversi palsu, pertanyaan generik, atau iming-iming hadiah untuk interaksi. Tidak janjikan peningkatan like, subscriber, atau komentar.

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

- **Penghambat saat ini:** T02 (putaran riset tambahan dan rekomendasi belum selesai); T04 menunggu T02; T05 menunggu pemilihan voice; T06 menunggu T04/T05; T07 perlu melengkapi prompt gambar/video per adegan; T08 perlu menyusun arahan gerak/audio per adegan dan menyelaraskan cakupan skill untuk Shorts; T16 perlu menyelaraskan aturan Tag YouTube yang saling bertentangan, memilih playlist dan judul/deskripsi final, serta menyiapkan caption melalui T13.
- **Keputusan yang ditunggu:** Rekomendasi pengayaan hasil putaran riset tambahan; pilihan dan persetujuan voice narator. Jangan menganggap shortlist sebagai persetujuan.
- **Lokasi aset produksi lokal:** [belum ditentukan]
- **Catatan perubahan:** Audit dokumen 28 Desember 2026. Riset awal K1–K8 dari lima sumber resmi EIA/DOE secara prinsip mendukung klaim naskah dan tidak mencampur statistik kelistrikan AS dengan kondisi Indonesia. Namun riset-sumber.md belum menunjukkan putaran riset tambahan setelah draf. gudang-riset.md menyimpan R-001/R-002 beserta temuan potensial (antara lain generator mengubah energi mekanik, magnet diam tidak menginduksi arus tanpa perubahan/gerakan relatif, serta komponen rotor/stator), tetapi hasil yang relevan belum disinkronkan dan direkomendasikan pada riset-sumber.md. Naskah 144 kata cocok dengan kerangka dan estimasi storyboard 70 detik; teks narasi pada master, AI Studio, ElevenLabs, dan kutipan storyboard cocok setelah label fungsi dihapus. Naskah belum boleh disebut final karena gerbang T02 belum selesai. Konsep audio memuat lima kandidat yang sesuai katalog, tetapi voice belum dipilih/disetujui; akibatnya T05/T06 tertunda. Arahan video memiliki cakupan adegan dan batas fakta yang baik, tetapi gagal kelengkapan prompt per adegan. Arahan animasi/audio masih berupa prinsip umum, belum menjadi rencana per adegan yang dapat dijalankan. Metadata masih DRAFT; tag generik tidak cocok dengan aturan tag opsional, tetapi skill metadata juga memiliki konflik internal antara ketentuan tag wajib dan opsional. Playlist Edukasi tersedia tetapi belum dipilih, dan caption belum dibuat. T19 tetap SELESAI. Tidak ada media audio/visual yang diperiksa atau dihasilkan; status T10–T15 tidak diubah oleh audit ini. Tidak ada file konten selain task.md yang diubah.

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

> Status task disinkronkan setelah audit dokumen pada 28 Desember 2026 (WIB). Status file konten lain tidak diubah.
