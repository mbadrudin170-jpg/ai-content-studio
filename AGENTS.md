# AGENTS.md

Instruksi global untuk seluruh pekerjaan di repository `video_short`.

## Tujuan repository

Repository ini menyimpan materi produksi video berbasis teks Markdown. Setiap topik video memiliki dua file produksi utama yang terpisah: naskah khusus voice dan arahan khusus video. Catatan riset/sumber dapat menjadi dokumen pendukung tersendiri bila diperlukan untuk verifikasi fakta.

## Aturan global

1. Sebelum bekerja, baca instruksi root dan setiap `AGENTS.md` yang berlaku pada direktori target.
2. Gunakan Bahasa Indonesia untuk komunikasi dan materi produksi. Pertahankan nama resmi model, fitur, API, dan parameter teknis bila diperlukan.
3. Default: satu pembicara, audiens umum, video di bawah satu menit, kecuali pengguna menentukan lain.
4. Tulis naskah sebagai ucapan alami yang berbicara langsung kepada pendengar, bukan artikel atau laporan yang dibacakan.
5. Jangan mengarang fakta, angka, kutipan, sumber, atau detail kejadian. Untuk klaim faktual, wajib ikuti `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md`.
6. Sebelum membuat atau mengubah file, baca skill yang relevan.
7. Jangan melakukan commit tanpa persetujuan eksplisit pengguna. Pesan commit harus singkat dalam Bahasa Indonesia.
8. Jangan mengubah `.kilo2/kilo2.json` tanpa instruksi eksplisit.
9. Jangan membuat atau merender video, animasi, gambar, audio, atau media biner di repository. Simpan hanya materi berbasis teks.

## Standar dua file produksi

Setiap video/topik yang diproduksi harus memiliki dua file utama di direktori topiknya:

- `naskah-voice.md`: hanya berisi teks yang benar-benar diucapkan. Tidak boleh berisi judul, metadata, timestamp, label pembicara, arahan emosi, ekspresi, visual, kamera, musik, efek suara, prompt, atau catatan produksi. Paragraf dan tanda baca boleh dipakai untuk membantu jeda, tetapi seluruh isi harus dapat langsung diberikan ke generator voice tanpa dibersihkan.
- `arahan-video.md`: berisi panduan visual per adegan dan per kalimat. Setiap kutipan narasi harus sama persis dengan teks di `naskah-voice.md`. Kutipan hanya menjadi penanda sinkronisasi, bukan teks tambahan untuk voice. Jangan menulis ulang, meringkas, atau mengubah narasi di file ini.

### Isi arahan video

Untuk setiap kalimat atau unit ucapan yang perlu divisualkan, jelaskan secara spesifik:
- nomor adegan, urutan, dan perkiraan durasi/timing;
- kutipan kalimat yang persis sama dengan file voice;
- subjek/karakter dan aksi yang terlihat;
- ekspresi wajah, bahasa tubuh, dan perubahan emosi;
- suasana adegan, latar, waktu, cuaca, properti, dan pencahayaan;
- komposisi, ukuran shot, sudut, serta gerakan kamera;
- gerakan animasi dari kondisi awal ke kondisi akhir;
- transisi dan hubungan dengan adegan berikutnya;
- prompt siap pakai untuk generator gambar/video bila diperlukan;
- batasan/negative prompt bila generator mendukungnya.

Satu adegan sebaiknya memiliki satu aksi visual utama. Arahan visual harus membantu menjelaskan atau memperkuat ucapan, bukan menggambarkan hal yang tidak berkaitan. Tetapkan panduan konsistensi karakter, gaya, dan lokasi agar tidak berubah tanpa alasan cerita.

## Aturan sinkronisasi dan revisi

1. `naskah-voice.md` adalah sumber kebenaran untuk semua kata yang diucapkan.
2. `arahan-video.md` wajib merujuk ke kalimat yang ada di file voice dan mempertahankan teksnya secara persis.
3. Jangan menambahkan dialog, narasi, teks voice, atau kalimat baru hanya di file arahan video.
4. Jika naskah voice berubah, cari semua kutipan terkait di arahan video dan sinkronkan tanpa mengubah maksud visual yang masih sesuai.
5. Jika arahan visual berubah, jangan mengubah file voice.
6. Jika satu kalimat dipecah menjadi beberapa shot, ulangi kutipan yang sama sebagai acuan atau rujuk rentang kalimat yang jelas; jangan membuat versi narasi alternatif.
7. Sebelum menyerahkan hasil, bandingkan seluruh kutipan di arahan video dengan file voice dan pastikan tidak ada kalimat yang hilang, berubah, atau muncul hanya di salah satu sisi.
8. Jangan memasukkan catatan sumber atau proses verifikasi ke file voice. Simpan sebagai dokumen pendukung terpisah jika diperlukan.

## Penggunaan skill

- Penulisan/revisi voice: `.agents/skills/video-short-naskah/SKILL.md` dan `.agents/skills/peracikan-ucapan-natural/SKILL.md`.
- Arahan adegan, storyboard, prompt, ekspresi, animasi, dan kamera: `.agents/skills/video-short-arahan-video/SKILL.md`.
- Klaim faktual: `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md`.
- Produksi menyeluruh: gunakan skill produksi video yang relevan dan tetap hasilkan dua file utama secara terpisah.

## Struktur topik

Contoh:

```text
topik/nama-topik/
├── naskah-voice.md
├── arahan-video.md
└── catatan-sumber.md  # bila diperlukan untuk riset/verifikasi
```

Jangan membuat file gabungan yang mencampur teks voice dengan instruksi visual sebagai pengganti dua file utama.

## Izin dan batasan

- Periksa status dan diff sebelum commit; commit hanya file yang relevan.
- Jangan amend commit lama, force push, mengubah workflow CI, atau memicu build/deploy kecuali diminta secara eksplisit.
- Jangan mengubah file rahasia seperti `.env`.
