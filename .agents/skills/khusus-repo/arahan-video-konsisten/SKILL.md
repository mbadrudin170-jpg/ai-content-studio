---
name: arahan-video-konsisten
description: Gunakan saat menyusun, memeriksa, atau merevisi arahan video dan animasi agar storyboard, visual, gerak, audio pendukung, sinkronisasi, dan timing konsisten dengan naskah final serta riset.
metadata:
  scope: khusus-repo
  category: video-production
---

# Skill Konsistensi Arahan Video

## Tujuan

Memastikan file `arahan-video` adalah peta visual yang benar-benar mengikuti naskah final dan riset, bukan daftar ide visual yang bebas. Skill ini berlaku untuk topik apa pun; bagian contoh memakai proyek `sejarah-batik-indonesia` agar pola konsistensinya jelas.

## Kapan dipakai

- Saat membuat `arahan-video.md` pertama kali.
- Saat merevisi naskah final.
- Saat merevisi arahan visual, prompt, atau timing tanpa mengubah naskah.
- Saat memeriksa kesiapan sebelum generate atau sebelum audit tahap 3.
- Saat memindahkan pola penyusunan arahan ke topik lain.

## Sumber dan prioritas

1. File naskah final (misalnya `naskah-voice.md`) — sumber kebenaran kata-kata yang diucapkan atau ditampilkan.
2. `riset-sumber.md` dan sumber yang sudah diperiksa — untuk fakta, tanggal, angka, konteks, dan batasan.
3. `arahan-video.md` — arahan visual yang dikerjakan.
4. File TTS final di `arahan-voice/` dan dokumentasi tag di folder `tag/` — hanya bila perlu memeriksa sinkronisasi suara.
5. `AGENTS.md`, `README.md`, dan skill/command terkait.

Prioritas: naskah untuk ucapan; riset untuk fakta; `arahan-video.md` untuk storyboard, arahan visual, serta pemicu SFX yang wajib tepat mengikuti kata/frasa narator; `arahan-animasi.md` untuk prinsip gerak, realisasi teknis audio, musik latar, ambience, SFX umum, dan mixing per adegan. File TTS di `arahan-voice/` hanya untuk narasi dan tag TTS. SFX yang wajib muncul pada titik ucapan tertentu harus ditentukan pemicu dan posisinya di `arahan-video.md`; `arahan-animasi.md` boleh menjelaskan cara merealisasikan dan mencampurnya, tetapi tidak boleh mengubah pemicu tersebut. Jika arahan menambahkan narasi, tokoh, lokasi, angka, aksi, atau detail faktual yang tidak ada di naskah/riset, itu temuan ketidakkonsistenan.

## Referensi `referensi_github`

Sebelum menyusun atau merevisi `arahan-video.md` dan `arahan-animasi.md`, baca seluruh file di `referensi_github/` sebagai referensi awal: `link_github.md`, `code-py/`, dan `skills/`. Gunakan hasil bacaan untuk memahami pola, struktur, dan batasan yang relevan; jangan menyalin kode, naskah, atau keterangan secara mentah.

Isi yang tersedia:
- `link_github.md`: tautan repositori referensi `https://github.com/madhavsomani/animation-skills.git`; gunakan sebagai panduan luar, bukan bukti atau sumber fakta untuk video.
- `code-py/animasi_madu.py`: contoh animasi procedural Python/Pillow 1080x1920/24 fps dengan sprite, adegan, timing kata, dan encoding FFmpeg. Skrip ini memakai posisi caption di y=1700 dan data timing per kata; jangan menyalin posisi atau pembagian caption mentah karena perlu disesuaikan dengan standar caption (satu baris, maksimal 4 kata, posisi tidak masuk 40% bagian bawah).
- `code-py/thumbnail_madu.py`: bantuan thumbnail yang mengimpor `animasi_madu`; referensi saja, belum divalidasi/dijalankan.
- `code-py/1_code.py`, `code-py/gemini_2.py`, dan `code-py/gemini-3-code.py`: contoh analisis video dengan OpenCV/NumPy untuk metadata, deteksi potongan, ekstraksi keyframe, dan laporan beat/shot. Periksa dependensi dan input video; ini referensi pipeline, bukan helper proyek.
- `skills/1.md`, `skills/gemini-2-skill.md`, dan `skills/gemini-3-skilll.md`: contoh skill referensi untuk menganalisis video pendek pola podcast, narasi, dan promo animasi kode. Gunakan strukturnya sebagai pembanding, jangan menyalin isi atau klaimnya.

