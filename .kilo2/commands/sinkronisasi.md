---
description: Audit sinkronisasi seluruh dokumen dalam satu folder konten dari riset hingga arahan audio sebelum generate.
---

# Perintah: Sinkronisasi Konten

## Tujuan

Melakukan audit menyeluruh terhadap seluruh dokumen dalam satu folder konten agar riset, naskah, kerangka, file TTS, arahan video, arahan animasi, dan rencana penyampaian audio saling sesuai sebelum proses generate.

Contoh pemanggilan:

- `/sinkronisasi angklung`
- `/sinkronisasi video_short/edukasi/angklung`
- `/sinkronisasi video_panjang/sejarah-batik`

Perintah ini adalah audit dan diskusi kesiapan, bukan perintah untuk langsung mengubah dokumen atau men-generate media.

## Argumen dan penentuan folder

1. Baca seluruh argumen dari `$ARGUMENTS`.
2. Jika argumen berupa path relatif yang valid, gunakan folder tersebut.
3. Jika argumen hanya nama topik, cari folder dengan nama itu pada lokasi konten yang benar-benar tersedia, terutama `video_panjang/` dan `video_short/`.
4. Jika hanya ditemukan satu folder, gunakan folder tersebut.
5. Jika ditemukan lebih dari satu folder dengan nama sama, jangan memilih sendiri. Tanyakan folder yang dimaksud.
6. Jika argumen kosong, tampilkan cara pemanggilan dan minta nama folder konten.
7. Pastikan target berada di dalam direktori konten repository. Jangan menerima path yang keluar dari repository.
8. Inventarisasi seluruh file secara rekursif di dalam folder target. Baca semua dokumen produksi yang relevan dan telusuri referensi silang. Abaikan hanya media biner/hasil generate yang memang disimpan di luar repository atau file non-dokumentasi yang tidak relevan; laporkan dokumen yang tidak dapat dibaca.

## Prasyarat

Sebelum audit:

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, seluruh aturan lokal yang berlaku, dan command/skill terkait.
2. Wajib baca skill berikut dari repository aktif sebelum memulai audit:
   - `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md` — gerbang umum: empat tahap, standar dokumen, verifikasi fakta, audit `LULUS`, dan batas repository.
   - `.agents/skills/khusus-repo/verifikasi-fakta-dan-sumber/SKILL.md` — audit Tahap 1 dan setiap klaim faktual.
   - `.agents/skills/khusus-repo/naskah-voice/SKILL.md` — audit kualitas naskah, tanda baca, ritme, dan kelayakan TTS.
   - `.agents/skills/khusus-repo/audio-voice-over/SKILL.md` — audit file `arahan-voice/`, tag provider, dan kesamaan narasi.
   - `.agents/skills/khusus-repo/arahan-video-konsisten/SKILL.md` — aturan keselarasan arahan visual dan animasi.
   - `.agents/skills/khusus-repo/video-panjang-produksi/SKILL.md` — bila konten video panjang; alur empat tahap, master, dan klipping Shorts.
   - `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` — bila konten video pendek; satu pesan utama, hook, dan hubungan dengan master.
   - `.agents/skills/khusus-repo/video-panjang-arahan-video/SKILL.md` atau `.agents/skills/khusus-repo/video-pendek-arahan-video/SKILL.md` — sesuai jenis konten, untuk audit tahap 5 dan 6.
   - `.agents/skills/khusus-repo/render-animasi-cairo/SKILL.md` — hanya jika arahan animasi menggunakan atau merujuk Cairo/renderer Python.
