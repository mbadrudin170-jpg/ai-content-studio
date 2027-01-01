---
name: manajemen-task-konten
description: Mengatur peta task konten YouTube Shorts dengan ID T00–T08 dan T16, dependensi, bukti, status, serta sinkronisasi progres. Mengatur riset, penulisan, audit dokumen pra-produksi, dan evaluasi Analytics; produksi media, editing, caption, serta publikasi berada di luar peta task.
metadata:
  scope: video-production
  category: workflow
---

# Manajemen Task Konten Video

## Tujuan

Menjadikan setiap konten memiliki satu file `task.md` yang berfungsi sebagai peta jalan kerja dan daftar pemeriksaan SOP. File ini menunjukkan pekerjaan yang harus dilakukan, alasan pekerjaan diperlukan, urutan dan ketergantungannya, bukti penyelesaian, hambatan, serta langkah berikutnya. Skill ini mengatur progres; kualitas teknis setiap pekerjaan tetap mengikuti skill produksi yang menjadi pemilik tahap tersebut.

## Panduan cepat

| ID | Fokus | Keluaran utama | Catatan |
| --- | --- | --- | --- |
| T00 | Persiapan folder dan task | `task.md` dan status awal | Jangan mengarang identitas. |
| T01 | Brief, audiens, dan sudut cerita | brief/kerangka | Periksa `daftar-playlist.md` lebih dulu. |
| T02 | Riset awal dan tambahan | `riset-sumber.md` | T02 diulang setelah draf T04. |
| T03 | Kerangka cerita | `kerangka.md` | Satu pesan utama. |
| T04 | Draf, rekomendasi, dan audit naskah | `naskah.md` dengan `NASKAH_FINAL` | Final hanya setelah keputusan dan audit. |
| T05 | Konsep audio dan keputusan voice | `konsep-audio.md` | Keputusan voice wajib disetujui. |
| T06 | Penyiapan input TTS | input TTS provider | Mengikuti naskah final. |
| T07 | Penyusunan storyboard | storyboard tertulis | Visual, bukan naskah. |
| T08 | Penyusunan arahan animasi/audio | arahan animasi/audio | Pelengkap storyboard. |
| T16 | Metadata publikasi | `metadata-publikasi.md` | Bila diperlukan; publikasi di luar peta task. |

Urutan utama: T00 → T01 → T02 → T03 → T04. Setelah draf T04 tersedia, T02 diulang; finalisasi T04 mengikuti keputusan pengguna. T04 final menjadi dasar T05–T08 dan T16.

## Format dan status

Setiap folder topik memiliki satu `task.md` dengan identitas, brief, task yang relevan dari peta kanonis, status, bukti, dependensi, hambatan, dan catatan progres. Template Shorts ada di `video_short/<kategori>/<slug-topik>/task.md`. Jangan memindahkan folder konten lama demi menyeragamkan path.

Gunakan status: `BELUM DIMULAI`, `SEDANG DIKERJAKAN`, `PERLU AUDIT`, `GAGAL`, `TERTUNDA`, `SELESAI`, dan `TIDAK BERLAKU`. Status PERLU AUDIT digunakan untuk riset, naskah, kerangka, dan metadata. Peta task ini mengelola dokumen dan keputusan; produksi media berada di luar peta task.

## Sinkronisasi wajib setiap kali ada pekerjaan

`task.md` adalah peta progres aktif untuk satu konten, bukan checklist yang hanya diperbarui saat pengguna meminta. Setiap pekerjaan yang menyentuh folder konten wajib membaca dan menyinkronkan `task.md` terkait.

### Pemicu sinkronisasi

- Sebelum melanjutkan pekerjaan pada konten: baca `task.md` dan cocokkan statusnya dengan artefak serta bukti terbaru.
- Setelah membuat, mengubah, menghapus, atau memindahkan artefak produksi.
- Setelah audit, revisi, generate/editing yang dilaporkan pengguna, publikasi, evaluasi Analytics, atau perubahan keputusan/brief.
- Saat menemukan kegagalan, ketidaksesuaian, file hilang, konflik, dependensi, atau keputusan yang menghambat.
- Sebelum mengakhiri setiap pekerjaan pada konten: pastikan seluruh `task.md` yang terdampak sudah diperbarui, meskipun pengguna tidak meminta pembaruan task secara terpisah.

