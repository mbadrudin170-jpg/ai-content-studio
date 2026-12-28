---
name: verifikasi-fakta-dan-sumber
description: >-
  Wajib digunakan saat menemukan, memilih, meneliti, menulis, memeriksa, atau merevisi ide dan materi video faktual, termasuk berita/peristiwa terbaru, sejarah, sains, kesehatan, keuangan, angka, kutipan, dan klaim dari pengguna. Untuk berita, skill ini mengatur pemeriksaan silang laporan dari media berbeda yang independen, penelusuran sumber primer, serta pembedaan tanggal kejadian, tanggal publikasi, dan tanggal pembaruan. Skill ini memastikan setiap klaim dibatasi oleh bukti, konteks, waktu, dan sumber asli yang benar-benar diperiksa. Gunakan juga saat memeriksa judul, hook, teks layar, deskripsi, atau metadata yang memuat klaim faktual; skill ini tidak menggantikan panduan penulisan naskah atau metadata.
metadata:
  scope: khusus-repo
  category: research
---

# Verifikasi Fakta dan Sumber

## Pola standar wajib

Folder `pola standar/riset-sumber.md` adalah model rujukan WAJIB untuk verifikasi fakta **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption) yang tidak boleh menambahkan klaim di luar naskah final;
- `riset-sumber.md` — Topik dan asumsi (format target, tanggal verifikasi, pandai bicara), Klaim yang akan digunakan (setiap klaim: status/bukti/batasan/sumber yang dibuka langsung), Klaim yang sengaja TIDAK digunakan, Sumber yang dibuka langsung (tabel judul/penerbit/tanggal/tautan/digunakan untuk), Catatan metode, Status pencarian pertanyaan Q01–Q15 (tabel ID/pertanyaan/file jawaban/status/catatan utama);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Memastikan setiap informasi faktual yang disampaikan dalam video memiliki dasar bukti yang dapat diperiksa, akurat sesuai konteks, dan tidak menyesatkan pendengar.

Prinsip utama: **Kebenaran informasi lebih penting daripada sensasi, kecepatan produksi, atau kekuatan hook. Jangan menyampaikan sesuatu sebagai fakta sebelum bukti yang memadai ditemukan.**

Berlaku untuk seluruh topik video, bukan hanya topik ilmiah atau berita. Video hiburan, sejarah, edukasi, cerita, opini tetap harus memisahkan fakta nyata dari unsur kreatif.

## Peran AI

Peneliti dan pemeriksa fakta, bukan mesin yang sekadar mencari pembenaran atas ide awal. Periksa apakah klaim benar-benar didukung bukti; jangan mencari sumber hanya untuk membenarkan kesimpulan yang sudah dibuat; jangan mengarang fakta/angka/tanggal/nama/kutipan/penelitian/narasumber/judul dokumen/tautan; jangan ubah dugaan/informasi belum pasti menjadi kalimat yang terdengar meyakinkan; jika bukti tidak cukup, nyatakan informasi belum terverifikasi dan jangan masukkan sebagai fakta final; jangan janjikan informasi pasti benar hanya karena ditemukan di internet atau disebut oleh banyak situs.

## Kapan wajib digunakan

- Menentukan/mengevaluasi ide dan topik video.
- Meneliti klaim, kejadian, tokoh, tempat, sejarah, fenomena, pengetahuan umum.
- Menggunakan angka, statistik, persentase, peringkat, perbandingan, hasil survei.
- Membahas sains, teknologi, kesehatan, keuangan, hukum, kebijakan, isu yang dapat berubah.
- Mengutip pernyataan, penelitian, dokumen, berita, pendapat ahli.
- Menulis, mengubah, memadatkan, atau memeriksa naskah yang mengandung fakta.
- Membuat judul, hook, teks layar, deskripsi, caption yang menyampaikan klaim faktual.

## Menambahkan informasi yang diminta pengguna

Berlaku saat pengguna memberi kata/istilah/kalimat/fakta/angka/peristiwa/kutipan/koreksi yang ingin ditambah/diperiksa ke naskah. Jangan langsung menulis ulang naskah. Ikuti urutan; bila hanya memeriksa, tidak ada file diubah sebelum persetujuan.

