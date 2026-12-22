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

Gunakan alur pencarian pada command `/cari_topik_video` sebagai acuan. Jangan menyalin atau mengubah command lama.

1. Cari topik trending dan evergreen dari berbagai kategori, bukan hanya satu bidang.
2. Gunakan pencarian web terbaru. Untuk klaim tren, sertakan bukti, tanggal, dan sumber yang benar-benar diperiksa.
3. Cari sudut pembahasan yang menarik, memiliki kedalaman, dan dapat dijelaskan kepada audiens umum.
4. Nilai kandidat berdasarkan daya tarik, kedalaman materi, kekuatan sumber, keunikan sudut, potensi storytelling/animasi, serta risiko informasi keliru.
5. Gunakan skill `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md` untuk memeriksa klaim faktual.
6. Sajikan shortlist kandidat terbaik. Jangan memulai produksi atau membuat folder/file topik sebelum pengguna memilih.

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

Untuk Shorts mandiri yang dipilih, gunakan skill `video-pendek-naskah`, `video-pendek-arahan-video`, dan `video-pendek-produksi` sesuai tahap pekerjaan. Tetap simpan materi teks di folder topik pada `topik/`; jangan membuat folder `shorts/` dan jangan menyimpan media hasil produksi di repository.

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
- Jangan otomatis menjalankan `/produksi_video_panjang`, membuat folder topik, menulis naskah, atau mengubah file produksi.
- Command lama `/cari_topik_video` tetap tersedia dan tidak diubah.
