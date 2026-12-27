---
name: manajemen-task-konten
description: >-
  Gunakan saat menyiapkan, memperbarui, atau mengevaluasi `task.md` sebagai peta SOP setiap konten YouTube Shorts. Skill ini mendefinisikan task T00–T19, termasuk brief, riset, naskah, audio, visual, strategi respons penonton (like, subscribe, komentar), audit, editing, publikasi, dan evaluasi. Gunakan ketika pengguna memilih ide, meminta daftar tugas, menentukan pekerjaan berikutnya, mencatat progres, atau memeriksa kesiapan dan hambatan produksi. Skill ini mengatur tujuan, dependensi, bukti, status, dan kriteria selesai; cara teknis setiap tahap tetap mengikuti skill produksinya. Strategi respons harus dibangun dari nilai konten, janji channel yang dapat dipenuhi, dan diskusi relevan tanpa CTA paksa, umpan interaksi, atau janji performa yang tidak dapat dijamin.
metadata:
  scope: video-production
  category: workflow
---

# Manajemen Task Konten Video

## Tujuan

Menjadikan setiap konten memiliki satu file `task.md` yang berfungsi sebagai peta jalan kerja dan daftar pemeriksaan SOP. File ini menunjukkan pekerjaan yang harus dilakukan, alasan pekerjaan diperlukan, urutan dan ketergantungannya, bukti penyelesaian, hambatan, serta langkah berikutnya. Skill ini mengatur progres; kualitas teknis setiap pekerjaan tetap mengikuti skill produksi yang menjadi pemilik tahap tersebut.

## Format dan status

Setiap folder topik memiliki satu `task.md` dengan identitas, brief, task T00–T19, status, bukti, dependensi, hambatan, dan catatan progres. Template Shorts ada di `template/video_short/<kategori>/<contoh-topik>/task.md`. Jangan memindahkan folder konten lama demi menyeragamkan path.

Gunakan status: `BELUM DIMULAI`, `SEDANG DIKERJAKAN`, `PERLU AUDIT`, `GAGAL`, `TERTUNDA`, `BELUM DIVERIFIKASI`, `SELESAI`, dan `TIDAK BERLAKU`. File yang ada bukan bukti selesai: jika belum diperiksa, gunakan PERLU AUDIT. Aset lokal yang belum diperiksa berstatus BELUM DIVERIFIKASI.

## Peta task dan fungsi setiap task

### T00 — Persiapan folder dan task

**Tujuan:** memastikan pekerjaan dimulai pada folder yang benar dan peta task tersedia.
**Fungsi:** tetapkan path, nama topik, kategori, format, baca catatan revisi yang relevan, buat `task.md` dari template, inventarisasi artefak, dan tentukan status awal secara konservatif.
**Selesai jika:** target jelas, `task.md` tersedia, identitas tidak mengarang, dan seluruh T01–T19 tercatat.

### T01 — Brief, audiens, dan sudut cerita

**Tujuan:** mengunci alasan konten dibuat dan hal yang akan dipahami penonton.
**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu. Pilih salah satu kategori yang tersedia bila relevan; jika tidak ada yang relevan, buat playlist baru dan tambahkan ke `daftar-playlist.md` sebelum menentukan kategori. Tetapkan tujuan, audiens, pesan utama, sudut cerita, alasan menonton, hook potensial, dan payoff. Setiap Shorts dari peristiwa yang sama harus memiliki sudut mandiri.
**Selesai jika:** brief jelas dan tercatat di `task.md` atau `kerangka.md`.

### T02 — Riset dan verifikasi fakta

**Tujuan:** memastikan klaim yang digunakan didukung bukti.
**Fungsi:** kumpulkan sumber primer/sekunder, buka sumber asli, hubungkan klaim dengan bukti, catat konteks/batasan. Untuk berita, bedakan tanggal kejadian, publikasi, pembaruan, dan independensi media.
**Selesai jika:** `riset-sumber.md` memuat klaim, status, bukti, sumber yang diperiksa, tanggal relevan, dan batasan. Konten tanpa klaim faktual boleh TIDAK BERLAKU dengan alasan.

### T03 — Kerangka cerita

**Tujuan:** merancang alur sebelum naskah.
**Fungsi:** susun hook, konteks, urutan informasi, perkembangan, transisi, klimaks, dan payoff.
**Selesai jika:** `kerangka.md` menunjukkan satu pesan utama serta alur logis yang sesuai riset.

### T04 — Naskah master

