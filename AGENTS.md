# AGENTS.md

Instruksi global untuk seluruh pekerjaan di repository `video_short`.

## Tujuan proyek

Repository ini mengelola materi teks untuk produksi animasi AI dengan **video panjang sebagai konten utama/master**. Shorts hanya turunan dari video panjang melalui clipping, bukan sasaran produksi utama.

## Aturan global

1. Sebelum bekerja, baca instruksi root, README, MEMORI.md bila tersedia, serta AGENTS.md yang berlaku pada direktori target.
2. Gunakan Bahasa Indonesia untuk komunikasi dan materi produksi.
3. Default: satu pembicara, audiens umum, gaya tutur alami. Durasi ditentukan oleh kebutuhan topik dan kedalaman pembahasan; jangan menerapkan batas satu menit atau format vertikal sebagai default.
4. Susun video panjang dengan alur pembahasan utuh, runtut, mudah diikuti, dan memiliki pembuka, pengembangan, serta penutup yang proporsional.
5. Jangan mengarang fakta, angka, kutipan, sumber, atau detail kejadian. Semua klaim faktual wajib mengikuti `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md`.
6. Sebelum membuat atau mengubah file, baca skill yang relevan.
7. Jangan melakukan commit tanpa persetujuan eksplisit pengguna. Pesan commit harus singkat dalam Bahasa Indonesia.
8. Jangan mengubah `.kilo2/kilo2.json` tanpa instruksi eksplisit.
9. Repository hanya untuk materi teks dan dokumentasi produksi. Jangan menyimpan atau merender video, animasi, gambar hasil produksi, audio, atau media biner lainnya di repository.
10. Simpan semua hasil generate dan editing secara lokal di luar repository, termasuk voice-over, aset gambar/animasi, video panjang hasil render, dan Shorts hasil clipping.
11. Jangan membuat folder `shorts/` di repository. Shorts diambil dari video panjang master dan dikelola sebagai media lokal.
12. Jangan mengunggah media besar ke Git atau GitHub. Jika media diperlukan di repository, hentikan dan minta arahan pengguna.

## Standar materi setiap video panjang

Setiap topik memiliki dua file produksi utama:

- `naskah-voice.md`: hanya berisi kata-kata yang benar-benar diucapkan. Tidak boleh berisi judul, metadata, timestamp, label pembicara, arahan emosi, visual, kamera, musik, efek suara, prompt, atau catatan produksi.
- `arahan-video.md`: berisi arahan visual, storyboard, shot, gerakan, kamera, kontinuitas, dan prompt. Kutipan narasi harus sama persis dengan naskah voice dan hanya menjadi penanda sinkronisasi.

File pendukung:
- `riset-sumber.md`: catatan klaim, bukti, sumber, konteks, dan tanggal pemeriksaan; wajib bila video memuat informasi faktual yang memerlukan riset.
- Dokumen kerangka/outline boleh dibuat terpisah saat diperlukan untuk merancang pembahasan panjang, tetapi jangan mencampurkannya ke file voice final.

## Alur produksi utama

1. Tentukan tujuan, audiens, sudut pandang, dan cakupan topik.
2. Riset dan verifikasi klaim sebelum menyusun kesimpulan.
3. Buat kerangka pembahasan yang runtut; identifikasi bagian, urutan ide, transisi, dan kesimpulan.
4. Tulis naskah panjang sebagai ucapan alami, bukan artikel yang dibacakan. Kedalaman dan durasi mengikuti kebutuhan materi.
5. Periksa alur, pengulangan, keterpahaman, akurasi, dan kelengkapan konteks.
6. Finalkan `naskah-voice.md` sebagai satu-satunya sumber kata-kata yang diucapkan.
7. Buat `arahan-video.md` berdasarkan naskah final, dengan kontinuitas visual dari awal sampai akhir.
8. Rancang/generate voice dan animasi, lalu sinkronkan dan edit menjadi video panjang. Hasil media disimpan lokal.
9. Setelah video panjang selesai, pilih segmen yang dapat berdiri sendiri untuk Shorts. Clipping menggunakan media master; generate ulang hanya jika ada kebutuhan kreatif/teknis khusus.

## Standar naskah video panjang

- Buka dengan konteks atau pertanyaan yang relevan, bukan sensasi yang menyesatkan.
- Bangun pembahasan secara bertahap: setiap bagian harus menambah pemahaman dan terhubung dengan bagian sebelumnya.
- Jelaskan istilah, asumsi, sebab-akibat, contoh, dan batasan yang diperlukan agar penonton tidak kehilangan konteks.
- Hindari pengulangan dan pengisi durasi. Jangan memadatkan sampai konteks penting hilang.
- Gunakan transisi lisan yang natural antarbab dan antaride.
- Akhiri dengan rangkuman atau kesimpulan yang sebanding dengan bukti; CTA hanya bila sesuai.
- Durasi tidak ditentukan secara otomatis. Tentukan berdasarkan cakupan, kompleksitas, tempo bicara, dan kebutuhan visual.

