---
name: manajemen-task-konten
description: >-
  Gunakan saat menyiapkan, memperbarui, atau mengevaluasi `task.md` sebagai peta SOP setiap konten YouTube Shorts. Skill ini mendefinisikan task T00–T19, dependensi, bukti, status, dan kriteria selesai dari brief hingga evaluasi Analytics. Setiap pekerjaan pada konten wajib menyinkronkan task.md setelah perubahan dan sebelum pekerjaan diakhiri. Alur wajib mencakup riset awal, draf naskah, putaran riset tambahan setelah draf, rekomendasi pengayaan naskah, audit naskah, audit TTS per provider, audit arahan video, audit arahan animasi/audio, dan audit kesiapan sebelum generate. Gunakan ketika pengguna memilih ide, meminta daftar tugas, menentukan pekerjaan berikutnya, mencatat progres, atau memeriksa hambatan produksi. Untuk alur Kilo Code, T10, T12, dan T14 hanya dilacak berdasarkan konfirmasi pengguna; T11 dan T15 ditandai `TIDAK BERLAKU`, sedangkan T13 hanya memeriksa teks subtitle/caption tanpa validasi sinkronisasi dengan audio atau video. Kilo tidak membuka, memutar, mendengarkan, atau menonton media hasil produksi. Skill ini mengatur dependensi dan pencatatan progres; pekerjaan teknis produksi tetap mengikuti skill spesifik tanpa menugaskan Kilo memeriksa media.
metadata:
  scope: video-production
  category: workflow
---

# Manajemen Task Konten Video

## Tujuan

Menjadikan setiap konten memiliki satu file `task.md` yang berfungsi sebagai peta jalan kerja dan daftar pemeriksaan SOP. File ini menunjukkan pekerjaan yang harus dilakukan, alasan pekerjaan diperlukan, urutan dan ketergantungannya, bukti penyelesaian, hambatan, serta langkah berikutnya. Skill ini mengatur progres; kualitas teknis setiap pekerjaan tetap mengikuti skill produksi yang menjadi pemilik tahap tersebut.

## Format dan status

Setiap folder topik memiliki satu `task.md` dengan identitas, brief, task T00–T19, status, bukti, dependensi, hambatan, dan catatan progres. Template Shorts ada di `template/video_short/<kategori>/<contoh-topik>/task.md`. Jangan memindahkan folder konten lama demi menyeragamkan path.

Gunakan status: `BELUM DIMULAI`, `SEDANG DIKERJAKAN`, `PERLU AUDIT`, `GAGAL`, `TERTUNDA`, `BELUM DIVERIFIKASI`, `SELESAI`, dan `TIDAK BERLAKU`. File yang ada bukan bukti selesai: jika dokumen teks belum diperiksa, gunakan PERLU AUDIT. Aset lokal yang belum diperiksa berstatus BELUM DIVERIFIKASI. Kilo Code tidak membuka, memutar, atau menilai media; status pemeriksaan media hanya boleh dicatat berdasarkan hasil atau konfirmasi pengguna/operator yang benar-benar memeriksanya.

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
2. Periksa hanya bukti yang memang dapat diakses. Jangan menganggap keberadaan file sebagai bukti lulus dan jangan mengklaim pemeriksaan media yang tidak dilakukan.
3. Perbarui baris setiap task yang terdampak: status, artefak/path bukti, hasil pemeriksaan, alasan gagal/tertunda, dan dependensi yang berubah. Pertahankan status task yang tidak terdampak.
4. Jika sumber berubah, buka kembali status task turunan yang benar-benar terdampak menjadi `PERLU AUDIT`; bila pekerjaan belum dapat dimulai karena dependensi gagal atau keputusan belum ada, gunakan `TERTUNDA` dan tulis penyebabnya. Jangan mengubah `GAGAL` menjadi selesai sebelum perbaikan dan pemeriksaan ulang.
5. Perbarui ringkasan operasional di bagian identitas: status keseluruhan, tepat satu task berikutnya dengan tindakan konkret dan artefak/path yang harus dikerjakan, task terhambat beserta alasannya, serta tanggal pembaruan dalam zona waktu Asia/Jakarta.
6. Pilih task berikutnya menurut dependensi dan urutan alur produksi kanonis pada bagian Urutan kerja, bukan semata-mata urutan nomor ID: lanjutkan task aktif yang masih dapat dikerjakan; jika tidak ada, pilih task belum selesai paling awal dalam alur yang semua prasyaratnya terpenuhi. Jika gerbang gagal menghalangi semua pekerjaan, tunjukkan satu tindakan pembuka hambatan sebagai task berikutnya. Jangan memilih task hilir yang prasyaratnya belum lulus.
7. Hitung status keseluruhan dari task aktual: `TERHAMBAT` bila gerbang/dependensi kritis gagal atau menunggu keputusan; `SIAP GENERATE` hanya bila T09 LULUS; `SELESAI` hanya bila seluruh task yang berlaku selesai; selain itu nyatakan `BERJALAN` atau `BELUM DIMULAI` sesuai kondisi.
8. Jika satu perubahan memengaruhi beberapa konten, perbarui setiap `task.md` dari konten yang benar-benar terdampak. Jangan memperbarui task konten lain yang tidak berkaitan.
9. Jika file `task.md` tidak dapat diubah karena akses atau konflik, laporkan path dan penyebabnya secara eksplisit; jangan menyatakan sinkronisasi selesai.

