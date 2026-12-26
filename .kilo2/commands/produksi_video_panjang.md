# Perintah: Produksi Video Panjang

## Tujuan

Mengarahkan Kilo Code membuat atau memelihara materi video panjang hanya ketika pengguna secara eksplisit meminta format legacy ini. YouTube Shorts tetap menjadi jalur produksi default repository.

## Gerbang penggunaan

Jalankan command ini hanya jika pengguna secara eksplisit meminta pembuatan atau pemeliharaan video panjang. Jangan menjalankannya sebagai langkah otomatis ketika pengguna meminta ide, riset, atau produksi YouTube Shorts. Untuk Shorts mandiri dari topik baru, gunakan alur Shorts; video panjang bukan prasyarat atau master wajib. Clipping dari materi panjang yang sudah ada hanya dilakukan atas permintaan eksplisit.

## Prosedur empat tahap wajib

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, serta skill dan command yang relevan.
2. **Tahap 1 — Naskah:** tentukan brief, riset dan verifikasi klaim, susun kerangka, tulis dan revisi naskah sampai final. Simpan hanya ucapan ke `naskah.md`; tandai `NASKAH_FINAL` di catatan kerja. Jangan membuat arahan visual pada tahap ini.
3. **Tahap 2 — Arahan video:** setelah naskah final, baca seluruh naskah lalu buat `arahan-video.md` dengan storyboard, kontinuitas, timing, dan kutipan voice yang identik. Tandai `ARAHAN_FINAL` di catatan kerja.
4. **Tahap 3 — Analisis keselarasan:** audit kedua file secara terpisah. Periksa kecocokan kutipan persis, cakupan semua narasi, kesesuaian makna dan urutan adegan, timing, fakta visual, serta kontinuitas. Keluarkan status `LULUS` atau `GAGAL` dengan temuan spesifik. Perbaiki lalu ulangi sampai lulus.
5. **File voice final:** simpan file siap-generate di `arahan-voice/`, satu file per provider (mis. `arahan-audio-google-ai-studio.md` atau `arahan-audio-elevenlabs.md`). File ini hanya berisi narasi final yang sama dengan `naskah.md` ditambah tag TTS resmi inline bila diperlukan; tidak ada heading, metadata, pemilihan model/voice, instruksi teknis, JSON, contoh, atau arahan visual/musik/editing. File langsung bisa ditempel ke generator tanpa membersihkan apa pun. Sebelum menyusun atau mengubahnya, baca seluruh file daftar tag yang sesuai (`tag/tag_elevenLabs.md` atau `tag/tag_google.md`). Gunakan hanya tag yang tercantum dan tempelkan langsung sebelum bagian ucapan yang dipengaruhi. Jangan mengarang atau mengandalkan ingatan tentang tag.
6. **Tahap 4 — Generate dan editing:** hanya mulai jika tahap 3 berstatus `LULUS`. Generate voice dan visual, sinkronkan, lalu edit video panjang master. Hasilkan tiga keluaran: video di luar repository, kode Python sebagai teks di repository (mis. `visual/<slug>_render.py`) bila ada renderer, dan skill referensi per video di `.agents/skills/khusus-repo/video-<slug>/` beserta entri indeks.
7. Simpan sumber di `riset-sumber.md` dan kerangka di `kerangka.md` bila diperlukan. Simpan skrip Python sebagai teks di repository dan seluruh media hasil generate/render secara lokal di luar repository.
8. Clipping Shorts dari video panjang hanya dilakukan bila pengguna secara khusus memintanya. Jika diminta, pilih segmen yang cukup konteks dan dapat dipahami sendiri, lalu potong secara lokal. Jangan mengarang timestamp atau membuat Shorts clipping secara otomatis setelah master selesai.

Jika naskah berubah setelah arahan dibuat atau audit dilakukan, batalkan status `LULUS`, perbarui bagian arahan yang terdampak, lalu ulangi tahap 3. Jangan menulis ulang arahan yang tidak terdampak.

## Aturan

- Jangan membuat file atau folder Shorts di repository.
- Jangan commit tanpa instruksi eksplisit.
- Jangan mengubah workflow, konfigurasi, atau file di luar cakupan.
- Jika ada fakta yang belum terverifikasi, jangan masukkan sebagai fakta dalam naskah final.
- Jika pengguna hanya meminta satu tahap, kerjakan tahap itu saja tanpa membuat seluruh paket produksi.
- Generate media wajib melaporkan tiga keluaran (video di luar repo, kode Python di repo, skill referensi per video); jika tidak ada kode Python karena jalur non-Python, nyatakan alasannya.
