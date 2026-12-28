---
name: arahan-video
description: Gunakan saat menyusun, memeriksa, atau merevisi arahan video dan animasi agar storyboard, visual, gerak, audio pendukung, sinkronisasi, dan timing konsisten dengan naskah final serta riset.
metadata:
  scope: khusus-repo
  category: video-production
---

# Skill Konsistensi Arahan Video

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk konsistensi **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code (tag klaim `[FAKTA]` / `[KLAIM CATATAN]` / `[BELUM TERKONFIRMASI]`, penanda `[ILUSTRASI AI]`);
- `naskah.md` — sumber kebenaran narasi dengan `Peta Struktur Cerita` untuk penanda non-ucapan dan `Naskah TTS` untuk teks ucapan murni; bagian `Naskah TTS` tidak berisi heading/metadata/timestamp/label pembicara/arahan/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `generate-video/arahan-video.md` — panduan kontinuitas (karakter pada tiga usia, pakaian, lokasi, palet warna, bahasa kamera, visual abstrak, musik, ambience), struktur per adegan (kutipan voice persis, subjek dan aksi, ekspresi/bahasa tubuh, latar dan suasana, pencahayaan/warna, kamera/komposisi, gerakan animasi, transisi, prompt gambar/keyframe, prompt video, batasan), dan pemeriksaan sinkronisasi dengan status `LULUS`/`GAGAL`;
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, mixing.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Memastikan file `arahan-video` adalah peta visual yang benar-benar mengikuti naskah final dan riset, bukan daftar ide visual bebas. Berlaku untuk topik apa pun; model rujukan adalah `pola standar/arahan-video.md`; contoh memakai `sejarah-batik-indonesia`.

## Kapan dipakai

Saat membuat/merevisi `arahan-video.md`; merevisi naskah final; merevisi arahan visual/prompt/timing tanpa mengubah naskah; memeriksa kesiapan sebelum generate/audit tahap 3; memindahkan pola penyusunan arahan ke topik lain.

## Sumber dan prioritas

1. Naskah final (mis. `naskah.md`) — sumber kebenaran ucapan.
2. Model rujukan konsistensi: `pola standar/` — `brief.md` (ejaan tokoh, format 16:9 + Shorts 9:16, safe zone UI, tag klaim `[FAKTA]` / `[KLAIM CATATAN]` / `[BELUM TERKONFIRMASI]`, penanda `[ILUSTRASI AI]`), `naskah.md`, `kerangka.md`, `riset-sumber.md`, `arahan-video.md` (panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi).
3. `riset-sumber.md` dan sumber terverifikasi — fakta, tanggal, angka, konteks, batasan.
4. `arahan-video.md` — arahan visual.
5. File TTS final di `naskah-generate-audio/` dan dokumen tag di `tag/` — bila perlu sinkronisasi suara.
6. `AGENTS.md`, `README.md`, skill/command terkait.

Prioritas: naskah untuk ucapan; riset untuk fakta; `arahan-video.md` untuk storyboard/visual/pemicu SFX wajib tepat mengikuti kata/frasa narator; `arahan-animasi.md` untuk prinsip gerak, realisasi teknis audio, musik latar, ambience, SFX umum, mixing per adegan. File TTS di `naskah-generate-audio/` mengikuti format provider: `generate-aistudio.md` memakai `Style instructions:` + `Text:`, `generate-elevenlabs.md` memakai narasi + tag resmi inline. SFX yang wajib muncul pada titik ucapan tertentu ditentukan pemicu dan posisinya di `arahan-video.md`; `arahan-animasi.md` boleh menjelaskan realisasi/mixing, tapi tidak boleh mengubah pemicu. Jika arahan menambah narasi/tokoh/lokasi/angka/aksi/detail faktual yang tidak ada di naskah/riset → temuan ketidakkonsistenan.

## Referensi `referensi_github`

Sebelum menyusun/merevisi `arahan-video.md` dan `arahan-animasi.md`, baca seluruh file di `referensi_github/`: `link_github.md`, `code-py/`, `skills/`. Gunakan sebagai pola/struktur/batasan; jangan salin kode/naskah/keterangan mentah.

Isi tersedia:

- `link_github.md`: tautan `https://github.com/madhavsomani/animation-skills.git`; panduan luar, bukan bukti/sumber fakta.
- `code-py/animasi_madu.py`: contoh animasi procedural Python/Pillow 1080x1920/24 fps dengan sprite, adegan, timing kata, encoding FFmpeg. Memakai posisi caption y=1700 dan timing per kata; jangan salin posisi/pembagian caption mentah; posisi mengikuti format: Shorts pada zona 30–40% bagian terbawah, video panjang pada zona 10–20% bagian terbawah.
- `code-py/thumbnail_madu.py`: bantuan thumbnail yang mengimpor `animasi_madu`; referensi, belum divalidasi/dijalankan.
- `code-py/1_code.py`, `gemini_2.py`, `gemini-3-code.py`: contoh analisis video OpenCV/NumPy (metadata, deteksi potongan, keyframe, laporan beat/shot). Referensi pipeline, bukan helper proyek.
- `skills/1.md`, `gemini-2-skill.md`, `gemini-3-skilll.md`: contoh skill referensi analisis video pendek pola podcast/narasi/promo animasi kode. Gunakan strukturnya sebagai pembanding, jangan salin isi/klaim.

Bila referensi tidak relevan, catat alasan singkat dan lanjutkan. Jangan pakai `referensi_github` sebagai sumber fakta, naskah final, atau pengganti `arahan-video.md`/`arahan-animasi.md`.

## Aturan inti

0. Gunakan 3D sebisa mungkin (kedalaman/ruang); bila terpaksa 2D, catat alasan dan pertahankan konsistensi gaya.
1. Kutipan voice disalin persis (ejaan/tanda baca) sebagai penanda sinkronisasi; jangan parafrase/ringkas/tambah kata.
2. Seluruh bagian naskah tercakup; tidak ada narasi terlewat/tambahan.
3. Setiap adegan punya fungsi dan hubungan dengan adegan sebelum/sesudah; urutan dan makna tidak berubah.
4. Visual tidak bertentangan dengan fakta; detail spesifik yang tidak diketahui tidak ditampilkan sebagai fakta. Rekonstruksi/ilustrasi diberi batasan/label.
5. Karakter, lokasi, properti, palet, gaya, transisi konsisten sepanjang video.
6. Timing/durasi perkiraan; final mengikuti audio/media. Beri ruang untuk ucapan, jeda, aksi.
7. Prompt gambar/video dapat dijalankan generator; jangan mengarang parameter/angka/fakta.
8. Satu klip sebaiknya satu aksi utama; rangkaian klip membentuk alur, bukan kumpulan adegan terpisah.
9. Prinsip di `arahan-animasi.md` panduan fleksibel, bukan kunci mutlak; penyesuaian gerakan/timing/detail diperbolehkan selama selaras dengan `arahan-video.md` dan tidak merusak konsistensi visual.
10. `arahan-animasi.md` disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dapat dijalankan; prioritaskan animasi 3D (kedalaman/ruang), bila 2D catat alasan. Setiap prompt Claude wajib menyertakan format/ukuran layar (vertikal/horizontal). Keluaran yang diharapkan: (a) video animasi per adegan, (b) kode Python (procedural/FFmpeg) untuk render/generate, (c) skill/panduan yang dapat digunakan ulang.
11. `arahan-video.md` juga disusun sebagai prompt untuk AI: instruksi langsung, terstruktur, dapat dijalankan.
12. Caption/caption: teks singkat menarik (highlight kata kunci) sinkron dengan narasi, font bersih, kontras tinggi, ukuran tidak terlalu besar, tanpa mengubah isi naskah. Maks 1–2 baris. Untuk video vertikal pendek, satu caption satu baris maks 4 kata; kalimat panjang dipecah caption berurutan, kata dalam satu caption muncul bersamaan. Data timing per kata boleh dipakai untuk memicu gerakan, tapi tampilan caption digabung per baris. Untuk Shorts, tempatkan caption pada zona 30–40% bagian terbawah frame (rentang diukur dari tepi bawah ke arah atas), aman dari tombol/UI platform dan konsisten. Untuk video panjang, ikuti zona 10–20% bagian terbawah pada skill `video-panjang-produksi`.
13. Setiap konten wajib memiliki file metadata khusus (mis. `metadata.md`) berisi judul, deskripsi, tag, kategori untuk publikasi.

## Pedoman Retensi Penonton (Audience Retention)

Setiap arahan visual harus mempertahankan perhatian penonton dari detik pertama hingga akhir:

1. **Hook 10–30 detik pertama:** mulai dengan visual yang langsung menunjukkan manfaat/hasil utama. Jangan mulai dengan salam panjang, logo, atau pengantar tanpa nilai. Penonton memutuskan bertahan/pergi dalam 10 detik pertama.
2. **Janji judul/thumbnail terpenuhi di awal:** isi janji muncul dalam 20 detik pertama; jangan tunda ke menit kedua.
3. **Pattern interrupt:** perubahan visual/audio setiap 30–45 detik (ganti sudut kamera, tambah teks layar, B-roll, ubah pencahayaan) agar otak penonton tetap terjaga.
4. **Pacing padat:** hindari jeda panjang, kalimat bertele-tele, info pengisi. Setiap adegan satu aksi utama jelas.
5. **Penutup singkat dan loop:** rangkuman singkat + satu ajakan jelas. Hindari penutup terlalu panjang. Buat akhir nyambung ke awal agar replay.
6. **Setiap adegan membuat penasaran:** setiap kalimat narasi punya pemicu ketertarikan (pertanyaan tersirat, kontras, janji penjelasan, glimps yang akan datang) agar penonton ingin mendengar kalimat berikutnya.

## Struktur file yang dianjurkan

- Header: judul, status kerja, sumber narasi, target durasi, asumsi format, catatan generate hanya setelah audit lulus.
- Konsep dan gaya visual: ide besar, gaya animasi, palet, elemen tetap, kamera, aturan fakta/rekonstruksi.
- Prompt utama untuk generator/Claude AI: instruksi menjaga naskah sebagai sumber kebenaran dan meminta prompt per adegan, bukan satu prompt untuk video utuh.
- Struktur bagian: nama bagian, adegan yang tercakup, tujuan bagian.
- Adegan: fungsi, durasi perkiraan, kutipan voice persis, subjek/aksi, ekspresi, latar/suasana, pencahayaan/warna, kamera/komposisi, gerakan animasi, transisi, prompt gambar/keyframe, prompt video, batasan/kontinuitas. Jika ada SFX sinkron tepat dengan ucapan, cantumkan kata/frasa pemicu, titik masuk relatif terhadap ucapan, karakter suara, durasi/jeda, serta hubungan dengan aksi. Jangan taruh detail teknis implementasi/mixing panjang di sini.
- Nuansa visual per paragraf/kalimat: pemetaan ucapan ke suasana/aksi visual, bila digunakan untuk sinkronisasi halus.


## Penggunaan aset dokumentasi yang sudah tersedia

Jika folder aset topik sudah berisi foto, gambar, atau footage yang relevan:

1. Periksa isi aset terlebih dahulu sebelum menentukan kegunaannya. Jangan menyimpulkan isi hanya dari nama file.
2. Di `arahan-video.md`, **cukup tunjuk path file yang sudah ada** (path relatif dari folder topik, misalnya `asset/nama-file.jpeg`). Jangan menempelkan gambar ke dokumen, membuat salinan, mengubah nama, atau membuat ulang aset dengan AI jika file asli sudah tersedia dan sesuai.
3. Beri identitas singkat untuk setiap aset (Foto A/Foto B atau nama deskriptif), catat hal yang benar-benar terlihat, lalu gunakan identitas/path yang sama secara konsisten di seluruh adegan.
4. Tentukan **kapan aset harus muncul** dengan mengaitkannya ke kutipan voice atau kalimat/frasa pemicu yang persis dari naskah. Jangan hanya menulis "gunakan foto ini"; jelaskan mulai tampil pada kalimat mana, kapan berganti, kapan dipakai ulang, dan kapan menghilang. Timestamp boleh ditambahkan sebagai perkiraan, tetapi pemicu narasi menjadi acuan utama sampai audio final tersedia.
5. Jika satu foto dipakai di beberapa bagian, tulis setiap kemunculannya pada adegan terkait beserta tujuan framing/crop yang berbeda. Jangan menganggap satu penempatan berarti foto terus tampil sepanjang video.
6. Bedakan bukti foto asli, diagram/skema penjelasan, stok, dan ilustrasi/rekonstruksi AI. Beri label yang jelas pada visual ilustratif; jangan menyajikannya sebagai dokumentasi asli.
7. Jika detail yang dibutuhkan tidak ada dalam aset, nyatakan bahwa aset belum tersedia. Jangan mengklaim foto menunjukkan detail yang tidak tampak atau menggantinya dengan gambar generatif yang seolah-olah dokumentasi temuan.
8. Jangan menyisipkan gambar atau preview media ke dalam `arahan-video.md`; file arahan harus tetap ringan dan cukup berisi path, pemicu kemunculan, fungsi visual, gerak/framing, serta batas faktualnya.