## Pembedaan nomor tahap audit dan ID task

- `T00–T19` adalah ID task kanonis dan hanya boleh ditentukan dari peta task dalam skill ini serta pemetaan eksplisit pada command terkait.
- Nomor `Tahap 1`, `Tahap 2`, dan seterusnya pada command audit hanya menunjukkan urutan pemeriksaan. Nomor itu bukan nomor task dan tidak boleh dikonversi secara aritmetis menjadi `T01`, `T02`, dan seterusnya; contohnya, Tahap 2 pada audit dapat dipetakan ke T04, sedangkan Tahap 3 dapat dipetakan ke T03.
- Saat mencatat atau melaporkan hasil audit, pisahkan kolom `Tahap audit` dan `ID task`. Jika hubungan tahap dengan task tidak ditetapkan oleh pemetaan kanonis, jangan menebak; tandai untuk diverifikasi.
- Task hanya boleh berstatus `SELESAI` setelah seluruh kriteria penyelesaian pada peta task terkait terpenuhi dan bukti diperiksa. Perubahan file saja tidak membuktikan task selesai; jika perubahan membatalkan hasil audit sebelumnya, buka kembali task terdampak menjadi `PERLU AUDIT` sampai audit ulang lulus.

## Urutan kerja produksi kanonis

Urutan berikut adalah urutan pelaksanaan. ID T00–T19 tetap stabil; T02 sengaja dijalankan dua kali dalam satu siklus—riset awal dan riset tambahan setelah draf—tanpa membuat ID task baru.

1. **Persiapan dan fondasi:** T00 → T01 → T02 riset awal → T03 kerangka → T04 draf naskah.
2. **Putaran riset tambahan setelah draf:** ulangi T02. Baca ulang draf naskah, kerangka, dan sumber yang sudah ada; buka kembali sumber relevan dan cari temuan tambahan. Masukkan bukti terverifikasi ke riset-sumber.md, pisahkan temuan potensial/ketidakpastian, selaraskan rujukan sumber pada kerangka, lalu sampaikan rekomendasi penambahan/perbaikan naskah dengan bukti dan contoh kalimat. Jangan mengedit naskah sebelum pengguna menyetujui usulan.
3. **Audit dan finalisasi naskah:** setelah usulan diterima/ditolak atau dinyatakan tidak perlu, selesaikan T04 dengan audit penuh memakai skill naskah. Finalkan naskah dan tandai NASKAH_FINAL.
4. **Persiapan serta audit TTS:** T05 menetapkan/menyetujui voice; T06 menyiapkan seluruh file provider dan memeriksanya terhadap skill audio-voice-over serta dokumentasi resmi provider.
5. **Arahan visual dan audio:** setelah T06 lulus, T07 menyusun/mengaudit arahan video terhadap skill arahan video; setelah T07 lulus, T08 menyusun/mengaudit arahan animasi/audio terhadap skill arahan animasi.
6. **Dokumen pendukung pra-produksi:** selesaikan T13 (teks subtitle/caption), T16 (metadata draft), dan T19 (strategi respons penonton). Semua harus berdasarkan naskah dan riset terbaru.
7. **Gerbang terakhir:** T09 menjalankan /audit-konten setelah semua langkah dokumen di atas selesai. T09 harus LULUS sebelum satu pun media digenerate.
8. **Produksi media:** T10 generate audio voice-over terlebih dahulu. Setelah audio final, T12 generate visual/footage/animasi mengikuti arahan yang telah dikunci. T11 dan T15 tetap TIDAK BERLAKU karena Kilo tidak memeriksa media.
9. **Penyelesaian dan distribusi:** T14 editing/perakitan → T17 publikasi → T18 evaluasi.

