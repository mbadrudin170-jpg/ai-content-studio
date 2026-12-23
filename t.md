# AGENTS.md

Instruksi global untuk seluruh pekerjaan di repository `video_short`.

## Tujuan proyek

Repository ini mengelola materi teks untuk produksi animasi AI dengan **video panjang sebagai konten utama/master**, sekaligus mendukung Shorts sebagai format konten tersendiri. Shorts dapat dibuat melalui clipping dari video panjang atau dikembangkan secara mandiri dari topik baru. Video panjang tetap menjadi format utama proyek, tetapi bukan satu-satunya sumber konten.

## Aturan global

1. Sebelum bekerja, baca instruksi root, README, MEMORI.md bila tersedia, AGENTS.md yang berlaku pada direktori target, serta semua file di folder `.agents/rules/`.
2. Gunakan Bahasa Indonesia untuk komunikasi dan materi produksi.
3. Default: satu pembicara, audiens umum, gaya tutur alami. Durasi ditentukan oleh kebutuhan topik dan kedalaman pembahasan; jangan menerapkan batas satu menit atau format vertikal sebagai default.
4. Susun video panjang dengan alur pembahasan utuh, runtut, mudah diikuti, dan memiliki pembuka, pengembangan, serta penutup yang proporsional.
5. Jangan mengarang fakta, angka, kutipan, sumber, atau detail kejadian. Semua klaim faktual wajib mengikuti `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md`.
6. Sebelum membuat atau mengubah file, baca skill yang relevan.
7. Jangan melakukan commit tanpa persetujuan eksplisit pengguna. Pesan commit harus singkat dalam Bahasa Indonesia.
8. Jangan mengubah `.kilo2/kilo2.json` tanpa instruksi eksplisit.
9. Repository hanya untuk materi teks dan dokumentasi produksi. Jangan menyimpan atau merender video, animasi, gambar hasil produksi, audio, atau media biner lainnya di repository.
10. Simpan semua hasil generate dan editing secara lokal di luar repository, termasuk voice-over, aset gambar/animasi, video panjang hasil render, dan Shorts hasil clipping.
11. Jangan membuat folder `shorts/` di repository. Materi teks Shorts mandiri disimpan di dalam folder topiknya pada `topik/`, sedangkan hasil media Shorts—baik clipping maupun produksi mandiri—dikelola secara lokal di luar repository.
12. Jangan mengunggah media besar ke Git atau GitHub. Jika media diperlukan di repository, hentikan dan minta arahan pengguna.
13. Semua skills adalah perintah yang diinginkan saya, jadi setiap AI mengerjakan sesuatu wajib sesuai dengan skill karena itu yang di harapkan saya.

## Standar materi setiap video panjang

Setiap konten wajib memiliki file `kerangka.md` dan file produksi berikut:

- `kerangka.md`: representasi struktur dan alur narasi, wajib ada untuk semua konten video panjang maupun pendek. Berisi pembukaan/hook, urutan pembahasan, poin-poin informasi utama, transisi antarbagian, klimaks atau bagian terpenting, dan penutup.

- `naskah-voice.md`: hanya berisi kata-kata yang benar-benar diucapkan. Tanpa judul, metadata, timestamp, label pembicara, arahan emosi, visual, kamera, musik, efek suara, prompt, atau catatan produksi.
- `arahan-video.md`: berisi arahan visual, storyboard, shot, gerakan, kamera, kontinuitas, dan prompt. Kutipan narasi sama persis dengan naskah voice dan hanya menjadi penanda sinkronisasi.
- `arahan-voice/`: folder untuk file TTS final per provider/situs, satu file per provider (mis. `arahan-audio-google-ai-studio.md`, `arahan-audio-elevenlabs.md`). File ini berisi narasi final yang sama dengan `naskah-voice.md` ditambah tag TTS resmi inline bila diperlukan. Tidak boleh ada heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing. File tersebut langsung bisa ditempel ke generator tanpa membersihkan apa pun. Tag tidak dimasukkan ke `naskah-voice.md`.
- Jangan menyimpan file TTS final di root topik; pindahkan file lama ke `arahan-voice/`, beri nama sesuai provider, dan perbarui referensi.

File pendukung:

- `riset-sumber.md`: catatan klaim, bukti, sumber, konteks, dan tanggal pemeriksaan; wajib bila video memuat informasi faktual yang memerlukan riset.
- `kerangka.md` wajib diperiksa dan diperbarui setiap kali `naskah-voice.md` dibuat atau berubah agar sesuai struktur naskah terbaru. Jika perubahan naskah mengubah urutan pembahasan, menambah/menghapus bagian, atau mengubah alur cerita, perubahan itu wajib tercermin dalam `kerangka.md`. Jika perubahan hanya perbaikan ejaan/tanda baca tanpa mengubah struktur dan alur, `kerangka.md` tidak perlu diubah. `kerangka.md` tidak boleh berisi bagian yang sudah tidak ada dalam naskah atau melewatkan bagian penting yang sudah ditambahkan. Saat audit konten, periksa kesesuaian antara `kerangka.md`, `naskah-voice.md`, dan file arahan produksi yang relevan. `naskah-voice.md` adalah sumber utama isi narasi; `kerangka.md` adalah representasi struktur dan alur narasi; keduanya wajib sinkron. Jangan mencampur `kerangka.md` ke file voice final.

## Alur produksi wajib empat tahap

Produksi setiap video panjang harus mengikuti empat tahap berurutan. Jangan mengerjakan naskah dan arahan visual secara bolak-balik selama tahap penulisan karena revisi naskah masih mungkin terjadi.

