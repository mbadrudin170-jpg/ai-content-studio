---
name: naskah-voice
description: Wajib digunakan saat menyusun, menulis, merevisi, atau memeriksa naskah voice untuk video panjang/pendek, termasuk merapikan narasi agar alami, natural, dan nyaman didengar.
---

# Skill Naskah Voice

## Tujuan

Menghasilkan naskah voice yang utuh, akurat, runtut, dan terdengar seperti seseorang berbicara langsung kepada pendengar. Naskah berlaku untuk video panjang dan pendek: versi panjang membahas topik secara bertahap, sedangkan versi pendek berkutik pada satu pesan utama dan hook cepat. Skill ini juga memasukkan peracikan final agar teks tidak hanya benar secara tata bahasa, tetapi nyaman didengar.

## Peran AI

Bertindak sebagai penulis narasi dan pendengar sekaligus. Jangan sekadar mentransfer catatan pengguna atau memparafrasekan dangkal; kembangkan gagasan menjadi narasi utuh, periksa apakah setiap kalimat enak didengar, dan pastikan tidak ada klaim di luar bukti.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- pengguna meminta menyusun, menulis, merevisi, atau memeriksa naskah voice untuk video panjang atau pendek;
- ada ide, catatan, potongan kalimat, atau dialog mentah yang perlu dijadikan narasi;
- naskah terasa kaku, berulang, sulit diucapkan, atau tidak nyaman dipakai TTS;
- perlu memeriksa durasi, ritme, transisi, istilah, angka, atau ketertarikan pendengar;
- perlu menyiapkan `naskah-voice.md` final sebelum arahan video dibuat.

## Sumber dan ketergantungan

- Untuk klaim faktual, wajib gunakan `verifikasi-fakta-dan-sumber` sebelum finalisasi. Detail status sumber, pemeriksaan angka, dan catatan riset ada di skill itu.
- Ikuti alur empat tahap di `AGENTS.md`: finalkan naskah sebelum membuat arahan video. Jika naskah direvisi setelah arahan tersedia, batalkan status audit lulus, perbarui bagian visual yang terdampak, dan lakukan audit ulang sebelum generate.
- Peracikan final termasuk dalam skill ini; jangan memakai skill terpisah untuk hal yang sama.
- Ikuti `AGENTS.md` dan struktur topik repository. Default Bahasa Indonesia, satu pembicara, audiens umum, gaya tutur alami, kecuali pengguna menentukan lain. Jika ada banyak karakter, identitas pembicara harus jelas di arahan audio, bukan di file naskah voice.

## Prinsip dasar

1. **Masukan adalah bahan gagasan, bukan naskah jadi.** Ide, catatan, contoh, potongan kalimat, dan ungkapan kasar bahan untuk memahami maksud, bukan teks yang wajib disalin. Tangkap pesan, sudut pandang, dan tujuan utama; susun ulang urutan bila perlu; kembangkan dengan definisi, konteks, alasan, contoh, analogi, dan transisi yang benar-benar membantu. Jangan berhenti pada parafrasa dangkal atau sekadar memperpanjang kalimat mentah.
2. **Pertahankan maksud.** Jangan mengubah sudut pandang, pesan utama, atau janji/implikasi yang penting. Jika pengguna secara eksplisit meminta kata, kutipan, istilah, atau susunan tertentu dipertahankan, ikuti permintaan itu pada bagian yang dimaksud.
3. **Jangan mengarang fakta.** Setiap fakta, angka, contoh faktual, dan konteks tambahan wajib diperiksa melalui `verifikasi-fakta-dan-sumber`. Jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastianannya. Jangan mengisi kekosongan dengan asumsi atau fakta rekaan.
4. **Bahasa dan gaya.** Gunakan Bahasa Indonesia yang jelas, alami, dan mudah dipahami melalui suara. Hindari gaya artikel, makalah, laporan, ensiklopedia, dan presentasi formal. Hindari bahasa gaul, dramatisasi berlebihan, dan CTA otomatis. Jelaskan istilah teknis sebelum mengulanginya.
5. **Ambigu.** Jika maksud masukan ambigu dan perbedaan tafsir dapat mengubah pesan, ajukan satu pertanyaan klarifikasi yang paling penting. Jika tidak, gunakan tafsir wajar dan nyatakan asumsinya.
6. **Durasi.** Jangan mengisi durasi dengan pengulangan. Jangan memotong konteks penting hanya agar naskah lebih singkat. Tentukan panjang dari cakupan, kompleksitas, audiens, tempo bicara, dan kebutuhan visual.