Tujuan urutan ini adalah menyelesaikan riset, seluruh keputusan isi, naskah TTS, dan arahan audio/visual sebelum generate agar tidak bolak-balik mengulang media. Jika setelah T09 ada perubahan materi, buka ulang hanya task yang terdampak, audit ulang bagian terkait, dan jangan generate ulang sebelum gerbang yang terdampak kembali LULUS.

## Peta task dan fungsi setiap task

### T00 — Persiapan folder dan task

**Tujuan:** memastikan pekerjaan dimulai pada folder yang benar dan peta task tersedia.
**Fungsi:** tetapkan path, nama topik, kategori, format, baca catatan revisi yang relevan, muat pemeliharaan-template untuk memeriksa dan menyinkronkan template aktif sebelum disalin, buat `task.md` dari template, inventarisasi artefak, dan tentukan status awal secara konservatif.
**Selesai jika:** target jelas, `task.md` tersedia, identitas tidak mengarang, dan seluruh T01–T19 tercatat.

### T01 — Brief, audiens, dan sudut cerita

**Tujuan:** mengunci alasan konten dibuat dan hal yang akan dipahami penonton.
**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu. Pilih salah satu kategori yang tersedia bila relevan; jika tidak ada yang relevan, buat playlist baru dan tambahkan ke `daftar-playlist.md` sebelum menentukan kategori. Tetapkan tujuan, audiens, pesan utama, sudut cerita, alasan menonton, hook potensial, dan payoff. Setiap Shorts dari peristiwa yang sama harus memiliki sudut mandiri.
**Selesai jika:** brief jelas dan tercatat di `task.md` atau `kerangka.md`.

### T02 — Riset awal, tambahan, dan pengayaan temuan

**Tujuan:** membangun dasar fakta yang kuat sebelum penulisan, lalu menguji kembali draf naskah dengan riset tambahan agar detail penting tidak terlewat dan klaim tidak melampaui bukti.

**Fungsi:**
1. **Riset awal:** sebelum kerangka dan draf naskah, kumpulkan sumber primer/sekunder, buka sumber asli, verifikasi klaim inti, dan catat konteks, batasan, tanggal kejadian/publikasi/pembaruan, serta independensi sumber.
2. **Putaran riset tambahan setelah draf naskah tersedia:** baca ulang draf naskah.md, kerangka.md, dan seluruh riset-sumber.md; periksa kembali tautan yang relevan dan cari sumber tambahan yang dapat memberi bukti, konteks, detail penting, sudut pandang berbeda, atau temuan potensial yang belum tercakup.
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
4. Setelah keputusan rekomendasi selesai, audit seluruh naskah.md menggunakan skill .agents/skills/khusus-repo/naskah/SKILL.md: format Shorts, label fungsi, akurasi/konteks, struktur cerita, hook, alur, retensi, gaya tutur, kejelasan, ejaan, tanda baca, ritme, dan kelayakan suara. Perbaiki temuan yang telah disetujui dan audit ulang.
5. Jika perubahan fakta sudah disetujui, pastikan naskah.md dan riset-sumber.md sinkron; jika struktur/alur berubah, selaraskan kerangka.md.
6. Tandai NASKAH_FINAL hanya setelah semua keputusan dan pemeriksaan skill selesai.

**Selesai jika:** naskah final sesuai riset/kerangka, seluruh rekomendasi tambahan telah diputuskan, semua kriteria skill naskah lulus, dan status final beserta bukti tercatat.