Bila file referensi tidak relevan dengan topik, catat alasannya singkat dan lanjutkan. Jangan memakai `referensi_github` sebagai sumber fakta, naskah final, atau pengganti `arahan-video.md`/`arahan-animasi.md`.

## Aturan inti

0. Gunakan 3D sebisa mungkin untuk animasi: prioritaskan visual dengan kedalaman/ruang (3D atau 2.5D dengan depth) bila memungkinkan; bila terpaksa 2D, catat alasan dan pertahankan konsistensi gaya.
1. Kutipan voice harus disalin persis, termasuk ejaan dan tanda baca, sebagai penanda sinkronisasi. Jangan memparafrase, meringkas, atau menambahkan kata.
2. Seluruh bagian naskah harus tercakup. Tidak ada narasi terlewat dan tidak ada narasi tambahan yang hanya ada di arahan.
3. Setiap adegan harus punya fungsi dan hubungan dengan adegan sebelumnya/sesudahnya. Urutan dan makna tidak boleh berubah.
4. Visual tidak boleh bertentangan dengan fakta atau menampilkan detail spesifik yang tidak diketahui sebagai fakta. Rekonstruksi/ilustrasi harus diberi batasan dan label yang sesuai.
5. Karakter, lokasi, properti, palet, gaya, dan transisi harus konsisten sepanjang video.
6. Timing dan durasi adalah perkiraan; final mengikuti audio/media. Beri ruang untuk ucapan, jeda, dan aksi.
7. Prompt gambar/video harus dapat dijalankan generator dan tidak mengarang parameter, angka, atau fakta.
8. Satu klip sebaiknya memiliki satu aksi utama; rangkaian klip harus membentuk alur, bukan kumpulan adegan terpisah.
9. Prinsip di `arahan-animasi.md` adalah panduan fleksibel, bukan kunci mutlak; saat generate, penyesuaian gerakan, timing, dan detail diperbolehkan selama tetap selaras dengan `arahan-video.md` dan tidak merusak konsistensi visual.
10. `arahan-animasi.md` disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, bukan catatan bebas; prioritaskan animasi 3D sebisa mungkin (kedalaman/ruang), bila terpaksa 2D catat alasan dan pertahankan konsistensi gaya. Setiap prompt untuk Claude wajib menyertakan informasi format/ukuran layar (vertikal atau horizontal) agar Claude tahu orientasi yang harus dibuat. Keluaran yang diharapkan dari Claude: (a) video animasi per adegan sesuai arahan, (b) kode Python (mis. procedural/FFmpeg) untuk render/generate, dan (c) skill/panduan yang dapat digunakan ulang untuk topik serupa.
11. `arahan-video.md` juga disusun sebagai prompt untuk AI: instruksi langsung, terstruktur, dan dapat dijalankan, bukan catatan bebas.
10. Subtitle/caption: tampilkan teks singkat dan menarik (highlight kata kunci) sinkron dengan narasi, font bersih, kontras tinggi, ukuran tidak terlalu besar, tanpa mengubah isi naskah. Batasi maksimal 1–2 baris. Untuk video vertikal pendek, satu caption satu baris dengan maksimal 4 kata; kalimat panjang dipecah menjadi caption berurutan, dan kata dalam satu caption muncul bersamaan. Data timing per kata boleh dipakai untuk memicu gerakan, tetapi tampilan caption digabung per baris. Posisi tidak masuk 40% bagian bawah frame: minimal 40% dari tepi bawah (sekitar 40–60% dari tinggi frame dari atas), aman dari tombol/UI platform, dan konsisten.
11. Setiap konten wajib memiliki file metadata khusus (misal `metadata-publikasi.md`) berisi judul, deskripsi, tag, dan kategori untuk kebutuhan publikasi.

