# Perintah: Cari Konten Video

## Tujuan

Menemukan dan menyeleksi ide konten baru sesuai format video yang dipilih pengguna. Command ini menjadi pintu masuk pencarian konten, bukan perintah untuk memulai produksi.

## Langkah pertama — Wajib tanyakan format

Sebelum melakukan pencarian, tanyakan kepada pengguna melalui tool `question`:

**Konten untuk format video yang mana?**
1. Video panjang
2. Video pendek (Shorts)

Jangan melakukan riset, memilih topik, atau mengasumsikan format sebelum pengguna menjawab. Jika tool `question` tidak tersedia, ajukan pertanyaan tersebut langsung dan berhenti sampai pengguna menjawab.

## Jalur A — Video panjang

Gunakan alur pencarian pada bagian "Cari Topik Video Panjang" di command ini sebagai acuan. Jangan menyalin atau mengubah isi yang sudah digabungkan.

1. Cari topik trending dan evergreen dari berbagai kategori, bukan hanya satu bidang.
2. Gunakan pencarian web terbaru. Untuk klaim tren, sertakan bukti, tanggal, dan sumber yang benar-benar diperiksa.
3. Cari sudut pembahasan yang menarik, memiliki kedalaman, dan dapat dijelaskan kepada audiens umum.
4. Nilai kandidat berdasarkan daya tarik, kedalaman materi, kekuatan sumber, keunikan sudut, potensi storytelling/animasi, serta risiko informasi keliru.
5. Gunakan skill `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md` untuk memeriksa klaim faktual.
6. Sajikan shortlist kandidat terbaik. Jangan memulai produksi atau membuat folder/video panjang atau video short sebelum pengguna memilih.

Untuk setiap kandidat, tampilkan:
- Judul sementara dan kategori (Trending/Evergreen).
- Sudut pembahasan dan pertanyaan utama video.
- Mengapa topik menarik bagi orang awam.
- Gambaran materi yang dapat dikembangkan.
- Potensi storytelling dan visual animasi.
- Ketersediaan/kualitas sumber serta risiko informasi.
- Sumber awal yang telah dibuka dan diperiksa.

## Jalur B — Video pendek (Shorts)

Setelah pengguna memilih Shorts, tanyakan sumber kontennya sebelum melakukan pencarian:

**Shorts ingin dibuat dari mana?**
1. Dari topik/video panjang — mencari bagian yang cocok untuk dijadikan klip dari materi master.
2. Dari topik baru — mencari ide konten Shorts mandiri yang tidak harus berasal dari video panjang.

Jangan memilih sumber sendiri atau memulai pencarian sebelum pengguna menjawab. Jika tool `question` tidak tersedia, ajukan pertanyaan langsung dan berhenti sampai pengguna menjawab.

### B1 — Shorts dari video panjang

1. Periksa materi video panjang yang sudah tersedia di repository. Baca naskah voice dan arahan video yang relevan secara lengkap.
2. Identifikasi bagian yang berpotensi menjadi klip mandiri: memiliki konteks cukup, satu gagasan utama, pembuka yang menarik, dan penutup yang terasa utuh.
3. Prioritaskan bagian yang memberi wawasan, kejutan berbasis fakta, penjelasan ringkas, atau momen cerita yang kuat tanpa memelintir konteks.
4. Pastikan potongan tidak membuat klaim menjadi menyesatkan karena konteks sebelum/sesudahnya dihilangkan.
5. Gunakan skill `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md` untuk memeriksa klaim faktual yang menjadi inti klip.
6. Sajikan kandidat klip dengan judul sementara, topik master, kutipan awal/akhir yang persis dari naskah, pesan utama, alasan menarik, konteks yang wajib dipertahankan, serta perkiraan durasi bila dapat dihitung secara wajar dari teks.
7. Jangan mengarang timestamp. Timestamp hanya boleh diberikan jika tersedia dari sumber media atau catatan editing yang benar-benar diperiksa.
8. Jika belum ada materi video panjang master yang dapat digunakan, jelaskan bahwa belum ada sumber untuk clipping. Jangan mengarang segmen; pengguna dapat memilih jalur topik baru.

### B2 — Shorts dari topik baru (mandiri)