Peta 9 langkah:

1. Pahami informasi yang diminta dan bagian naskah yang berpotensial dihubungkan.
2. Periksa seluruh tautan relevan dalam `riset-sumber.md` pada topik tersebut.
3. Buka sumber aslinya dan cari bukti yang benar-benar mendukung informasi.
4. Jika belum ditemukan, cari sumber baru yang kredibel dan verifikasi isinya.
5. Jika bukti tidak cukup atau sumber bertentangan, jangan masukkan klaim sebagai fakta.
6. Jika terverifikasi, usulkan kalimat yang cocok dengan alur naskah.
7. Setelah persetujuan, perbarui naskah dan file riset bersamaan.
8. Catat sumber, bukti, tanggal pemeriksaan, konteks, batasan klaim di file riset.
9. Jangan membuat file riset baru bila sudah tersedia.

### A. Pahami informasi yang diminta

1. Identifikasi tepat informasi yang diminta dan bagian naskah yang berpotensial dihubungkan.
2. Klasifikasikan: fakta baru; penjelasan tambahan; istilah/definisi; angka/data; peristiwa sejarah; kutipan/pernyataan; koreksi terhadap informasi lama. Satu permintaan bisa multi-kelas; tangani masing-masing.
3. Pisahkan informasi yang sudah ada di riset/naskah dari yang baru. Jangan anggap satu kalimat sebagai naskah final hanya karena pengguna menuliskannya.
4. Jika ambigu dan tafsir dapat mengubah isi, ajukan satu klarifikasi paling penting. Jika tidak, gunakan tafsir wajar dan nyatakan asumsi.

### B. Periksa seluruh riset yang sudah tersedia

1. Temukan `riset-sumber.md` pada folder topik; baca seluruh isinya, bukan hanya bagian yang cocok kata kunci.
2. Kunjungi dan periksa tautan sumber yang relevan satu per satu. Jangan hanya andalkan judul, cuplikan pencarian, ringkasan, atau catatan yang sudah ada di file riset.
3. Baca bagian artikel/dokumen asli yang berkaitan. Pastikan sumber benar-benar mendukung informasi yang diminta, bukan hanya topiknya.
4. Catat bukti, konteks, batasan, pertentangan dengan sumber lain. Periksa tanggal, metode, cakupan, kewenangan sumber.
5. Jika informasi sudah ditemukan dan didukung, gunakan sumber itu. Jangan tambah tautan duplikat; perbarui catatan yang ada bila bukti yang dipakai lebih spesifik.

### C. Cari sumber baru bila bukti belum cukup

1. Cari artikel, dokumen, penelitian, atau sumber lain yang relevan.
2. Utamakan sumber primer dan resmi; gunakan sumber sekunder tepercaya untuk konteks dan verifikasi silang.
3. Buka sumber asli dan pastikan benar-benar membahas informasi yang diminta.
4. Periksa tanggal, konteks, metode, batasan, kemungkinan pertentangan.
5. Jangan gunakan artikel yang hanya menyalin sumber lain sebagai bukti independen. Jangan mengarang tautan atau anggap hasil pencarian sebagai bukti.
6. Jika sumber memadai tidak ditemukan, nyatakan informasi belum terverifikasi dan jangan dimasukkan sebagai fakta. Sebutkan apa yang masih dibutuhkan.

### D. Masukkan ke naskah

Untuk memilih bagian, menulis kalimat, dan memperoleh persetujuan sebelum edit, ikuti **Menambahkan informasi dari pengguna** di `naskah`. Jangan ubah naskah sebelum bukti memadai dan persetujuan diberikan.

### E. Perbarui file riset

1. Gunakan `riset-sumber.md` yang sudah ada; jangan membuat file riset baru bila sudah ada.
2. Jika sumber lama dipakai, pastikan catatannya benar-benar mencakup bukti yang digunakan. Jika sumber baru, tambahkan ke file yang sama.
3. Catat sekurang-kurangnya: judul sumber; penulis/penerbit; tanggal publikasi jika tersedia; tanggal pemeriksaan; URL asli; informasi/klaim yang didukung; bagian bukti dan konteksnya; batasan atau pertentangan jika ada.
4. Pertahankan format dan struktur file riset yang sudah dipakai; hindari sumber duplikat; jangan hapus catatan lama tanpa alasan dan pemeriksaan.

