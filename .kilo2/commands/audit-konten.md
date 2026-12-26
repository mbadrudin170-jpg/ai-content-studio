---
description: Audit kelengkapan dan keselarasan dokumen video, metadata publikasi, naskah, TTS, visual, dan audio; siapkan serta verifikasi file awal minimal sebelum audit.
---

# Perintah: Audit Konten

## Tujuan

Melakukan audit menyeluruh terhadap seluruh dokumen dalam satu folder konten agar riset, naskah, kerangka, file TTS, arahan video, arahan animasi, dan rencana penyampaian audio saling sesuai sebelum proses generate.

Contoh pemanggilan:

- `/audit-konten angklung`
- `/audit-konten video_short/edukasi/angklung`
- `/audit-konten video_panjang/sejarah-batik`

Command ini wajib menyiapkan dan memverifikasi file awal minimal sebelum audit isi. Command tidak mengisi naskah, riset, metadata, prompt, atau arahan produksi; tidak men-generate media.

## Argumen dan penentuan folder

1. Ambil path atau nama topik yang ditulis pengguna setelah pemanggilan `/audit-konten`.
2. Jangan memakai placeholder argumen posisi atau sintaks substitusi yang tidak didukung dokumentasi Kilo.
3. Jika path relatif valid diberikan, gunakan folder tersebut.
4. Jika hanya nama topik diberikan, cari di `video_panjang/` dan `video_short/`. Gunakan hanya jika hasilnya tepat satu.
5. Jika ditemukan lebih dari satu folder dengan nama sama, minta pengguna memilih; jangan menebak.
6. Jika tidak ada target yang dapat dipastikan dari pesan pemanggilan, minta path folder konten.
7. Pastikan target berada di bawah `video_panjang/` atau `video_short/` dalam repository ini. Tolak path yang keluar dari kedua lokasi tersebut.
8. Inventarisasi isi folder secara rekursif sebelum perubahan. Baca semua dokumen produksi relevan dan telusuri referensi silang.

## Gerbang wajib: persiapan file awal

Jalankan setelah target dipastikan dan sebelum membaca atau mengaudit isi dokumen. Tahap ini wajib selesai lebih dahulu; jangan melewatinya meskipun file produksi utama belum lengkap.

1. Tentukan jenis konten dari path: `video_panjang/` atau `video_short/`. Jangan menebak jenis konten dari nama topik.
2. Pastikan folder `generate-video/` dan `naskah-generate-audio/` tersedia.
3. Untuk kedua jenis konten, wajib tersedia empat file generate berikut:
   - `generate-video/arahan-video.md`
   - `generate-video/arahan-animasi.md`
   - `naskah-generate-audio/generate-aistudio.md`
   - `naskah-generate-audio/generate-elevenlabs.md`
4. Selain empat file tersebut, wajib tersedia `konsep-audio.md` di root folder topik.
5. Buat hanya folder dan file yang belum ada. Gunakan isi awal minimal:
   - `arahan-video.md`: judul, status `BELUM DIISI`, dan heading `Panduan kontinuitas`, `Struktur adegan`, serta `Audit sinkronisasi`.
   - `arahan-animasi.md`: judul, status `BELUM DIISI`, dan heading `Gerak`, `Musik dan ambience`, `SFX`, serta `Sinkronisasi dan mixing`.
   - Kedua file TTS: benar-benar kosong (0 byte), tanpa heading, komentar, placeholder, atau instruksi.
   - `konsep-audio.md`: judul, status `BELUM DIISI`, heading `Kebutuhan Suara`, `Kandidat Voice untuk Dipilih`, dan `Keputusan Voice`; sertakan placeholder singkat untuk peran/karakter narator serta status voice belum dipilih.
6. Pastikan working directory filesystem/terminal adalah root folder topik yang sedang diaudit, bukan root repository. Jalankan pembuatan secara nyata melalui alat filesystem/terminal yang tersedia. Pola shell berikut dapat digunakan; setiap kondisi `test ! -e` memastikan file yang sudah ada tidak ditimpa:

   ```sh
   mkdir -p generate-video naskah-generate-audio

   if [ ! -e generate-video/arahan-video.md ]; then
     cat > generate-video/arahan-video.md <<'EOF'
   # Arahan Video

   Status: BELUM DIISI

   ## Panduan kontinuitas

   ## Struktur adegan

   ## Audit sinkronisasi
   EOF
   fi

   if [ ! -e generate-video/arahan-animasi.md ]; then
     cat > generate-video/arahan-animasi.md <<'EOF'
   # Arahan Animasi

   Status: BELUM DIISI

   ## Gerak

   ## Musik dan ambience

   ## SFX

   ## Sinkronisasi dan mixing
   EOF
   fi

   if [ ! -e naskah-generate-audio/generate-aistudio.md ]; then
     : > naskah-generate-audio/generate-aistudio.md
   fi

   if [ ! -e naskah-generate-audio/generate-elevenlabs.md ]; then
     : > naskah-generate-audio/generate-elevenlabs.md
   fi

   if [ ! -e konsep-audio.md ]; then
     cat > konsep-audio.md <<'EOF'
   # Konsep Audio

   Status: BELUM DIISI

   ## Kebutuhan Suara
   - Peran narator:
   - Karakter suara:
   - Alasan:

   ## Kandidat Voice untuk Dipilih
   Status: Menunggu pilihan pengguna

   ## Keputusan Voice
   - Voice terpilih: Belum dipilih
   - Disetujui pengguna: Belum
   EOF
   fi
   ```