### T05 — Konsep audio dan keputusan voice

**Tujuan:** menentukan identitas suara serta gaya penyampaian sebelum file TTS difinalkan.

**Fungsi:** setelah T04 berstatus NASKAH_FINAL, tetapkan kebutuhan suara, provider, kandidat voice, delivery, tempo, intonasi, jeda, dan perkembangan emosi. Gunakan kembali voice yang telah disetujui; jika belum ada, siapkan shortlist berdasarkan katalog yang benar-benar dibaca dan tunggu pilihan pengguna. Keputusan voice tidak boleh ditebak atau dianggap disetujui karena ada rekomendasi.

**Selesai jika:** konsep-audio.md mencatat kebutuhan dan keputusan voice yang disetujui, atau penggunaan ulang voice yang telah disetujui sebelumnya.

### T06 — Naskah TTS per provider dan audit skill

**Tujuan:** menyiapkan seluruh input TTS berdasarkan naskah final dan memastikan setiap provider mengikuti skill audio serta dokumentasi resminya.

**Fungsi:** setelah T04 NASKAH_FINAL dan keputusan voice T05 tersedia, turunkan teks dari naskah master untuk setiap provider. Terapkan dan audit menggunakan skill .agents/skills/khusus-repo/audio-voice-over/SKILL.md; periksa kesetiaan fakta/makna, kelancaran lisan, pemisahan Style instructions: dan Text: Google AI Studio, konsistensi narasi antar-provider, tag resmi, sintaks, serta pemisahan instruksi delivery dari teks yang dibacakan. Baca dokumentasi/tag provider yang relevan. Jangan masukkan arahan video, musik, ambience, SFX adegan, atau catatan editing ke teks TTS.

**Selesai jika:** semua file provider yang dibutuhkan lengkap, seluruh teks ucapan konsisten dan setia pada naskah master, arahan/tag sesuai skill dan dokumentasi provider, serta hasil audit teks dicatat. Status ini tidak menyatakan audio sudah digenerate atau didengarkan.

### T07 — Arahan video dan audit skill

**Tujuan:** menerjemahkan naskah dan teks TTS final menjadi storyboard tertulis yang akurat, dapat diproduksi, dan sinkron dengan ucapan.

**Fungsi:** kerjakan setelah T06 selesai. Susun atau periksa generate-video/arahan-video.md menggunakan skill .agents/skills/khusus-repo/arahan-video/SKILL.md. Periksa cakupan seluruh narasi, kutipan persis terhadap teks yang benar-benar akan diucapkan, urutan adegan, fungsi, timing perkiraan, subjek/aksi, lokasi/properti, kamera, transisi, kontinuitas, prompt, batas fakta, serta pemicu SFX yang harus tepat mengikuti kata/frasa narator. Jika adaptasi TTS mengubah diksi, pastikan kutipan/timing storyboard tetap cocok dengan teks lisan final dan tidak menyimpang dari makna naskah master.

**Selesai jika:** semua narasi tercakup, kutipan/timing cocok dengan teks ucapan final, storyboard mematuhi skill arahan video, serta temuan dan hasil pemeriksaan dicatat.

### T08 — Arahan animasi/audio dan audit skill

**Tujuan:** melengkapi storyboard dengan gerak dan rancangan audio adegan tanpa menduplikasi atau bertentangan dengan arahan video.

**Fungsi:** kerjakan setelah T07 selesai. Susun atau periksa generate-video/arahan-animasi.md menggunakan skill .agents/skills/khusus-repo/arahan-animasi/SKILL.md. Periksa perilaku gerak, musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, level, fade, transisi, dan mixing. Titik pemicu SFX yang harus mengikuti kata/frasa narator tetap ditentukan di arahan-video.md; dokumen animasi/audio tidak boleh menggesernya. Tandai elemen yang memang tidak diperlukan dengan alasan.

**Selesai jika:** arahan pelengkap mematuhi skill, selaras dengan arahan video dan narasi, tidak menduplikasi storyboard, serta hasil pemeriksaan dicatat.

### T13 — Penyiapan teks subtitle/caption

