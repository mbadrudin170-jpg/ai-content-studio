# Changelog — Ngonten AI Edition

## Branding

- Identitas skill diperbarui menjadi **Ngonten AI — POV Disaster Video Generator**.
- Branding hanya tampil pada metadata, dokumentasi, dan pengenalan skill; tidak ada logo, watermark, intro, outro, atau promosi di video hasil render.

## Fokus kualitas

1. **Hook dan cliffhanger:** hook 0–3 detik, eskalasi sebab-akibat, micro-cliffhanger, cliffhanger konkret, dan pilihan A/B dengan konsekuensi berbeda yang sama-sama berisiko.
2. **Konsistensi visual:** panduan character bible, identitas warna/siluet/suara, staging karakter, lokasi, lingkungan, dan objek berdasarkan properti yang didukung engine.
3. **Validasi JSON:** pemeriksaan tipe dan struktur nested, ID tokoh, titik lokasi, aksi, efek, warna HEX, suara, tips, durasi, key duplikat, serta larangan unsur zombie.
4. **Batas genre:** cerita hanya berfokus pada bencana, kecelakaan, kegagalan infrastruktur, dan penyelamatan realistis; zombie, mayat hidup, wabah zombie, dan transformasi monster dilarang.

## Batasan kompatibilitas

- `scripts/engine.js` tidak diubah.
- Perubahan Python terbatas pada validasi input dan penanganan parse JSON; timeline dan fungsi render tidak diubah.
- Aset, library Three.js, material, geometri, animasi, kamera, audio mixing, timing, dan encoding MP4 tidak diubah.
- Validator hanya membaca dan memeriksa; tidak mengisi otomatis atau menulis ulang JSON.

## Validasi yang dijalankan

- `python -m py_compile scripts/make.py`
- `node --check scripts/engine.js`
- `python scripts/make.py examples/episode1.json --cek`
- Uji negatif: field zombie dan dialog yang menyebut zombie ditolak.

## Pembaruan format narasi TTS

- Menambahkan pertanyaan wajib untuk memilih Google AI Studio (Gemini TTS) atau ElevenLabs sebelum menyiapkan naskah TTS, kecuali pengguna sudah menyebutkannya.
- Menambahkan panduan expression tags terpisah: Gemini 3.8 memakai arahan Style terpisah dan tag vokal inline kurung sudut; Eleven v3/v4 memakai audio tags kurung siku.
- Menegaskan tag hanya berada di naskah TTS eksternal, bukan di `episode.json`/field `say`, agar renderer tidak membacakan tag.
- Tidak mengubah Core System, renderer, audio mixing, maupun perilaku render MP4.

## Pembaruan alur pemilihan tema

- Saat aktivasi untuk proyek baru, Claude menawarkan empat tema: bencana alam, kecelakaan, kegagalan infrastruktur, dan penyelamatan realistis.
- Claude menunggu pilihan tema sebelum membuat ide.
- Setelah tema dipilih, Claude menghasilkan tepat Top 10 ide yang berbeda, lengkap dengan premis, POV, tokoh pendukung, hook, ancaman, dan dilema cliffhanger.
- Pengguna memilih satu ide sebelum Claude menyusun naskah.
- Jika tema/ide/naskah sudah diberikan pengguna, tahap yang sudah terjawab dilewati tanpa menanyakan ulang.
- Tidak ada perubahan pada Core System atau proses rendering.