### Prosedur sinkronisasi

1. Baca `task.md` lengkap sebelum bekerja. Jangan mengandalkan ringkasan percakapan atau status lama.
2. Perbarui baris setiap task yang terdampak: status, artefak/path bukti, hasil pemeriksaan, alasan gagal/tertunda, dan dependensi yang berubah. Pertahankan status task yang tidak terdampak.
3. Jika sumber berubah, buka kembali status task turunan yang benar-benar terdampak menjadi `PERLU AUDIT`; bila pekerjaan belum dapat dimulai karena dependensi gagal atau keputusan belum ada, gunakan `TERTUNDA` dan tulis penyebabnya. Jangan mengubah `GAGAL` menjadi selesai sebelum perbaikan dan pemeriksaan ulang.
4. Perbarui ringkasan operasional di bagian identitas: status keseluruhan, tepat satu task berikutnya dengan tindakan konkret dan artefak/path yang harus dikerjakan, task terhambat beserta alasannya, serta tanggal pembaruan dalam zona waktu Asia/Jakarta.
5. Pilih task berikutnya berdasarkan urutan kerja dokumen dan keputusan yang masih diperlukan; jangan membuat gerbang baru di luar peta task.
6. Hitung status keseluruhan dari task dokumen: `TERHAMBAT` bila keputusan atau dependensi dokumen belum ada; `SIAP DILANJUTKAN` bila dokumen yang dibutuhkan telah disiapkan; `SELESAI` bila seluruh task dokumen yang berlaku selesai; selain itu nyatakan `BERJALAN` atau `BELUM DIMULAI`.
7. Jika satu perubahan memengaruhi beberapa konten, perbarui setiap `task.md` dari konten yang benar-benar terdampak. Jangan memperbarui task konten lain yang tidak berkaitan.
8. Jika file `task.md` tidak dapat diubah karena akses atau konflik, laporkan path dan penyebabnya secara eksplisit; jangan menyatakan sinkronisasi selesai.

## Pembedaan nomor tahap audit dan ID task

- ID task kanonis yang masih berlaku adalah T00–T08 dan T16; ID hanya boleh ditentukan dari peta task dalam skill ini serta pemetaan eksplisit pada command terkait.
- Nomor `Tahap 1`, `Tahap 2`, dan seterusnya pada command audit hanya menunjukkan urutan pemeriksaan. Nomor itu bukan nomor task dan tidak boleh dikonversi secara aritmetis menjadi `T01`, `T02`, dan seterusnya; contohnya, Tahap 2 pada audit dapat dipetakan ke T04, sedangkan Tahap 3 dapat dipetakan ke T03.
- Saat mencatat atau melaporkan hasil audit, pisahkan kolom `Tahap audit` dan `ID task`. Jika hubungan tahap dengan task tidak ditetapkan oleh pemetaan kanonis, jangan menebak; tandai untuk diverifikasi.
- Task hanya boleh berstatus `SELESAI` setelah seluruh kriteria penyelesaian pada peta task terkait terpenuhi dan bukti diperiksa. Perubahan file saja tidak membuktikan task selesai; jika perubahan membatalkan hasil audit sebelumnya, buka kembali task terdampak menjadi `PERLU AUDIT` sampai audit ulang lulus.

## Urutan kerja produksi kanonis

1. T00–T01 menyiapkan folder, task, brief, dan sudut cerita.
2. T02 melakukan riset awal; T03 menyusun kerangka; T04 membuat draf naskah.
3. Setelah draf tersedia, ulangi T02 untuk riset tambahan dan rekomendasi pengayaan. Setelah keputusan pengguna dicatat, finalkan T04.
4. T05 menetapkan voice bila diperlukan; T06 menyiapkan input TTS; T07 menyusun storyboard; T08 menyusun arahan animasi/audio.
5. T16 menyiapkan metadata dan caption bila diperlukan.

## Peta task dan fungsi setiap task

### T00 — Persiapan folder dan task