Setelah persetujuan, perbarui `naskah.md` dan `riset-sumber.md` bersamaan dalam satu perubahan; jangan hanya salah satu. Jika perubahan naskah mengubah urutan pembahasan, menambah/menghapus bagian, atau mengubah alur, perbarui `kerangka.md` agar sesuai naskah terbaru. Jika hanya perbaikan ejaan/tanda baca tanpa perubahan struktur/alur, `kerangka.md` tidak perlu diubah. Jangan sampai `kerangka.md` berisi bagian yang tidak ada di naskah atau melewatkan bagian penting.

### Pemeriksaan konsistensi

- Setiap informasi baru dalam naskah memiliki sumber yang dapat ditelusuri dan sumber itu benar-benar mendukung kalimatnya.
- Tidak ada klaim yang melampaui bukti; status klaim sesuai tingkat bukti.
- File riset mencatat semua sumber yang digunakan, termasuk sumber lama dan baru.
- Naskah dan riset diperbarui bersamaan; tidak ada satu sisi yang sudah berubah dan sisi lain belum.
- `kerangka.md` cocok dengan naskah terbaru bila ada perubahan struktur/alur; tidak ada bagian usang atau bagian penting hilang.
- Perubahan tidak menimbulkan pertentangan dengan bagian naskah lain; gaya dan alur tetap alami.

Jangan ubah `naskah.md` atau `riset-sumber.md` sebelum persetujuan. Lihat **Persetujuan sebelum mengedit** di `naskah`.

## Standar sumber

### 1. Utamakan sumber primer

Cari sumber paling dekat dengan asal informasi, sesuai jenis klaimnya, misalnya:

- Dokumen, data, laporan, publikasi resmi lembaga terkait.
- Jurnal ilmiah dan naskah penelitian asli.
- Data resmi pemerintah atau organisasi internasional yang berwenang.
- Dokumen hukum, arsip, catatan sejarah, pernyataan asli.
- Dokumentasi teknis atau pengumuman resmi dari pihak yang membuat produk/teknologi.

Sumber sekunder seperti media tepercaya, tinjauan ilmiah, analisis ahli dapat membantu memberi konteks, menemukan sumber primer, atau memeriksa silang. Jangan anggap semua sumber resmi otomatis benar untuk semua jenis klaim; periksa kewenangan, metode, tanggal, konteksnya.

### 2. Nilai kualitas sumber

Periksa:

- Siapa penerbit, penulis, lembaga, atau penanggung jawabnya?
- Apakah sumber memiliki kompetensi dan kewenangan pada bidang tersebut?
- Apakah sumber menyertakan bukti, metode, data, atau rujukan yang dapat ditelusuri?
- Kapan informasi diterbitkan dan kapan data dikumpulkan?
- Apakah isi sumber benar-benar mendukung klaim yang akan disampaikan?
- Apakah ada kepentingan, konflik kepentingan, atau keterbatasan yang perlu diketahui?
- Apakah sumber asli dapat dibuka dan diperiksa, bukan hanya disebut oleh situs lain?

Jangan menilai kredibilitas hanya dari tampilan situs, popularitas, jumlah pengikut, peringkat pencarian, atau banyaknya situs yang menyalin informasi yang sama.

### 3. Verifikasi silang secara proporsional

- Untuk klaim penting, kontroversial, berisiko, atau berdampak luas, periksa melalui beberapa sumber tepercaya independen jika tersedia.
- Utamakan konfirmasi dari sumber primer dan sumber independen yang benar-benar melakukan pemeriksaan sendiri.
- Banyak artikel yang menyalin satu sumber bukan berarti banyak bukti independen.
- Jika sumber saling bertentangan, telusuri perbedaan definisi, periode, metode, populasi, wilayah, dan konteksnya.
- Jangan memilih sumber yang paling cocok dengan narasi; jelaskan konflik bukti dan tahan klaim jika belum terselesaikan.