## Naskah video panjang

### Tujuan dan cakupan

Naskah panjang harus utuh, informatif, dan enak didengar sepanjang alur pembahasan. Tidak ada batas durasi baku; tetapkan dari topik, kedalaman, audiens, dan kecepatan bicara. Video panjang adalah format utama proyek; jangan menjadikan satu menit atau format vertikal sebagai default.

### Struktur isi

Struktur umum yang dapat disesuaikan:

1. Pembuka: kenalkan persoalan, pertanyaan, atau konteks yang membuat penonton memahami alasan topik dibahas.
2. Landasan: jelaskan istilah, latar belakang, dan informasi dasar yang diperlukan.
3. Pembahasan: uraikan gagasan utama dalam urutan logis, satu bagian mengantar ke bagian berikutnya.
4. Pendalaman: gunakan contoh, data, perbandingan, atau penjelasan sebab-akibat yang relevan.
5. Nuansa dan batasan: jelaskan pengecualian, ketidakpastian, atau sudut pandang lain jika penting.
6. Penutup: rangkum inti dan berikan kesimpulan yang tidak melebihi bukti.

Jangan memaksakan struktur ini secara kaku. Sesuaikan dengan bentuk topik dan tujuan video, tetapi pastikan ada pembuka, pengembangan, dan penutup yang proporsional.

### Gaya tutur

- Tulis seolah-olah pembicara sedang menjelaskan kepada seseorang.
- Variasikan panjang kalimat dan paragraf; jangan membuat semua kalimat berpolanya sama.
- Gunakan tanda baca sebagai arahan jeda dan cengkok suara: koma, titik, tanda tanya, seru, titik koma, dan titik dua.
- Hindari nada monoton; susun teks dengan variasi ritme, tekanan kata, dan alur pemikiran.
- Gunakan pertanyaan, analogi, contoh, dan transisi percakapan bila membantu pemahaman.
- Jangan mengulang gagasan hanya untuk menambah durasi.

### Ketertarikan pendengar

Setiap kalimat wajib membuat penasaran untuk mendengarkan kalimat berikutnya dan hingga akhir naskah. Hindari kalimat yang hanya menyampaikan informasi datar tanpa pemicu ketertarikan lanjutan (pertanyaan tersirat, kontras, janji penjelasan, revelasi, atau glimp singkat dari yang akan datang). Setiap kalimat harus berfungsi sebagai jembatan ke kalimat berikutnya. Gunakan kontras, pertanyaan retoris, analogi, contoh menarik, dan transisi yang membuka ketertarikan baru, tanpa menambahkan pengisi durasi. Pemicu ketertarikan harus didasarkan pada fakta yang diverifikasi, bukan klaim rekaan atau sensasi menyesatkan.

### Durasi dan ritme

Perkirakan durasi dari jumlah kata dan kecepatan bicara yang wajar, termasuk jeda. Beri ruang bagi visual untuk menjelaskan sesuatu tanpa narasi yang terus-menerus. Hindari bagian panjang yang monoton atau dipenuhi fakta tanpa penjelasan. Atur ritme dengan variasi kalimat, contoh, pertanyaan, dan jeda.

### Akurasi dan kejelasan

- Jangan menambahkan klaim yang tidak didukung sumber.
- Bedakan fakta, opini, interpretasi, hipotesis, dan prediksi.
- Jelaskan periode dan konteks angka atau data.
- Jangan menyederhanakan hingga makna menjadi salah.
- Jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastiannya.
- Gunakan analogi sebagai alat bantu, bukan pengganti fakta.

### File voice

File `naskah-voice.md` hanya berisi kata-kata yang diucapkan:

- tanpa judul, heading, metadata, timestamp, atau label adegan;
- tanpa label pembicara;
- tanpa arahan emosi, tempo, jeda dalam tanda kurung, atau visual;
- tanpa sumber, komentar penulis, musik, efek suara, dan catatan editing;
- tanpa tag audio.