7. Verifikasi keberadaan kelima file setelah pembuatan dengan pemeriksaan filesystem, misalnya:

   ```sh
   for f in \
     generate-video/arahan-video.md \
     generate-video/arahan-animasi.md \
     naskah-generate-audio/generate-aistudio.md \
     naskah-generate-audio/generate-elevenlabs.md \
     konsep-audio.md
   do
     test -f "$f" || { echo "MISSING: $f"; exit 1; }
   done

   wc -c naskah-generate-audio/generate-aistudio.md naskah-generate-audio/generate-elevenlabs.md
   ```

   Kedua file TTS yang baru dibuat harus berukuran 0 byte. Jika file TTS sudah ada sebelum command dijalankan, jangan mengosongkannya atau mewajibkan ukurannya 0 byte. Jangan menyimpulkan berhasil hanya dari perintah pembuatan yang sudah dijalankan.
8. Jika ada file yang gagal dibuat atau diverifikasi, laporkan path dan error, tandai persiapan `GAGAL`, dan hentikan command. Jangan mulai audit atau menyatakan struktur lengkap sebelum seluruh lima file terverifikasi.
9. Jangan menimpa, mengosongkan, menggabungkan, memindahkan, mengganti nama, atau menghapus file/folder yang sudah ada. File legacy `arahan-voice/` atau `naskah-voice.md` hanya boleh dicatat keberadaannya; jangan mengubah atau memindahkannya.
10. Pembuatan hanya berlaku untuk empat file generate dan satu file `konsep-audio.md` di atas. File lain yang hilang cukup dilaporkan; jangan membuat naskah, riset, metadata, brief, atau jawaban riset secara otomatis.
11. Catat file yang baru dibuat dan file yang sudah tersedia. File kerangka baru berstatus `BELUM DIISI`, bukan `LULUS` atau siap generate. File TTS kosong adalah file yang sudah tersedia secara struktur, tetapi belum berisi materi untuk generate.

## Inventaris dan cakupan audit

Inventarisasi semua file secara rekursif. Bedakan file wajib, file kondisional, file legacy, dan file tambahan. Jangan menyimpulkan siap produksi hanya dari keberadaan nama file; baca dan periksa isinya.

## Prasyarat

Sebelum audit:

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, seluruh aturan lokal yang berlaku, dan command/skill terkait.
2. Wajib baca skill berikut dari repository aktif sebelum memulai audit:
   - `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md` — gerbang umum: empat tahap, standar dokumen, verifikasi fakta, audit `LULUS`, dan batas repository.
   - `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md` — audit Tahap 1 dan setiap klaim faktual.
   - `.agents/skills/khusus-repo/naskah/SKILL.md` — audit kualitas naskah, tanda baca, ritme, dan kelayakan TTS.
   - `.agents/skills/khusus-repo/audio-voice-over/SKILL.md` — audit `naskah-generate-audio/generate-aistudio.md`, arahan style, file `naskah-generate-audio/`, tag provider, pilihan voice, dan kesamaan narasi.
   - `.agents/skills/khusus-repo/arahan-video/SKILL.md` — aturan keselarasan arahan visual dan animasi.
   - `.agents/skills/khusus-repo/video-panjang-produksi/SKILL.md` — bila konten video panjang; alur empat tahap, master, dan klipping Shorts.
   - `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` — bila konten video pendek; satu pesan utama, hook, dan hubungan dengan master.
   - `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md` — audit judul, deskripsi, hashtag, Tag, kategori, playlist, dan format metadata per platform.
   - `.agents/skills/khusus-repo/arahan-animasi/SKILL.md` — untuk audit tahap 5 dan 6.
   - `.agents/skills/khusus-repo/render-animasi-cairo/SKILL.md` — hanya jika arahan animasi menggunakan atau merujuk Cairo/renderer Python.
   - `docs/.agents/skills/global/pemadatan-informasi/SKILL.md` — untuk memadatkan temuan dan laporan audit tanpa menghilangkan informasi penting.