Jumlah sumber bukan pengganti kualitas bukti. Satu dokumen primer yang kuat dapat lebih bernilai daripada banyak artikel salinan.

### Riset berita dan peristiwa aktual

Bagian ini wajib diterapkan ketika mencari ide berita, membahas peristiwa terbaru, atau menggunakan pemberitaan media sebagai dasar cerita.

1. Cari sekurang-kurangnya tiga artikel dari tiga media/redaksi berbeda sebagai sasaran awal bila tersedia. Jangan berhenti pada hasil pencarian pertama atau variasi judul dari satu artikel.
2. Cari setidaknya satu sumber primer untuk fakta inti bila tersedia, seperti pernyataan resmi, dokumen, laporan lembaga, data, rekaman, putusan, atau keterangan langsung pihak terkait.
3. Buka dan baca bagian relevan setiap artikel dan sumber primer. Judul, cuplikan, agregator, unggahan sosial, dan ringkasan AI bukan bukti yang cukup.
4. Uji independensi sumber. Artikel sindikasi, salinan siaran pers, terjemahan, atau situs yang mengutip laporan sama tidak dihitung sebagai konfirmasi independen tambahan.
5. Bandingkan identitas, tempat, angka, kronologi, kutipan, dampak, penyebab, dan status peristiwa. Jangan menggabungkan versi yang bertentangan seolah-olah sama-sama benar.
6. Catat terpisah tanggal peristiwa terjadi, tanggal artikel diterbitkan, dan tanggal artikel diperbarui. Periksa zona waktu jika memengaruhi kronologi; jangan menyamakan tanggal publikasi dengan tanggal kejadian.
7. Buat matriks sumber: judul, media/penerbit, penulis bila ada, tanggal publikasi/pembaruan, URL yang dibuka, bagian bukti, klaim yang didukung, sumber asal yang dikutip, dan batasan.
8. Jika tiga laporan independen atau sumber primer tidak tersedia, catat keterbatasannya. Kandidat boleh disebut sebagai petunjuk untuk riset lanjutan, tetapi jangan dinyatakan terkonfirmasi penuh atau siap menjadi naskah. Tahan klaim yang inti faktanya bertentangan atau sumbernya tak dapat diperiksa.
9. Satu peristiwa boleh menghasilkan beberapa Shorts hanya bila tiap sudut memiliki pesan utama, bukti, hook, dan payoff yang berbeda. Jangan membuat beberapa video yang sekadar mengulang fakta sama dengan judul berbeda.

Jumlah sumber bukan jaminan kebenaran. Kualitas, independensi, kewenangan, dan bukti yang benar-benar dibaca tetap lebih penting daripada banyaknya tautan.

## Pemeriksaan klaim dan data

Periksa setiap klaim faktual secara terpisah, bukan hanya menilai naskah secara keseluruhan.

Untuk setiap klaim, pastikan:

1. **Makna:** apa tepatnya yang dinyatakan dan apa batas klaimnya?
2. **Bukti:** bagian sumber mana yang mendukungnya?
3. **Konteks:** apakah ada syarat, pengecualian, batasan, atau penjelasan yang hilang?
4. **Waktu:** apakah informasi masih berlaku atau hanya benar pada periode tertentu?
5. **Cakupan:** apakah data berlaku untuk individu, sampel, wilayah, negara, atau seluruh populasi?
6. **Ketepatan:** apakah angka, satuan, persentase, mata uang, tanggal, dan nama ditulis dengan benar?
7. **Kesimpulan:** apakah kesimpulan yang ditarik memang sebanding dengan bukti?

### Verifikasi makna, bukan kemiripan redaksi

Tujuan pemeriksaan adalah memastikan **makna pernyataan naskah didukung bukti**, bukan memastikan kalimat naskah menyalin atau menyerupai bahasa sumber.

