---
name: video-pendek-produksi
description: >-
  Gunakan saat merancang, menulis, merevisi, meninjau, atau mengevaluasi YouTube Shorts mandiri dari topik baru, termasuk berita dan peristiwa faktual. Skill ini mengatur satu pesan utama, hook 0–3 detik, komposisi micro-storytelling yang fleksibel, re-hook berulang bila didukung cerita, mini-payoff, payoff utama, serta respons penonton tanpa CTA paksa. Gunakan untuk memilih sudut, menyusun struktur naskah, mengaudit dokumen produksi, atau membaca Analytics; format label naskah mengikuti skill `naskah`, sedangkan verifikasi klaim mengikuti skill `verifikasi-fakta-dan-sumber`. Kilo Code hanya menilai dokumen teks dan data; pemeriksaan media hasil render tetap dilakukan pengguna/operator atau alat yang mampu. Shorts mandiri adalah jalur aktif; clipping materi lama hanya bila diminta.
metadata:
  scope: khusus-repo
  category: video-production
---

# Produksi Video Pendek

## Konteks wajib

Sumber proyek adalah `mbadrudin170-jpg/ai-content-studio`, branch `main`. Sebelum tugas proyek, baca `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, skill terkait, command terkait, dan materi topik yang sedang dikerjakan. Jangan mengandalkan ingatan dari sesi sebelumnya.

Gunakan repository hanya untuk materi teks. Semua audio, gambar, animasi, video render, dan Shorts disimpan lokal di luar repository. Jangan commit tanpa permintaan eksplisit.

## Pemeliharaan template wajib

Muat dan terapkan skill global pemeliharaan-template sebelum menyalin template, membuat folder topik, atau memulai produksi Shorts yang memakai struktur template. Periksa seluruh paket template Shorts aktif terhadap preferensi pengguna yang disetujui, standar-konten-per-kategori.md, README, skill pemilik, dan ketentuan resmi YouTube yang relevan. Jika sumber kanonik berubah dan dampaknya jelas, sinkronkan sumber pemilik lalu template sebelum membuat folder baru; prinsip editorial baru yang belum disetujui tetap harus diajukan kepada pengguna. Jangan mengubah folder konten lama sebagai efek samping.

## Pola standar wajib

Folder `pola standar/` dan struktur di `video_panjang/` adalah standar kompatibilitas untuk materi video panjang lama. Keduanya bukan jalur produksi aktif dan tidak boleh dijadikan alasan untuk memulai video panjang baru. Untuk produksi aktif, ikuti struktur Shorts pada skill ini.

Untuk video pendek, setiap topik wajib memiliki file berikut agar konsisten:

- `task.md` — peta task produksi sesuai peta kanonis T00–T09 dan T11–T19.
- `kerangka.md`
- `riset-sumber.md`
- `naskah.md`
- `metadata-publikasi.md`
- `generate-video/arahan-video.md`
- `generate-video/arahan-animasi.md`
- `naskah-generate-audio/generate-aistudio.md`
- `naskah-generate-audio/generate-elevenlabs.md`

## Tujuan

Memandu produksi YouTube Shorts mandiri yang padat informasi, mudah dipahami, dan mempertahankan perhatian sejak detik pertama. Setiap kalimat harus menambah fakta, konteks penting, perkembangan cerita, konflik, atau payoff; hapus pengulangan dan kalimat pengisi.

Shorts mandiri dari topik baru adalah jalur produksi aktif. Satu peristiwa dapat dikembangkan menjadi satu atau beberapa Shorts berdasarkan sudut cerita berbeda, selama setiap video memiliki satu pesan utama, bukti yang cukup, hook, dan payoff sendiri. Video panjang bukan master atau prasyarat produksi Shorts.

## Sumber materi Shorts

- **Topik baru (jalur default):** lakukan riset, pilih satu sudut, lalu produksi Shorts mandiri tanpa menunggu video panjang.
- **Beberapa Shorts dari satu peristiwa:** pisahkan berdasarkan pertanyaan, konflik, dampak, atau fakta yang berbeda. Jangan mengulang isi yang sama dengan judul berbeda.
- **Clipping materi lama:** gunakan hanya bila pengguna secara khusus meminta mengambil potongan dari video panjang atau materi yang telah tersedia. Pertahankan konteks dan kutipan; jangan mengarang timestamp.
- Jangan membuat video panjang baru hanya agar dapat menghasilkan Shorts.

## Standar benchmark kanal dan pembelajaran dari Analytics

Sebelum memilih sudut, menulis, atau merevisi Shorts, baca `standar-konten-per-kategori.md` pada root repository. Tentukan satu kategori utama, periksa benchmark kategori yang paling relevan, serta catat pola yang akan dipertahankan atau diuji. Bila katalog benchmark menunjuk ke folder produksi, periksa dokumen teks yang tersedia seperti naskah, kerangka, TTS, storyboard/arahan visual tertulis, arahan animasi tertulis, dan metadata. Jangan membuka media hasil render; jangan menyimpulkan penyebab dari statistik saja. Jika kategori belum memiliki benchmark atau materi rujukan tidak dapat ditemukan, nyatakan keterbatasannya dan gunakan standar umum tanpa mengarang pembanding.

Gunakan benchmark sebagai konteks pengambilan keputusan, bukan resep untuk menyalin video yang berhasil. Pilih pola berdasarkan kesamaan fokus cerita, jenis audiens, umur publikasi, jendela pengukuran, dan metrik yang dinilai. Statistik usia/gender tingkat kanal hanya konteks umum; jangan menebak demografi penonton video individual atau membentuk stereotip. Jangan menjadikan satu video, satu metrik, atau satu snapshot sebagai standar mutlak.

Setelah publikasi, evaluasi melalui T18 dan catat pelajaran pada `catatan-revisi.md`. Hanya temuan yang berulang dan tervalidasi yang dinaikkan menjadi instruksi permanen pada skill ini; angka terbaru dan benchmark tetap disimpan pada `standar-konten-per-kategori.md`.

## Standar hook dan retensi audiens

Hook adalah prioritas utama pembuka Shorts. Tujuannya membuat penonton segera memahami mengapa topik ini layak ditonton.

1. **Detik 0–3 harus langsung kuat.** Mulai dengan fakta, konflik, konsekuensi, kejanggalan, atau pertanyaan spesifik yang akurat dan dibayar oleh isi.
2. **Pindahkan fakta terkuat ke depan bila konteks memungkinkan.** Jangan menunda informasi utama tanpa alasan; tambahkan konteks minimum bila pemindahan fakta dapat menyesatkan.
3. **Jangan membuka dengan basa-basi.** Hindari salam, perkenalan umum, definisi datar, dan latar belakang yang belum memberi nilai.
4. **Bayar rasa penasaran secara bertahap.** Setelah hook, berikan konteks yang diperlukan dan kembangkan cerita. Reveal dan mini payoff boleh memberi jawaban bertahap; jangan menahan semua informasi menarik sampai akhir.
5. **Susun komposisi mikro yang fleksibel.** Pecah naskah menjadi segmen berfungsi dengan label seperti `[HOOK]`, `[OPEN LOOP]`, `[KONTEKS]`, `[RE-HOOK]`, `[REVEAL]`, `[MINI PAYOFF]`, `[ESKALASI]`, `[BUKTI]`, `[BATAS KEPASTIAN]`, `[PAYOFF UTAMA]`, dan `[PENUTUP]`. Ini contoh label, bukan daftar wajib atau urutan baku.
6. **Re-hook boleh berulang.** Buka rasa penasaran baru setelah konteks, reveal, atau mini payoff, termasuk setelah payoff utama bila ada informasi lanjutan yang benar-benar bernilai. Variasikan bentuknya; tidak semua re-hook berupa pertanyaan.
7. **Setiap segmen harus bergerak maju.** Segmen perlu menambah fakta, konteks, bukti, konsekuensi, perubahan pemahaman, atau pertanyaan yang akan dibayar. Tidak setiap kalimat harus dramatis atau menjadi pemancing; hindari pengulangan dan sensasi palsu.
8. **Payoff utama menyelesaikan janji utama.** Letakkan saat informasi sudah cukup, tanpa target persentase durasi yang kaku. Loop ke hook dan penutup tambahan hanya digunakan bila alami; jangan menunda jawaban atau memaksa cliffhanger.
9. **Jaga akurasi dan relevansi.** Gunakan detail konkret yang didukung riset, bukan hiperbola, clickbait, atau pertanyaan yang bisa ditempelkan ke topik apa pun.
10. **Jangan menyamakan padat dengan terburu-buru.** Variasikan panjang dan ritme kalimat; beri ruang jeda dan visual tanpa mempertahankan bagian yang tidak memberi nilai.
11. **Word budget.** Target sekitar 60–80 kata untuk 30 detik, 120 kata untuk 45 detik, 140–160 kata untuk 60 detik (pada kecepatan ~150 kata/menit). Ukur kecepatan bicara dengan membaca keras-keras; jangan mengandalkan rata-rata umum.
12. **Teks layar dan caption.** Teks layar pada frame pertama memperkuat hook. Setiap kalimat caption maksimal 6–15 kata. Tempatkan caption pada zona 30–40% bagian terbawah frame (rentang diukur dari tepi bawah ke arah atas), tetap aman dari tombol/UI platform dan tepi kanan.

### Cara menguji hook

Sebelum naskah dinyatakan final:

- Periksa apakah 1–3 detik pertama sudah menyampaikan alasan paling kuat untuk tetap menonton.
- Bandingkan beberapa alternatif pembuka berdasarkan kekuatan fakta, kejelasan, kekhususan, rasa penasaran, dan kesesuaiannya dengan isi.
- Pastikan penonton tidak perlu menunggu beberapa detik untuk mendengar informasi yang seharusnya menjadi daya tarik utama.
- Periksa apakah isi benar-benar menjawab pertanyaan atau memenuhi janji hook.
- Jika hook hanya terdengar dramatis tetapi tidak menyampaikan informasi atau pertanyaan yang jelas, tulis ulang.
- Jangan memindahkan fakta ke awal jika hasilnya membuat makna menyesatkan; tambahkan konteks singkat yang wajib agar tetap akurat.

## Strategi Respons Penonton Tanpa CTA Paksa

Rencanakan respons penonton sebagai bagian dari nilai cerita, bukan sebagai kalimat permintaan yang ditempelkan ke akhir video. Gunakan task T19 pada `task.md` untuk mencatat strategi berikut:

- **Like:** berikan satu hal yang layak diapresiasi—wawasan baru, penjelasan yang membuat sesuatu lebih jelas, pengalaman yang terasa dekat, atau emosi yang muncul secara jujur. Jangan meminta like berulang kali.
- **Subscribe:** buat alasan untuk mengikuti channel melalui identitas dan janji konten yang konsisten. Penonton perlu tahu jenis nilai yang akan mereka dapatkan lagi; jangan menjanjikan seri atau jadwal yang belum dapat dipenuhi.
- **Komentar:** pilih pertanyaan yang benar-benar terkait dengan isi dan membuka ruang pendapat/pengalaman. Pertanyaan dapat diletakkan di komentar tersemat bila lebih baik daripada mengganggu alur narasi. Jika tidak ada pertanyaan yang bermakna, jangan memaksakannya.
- **Penempatan CTA:** default-nya tidak ada permintaan lisan untuk like, subscribe, atau komentar. Jaga narasi tetap mengalir dan akhiri dengan payoff. CTA hanya digunakan bila relevan dan terasa alami.
- **Larangan:** jangan memakai engagement bait, kontroversi palsu, pertanyaan generik yang tidak terkait isi, iming-iming hadiah untuk interaksi, atau instruksi komentar satu kata demi menaikkan angka.

Strategi ini adalah hipotesis editorial, bukan jaminan peningkatan metrik. Nilai hasilnya setelah publikasi melalui data yang tersedia pada T18.

## Fleksibilitas Durasi dan Pembagian Konten Shorts

Untuk YouTube Shorts, durasi maksimum adalah 3 menit (180 detik) untuk video persegi atau vertikal yang memenuhi ketentuan platform. Durasi tepat 3 menit masih berada dalam batas; jangan membuat video melebihinya. Periksa dokumentasi resmi sebelum menetapkan aturan platform yang dapat berubah. Isi dan pacing mengikuti kebutuhan materi, bukan target durasi yang dipaksakan.

1. Utamakan penyampaian informasi yang lengkap, jelas, dan menarik.
2. Jika naskah melebihi batas 3 menit (180 detik), evaluasi apakah materi sebaiknya dibagi menjadi beberapa Shorts.
3. Pembagian harus berdasarkan kelompok informasi atau alur cerita yang logis, bukan sekadar memotong naskah berdasarkan jumlah kata atau durasi.
4. Setiap bagian harus memiliki konteks yang cukup, hook yang kuat, dan penutup yang sesuai.
5. Hindari pengulangan pembukaan atau informasi yang tidak diperlukan pada setiap bagian.
6. Jika materi tidak cocok dipecah tanpa kehilangan konteks, persempit sudut dan satu pesan utama, atau jangan pilih topik tersebut untuk Shorts. Jangan mengalihkannya menjadi produksi video panjang.
7. Jangan menghilangkan fakta penting hanya untuk memenuhi batas durasi.

Ketentuan tambahan:

- Batas durasi wajib dipenuhi; jangan memperpanjang naskah hanya untuk mencapai atau mendekati batas.
- Jangan memperpanjang naskah hanya untuk mencapai durasi tertentu.
- Jangan memendekkan naskah dengan menghilangkan konteks atau informasi penting.
- Jika materi dapat disampaikan dengan baik dalam satu Shorts, pertahankan sebagai satu video.
- Jika materi memiliki beberapa bagian yang menarik dan dapat berdiri sendiri, pertimbangkan serial Shorts.
- Jika materi membutuhkan penjelasan yang terlalu luas dan saling bergantung, persempit cakupan ke satu pertanyaan yang dapat dijawab secara utuh dalam Shorts atau tunda pemilihan topik.
- Keputusan harus mempertimbangkan kekuatan cerita, kelengkapan informasi, kesinambungan, dan kenyamanan penonton.

### Standar pengambilan keputusan

Sebelum naskah final, tentukan format konten:

0. Periksa `daftar-playlist.md` di root repository terlebih dahulu. Pilih salah satu kategori yang tersedia bila relevan. Jika tidak ada yang relevan, buat playlist baru dengan nama kategori yang sesuai, lalu tambahkan ke `daftar-playlist.md` sebelum menentukan kategori konten.
1. Pahami keseluruhan materi.
2. Tentukan pesan utama.
3. Evaluasi apakah materi cocok untuk satu Shorts atau serial Shorts dengan sudut yang benar-benar berbeda.
4. Jelaskan alasan pemilihan format kepada pengguna.
5. Jika memilih serial, susun pembagian berdasarkan alur informasi yang logis.
6. Perkirakan durasi berdasarkan naskah dan kecepatan voice-over, bukan jumlah kata secara kaku.

Jangan mengubah format konten secara sepihak jika berdampak besar pada ruang lingkup produksi; ajukan rekomendasi terlebih dahulu.

## Evaluasi retensi berdasarkan data YouTube

Gunakan data performa setelah tersedia untuk mendiagnosis naskah, bukan untuk membuat kesimpulan prematur.

- **Viewed vs swiped away (memilih menonton vs menggeser):** gunakan untuk menilai seberapa efektif pembuka membuat orang berhenti menggulir dan mulai menonton. Persentase ini bukan bukti tunggal bahwa topik menarik atau tidak menarik.
- **Audience retention (retensi audiens):** gunakan grafik untuk melihat bagian yang membuat penonton bertahan, mengulang, atau meninggalkan video. Data dapat belum tersedia segera setelah publikasi; tunggu pemrosesan YouTube sebelum menarik kesimpulan.
- **Respons penonton:** tinjau likes, komentar, dan subscriber yang diperoleh dari video bila metrik tersebut tersedia. Hubungkan temuan dengan nilai konten, janji channel, serta diskusi yang disiapkan di T19; pertimbangkan umur video, jumlah penayangan, dan konteks traffic.
- Jika banyak penonton menggeser, periksa terlebih dahulu kekuatan, kejelasan, dan relevansi hook pada detik awal.
- Jika grafik turun tajam setelah pembuka, periksa apakah isi terlambat membayar rasa penasaran, bertele-tele, mengulang informasi, atau berpindah topik.
- Jika ada lonjakan atau bagian yang diputar ulang, periksa bagian naskah atau arahan adegan tertulis yang berkaitan untuk menemukan pola yang dapat diuji lagi. Jangan menganggapnya bukti kualitas adegan hasil render.
- Bandingkan performa dengan benchmark kategori yang sama, umur video, jumlah penayangan, sumber traffic, dan jendela pengukuran yang sepadan. Jangan menyebut angka sebagai “bagus” atau “buruk” tanpa konteks atau pembanding yang memadai.
- Pisahkan masalah pembuka dari masalah isi: viewed vs swiped away memberi petunjuk tentang keputusan awal untuk menonton, sedangkan grafik retensi menunjukkan bagian setelah penayangan dimulai. Jangan gunakan salah satunya sebagai pengganti metrik lain.
- Analisis penyebab retensi hanya dari YouTube Analytics dan dokumen teks yang dapat dibaca: `naskah.md`, `kerangka.md`, file TTS per provider, `arahan-video.md`, `arahan-animasi.md`, dan metadata. Jangan membuka, mengunduh, memutar, atau memeriksa audio/gambar/animasi/video/subtitle hasil render/thumbnail. Kilo Code tidak menilai kualitas suara, visual aktual, sinkronisasi hasil render, atau isi frame. Jika timestamp retensi tidak dapat dipetakan secara pasti ke bagian dokumen teks, nyatakan sebagai hipotesis dan jangan menebak penyebab.
- Ubah temuan yang didukung bukti menjadi tindakan spesifik untuk naskah berikutnya: pindahkan fakta utama, tulis ulang hook, ringkas bagian yang turun, atau kembangkan bagian yang terbukti menarik.
- Jangan mengklaim sebab-akibat hanya dari satu grafik. Perlakukan data sebagai petunjuk untuk diuji pada konten berikutnya dan catat hasilnya di `catatan-revisi.md`.
- Jangan menetapkan target angka hook, retensi, durasi, atau engagement dari satu video. Benchmark hanya berubah setelah data sebanding menunjukkan pola yang konsisten.

### Metrik engagement, views publik, dan like rate

- **Views (publik)** dihitung saat video mulai bermain dan dapat mencakup putaran ulang; sejak November 2026, hitungan publik juga dapat memuat co-views. Angka ini bukan pengganti engaged views.
- **Engaged views** adalah penonton yang tetap menonton setelah detik awal, tanpa putaran ulang dan tanpa co-views. Ini metrik yang dipakai untuk pendapatan YPP/Shorts dan paling mendekati penonton yang benar-benar menyelesaikan atau terus menonton.
- **Stayed to watch** adalah persentase waktu penonton tetap menonton setelah detik awal; **average percentage viewed** dihitung dari penonton yang tetap menonton. Gunakan keduanya untuk melihat kualitas penonton, bukan hanya jumlah seperti.
- **Like** pada halaman Content tab didefinisikan sebagai perubahan total like (selisih like dan dislike); gunakan definisi dan periode yang sama saat membandingkan.
- **Like rate** sebaiknya dihitung sebagai like per 1.000 engaged views, bukan like per views publik. Views publik yang diisi co-views/putaran ulang bisa membuat like rate terlihat lebih rendah daripada penonton sebenarnya.
- Like adalah satu sinyal di antara banyak sinyal; like rate tinggi tidak otomatis berarti jangkauan besar. Satu dataset kanal yang dipublikasikan menunjukkan like rate tertinggi sering berasosiasi dengan views lebih rendah, kemungkinan karena audiensnya lebih sempit/fan-heavy. Perlakukan ini sebagai petunjuk, bukan bukti sebab-akibat dan bukan target universal.
- Jika views di bawah median kanal dan like rate di bawah biasa, periksa hook dan retensi; jika views di bawah median tetapi like rate di atas biasa, itu sering favorit penggemar—uji hook yang lebih luas; jika views di atas median dan like rate di bawah biasa, itu biasanya breakout normal; kombinasi di atas biasa adalah studi yang menarik tetapi jangan dijadikan aturan. Ini heuristik dari satu dataset kanal, bukan hukum algoritma.
- Share, loop, dan subscriber menjalani jalur yang berbeda: share membuka jalur baru, loop menambah putaran, dan subscriber berubah lebih lambat. Jangan menyamakan like dengan reach.
- Halaman publik dan tab Earn dapat bergeser 24–72 jam; jangan menilai sebelum data terproses. Bandingkan format, umur publikasi, jendela, dan skala penayangan yang sepadan; gunakan beberapa video sebanding, bukan satu video atau satu snapshot.

## Standar pengambilan keputusan

Sebelum naskah final, tentukan format konten:

0. Periksa `daftar-playlist.md` di root repository terlebih dahulu. Pilih salah satu kategori yang tersedia bila relevan. Jika tidak ada yang relevan, buat playlist baru dengan nama kategori yang sesuai, lalu tambahkan ke `daftar-playlist.md` sebelum menentukan kategori konten.
1. Pahami keseluruhan materi.
2. Tentukan pesan utama.
3. Evaluasi apakah materi cocok untuk satu Shorts atau serial Shorts dengan sudut yang benar-benar berbeda.
4. Jelaskan alasan pemilihan format kepada pengguna.
5. Jika memilih serial, susun pembagian berdasarkan alur informasi yang logis.
6. Perkirakan durasi berdasarkan naskah dan kecepatan voice-over, bukan jumlah kata secara kaku.

Jangan mengubah format konten secara sepihak jika berdampak besar pada ruang lingkup produksi; ajukan rekomendasi terlebih dahulu.

## Pembelajaran dari revisi konten

Sebelum merancang atau menulis Shorts, periksa `catatan-revisi.md` pada folder konten yang sedang dikerjakan. Terapkan pelajaran yang relevan pada hook, alur, karakter, kepadatan, payoff, dan keputusan produksi; jangan memaksakan pelajaran yang tidak sesuai konteks. Untuk konten baru, baca `.agents/knowledge/revisi/indeks.md` bila tersedia, lalu rangkuman kategori yang sesuai; gunakan catatan konten lain hanya jika topik atau masalahnya relevan. Terapkan prinsip tervalidasi; perlakukan temuan sementara sebagai hipotesis yang perlu diuji, dan buka catatan sumber jika detail kasus diperlukan.

Setiap revisi bermakna yang sudah diterapkan wajib dicatat di `catatan-revisi.md` pada folder konten yang sama. Jika file belum ada, buat saat revisi bermakna pertama, bukan sebagai file kosong. Catat masalah/masukan, penyebab yang didukung bukti, perubahan, hasil evaluasi, pelajaran, dan status apakah sudah terverifikasi atau masih perlu diuji. Koreksi kecil seperti typo tidak perlu dicatat satu per satu.

Saat mengevaluasi konten berikutnya, gunakan hasil baru untuk menguji kembali pelajaran terdahulu. Jika pola kesalahan berulang pada beberapa konten dan didukung bukti, rangkum aturan yang berlaku umum ke skill terkait. Jangan mengubah satu kasus menjadi aturan universal atau mengklaim dampak performa tanpa data. Riwayat per konten tetap disimpan; skill memuat prinsip yang sudah cukup tervalidasi.

## Alur produksi

### 1. Tetapkan brief dan sudut
Tentukan tujuan, audiens, topik, satu pesan utama, format Shorts, dan batas durasi. Baca catatan revisi yang relevan. Pilih sudut mandiri yang didukung bukti.

### 2. Riset awal dan kerangka
Gunakan skill verifikasi-fakta-dan-sumber untuk mengumpulkan sumber primer/sekunder, membuka sumber asli, memverifikasi klaim inti, mencatat batasan, dan menyusun riset-sumber.md. Susun kerangka.md berdasarkan riset awal sebelum membuat draf naskah.

### 3. Tulis draf naskah
Gunakan skill naskah untuk menyusun draf naskah.md dari riset dan kerangka. Draf belum dinyatakan final; fungsinya juga menjadi bahan untuk menguji apakah masih ada fakta, konteks, atau temuan yang terlewat.

### 4. Riset tambahan setelah draf tersedia
Ulangi pemeriksaan T02 setelah draf naskah dibuat:
- Baca ulang draf naskah.md, kerangka.md, dan seluruh riset-sumber.md.
- Periksa kembali sumber relevan yang sudah dicatat dan cari sumber tambahan bila ada klaim, konteks, detail, atau sudut cerita yang perlu diuji.
- Tambahkan hanya bukti dan temuan yang benar-benar diperiksa ke riset-sumber.md yang sudah ada. Pisahkan fakta terverifikasi, klaim perlu konteks, temuan potensial, hal belum terkonfirmasi, dan pertentangan.
- Sinkronkan rujukan sumber pada kerangka.md; jangan biarkan kerangka menunjuk sumber yang tidak tercatat atau belum diperiksa.
- Jangan membuat file riset pengganti atau memasukkan hasil pencarian saja sebagai bukti.

### 5. Rekomendasikan pengayaan naskah
Setelah putaran riset tambahan, sampaikan apakah ada informasi yang layak ditambahkan, diperjelas, atau dikoreksi dalam naskah. Setiap usulan harus menyebut lokasi naskah, bukti/sumber, alasan nilai ceritanya, batasan, dan contoh kalimat. Bila tidak ada tambahan yang layak, katakan demikian. Jangan mengubah naskah.md sebelum pengguna menyetujui usulan yang mengubah isi. Setelah disetujui, sinkronkan riset dan naskah bersama; selaraskan kerangka bila struktur berubah.

### 6. Audit dan finalisasi naskah master
Setelah rekomendasi diputuskan, periksa seluruh naskah.md memakai skill naskah, bukan hanya memeriksa klaim. Audit format Shorts, fungsi label, hook 0–3 detik, alur micro-storytelling, re-hook/mini-payoff bila relevan, kelengkapan konteks, payoff, gaya tutur, kenyamanan didengar, ejaan, tanda baca, dan kesesuaian fakta dengan riset. Perbaiki hanya sesuai keputusan yang telah disetujui, lalu tandai NASKAH_FINAL setelah audit lulus.

### 7. Siapkan dan audit naskah TTS
Setelah naskah final dan keputusan voice tersedia, gunakan audio-voice-over untuk menyusun dan memeriksa semua file provider. Audit kesetiaan fakta/makna, kelancaran lisan, pemisahan Style instructions: dan Text: Google AI Studio, konsistensi teks antar-provider, serta tag/sintaks resmi. Baca dokumentasi provider yang relevan. Teks TTS harus final sebelum arahan video dibuat.

### 8. Susun dan audit arahan video
Setelah TTS final, susun/periksa arahan-video.md menggunakan skill arahan video. Pastikan seluruh narasi tercakup, kutipan dan pemicu SFX tepat pada teks ucapan final, fakta visual didukung riset, serta fungsi adegan, urutan, kamera, prompt, dan kontinuitas jelas.

### 9. Susun dan audit arahan animasi/audio
Setelah arahan video lulus, susun/periksa arahan-animasi.md menggunakan skill arahan animasi. Dokumen ini melengkapi storyboard dengan gerak, musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, dan mixing. Pemicu SFX yang terikat pada ucapan tidak boleh dipindahkan dari arahan-video.md.

### 10. Lengkapi dokumen pendukung dan audit akhir
Selesaikan teks subtitle/caption terhadap naskah/TTS, draft metadata, dan T19. Setelah semua dokumen pra-produksi dan pemeriksaan skill di atas selesai, jalankan /audit-konten sebagai gerbang terakhir. Jangan mengulang audit final ketika dokumen masih berubah; bila ada perubahan, buka kembali task terkait dan audit ulang.

### 11. Generate dan editing
Setelah T09 LULUS, T12 dapat melakukan generate visual/footage/animasi berdasarkan arahan final, lalu T14 editing/perakitan. Pembuatan audio voice-over, bila diperlukan, dikelola di luar peta task dan bukan prasyarat T12. Jangan generate audio/video untuk menguji draf. Simpan semua media di luar repository.

## File proyek

Untuk setiap topik pendek, siapkan:

- `naskah.md`: `Naskah Berstruktur` memuat narasi Shorts dalam segmen berparagraf dengan label fungsi non-ucapan sebelum segmen terkait. File provider TTS dibuat dengan membuang baris label dan mempertahankan urutan serta kata narasi secara persis.
- `metadata-publikasi.md`: judul utama dan alternatif, deskripsi, hashtag/tag, kategori, playlist, dan caption sesuai skill metadata.
- `naskah-generate-audio/generate-aistudio.md`: dua bagian berlabel `Style instructions:` + `Text:`; `Text:` memuat narasi final satu blok tanpa baris kosong dan tanpa elipsis.
- `naskah-generate-audio/generate-elevenlabs.md`: narasi final satu blok + tag resmi inline, tanpa baris kosong dan tanpa elipsis.
- `arahan-video.md`: panduan visual yang tersinkron dengan naskah.
- `riset-sumber.md`: wajib untuk Shorts faktual; catat setiap klaim, status, bukti, sumber asli yang dibuka, tanggal kejadian/publikasi/pembaruan untuk berita, dan batasan.

Jangan buat folder generik `shorts/` atau simpan media di repository. Materi teks Shorts berada di folder topik dalam `video_short/`.

## Manajemen task produksi

Setiap topik Shorts wajib memiliki task.md. Sebelum memulai materi baru, panggil /siapkan-task-konten; untuk pekerjaan berjalan, baca dan lanjutkan task yang tersedia. Muat .agents/skills/video-production/manajemen-task-konten/SKILL.md untuk arti ID, status, bukti, dan dependensi.

Urutan kerja bukan sekadar urutan nomor task: T02 riset awal → T03 kerangka → T04 draf naskah → T02 riset tambahan setelah draf → rekomendasi pengayaan naskah dan keputusan pengguna → T04 audit skill naskah/finalisasi → T05 keputusan voice → T06 naskah TTS dan audit skill audio → T07 arahan video dan audit skill → T08 arahan animasi/audio dan audit skill → T13/T16/T19 → T09 audit akhir → T12 generate visual → T14 editing; pembuatan audio, bila diperlukan, dikelola di luar peta task → T17 publikasi → T18 evaluasi. T02 memang dikunjungi dua kali; jangan membuat ID task baru.

T13 hanya menyiapkan atau memeriksa teks subtitle/caption terhadap naskah/TTS tertulis. Pemeriksaan kata dan ejaan tidak sama dengan validasi timing/sinkronisasi media. Pemeriksaan subtitle terhadap audio final dilakukan pengguna/operator atau alat lain yang mampu.

Task yang sudah SELESAI harus dibuka kembali sebagai PERLU AUDIT jika artefak sumber atau prosedur pemeriksaan yang diwajibkan berubah. Bila langkah berikutnya menunggu keputusan pengguna, tandai TERTUNDA dan catat keputusan yang diperlukan. T09 tidak boleh LULUS jika ada hasil riset tambahan, rekomendasi, persetujuan, atau audit skill pemilik tahap yang belum diselesaikan.

## Pemeriksaan mutu

- Satu pesan utama yang jelas, padat, dan tidak berbelit-belit.
- Hook 0–3 detik langsung menyampaikan alasan kuat untuk menonton.
- Fakta atau kejutan terkuat muncul di awal bila konteks memungkinkan, bukan sengaja ditahan.
- Hook akurat, spesifik, relevan, dan dibayar oleh isi.
- Tidak ada salam, pengantar umum, pengulangan, atau kalimat pengisi.
- Setiap kalimat menambah nilai; hapus kalimat yang tidak memberi informasi atau dampak cerita.
- Isi segera mengembangkan dan membayar rasa penasaran setelah hook.
- Penutup memberi payoff yang memuaskan.
- Ada nilai/insight/emosi yang layak diapresiasi tanpa meminta like berulang kali.
- Alasan Subscribe sesuai janji dan konsistensi channel, bukan janji konten yang belum pasti.
- Pemicu komentar relevan dan bermakna, atau dicatat tidak diperlukan; pertanyaan dapat ditempatkan di komentar tersemat.
- Tidak ada CTA lisan paksa, engagement bait, kontroversi palsu, atau pertanyaan generik yang mengganggu cerita.
- Durasi YouTube Shorts maksimal 3 menit (180 detik); isi tidak dipaksa mengisi waktu.
- Data viewed vs swiped away dan grafik retensi digunakan setelah tersedia, dengan mempertimbangkan konteks dan keterbatasannya.
- Visual dan voice tersinkron, satu aksi utama per klip.
- Klaim faktual dapat ditelusuri ke sumber.
- task.md tersedia dan status/bukti task sesuai kondisi produksi, termasuk T19.
- Subtitle diperiksa terhadap audio final, bukan sekadar disalin dari naskah.
- Tidak ada media hasil generate yang masuk repository.
