# Produksi YouTube Shorts

Repository ini mengelola materi teks untuk produksi **YouTube Shorts**. Shorts mandiri dari topik baru adalah format produksi aktif; video panjang bukan konten utama atau prasyarat produksi. Satu peristiwa dapat menghasilkan satu atau beberapa Shorts jika setiap video memiliki sudut cerita, pesan utama, bukti, hook, dan payoff yang berbeda.

Materi di folder video panjang dipertahankan sebagai arsip/legacy. Materi tersebut hanya boleh menjadi sumber clipping jika pengguna secara khusus meminta mengambil potongan dari video yang sudah ada. Jangan memulai produksi video panjang baru sebagai langkah otomatis.

## Struktur materi

Materi Shorts aktif disimpan di video_short/ dengan satu folder untuk setiap topik. Konten yang sudah selesai disimpan di konten-sudah-produksi/. Dulu ada variasi folder arsip video-short/; kini arsip Shorts disimpan di video_short/. Jangan memindahkan atau mengganti nama arsip secara otomatis.

Contoh struktur topik baru:

```text
video_short/
└── edukasi/
    └── nama-topik/
        ├── task.md
        ├── kerangka.md
        ├── riset-sumber.md
        ├── naskah.md
        ├── konsep-audio.md
        ├── naskah-generate-audio/
        │   ├── generate-aistudio.md
        │   └── generate-elevenlabs.md
        ├── generate-video/
        │   ├── arahan-video.md
        │   └── arahan-animasi.md
        └── metadata-publikasi.md

konten-sudah-produksi/
└── video_short/   # arsip Shorts

video_panjang/     # materi legacy; sumber clipping hanya bila diminta
```

Setiap topik memiliki folder sendiri dengan nama huruf kecil dan tanda hubung. Jangan membuat folder generik shorts/ atau menaruh semua materi topik pada satu file.

## Fungsi file

- task.md: peta kerja SOP per konten; melacak T00–T19, tujuan, fungsi, status, bukti, dependensi, hambatan, dan langkah berikutnya.
- kerangka.md: pesan utama, sudut cerita, urutan informasi, hook, perkembangan cerita, dan payoff.
- riset-sumber.md: catatan bukti untuk semua klaim faktual; wajib untuk berita dan konten faktual.
- naskah.md: sumber kebenaran narasi. Shorts aktif memakai `Naskah Berstruktur` dengan label fungsi non-ucapan di depan segmen; hapus baris label saat menyiapkan teks provider TTS. Video panjang legacy tetap memakai `Peta Struktur Cerita` + `Naskah TTS` bersih.
- konsep-audio.md: kebutuhan suara, kandidat voice, dan keputusan pemilihan voice.
- naskah-generate-audio/: teks input TTS per provider. File provider tidak mencampur arahan teknis yang akan ikut dibacakan.
- generate-video/arahan-video.md: arahan visual per adegan yang tersinkron dengan narasi.
- generate-video/arahan-animasi.md: gerak, musik latar, ambience, SFX, sinkronisasi, dan mixing.
- metadata-publikasi.md: judul utama dan alternatif, deskripsi, hashtag/tag, kategori, playlist, dan caption.

## Task produksi per konten

Setiap folder topik Shorts yang sedang diproduksi wajib memiliki satu file `task.md`. File ini menjadi pusat kendali progres produksi, bukan pengganti artefak seperti riset, naskah, TTS, atau arahan visual. Setiap task memiliki tujuan, fungsi, bukti, status, dan dependensi. Ringkasan di bagian atas wajib menunjukkan status keseluruhan, satu task berikutnya dengan tindakan konkret dan path artefak, task terhambat beserta alasannya, serta tanggal pembaruan. T19 merancang alasan penonton memberi Like, mengikuti channel, serta berdiskusi melalui komentar yang relevan tanpa CTA paksa. File yang tersedia tidak otomatis berarti task selesai; artefak yang belum diperiksa berstatus PERLU AUDIT dan aset lokal yang belum diperiksa berstatus BELUM DIVERIFIKASI.