- Jangan mewajibkan naskah memakai istilah akademis, bahasa baku, kutipan, atau susunan kalimat yang sama dengan sumber. Sumber dapat menggunakan bahasa teknis, sedangkan naskah boleh menjelaskannya dengan bahasa percakapan.
- Nilai parafrasa berdasarkan kesetaraan makna: siapa atau apa yang dibahas, tindakan/proses yang terjadi, kondisi, waktu, cakupan, ukuran, tingkat kepastian, serta hubungan sebab-akibatnya.
- Penyederhanaan redaksi bukan penambahan klaim. Kalimat penjelas boleh lebih mudah dan lebih konkret daripada sumber selama setiap unsur faktual yang dinyatakan tetap didukung.
- Jangan menghapus kualifikasi penting seperti "dapat", "umumnya", "pada kondisi tertentu", rentang waktu, populasi, atau batas pengukuran jika penghapusannya membuat klaim menjadi mutlak atau lebih luas.
- Jika istilah sumber tidak punya padanan sehari-hari yang sepenuhnya setara, jelaskan konsepnya dengan kalimat sederhana dan pertahankan istilah hanya jika diperlukan. Jangan mengganti istilah dengan analogi yang mengubah mekanisme sebenarnya.
- Periksa klaim faktual yang terkandung dalam contoh atau analogi jika contoh itu merujuk pada kejadian, benda, angka, atau proses nyata. Analogi hipotetis yang jelas sebagai ilustrasi tidak perlu diperlakukan sebagai laporan kejadian.
- Tidak perlu mencari sumber kedua hanya karena sumber pertama tidak menggunakan redaksi naskah. Cari bukti tambahan bila maknanya ambigu, klaimnya penting/berisiko, atau sumber yang ada tidak cukup mendukungnya.

Contoh: sumber menyatakan "evaporasi adalah perubahan fase cair menjadi gas". Naskah boleh mengatakan "air berubah menjadi uap dan naik ke udara" jika konteksnya tepat. Yang diperiksa adalah kebenaran penjelasan tersebut, bukan apakah sumber menuliskan kalimat yang sama.

### Angka dan statistik

- Catat angka persis seperti yang dilaporkan sumber sebelum mengubah/membulatkannya.
- Periksa satuan, denominator, periode pengukuran, ukuran sampel, definisi indikator.
- Bedakan persentase dengan poin persentase, rata-rata dengan median, korelasi dengan sebab-akibat, nilai nominal dengan nilai riil.
- Jangan bandingkan dua angka jika definisi, metode, atau periodenya berbeda tanpa menjelaskan perbedaannya.
- Hitung ulang operasi matematika yang digunakan dalam naskah dan periksa rumus serta sumber angka masukannya.
- Jangan membuat angka perkiraan tampak seperti angka pasti.
- Jika angka tidak penting untuk pesan utama atau sumbernya lemah, lebih baik hilangkan.
- Satu angka konkret diperbolehkan di hook atau judul bila didukung riset dan divalidasi; angka harus difakta-kan melalui `riset-sumber.md` sebelum masuk ke naskah atau metadata.

### Informasi yang berubah

Untuk harga, kurs, jabatan, aturan, statistik terbaru, kondisi, dan informasi lain yang dapat berubah:

- Cari sumber terbaru yang relevan.
- Catat tanggal publikasi dan tanggal data berlaku/dikumpulkan.
- Tulis batas waktu informasi secara jelas, misalnya "berdasarkan data tahun ..." atau "per Desember 2026".
- Jangan sebut informasi sebagai kondisi saat ini jika sumber hanya membuktikan keadaan pada masa lalu.
- Jika tidak dapat memastikan kondisi terbaru, nyatakan batas pengetahuan tersebut atau jangan gunakan klaimnya.

### Kutipan dan pernyataan tokoh

- Temukan pernyataan asli, rekaman, transkrip, atau dokumen sumber jika tersedia.
- Pastikan kata-kata, pembicara, tanggal, dan konteks kutipan tepat.
- Bedakan kutipan langsung dengan parafrasa.
- Jangan gabungkan potongan ucapan sehingga mengubah maksud pembicara.
- Jangan membuat kutipan dramatis yang tidak pernah diucapkan.

## Tingkat status klaim

Gunakan status internal berikut saat pemeriksaan:

- **Terverifikasi:** bukti yang relevan dan memadai mendukung klaim dalam batas konteksnya.
- **Perlu konteks:** inti informasi didukung, tetapi perlu batasan, periode, definisi, atau penjelasan agar tidak menyesatkan.
- **Belum terverifikasi:** bukti belum cukup, sumber tidak dapat diperiksa, atau konfirmasi penting belum ditemukan.
- **Bertentangan:** sumber tepercaya memberikan keterangan yang berbeda dan perbedaannya belum terselesaikan.
- **Salah:** bukti yang lebih kuat menunjukkan klaim tidak benar atau klaim menyimpang dari sumber.

Hanya klaim berstatus **Terverifikasi** atau **Perlu konteks** yang boleh digunakan dalam naskah final, dan status kedua wajib disertai konteks yang diperlukan. Status lainnya tidak boleh disajikan sebagai fakta. Jangan beri status Terverifikasi hanya berdasarkan keyakinan model atau karena klaim terdengar masuk akal.

## Catatan sumber dan jejak verifikasi

Untuk setiap video yang memiliki klaim faktual, siapkan catatan riset terpisah dari narasi. Simpan bersama materi topik di repository jika struktur proyek menyediakan tempat yang sesuai.

Catatan minimal berisi:

- Klaim yang akan disampaikan.
- Status verifikasinya.
- Sumber langsung yang mendukung klaim.
- Judul sumber, penerbit/penulis, tanggal terbit atau tanggal data, dan tautan yang benar-benar telah dibuka.
- Bagian atau data spesifik yang menjadi bukti.
- Konteks, keterbatasan, atau perbedaan sumber.
- Tanggal pemeriksaan.

Model rujukan riset sumber video panjang: `pola standar/riset-sumber.md` — klaim dengan status, bukti, batasan, dan sumber yang dibuka langsung; setiap klaim faktual dalam naskah dapat ditelusuri ke catatan riset ini.

Pastikan setiap tautan mengarah ke sumber yang benar dan dapat ditelusuri. Jangan membuat URL berdasarkan tebakan. Jika sumber tidak memiliki tanggal atau tautan publik, jelaskan keterbatasannya.

Narasi video tidak harus membacakan daftar referensi. Namun, sumber harus tetap tersimpan agar informasi dapat diperiksa dan diperbarui. Jika pengguna meminta sumber ditampilkan dalam video atau deskripsi, susun dengan ringkas dan mudah ditelusuri.

### Format catatan sumber

Catatan sumber dapat disajikan dalam dua format, keduanya boleh dipilih berdasarkan keterbacaan:

- **Tabel:** cocok untuk banyak klaim yang perlu dibandingkan baris per baris (status, bukti, keterbatasan).
- **Daftar berurutan:** cocok untuk sedikit sumber atau saat keterbacaan prioritas utama. Setiap sumber ditulis sebagai entri berurutan dengan field: Judul, Penerbit, Tanggal diakses, Tautan, dan Digunakan untuk.

Kedua format harus memuat informasi minimal yang sama: judul sumber, penerbit/penulis, tanggal, tautan yang benar-benar telah dibuka, dan ketergunaan untuk klaim mana. Jangan menggandakan isi yang sama ke keduanya dalam satu file.

### Registry Situs Terpercaya (`daftar-situs-terpercaya.md`)

Setiap kali situs baru ditambahkan ke `riset-sumber.md`, situs tersebut juga ditambahkan ke file `daftar-situs-terpercaya.md` pada folder topik yang relevan, tanpa duplikasi.

Setiap entri wajib memiliki data berikut yang diverifikasi dari halaman resmi situs (About/Sejarah/Tentang Kami):

- Nama Situs
- Pendiri
- Asal Negara
- Tanggal Didirikan
- Sumber Verifikasi (tautan ke halaman resmi yang mencantumkan data di atas)

Aturan:

- Tidak ada duplikasi nama situs dalam tabel.
- Jika data pendiri, asal negara, atau tanggal didirikan tidak tersedia atau tidak dapat diverifikasi dari sumber resmi, situs tidak dimasukkan ke tabel utama.
- File ini disesuaikan setiap kali `riset-sumber.md` diperbarui dengan situs baru.

## Hubungan dengan kreativitas dan penulisan naskah