3. Bila topik memuat video panjang dan pendek, baca kedua skill produksi dan kedua skill arahan yang relevan; jangan hanya memuat satu jenis. Baca seluruh referensi wajib yang disebutkan oleh skill yang terpicu. Jangan mengandalkan ingatan, ringkasan lama, judul tautan, atau cuplikan pencarian.
4. Jika skill wajib atau referensi wajib tidak dapat dibaca setelah mencoba cara alternatif, catat keterbatasannya dan jangan menyatakan tahap yang bergantung padanya lulus.
5. Jangan menganggap dokumen sudah benar hanya karena pernah diaudit atau memiliki label FINAL/LULUS. Audit ulang isi aktual pada sesi ini.

## Urutan audit dan gerbang tahap

Kerjakan tahap secara berurutan. Jika tahap berstatus `GAGAL` atau `PERLU KEPUTUSAN`, hentikan audit dan bahas temuan sebelum melanjutkan. Status `BELUM TERSEDIA` boleh dicatat lalu audit dokumen lain tetap dilanjutkan jika file tersebut tidak menjadi prasyarat isi tahap berikutnya; namun status ini selalu menghalangi kesimpulan siap generate bila file tersebut dibutuhkan. Gunakan status:

- `LULUS`: seluruh kriteria tahap terpenuhi dan didukung bukti.
- `GAGAL`: ditemukan ketidaksesuaian yang harus diperbaiki.
- `PERLU KEPUTUSAN`: terdapat ambiguitas atau pertentangan yang membutuhkan keputusan pengguna.
- `BELUM DIISI`: file sudah tersedia, tetapi masih kosong atau hanya berisi kerangka; jangan menganggapnya lulus atau siap generate.
- `BELUM TERSEDIA`: file atau materi yang dibutuhkan memang belum tersedia; jangan menganggapnya lulus.

Jika tahap berstatus `GAGAL` atau `PERLU KEPUTUSAN`, hentikan urutan audit pada tahap tersebut. Laporkan temuan dan diskusikan perbaikannya. Jangan melompati tahap atau meneruskan seolah-olah lulus. Status `BELUM TERSEDIA` bukan kelulusan; lanjutkan hanya pemeriksaan yang tidak bergantung pada file tersebut dan pertahankan statusnya di laporan. Setelah perbaikan disetujui dan dilakukan melalui instruksi terpisah, audit ulang tahap yang terdampak serta seluruh tahap berikutnya yang mungkin terpengaruh.

### Tahap 1 — Riset dan sumber: `riset-sumber.md`

1. Periksa apakah `riset-sumber.md` tersedia. Jika konten faktual memerlukannya tetapi file tidak ada, beri status `GAGAL`.
2. Baca seluruh isi riset, daftar klaim, catatan, dan inventaris seluruh URL yang dicantumkan. Beri nomor unik pada setiap URL; jangan melewatkan tautan yang berada di tabel, catatan kaki, kutipan, atau bagian lampiran.
3. **Wajib membuka isi setiap URL secara nyata, satu per satu.** Gunakan tool `webfetch` untuk mengambil isi halaman dari URL tersebut. Jangan hanya membaca judul, metadata, snippet hasil pencarian, ringkasan AI, daftar pustaka, atau teks tautan. Jangan menyatakan tautan sudah dibaca jika isi halaman tidak berhasil diperoleh.
4. Untuk setiap URL, catat dalam tabel pemeriksaan sumber: nomor, URL asli, URL akhir setelah redirect bila ada, judul halaman, penerbit/penulis, tanggal publikasi atau pembaruan bila tersedia, status akses, bagian halaman yang relevan, kutipan bukti singkat, klaim riset/naskah yang didukung, dan keterbatasan sumber. Status akses harus jelas: `DIBACA PENUH`, `DIBACA SEBAGIAN`, atau `GAGAL DIAKSES`.
5. Anggap sumber hanya `DIBACA PENUH` jika isi utama halaman berhasil diambil dan bagian yang relevan benar-benar diperiksa. Halaman paywall, halaman yang hanya menampilkan abstrak, metadata, judul, cuplikan, halaman error, atau konten yang tidak memuat bukti relevan tidak boleh dianggap mendukung klaim. Tandai sebagai sebagian/gagal dan jelaskan batasnya.
6. Buat matriks klaim untuk seluruh pernyataan faktual dalam riset yang akan digunakan naskah. Pecah kalimat majemuk menjadi klaim-klaim terpisah. Setiap klaim harus dipasangkan dengan URL spesifik, bagian/kutipan bukti, dan penilaian: `TERVERIFIKASI`, `PERLU KONTEKS`, `TIDAK DIDUKUNG`, `BERTENTANGAN`, atau `SALAH`. Jangan memakai satu tautan sebagai dukungan umum untuk klaim lain yang tidak dibahas sumber tersebut.
7. Prioritaskan sumber primer/resmi untuk fakta yang memang menjadi kewenangannya; gunakan sumber sekunder tepercaya untuk konteks dan pemeriksaan silang. Nilai otoritas, tanggal, relevansi, cakupan, definisi, metode, serta keterbatasan sumber. Untuk klaim penting, kontroversial, angka, kronologi, atau hubungan sebab-akibat, cari konfirmasi independen bila diperlukan.
8. Jika URL gagal diakses, isinya tidak relevan, atau tidak mendukung klaim, cari sumber pengganti menggunakan `websearch` jika tool tersebut tersedia. Setelah menemukan kandidat, **wajib buka kandidat itu dengan `webfetch`** dan periksa isi yang mendukung klaim. Hasil pencarian dan snippet hanya petunjuk untuk menemukan sumber, bukan bukti.
9. Jika `webfetch` atau `websearch` tidak tersedia/gagal, nyatakan nama tool yang tidak tersedia atau error yang terlihat. Jangan menggantinya dengan ingatan model, pengetahuan umum, atau asumsi. Jika sumber pengganti tidak berhasil dibaca, klaim tetap `TIDAK DIDUKUNG`/belum terverifikasi.
10. Periksa nama, angka, tanggal, lokasi, kronologi, kutipan, hubungan sebab-akibat, konteks, dan batas kepastian. Bedakan fakta terdokumentasi dari mitos, kepercayaan, interpretasi, hipotesis, dan dugaan; gunakan framing yang tepat.
11. Cocokkan seluruh klaim yang akan dipakai dengan naskah. Catat klaim naskah tanpa bukti langsung, klaim riset yang tidak digunakan, informasi penting yang hilang, serta pernyataan yang lebih kuat daripada sumber.
12. Jangan mengedit riset atau naskah secara diam-diam. Sajikan URL yang benar-benar dibaca, bukti, perbedaan, keterbatasan, dan usulan koreksi terlebih dahulu.