## Standar arahan video

Untuk setiap bagian/adegan yang relevan, jelaskan:
- nomor, urutan, fungsi adegan, dan estimasi durasi;
- kutipan narasi persis dari naskah voice;
- subjek, aksi, ekspresi, bahasa tubuh, dan perubahan emosi;
- lokasi, latar, properti, suasana, waktu, dan pencahayaan;
- komposisi, ukuran shot, sudut, gerakan kamera;
- kondisi awal, urutan gerak, dan kondisi akhir animasi;
- transisi dan kesinambungan dengan adegan sebelumnya/berikutnya;
- prompt generator dan batasan/negative prompt bila didukung.

Rencanakan ritme visual untuk durasi panjang: variasikan shot, ilustrasi, diagram, demonstrasi, dan jeda visual tanpa mengorbankan konsistensi. Satu aksi utama per klip tetap dianjurkan, tetapi rangkaian shot harus membentuk alur yang koheren.

## Sinkronisasi dan revisi

1. `naskah-voice.md` adalah sumber kebenaran semua kata yang diucapkan.
2. Kutipan di `arahan-video.md` harus identik dengan naskah voice.
3. Jangan menambahkan dialog atau narasi hanya di arahan video.
4. Jika naskah berubah, sinkronkan kutipan, timing, dan visual terdampak.
5. Jika visual berubah, jangan mengubah voice tanpa alasan.
6. Periksa cakupan seluruh naskah: tidak ada bagian yang terlewat atau visual yang bertentangan.
7. Catatan riset dan sumber tidak boleh masuk ke file voice.

## Struktur dan penamaan topik

- Satu direktori per topik di bawah `topik/`, gunakan huruf kecil dan tanda hubung.
- Letakkan `naskah-voice.md` dan `arahan-video.md` langsung di folder topik.
- Simpan `riset-sumber.md` dan dokumen kerangka bila diperlukan.
- Jangan membuat folder `shorts/` di repository.
- Jika satu topik memiliki beberapa video panjang, diskusikan struktur episode sebelum menambah tingkat direktori.
- Ikuti `topik/README.md`.

## Kewajiban memuat skill

Skill yang tersedia wajib digunakan saat tugas membutuhkannya, bukan sekadar disimpan sebagai dokumentasi.

1. Sebelum memulai tugas, periksa daftar skill di `.agents/skills/` dan tentukan skill yang relevan berdasarkan tujuan serta bagian pekerjaan yang akan dilakukan.
2. Jika ada skill yang relevan, buka dan baca seluruh isi file `SKILL.md` tersebut sebelum melakukan analisis, memberi instruksi teknis, atau mengubah file.
3. Jika tugas mencakup beberapa bidang, muat semua skill yang relevan. Jangan hanya memilih satu skill apabila tahapan pekerjaan membutuhkan panduan lain.
4. Terapkan ketentuan skill selama mengerjakan tugas. Membaca skill tanpa mengikuti prosedurnya tidak dianggap memenuhi aturan.
5. Jangan melewati skill karena merasa sudah memahami prosedurnya, pernah mengerjakan tugas serupa, atau mengingat isinya dari percakapan sebelumnya. Periksa dan baca versi yang ada di repository saat ini.
6. Jika skill yang dibutuhkan tidak tersedia, tidak dapat dibaca, atau isinya tidak lengkap, jelaskan keterbatasan tersebut. Jangan mengaku telah memuat atau menerapkan skill yang belum dibaca.
7. Jika tidak ada skill yang relevan, lanjutkan berdasarkan `AGENTS.md`, dokumentasi, dan aturan repository yang berlaku.

## Skill dan command

- Produksi menyeluruh: `.agents/skills/video-panjang-produksi/SKILL.md`.
- Penulisan voice: `.agents/skills/video-panjang-naskah/SKILL.md`.
- Arahan visual: `.agents/skills/video-panjang-arahan-video/SKILL.md`.
- Peracikan ucapan: `.agents/skills/peracikan-ucapan-natural/SKILL.md`.
- Verifikasi fakta: `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md`.
- Pencarian sumber: `.kilo2/commands/mencari_info_web.md`.
- Alur produksi: `.kilo2/commands/produksi_video_panjang.md`.
- Penambahan pengetahuan skill: `.kilo2/commands/tambah_pengetahuan.md`.

## Izin dan batasan

- Periksa status dan diff sebelum commit; commit hanya file relevan.
- Jangan amend commit lama, force push, mengubah workflow CI, atau memicu build/deploy kecuali diminta.
- Jangan mengubah file rahasia seperti `.env`.