3. Bila topik memuat video panjang dan pendek, baca kedua skill produksi dan kedua skill arahan yang relevan; jangan hanya memuat satu jenis. Baca seluruh referensi wajib yang disebutkan oleh skill yang terpicu. Jangan mengandalkan ingatan, ringkasan lama, judul tautan, atau cuplikan pencarian.
4. Jika skill wajib atau referensi wajib tidak dapat dibaca setelah mencoba cara alternatif, catat keterbatasannya dan jangan menyatakan tahap yang bergantung padanya lulus.
5. Jangan menganggap dokumen sudah benar hanya karena pernah diaudit atau memiliki label FINAL/LULUS. Audit ulang isi aktual pada sesi ini.

## Urutan audit dan gerbang tahap

Kerjakan tahap secara berurutan. Jika tahap berstatus `GAGAL` atau `PERLU KEPUTUSAN`, hentikan audit dan bahas temuan sebelum melanjutkan. Status `BELUM TERSEDIA` boleh dicatat lalu audit dokumen lain tetap dilanjutkan jika file tersebut tidak menjadi prasyarat isi tahap berikutnya; namun status ini selalu menghalangi kesimpulan siap generate bila file tersebut dibutuhkan. Gunakan status:

- `LULUS`: seluruh kriteria tahap terpenuhi dan didukung bukti.
- `GAGAL`: ditemukan ketidaksesuaian yang harus diperbaiki.
- `PERLU KEPUTUSAN`: terdapat ambiguitas atau pertentangan yang membutuhkan keputusan pengguna.
- `BELUM TERSEDIA`: file atau materi belum dibuat; jangan menganggapnya lulus.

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

### Tahap 2 — Naskah: naskah-voice.md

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

### Tahap 4 — File TTS: folder `arahan-voice/`

Setelah kerangka lulus:

1. Inventarisasi semua file di folder `arahan-voice/`. Periksa setiap file provider, bukan hanya satu file pilihan.
2. Jika folder tidak ada atau belum berisi file, beri status `BELUM TERSEDIA`; jangan mengarang file atau menyatakan TTS siap. Catat bahwa file provider masih perlu dibuat sebelum generate.
3. Untuk setiap file TTS, baca dokumentasi tag resmi provider yang sesuai secara lengkap, termasuk file di folder `tag/`. Baca seluruh referensi tag wajib yang ditetapkan skill.
4. Cocokkan seluruh kata narasi dengan `naskah-voice.md`. Narasi harus identik; tag resmi inline boleh menjadi tambahan sesuai mekanisme provider, tetapi tidak boleh mengubah kata-kata yang diucapkan.
5. Periksa tag: valid untuk provider/model, benar-benar didukung dokumentasi, diletakkan pada bagian yang tepat, tidak berlebihan, dan tidak mencampur sintaks antarprovider.
6. Pastikan semua file provider mewakili arahan penyampaian universal yang sama. Perbedaan hanya boleh pada sintaks tag atau mekanisme provider, bukan maksud emosi, delivery, jeda, penekanan, tempo, atau urutan penyampaian.
7. Pastikan file siap-tempel hanya berisi narasi dan tag TTS resmi inline. Tidak boleh ada heading, metadata, nama model/voice, instruksi, penjelasan teknis, JSON, contoh, atau arahan visual/musik/editing.
8. Laporkan setiap file secara terpisah dengan status dan bukti. Jangan mengubah file secara otomatis.

Kriteria `LULUS`: seluruh file TTS yang tersedia sesuai naskah, tag, provider, dan aturan. Jika belum ada file TTS, tahap ini tetap `BELUM TERSEDIA` dan status kesiapan generate keseluruhan tidak boleh dinyatakan siap.

### Tahap 5 — Arahan visual: `arahan-video.md`

Setelah tahap sebelumnya lulus atau status ketersediaan TTS sudah dicatat:

1. Baca seluruh `arahan-video.md`.
2. Cocokkan setiap kutipan voice secara persis dengan `naskah-voice.md`.
3. Pastikan semua bagian naskah terwakili secara visual; tidak ada narasi yang terlewat atau narasi/dialog tambahan yang hanya muncul di arahan.
4. Periksa kesesuaian makna, konteks, urutan adegan, timing, durasi, transisi, kontinuitas karakter, lokasi, properti, gaya, palet, pencahayaan, dan kamera.
5. Cocokkan visual faktual dengan riset. Bedakan rekonstruksi, simbol, ilustrasi, mitos, dan kejadian yang benar-benar terdokumentasi.
6. Pastikan prompt tidak menambahkan fakta, tokoh, lokasi, angka, atau detail yang tidak didukung naskah dan riset.
7. Jika kutipan tidak identik, visual bertentangan, atau cakupan tidak lengkap, beri status `GAGAL` dan tunjukkan adegan serta kutipan terkait.

Kriteria `LULUS`: seluruh narasi tercakup dan setiap arahan visual sesuai isi, urutan, fakta, serta kontinuitas.

### Tahap 6 — Arahan animasi: `arahan-animasi.md`

Setelah arahan video lulus:

1. Jika `arahan-animasi.md` tersedia, baca seluruh isinya.
2. Cocokkan gerakan objek, karakter, ekspresi, interaksi, perubahan bentuk, timing gerak, dan batasan animasi dengan adegan yang ditetapkan di `arahan-video.md`.
3. Pastikan arahan animasi hanya melengkapi kebutuhan gerak. Jangan menduplikasi atau mengganti storyboard, prompt, komposisi, kamera, transisi, maupun detail visual utama yang menjadi tanggung jawab `arahan-video.md`.
4. Pastikan tidak ada gerakan atau objek baru yang mengubah fakta, konteks, atau makna adegan.
5. Jika file tidak tersedia, catat `BELUM TERSEDIA`. Jangan menganggap file wajib untuk semua konten; tentukan berdasarkan kebutuhan dan aturan proyek.
6. Jika arahan animasi bertentangan dengan arahan video, `arahan-video.md` menjadi sumber utama. Catat konflik dan minta persetujuan untuk perbaikan bila diperlukan.

Kriteria `LULUS`: seluruh arahan gerak yang tersedia konsisten dengan arahan video dan tidak menambahkan detail yang bertentangan.

## Tahap akhir — Diskusi arahan audio

Tahap ini hanya boleh dimulai setelah audit riset, naskah, kerangka, file TTS yang tersedia, arahan video, dan arahan animasi selesai diperiksa tanpa kegagalan atau konflik yang belum diselesaikan. Status `BELUM TERSEDIA` harus tetap dilaporkan dan tidak boleh disamakan dengan `LULUS`.

Tujuannya menentukan bagaimana narator membawakan konten, bukan mengubah kata-kata naskah.

1. Baca `arahan-audio.md` jika tersedia. Perlakukan dokumen ini sebagai panduan karakter dan performa narator, bukan sebagai file siap-tempel TTS. Jika file tidak ada, jangan membuatnya otomatis; siapkan rancangan untuk didiskusikan.
2. Baca `profil-narator.md` jika tersedia untuk mengetahui jenis/identitas suara, provider, model, Voice ID/Voice Name, bahasa, aksen, dan status persetujuan. Jangan mengarang identitas suara atau menganggap rekomendasi sudah disetujui.
3. Baca keseluruhan naskah dan petakan perubahan suasana serta kebutuhan penyampaian berdasarkan makna setiap bagian.
4. Diskusikan setidaknya:
   - karakter dasar suara: usia kesan suara, warna/timbre, kehangatan, kejernihan, kedalaman, dan wibawa;
   - jenis suara dan identitas narator yang dipilih, bila sudah ada keputusan;
   - bahasa, pelafalan, dan aksen;
   - nada dasar narasi dan tingkat formalitas;
   - tempo bicara, variasi kecepatan, jeda, dan panjang napas;
   - intonasi, penekanan kata/frasa, artikulasi, dan dinamika volume;
   - emosi serta delivery per bagian/paragraf, termasuk hook, penjelasan, bagian sejarah/fakta, bagian sensitif atau budaya, klimaks, dan penutup;
   - konsistensi karakter suara dari awal sampai akhir;
   - kemampuan provider/model yang dipilih untuk mewujudkan arahan tersebut.