`task.md` wajib dibaca sebelum setiap pekerjaan pada konten dilanjutkan dan disinkronkan setiap kali ada perubahan artefak, progres, audit, revisi, keputusan, kegagalan, atau hambatan. Perbarui semua task yang terdampak, termasuk status, bukti/path, dependensi, hambatan, task berikutnya, dan tanggal Asia/Jakarta. Lakukan sinkronisasi sebelum pekerjaan diakhiri tanpa menunggu pengguna meminta pembaruan. Jika sumber berubah, buka kembali task turunan yang terdampak menjadi PERLU AUDIT; jangan mengubah task yang tidak terkait.

Sebelum mulai produksi atau menyiapkan folder baru, jalankan `/siapkan-task-konten`. Jalankan `/audit-konten` sebelum generate. Audit Kilo hanya memeriksa dokumen teks dan data Analytics; Kilo tidak membuka, memutar, atau menilai audio, gambar, animasi, subtitle hasil render, thumbnail, maupun video final. Pemeriksaan media aktual—termasuk kecocokan subtitle dengan audio final—dilakukan pengguna/operator atau alat lain yang mampu. Kilo hanya mencatat hasil pemeriksaan tersebut berdasarkan informasi yang diberikan.

Rincian fungsi T00–T19 dan aturan status ada pada `.agents/skills/video-production/manajemen-task-konten/SKILL.md`. Indeks dan catatan pemeriksaan template ada pada `template/README.md`; prosedur audit dan sinkronisasinya diatur oleh skill `pemeliharaan-template`.

## Persiapan sebelum produksi

Setelah ide dipilih, sebelum membuat folder topik atau menyalin file, AI wajib memuat skill pemeliharaan-template untuk memastikan template aktif sesuai preferensi yang disetujui, standar kanal, skill produksi, dan ketentuan resmi YouTube yang relevan. Sinkronkan template yang jelas terdampak sebelum menyiapkan folder melalui `/siapkan-task-konten`. Pengguna tidak perlu mengingat command pemeliharaan terpisah.

## Alur produksi Shorts

1. **Brief dan riset awal:** pilih satu sudut mandiri, satu pesan utama, lalu kumpulkan dan verifikasi bukti awal. Susun kerangka.md berdasarkan riset.
2. **Draf naskah:** tulis draf naskah.md dari kerangka dan bukti yang tersedia; draf ini belum final.
3. **Riset tambahan setelah draf:** baca ulang naskah, kerangka, dan riset-sumber.md; buka kembali sumber relevan dan cari temuan tambahan yang dapat memperkuat konteks atau cerita. Tambahkan hanya bukti yang benar-benar diperiksa ke riset-sumber.md yang sama, pisahkan fakta terverifikasi dari temuan potensial/ketidakpastian, dan sinkronkan rujukan di kerangka.
4. **Rekomendasi pengayaan:** sampaikan apakah ada fakta/konteks yang layak ditambahkan, diperjelas, atau dikoreksi pada naskah, lengkap dengan bukti dan contoh kalimat. Jangan mengubah isi naskah sebelum pengguna menyetujui usulan. Jika tidak ada tambahan yang layak, nyatakan naskah tidak perlu diperkaya.
5. **Audit naskah master:** setelah keputusan rekomendasi selesai, periksa seluruh naskah terhadap skill naskah—akurasi, struktur, hook, alur, gaya tutur, ejaan, tanda baca, dan kelayakan suara—lalu finalkan.
6. **Naskah TTS:** tetapkan voice, siapkan semua file provider, dan audit menggunakan skill audio-voice-over serta dokumentasi resmi provider. Selesaikan ini sebelum arahan visual.
7. **Arahan produksi:** audit arahan-video.md memakai skill arahan video; setelah lulus, audit arahan-animasi.md memakai skill arahan animasi.
8. **Dokumen pendukung dan audit akhir:** selesaikan teks subtitle/caption, metadata draft, dan T19. Jalankan /audit-konten sebagai gerbang terakhir setelah semua dokumen dan pemeriksaan skill selesai. Audit ini memeriksa dokumen; bukan tempat melakukan riset tambahan atau mengubah naskah.
9. **Generate dan editing:** setelah T09 LULUS, generate audio terlebih dahulu. Setelah audio final, generate visual/video, lalu lakukan editing/perakitan. Jangan generate untuk menguji draf atau arahan yang belum final.