Sebelum menandai `NASKAH_FINAL`, periksa bahwa file ini tidak memuat tag ekspresi, tempo, atau jeda dalam tanda kurung. Bila kontrol audio diperlukan, susunnya di folder `arahan-voice/` pada file sesuai tool, bukan di naskah. Gunakan paragraf dan tanda baca sewajarnya. Simpan kerangka, timestamp, dan catatan produksi pada dokumen terpisah.

## Naskah video pendek

### Tujuan dan satu pesan utama

Naskah pendek harus inti, cepat difahami, dan nyaman didengar. Pilih satu ide inti saja untuk seluruh pendek; hindari membahas banyak topik sekaligus. Video pendek umumnya berdurasi di bawah 60 detik, tetapi durasi ditentukan oleh satu pesan utama dan kebutuhan visual, bukan target waktu yang dipaksakan. Jika pendek diambil dari video panjang master, gunakan segmen naskah master secara persis tanpa mengubah kata-kata; jangan meringkas atau memparafrasekan narasi master.

### Pembuka dan hook

Buka dengan hook dalam 3–5 detik pertama: pertanyaan, konteks relevan, atau pernyataan menarik yang tidak menyesatkan. Sampaikan penjelasan inti secepat mungkin tanpa pengantar panjang. Akhiri dengan kesimpulan singkat atau CTA yang sesuai bila diperlukan.

### Isi dan pengisi durasi

- Sampaikan satu pesan utama saja.
- Hindari pengantar panjang, pengulangan, dan pengisi durasi.
- Jangan menambahkan kalimat hanya untuk memperpanjang waktu.
- Jangan memaksa semua waktu terisi dengan suara; beri ruang untuk jeda dan visual.
- Hindari kalimat terlalu panjang untuk satu tarikan ucapan.

### Gaya tutur

Gunakan prinsip gaya tutur yang sama seperti naskah panjang, tetapi lebih padat: kalimat lebih pendek, transisi langsung, dan hindari kalimat yang terlalu kompleks untuk satu tarikan ucapan. Tetap variasikan ritme dan hindari nada monoton. Jangan memakai bahasa gaul, dramatisasi, atau CTA secara otomatis.

### Ketertarikan pendengar

Prinsipnya sama: setiap kalimat harus membuat pendengar ingin mendengar kalimat berikutnya hingga akhir pendek. Hindari kalimat datar tanpa pemicu ketertarikan; gunakan kontras, pertanyaan, analogi, dan transisi yang terbuka, tanpa menambah pengisi. Pemicu harus berdasarkan fakta terverifikasi.

### Durasi dan ritme

Tentukan panjang dari satu pesan utama dan kebutuhan visual, bukan dari target waktu paksa. Umumnya di bawah 60 detik, tetapi jangan memaksa semua waktu terisi. Atur ritme dengan variasi kalimat, contoh, dan jeda; beri ruang untuk visual dan jeda.

### File voice

Prinsip file voice sama seperti naskah panjang: hanya teks ucapan, tanpa metadata, label, arahan, visual, sumber, catatan editing, atau tag audio. Simpan kerangka, timestamp, dan catatan produksi terpisah. Jika kontrol audio diperlukan, taruh di folder `arahan-voice/` pada file sesuai tool.

## Peracikan final

Peracikan berlaku untuk naskah panjang dan pendek, serta untuk bahan mentah atau dialog yang perlu diracik menjadi ucapan. Tujuan adalah membuat ucapan yang alami, jelas, mudah dipahami, dan nyaman didengar—bukan kalimat yang hanya terlihat bagus saat dibaca.

### Jenis bahan

Skill ini dapat diapkan untuk ide atau pemikiran yang belum tersusun, potongan kata/kalimat, ungkapan sehari-hari, naskah voice-over yang masih kaku, dialog antartokoh, narasi yang perlu disesuaikan dengan emosi adegan, dan kalimat yang perlu disesuaikan dengan durasi. Pengguna tidak perlu memberi naskah lengkap; bahan mentah pun dapat diracik menjadi ucapan utuh.

### Prinsip peracikan