5. Rekomendasikan karakter dan delivery berdasarkan topik, audiens, naskah, serta nuansa visual. Jangan menggunakan satu emosi, tempo, atau intensitas yang sama untuk seluruh naskah.
6. Berikan contoh arahan per bagian dengan kutipan pendek dari naskah agar pengguna dapat menilai apakah penyampaiannya cocok. Jangan mengubah naskah.
7. Jika provider berbeda, pertahankan maksud penyampaian yang sama. Adaptasi hanya pada tag, sintaks, dan kontrol yang benar-benar tersedia pada masing-masing provider.
8. Tampilkan usulan dalam bentuk diskusi dan minta keputusan pengguna. Jangan menandai arahan audio sebagai final, mengubah `arahan-audio.md`, menetapkan profil narator sebagai final, atau menyatakan siap generate sebelum pengguna menyetujui.
9. Setelah pengguna menyetujui arahan, perubahan file hanya dilakukan melalui instruksi penerapan yang jelas. `arahan-audio.md` tetap menjadi dokumen arahan karakter/performa suara; file di `arahan-voice/` tetap menjadi input TTS bersih sesuai aturan repository.

## Batas perubahan dan tindakan

- Perintah ini bersifat audit dan diskusi. Jangan membuat, mengedit, memindahkan, mengganti nama, atau menghapus file secara otomatis.
- Jangan memperbaiki klaim atau naskah secara diam-diam. Jika menemukan masalah, tampilkan bukti, lokasi, dampak, dan usulan koreksi; tunggu instruksi penerapan pengguna.
- Jangan men-generate audio, gambar, animasi, atau video.
- Jangan menandai seluruh konten siap generate hanya karena semua file ditemukan. Kesiapan memerlukan seluruh audit lulus, file TTS provider yang dibutuhkan tersedia, dan arahan audio disetujui.
- Jangan melakukan commit, push, merge, atau memicu workflow.
- Jika sumber, file, atau alat tidak dapat diakses, nyatakan batas pemeriksaan dan jangan mengarang hasil.

## Format laporan

Tampilkan ringkasan tahap dengan tabel:

| Tahap | File/area            | Status | Temuan utama |
| ----- | -------------------- | ------ | ------------ |
| 1     | Riset dan sumber     | ...    | ...          |
| 2     | Naskah               | ...    | ...          |
| 3     | Kerangka             | ...    | ...          |
| 4     | Folder arahan-voice  | ...    | ...          |
| 5     | Arahan video         | ...    | ...          |
| 6     | Arahan animasi       | ...    | ...          |
| Akhir | Diskusi arahan audio | ...    | ...          |

Untuk setiap temuan, sertakan path file, bagian/heading, kutipan atau klaim yang bermasalah, bukti pembanding, dampak, dan usulan koreksi. Cantumkan URL sumber yang benar-benar dibuka. Bedakan temuan pasti dari hal yang belum dapat diverifikasi.

Akhiri dengan salah satu kesimpulan yang sesuai:

- **Audit belum selesai:** sebut tahap pertama yang gagal atau memerlukan keputusan.
- **Dokumen sinkron, arahan audio menunggu persetujuan:** seluruh tahap pemeriksaan dokumen lulus, tetapi arahan audio belum disetujui.
- **Belum siap generate:** sebut file/provider atau persetujuan yang masih belum tersedia.
- **Siap masuk tahap generate:** hanya jika semua audit lulus, seluruh file TTS yang diperlukan tersedia dan sesuai, serta arahan audio telah disetujui. Perintah ini sendiri tidak menjalankan generate.

setiap konten wajib mempunyai file metadatanya.
