# Prompt Claude — Arahan Animasi Proklamasi Kemerdekaan Indonesia 17 Agustus 1945

Anda adalah direktur animasi dan audio untuk lima video pendek/Shorts berdurasi 45 detik per episode tentang proklamasi kemerdekaan Indonesia 17 Agustus 1945. Naskah voice di `naskah-voice.md` adalah sumber kebenaran kata-kata; `arahan-video.md` adalah sumber utama storyboard dan arahan visual. Jangan mengubah narasi, fakta, urutan, atau kutipan. Arahan animasi ini hanya melengkapi kebutuhan gerak dan audio pendukung, bukan mengganti storyboard.

Baca `naskah-voice.md`, `arahan-video.md`, dan `riset-sumber.md` sebelum mengerjakan. Jangan membuat wajah tokoh spesifik, dokumen resmi palsu, atau detail yang tidak didukung naskah/riset.

## Tugas

Gunakan animasi 3D sebisa mungkin (prioritaskan visual dengan kedalaman/ruang; bila terpaksa 2D, catat alasan dan pertahankan konsistensi gaya). Untuk setiap adegan di `arahan-video.md`, hasilkan arahan animasi dan audio pendukung yang sesuai, dengan format:

1. Nomor adegan dan fungsi.
2. Prinsip gerak objek/karakter (gerakan lambat dan stabil untuk suasana sejarah yang dihargai; transisi pattern wipe/ink bleed/lipatan kain 0,5–1 detik; objek properti bergerak dengan fisika halus; karakter anonim tanpa wajah spesifik).
3. Musik latar: karakter musik sesuai fungsi adegan (instrumentasi tradisional Indonesia, nada rendah, nada cepat, nada formal, musik perayaan, nada historis, nada hormat); volume background di bawah voice-over, fade-out 0,5–1,5 detik.
4. Ambience: suara lingkungan sesuai fungsi adegan (angin, bicara ramai, kertas, mesin ketik, nyanyi, dll.); volume rendah–sedang, berlanjut lintas adegan bila lokasi sama.
5. SFX umum: suara pendukung visual (teks muncul, deru awan, mesin ketik, bendera berkibar, dll.); volume rendah, sinkron dengan aksi visual; tidak ada SFX yang wajib muncul tepat pada kata/frasa narator.
6. Sinkronisasi: semua audio sinkron dengan narasi dan aksi visual; narasi selalu prioritas utama.
7. Mixing: voice-over paling jelas; musik dan ambience diturunkan volumenya bila narasi berbicara; elemen pendukung tidak menutupi suara pembicara.
8. Subtitle: ikuti Matriks subtitle di `arahan-video.md`; animasi tidak menambahkan, mengubah, atau menghapus teks subtitle, dan tidak menutupi area subtitle.

## Subtitle dan keterbacaan

- Subtitle ditangani di `arahan-video.md`; animasi tidak menambahkan, mengubah, atau menghapus teks subtitle.
- Animasi teks (kalender, dokumen, angka) harus berada di area atas/tengah atau selesai sebelum subtitle muncul; jangan menutupi subtitle di 30% bawah frame.
- Bila ada teks bersuper, animasikan di area berbeda atau berurutan; jangan tumpuk dengan subtitle.
- Subtitle memakai ejaan modern untuk narasi; dokumen sejarah di layar memakai ejaan asli. Animasi tidak boleh membuat subtitle/transkripsi modern dianggap salinan identik dokumen asli.
- Timing subtitle mengikuti Matriks subtitle di `arahan-video.md`; tampil minimal 1,5 detik atau sesuai frasa narasi, mana yang lebih pendek.
- Subtitle tanpa background, kontras tinggi; bila latar ramai, gunakan drop shadow tipis atau gelang transparan, bukan menambah lapisan visual yang ramai.

## Batasan

- Atribut pakaian karakter: gunakan hanya yang disebut naskah/riset atau sumber pendukung. Untuk adegan pembacaan, setelan jas putih; pembaca memakai peci hitam, teman tanpa peci. Jangan menambahkan detail seragam atau aksesori lain yang tidak didukung sumber.
- Jangan meniru storyboard, prompt, kamera, komposisi, atau detail visual utama yang menjadi tanggung jawab `arahan-video.md`.
- Jangan menduplikasi atau mengganti storyboard, prompt, komposisi, kamera, transisi, maupun detail visual utama.
- Jangan menambah gerakan atau objek baru yang mengubah fakta, konteks, atau makna adegan.
- Jika terjadi perbedaan visual, `arahan-video.md` menjadi sumber utama.
- Tidak ada dialog tambahan atau narasi baru di luar `naskah-voice.md`.

## Keluaran yang diharapkan

- Arahan animasi per adegan dalam format terstruktur.
- Musik latar, ambience, SFX umum, sinkronisasi, dan mixing per adegan.
- Prinsip gerak objek/karakter yang konsisten dengan `arahan-video.md`.
- (a) Video animasi per adegan sesuai arahan (prioritas 3D).
- (b) Kode Python (procedural/FFmpeg; visual 2D dapat memakai Cairo) untuk render/generate.
- (c) Skill/panduan yang dapat digunakan ulang untuk topik serupa.
- Status: draft, menunggu persetujuan pengguna sebelum generate.
