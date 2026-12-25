---
name: generate-video
description: Wajib dibaca saat merencanakan atau menjalankan generate video — voice, visual, audio, sinkronisasi, dan editing — setelah naskah dan arahan final serta audit keselarasan LULUS; memastikan output media nyata dan tidak menyimpan biner di repository.
metadata:
  scope: khusus-repo
  category: video-production
---

# Generate Video

## Model rujukan: video_panjang/ibnbattuta

Folder `video_panjang/ibnbattuta/` adalah model rujukan WAJIB untuk generate **semua konten di folder `video_panjang/`** (tidak hanya video panjang, melainkan semua topik di dalamnya, termasuk `kertas`, `gajah-mada`, dan topik yang akan ditambahkan). Semua file produksi (`brief.md`, `naskah-voice.md`, `kerangka.md`, `riset-sumber.md`, `arahan-video.md`) harus final dan audit tahap 3 berstatus `LULUS` sebelum generate dimulai. Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `naskah-voice.md` — sumber kebenaran semua ucapan, teks murni tanpa judul/heading/metadata/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, subtitle);
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL`;
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing;
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider;
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan riset.

Topik yang sudah ada (`kertas`, `gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `video_panjang/ibnbattuta/`.

## Tujuan

Menjalankan tahap produksi/media: mengubah naskah final, arahan visual/audio, dan daftar tag menjadi berkas voice, aset visual, mix, dan video hasil yang terverifikasi. Skill ini pelaksana generate, bukan penulis naskah/penyusun arahan.

## Peran AI

- Mengoordinasikan generate sesuai urutan/ketergantungan: voice, visual, musik/efek, assembly/sinkronisasi, editing.
- Memastikan generate mengikuti naskah final dan arahan final; tidak menambah narasi/tokoh/lokasi/angka/detail visual yang tidak ada.
- Membedakan membuat aset, merangkai video, dan mengklaim berhasil. Hanya klaim berhasil bila ada berkas output nyata dan hasil pemeriksaan.
- Menyimpan semua media di luar repository; repository hanya teks/dokumentasi produksi.

## Kapan wajib digunakan

- Pengguna meminta generate video, merender animasi, membuat voice-over, menggenerate gambar/video per adegan, menyusun mix, mengekspor master/Shorts.
- Naskah dan arahan sudah final dan audit LULUS, atau pengguna meminta generate setelah tahap itu disiapkan.
- Ada alat generate (TTS, generator visual/video, renderer, editor) yang perlu dipakai/diverifikasi.
- Ada permintaan clipping Shorts dari master, regenerasi segmen, atau reparasi output.

Jangan gunakan untuk: menulis/merevisi naskah voice (`naskah-voice`); menyusun storyboard/arahan visual (`video-panjang-arahan-video`/`video-pendek-arahan-video`); menyiapkan/memperbaiki file TTS final dan tag (`audio-voice-over`); riset/fakta (`verifikasi-fakta-dan-sumber`); membuat/edit skill (`membuat-dan-edit-skill`).

## Prasyarat dan gerbang

1. Brief jelas: panjang/pendek, master/clipping, durasi, rasio, audiens, bahasa, jumlah pembicara, batasan.
2. `naskah-voice.md` final (`NASKAH_FINAL`) dan `arahan-video.md` final (`ARAHAN_FINAL`) ada dan utuh.
3. Analisis keselarasan tahap 3 berstatus `LULUS` dengan temuan/bukti. Jika `GAGAL`/belum ada, hentikan dan perbaiki dulu; jangan generate.
4. Alat dan jalur output lokal di luar repository tersedia; tentukan alat per kebutuhan dan bahwa output dapat diverifikasi.
5. Kontinuitas properti visual dan daftar tag model tersedia. Untuk audio, baca seluruh `tag/tag_elevenLabs.md` dan `tag/tag_google.md` sesuai model. Bila ada lebih dari satu file `arahan-voice/` pada topik, semua file harus memakai naskah dan satu arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.
6. Jika clipping dari master: master dan konteks segmen tersedia; generate ulang hanya segmen yang perlu.

Jika prasyarat tidak terpenuhi, jelaskan yang kurang dan hentikan bagian yang bergantung padanya. Jangan klaim generate dimulai/selesai hanya karena prompt/skrip ditulis.

## Kontrak tiga keluaran

Setiap generate video yang menghasilkan media harus menghasilkan:
1. **Video** — file hasil render/sinkron di lokasi lokal di luar repository; laporkan path, durasi, resolusi/fps bila dikenal. Tidak disimpan/di-commit di repository.
2. **Kode Python** — skrip pembuat/renderer (mis. PyCairo/FFmpeg) disimpan sebagai teks di repository, mis. `<topik>/visual/<slug>_render.py`, agar visual dapat dibuat ulang. Untuk jalur non-Python, catat tidak ada kode Python dan sebutkan alat/command yang dipakai.
3. **Skill referensi per video** — `video-<slug>` di `.agents/skills/khusus-repo/` plus entri di `.agents/rules/skill_index/khusus-repo.md`, memuat desain visual, prompt, struktur adegan, jalur skrip, dan path video sebagai referensi untuk konten mendatang. Skill ini bukan untuk meregenerate video yang sama.