**Tujuan:** memastikan pekerjaan dimulai pada folder yang benar dan peta task tersedia.
**Fungsi:** tetapkan path, nama topik, kategori, format, baca catatan revisi yang relevan, muat pemeliharaan-template untuk memeriksa dan menyinkronkan template aktif sebelum disalin, buat `task.md` dari template, inventarisasi artefak, dan tentukan status awal secara konservatif.
**Selesai jika:** target jelas, `task.md` tersedia, identitas tidak mengarang, dan seluruh task yang berlaku untuk konten tersebut tercatat.

### T01 — Brief, audiens, dan sudut cerita

**Tujuan:** mengunci alasan konten dibuat dan hal yang akan dipahami penonton.
**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu. Pilih salah satu kategori yang tersedia bila relevan; jika tidak ada yang relevan, buat playlist baru dan tambahkan ke `daftar-playlist.md` sebelum menentukan kategori. Tetapkan tujuan, audiens, pesan utama, sudut cerita, alasan menonton, hook potensial, dan payoff. Setiap Shorts dari peristiwa yang sama harus memiliki sudut mandiri.
**Selesai jika:** brief jelas dan tercatat di `task.md` atau `kerangka.md`.

### T02 — Riset awal, tambahan, dan pengayaan temuan

**Tujuan:** membangun dasar fakta yang kuat sebelum penulisan, lalu menguji kembali draf naskah dengan riset tambahan agar detail penting tidak terlewat dan klaim tidak melampaui bukti.

**Fungsi:**

1. Riset awal: sebelum kerangka dan draf naskah, kumpulkan sumber primer/sekunder, buka sumber asli, verifikasi klaim inti, dan catat konteks, batasan, tanggal kejadian/publikasi/pembaruan, serta independensi sumber.
2. Putaran riset tambahan setelah draf naskah tersedia: baca ulang draf naskah.md, kerangka.md, dan seluruh riset-sumber.md; periksa kembali tautan yang relevan dan cari sumber tambahan yang dapat memberi bukti, konteks, detail penting, sudut pandang berbeda, atau temuan potensial yang belum tercakup.
3. Tambahkan hasil yang benar-benar diperiksa ke file riset-sumber.md yang sudah ada. Pisahkan klaim terverifikasi, klaim yang perlu konteks, belum terkonfirmasi, bertentangan, dan temuan potensial. Catat judul, penerbit/penulis, tanggal, URL, tanggal pemeriksaan, bukti, dan batasan. Jangan membuat file riset terpisah atau mencatat hasil pencarian sebagai bukti.
4. Cocokkan ulang semua sumber yang disebut di kerangka.md dan klaim yang digunakan naskah.md dengan riset-sumber.md. Sumber yang tidak ditemukan atau tidak mendukung klaim harus ditandai dan ditangani.
5. Setelah putaran tambahan, sarankan apakah ada temuan yang layak ditambahkan, memperjelas, atau mengoreksi naskah. Untuk setiap saran, sebutkan lokasi, bukti/sumber, alasan manfaat cerita, batasan klaim, dan contoh kalimat. Jika tidak ada tambahan yang layak, nyatakan secara eksplisit bahwa naskah tidak perlu diperkaya.
6. Jangan mengubah naskah.md atau kerangka.md hanya berdasarkan temuan baru. Tunggu persetujuan pengguna atas usulan yang mengubah isi; setelah disetujui, sinkronkan riset-sumber.md dan naskah.md dalam perubahan yang sama, serta perbarui kerangka.md bila struktur/alur berubah.

**Selesai jika:** riset awal dan putaran tambahan setelah draf selesai; seluruh temuan baru tercatat dengan status/bukti/batasan; sumber kerangka dan klaim naskah diselaraskan dengan riset; serta rekomendasi pengayaan naskah (atau keputusan tidak ada tambahan yang layak) sudah disampaikan. Persetujuan perubahan naskah dicatat pada T04, bukan diasumsikan dari penyampaian rekomendasi.

### T03 — Kerangka cerita

**Tujuan:** merancang alur sebelum naskah.
**Fungsi:** susun hook, konteks, urutan informasi, perkembangan, transisi, klimaks, dan payoff.
**Selesai jika:** `kerangka.md` menunjukkan satu pesan utama serta alur logis yang sesuai riset.

### T04 — Draf, rekomendasi, dan audit naskah master

**Tujuan:** menghasilkan naskah master yang akurat, menarik saat didengar, dan telah diperiksa terhadap skill penulisan setelah putaran riset tambahan.