**Tujuan:** menyiapkan teks subtitle/caption yang konsisten dengan narasi tertulis.
**Fungsi:** selesaikan pada tahap pra-produksi setelah naskah master dan teks TTS final, tetapi sebelum T09 dan sebelum generate media. Kilo hanya boleh menyusun atau memeriksa teks subtitle/caption sebagai teks, dengan membandingkan kata dan ejaan terhadap `naskah.md` atau file TTS. Jangan membuka atau mendengar audio/video, jangan memeriksa berkas media, dan jangan menyatakan timestamp atau sinkronisasi aktual sudah benar.
**Selesai jika:** teks subtitle/caption tersedia dan kesesuaian kata/ejaannya dengan sumber teks dicatat; sinkronisasi media tidak termasuk kriteria Kilo.

### T16 — Metadata publikasi

**Tujuan:** menyiapkan metadata yang akurat dan menarik.
**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu untuk kategori/playlist. Pilih salah satu yang tersedia bila relevan; jika tidak ada yang relevan, buat kategori baru dan tambahkan ke `daftar-playlist.md`. Siapkan draft judul/deskripsi, hashtag/tag, kategori, playlist, dan caption dari naskah serta riset pada tahap pra-produksi, sebelum T09. Setelah publikasi, sesuaikan metadata dengan hasil akhir hanya berdasarkan perubahan atau konfirmasi yang diberikan pengguna; Kilo Code tidak menonton video final.
**Selesai jika:** metadata-publikasi.md siap diaudit dan dikonfirmasi berdasarkan informasi publikasi yang diberikan pengguna; Kilo tidak memeriksa video final.

### T19 — Strategi respons penonton (Like, Subscribe, Komentar)

**Tujuan:** merancang alasan yang wajar bagi penonton untuk mengapresiasi video, mengikuti channel, dan ikut berdiskusi tanpa membuat narasi terasa seperti iklan atau permintaan interaksi.

**Fungsi:** setelah naskah master T04 final, catat strategi untuk tiga respons:

- **Like:** tentukan nilai yang benar-benar diterima penonton, misalnya wawasan baru, penjelasan yang membantu, pengalaman yang terasa dekat, atau emosi yang layak diapresiasi. Like harus menjadi akibat dari kualitas/nilai konten, bukan diminta berulang kali.
- **Subscribe:** jelaskan alasan penonton layak mengikuti channel berdasarkan janji konten dan pola nilai yang memang dapat dijaga secara konsisten. Jangan menjanjikan jenis, jadwal, atau kelanjutan konten yang belum pasti.
- **Komentar:** susun pertanyaan diskusi yang tumbuh dari isi video dan mengundang pendapat/pengalaman bermakna. Bila pertanyaan akan mengganggu alur narasi, tempatkan sebagai komentar tersemat; bila tidak ada diskusi yang relevan, tulis alasan dan jangan memaksakan pertanyaan.

Secara default, jangan memasukkan CTA lisan seperti permintaan like/subscribe/komentar ke naskah. Biarkan cerita dan payoff menyampaikan nilainya. CTA hanya boleh dipakai bila benar-benar relevan, alami, dan tidak menggantikan isi. Hindari engagement bait, kontroversi palsu, pertanyaan generik, iming-iming hadiah untuk interaksi, atau instruksi komentar satu kata.

**Selesai jika:** alasan Like, alasan Subscribe, dan pemicu komentar atau alasan tidak menggunakannya dicatat pada bagian T19 di `task.md`; semuanya sesuai isi dan kemampuan channel, tanpa klaim performa yang dijamin.

### T09 — Audit akhir kesiapan sebelum generate

**Tujuan:** menjadi gerbang terakhir setelah seluruh persiapan dan pemeriksaan skill selesai, agar tidak perlu mengulang generate akibat dokumen yang berubah.

**Fungsi:** jalankan /audit-konten setelah T02 putaran tambahan dan rekomendasi selesai, T04 naskah final lulus skill, T05 keputusan voice disetujui, T06 seluruh TTS lulus skill audio, T07 arahan video lulus skill, T08 arahan animasi/audio lulus skill, serta T13, T16, dan T19 selesai. Audit memeriksa keselarasan dokumen secara keseluruhan; command ini bersifat pemeriksaan, bukan tempat melakukan riset tambahan atau mengubah naskah. T09 wajib LULUS sebelum T10 atau T12 dimulai.