## Pedoman Retensi Penonton (Audience Retention)

Setiap arahan visual harus dirancang untuk mempertahankan perhatian penonton dari detik pertama hingga akhir, berdasarkan temuan riset audience retention:

1. **Hook 10–30 detik pertama:** Mulai dengan visual yang langsung menunjukkan manfaat atau hasil utama. Jangan memulai dengan salam panjang, logo, atau pengantar tanpa nilai. Penonton memutuskan bertahan atau pergi dalam 10 detik pertama.
2. **Janji judul/thumbnail harus terpenuhi di awal:** Jika judul dan thumbnail janjikan topik tertentu, isi tersebut harus muncul dalam 20 detik pertama. Jangan menunda janji ke menit kedua.
3. **Pattern interrupt:** Tambahkan perubahan visual atau audio setiap 30–45 detik (ganti sudut kamera, tambah teks layar, B-roll, atau ubah pencahayaan) agar otak penonton tetap terjaga dan tidak bosan.
4. **Pacing yang padat:** Hindari jeda panjang, kalimat bertele-tele, dan informasi pengisi. Setiap adegan harus memiliki satu aksi utama yang jelas.
5. **Penutup singkat dan loop:** Tutup dengan rangkuman singkat dan satu ajakan yang jelas. Hindari penutup yang terlalu panjang yang membuat penonton keluar sebelum selesai. Buat akhir yang nyambung kembali ke awal agar penonton menonton ulang (replay).
6. **Setiap adegan harus membuat penasaran:** Setiap kalimat narasi harus memiliki pemicu ketertarikan (pertanyaan tersirat, kontras, janji penjelasan, atau glimps dari yang akan datang) sehingga penonton ingin mendengar kalimat berikutnya.

## Struktur file yang dianjurkan
- Header: judul, status kerja, sumber narasi, target durasi, asumsi format, dan catatan bahwa generate hanya boleh setelah audit lulus.
- Konsep dan gaya visual: ide besar, gaya animasi, palet, elemen tetap, kamera, dan aturan fakta/rekonstruksi.
- Prompt utama untuk generator/Claude AI: instruksi menjaga naskah sebagai sumber kebenaran dan meminta prompt per adegan, bukan satu prompt untuk video utuh.
- Struktur bagian: nama bagian, adegan yang tercakup, dan tujuan bagian.
- Adegan: fungsi, durasi perkiraan, kutipan voice persis, subjek/aksi, ekspresi, latar/suasana, pencahayaan/warna, kamera/komposisi, gerakan animasi, transisi, prompt gambar/keyframe, prompt video, dan batasan/kontinuitas. Jika ada SFX yang harus sinkron tepat dengan ucapan, cantumkan kata/frasa pemicu, titik masuk relatif terhadap ucapan, karakter suara, durasi/jeda, serta hubungan dengan aksi. Jangan menaruh detail teknis implementasi atau mixing panjang di sini.
- Nuansa visual per paragraf/kalimat: pemetaan ucapan ke suasana/aksi visual, bila digunakan untuk sinkronisasi halus.
- Tabel sinkronisasi: paragraf/kalimat, adegan, nuansa visual, dan durasi.
- Pemeriksaan mandiri: cakupan, kutipan, fakta visual, kontinuitas, dan status audit.
- Catatan produksi: lokasi media, cara generate per adegan, dan aturan revisi.
- Arahan animasi dan audio: prinsip gerak objek serta musik latar, ambience, SFX, sinkronisasi dengan aksi/narasi, dan mixing per adegan. Detail storyboard/prompt visual tetap hanya di `arahan-video.md`.