**Fungsi:**

1. Susun draf naskah.md berdasarkan riset awal dan kerangka.md; tetapkan satu pesan utama, hook kuat 0–3 detik, alur yang masuk akal, serta payoff tanpa CTA yang tidak diperlukan.
2. Setelah draf tersedia, selesaikan putaran riset tambahan T02 dan sampaikan rekomendasi temuan yang layak ditambahkan/diperjelas/dikoreksi. Jangan menyebut draf sebagai final sebelum putaran ini selesai.
3. Terapkan hanya perubahan isi yang telah disetujui pengguna. Jika tidak ada tambahan yang disetujui atau memang tidak ada temuan relevan, pertahankan naskah dan catat keputusan tersebut.
4. Setelah keputusan rekomendasi selesai, audit seluruh naskah.md menggunakan skill `.agents/skills/khusus-repo/naskah/SKILL.md`: format Shorts, label fungsi, akurasi/konteks, struktur cerita, hook, alur, retensi, gaya tutur, kejelasan, ejaan, tanda baca, ritme, dan kelayakan suara. Perbaiki temuan yang telah disetujui dan audit ulang.
5. Jika perubahan fakta sudah disetujui, pastikan naskah.md dan riset-sumber.md sinkron; jika struktur/alur berubah, selaraskan kerangka.md.
6. Tandai NASKAH_FINAL hanya setelah semua keputusan dan pemeriksaan skill selesai.

**Selesai jika:** naskah final sesuai riset/kerangka, seluruh rekomendasi tambahan telah diputuskan, semua kriteria skill naskah lulus, dan status final beserta bukti tercatat.

### T05 — Konsep audio dan keputusan voice

**Tujuan:** menentukan identitas suara serta gaya penyampaian sebelum file TTS difinalkan.

**Fungsi:** setelah T04 berstatus NASKAH_FINAL, tetapkan kebutuhan suara, provider, kandidat voice, delivery, tempo, intonasi, jeda, dan perkembangan emosi. Gunakan kembali voice yang telah disetujui; jika belum ada, siapkan shortlist berdasarkan katalog yang benar-benar dibaca dan tunggu pilihan pengguna. Keputusan voice tidak boleh ditebak atau dianggap disetujui karena ada rekomendasi.

**Selesai jika:** konsep-audio.md mencatat kebutuhan dan keputusan voice yang disetujui, atau penggunaan ulang voice yang telah disetujui sebelumnya.

### T06 — Penyiapan input TTS

**Tujuan:** menyiapkan input TTS berdasarkan naskah final dan provider yang digunakan.

**Fungsi:** turunkan teks dari naskah master, ikuti format provider, dan pisahkan arahan delivery dari teks ucapan.

**Selesai jika:** input TTS untuk provider yang digunakan sudah disiapkan.

### T07 — Penyusunan storyboard

**Tujuan:** menerjemahkan naskah final menjadi storyboard tertulis.

**Fungsi:** susun dokumen storyboard berdasarkan naskah final, termasuk urutan adegan, fungsi visual, subjek/aksi, lokasi/properti, kamera, transisi, kontinuitas, dan batas fakta.

**Selesai jika:** storyboard tertulis tersedia sesuai kebutuhan visual.

### T08 — Penyusunan arahan animasi/audio

**Tujuan:** melengkapi storyboard dengan rencana gerak dan audio adegan.

**Fungsi:** susun dokumen arahan animasi/audio sebagai pelengkap storyboard, termasuk gerak, musik, ambience, SFX, sinkronisasi, dan mixing.

**Selesai jika:** arahan animasi/audio tertulis tersedia.

### T16 — Metadata publikasi

**Tujuan:** menyiapkan metadata yang akurat dan menarik.

**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu untuk kategori/playlist. Pilih salah satu yang tersedia bila relevan; jika tidak ada yang relevan, buat kategori baru dan tambahkan ke `daftar-playlist.md`. Siapkan draft judul/deskripsi, hashtag/tag, kategori, playlist, dan caption dari naskah serta riset pada tahap pra-produksi. Setelah publikasi, sesuaikan metadata dengan hasil akhir hanya berdasarkan perubahan atau konfirmasi yang diberikan pengguna; Kilo Code tidak menonton video final.