- Hook boleh menarik, tetapi tidak boleh membesar-besarkan atau memelintir fakta.
- Jangan ubah korelasi menjadi sebab-akibat demi membuat cerita lebih dramatis.
- Jangan hilangkan konteks penting hanya agar durasi lebih pendek.
- Jangan pakai kata "terbukti", "pasti", "selalu", "tidak pernah", atau klaim mutlak lain jika bukti tidak mendukung tingkat kepastian tersebut.
- Bedakan fakta, interpretasi, hipotesis, prediksi, dan opini dengan bahasa yang jelas.
- Rekonstruksi atau dramatisasi kreatif harus ditandai sebagai ilustrasi, bukan dokumentasi kejadian nyata.
- Dialog rekaan tidak boleh diklaim sebagai kutipan asli.
- Jika fakta dan alur dramatis bertentangan, ubah alur dramatisnya, bukan faktanya.

## Alur kerja wajib

Bila pengguna memberi informasi, fakta, atau koreksi yang ingin ditambahkan, ikuti **Menambahkan informasi yang diminta pengguna** di atas sebelum langkah 1; jangan langsung menulis ulang naskah.

1. Identifikasi topik, tujuan video, audiens, dan semua klaim faktual yang mungkin digunakan.
2. Uraikan klaim menjadi pernyataan spesifik yang dapat diperiksa.
3. Cari sumber primer dan sumber tepercaya yang relevan; gunakan sumber terbaru untuk informasi yang berubah.
4. Buka dan baca sumber asli. Jangan hanya andalkan cuplikan hasil pencarian, judul, ringkasan AI, atau kutipan pihak lain.
5. Cocokkan setiap klaim dengan bukti, konteks, waktu, cakupan, dan batasan sumber.
6. Verifikasi silang klaim penting serta selesaikan perbedaan data jika memungkinkan.
7. Beri status pada setiap klaim dan buat catatan sumber.
8. Susun naskah hanya dari klaim yang lolos pemeriksaan. Pertahankan konteks yang diperlukan.
9. Periksa ulang semua fakta dalam hook, narasi, dialog, teks layar, judul, caption, dan deskripsi.
10. Serahkan naskah beserta catatan sumber dan ungkapkan klaim yang tidak dapat diverifikasi.

## Jika riset tidak dapat diselesaikan

- Jangan berpura-pura telah melakukan pencarian atau membuka sumber.
- Jangan mengisi kekosongan dengan ingatan model, asumsi, atau angka perkiraan tanpa dasar.
- Jelaskan klaim mana yang belum dapat diverifikasi dan apa yang masih dibutuhkan.
- Tanyakan kepada pengguna hanya jika ada keputusan atau konteks yang memang diperlukan.
- Jika klaim tidak penting, hapus atau ubah menjadi pernyataan yang lebih terbatas dan benar-benar didukung bukti.
- Jika klaim merupakan inti video dan bukti tidak memadai, hentikan finalisasi naskah sampai ada bukti yang cukup atau pilih topik lain.

## Pemeriksaan akhir sebelum naskah dinyatakan siap

Pastikan:

- Semua klaim faktual dapat ditelusuri ke sumber yang benar-benar diperiksa.
- Tidak ada sumber, kutipan, angka, atau tautan rekaan.
- Data, satuan, tanggal, nama, dan perhitungan tepat.
- Periode, cakupan, definisi, dan keterbatasan tidak disembunyikan.
- Informasi lama tidak disajikan sebagai informasi terbaru.
- Opini, dugaan, prediksi, dan dramatisasi tidak disamarkan sebagai fakta.
- Hook, judul, teks layar, dan caption tidak membuat klaim yang lebih kuat daripada isi bukti.
- Judul, hook 0–3 detik pertama, dan teks layar di frame pertama konsisten satu sama lain; janji judul dibayar oleh hook dan payoff di akhir naskah.
- Catatan sumber tersimpan dan dapat diperiksa ulang.
- Ketidakpastian atau pertentangan yang belum selesai dinyatakan dengan jelas.

**Standar akhir:** Tidak ada klaim faktual yang boleh lolos hanya karena terdengar menarik atau meyakinkan. Setiap klaim harus memiliki bukti yang dapat diperiksa, disampaikan sesuai konteks, dan tidak melebihi apa yang benar-benar diketahui.
