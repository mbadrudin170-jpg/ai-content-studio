# Panduan Hook, Cliffhanger, dan Konsistensi Visual

## Alur pemilihan tema dan ide

Saat skill diaktifkan untuk proyek baru, tawarkan empat kategori tema terlebih dahulu: **bencana alam, kecelakaan, kegagalan infrastruktur, dan penyelamatan realistis**. Tunggu pilihan pengguna. Setelah tema dipilih, hasilkan tepat **Top 10 ide** yang benar-benar berbeda; jangan langsung menulis naskah. Setiap ide harus memiliki premis spesifik, POV, tokoh pendukung, ancaman realistis, hook pembuka, dan dilema cliffhanger episode pertama. Minta pengguna memilih satu ide sebelum masuk ke tahap naskah.

Jika pengguna sudah menyebut tema, jangan tanyakan ulang; langsung buat Top 10 ide untuk tema tersebut. Jika pengguna sudah memberi ide atau naskah spesifik, lewati tahap yang telah terjawab. Tema hanya boleh berada dalam empat kategori tersebut dan seluruh cerita tetap realistis, tanpa zombie atau monster.

Dokumen ini memperketat kualitas kreatif tanpa menambah format episode atau mengubah renderer.

## 0. Batas genre

Cerita hanya menggunakan bencana alam, kecelakaan, kegagalan infrastruktur, dan situasi penyelamatan yang realistis. Jangan memakai zombie, mayat hidup, wabah zombie, transformasi manusia menjadi monster, atau gigitan yang mengubah manusia. Jika butuh ancaman, bangun dari kondisi lingkungan, keputusan sulit, keterbatasan waktu, kerusakan fasilitas, atau konflik antarmanusia yang masuk akal.

## 1. Hook cerita

### Sasaran

Dalam 0-3 detik pertama, penonton harus memahami bahwa sesuatu yang berbahaya sedang terjadi dan ingin tahu apa yang akan dilakukan POV.

### Pola hook yang dapat dipakai

- **Bahaya sudah dekat:** ancaman muncul di frame atau terdengar sangat dekat.
- **Konsekuensi langsung:** tokoh memperingatkan akibat yang akan terjadi sekarang.
- **Kontradiksi:** sesuatu yang terlihat aman ternyata tidak aman.
- **Pilihan mustahil:** POV harus memilih sebelum waktu habis.
- **Bukti ganjil:** satu detail visual/suara mengubah pemahaman penonton.

Pilih satu pola utama. Jangan membuka dengan latar belakang panjang atau menjelaskan bencana sebelum ancamannya terasa.

### Pemeriksaan hook

1. Apakah kalimat/aksi pertama bisa dipahami tanpa mengetahui episode sebelumnya?
2. Apakah ada ancaman, risiko, atau pertanyaan spesifik?
3. Apakah ancaman itu bisa dibayangkan secara visual dan diwujudkan dengan aset/efek yang tersedia?
4. Apakah beat berikutnya memberi informasi baru, bukan mengulang hook?
5. Apakah POV punya alasan kuat untuk bertindak sekarang?

Jika jawaban 1-3 tidak, tulis ulang pembuka.

## 2. Eskalasi dan cliffhanger

Gunakan rantai sebab-akibat: **ancaman → respons → komplikasi → pengungkapan → dilema → cliffhanger**. Setiap adegan harus mengubah keadaan cerita. Jika satu adegan dapat dihapus tanpa mengubah risiko atau keputusan, padatkan atau gabungkan.

### Micro-cliffhanger

Akhiri beat/adegan dengan perubahan kecil yang memancing beat berikutnya, misalnya:

- suara berasal dari sisi lain pintu;
- seseorang mengenali sosok yang seharusnya sudah pergi;
- alat/kendaraan yang diandalkan tidak berfungsi;
- satu tokoh menyembunyikan luka atau informasi;
- ancaman berpindah ke lokasi yang dianggap aman.

Micro-cliffhanger bukan kewajiban setiap beat. Gunakan saat perpindahan adegan atau saat tensi berisiko turun.

### Cliffhanger akhir episode

Cliffhanger akhir harus memenuhi seluruh kriteria:

- **Konkret:** penonton tahu apa yang sedang dipertaruhkan.
- **Belum selesai:** hasil keputusan/ancaman belum diperlihatkan.
- **Personal:** ada tokoh, hubungan, atau keselamatan yang dipertaruhkan.
- **Mendesak:** keputusan terasa harus dibuat sekarang.
- **Interaktif:** A dan B menawarkan tindakan berbeda dengan konsekuensi nyata.

Hindari cliffhanger generik seperti "apa yang terjadi selanjutnya?" atau ancaman yang tiba-tiba muncul tanpa petunjuk. Tanam petunjuk sebelum reveal sehingga twist terasa mengejutkan tetapi masuk akal.

### Desain pilihan A/B

Untuk setiap opsi, tulis secara internal:

- tindakan yang dipilih;
- keuntungan jangka pendek;
- risiko/kerugian;
- konsekuensi yang membuka episode berikutnya.

Pastikan A dan B sama-sama dapat dipertahankan oleh penonton. Jangan menyamarkan pilihan yang sama dengan kata berbeda. Jangan menjadikan satu opsi jelas paling aman kecuali cerita memang sengaja menguji nilai moral dan konsekuensinya tetap seimbang.

### Pacing 55-65 detik