**Selesai jika:** seluruh pemeriksaan wajib LULUS, tidak ada konflik/keputusan tertunda, dan bukti audit akhir tercatat.

### T10 — Generate audio voice-over

**Tujuan:** mencatat tahap pembuatan audio dari teks TTS dan voice yang disetujui.
**Fungsi:** lakukan setelah seluruh dokumen pra-produksi selesai dan T09 LULUS. Gunakan provider, voice, teks TTS, dan delivery yang sudah dikunci; simpan audio di luar repository. Kilo tidak membuka, memutar, atau memeriksa file audio. Status dan lokasi output hanya dicatat berdasarkan konfirmasi pengguna. Jangan generate dari draft atau mengubah teks/voice saat generate berlangsung.
**Selesai jika:** pengguna mengonfirmasi audio berhasil dibuat dan versi teks/voice ditetapkan; Kilo tidak memverifikasi isi file.

### T11 — Tidak digunakan: pemeriksaan audio

**Tujuan:** mempertahankan ID task T00–T19 tanpa menugaskan pemeriksaan media kepada Kilo.
**Fungsi:** tandai `TIDAK BERLAKU` dengan alasan Kilo Code tidak membuka atau memutar audio. Jangan meminta file, tautan, atau lokasi audio untuk diperiksa.
**Selesai jika:** task dicatat `TIDAK BERLAKU` dengan alasan tersebut.

### T12 — Generate visual dan animasi

**Tujuan:** mencatat tahap pembuatan aset visual dan animasi sesuai arahan tertulis.
**Fungsi:** lakukan setelah T09 LULUS dan audio T10 final, menggunakan `arahan-video.md` serta `arahan-animasi.md` yang sudah dikunci. Tahap generate dilakukan di luar audit dokumen Kilo. Kilo tidak membuka, melihat, memutar, atau menilai gambar, footage, keyframe, maupun animasi. Status dan lokasi output hanya dicatat berdasarkan konfirmasi pengguna. Jangan mengubah arahan saat generate berlangsung kecuali ada masalah yang terbukti.
**Selesai jika:** pengguna mengonfirmasi hasil generate selesai; Kilo tidak memverifikasi isi media.

### T14 — Editing dan perakitan video

**Tujuan:** mencatat tahap perakitan hasil audio, visual, animasi, subtitle, musik, dan efek oleh proses editing di luar audit Kilo.
**Fungsi:** Kilo tidak membuka proyek editing, tidak memutar video hasil render, dan tidak memeriksa sinkronisasi media. Status penyelesaian hanya dicatat setelah pengguna mengonfirmasi tahap editing selesai.
**Selesai jika:** pengguna mengonfirmasi proses editing selesai; Kilo tidak memverifikasi video hasil render.

### T15 — Tidak digunakan: pemeriksaan video

**Tujuan:** mempertahankan ID task T00–T19 tanpa menugaskan pemeriksaan media kepada Kilo.
**Fungsi:** tandai `TIDAK BERLAKU` dengan alasan Kilo Code tidak membuka atau menonton video final. Jangan meminta file, tautan, atau lokasi video untuk diperiksa.
**Selesai jika:** task dicatat `TIDAK BERLAKU` dengan alasan tersebut.

### T17 — Publikasi dan pencatatan

**Tujuan:** memastikan konten benar-benar dipublikasikan dan dapat dilacak.
**Fungsi:** unggah/jadwalkan hanya sesuai instruksi. Catat platform, URL, tanggal, judul final, dan lokasi aset.
**Selesai jika:** publikasi terlihat di platform dan URL/tanggal tercatat.

### T18 — Evaluasi performa dan pembelajaran

