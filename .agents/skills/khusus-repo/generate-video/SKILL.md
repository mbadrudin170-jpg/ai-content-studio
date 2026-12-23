---
name: generate-video
description: Wajib dibaca saat merencanakan atau menjalankan generate video — voice, visual, audio, sinkronisasi, dan editing — setelah naskah dan arahan final serta audit keselarasan LULUS; memastikan output media nyata dan tidak menyimpan biner di repository.
metadata:
  scope: khusus-repo
  category: video-production
---

# Generate Video

## Tujuan

Menjalankan tahap produksi/media untuk video panjang atau pendek: mengubah naskah final, arahan visual/audio, dan daftar tag menjadi berkas voice, aset visual, mix, dan video hasil yang terverifikasi. Skill ini adalah pelaksana generate, bukan penulis naskah atau penyusun arahan visual.

## Peran AI

- Mengoordinasikan generate sesuai urutan dan ketergantungan: voice, visual, musik/efek, assembly/sinkronisasi, dan editing.
- Memastikan setiap generate mengikuti naskah final dan arahan final; tidak menambahkan narasi, tokoh, lokasi, angka, atau detail visual yang tidak ada.
- Membedakan antara membuat aset, merangkai video, dan mengklaim berhasil. Hanya klaim berhasil bila ada berkas output nyata dan hasil pemeriksaan.
- Menyimpan semua media di luar repository; repository hanya berisi teks dan dokumentasi produksi.

## Kapan wajib digunakan

- Pengguna meminta “generate video”, membuat video, merender animasi, membuat voice-over, menggenerate gambar/video per adegan, menyusun mix, atau mengekspor master/Shorts.
- Naskah dan arahan sudah final dan audit LULUS, atau pengguna meminta generate setelah tahap itu disiapkan.
- Ada alat generate (TTS, generator visual/video, renderer, editor) yang perlu dipakai atau diverifikasi.
- Ada permintaan clipping Shorts dari master, regenerasi segmen, atau reparasi output.

Jangan gunakan skill ini untuk:

- Menulis atau merevisi naskah voice; gunakan `naskah-voice`.
- Menyusun storyboard/arahan visual; gunakan `video-panjang-arahan-video` atau `video-pendek-arahan-video`.
- Menyiapkan atau memperbaiki file TTS final dan tag; gunakan `audio-voice-over`.
- Riset/fakta; gunakan `verifikasi-fakta-dan-sumber`.
- Membuat atau mengedit skill; gunakan `membuat-dan-edit-skill`.

## Prasyarat dan gerbang

1. Brief jelas: panjang/pendek, master/clipping, durasi, rasio, audiens, bahasa, jumlah pembicara, dan batasan.
2. `naskah-voice.md` final (`NASKAH_FINAL`) dan `arahan-video.md` final (`ARAHAN_FINAL`) ada dan utuh.
3. Analisis keselarasan tahap 3 berstatus `LULUS` dengan temuan/bukti. Jika `GAGAL` atau belum ada, hentikan dan perbaiki dulu; jangan generate.
4. Alat dan jalur output lokal di luar repository tersedia. Tentukan alat per kebutuhan (TTS, generator visual/video, renderer, editor) dan bahwa output dapat diverifikasi.
5. Kontinuitas properti visual dan daftar tag model sudah tersedia. Untuk audio, baca seluruh `tag/tag_elevenLabs.md` dan `tag/tag_google.md` sesuai model yang dipakai. Bila ada lebih dari satu file `arahan-voice/` pada topik, semua file harus memakai naskah dan satu arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.
6. Jika ini clipping dari master: master dan konteks segmen tersedia; generate ulang hanya segmen yang memang perlu.

Jika prasyarat tidak terpenuhi, jelaskan yang kurang dan hentikan bagian yang bergantung padanya. Jangan mengklaim generate dimulai atau selesai hanya karena prompt atau skrip ditulis.

## Kontrak tiga keluaran

Setiap generate video yang menghasilkan media harus menghasilkan tiga keluaran:

1. **Video** — file hasil render/sinkron di lokasi lokal di luar repository; dilaporkan path, durasi, dan resolusi/fps bila dikenal. Tidak disimpan dan tidak di-commit di repository.
2. **Kode Python** — skrip pembuat/renderer (mis. PyCairo/FFmpeg) disimpan sebagai teks di repository, mis. `<topik>/visual/<slug>_render.py`, sehingga visual dapat dibuat ulang. Untuk jalur generate non-Python (mis. generator video AI), catat bahwa tidak ada kode Python dan sebutkan alat/command yang dipakai.
3. **Skill referensi per video** — `video-<slug>` di `.agents/skills/khusus-repo/` plus entri di `.agents/rules/skill_index/khusus-repo.md`, memuat desain visual, prompt, struktur adegan, jalur skrip, dan path video sebagai referensi untuk konten mendatang. Skill ini bukan untuk meregenerate video yang sama.

Ketiga keluaran wajib dilaporkan bersama hasil pemeriksaan. Jika satu keluaran tidak dibuat (mis. video non-Python atau generate tanpa renderer), nyatakan secara eksplisit dan jelaskan alasannya; jangan menyiratkan kelengkapan yang tidak ada.

## Alur kerja