- **0-3 dtk:** hook langsung.
- **3-15 dtk:** konteks minimum dan tujuan langsung.
- **15-40 dtk:** eskalasi, komplikasi, dan satu pengungkapan penting.
- **40-55 dtk:** dilema personal dan tekanan waktu.
- **55-65 dtk:** dua pilihan + cliffhanger yang belum selesai.

Ini panduan ritme, bukan timestamp kaku. Utamakan sebab-akibat dan keterbacaan. Pertahankan target naskah utama di `SKILL.md`.

## 3. Character bible dan kontinuitas

Sebelum membuat episode 1, tetapkan satu baris identitas untuk setiap tokoh:

| Elemen             | Aturan kontinuitas                                               |
| ------------------ | ---------------------------------------------------------------- |
| ID                 | unik, stabil, tidak diganti antar-episode                        |
| Nama               | ejaan dan panggilan konsisten                                    |
| Kulit              | satu nilai HEX tetap                                             |
| Baju/celana/sepatu | warna tetap kecuali perubahan memang terjadi dan didukung sistem |
| Rambut             | warna dan `gaya_rambut` tetap                                    |
| Topi/aksesori      | tetap; jangan muncul-hilang tanpa alasan                         |
| Tinggi             | tetap untuk menjaga proporsi usia                                |
| Suara              | `nada`, `kecepatan`, `ai_studio`, dan `gaya` tetap               |
| Warna teks         | berbeda dan mudah dibaca untuk tiap tokoh                        |

Salin objek `pov` dan `pemain` persis dari episode sebelumnya untuk episode lanjutan. Jangan mengubah warna untuk sekadar variasi visual. Perubahan status cerita (misalnya luka) gunakan mekanisme `ubah` yang sudah ada, bukan properti buatan.

### Desain yang mudah dibedakan

- Buat siluet tokoh berbeda lewat rambut/topi yang tersedia.
- Pilih warna baju dan warna teks yang kontras dengan lingkungan serta tidak tertukar dengan tokoh lain.
- Gunakan aksesori yang didukung (`topi`, `kacamata`, `kumis`) secukupnya sebagai penanda visual.
- Hindari semua tokoh memakai warna dominan yang sama.
- Jangan menulis atribut karakter yang tidak dibaca oleh `engine.js` dengan harapan atribut itu akan muncul.

## 4. Lingkungan, lokasi, dan objek

Renderer memakai set lokasi bawaan. Untuk menjaga Core System, peningkatan kualitas dilakukan lewat staging dan pemilihan titik yang ada, bukan mengganti model 3D.

- Tetapkan lokasi adegan dan tujuan geografis sederhana: dari mana tokoh datang, di mana ancaman berada, dan ke mana mereka bergerak.
- Gunakan titik kamera/pemain/objek sesuai tabel lokasi di `format.md`.
- Pertahankan orientasi ruang. Jangan membuat tokoh berpindah sisi ruangan tanpa aksi penghubung jika perpindahan itu penting.
- Pilih `suasana` dan `bahaya` yang mendukung waktu serta kondisi cerita. Perubahan suasana harus punya sebab.
- Gunakan objek interaktif yang memang didukung: lemari di rumah dan rak di toko. Jangan mengarang pintu, jendela, kendaraan, senjata, furnitur, atau detail set baru sebagai objek yang bisa digerakkan.
- Untuk tiap beat penting, tentukan satu focal point: wajah pembicara, sumber ancaman, objek yang sedang digunakan, atau jalur keluar.
- Pastikan 2-3 tokoh penting terbaca dalam komposisi 9:16. Kurangi jumlah tokoh dalam satu adegan jika mereka saling menutupi.
- Lakukan pemeriksaan storyboard pada setiap beat dan momen pilihan. Storyboard adalah pemeriksaan visual, bukan bukti bahwa renderer memiliki aset yang tidak ada.

## 5. Pemeriksaan pra-produksi

Sebelum menyetujui naskah:

- [ ] Hook langsung dan dapat dipahami tanpa konteks.
- [ ] Tiap adegan mengubah situasi atau menambah informasi.
- [ ] Tidak ada dialog yang hanya mengulang informasi.
- [ ] Ada eskalasi dan petunjuk yang mendukung reveal.
- [ ] Cliffhanger konkret, personal, mendesak, dan belum selesai.
- [ ] A/B berbeda tindakan serta konsekuensi dan sama-sama berisiko.
- [ ] Tips keselamatan relevan dengan aksi dan tidak menghambat momentum.

Sebelum render:

- [ ] `--cek` lulus tanpa error.
- [ ] ID dan atribut karakter sama dengan episode sebelumnya.
- [ ] Semua lokasi/titik/objek memang tersedia.
- [ ] Kamera mengarah ke pembicara atau sumber ancaman yang tepat.
- [ ] Storyboard tidak memperlihatkan tokoh penting terpotong/tertutup.
- [ ] Waktu, suasana, dan posisi tokoh berkesinambungan.

## 6. Batas teknis

Panduan ini tidak menambahkan field JSON baru. Jangan mengubah `scripts/engine.js`, geometri set, animasi, kamera, material, timing, audio, atau encoding video untuk menerapkan panduan ini. Jika kebutuhan visual tidak dapat diwujudkan dengan field dan aset yang ada, sesuaikan naskah atau minta persetujuan eksplisit untuk perubahan Core System.