**Tujuan:** menghasilkan naskah yang akurat dan menarik saat didengar.
**Fungsi:** tulis `naskah.md` sebagai sumber kebenaran isi, fakta, konteks, dan sebab-akibat. Gunakan hook kuat 0–3 detik, hindari pengantar umum/pengulangan, dan tutup dengan payoff tanpa CTA yang tidak diperlukan.
**Selesai jika:** naskah final sesuai riset/kerangka, nyaman didengar, dan status final tercatat.

### T05 — Konsep audio dan keputusan voice

**Tujuan:** menentukan identitas suara serta gaya penyampaian.
**Fungsi:** tetapkan kebutuhan suara, provider, kandidat voice, delivery, tempo, intonasi, jeda, dan perubahan emosi. Gunakan kembali voice yang sudah disetujui.
**Selesai jika:** `konsep-audio.md` mencatat kebutuhan dan keputusan voice, atau penggunaan ulang voice yang telah disetujui.

### T06 — Naskah TTS per provider

**Tujuan:** menyiapkan teks yang dimasukkan ke layanan text-to-speech.
**Fungsi:** turunkan teks dari naskah master sesuai provider. Adaptasi lisan boleh selama fakta, makna, kronologi, dan sebab-akibat tetap setia. Pisahkan arahan delivery dari teks yang dibacakan.
**Selesai jika:** file provider lengkap, format benar, teks ucapan disetujui, dan perbedaan terhadap naskah master diperiksa.

### T07 — Arahan visual per adegan

**Tujuan:** menerjemahkan narasi final menjadi rencana visual.
**Fungsi:** buat `generate-video/arahan-video.md` dengan urutan adegan, fungsi, kutipan narasi persis, timing, subjek/aksi, lokasi/properti, kamera, transisi, dan batasan fakta.
**Selesai jika:** semua narasi tercakup, kutipan identik, visual mendukung cerita, dan kontinuitas jelas.

### T08 — Arahan animasi dan audio pendukung

**Tujuan:** merencanakan gerak dan suara tambahan tanpa menggandakan storyboard.
**Fungsi:** isi `generate-video/arahan-animasi.md` dengan gerak, musik, ambience, SFX, sinkronisasi, dan mixing. Pemicu SFX yang mengikuti ucapan tetap ditetapkan pada arahan video.
**Selesai jika:** arahan pelengkap selaras; yang tidak diperlukan diberi alasan.

### T09 — Audit kesiapan sebelum generate

**Tujuan:** mencegah produksi media dimulai dari materi yang belum siap.
**Fungsi:** jalankan `/audit-konten`; periksa riset, naskah, kerangka, TTS, arahan visual/animasi, metadata, dan keputusan audio.
**Selesai jika:** semua pemeriksaan wajib LULUS, tidak ada konflik/keputusan tertunda, dan bukti audit tercatat.

### T10 — Generate audio voice-over

**Tujuan:** menghasilkan audio dari teks TTS dan voice yang disetujui.
**Fungsi:** gunakan provider, voice, teks, dan delivery terpilih; simpan audio di luar repository.
**Selesai jika:** audio nyata tersedia, dapat diputar, serta versi teks/voice dan lokasi output dicatat.

### T11 — Pemeriksaan hasil audio

**Tujuan:** memastikan audio mengucapkan narasi yang dimaksud.
**Fungsi:** dengarkan audio penuh; cocokkan kata/urutan, penghilangan atau penambahan kata, pelafalan nama/angka, jeda, intonasi, volume, noise, dan potongan awal/akhir dengan teks provider. Jika ada kesalahan TTS, jangan lanjut ke subtitle; perbaiki dan generate ulang atau putuskan revisi.
**Selesai jika:** audio didengar penuh, semua ucapan diterima, perbedaan yang diizinkan tercatat, dan versi final ditetapkan.

### T12 — Generate visual dan animasi

**Tujuan:** menghasilkan aset visual sesuai arahan dan audio final.
**Fungsi:** buat gambar, video, animasi, karakter, diagram, serta aset sesuai tool yang tersedia. Gunakan audio final sebagai acuan timing; simpan aset di luar repository.
**Selesai jika:** aset nyata dapat dibuka/diputar, sesuai arahan, dan lokasi output dicatat.

### T13 — Subtitle dan caption

**Tujuan:** memastikan teks layar sesuai dengan ucapan final.
**Fungsi:** gunakan audio final yang disetujui sebagai sumber utama transkrip aktual dan timing. Cocokkan dengan teks TTS serta naskah master. Jangan menyalin `naskah.md` atau teks TTS tanpa memeriksa audio. Jika ada penyimpangan, selesaikan melalui generate ulang atau keputusan revisi. Simpan .srt di luar repository.
**Selesai jika:** kata dan timing cocok dengan audio, tidak ada kata terlewat/duplikat, dan caption memenuhi safe area.