**Gerbang keras Tahap 1:** status hanya boleh `LULUS` jika semua klaim faktual yang akan dipakai naskah memiliki dukungan yang dapat ditelusuri ke isi sumber yang benar-benar dibaca, konteks/status klaim tepat, dan tidak ada konflik penting yang belum diselesaikan. Jika ada klaim inti yang belum didukung, sumber penting tidak dapat dibaca, atau isi URL belum diperiksa, beri status `GAGAL` atau `PERLU KEPUTUSAN` sesuai masalahnya dan hentikan audit. Jangan melanjutkan ke Tahap 2 atau menyatakan riset lulus hanya berdasarkan daftar tautan.

### Tahap 2 — Naskah: naskah.md

Setelah riset lulus, lakukan audit naskah secara mendalam. Naskah adalah sumber kebenaran utama untuk seluruh dokumen produksi turunan. Jangan menganggap naskah berkualitas hanya karena faktanya benar, sudah diberi label FINAL, atau pernah disetujui sebelumnya.

Audit Tahap 2 memiliki empat gerbang yang semuanya wajib lulus:

#### A. Akurasi fakta

1. Baca naskah lengkap dan pecah setiap kalimat faktual menjadi klaim yang dapat diperiksa secara terpisah.
2. Cocokkan setiap klaim dengan matriks bukti Tahap 1 dan isi sumber yang benar-benar telah dibaca. Jangan menerima catatan riset, ringkasan, judul, atau tautan tanpa bukti halaman sebagai pengganti verifikasi.
3. Untuk setiap klaim, pastikan tersedia URL spesifik, bagian/kutipan pendukung, serta status penilaian. Jika hubungan antara klaim dan bukti tidak jelas, buka kembali sumber dan periksa konteks paragraf/bagian sekitarnya.
4. Periksa apakah naskah menyimpulkan lebih jauh daripada bukti, menghilangkan konteks penting, salah menyebut nama/angka/tanggal/lokasi, mengubah kronologi atau makna sumber, atau menyajikan dugaan sebagai fakta.
5. Jangan meluluskan klaim yang belum terverifikasi, tidak didukung, bertentangan, atau salah. Jika klaim inti belum memiliki bukti memadai, status GAGAL.
6. Jika naskah memakai klaim yang belum tercakup dalam matriks Tahap 1, kembali ke sumber atau lakukan pencarian dan pembacaan sumber tambahan terlebih dahulu. Jangan menebak atau menganggap klaim tersebut otomatis benar.

#### B. Kualitas narasi dan pengalaman pendengar

Nilai naskah sebagai materi yang akan didengar, bukan artikel yang akan dibaca. Periksa setidaknya:

1. Hook/pembukaan: menarik perhatian, relevan, menjanjikan hal yang benar-benar dibahas, dan tidak memakai sensasi atau clickbait yang menyesatkan.
2. Alur: urutan gagasan logis, perkembangan informasi terasa alami, dan setiap bagian terhubung dengan bagian berikutnya.
3. Kejelasan: mudah dipahami saat hanya didengar, istilah dijelaskan saat diperlukan, dan kalimat tidak berbelit atau ambigu.
4. Daya tarik: tidak garing, datar, monoton, atau sekadar menumpuk fakta tanpa alasan bagi pendengar untuk terus mengikuti.
5. Retensi dan rasa ingin tahu: ada alasan yang wajar untuk terus mendengarkan; pertanyaan atau ketegangan naratif dibayar dengan penjelasan, bukan ditahan secara manipulatif.
6. Kedalaman: pembahasan cukup bernilai dan kontekstual, tanpa bertele-tele atau mengulang.
7. Transisi dan ritme: perpindahan topik tidak mendadak; panjang-pendek kalimat bervariasi dan nyaman diucapkan.
8. Penutup: memberi penyelesaian atau kesan yang bermakna, tidak mendadak, tidak mengulang seluruh isi tanpa tujuan, dan tidak menambahkan klaim baru yang belum diverifikasi.
9. Kesesuaian emosi: nuansa narasi sesuai topik dan isi, tidak memaksakan dramatisasi atau satu nada untuk semua bagian.

Jangan memberi nilai lulus hanya karena naskah sudah memuat semua informasi. Jika terasa membosankan, membingungkan, tidak mengalir, terlalu bertele-tele, atau tidak memberi pengalaman mendengar yang baik, nyatakan kekurangannya secara jujur dan beri status GAGAL bila masalahnya mendasar.

#### C. Ejaan, typo, tata bahasa, dan konsistensi

Periksa naskah baris demi baris, bukan sekadar membaca sekilas:

1. Typo: huruf tertukar, hilang, berlebih, kata salah ketik, kata terduplikasi, atau kata yang tidak sengaja tertinggal.
2. Ejaan dan bentuk kata: kata baku/tidak baku sesuai konteks, imbuhan, kata depan, gabungan kata, singkatan, serapan, dan istilah asing.
3. Tata bahasa: struktur kalimat, kesesuaian subjek-predikat, pilihan kata, rujukan kata ganti, dan kalimat yang tidak lengkap atau ambigu.
4. Konsistensi: ejaan nama tokoh/tempat, angka, tanggal, istilah, kapitalisasi, singkatan, dan penyebutan yang sama di seluruh naskah.
5. Jangan mengubah istilah atau nama resmi hanya demi membakukan penulisan. Verifikasi bentuk yang benar melalui riset atau sumber tepercaya bila meragukan.

Typo yang mengubah makna, nama/angka yang salah, atau kesalahan berulang yang menunjukkan naskah belum diperiksa merupakan temuan serius. Naskah tidak boleh dinyatakan LULUS selama masih ada typo atau kesalahan ejaan yang dapat diperbaiki.

#### D. Tanda baca dan kelayakan TTS

Periksa setiap tanda baca berdasarkan fungsi bahasa sekaligus dampaknya pada pembacaan suara:

1. Ketepatan titik, koma, titik dua, titik koma, tanda tanya, tanda seru, tanda petik, tanda kurung, dan tanda hubung.
2. Penggunaan elipsis (...) untuk jeda, ketegangan, atau kalimat menggantung; jangan menggunakannya sebagai pengganti tanda baca secara sembarangan.
3. Pemenggalan kalimat dan paragraf agar jeda, napas, intonasi, penekanan, serta perubahan emosi terbaca wajar oleh narator/TTS.
4. Kalimat terlalu panjang, rangkaian koma yang membingungkan, fragmen yang tidak disengaja, atau tanda baca yang membuat arti kalimat berubah.
5. Pastikan tanda baca ekspresif tetap membantu penyampaian dan tidak berlebihan, monoton, atau menimbulkan jeda yang salah.
6. Periksa angka, singkatan, simbol, istilah asing, dan kata yang berpotensi salah dilafalkan TTS. Catat jika perlu penyesuaian penulisan untuk pengucapan, tanpa mengubah fakta atau nama resmi secara sembarangan.

Kesalahan tanda baca yang mengubah makna, merusak alur napas, atau berpotensi membuat TTS salah jeda/intonasi wajib diperbaiki sebelum lulus. Jangan menganggap tanda baca sekadar urusan kosmetik.

#### Pelaporan temuan dan gerbang persetujuan

Untuk setiap temuan, sertakan:

- Lokasi yang jelas (bagian/paragraf/kalimat).
- Kutipan naskah asli.
- Kategori dan tingkat keseriusan masalah.
- Alasan bagian tersebut bermasalah.
- Dampak terhadap pemahaman, ketertarikan, kredibilitas, atau pengalaman mendengar.
- Usulan perbaikan konkret sebagai contoh.
- Status perbaikan: wajib atau opsional.

Jangan mengedit atau menulis ulang naskah secara diam-diam. Jika ada masalah mendasar pada kualitas narasi, fakta, typo/ejaan, atau tanda baca, beri status GAGAL, tampilkan temuan, lalu hentikan seluruh audit. Jangan melanjutkan ke kerangka, file TTS, arahan video, animasi, atau audio. Diskusikan naskah bersama pengguna sampai versi revisi disepakati. Setelah pengguna menyetujui revisi dan naskah diperbarui melalui instruksi penerapan terpisah, audit ulang Tahap 2 dari awal.