## Format per adegan

Sediakan setidaknya:

- Nomor adegan, bagian, fungsi, dan durasi perkiraan.
- Kutipan voice persis dari naskah final, dengan nomor paragraf/kalimat bila perlu.
- Subjek dan fokus visual; aksi, kondisi awal, urutan gerak, dan kondisi akhir.
- Ekspresi dan bahasa tubuh; tanpa wajah tokoh spesifik bila tidak diketahui.
- Latar, waktu, properti, suasana, pencahayaan, dan warna.
- Ukuran shot, sudut, fokus, dan gerakan kamera.
- Transisi dan kesinambungan dengan adegen sebelumnya/sesudahnya.
- Prompt gambar/keyframe dan prompt video.
- Batasan, kontinuitas, dan negative prompt bila generator mendukung.
- Nuansa visual per paragraf/kalimat, bila dipakai.

Satu klip satu aksi utama; jangan memaksakan satu shot untuk setiap kalimat secara otomatis. Kelompokkan kalimat bila satu visual dapat menjelaskan beberapa kalimat; pecah bila terjadi perubahan lokasi, aksi, informasi, atau emosi.

## Prosedur pemeriksaan

1. Bandingkan setiap kutipan dengan naskah final secara persis. Normalisasi spasi hanya untuk pencarian; simpan kutipan asli.
2. Pastikan seluruh bagian naskah tercakup. Buat daftar cakupan dan cari yang hilang, terlewat, atau berulang.
3. Pastikan tidak ada narasi baru di arahan.
4. Periksa makna, urutan, dan konteks adegan terhadap ucapan.
5. Periksa fakta visual terhadap riset; beri label ilustrasi/reconstructi dan batasan untuk hal yang tidak diketahui.
6. Periksa timing dan ritme visual; pastikan ada ruang untuk narasi, jeda, dan aksi.
7. Periksa kontinuitas: karakter, lokasi, properti, palet, gaya, dan transisi.
8. Keluarkan `LULUS` atau `GAGAL` dengan temuan spesifik. Jika gagal, perbaiki file yang menjadi sumber masalah, lalu audit ulang. Generate hanya setelah `LULUS` bila alur produksi mengharuskan.

Saat memeriksa `arahan-animasi.md`, pastikan musik, ambience, dan SFX relevan dengan adegan; waktu mulai/durasi/berhenti selaras dengan narasi dan gerak; transisi audio tidak terputus tanpa alasan; serta mixing menjaga kejelasan narasi. Pastikan arahan audio tidak menyisipkan dialog atau mengubah isi naskah. Ketiadaan musik/SFX pada adegan tertentu bukan kesalahan jika memang tidak dibutuhkan.

Saat memeriksa `arahan-animasi.md`, pastikan musik, ambience, dan SFX umum relevan dengan adegan; realisasi SFX terikat ucapan mengikuti pemicu yang sudah ditetapkan di `arahan-video.md`; waktu mulai/durasi/berhenti selaras dengan narasi dan gerak; transisi audio tidak terputus tanpa alasan; serta mixing menjaga kejelasan narasi. Pastikan arahan audio tidak menyisipkan dialog atau mengubah isi naskah. Ketiadaan musik/SFX pada adegan tertentu bukan kesalahan jika memang tidak dibutuhkan.

## Aturan revisi

- Jika naskah final berubah: batalkan status audit lulus; perbarui kutipan, timing, dan nuansa/visual terdampak; pertahankan bagian lain yang masih valid; ulangi audit.
- Jika hanya arahan/visual berubah: jangan ubah naskah tanpa alasan; perbarui arahan dan audit bila ada keselarasan yang terdampak.
- Jika perubahan besar, struktural, atau mengubah makna, evaluasi ulang seluruh arahan, bukan hanya satu adegan.
- Perbarui tabel sinkronisasi, catatan status, dan daftar cakupan.