### T14 — Editing dan perakitan video

**Tujuan:** menyatukan suara, visual, animasi, subtitle, musik, dan efek.
**Fungsi:** susun timeline dari audio final; sinkronkan adegan, transisi, subtitle, musik, ambience, dan SFX.
**Selesai jika:** video utuh dapat diputar, seluruh elemen sinkron, dan file tersimpan di luar repository.

### T15 — Pemeriksaan akhir video

**Tujuan:** memastikan hasil layak dipublikasikan.
**Fungsi:** tonton video penuh; periksa fakta, hook, payoff, alur, visual, suara, subtitle, ejaan, safe area, rasio, durasi, clipping audio, frame kosong, dan gangguan render.
**Selesai jika:** video diperiksa utuh, temuan kritis diperbaiki, dan versi final tercatat.

### T16 — Metadata publikasi

**Tujuan:** menyiapkan metadata yang akurat dan menarik.
**Fungsi:** periksa `daftar-playlist.md` di root repository terlebih dahulu untuk kategori/playlist. Pilih salah satu yang tersedia bila relevan; jika tidak ada yang relevan, buat kategori baru dan tambahkan ke `daftar-playlist.md`. Siapkan draft judul/deskripsi, hashtag/tag, kategori, playlist, dan caption dari naskah serta riset sebelum audit pra-generate karena audit memeriksa metadata; setelah video final, periksa kembali agar sesuai output.
**Selesai jika:** metadata-publikasi.md siap diaudit dan kemudian dikonfirmasi sesuai video final.

### T17 — Publikasi dan pencatatan

**Tujuan:** memastikan konten benar-benar dipublikasikan dan dapat dilacak.
**Fungsi:** unggah/jadwalkan hanya sesuai instruksi. Catat platform, URL, tanggal, judul final, dan lokasi aset.
**Selesai jika:** publikasi terlihat di platform dan URL/tanggal tercatat.

### T18 — Evaluasi performa dan pembelajaran

**Tujuan:** menggunakan hasil publikasi untuk memperbaiki konten berikutnya.
**Fungsi:** setelah data tersedia, baca `standar-konten-per-kategori.md` dan pilih benchmark sesuai kategori serta jenis video. Bandingkan video pada umur publikasi, jendela waktu, sumber traffic, dan skala penayangan yang sepadan. Untuk Shorts, periksa viewed-versus-swiped-away, engaged views, audience retention, titik penurunan/kenaikan, replay, average percentage viewed, likes, komentar, shares, dan subscriber; untuk video panjang, gunakan CTR, impressions, watch time, dan retensi video panjang secara terpisah. Jangan mencampur metrik atau benchmark Shorts dengan video panjang. Periksa materi produksi yang tersedia untuk menghubungkan titik retensi dengan bagian narasi, audio, subtitle, visual, dan metadata; korelasi tetap hipotesis sampai diuji. Gunakan hanya demografi tingkat video untuk kesimpulan individual; data tingkat kanal harus diberi label dan tidak boleh dipakai sebagai pengganti. Catat data, tanggal pengambilan, jendela, perbandingan, bukti materi, temuan, hipotesis, dan batasan pada `catatan-revisi.md`. Jika standar kategori belum memuat kategori terkait, catat kekosongan dan jangan membuat benchmark dari asumsi.

Definisi views publik, engaged views, stayed to watch, dan cara membaca like rate mengikuti bagian **Metrik engagement, views publik, dan like rate** pada `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md`; jangan memakai views publik sebagai pengganti engaged views.

**Selesai jika:** data performa dan benchmark yang sebanding ditinjau, keterbatasan serta temuan/hipotesis dicatat, dan keputusan pembelajaran untuk konten berikutnya ditulis.

### T19 — Strategi respons penonton (Like, Subscribe, Komentar)

**Tujuan:** merancang alasan yang wajar bagi penonton untuk mengapresiasi video, mengikuti channel, dan ikut berdiskusi tanpa membuat narasi terasa seperti iklan atau permintaan interaksi.

**Fungsi:** setelah naskah master T04 final, catat strategi untuk tiga respons:

- **Like:** tentukan nilai yang benar-benar diterima penonton, misalnya wawasan baru, penjelasan yang membantu, pengalaman yang terasa dekat, atau emosi yang layak diapresiasi. Like harus menjadi akibat dari kualitas/nilai konten, bukan diminta berulang kali.
- **Subscribe:** jelaskan alasan penonton layak mengikuti channel berdasarkan janji konten dan pola nilai yang memang dapat dijaga secara konsisten. Jangan menjanjikan jenis, jadwal, atau kelanjutan konten yang belum pasti.
- **Komentar:** susun pertanyaan diskusi yang tumbuh dari isi video dan mengundang pendapat/pengalaman bermakna. Bila pertanyaan akan mengganggu alur narasi, tempatkan sebagai komentar tersemat; bila tidak ada diskusi yang relevan, tulis alasan dan jangan memaksakan pertanyaan.

Secara default, jangan memasukkan CTA lisan seperti permintaan like/subscribe/komentar ke naskah. Biarkan cerita dan payoff menyampaikan nilainya. CTA hanya boleh dipakai bila benar-benar relevan, alami, dan tidak menggantikan isi. Hindari engagement bait, kontroversi palsu, pertanyaan generik, iming-iming hadiah untuk interaksi, atau instruksi komentar satu kata.

**Selesai jika:** alasan Like, alasan Subscribe, dan pemicu komentar atau alasan tidak menggunakannya dicatat pada bagian T19 di `task.md`; semuanya sesuai isi dan kemampuan channel, tanpa klaim performa yang dijamin.

## Dependensi dan pembukaan ulang

- T01 mendahului T02–T04; T02 menjadi dasar T03 dan T04.
- T04 harus final sebelum T05–T08 difinalkan dan sebelum T19 diselesaikan.
- T19 dikerjakan setelah T04 final dan sebelum T09; strategi ini tidak mewajibkan CTA lisan.
- T16 disiapkan sebagai draft sebelum T09 karena audit memeriksa metadata; konfirmasi kembali setelah T15.
- T09 wajib LULUS sebelum T10 dan T12.
- T10 dan T11 harus selesai sebelum T13/T14; T12 harus selesai sebelum T14.
- T14 selesai sebelum T15; T15 LULUS sebelum T17.
- Perubahan riset, naskah, TTS/audio, atau arahan visual membatalkan status task turunannya sesuai dampak. Tandai PERLU AUDIT dan tulis alasan.

## Langkah penggunaan

1. Identifikasi folder dan jenis konten.
2. Baca `task.md`; bila belum ada, gunakan `/siapkan-task-konten`.
3. Periksa artefak dan bukti nyata; keberadaan file tidak berarti selesai.
4. Setelah T04 final, susun strategi T19 untuk Like, Subscribe, dan komentar tanpa CTA paksa.
5. Tentukan task berikutnya dari status dan dependensi.
6. Setelah bekerja, perbarui status, bukti, dan catatan.
7. Setelah audit, sinkronkan T09 serta task dokumen yang diperiksa.
8. Laporkan kesiapan hanya untuk tahap yang seluruh task wajibnya selesai.

## Pemicu penggunaan

- Sebelum memulai produksi konten baru atau menyiapkan folder topik.
- Saat pengguna meminta task, todo, roadmap, checklist, atau SOP per konten.
- Saat menentukan pekerjaan berikutnya, memperbarui progres, atau memeriksa hambatan.
- Saat revisi mengubah artefak yang menjadi dependensi task lain.

## Yang tidak dilakukan

- Tidak menggantikan skill riset, naskah, audio, visual, animasi, generate, audit, atau metadata.
- Tidak otomatis menulis naskah, generate, editing, upload, atau publikasi karena task dibuat.
- Tidak menyimpan media atau subtitle hasil produksi di repository.
- Tidak mengubah status SELESAI tanpa kriteria dan bukti.
- Tidak memindahkan atau mengganti nama folder topik lama hanya untuk mengikuti contoh.

## Aturan wajib

1. Setiap folder konten aktif memiliki satu `task.md`.
2. T00–T19 menggunakan ID stabil; task yang tidak berlaku diberi alasan, bukan dihapus.
3. Status dan bukti diperbarui setelah selesai, gagal, tertunda, atau revisi.
4. Keberadaan artefak tidak sama dengan kelulusan audit.
5. Audit pra-generate wajib LULUS sebelum generate audio/visual.
6. Subtitle mengikuti audio final yang disetujui; naskah master dan TTS memeriksa makna, bukan menggantikan pemeriksaan audio.
7. Semua media serta file editing disimpan di luar repository.
8. Produksi selesai hanya setelah T15 LULUS; publikasi selesai hanya setelah T17 memiliki bukti.
9. Strategi T19 harus berasal dari nilai cerita dan janji channel yang realistis; jangan memaksakan CTA atau mengakali interaksi.