**Selesai jika:** metadata-publikasi.md telah disiapkan sesuai informasi publikasi yang tersedia.

## Dependensi dan pembukaan ulang

- T01 mendahului T02, T03, dan draf T04.
- Setelah draf T04 tersedia, T02 diulang untuk riset tambahan dan rekomendasi pengayaan; finalisasi T04 mengikuti keputusan pengguna.
- T04 final menjadi dasar T05–T08 dan T16.
- T05–T08 disiapkan sesuai kebutuhan tanpa audit media sebagai prasyarat produksi.
- T16 menyiapkan metadata draft dan caption bila diperlukan.
- Perubahan riset atau naskah diselaraskan pada dokumen turunan yang terdampak.
- Bila naskah final direvisi setelah arahan dibuat: buka T04 menjadi `PERLU AUDIT`; bila teks ucapan berubah, buka T06 dan siapkan ulang TTS; bila segmen/CAM terdampak, buka T07/T08; perbarui peta, timing, dan task. Status final hanya kembali setelah audit ulang.
- Bila hanya visual berubah: perbarui T08, periksa T07/T04, lalu perbarui peta/timing/task. Jangan membatalkan seluruh proyek; hanya segmen dan turunannya.
- Revisi naskah hanya sah bila visual tidak mampu memuat maknanya, ada kesalahan fakta/kontradiksi, atau makna/alar berubah karena kekeliruan naskah. Bila visual masih feasible dan masalahnya aset/waktu/biaya/koneksi, perbaiki visual dulu. Keputusan isi ada di pengguna.
- Jangan membuat ID task baru untuk produksi media, editing, caption, atau publikasi.

## Langkah penggunaan

1. Identifikasi folder dan jenis konten; periksa template sebelum membuat task baru.
2. Baca task.md; bila belum ada, gunakan /siapkan-task-konten.
3. Setelah draf T04 tersedia, ulangi T02 untuk riset tambahan dan sampaikan rekomendasi pengayaan.
4. Finalkan T04 setelah keputusan rekomendasi selesai.
5. Sinkronkan status dokumen dan task berikutnya.

## Pemicu penggunaan

- Sebelum memulai produksi konten baru atau menyiapkan folder topik.
- Saat pengguna meminta task, todo, roadmap, checklist, atau SOP per konten.
- Saat menentukan pekerjaan berikutnya, memperbarui progres, atau memeriksa hambatan.
- Saat revisi mengubah artefak yang menjadi dependensi task lain.

## Yang tidak dilakukan

- Tidak menggantikan skill riset, naskah, audio, visual, animasi, generate, audit, atau metadata.
- Tidak otomatis menulis naskah, generate, editing, upload, atau publikasi karena task dibuat.
- Tidak menyimpan media atau subtitle hasil produksi di repository.
- Tidak mengelola file media hasil produksi di dalam peta task.
- Tidak mengubah status SELESAI tanpa kriteria dan bukti.
- Tidak memindahkan atau mengganti nama folder topik lama hanya untuk mengikuti contoh.

## Aturan wajib

R1. Setiap folder konten aktif memiliki satu `task.md`.
R2. ID task yang masih berlaku adalah T00–T08 dan T16. Jangan membuat ID task untuk produksi media, editing, caption, atau publikasi.
R3. Setiap pekerjaan pada konten wajib membaca dan menyinkronkan `task.md` sebelum pekerjaan dilanjutkan dan sebelum pekerjaan diakhiri; pembaruan tidak menunggu permintaan khusus pengguna.
R4. Status, bukti, ringkasan operasional, satu task berikutnya, dan hambatan diperbarui setelah perubahan artefak, audit, revisi, keputusan, kegagalan, atau konfirmasi progres.
R5. Keberadaan artefak tidak sama dengan kelulusan audit.
R6. Teks subtitle/caption, bila diperlukan, dapat disiapkan sebagai bagian dari metadata T16. Pemeriksaan sinkronisasi media dilakukan pengguna/operator atau alat yang mampu.
R7. Semua media serta file editing disimpan di luar repository.
R8. Revisi naskah final hanya lewat pemicu dan persetujuan pengguna; catatan wajib memuat kutipan, lokasi scene/CAM, opsi, dampak, dan hasil audit ulang.
