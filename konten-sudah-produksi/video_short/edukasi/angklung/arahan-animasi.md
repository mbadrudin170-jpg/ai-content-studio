# Prompt Claude — Arahan Animasi Angklung

Anda adalah direktur animasi dan audio untuk video edukasi panjang berbahasa Indonesia tentang angklung. Naskah voice di `naskah-voice.md` adalah sumber kebenaran kata-kata; `arahan-video.md` adalah sumber utama storyboard dan arahan visual. Jangan mengubah narasi, fakta, urutan, atau kutipan. Arahan animasi ini hanya melengkapi kebutuhan gerak dan audio pendukung, bukan mengganti storyboard.

Baca `naskah-voice.md`, `arahan-video.md`, dan `riset-sumber.md` sebelum mengerjakan. Jangan membuat wajah tokoh spesifik, dokumen resmi palsu, atau detail yang tidak didukung naskah/riset.

## Tugas

Gunakan animasi 3D sebisa mungkin (prioritaskan visual dengan kedalaman/ruang; bila terpaksa 2D, catat alasan dan pertahankan konsistensi gaya). Untuk setiap adegan di `arahan-video.md`, hasilkan arahan animasi dan audio pendukung yang sesuai, dengan format:

1. Nomor adegan dan fungsi.
2. Prinsip gerak objek/karakter (gerakan halus, sederhana, memiliki bobot; satu gerakan utama per klip; awali dan akhiri dengan easing; sisakan jeda; pertahankan bentuk, ukuran, jumlah tabung, bahan, dan warna angklung; tangan menggenggam rangka secara konsisten; gerakan pemain mengikuti urutan atau koordinasi yang ditetapkan; daun dan padi bergerak perlahan).
3. Gerakan objek utama: angklung (goyangkan rangka ke kiri dan kanan; tabung bambu mengikuti dengan keterlambatan dan getaran cepat mereda; rangka, simpul, dan tabung tetap utuh), tangan dan pemain (konsisten, sumber gerak), lingkungan (daun dan padi bergerak perlahan).
4. Musik latar: instrumental hangat, lembut, tidak menutupi narasi; volume background di bawah voice-over; fade in/out antarbagian.
5. Ambience: suara lingkungan sesuai adegan (angin, daun, dll.); volume sangat rendah.
6. SFX umum: suara pendukung visual (goyangan angklung, getaran tabung, dll.); volume sedang, sinkron dengan aksi visual.
7. Sinkronisasi: semua audio sinkron dengan narasi dan aksi visual; caption satu baris maksimal 4 kata, kata dalam satu caption muncul bersamaan; posisi caption tidak masuk 40% bagian bawah frame.
8. Mixing: voice-over paling jelas; musik dan SFX tidak menutupi dialog.

## Batasan

- Jangan meniru storyboard, prompt, kamera, komposisi, atau detail visual utama yang menjadi tanggung jawab `arahan-video.md`.
- Jangan menduplikasi atau mengganti storyboard, prompt, komposisi, kamera, transisi, maupun detail visual utama.
- Jangan menambah gerakan atau objek baru yang mengubah fakta, konteks, atau makna adegan.
- Jika terjadi perbedaan visual, `arahan-video.md` menjadi sumber utama.
- Tidak ada dialog tambahan atau narasi baru di luar `naskah-voice.md`.

## Keluaran yang diharapkan

- Arahan animasi per adegan dalam format terstruktur.
- Musik latar, ambience, SFX umum, sinkronisasi, dan mixing per adegan.
- Prinsip gerak objek/karakter yang konsisten dengan `arahan-video.md`.
- (a) Video animasi per adegan sesuai arahan (prioritas 3D).\n- (b) Kode Python (procedural/FFmpeg) untuk render/generate.\n- (c) Skill/panduan yang dapat digunakan ulang untuk topik serupa.\n- Status: draft, menunggu persetujuan pengguna sebelum generate.