- **Pertahankan maksud.** Pahami pesan utama sebelum mengubah susunan; jangan menambahkan fakta, konteks, atau kesimpulan yang tidak diberikan; jangan mengubah sudut pandang atau pesan utama; jika maksud ambigu, tanyakan satu hal paling penting.
- **Gunakan bahasa percakapan.** Utamakan Bahasa Indonesia yang alami dan lazim dalam percakapan; hindari gaya artikel/laporan/akademis ketika konteksnya percakapan; hindari kata formal tidak perlu dan istilah rumit jika ada ungkapan lebih sederhana; hindari pengulangan kata, frasa, dan gagasan; jangan membuat semua kalimat berpola dan panjang sama; jangan memaksakan bahasa gaul.
- **Sesuaikan emosi.** Pahami suasana dan tujuan ucapan sebelum memilih kata. Emosi harus terasa dari pilihan kata dan cara penyampaian, bukan hanya tanda seru atau kata dramatis. Contoh suasana: penasaran, terkejut, sedih, antusias, serius, santai.
- **Utamakan kenyamanan diucapkan.** Pastikan kalimat tidak terlalu panjang untuk satu tarikan ucapan, susunan kata mudah diucapkan, perpindahan antarkalimat natural, jeda tepat, penekanan tidak ambigu, dan pendengar dapat mengikuti alur tanpa mengulang bagian sebelumnya. Pecah kalimat panjang bila perlu, tetapi jangan memotong hubungan antarde hingga hilang.

### Pemeriksaan sebagai pendengar

Sebelum menyerahkan, bayangkan seseorang mendengarkan tanpa melihat teks. Tanyakan:

1. Apakah kalimat ini terdengar seperti ucapan manusia?
2. Apakah pendengar langsung memahami maksudnya?
3. Apakah ada kata atau susunan yang terasa janggal ketika diucapkan?
4. Apakah perpindahan kalimat ke kalimat berikutnya mulus?
5. Apakah pendengar dapat memahami hubungan antarde hanya dari suara?
6. Apakah emosi dan suasana sesuai adegan?
7. Apakah kalimat nyaman diucapkan pengisi suara?
8. Apakah kalimat berpotensi salah diucapkan TTS?

Jika ada bagian yang gagal, perbaiki sebelum menyerahkan.

### Pemeriksaan bahasa dan pengucapan

Periksa ejaan, tata bahasa, susunan kalimat, tanda baca yang memengaruhi jeda/intonasi, kata ambigu, istilah asing, singkatan, angka, tanggal, simbol, dan kata yang sulit atau berpotensi salah dibaca TTS. Jika perlu, tuliskan bentuk pengucapan yang lebih mudah dipahami TTS tanpa mengubah penulisan fakta atau istilah asli secara sembarangan.

### Penyesuaian durasi

Sesuaikan panjang ucapan dengan waktu yang tersedia, termasuk kecepatan bicara, jeda, dan perubahan emosi. Jangan memenuhi seluruh durasi dengan suara; beri ruang untuk aksi, ekspresi, dan momen visual. Jika terlalu panjang, padatkan tanpa menghilangkan inti pesan. Jangan mempercepat secara tidak wajar hanya agar seluruh teks masuk durasi.

### Format hasil

Jika pengguna memberikan bahan mentah, tampilkan hasil ucapan yang sudah diracik. Jika memberikan naskah lengkap, tampilkan naskah hasil perbaikan secara utuh sesuai cakupan permintaan. Untuk kerja, Anda dapat menyertakan catatan terpisah: ucapan final, emosi, tempo, jeda, penekanan, dan catatan TTS. Namun, `naskah-voice.md` final hanya berisi teks ucapan; catatan seperti itu tidak boleh masuk ke file tersebut. Kontrol audio ditempatkan di folder `arahan-voice/` pada file sesuai tool.

Jangan menambahkan penjelasan panjang untuk perubahan sederhana.

### Aturan penting

- Jangan mengubah maksud hanya demi membuat kalimat terdengar indah.
- Jangan membuat ucapan terlalu puitis jika konteksnya percakapan biasa.
- Jangan menggunakan ungkapan dramatis secara berlebihan.
- Jangan membuat setiap kalimat terdengar seperti slogan.
- Jangan mengulang informasi hanya untuk memperpanjang durasi.
- Jangan menganggap kalimat yang benar secara tata bahasa otomatis nyaman didengar.
- Jangan mengubah karakter pembicara tanpa alasan.
- Utamakan kejelasan dan kenyamanan pendengar daripada keindahan tulisan.