**Tujuan:** menggunakan hasil publikasi untuk memperbaiki konten berikutnya.
**Fungsi:** setelah data tersedia, baca `standar-konten-per-kategori.md` dan pilih benchmark sesuai kategori serta jenis video. Bandingkan video pada umur publikasi, jendela waktu, sumber traffic, dan skala penayangan yang sepadan. Untuk Shorts, periksa viewed-versus-swiped-away, engaged views, audience retention, titik penurunan/kenaikan, replay, average percentage viewed, likes, komentar, shares, dan subscriber; untuk video panjang, gunakan CTR, impressions, watch time, dan retensi video panjang secara terpisah. Jangan mencampur metrik atau benchmark Shorts dengan video panjang. Analisis isi hanya dari dokumen teks yang dapat dibaca, seperti naskah, kerangka, teks TTS, storyboard/arahan adegan tertulis, arahan animasi tertulis, dan metadata. Jangan membuka, mengunduh, memutar, atau memeriksa audio/gambar/animasi/subtitle hasil render/thumbnail/video final, termasuk melalui tautan eksternal. Jangan menyimpulkan kualitas suara, visual aktual, sinkronisasi render, atau penyebab spesifik timestamp dari media yang tidak diperiksa; petakan waktu retensi ke dokumen teks hanya bila bukti waktunya jelas, selain itu nyatakan sebagai hipotesis. Gunakan hanya demografi tingkat video untuk kesimpulan individual; data tingkat kanal harus diberi label dan tidak boleh dipakai sebagai pengganti. Catat data, tanggal pengambilan, jendela, perbandingan, dokumen teks yang dirujuk, temuan, hipotesis, dan batasan pada `catatan-revisi.md`. Jika standar kategori belum memuat kategori terkait, catat kekosongan dan jangan membuat benchmark dari asumsi.

Definisi views publik, engaged views, stayed to watch, dan cara membaca like rate mengikuti bagian **Metrik engagement, views publik, dan like rate** pada `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md`; jangan memakai views publik sebagai pengganti engaged views.

**Selesai jika:** data performa dan benchmark yang sebanding ditinjau, keterbatasan serta temuan/hipotesis dicatat, dan keputusan pembelajaran untuk konten berikutnya ditulis.


## Dependensi dan pembukaan ulang

- T01 mendahului riset awal T02, T03, dan draf T04. Riset awal T02 menjadi dasar T03 dan T04 draf.
- Setelah T04 draf tersedia, T02 wajib diulang untuk riset tambahan, pembaruan riset-sumber.md, penyelarasan sumber kerangka, dan rekomendasi pengayaan naskah. T04 tidak boleh ditandai final sebelum putaran ini selesai dan keputusan pengguna atas rekomendasi dicatat.
- T04 final harus lulus skill naskah sebelum T05 dan T19 difinalkan.
- T05 (keputusan voice) mendahului T06; T06 wajib lulus skill audio-voice-over sebelum T07.
- T07 wajib lulus skill arahan video sebelum T08; T08 wajib lulus skill arahan animasi/audio.
- T13 (teks subtitle/caption), T16 (metadata draft), dan T19 (strategi respons) juga wajib selesai sebelum T09.
- T09 adalah gerbang akhir pra-produksi dan wajib LULUS sebelum T10 atau T12.
- T10 generate audio dilakukan setelah T09; T12 generate visual/video dilakukan setelah audio final agar arahan dan durasi media tidak perlu bolak-balik diubah.
- T11 dan T15 `TIDAK BERLAKU`; keduanya bukan pekerjaan aktif maupun gerbang produksi.
- T14 dilakukan setelah T10 dan T12; T14 mendahului T17 dan tidak memerlukan pemeriksaan video oleh Kilo.
- T18 dilakukan setelah publikasi dan data Analytics tersedia.
- Perubahan riset, naskah, TTS/audio, atau arahan visual membatalkan status task turunannya sesuai dampak. Tandai PERLU AUDIT dan tulis alasan.

## Langkah penggunaan