Jika ditemukan hanya perbaikan kecil yang tidak menghalangi kualitas, tetap tampilkan dan minta keputusan pengguna sebelum mengubah file. Jangan menganggap persetujuan untuk membahas sebagai izin mengedit.

Kriteria LULUS: akurasi fakta, kualitas narasi, ejaan/typo, tanda baca, kelayakan TTS, serta format file semuanya memenuhi standar. Tidak boleh ada kesalahan typo/ejaan atau tanda baca yang belum diperbaiki. Hanya setelah seluruh gerbang ini lulus, lanjutkan ke Tahap 3.

### Tahap 3 — Kerangka: `kerangka.md`

Setelah naskah lulus:

1. Baca seluruh kerangka.
2. Cocokkan tujuan, hook/pembukaan, urutan pembahasan, poin utama, transisi, klimaks/bagian terpenting, dan penutup dengan naskah aktual.
3. Pastikan tidak ada bagian kerangka yang sudah dihapus dari naskah dan tidak ada bagian penting naskah yang terlewat.
4. Periksa apakah perubahan struktur atau alur naskah sudah tercermin pada kerangka. Perubahan ejaan/tanda baca tanpa perubahan struktur tidak mewajibkan perubahan kerangka.
5. Jika kerangka tidak ada, atau strukturnya tidak mewakili naskah, beri status `GAGAL` dan jelaskan bagian yang harus diselaraskan.

Kriteria `LULUS`: kerangka merupakan representasi akurat dari struktur dan alur naskah terbaru.

### Tahap 4 — File TTS: folder `naskah-generate-audio/`

Setelah kerangka lulus:

1. Inventarisasi semua file di folder `naskah-generate-audio/`, terutama `generate-aistudio.md` dan `generate-elevenlabs.md`. Periksa setiap file provider, bukan hanya satu file pilihan.
2. Folder dan kedua file provider wajib sudah dibuat pada Gerbang persiapan file awal. Jika masih hilang, tandai persiapan `GAGAL`; jangan menganggapnya sekadar materi TTS yang belum tersedia dan jangan melewati kewajiban pembuatan awal.
3. Bedakan status file dengan tegas:
   - File ada tetapi 0 byte: `BELUM DIISI`. Jangan membuat isi TTS secara otomatis pada tahap audit, jangan menyebutnya hilang, dan jangan menyatakan TTS siap.
   - File ada dan berisi materi: audit isinya seperti biasa.
   - File hilang setelah gerbang persiapan: `GAGAL` pada persiapan struktur; laporkan path dan error.
   Tetap periksa file provider lain yang sudah berisi materi meskipun salah satu file masih kosong.
4. Untuk setiap file TTS yang berisi materi, baca dokumentasi tag resmi provider yang sesuai secara lengkap, termasuk file di folder `tag/`. Baca seluruh referensi tag wajib yang ditetapkan skill.
5. Cocokkan seluruh kata narasi dengan `generate-aistudio.md`. Narasi harus identik; tag resmi inline boleh menjadi tambahan sesuai mekanisme provider, tetapi tidak boleh mengubah kata-kata yang diucapkan.
6. Periksa tag: valid untuk provider/model, benar-benar didukung dokumentasi, diletakkan pada bagian yang tepat, tidak berlebihan, dan tidak mencampur sintaks antarprovider.
7. Pastikan semua file provider mewakili arahan penyampaian universal yang sama. Perbedaan hanya boleh pada sintaks tag atau mekanisme provider, bukan maksud emosi, delivery, jeda, penekanan, tempo, atau urutan penyampaian.
8. Pastikan file siap-tempel mengikuti format resmi masing-masing provider. Jangan memasukkan metadata, instruksi pemilihan voice, JSON, contoh, atau arahan visual/musik/editing ke teks yang akan dibacakan.
9. Laporkan setiap file secara terpisah dengan status dan bukti. Jangan mengubah atau mengisi file secara otomatis. File berstatus `BELUM DIISI` menghalangi kesimpulan siap generate.

Kriteria `LULUS`: seluruh file provider yang berisi materi sesuai naskah, tag, provider, dan aturan. Jika satu atau kedua file provider masih kosong, Tahap 4 berstatus `BELUM DIISI`; jangan menyebut file kosong sebagai `BELUM TERSEDIA` dan jangan menyatakan TTS siap generate. File provider yang hilang setelah gerbang persiapan berarti persiapan `GAGAL`.

### Tahap 5 — Arahan visual: `generate-video/arahan-video.md`

Setelah tahap sebelumnya lulus atau status ketersediaan TTS sudah dicatat:

1. Baca seluruh `generate-video/arahan-video.md`. Jika file hanya berisi kerangka awal, beri status `BELUM DIISI`; jangan menganggapnya sudah diaudit atau lulus.
2. Cocokkan setiap kutipan voice secara persis dengan `naskah.md`.
3. Pastikan semua bagian naskah terwakili secara visual; tidak ada narasi yang terlewat atau narasi/dialog tambahan yang hanya muncul di arahan.
4. Periksa kesesuaian makna, konteks, urutan adegan, timing, durasi, transisi, kontinuitas karakter, lokasi, properti, gaya, palet, pencahayaan, dan kamera.
5. Cocokkan visual faktual dengan riset. Bedakan rekonstruksi, simbol, ilustrasi, mitos, dan kejadian yang benar-benar terdokumentasi.
6. Pastikan prompt tidak menambahkan fakta, tokoh, lokasi, angka, atau detail yang tidak didukung naskah dan riset.
7. Jika kutipan tidak identik, visual bertentangan, atau cakupan tidak lengkap, beri status `GAGAL` dan tunjukkan adegan serta kutipan terkait.

Kriteria `LULUS`: seluruh narasi tercakup dan setiap arahan visual sesuai isi, urutan, fakta, serta kontinuitas.

### Tahap 6 — Arahan animasi: `generate-video/arahan-animasi.md`

Setelah arahan video lulus:

1. Baca seluruh `generate-video/arahan-animasi.md`. File ini wajib tersedia secara struktur sejak gerbang awal. Jika hanya berisi kerangka awal, beri status `BELUM DIISI`; jangan menganggapnya sudah diaudit atau lulus.
2. Cocokkan gerakan objek, karakter, ekspresi, interaksi, perubahan bentuk, timing gerak, dan batasan animasi dengan adegan yang ditetapkan di `arahan-video.md`.
3. Pastikan arahan animasi hanya melengkapi kebutuhan gerak. Jangan menduplikasi atau mengganti storyboard, prompt, komposisi, kamera, transisi, maupun detail visual utama yang menjadi tanggung jawab `arahan-video.md`.
4. Pastikan tidak ada gerakan atau objek baru yang mengubah fakta, konteks, atau makna adegan.
5. Jika file hilang setelah gerbang persiapan, tandai persiapan `GAGAL`. Kebutuhan untuk mengisi arahan animasi/audio secara substantif tetap ditentukan oleh kebutuhan konten; jangan menambahkan arahan yang tidak diperlukan hanya untuk mengisi kerangka.
6. Jika arahan animasi bertentangan dengan arahan video, `arahan-video.md` menjadi sumber utama. Catat konflik dan minta persetujuan untuk perbaikan bila diperlukan.

Kriteria `LULUS`: seluruh arahan gerak yang tersedia konsisten dengan arahan video dan tidak menambahkan detail yang bertentangan.

### Tahap 7 — Metadata publikasi

Gunakan skill `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`. Audit file sesuai jenis konten: `metadata.md` untuk video panjang dan `metadata-publikasi.md` untuk video pendek.

1. Pastikan file metadata tersedia. Jika belum ada, beri status `BELUM TERSEDIA`; jangan membuat atau mengisi metadata otomatis.
2. Baca seluruh metadata dan cocokkan judul, deskripsi, hashtag, Tag, kategori, playlist, dan caption dengan naskah final serta `riset-sumber.md`.
3. **Judul:** menarik dan spesifik, memancing rasa ingin tahu, tidak menyesatkan, tidak menjanjikan isi yang tidak dibahas, dan janji utama terpenuhi pada 20 detik pertama.
4. **Deskripsi:** merangkum isi dengan menarik, memberi konteks dan kata kunci alami, bukan menyalin naskah. Tidak boleh memuat klaim yang melampaui naskah/riset atau detail produksi yang dilarang skill metadata.
5. **YouTube:** blok Deskripsi wajib diakhiri 3–5 hashtag relevan, dipisahkan dari isi deskripsi dengan satu baris kosong. Bagian `Tag` wajib terpisah dan berisi 10 tag relevan, dipisahkan koma tanpa `#`. Jangan membatasi kolom `Tag` menjadi 5; batas 3–5 hanya berlaku untuk hashtag di Deskripsi.
6. **Facebook:** hashtag/tag yang relevan berada langsung di deskripsi; jangan membuat bagian `Tag` terpisah.
7. **TikTok:** hashtag lowercase, tanpa spasi, kata digabung sesuai aturan skill metadata; jangan menerapkan format TikTok pada platform lain.
8. Periksa kategori terhadap daftar kategori platform yang ditetapkan skill. Playlist hanya wajib bila konten memang masuk seri/topik yang tersedia. Caption harus sesuai naskah dan standar arahan video.
9. Jangan menyamakan hashtag di deskripsi dengan kolom `Tag`. Laporkan keduanya secara terpisah.
10. Jika judul/deskripsi datar, terlalu generik, tidak memancing rasa ingin tahu, atau tidak sesuai isi, beri status `GAGAL` dan usulkan perbaikan; jangan mengedit tanpa instruksi penerapan.