### Tahap 1 — Naskah

1. Tentukan tujuan, audiens, sudut pandang, dan cakupan topik.
2. Riset dan verifikasi seluruh klaim faktual.
3. Susun kerangka pembahasan yang runtut.
4. Tulis, periksa, dan revisi naskah sebagai ucapan alami.
5. Finalkan `naskah-voice.md` setelah alur, akurasi, kelengkapan, dan gaya tutur disetujui. Tandai statusnya `NASKAH_FINAL` di catatan kerja/metadata produksi di luar file voice.
6. Jangan mulai membuat `arahan-video.md` sebelum tahap ini selesai.

### Tahap 2 — Arahan video

1. Baca `naskah-voice.md` final secara lengkap.
2. Susun panduan kontinuitas, pembagian bagian/adegan/shot, timing, visual, gerakan, kamera, transisi, dan prompt.
3. Salin kutipan voice secara persis dari naskah final.
4. Finalkan `arahan-video.md` dan tandai `ARAHAN_FINAL` di catatan kerja/metadata produksi di luar file voice.

### Tahap 3 — Analisis keselarasan

Lakukan audit terpisah terhadap kedua file sebelum generate. Periksa setidaknya:

- setiap kutipan arahan video identik dengan teks pada `naskah-voice.md`;
- seluruh bagian naskah tercakup secara visual, tanpa narasi terlewat atau narasi tambahan;
- makna, urutan, dan konteks adegan sesuai dengan ucapan;
- timing dan durasi memberi ruang yang wajar untuk narasi, jeda, dan aksi;
- visual tidak bertentangan dengan fakta atau menggambarkan detail yang tidak diketahui sebagai fakta;
- karakter, lokasi, properti, gaya, dan transisi konsisten.

Berikan hasil `LULUS` atau `GAGAL` beserta daftar temuan yang spesifik. Jika gagal, perbaiki file yang menjadi sumber masalah lalu ulangi audit. Jangan melanjutkan ke generate sebelum seluruh pemeriksaan wajib lulus.

### Tahap 4 — Generate dan editing

Hanya setelah tahap 3 berstatus `LULUS`, generate voice dari naskah final dan visual dari arahan final. Sinkronkan audio-visual, edit menjadi video panjang master, lalu lakukan pemeriksaan akhir. Semua media disimpan lokal di luar repository.

### Revisi setelah finalisasi

Jika naskah berubah setelah tahap 2 atau 3, batalkan status kelulusan analisis. Perbarui hanya bagian arahan video yang terdampak, pertahankan bagian lain yang masih sesuai, lalu ulangi tahap 3. Jika perubahan memengaruhi struktur besar atau keseluruhan makna, evaluasi ulang seluruh arahan video. Jika hanya arahan visual yang berubah, jangan mengubah naskah tanpa alasan. Setiap perubahan setelah audit lulus mewajibkan audit ulang sebelum generate.

Shorts memiliki dua jalur sumber: (1) clipping dari video panjang master, dengan menjaga konteks dan makna asli; atau (2) produksi mandiri dari topik baru, tanpa harus menunggu video panjang. Untuk jalur mandiri, gunakan alur video pendek dan tetap lakukan riset serta verifikasi fakta. Video panjang tetap menjadi prioritas utama proyek, tetapi Shorts mandiri diperbolehkan.

## Standar naskah video panjang

### Mengolah gagasan pengguna

Masukan pengguna berupa ide, catatan, contoh, potongan kalimat, atau penjelasan kasar adalah bahan untuk memahami gagasan, bukan teks yang harus disalin ke naskah. Bertindak sebagai penulis naskah: tangkap maksud dan pesan utamanya, lalu susun ulang, kembangkan penjelasan, tambahkan konteks atau analogi yang membantu, bangun transisi, dan rapikan alurnya agar menjadi narasi utuh yang alami saat didengar. Jangan sekadar memindahkan atau memparafrasekan masukan secara dangkal.

Pertahankan maksud pengguna, tetapi jangan mempertahankan susunan atau pilihan kata mentah jika hasilnya kaku, tidak lengkap, membingungkan, atau keliru. Pengembangan harus relevan dan proporsional; jangan menambah pengisi durasi atau mengubah sudut pandang tanpa alasan. Untuk fakta, angka, contoh faktual, dan penjelasan tambahan, ikuti skill verifikasi fakta: jangan mengarang atau memasukkan klaim yang belum didukung sumber. Jika maksud pengguna ambigu dan perbedaan tafsir dapat mengubah isi, tanyakan satu klarifikasi penting sebelum menulis. Jika pengguna secara eksplisit meminta kata-kata, kutipan, istilah, atau susunan tertentu dipertahankan, hormati batasan itu.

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
- Setiap topik wajib memiliki `kerangka.md` dan `naskah-voice.md`; `kerangka.md` harus tetap sinkron dengan naskah terbaru sesuai ketentuan di atas.
- Letakkan `naskah-voice.md` dan `arahan-video.md` langsung di folder topik.
- Jangan membuat folder `shorts/` di repository. Materi teks Shorts mandiri tetap berada di folder topik masing-masing.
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
8. Jika membuat skill baru, daftarkan skill tersebut ke `.agents/rules/SKILL_INDEX.md` dengan nama dan deskripsi yang sesuai, sehingga daftar skill selalu aktual.

## Izin dan batasan

- Periksa status dan diff sebelum commit; commit hanya file relevan.
- Jangan amend commit lama, force push, mengubah workflow CI, atau memicu build/deploy kecuali diminta.
- Jangan mengubah file rahasia seperti `.env`.