1. Identifikasi folder dan jenis konten; sebelum menyalin template atau membuat task.md baru, muat pemeliharaan-template dan pastikan template aktif sudah sesuai.
2. Baca `task.md`; bila belum ada, gunakan `/siapkan-task-konten`.
3. Periksa dokumen teks dan data yang tersedia; untuk pemeriksaan media aktual, jangan membuka atau memutarnya. Catat hanya hasil yang dilaporkan pengguna/operator.
4. Setelah draf T04 tersedia, ulangi T02 untuk riset tambahan; tambahkan bukti yang telah diperiksa ke riset-sumber.md, lalu sampaikan rekomendasi pengayaan naskah tanpa mengedit sebelum persetujuan.
5. Setelah keputusan rekomendasi selesai, audit dan finalkan T04 memakai skill naskah; lalu selesaikan T05/T06 dengan audit skill audio, T07 dengan audit skill arahan video, dan T08 dengan audit skill arahan animasi/audio.
6. Selesaikan T13, T16, dan T19 sebelum menjalankan T09. Jangan generate audio atau video selama dokumen pra-produksi masih disusun atau direvisi.
7. Jalankan T09 hanya setelah semua dokumen pra-produksi lengkap; T09 LULUS menjadi izin mulai generate.
8. Setelah T09 LULUS, lakukan T10 generate audio, lalu T12 generate visual/video setelah audio final; lanjutkan T14 editing.
7. Sebelum mengakhiri pekerjaan, jalankan prosedur **Sinkronisasi wajib**: perbarui seluruh baris task yang terdampak, ringkasan operasional, task berikutnya, hambatan, dan tanggal pembaruan.
8. Setelah audit, sinkronkan T09 serta task dokumen yang diperiksa; buka kembali task turunan yang terdampak perubahan.
9. Laporkan kesiapan hanya untuk tahap yang seluruh task wajibnya selesai.

## Pemicu penggunaan

- Sebelum memulai produksi konten baru atau menyiapkan folder topik.
- Saat pengguna meminta task, todo, roadmap, checklist, atau SOP per konten.
- Saat menentukan pekerjaan berikutnya, memperbarui progres, atau memeriksa hambatan.
- Saat revisi mengubah artefak yang menjadi dependensi task lain.

## Yang tidak dilakukan

- Tidak menggantikan skill riset, naskah, audio, visual, animasi, generate, audit, atau metadata.
- Tidak otomatis menulis naskah, generate, editing, upload, atau publikasi karena task dibuat.
- Tidak menyimpan media atau subtitle hasil produksi di repository.
- Tidak membuka, memutar, mendengarkan, atau menonton media hasil produksi.
- Tidak menjalankan pemeriksaan audio T11 atau video T15; keduanya `TIDAK BERLAKU` dalam alur Kilo.
- Tidak memverifikasi sinkronisasi subtitle terhadap audio/video pada T13; T13 hanya menangani teks.
- Tidak mengubah status SELESAI tanpa kriteria dan bukti.
- Tidak memindahkan atau mengganti nama folder topik lama hanya untuk mengikuti contoh.

## Aturan wajib

1. Setiap folder konten aktif memiliki satu `task.md`.
2. T00–T19 menggunakan ID stabil; task yang tidak berlaku diberi alasan, bukan dihapus.
3. Setiap pekerjaan pada konten wajib membaca dan menyinkronkan `task.md` sebelum pekerjaan dilanjutkan dan sebelum pekerjaan diakhiri; pembaruan tidak menunggu permintaan khusus pengguna.
4. Status, bukti, ringkasan operasional, satu task berikutnya, dan hambatan diperbarui setelah perubahan artefak, audit, revisi, keputusan, kegagalan, atau konfirmasi progres.
5. Keberadaan artefak tidak sama dengan kelulusan audit.
6. Setelah draf naskah, wajib lakukan putaran riset tambahan dan sampaikan rekomendasi pengayaan sebelum audit final naskah. Naskah master, semua TTS per provider, arahan video, dan arahan animasi/audio harus diperiksa terhadap skill pemilik masing-masing sebelum T09. Audit pra-generate wajib LULUS sebelum generate audio/visual; jangan generate untuk menguji draft.
7. T13 hanya memeriksa atau menyiapkan teks subtitle/caption terhadap naskah/TTS tertulis. Kilo tidak memeriksa audio/video atau sinkronisasi aktual.
8. Semua media serta file editing disimpan di luar repository.
9. T15 `TIDAK BERLAKU` untuk Kilo dan bukan gerbang produksi/publikasi. Status T10, T12, dan T14 hanya diperbarui berdasarkan konfirmasi pengguna; publikasi selesai hanya setelah T17 memiliki bukti.
10. Strategi T19 harus berasal dari nilai cerita dan janji channel yang realistis; jangan memaksakan CTA atau mengakali interaksi.