Kriteria `LULUS`: metadata lengkap untuk platform yang dituju, menarik tanpa clickbait, sesuai naskah dan riset, serta setiap platform mengikuti format hashtag/Tag yang benar.

## Tahap akhir — Diskusi arahan audio

Mulai hanya setelah audit riset, naskah, kerangka, TTS, arahan video, arahan animasi, dan metadata diperiksa. Status `BELUM TERSEDIA` atau `BELUM DIISI` tidak boleh disamakan dengan `LULUS`.

1. Baca `konsep-audio.md` di folder topik yang sudah disiapkan pada gerbang awal. Jika file belum tersedia, tandai persiapan `GAGAL`. Baca `referensi-voice.md` di root repository sebelum menyebut kandidat voice dari katalog.
2. Periksa `generate-aistudio.md` dan file provider di `naskah-generate-audio/`. Teks yang dibacakan harus sesuai `generate-aistudio.md`; arahan style/delivery mengikuti mekanisme resmi provider.
3. Jika voice belum diputuskan, gunakan skill audio untuk menyusun shortlist 3–5 kandidat yang relevan dan minta pengguna memilih. Jangan mengarang nama, gender, karakter, pitch, atau atribut voice; gunakan atribut katalog yang sudah diverifikasi.
4. Petakan delivery berdasarkan situasi cerita: hook, konteks, penjelasan, konflik, klimaks, refleksi, dan penutup bila bagian tersebut memang ada. Jangan membuat style wajib per kalimat atau membagi naskah menjadi segmen tetap.
5. Google AI Studio: jelaskan arahan yang ditempatkan pada kontrol `Style instructions` dan bedakan dari teks pada kolom `Text`. Provider lain mengikuti kontrol/tag resmi masing-masing.
6. Periksa konsistensi maksud arahan antarprovider; yang boleh berbeda hanya sintaks atau kontrol teknis yang memang berbeda.
7. Tampilkan temuan dan rekomendasi untuk didiskusikan. Jangan mengubah `konsep-audio.md`, menetapkan voice sebagai final, atau menyatakan siap generate sebelum keputusan pengguna tersedia.

## Batas perubahan dan tindakan

- Perintah ini boleh membuat hanya empat file generate dan satu `konsep-audio.md` yang belum tersedia sebagaimana dijelaskan pada Gerbang persiapan file awal. Pembuatan file tidak berarti isinya telah diaudit atau siap generate.
- Jangan menimpa, mengosongkan, memindahkan, mengganti nama, atau menghapus file yang sudah ada.
- Jangan memperbaiki atau menulis ulang klaim, riset, naskah, metadata, prompt, atau arahan produksi secara otomatis. Sajikan bukti dan usulan koreksi; tunggu instruksi penerapan pengguna.
- Jangan men-generate audio, gambar, animasi, atau video.
- Jangan menyatakan siap generate hanya karena struktur file lengkap. Semua isi audit, file TTS, arahan audio, dan persetujuan yang diperlukan harus lulus/tersedia.
- Jangan melakukan commit, push, merge, atau memicu workflow ketika command dijalankan.
- Jika sumber, file, atau alat tidak dapat diakses, nyatakan batas pemeriksaan dan jangan mengarang hasil.

## Format laporan

Tampilkan ringkasan tahap dengan tabel:

| Tahap | File/area             | Status | Temuan utama                           |
| ----- | --------------------- | ------ | -------------------------------------- |
| Awal  | Struktur generate     | ...    | File baru dan file yang sudah tersedia |
| 1     | Riset dan sumber      | ...    | ...                                    |
| 2     | Naskah dan TTS master | ...    | ...                                    |
| 3     | Kerangka              | ...    | ...                                    |
| 4     | File TTS provider     | ...    | ...                                    |
| 5     | Arahan video          | ...    | ...                                    |
| 6     | Arahan animasi        | ...    | ...                                    |
| 7     | Metadata publikasi    | ...    | ...                                    |
| Akhir | Diskusi arahan audio  | ...    | ...                                    |

Untuk setiap temuan, sertakan path file, bagian/heading, kutipan atau klaim yang bermasalah, bukti pembanding, dampak, dan usulan koreksi. Cantumkan URL sumber yang benar-benar dibuka. Bedakan temuan pasti dari hal yang belum dapat diverifikasi.

Akhiri dengan salah satu kesimpulan yang sesuai:

- **Audit belum selesai:** sebut tahap pertama yang gagal atau memerlukan keputusan.
- **Dokumen sinkron, arahan audio menunggu persetujuan:** seluruh tahap pemeriksaan dokumen lulus, tetapi arahan audio belum disetujui.
- **Belum siap generate:** sebut file/provider atau persetujuan yang masih belum tersedia.
- **Siap masuk tahap generate:** hanya jika semua audit lulus, seluruh file TTS yang diperlukan tersedia dan sesuai, serta arahan audio telah disetujui. Perintah ini sendiri tidak menjalankan generate.