## Contoh: proyek sejarah-batik-indonesia

File utama: `video_short/sejarah-batik-indonesia/arahan-video.md`. Naskah: `naskah-voice.md`. Riset: `riset-sumber.md`. Audio: `arahan-voice/arahan-audio-elevenlabs.md`.

Posisi contoh saat ini (periksa ulang karena bisa berubah): arahan video masih berstatus draft; naskah belum ditandai `NASKAH_FINAL`; audit tahap 3 belum dilakukan; generate belum boleh. File memuat 6 bagian, 19 adegan, 53 paragraf naskah, 19 pasang prompt gambar/video, 53 entri nuansa per paragraf, dan 53 baris tabel sinkronisasi.

Pola yang harus dipertahankan:

- Konsep “Perjalanan Kain”: satu kain mori indigo mulai kosong, lalu perlahan mendapat corak sepanjang cerita; kain menjadi penanda visual dari masa lalu, keraton, pesisir, industri, UNESCO, hingga kehidupan sekarang. Di penutup, pola kain menjadi latar pesan.
- Gaya 2.5D painterly/motion-graphic dengan tekstur kertas/linen dan pencahayaan alami hangat; bukan rekaman dokumenter fotorealistis.
- Palet indigo/nil, cokelat susu, creme, terakota, sage, dan emas lembut.
- Tangan anonim tanpa wajah identik untuk canting, cap, pewarnaan, dan memindahkan kain.
- Adegan sejarah adalah ilustrasi/reconstructi, bukan rekaman asli. Jangan membuat wajah/tokoh sejarah spesifik, dokumen resmi, cap, atau sertifikat palsu.
- Peta bersifat konsep; jangan menampilkan batas/tahun/port spesifik yang tidak didukung.
- Temuan 2022: sajikan sebagai temuan arkeologis/ilustrasi, bukan “tertua mutlak”. Kain biru-putih dari Sulawesi, penanggalan karbon akhir abad ke-13/14, residu malam, dugaan tenun di India dengan motif di Jawa, dan salah satu bukti material tertua teknik batik rumit di Asia Tenggara perlu disampaikan dengan batasan iklim tropis dan persaingan dengan tekstil ikat.
- African wax print: jangan divisualisasikan sebagai transformasi langsung kain batik Indonesia menjadi kain Afrika. Gunakan inspirasi/adaptasi/pertukaran dan label ilustrasi; sejarah produksi/distribusi wax print kompleks.
- UNESCO 2 Oktober 2009 dan Keppres No. 33 Tahun 2009 hanya memakai nama/angka yang terverifikasi; jangan membuat dokumen atau kop resmi palsu.
- Transisi utama: pattern wipe, ink bleed, dan lipatan kain; durasi 0,5–1 detik. Kamera medium/macro untuk detail, wide untuk establishing; gerak lambat dan stabil.

Pemeriksaan cepat untuk proyek contoh: semua 53 paragraf naskah muncul verbatim; 19 adegan; 19 pasang prompt gambar/video; 53 entri nuansa; 53 baris sinkronisasi; tidak ada narasi baru; status masih draft dan audit belum lulus.

## Catatan

- Skill ini bukan pengganti audit tahap 3. Pemeriksaan mandiri saat menyusun arahan masih wajib diikuti audit terpisah sebelum generate.
- Jangan menyimpan seluruh naskah di dalam arahan video; kutipan cukup sebagai penanda sinkronisasi.
- Jangan menambah klaim fakta, tokoh, dokumen, atau angka yang tidak ada di naskah/riset.
- Simpan semua keyframe, audio, animasi, dan render di luar repository.
- Jika topik lain dipakai, terapkan aturan inti dan format yang sama; ganti contoh batik dengan file dan sumber topik tersebut.