Ketiga keluaran wajib dilaporkan bersama hasil pemeriksaan. Jika satu keluaran tidak dibuat, nyatakan eksplisit dan jelaskan alasannya; jangan menyiratkan kelengkapan yang tidak ada.

## Alur kerja

1. **Baca sumber.** Baca naskah final, arahan video, `kerangka.md` bila ada, dan file TTS final di `arahan-voice/` lengkap. Petakan bagian/adegan/klip ke teks ucapan, prompt visual, tag audio, timing, transisi. Pastikan tidak ada narasi di arahan yang tidak ada di naskah dan `kerangka.md` merepresentasikan struktur naskah terbaru tanpa bagian usang/hilang.
2. **Rencana generate.** Tentukan urutan/ketergantungan: voice dasar timing; visual mengikuti shot; musik/efek setelah bentuk adegan jelas; assembly terakhir. Pisahkan pekerjaan independen agar paralel bila alat mendukung. Tetapkan satu aksi utama per klip, hindari generate berlebih.
3. **Generate voice.** Salin kata-kata dari naskah tanpa mengubah isi; tempel tag resmi inline hanya di file TTS final dan hanya dari provider yang dipakai. Gunakan model suara/voice sesuai brief; jangan campur tag ElevenLabs/Gemini tanpa pemisahan. Semua file provider pada topik memakai naskah dan arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme. Periksa pengucapan, jeda, panjang segmen.
4. **Generate visual.** Jalankan prompt/shot sesuai arahan; jaga konsistensi karakter, lokasi, properti, palet, gaya. Untuk animasi Cairo, ikuti `render-animasi-cairo` dan renderer proyek; jangan membuat renderer/helper baru bila yang ada sesuai. Simpan aset di luar repository.
5. **Generate audio pendukung.** Musik, efek suara, vokalisasi hanya bila perlu dan sesuai adegan; pastikan tidak menutupi dialog. Catat kebutuhan lisensi/sumber bila relevan; jangan mengarang status lisensi.
6. **Assemble dan sinkronkan.** Susun segmen menurut urutan naskah/storyboard; segarkan voice dengan visual/gerakan; atur level, jeda, transisi, penurunan volume musik sesuai arahan. Buat master panjang; untuk Shorts, potong dari master dengan konteks cukup dan sesuaikan rasio/framing/subtitle bila perlu.
7. **Verifikasi output.** Periksa keberadaan berkas, durasi, resolusi/fps, audio tersinkron, tidak ada potongan/tumpang tindih, kata ucapan sesuai naskah, tag sesuai model, fakta visual sesuai riset, kontinuitas. Untuk tiga keluaran: video ada di luar repo, skrip Python ada di repo sebagai teks, skill referensi per video terdaftar di indeks. Putar/uji playing bila dimungkinkan. Laporkan path, durasi, resolusi, hasil pemeriksaan secara nyata.
8. **Laporkan batas.** Sebut alat/command, output yang dibuat, dan hal yang tidak dapat diverifikasi. Jika alat gagal/output tidak ada, hentikan dan jangan klaim berhasil.

## Format pelaporan

Sertakan skill yang dipakai, input final yang dipakai, alat/command generate, daftar tiga keluaran (video di luar repo, kode Python di repo, skill referensi per video) dengan path/durasi/resolusi/fps bila dikenal, hasil pemeriksaan, keterbatasan. Jangan sertakan biner media di chat/repository; arahkan ke path lokal.

## Batas repository

- Repository hanya teks dan dokumentasi produksi, termasuk skrip Python. Jangan taruh audio/gambar/animasi/video/arsip media di repository.
- Simpan semua hasil generate/editing di luar repository.
- Jangan buat folder `shorts/`; materi teks Shorts mandiri di dalam folder topik, media Shorts di luar repository.
- Jangan unggah media besar ke Git/GitHub.
- Jangan commit tanpa persetujuan eksplisit; jika commit, periksa status/diff dan hanya file teks relevan.

## Integrasi dan urutan skill

- `naskah-voice`: sumber kata ucapan final.
- `video-panjang-arahan-video` / `video-pendek-arahan-video`: sumber shot, prompt, timing, kontinuitas.
- `audio-voice-over`: file TTS final di `arahan-voice/` per provider (narasi + tag resmi) dan dokumentasi tag di `tag/`.
- `verifikasi-fakta-dan-sumber`: batas klaim dan konteks faktual.
- `render-animasi-cairo`: implementasi/rendering Cairo bila relevan, termasuk skrip Python lengkap dan skill referensi per video.
- `produksi-video-konsisten`: gerbang empat tahap dan status `LULUS`.
- `panduan-pembuatan-skill` dan `skill-index`: bila membuat skill referensi per video baru dan mendaftarkannya ke indeks.
- Model rujukan generate video panjang: `video_panjang/ibnbattuta/` — semua file produksi (brief.md, naskah-voice.md, kerangka.md, riset-sumber.md, arahan-video.md) harus final dan audit tahap 3 berstatus `LULUS` sebelum generate dimulai.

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
- Membuat skill referensi per video tanpa mendaftarkannya ke indeks atau tanpa deskripsi frontmatter konsisten.