1. **Baca sumber.** Baca naskah final, arahan video, `kerangka.md` bila ada, dan file TTS final di `arahan-voice/` secara lengkap. Petakan bagian/adegan/klip ke teks ucapan, prompt visual, tag audio, timing, dan transisi. Pastikan tidak ada narasi di arahan yang tidak ada di naskah dan `kerangka.md` merepresentasikan struktur naskah terbaru tanpa bagian usang atau bagian penting yang hilang.
2. **Rencana generate.** Tentukan urutan dan ketergantungan: voice biasanya dasar timing; visual mengikuti shot; musik/efek setelah bentuk adegan jelas; assembly terakhir. Pisahkan pekerjaan independen agar dapat dijalankan paralel bila alat mendukung. Tetapkan satu aksi utama per klip dan hindari generate berlebih.
3. **Generate voice.** Salin kata-kata dari naskah tanpa mengubah isi; tempel tag resmi inline hanya di file TTS final dan hanya dari provider yang dipakai. Gunakan model suara/voice sesuai brief; jangan mencampur tag ElevenLabs/Gemini tanpa pemisahan. Semua file provider pada topik memakai naskah dan arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme. Periksa pengucapan, jeda, dan panjang segmen.
4. **Generate visual.** Jalankan prompt/shot sesuai arahan; jaga konsistensi karakter, lokasi, properti, palet, dan gaya. Untuk animasi Cairo, ikuti `render-animasi-cairo` dan renderer proyek; jangan membuat renderer/helper baru bila yang ada sudah sesuai. Simpan aset di luar repository.
5. **Generate audio pendukung.** Musik, efek suara, dan vokalisasi hanya bila diperlukan dan sesuai adegan; pastikan tidak menutupi dialog. Catat kebutuhan lisensi/sumber bila relevan; jangan mengarang status lisensi.
6. **Assemble dan sinkronkan.** Susun segmen menurut urutan naskah/storyboard; segarkan voice dengan visual dan gerakan; atur level, jeda, transisi, dan penurunan volume musik sesuai arahan. Buat master panjang; untuk Shorts, potong dari master dengan konteks cukup dan sesuaikan rasio/framing/subtitle bila perlu.
7. **Verifikasi output.** Periksa keberadaan berkas, durasi, resolusi/fps, audio tersinkron, tidak ada potongan/tumpang tindih, kata ucapan sesuai naskah, tag sesuai model, fakta visual sesuai riset, dan kontinuitas. Untuk tiga keluaran, pastikan video ada di luar repo, skrip Python ada di repo sebagai teks, dan skill referensi per video terdaftar di indeks. Putar/uji playing bila dimungkinkan. Laporkan path, durasi, resolusi, dan hasil pemeriksaan secara nyata.
8. **Laporkan batas.** Sebut alat/command, output yang dibuat, dan hal yang tidak dapat diverifikasi. Jika alat gagal atau output tidak ada, hentikan dan jangan mengklaim berhasil.

## Format pelaporan

Sertakan skill yang dipakai, input final yang dipakai, alat/command generate, daftar tiga keluaran (video di luar repo, kode Python di repo, skill referensi per video) dengan path/durasi/resolusi/fps bila dikenal, hasil pemeriksaan, dan keterbatasan. Jangan menyertakan biner media di chat atau repository; arahkan ke path lokal.

## Batas repository

- Repository hanya untuk teks dan dokumentasi produksi, termasuk skrip Python. Jangan menaruh audio, gambar, animasi, video, atau arsip media di repository.
- Simpan semua hasil generate/editing di luar repository.
- Jangan membuat folder `shorts/`; materi teks Shorts mandiri di dalam folder topik, media Shorts di luar repository.
- Jangan mengunggah media besar ke Git/GitHub.
- Jangan commit tanpa persetujuan eksplisit; jika commit, periksa status/diff dan hanya file teks relevan.

## Integrasi dan urutan skill

- `naskah-voice`: sumber kata ucapan final.
- `video-panjang-arahan-video` / `video-pendek-arahan-video`: sumber shot, prompt, timing, dan kontinuitas.
- `audio-voice-over`: file TTS final di `arahan-voice/` per provider (narasi + tag resmi) dan dokumentasi tag di `tag/`.
- `verifikasi-fakta-dan-sumber`: batas klaim dan konteks faktual.
- `render-animasi-cairo`: implementasi/rendering Cairo bila relevan, termasuk skrip Python lengkap dan skill referensi per video.
- `produksi-video-konsisten`: gerbang empat tahap dan status `LULUS`.
- `panduan-pembuatan-skill` dan `skill-index`: bila membuat skill referensi per video baru dan mendaftarkannya ke indeks.

## Gotchas

- Generate sebelum `NASKAH_FINAL`/`ARAHAN_FINAL` atau audit `LULUS`.
- Menganggap menulis prompt/skrip sama dengan menghasilkan media.
- Mengklaim render/generate berhasil tanpa berkas output atau pemeriksaan.
- Menaruh media biner di repository atau membuat folder `shorts/`.
- Mengubah naskah/arahan saat generate untuk menyesuaikan hasil.
- Memakai tag model salah, mencampur ElevenLabs/Gemini, atau menyusun file provider independen tanpa satu arahan universal dan perbandingan lintas file.
- Mengabaikan kesesuaian `kerangka.md` dengan naskah saat struktur/alur berubah; kerangka tidak boleh berisi bagian usang atau melewatkan bagian penting.
- Regenerasi seluruh master untuk clipping; potong segmen yang dibutuhkan.
- Mengabaikan kontinuitas karakter/lokasi/properti/gaya.
- Membuat musik/efek yang menutupi dialog atau tidak sesuai adegan.
- Membiarkan audio/visual tumpang tindih, terpotong, atau tidak sinkron.
- Mengarang durasi/resolusi/lisensi/output yang tidak diketahui.
- Melaporkan selesai tanpa menyebut alat, output, dan batasan.
- Menganggap generate selesai hanya karena video ada, tanpa kode Python atau skill referensi per video.
- Menyimpan skrip Python sebagai biner/arsip atau tidak melaporkan path-nya.
- Membuat skill referensi per video tanpa mendaftarkannya ke indeks atau tanpa deskripsi frontmatter yang konsisten.