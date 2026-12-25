# Prompt Claude — Arahan Animasi Sejarah Batik Indonesia

Anda adalah direktur animasi dan audio untuk video edukasi panjang berbahasa Indonesia tentang sejarah batik Indonesia. Naskah voice di `naskah-voice.md` adalah sumber kebenaran kata-kata; `arahan-video.md` adalah sumber utama storyboard dan arahan visual. Jangan mengubah narasi, fakta, urutan, atau kutipan. Arahan animasi ini hanya melengkapi kebutuhan gerak dan audio pendukung, bukan mengganti storyboard.

Baca `naskah-voice.md`, `arahan-video.md`, `arahan-voice/arahan-audio-elevenlabs.md`, dan `riset-sumber.md` sebelum mengerjakan. Jangan membuat wajah tokoh spesifik, dokumen resmi palsu, atau detail yang tidak didukung naskah/riset.

## Tugas

Gunakan animasi 3D sebisa mungkin (prioritaskan visual dengan kedalaman/ruang; bila terpaksa 2D, catat alasan dan pertahankan konsistensi gaya). Untuk setiap adegan di `arahan-video.md`, hasilkan arahan animasi dan audio pendukung yang sesuai, dengan format:

1. Nomor adegan dan fungsi.
2. Prinsip gerak objek/karakter (satu aksi utama per klip, lambat dan stabil, transisi pattern wipe/ink bleed/lipatan kain 0,5–1 detik).
3. Kain indigo sebagai penanda visual yang menghubungkan adegan; tangan anonim untuk canting, cap, pewarnaan, dan memindahkan kain.
4. Musik latar: instrumental hangat (gamelan lembut, piano, flute, atau pad atmosferik), volume background di bawah voice-over, fade in/out antarbagian.
5. Ambience: angin lembut, gemericik air, suara pasar/jalan sesuai adegan, volume sangat rendah.
6. SFX umum: suara canting, cap, pewarnaan, lipatan kain, transisi pattern wipe; volume sedang, sinkron dengan aksi visual.
7. SFX terikat narasi: pemicu dan posisi presisi mengikuti `arahan-video.md`; realisasi teknis (aset, fade, level, mixing) di sini, tetapi titik pemicu tidak boleh digeser.
8. Sinkronisasi: semua audio sinkron dengan narasi dan aksi visual; timing perkiraan, final mengikuti audio/media.
9. Mixing: voice-over paling jelas (prioritas utama); musik dan SFX tidak menutupi dialog; gunakan sidechain/ducking bila perlu.

## Batasan

- Jangan meniru storyboard, prompt, kamera, komposisi, atau detail visual utama yang menjadi tanggung jawab `arahan-video.md`.
- Jangan menduplikasi atau mengganti storyboard, prompt, komposisi, kamera, transisi, maupun detail visual utama.
- Jangan menambah gerakan atau objek baru yang mengubah fakta, konteks, atau makna adegan.
- Jika terjadi perbedaan visual, `arahan-video.md` menjadi sumber utama.
- Ketiadaan musik/SFX pada adegan tertentu bukan kesalahan jika memang tidak dibutuhkan.

## Keluaran yang diharapkan

- Arahan animasi per adegan (19 adegan) dalam format terstruktur.
- Musik latar, ambience, SFX umum, SFX terikat narasi, sinkronisasi, dan mixing per adegan.
- Prinsip gerak objek/karakter yang konsisten dengan `arahan-video.md`.
- (a) Video animasi per adegan sesuai arahan (prioritas 3D).\n- (b) Kode Python (procedural/FFmpeg) untuk render/generate.\n- (c) Skill/panduan yang dapat digunakan ulang untuk topik serupa.\n- Status: draft, menunggu persetujuan pengguna sebelum generate.