Jika naskah berubah setelah TTS atau arahan visual dibuat, buka kembali hanya task turunannya yang terdampak, sinkronkan artefak, dan audit ulang sebelum generate. Jangan menggunakan status LULUS lama untuk materi yang sudah berubah.

## Standar riset berita dan fakta

- Jangan menjadikan satu artikel sebagai satu-satunya dasar pemilihan ide berita.
- Sasaran awal berita adalah sekurang-kurangnya tiga laporan dari media independen yang berbeda dan satu sumber primer untuk fakta inti bila tersedia.
- Jangan menghitung artikel sindikasi, salinan siaran pers, atau situs yang mengutip sumber sama sebagai konfirmasi independen.
- Buka isi sumber asli; judul dan cuplikan pencarian bukan bukti.
- Catat tanggal peristiwa, tanggal artikel diterbitkan, dan tanggal artikel diperbarui secara terpisah.
- Jika sumber tidak cukup atau saling bertentangan, tandai keterbatasannya dan jangan menyajikan klaim sebagai fakta final.

## Standar Shorts dan metadata

- Format aktif adalah YouTube Shorts. Platform lain dibuat hanya bila pengguna memintanya.
- Hook 0–3 detik harus spesifik, akurat, dan dibayar oleh isi.
- Setiap kalimat harus menambah fakta, konteks, perkembangan, atau payoff.
- Satu peristiwa boleh memiliki beberapa sudut Shorts, tetapi hindari video yang mengulang isi sama.
- Judul harus menjawab mengapa penonton perlu menonton dengan rasa penasaran atau emosi yang benar-benar didukung materi.
- Buat beberapa alternatif judul dan deskripsi, lalu pilih yang paling kuat berdasarkan daya tarik, kejelasan, relevansi, dan kejujuran.
- Deskripsi dibuka dengan alasan cerita layak diketahui, bukan kalimat generik. Jangan menambah klaim di luar naskah dan riset.

Durasi mengikuti batas platform dan standar pada skill video-pendek-produksi. Jangan memperpanjang atau memotong naskah hanya untuk mengejar durasi; persempit sudut atau buat beberapa Shorts yang benar-benar mandiri bila materi mendukungnya.

## Penyimpanan

GitHub hanya menyimpan materi teks dan dokumentasi produksi. Simpan audio hasil generate, gambar, keyframe, animasi, video render, dan hasil editing secara lokal di luar repository. Jangan mengunggah media besar atau biner produksi ke GitHub.

## Skill dan command

Baca AGENTS.md sebelum membuat materi. Skill domain produksi video berada di `.agents/skills/video-production/` dan terdaftar pada `.agents/rules/skill_index/video-production.md`. Skill proyek yang sudah ada berada di `.agents/skills/khusus-repo/` dengan indeks `.agents/rules/skill_index/khusus-repo.md`. Skill global dan aturan bersama dikelola melalui submodule docs/. Command Kilo Code berada di `.kilo2/commands/`.

Command pencarian ide hanya menghasilkan shortlist dan menunggu pilihan pengguna. Jalankan `/siapkan-task-konten` setelah ide dipilih dan sebelum produksi. `/audit-konten` memeriksa kesiapan artefak serta menyinkronkan status, bukti, ringkasan operasional, task berikutnya, dan hambatan di task.md. Semua pekerjaan lain yang menyentuh konten juga wajib memperbarui task.md terkait sebelum pekerjaan diakhiri. Produksi, generate, dan publikasi tetap tahap terpisah dan memerlukan instruksi masing-masing.