1. Cari ide Shorts dari berbagai kategori, baik trending maupun evergreen. Gunakan pencarian terbaru untuk klaim tren dan jangan mengarang popularitas atau statistik audiens.
2. Prioritaskan ide yang memiliki satu pesan utama, mudah dipahami, memiliki hook yang kuat tanpa sensasi menyesatkan, serta dapat dijelaskan secara utuh dalam format pendek.
3. Lakukan pemeriksaan kelayakan awal dan gunakan skill `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md` untuk memeriksa klaim faktual. Buka sumber asli dan catat bukti yang mendukung.
4. Nilai kandidat berdasarkan daya tarik, kejelasan pesan, kekuatan bukti, keunikan sudut, potensi visual/animasi, dan risiko salah tafsir.
5. Sajikan kandidat dengan judul sementara, kategori, hook atau pertanyaan utama, satu pesan inti, gambaran alur singkat, potensi visual, estimasi durasi yang wajar, serta sumber awal yang telah diperiksa.
6. Jangan menulis naskah final atau membuat file produksi sebelum pengguna memilih kandidat.

Untuk Shorts mandiri yang dipilih, gunakan skill `video-pendek-naskah`, `video-pendek-arahan-video`, dan `video-pendek-produksi` sesuai tahap pekerjaan. Tetap simpan materi teks di folder `video panjang` atau `video short` sesuai format yang dipilih; jangan membuat folder `topik/` atau `shorts/` dan jangan menyimpan media hasil produksi di repository.

## Standar pencarian dan penilaian

- Jelajahi beberapa kategori dan variasikan sudut pembahasan.
- Jangan memilih topik hanya karena viral atau sensasional.
- Jangan mengarang tren, angka popularitas, jumlah pencarian, statistik audiens, sumber, kutipan, maupun tautan.
- Bedakan fakta terverifikasi, interpretasi, hipotesis, dan dugaan tentang minat penonton.
- Gunakan sumber primer jika tersedia dan lakukan pemeriksaan silang untuk klaim penting.
- Jelaskan keterbatasan jika sumber utama tidak dapat diakses.
- Jangan menganggap banyak situs yang menyalin informasi sebagai bukti independen.
- Gunakan Bahasa Indonesia sederhana dan jelaskan istilah teknis.

## Hasil dan keputusan pengguna

- Tampilkan shortlist yang ringkas tetapi cukup untuk membandingkan kandidat.
- Berikan rekomendasi berdasarkan kekuatan materi dan bukti, bukan angka penilaian yang dibuat-buat.
- Sertakan tautan sumber yang benar-benar telah dibuka.
- Tunggu pengguna memilih kandidat atau meminta pencarian lanjutan.
- Jangan otomatis menjalankan `/produksi_video_panjang`, membuat folder video panjang atau video short, menulis naskah, atau mengubah file produksi.

---

# Perintah: Cari Topik Video Panjang (digabungkan)

# Perintah: Cari Topik Video Panjang

## Tujuan

Menemukan, meneliti, dan menyeleksi ide topik untuk video panjang animasi AI. Fokusnya bukan sekadar menemukan topik populer, tetapi menemukan materi yang menarik, memiliki kedalaman pembahasan, didukung sumber tepercaya, dan dapat dipahami oleh audiens umum.

Pengguna berperan sebagai pendengar awam pertama. AI bertugas sebagai peneliti, pengajar, dan penilai kelayakan topik.

## Prinsip utama

- Cari topik trending dan evergreen dalam satu sesi.
- Jangan membatasi kategori pada satu bidang. Jelajahi ilmu pengetahuan, teknologi, sejarah, misteri, fenomena alam, ekonomi, kesehatan, budaya, hiburan, dan topik menarik lainnya.
- Jangan menganggap pengguna harus menjadi ahli atau memahami topik sebelum memilihnya.
- Jangan memilih topik hanya karena sedang viral.
- Jangan mengarang tren, jumlah pencarian, popularitas, data audiens, atau sumber.
- Utamakan topik yang bisa dijelaskan dengan benar dan menarik kepada orang awam.
- Jangan memulai produksi video sebelum pengguna memilih topik.

## Tahap 1 — Penemuan topik

Cari ide dari berbagai sumber yang relevan:

1. Berita dan peristiwa terkini.
2. Tren pencarian dan pembicaraan publik.
3. Komunitas dan diskusi internet.
4. Fenomena yang sedang ramai diperbincangkan.
5. Pengetahuan umum, sains, teknologi, dan sejarah.
6. Misteri, teka-teki, dan fenomena yang memiliki bukti untuk diteliti.
7. Kisah nyata dan peristiwa menarik.
8. Pertanyaan yang sering membuat orang penasaran.

Kelompokkan hasil menjadi:

- **Trending:** topik yang sedang relevan atau ramai dibicarakan.
- **Evergreen:** topik yang tetap menarik meskipun tidak sedang ramai.

Gunakan pencarian web aktual. Cantumkan bukti dan tanggal sumber untuk klaim mengenai tren.

## Tahap 2 — Penyaringan awal

Nilai setiap kandidat berdasarkan:

- Daya tarik dan rasa penasaran.
- Kedalaman materi untuk satu video panjang.
- Ketersediaan sumber yang dapat dipercaya.
- Potensi memberikan pengetahuan baru.
- Potensi storytelling dan ilustrasi animasi.
- Keunikan sudut pembahasan.
- Kemudahan menjelaskan topik kepada orang awam.

Tolak atau perbaiki kandidat yang terlalu dangkal, tidak memiliki bukti memadai, atau hanya menarik karena judul sensasional.

## Tahap 3 — Riset kelayakan

Gunakan skill `verifikasi-fakta-dan-sumber/SKILL.md`.

Untuk kandidat terbaik:

1. Temukan pertanyaan utama yang bisa dijawab dalam video.
2. Periksa sumber primer dan sumber sekunder tepercaya.
3. Pastikan tersedia cukup bukti untuk pembahasan panjang.
4. Identifikasi fakta yang sudah terverifikasi dan hal yang masih diperdebatkan.
5. Periksa apakah topik rawan hoaks, salah tafsir, atau informasi usang.
6. Jangan menyajikan hipotesis atau spekulasi sebagai fakta.

Jangan melakukan riset produksi secara menyeluruh pada semua kandidat. Lakukan pemeriksaan kelayakan yang cukup untuk membantu seleksi.

## Tahap 4 — Pembekalan untuk pendengar awam

Jelaskan setiap kandidat terbaik dengan bahasa sederhana:

- Apa sebenarnya topik ini?
- Mengapa hal ini menarik untuk dibahas?
- Apa pengetahuan dasar yang perlu diketahui?
- Apa fakta paling menarik yang sudah didukung bukti?
- Apa kesalahpahaman yang sering terjadi?
- Apa yang kemungkinan akan dipahami penonton setelah menonton video?

Jangan menggunakan istilah teknis tanpa penjelasan. Anggap pengguna belum memiliki pengetahuan khusus tentang topik tersebut.

## Tahap 5 — Uji kelayakan sebagai video panjang

Evaluasi apakah kandidat dapat dikembangkan menjadi satu cerita atau pembahasan utuh.

Periksa:

- Apakah tersedia pembuka yang membangkitkan rasa penasaran?
- Apakah materi dapat dikembangkan secara bertahap?
- Apakah ada konteks, penjelasan, contoh, atau bukti yang cukup?
- Apakah pembahasan memiliki perkembangan dan kesimpulan?
- Apakah visual animasi dapat membantu menjelaskan materi?
- Apakah ada risiko pengulangan atau pengisi durasi?

Jangan memaksakan durasi tertentu. Jika materi terlalu dangkal, cari sudut pembahasan yang lebih luas atau gugurkan kandidat.

## Tahap 6 — Penilaian kandidat

Berikan penilaian kualitatif, bukan angka popularitas yang tidak memiliki bukti.

Untuk setiap kandidat, tampilkan:

1. Judul sementara.
2. Kategori: Trending atau Evergreen.
3. Sudut pembahasan.
4. Alasan topik menarik.
5. Potensi video panjang.
6. Potensi animasi dan storytelling.
7. Kualitas serta ketersediaan sumber.
8. Risiko kesalahan informasi.
9. Ringkasan pembekalan untuk pendengar awam.
10. Sumber awal yang telah diperiksa.

Pisahkan fakta yang telah diverifikasi dari dugaan tentang minat penonton.

## Tahap 7 — Hasil pencarian

Tampilkan shortlist kandidat terbaik dengan variasi kategori dan sudut pembahasan.

Berikan rekomendasi berdasarkan kombinasi daya tarik, kedalaman materi, kekuatan bukti, dan kemudahan dipahami.

Jangan menyatakan bahwa penonton pasti menyukai suatu topik. Daya tarik audiens adalah hipotesis yang perlu diuji melalui performa video setelah dipublikasikan.

## Tahap 8 — Tunggu keputusan pengguna

Setelah shortlist ditampilkan:

- Berikan kesempatan kepada pengguna untuk memilih topik.
- Jika pengguna belum memahami kandidat, jelaskan kembali dengan bahasa sederhana.
- Jika pengguna tertarik tetapi ragu, jelaskan kelebihan, kekurangan, dan risiko topik tersebut.
- Jangan membuat folder video panjang atau video short atau file produksi sebelum pengguna memilih.
- Jangan otomatis menjalankan command produksi video panjang.

## Batasan

Command ini hanya bertugas menemukan, meneliti kelayakan, menjelaskan, dan menyeleksi topik. Produksi video tetap menggunakan command `/produksi_video_panjang` dan mengikuti alur produksi empat tahap yang berlaku di repository.