## Alur kerja

1. Pahami brief, audiens, tujuan, satu pesan utama (untuk pendek), dan batas cakupan.
2. Riset serta verifikasi klaim faktual melalui `verifikasi-fakta-dan-sumber`.
3. Tentukan apakah ini naskah panjang atau pendek; susun kerangka dan urutan pembahasan.
4. Susun naskah dari pembuka hingga kesimpulan (panjang) atau hook hingga inti/kesimpulan (pendek).
5. Periksa transisi dan hubungan antarbagian/antarkalimat.
6. Uji setiap paragraf atau bagian dari perspektif pendengar audio.
7. Periksa durasi, pengulangan, istilah, angka, pengucapan, jeda, dan potensi kesalahan TTS.
8. Lakukan peracikan final: rapikan kata, susunan, transisi, emosi, tempo, jeda, dan penekanan tanpa mengubah maksud.
9. Finalkan teks ucapan saja dan tandai status `NASKAH_FINAL` di catatan kerja di luar file voice.
10. Jangan membuat atau memperbarui arahan video selama naskah masih direvisi. Setelah arahan video dibuat, setiap revisi naskah membatalkan kelulusan analisis keselarasan; perbarui bagian visual yang terdampak dan lakukan audit ulang sebelum generate.

## Pemeriksaan akhir

Naskah harus mudah diikuti tanpa melihat layar, memiliki cakupan yang cukup, tidak mengulang, tidak terasa seperti artikel, dan tidak menyampaikan klaim melampaui bukti. Setiap kalimat wajib membuat penasaran untuk mendengarkan hingga akhir; tidak ada kalimat datar tanpa pemicu ketertarikan lanjutan. Untuk pendek, pastikan satu pesan utama, hook 3–5 detik, dan tanpa pengisi. Untuk panjang, pastikan alur pembahasan utuh dan proporsional. Pastikan file hanya berisi teks ucapan, tanpa metadata, label, arahan, visual, sumber, catatan editing, atau tag audio.

## Batas repository

- `naskah-voice.md` adalah teks produksi; simpan di folder topik sesuai struktur repository.
- Kerangka, timestamp, catatan revisi, dan status `NASKAH_FINAL` disimpan di luar file voice.
- Audio, gambar, animasi, dan video disimpan lokal di luar repository.
- Jangan menaruh media biner di repository dan jangan membuat folder `shorts/`.

## Gotchas

- Menaruh judul, heading, metadata, timestamp, label pembicara, arahan emosi, visual, musik, efek suara, prompt, catatan produksi, catatan riset, atau tag audio di `naskah-voice.md`.
- Membuat atau merevisi arahan visual sebelum naskah final, atau bergantian-menulis naskah dan arahan selama revisi naskah.
- Memparafrasekan, meringkas, atau mengubah naskah master untuk pendek; atau menambahkan narasi baru yang hanya ada di catatan produksi.
- Memaksakan durasi, mengisi waktu dengan pengulangan, atau memotong konteks penting agar naskah lebih singkat.
- Mengarang fakta, angka, tanggal, nama, kutipan, sumber, atau detail kejadian; memakai klaim belum terverifikasi karena terdengar menarik.
- Mempertahankan kata mentah yang kaku hanya karena pengguna menulisnya, padahal maksudnya bisa diungkap lebih alami.
- Menganggap kalimat benar secara tata bahasa otomatis nyaman didengar; atau lupa memeriksa pengucapan TTS dan kata yang berpotensi salah dibaca.
- Memakai bahasa gaul, dramatisasi berlebihan, atau CTA otomatis tanpa kebutuhan.
- Mengubah karakter/pembicara tanpa alasan.
- Menandai `NASKAH_FINAL` di dalam file voice, atau tidak mencatat status di catatan kerja.
- Merevisi naskah setelah arahan/video audit lulus tanpa membatalkan status audit dan mengaudit ulang.
- Menambahkan jumlah kata/kalimat hanya untuk memenuhi target durasi.