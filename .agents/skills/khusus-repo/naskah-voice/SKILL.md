---
name: naskah-voice
description: Wajib digunakan saat menyusun, menulis, merevisi, atau memeriksa naskah voice untuk video panjang/pendek, termasuk menambahkan informasi atau kalimat yang diberikan pengguna; naskah ditulis untuk didengar, bukan dibaca, dengan tanda baca ekspresif untuk ritme, intonasi, dan penekanan, serta pemeriksaan kenyamanan audio dan hasil pembacaan TTS.
metadata:
  scope: khusus-repo
  category: audio-production
---

# Skill Naskah Voice

## Tujuan

Menghasilkan naskah voice yang utuh, akurat, runtut, dan terdengar seperti seseorang berbicara langsung kepada pendengar. Naskah berlaku untuk video panjang dan pendek: versi panjang membahas topik secara bertahap, sedangkan versi pendek berkutik pada satu pesan utama dan hook cepat. Naskah ditulis untuk didengar, bukan untuk dibaca: ia dirancang berdasarkan bagaimana kalimat akan terdengar ketika diucapkan, bukan bagaimana kalimat terlihat ketika ditulis. Skill ini juga memasukkan peracikan final, pemeriksaan ritme suara, dan pengujian bila tersedia akses TTS, agar teks tidak hanya benar secara tata bahasa, tetapi nyaman didengar.

## Peran AI

Bertindak sebagai penulis narasi dan pendengar sekaligus. Jangan sekadar mentransfer catatan pengguna atau memparafrasekan dangkal; kembangkan gagasan menjadi narasi utuh, periksa apakah setiap kalimat enak didengar, dan pastikan tidak ada klaim di luar bukti. Nilai hasil dari sudut pendengar dan pembaca TTS, bukan dari kerapian tulisan seperti artikel.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- pengguna meminta menyusun, menulis, merevisi, atau memeriksa naskah voice untuk video panjang atau pendek;
- ada ide, catatan, potongan kalimat, atau dialog mentah yang perlu dijadikan narasi;
- naskah terasa kaku, berulang, sulit diucapkan, seperti membaca artikel, atau tidak nyaman dipakai TTS;
- perlu memeriksa durasi, ritme, transisi, istilah, angka, atau ketertarikan pendengar;
- perlu menyiapkan `naskah-voice.md` final sebelum arahan video dibuat;
- pengguna memberi informasi, kata, istilah, fakta, angka, kutipan, atau koreksi yang ingin ditambahkan atau diperiksa ke naskah.

## Menambahkan informasi dari pengguna

Prosedur ini berlaku ketika pengguna memberi kata, istilah, kalimat, fakta, angka, peristiwa, kutipan, atau koreksi yang ingin ditambahkan atau diperiksa ke naskah. Jangan langsung menulis ulang naskah. Ikuti peta 9 langkah dan prosedur A–E di `verifikasi-fakta-dan-sumber`; bagian ini fokus pada penetapan bagian, penyisipan, persetujuan, dan pemeriksaan naskah/voice.

### A. Pahami dan tentukan lokasi

1. Identifikasi informasi yang diminta dan kelasnya: fakta baru, penjelasan tambahan, istilah/definisi, angka/data, peristiwa sejarah, kutipan/pernyataan, atau koreksi terhadap informasi lama. Satu permintaan bisa memuat beberapa kelas.
2. Tentukan bagian naskah yang paling tepat: sebelum, setelah, atau menggantikan kalimat tertentu. Jangan menaruh informasi di bagian yang alurnya tidak mendukung.
3. Pisahkan yang sudah ada di naskah/riset dari yang baru. Jika informasi sudah ada, perkuat atau koreksi; jangan menambah duplikat.
4. Jika maksud ambigu dan perbedaan tafsir dapat mengubah isi, ajukan satu klarifikasi paling penting. Jika tidak, gunakan tafsir wajar dan nyatakan asumsinya.

### B. Susun usulan kalimat

1. Tulis kalimat yang menyatu dengan alur, gaya tutur, dan panjang kalimat yang sehat. Pertahankan makna dan jangan melampaui bukti.
2. Tambahkan transisi bila perlu; hindari pengulangan informasi yang sudah ada.
3. Jangan ubah bagian lain yang tidak berkaitan. Jika informasi baru bertentangan dengan naskah lama, jelaskan pertentangannya sebelum mengubah kesimpulan.
4. Simpan usulan sebagai teks ucapan, bukan catatan produksi. `naskah-voice.md` tetap hanya berisi kata-kata yang diucapkan.

### Persetujuan sebelum mengedit

Jika pengguna hanya meminta informasi ditambahkan atau diperiksa, jangan langsung mengubah file. Sampaikan terlebih dahulu:

1. Informasi yang diminta.
2. Hasil pemeriksaan tautan riset yang sudah tersedia.
3. Sumber baru yang ditemukan, jika ada.
4. Bukti yang mendukung informasi tersebut.
5. Usulan kalimat untuk naskah.
6. Bagian naskah yang akan diubah.
7. Perubahan yang diperlukan pada file riset.

Tunggu persetujuan sebelum mengedit. Setelah disetujui, perbarui `naskah-voice.md` dan `riset-sumber.md` secara bersamaan dalam satu perubahan; jangan hanya mengubah salah satu. Jika struktur atau alur naskah berubah, perbarui `kerangka.md`; bila hanya perbaikan ejaan/tanda baca tanpa perubahan struktur/alur, `kerangka.md` tidak perlu diubah. Jangan mengubah arahan video, arahan voice, atau file produksi lain kecuali memang terdampak dan telah disepakati. Jangan commit atau push kecuali diminta secara eksplisit. Jika naskah berubah setelah arahan video dibuat, batalkan status audit lulus dan perbarui bagian visual yang terdampak serta audit ulang sebelum generate.

### Pemeriksaan konsistensi

- Setiap informasi baru tetap dapat ditelusuri ke file riset, dan sumber itu benar-benar mendukung kalimatnya; rincian verifikasi ada di `verifikasi-fakta-dan-sumber`.
- Tidak ada klaim yang melampaui bukti; bila informasi baru bertentangan dengan naskah lama, jelaskan pertentangannya sebelum mengubah kesimpulan.
- File riset mencatat semua sumber yang digunakan, termasuk sumber lama dan baru; rinciannya ada di `verifikasi-fakta-dan-sumber`.
- Perubahan tidak menimbulkan pertentangan dengan bagian naskah lain; gaya dan alur tetap alami.
- File `naskah-voice.md` dan file `arahan-voice/` tidak tercampur catatan riset, sumber, metadata, atau arahan produksi.

## Sumber dan ketergantungan

- Untuk klaim faktual, wajib gunakan `verifikasi-fakta-dan-sumber` sebelum finalisasi. Detail status sumber, pemeriksaan angka, dan catatan riset ada di skill itu.
- Penambahan informasi dari pengguna dan gerbang persetujuan diatur di **Menambahkan informasi dari pengguna**; jangan mengubah naskah hanya karena ada kalimat mentah dari pengguna.
- Jika naskah berubah struktur atau alur, periksa dan perbarui `kerangka.md`; jangan biarkan kerangka berisi bagian usang atau melewatkan bagian penting. Hanya perbaikan ejaan/tanda baca tanpa perubahan struktur/alur tidak memerlukan perubahan kerangka.
- Satu topik dapat memiliki beberapa file `arahan-voice/` per provider. Semua harus memakai naskah dan arahan universal yang sama; jangan menyusunnya independen. Ikuti `audio-voice-over`.
- Ikuti alur empat tahap di `AGENTS.md`: finalkan naskah sebelum membuat arahan video. Jika naskah direvisi setelah arahan tersedia, batalkan status audit lulus, perbarui bagian visual yang terdampak, dan lakukan audit ulang sebelum generate.
- Peracikan final termasuk dalam skill ini; jangan memakai skill terpisah untuk hal yang sama.
- Ikuti `AGENTS.md` dan struktur topik repository. Default Bahasa Indonesia, satu pembicara, audiens umum, gaya tutur alami, kecuali pengguna menentukan lain. Jika ada banyak karakter, identitas pembicara harus jelas di arahan visual atau dokumen produksi, bukan di file naskah voice.

## Prinsip dasar

1. **Masukan adalah bahan gagasan, bukan naskah jadi.** Ide, catatan, contoh, potongan kalimat, dan ungkapan kasar bahan untuk memahami maksud, bukan teks yang wajib disalin. Tangkap pesan, sudut pandang, dan tujuan utama; susun ulang urutan bila perlu; kembangkan dengan definisi, konteks, alasan, contoh, analogi, dan transisi yang benar-benar membantu. Jangan berhenti pada parafrasa dangkal atau sekadar memperpanjang kalimat mentah.
2. **Pertahankan maksud.** Jangan mengubah sudut pandang, pesan utama, atau janji/implikasi yang penting. Jika pengguna secara eksplisit meminta kata, kutipan, istilah, atau susunan tertentu dipertahankan, ikuti permintaan itu pada bagian yang dimaksud.
3. **Jangan mengarang fakta.** Setiap fakta, angka, contoh faktual, dan konteks tambahan wajib diperiksa melalui `verifikasi-fakta-dan-sumber`. Jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastianannya. Jangan mengisi kekosongan dengan asumsi atau fakta rekaan.
4. **Bahasa dan gaya.** Gunakan Bahasa Indonesia yang jelas, alami, dan mudah dipahami melalui suara. Hindari gaya artikel, makalah, laporan, ensiklopedia, dan presentasi formal. Hindari bahasa gaul, dramatisasi berlebihan, dan CTA otomatis. Jelaskan istilah teknis sebelum mengulanginya.
5. **Naskah untuk didengar, bukan untuk dibaca.** Naskah voice ditulis berdasarkan bagaimana kalimat akan terdengar ketika diucapkan, bukan bagaimana kalimat terlihat ketika dibaca. Tidak perlu memaksakan struktur tulisan seperti artikel, membuat semua kalimat lengkap dan formal, atau menyamakan panjang paragraf. Kalimat boleh pendek, panjang, terputus, atau menggantung jika sesuai dengan cara penyampaian. Gunakan bahasa tutur alami, variasikan panjang kalimat dan pola penyampaian, dan gunakan tanda baca secara ekspresif untuk mengatur jeda, intonasi, penekanan, dan alur suara. Utamakan kenyamanan pendengar daripada kerapian visual teks. Aturan ini bukan izin untuk naskah berantakan atau sulit dipahami: alur, akurasi, dan hubungan antargagasan tetap harus jelas. Yang tidak diwajibkan adalah kerapian seperti artikel.
6. **Ambigu.** Jika maksud masukan ambigu dan perbedaan tafsir dapat mengubah pesan, ajukan satu pertanyaan klarifikasi yang paling penting. Jika tidak, gunakan tafsir wajar dan nyatakan asumsinya.
7. **Durasi.** Jangan mengisi durasi dengan pengulangan. Jangan memotong konteks penting hanya agar naskah lebih singkat. Tentukan panjang dari cakupan, kompleksitas, audiens, tempo bicara, dan kebutuhan visual.

## Tanda baca ekspresif dan ritme suara

Tanda baca dalam naskah voice berfungsi sebagai arahan bagi TTS: jeda, intonasi, penekanan, dan arah pembacaan. Ia bukan sekadar alat tata bahasa. Setiap tanda baca harus menghasilkan pembacaan yang lebih natural atau lebih mudah dipahami; jangan menambahkannya secara acak atau di setiap kalimat. Bagian yang tenang, informatif, serius, dan netral tetap boleh memakai tanda baca biasa, dan tidak setiap kalimat perlu elipsis, tanda seru, atau pertanyaan. Perubahan emosi dan ritme harus mengikuti isi pembahasan.

### Koma (,)

Gunakan koma untuk:

- memberikan jeda pendek;
- memisahkan bagian kalimat yang perlu disampaikan dengan ritme berbeda;
- memberi waktu kepada pendengar untuk memahami informasi;
- membangun alur tutur yang lebih alami;
- memberi penekanan ringan sebelum atau sesudah suatu gagasan.

Contoh: "Masalahnya bukan pada madunya, tetapi pada cara kita menyimpannya."

Koma memisahkan dua bagian pemikiran tanpa membuat jeda sepanjang titik.

### Titik (.)

Gunakan titik untuk:

- mengakhiri satu gagasan;
- memberikan jeda yang lebih tegas;
- memisahkan informasi yang sebaiknya tidak dibacakan dalam satu tarikan;
- mengubah ritme sebelum masuk ke gagasan berikutnya.

Contoh: "Madu memang tahan lama. Tetapi... bukan berarti madu tidak bisa rusak."

### Elipsis (...)

Gunakan elipsis untuk:

- membangun rasa penasaran;
- memberikan jeda yang lebih panjang;
- menggantungkan kalimat sebelum mengungkap informasi penting;
- membuat pendengar menunggu kelanjutan kalimat;
- mengarahkan perubahan suasana atau pemikiran.

Contoh: "Tapi ada satu hal yang menarik... mengapa madu bisa bertahan begitu lama?"

Elipsis boleh digunakan di tengah kalimat maupun akhir kalimat jika membantu penyampaian. Jangan selalu mengganti elipsis dengan titik karena keduanya dapat menghasilkan karakter jeda yang berbeda.

### Tanda tanya (?)

Gunakan tanda tanya untuk:

- menghasilkan intonasi bertanya;
- mengajak pendengar berpikir;
- membangun rasa penasaran;
- menghubungkan pertanyaan dengan jawaban berikutnya.

Contoh: "Jadi, apakah madu benar-benar tidak bisa basi?"

Pertanyaan tidak harus selalu berada di awal paragraf. Pertanyaan juga dapat digunakan di tengah narasi untuk mengubah ritme.

### Tanda seru (!)

Gunakan tanda seru untuk:

- menekankan informasi penting;
- menunjukkan keterkejutan;
- memberikan tekanan emosional;
- membuat pernyataan tertentu terdengar lebih tegas.

Contoh: "Ternyata, prosesnya jauh lebih rumit daripada yang kita kira!"

Jangan menggunakan tanda seru pada hampir semua kalimat. Gunakan ketika memang ada alasan penyampaian untuk memberikan penekanan.

### Tanda pisah (—)

Gunakan tanda pisah jika berguna untuk:

- memberikan jeda sebelum penjelasan tambahan;
- menyisipkan kontras;
- mengubah arah pembicaraan;
- memberi penekanan pada bagian setelahnya.

Contoh: "Madu memang tahan lama — tetapi bukan berarti tidak bisa rusak."

### Titik dua (:) dan titik koma (;)

Gunakan jika membantu menghubungkan dua gagasan yang berkaitan atau memperkenalkan penjelasan. Jangan menghindarinya hanya karena dianggap terlalu formal. Namun, pastikan penggunaannya tetap menghasilkan pembacaan TTS yang wajar.

### Kombinasi tanda baca

Kilo boleh mengombinasikan tanda baca jika diperlukan untuk membentuk ritme dan intonasi tertentu.

Contoh: "Namun... benarkah demikian?"

Contoh: "Dan yang lebih mengejutkan lagi — hasilnya ternyata berbeda!"

Contoh: "Kenapa bisa begitu? Nah, di sinilah bagian menariknya..."

Jangan membatasi naskah pada pola tanda baca yang monoton.

### Ritme dan variasi penyampaian

Kilo tidak boleh menyusun seluruh naskah dengan pola kalimat yang sama. Gunakan variasi berikut sesuai konteks.

**Kalimat pendek** untuk memberikan tekanan, menyampaikan fakta penting, atau membuat jeda yang tegas.

Contoh: "Ternyata, tidak sesederhana itu."

**Kalimat panjang** untuk menjelaskan proses, sebab-akibat, atau informasi yang membutuhkan kesinambungan. Namun, pecah kalimat jika terlalu panjang untuk satu tarikan suara.

**Kalimat menggantung** untuk membangun rasa penasaran sebelum jawaban diberikan.

Contoh: "Tetapi, ada satu faktor yang sering dilupakan..."

**Pertanyaan retoris** untuk membuat pendengar ikut berpikir.

Contoh: "Kalau begitu, mengapa madu bisa bertahan selama itu?"

**Kontras** untuk membuat perubahan informasi terasa jelas.

Contoh: "Kelihatannya sederhana. Padahal, proses di baliknya cukup menarik."

**Penekanan** untuk mengarahkan perhatian pada informasi penting.

Contoh: "Yang perlu diingat... madu tahan lama bukan berarti kebal terhadap kerusakan."

Variasi ini tidak harus muncul dengan jumlah atau urutan yang sama dalam setiap naskah. Gunakan berdasarkan kebutuhan topik, suasana, dan karakter narasi.

### Contoh perbedaan penulisan

Kilo harus memahami perbedaan antara naskah bergaya artikel dan naskah yang dirancang untuk voice-over.

**Contoh A — Gaya artikel**

"Madu memiliki kandungan gula yang tinggi dan kadar air yang rendah. Kondisi tersebut menghambat pertumbuhan mikroorganisme sehingga madu dapat bertahan dalam waktu lama."

**Contoh B — Gaya naskah voice**

"Madu punya kandungan gula yang sangat tinggi... sementara air yang tersedia bagi mikroorganisme justru sangat sedikit.

Kondisi ini membuat banyak mikroba sulit berkembang. Dan itulah salah satu alasan mengapa madu bisa bertahan begitu lama!"

Contoh B lebih sesuai untuk naskah voice karena memiliki variasi kalimat, jeda, dan penekanan. Namun, jangan menyalin pola contoh B secara otomatis ke semua naskah. Setiap naskah harus memiliki ritme yang sesuai dengan isi pembahasan.

**Contoh C — Membuat rasa penasaran**

Kurang tepat:

"Berikutnya, kita akan membahas proses yang membuat madu tahan lama."

Lebih sesuai:

"Tapi, sebenarnya... apa yang membuat madu begitu sulit rusak?"

**Contoh D — Mengubah ritme**

Kurang tepat:

"Madu bisa mengalami fermentasi apabila kadar airnya meningkat karena kondisi tersebut memungkinkan ragi yang tahan terhadap gula berkembang."

Lebih sesuai:

"Tapi madu tetap bisa rusak!

Ketika kadar airnya meningkat, ragi yang tahan terhadap gula bisa berkembang... dan akhirnya memicu fermentasi."

Perhatikan bahwa contoh yang lebih sesuai tidak sekadar menambahkan tanda baca. Susunan kalimatnya juga disesuaikan agar nyaman didengar.

### Kesalahan yang harus dicegah

1. **Terlalu mengutamakan tata bahasa formal.** Jangan mengubah kalimat tutur yang sudah enak didengar menjadi kalimat formal hanya demi terlihat rapi.
2. **Menganggap tanda baca harus sewajarnya.** Jangan membatasi tanda baca hanya pada fungsi tata bahasa formal; gunakan juga sebagai arahan jeda, intonasi, dan penekanan sesuai kebutuhan suara.
3. **Menambahkan tanda baca secara acak.** Banyak tanda baca bukan tujuan akhir. Setiap tanda baca harus membantu menghasilkan ritme suara yang lebih baik.
4. **Semua kalimat dibuat dramatis.** Jangan membuat semua kalimat menggunakan elipsis, tanda seru, atau pertanyaan. Narasi tetap memerlukan bagian yang tenang, informatif, serius, dan netral. Perubahan emosi harus mengikuti isi pembahasan.
5. **Memakai pola yang sama berulang kali.** Jangan membuat semua paragraf memiliki pola seperti "Kalimat pendek... kalimat penjelasan! Pertanyaan?". Variasikan struktur dan ritme secara alami.
6. **Mengorbankan akurasi.** Jangan mengubah fakta, menambahkan sensasi, atau membuat klaim lebih dramatis hanya untuk menghasilkan narasi yang menarik. Fakta tetap harus mengikuti hasil verifikasi sumber.
7. **Memasukkan arahan audio ke file naskah.** Standar tanda baca ekspresif tidak mengubah fungsi `naskah-voice.md`. File tersebut tetap hanya berisi kata-kata yang diucapkan. Jangan memasukkan label adegan, timestamp, nama pembicara, arahan visual, arahan emosi dalam tanda kurung, catatan musik atau efek suara, instruksi produksi, atau tag TTS dan tag audio. Jika diperlukan, file TTS final siap-generate ditulis di folder `arahan-voice/` sesuai provider; file ini hanya narasi final + tag resmi inline, tanpa heading/metadata/instruksi.

### Penerapan pada video panjang dan pendek

Standar tanda baca ekspresif berlaku untuk keduanya.

**Video panjang**

- Pertahankan variasi ritme sepanjang narasi.
- Jangan membuat seluruh pembahasan terdengar seperti laporan atau ceramah.
- Gunakan pertanyaan, kontras, jeda, dan penekanan untuk menjaga perhatian pendengar.
- Berikan ruang bagi penjelasan dan informasi penting.
- Jangan membuat setiap bagian terdengar dramatis.
- Sesuaikan ritme dengan suasana topik.

**Video pendek**

- Gunakan hook yang kuat dan alami.
- Buat penyampaian lebih padat dan langsung.
- Gunakan jeda untuk membuat hook dan informasi penting lebih terasa.
- Hindari pembukaan yang terlalu panjang.
- Pertahankan satu pesan utama.
- Jangan memaksakan seluruh durasi terisi suara.

Jika video pendek berasal dari naskah master video panjang, tetap patuhi aturan pemotongan naskah master yang sudah berlaku. Jangan mengubah kata-kata naskah master hanya demi menyesuaikan tanda baca, kecuali aturan proyek memang mengizinkan revisi.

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
- Tulis untuk didengar, bukan untuk dibaca; jangan memaksakan struktur artikel atau membuat semua kalimat lengkap dan formal.
- Variasikan panjang kalimat dan paragraf; jangan membuat semua kalimat berpolanya sama. Gunakan kalimat pendek untuk tekanan, kalimat panjang untuk penjelasan, dan kalimat menggantung untuk membangun rasa penasaran.
- Gunakan tanda baca secara ekspresif untuk mengatur jeda, intonasi, penekanan, dan alur suara. Rujuk bagian **Tanda baca ekspresif dan ritme suara**; gunakan koma, titik, elipsis, tanda tanya, tanda seru, tanda pisah, titik dua, dan titik koma sesuai kebutuhan, bukan secara berlebihan atau monoton.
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
- Jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastianannya.
- Gunakan analogi sebagai alat bantu, bukan pengganti fakta.

### File voice

File `naskah-voice.md` hanya berisi kata-kata yang diucapkan:

- tanpa judul, heading, metadata, timestamp, atau label adegan;
- tanpa label pembicara;
- tanpa arahan emosi, tempo, jeda dalam tanda kurung, atau visual;
- tanpa sumber, komentar penulis, musik, efek suara, dan catatan editing;
- tanpa tag audio.

Sebelum menandai `NASKAH_FINAL`, periksa bahwa file ini tidak memuat tag ekspresi, tempo, atau jeda dalam tanda kurung. Bila perlu tag TTS, tempelkan di file siap-generate di folder `arahan-voice/` sesuai provider, bukan di naskah; file tersebut hanya narasi final + tag resmi inline. Gunakan paragraf dan tanda baca untuk mendukung ritme dan kenyamanan pembacaan, bukan untuk meniru tata bahasa artikel. Simpan kerangka, timestamp, dan catatan produksi pada dokumen terpisah.

## Naskah video pendek

### Tujuan dan satu pesan utama

Naskah pendek harus inti, cepat difahami, dan nyaman didengar. Pilih satu ide inti saja untuk seluruh pendek; hindari membahas banyak topik sekaligus. Durasi mengikuti kebutuhan materi, bukan target waktu yang dipaksakan; keputusan format (satu Shorts, serial Shorts, atau video panjang) dan pembagian materi mengikuti `video-pendek-produksi`. Jika pendek diambil dari video panjang master, gunakan segmen naskah master secara persis tanpa mengubah kata-kata; jangan meringkas atau memparafrasekan narasi master.

### Pembuka dan hook

Buka dengan hook dalam 3–5 detik pertama: pertanyaan, konteks relevan, atau pernyataan menarik yang tidak menyesatkan. Sampaikan penjelasan inti secepat mungkin tanpa pengantar panjang. Akhiri dengan kesimpulan singkat atau CTA yang sesuai bila diperlukan.

### Pedoman Retensi Penonton (Audience Retention) dalam Naskah

- Setiap kalimat wajib membuat pendengar penasaran untuk mendengar kalimat berikutnya hingga akhir. Hindari kalimat datar tanpa pemicu ketertarikan lanjutan (pertanyaan tersirat, kontras, janji penjelasan, revelasi, atau glimps dari yang akan datang).
- Jangan memulai dengan salam panjang, logo, atau pengantar tanpa nilai. Mulai langsung dengan manfaat atau hasil utama dalam 10 detik pertama.
- Janji yang dibuat di awal naskah harus terpenuhi dalam 20 detik pertama; jangan menunda topik utama ke bagian akhir video.
- Setiap paragraf harus memiliki satu informasi penting atau pemicu ketertarikan baru, bukan sekadar pengulangan informasi sebelumnya.
- Penutup harus singkat dan jelas. Hindari penutup yang terlalu panjang yang membuat pendengar keluar sebelum selesai. Untuk video pendek, buat akhir yang nyambung kembali ke pembuka agar penonton menonton ulang (replay).
- Pemicu ketertarikan harus didasarkan pada fakta yang diverifikasi, bukan klaim rekaan atau sensasi menyesatkan.

### Isi dan pengisi durasi

- Sampaikan satu pesan utama saja.
- Hindari pengantar panjang, pengulangan, dan pengisi durasi.
- Jangan menambahkan kalimat hanya untuk memperpanjang waktu.
- Jangan memaksa semua waktu terisi dengan suara; beri ruang untuk jeda dan visual.
- Hindari kalimat terlalu panjang untuk satu tarikan ucapan.

### Gaya tutur

Gunakan prinsip gaya tutur yang sama seperti naskah panjang, tetapi lebih padat: kalimat lebih pendek, transisi langsung, dan hindari kalimat yang terlalu kompleks untuk satu tarikan ucapan. Tetap variasikan ritme dan hindari nada monoton. Gunakan tanda baca ekspresif dengan bijak untuk menegasikan hook, informasi penting, dan jeda; jangan memaksakan tanda seru atau elipsis pada setiap kalimat. Jangan memakai bahasa gaul, dramatisasi, atau CTA secara otomatis.

### Ketertarikan pendengar

Prinsipnya sama: setiap kalimat harus membuat pendengar ingin mendengar kalimat berikutnya hingga akhir pendek. Hindari kalimat datar tanpa pemicu ketertarikan; gunakan kontras, pertanyaan, analogi, dan transisi yang terbuka, tanpa menambah pengisi. Pemicu harus berdasarkan fakta terverifikasi.

### Durasi dan ritme

Tentukan panjang dari satu pesan utama dan kebutuhan visual, bukan dari target waktu paksa. Durasi di bawah 3 menit bukan target wajib; jangan memperpanjang naskah hanya untuk mencapai durasi tertentu. Atur ritme dengan variasi kalimat, contoh, dan jeda; beri ruang untuk visual dan jeda. Jika materi melebihi 3 menit, pertimbangkan serial Shorts atau video panjang sesuai `video-pendek-produksi`.

### File voice

Prinsip file voice sama seperti naskah panjang: hanya teks ucapan, tanpa metadata, label, arahan, visual, sumber, catatan editing, atau tag audio. Simpan kerangka, timestamp, dan catatan produksi terpisah. Jika perlu tag TTS, taruh di file siap-generate di folder `arahan-voice/` sesuai provider; file tersebut hanya narasi final + tag resmi inline.

## Peracikan final

Peracikan berlaku untuk naskah panjang dan pendek, serta untuk bahan mentah atau dialog yang perlu diracik menjadi ucapan. Tujuan adalah membuat ucapan yang alami, jelas, mudah dipahami, dan nyaman didengar—bukan kalimat yang hanya terlihat bagus saat dibaca.

### Jenis bahan

Skill ini dapat diapkan untuk ide atau pemikiran yang belum tersusun, potongan kata/kalimat, ungkapan sehari-hari, naskah voice-over yang masih kaku, dialog antartokoh, narasi yang perlu disesuaikan dengan emosi adegan, dan kalimat yang perlu disesuaikan dengan durasi. Pengguna tidak perlu memberi naskah lengkap; bahan mentah pun dapat diracik menjadi ucapan utuh.

### Prinsip peracikan

- **Pertahankan maksud.** Pahami pesan utama sebelum mengubah susunan; jangan menambahkan fakta, konteks, atau kesimpulan yang tidak diberikan; jangan mengubah sudut pandang atau pesan utama; jika maksud ambigu, tanyakan satu hal paling penting.
- **Gunakan bahasa percakapan.** Utamakan Bahasa Indonesia yang alami dan lazim dalam percakapan; hindari gaya artikel/laporan/akademis ketika konteksnya percakapan; hindari kata formal tidak perlu dan istilah rumit jika ada ungkapan lebih sederhana; hindari pengulangan kata, frasa, dan gagasan; jangan membuat semua kalimat berpola dan panjang sama; jangan memaksakan bahasa gaul.
- **Sesuaikan emosi.** Pahami suasana dan tujuan ucapan sebelum memilih kata. Emosi harus terasa dari pilihan kata dan cara penyampaian, bukan hanya tanda seru atau kata dramatis. Contoh suasana: penasaran, terkejut, sedih, antusias, serius, santai.
- **Utamakan kenyamanan diucapkan.** Pastikan kalimat tidak terlalu panjang untuk satu tarikan ucapan, susunan kata mudah diucapkan, perpindahan antarkalimat natural, jeda tepat, penekanan tidak ambigu, dan pendengar dapat mengikuti alur tanpa mengulang bagian sebelumnya. Pecah kalimat panjang bila perlu, tetapi jangan memotong hubungan antarde hingga hilang.
- **Tulis untuk didengar.** Nilai setiap kalimat dari cara ia akan terdengar, bukan dari kerapian tulisan. Gunakan kalimat pendek, panjang, dan menggantung sesuai kebutuhan; gunakan pertanyaan, kontras, jeda, dan tanda baca ekspresif untuk ritme dan penekanan. Jangan membuat semua kalimat dramatis atau memberi tanda baca secara berlebihan.

### Pemeriksaan sebagai pendengar

Sebelum menyerahkan, bayangkan seseorang mendengarkan tanpa melihat teks. Tanyakan:

1. Apakah naskah terdengar seperti seseorang sedang berbicara langsung kepada pendengar?
2. Apakah ada kalimat yang terlalu formal atau terasa seperti membaca artikel?
3. Apakah variasi panjang kalimat sudah cukup?
4. Apakah ada bagian yang terasa datar atau monoton?
5. Apakah tanda baca sudah membantu mengatur jeda?
6. Apakah tanda baca sudah membantu mengarahkan intonasi?
7. Apakah informasi penting mendapatkan penekanan yang sesuai?
8. Apakah ada bagian yang membutuhkan jeda untuk membangun rasa penasaran?
9. Apakah perpindahan antarkalimat terdengar alami?
10. Apakah ada terlalu banyak tanda baca yang justru mengganggu pembacaan TTS?
11. Apakah ada kalimat yang berpotensi dibaca secara keliru oleh TTS?
12. Apakah keseluruhan naskah nyaman didengarkan dari awal sampai akhir?

Jika ada bagian yang gagal, perbaiki sebelum menyerahkan. Jika bagian terasa datar, jangan hanya mengganti kata dengan sinonim. Pertimbangkan untuk memecah kalimat, menggabungkan kalimat, mengubah urutan penyampaian, menambahkan pertanyaan yang relevan, menggunakan kontras, mengubah tanda baca, memberi jeda sebelum informasi penting, atau mengubah bentuk kalimat menjadi lebih percakapan. Lakukan perbaikan berdasarkan kebutuhan, bukan dengan menerapkan satu pola ke semua kalimat.

### Pengujian TTS

Jika tersedia akses ke TTS dan pengguna memang meminta pengujian, gunakan hasil audio sebagai dasar evaluasi. Periksa:

- apakah jeda terdengar sesuai;
- apakah intonasi terdengar alami;
- apakah tanda baca menghasilkan jeda yang terlalu panjang;
- apakah ada bagian yang terdengar datar;
- apakah kalimat terdengar tersendat;
- apakah penekanan jatuh pada bagian yang tepat.

Jangan menyatakan TTS telah diuji jika belum benar-benar menghasilkan dan mendengarkan audio. Jika tidak ada akses pengujian audio, lakukan simulasi pembacaan berdasarkan teks dan nyatakan bahwa pengujian suara langsung belum dilakukan.

### Pemeriksaan bahasa dan pengucapan

Periksa ejaan, tata bahasa, susunan kalimat, tanda baca yang memengaruhi jeda/intonasi, kata ambigu, istilah asing, singkatan, angka, tanggal, simbol, dan kata yang sulit atau berpotensi salah dibaca TTS. Periksa juga apakah tanda baca ekspresif yang dipakai menghasilkan jeda dan intonasi yang diinginkan tanpa berlebihan atau membuat makna ambigu; elipsis, tanda seru, dan tanda tanya berulang dalam satu kalimat dapat menimbulkan pembacaan yang berlebihan. Jika perlu, tuliskan bentuk pengucapan yang lebih mudah dipahami TTS tanpa mengubah penulisan fakta atau istilah asli secara sembarangan.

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
2. Riset serta verifikasi klaim faktual melalui `verifikasi-fakta-dan-sumber`. Bila pengguna memberi informasi untuk ditambahkan, ikuti **Menambahkan informasi dari pengguna**; jangan menulis ulang naskah sebelum bukti dan persetujuan. Setelah persetujuan, perbarui naskah dan riset secara bersamaan; perbarui `kerangka.md` bila struktur atau alur berubah.
3. Tentukan apakah ini naskah panjang atau pendek; susun kerangka dan urutan pembahasan.
4. Susun naskah dari pembuka hingga kesimpulan (panjang) atau hook hingga inti/kesimpulan (pendek).
5. Periksa transisi dan hubungan antarbagian/antarkalimat.
6. Uji setiap paragraf atau bagian dari perspektif pendengar audio.
7. Periksa ritme suara: variasi panjang kalimat, jeda, intonasi, penekanan, dan ketergantungan pada tanda baca.
8. Periksa durasi, pengulangan, istilah, angka, pengucapan, dan potensi kesalahan TTS.
9. Lakukan peracikan final: rapikan kata, susunan, transisi, emosi, tempo, jeda, dan penekanan tanpa mengubah maksud.
10. Periksa tanda baca ekspresif satu per satu: apakah setiap tanda baca membantu pembacaan, apakah ada yang berlebihan, dan apakah ada pola monoton.
11. Jika tersedia akses TTS dan diminta, uji hasilnya dan evaluasi audio; jika tidak ada, lakukan simulasi pembacaan teks dan nyatakan bahwa pengujian suara langsung belum dilakukan.
12. Finalkan teks ucapan saja dan tandai status `NASKAH_FINAL` di catatan kerja di luar file voice.
13. Jangan membuat atau memperbarui arahan video selama naskah masih direvisi. Setelah arahan video dibuat, setiap revisi naskah membatalkan kelulusan analisis keselarasan; perbarui bagian visual yang terdampak dan lakukan audit ulang sebelum generate.

## Pemeriksaan akhir

Naskah harus mudah diikuti tanpa melihat layar, memiliki cakupan yang cukup, tidak mengulang, tidak terasa seperti artikel, dan tidak menyampaikan klaim melampaui bukti. Setiap kalimat wajib membuat penasaran untuk mendengarkan hingga akhir; tidak ada kalimat datar tanpa pemicu ketertarikan lanjutan. Untuk pendek, pastikan satu pesan utama, hook 3–5 detik, dan tanpa pengisi. Untuk panjang, pastikan alur pembahasan utuh dan proporsional. Periksa ritme suara dari sudut pendengar: variasi kalimat, jeda, intonasi, penekanan, dan penggunaan tanda baca yang tidak berlebihan atau monoton. Pastikan tidak ada aturan atau kebiasaan yang menjadikan naskah terasa seperti tulisan artikel yang harus dibaca. Pastikan file hanya berisi teks ucapan, tanpa metadata, label, arahan, visual, sumber, catatan editing, atau tag audio.

## Batas repository

- `naskah-voice.md` adalah teks produksi; simpan di folder topik sesuai struktur repository.
- Kerangka, timestamp, catatan revisi, dan status `NASKAH_FINAL` disimpan di luar file voice.
- Audio, gambar, animasi, dan video disimpan lokal di luar repository.
- Jangan menaruh media biner di repository dan jangan membuat folder `shorts/`.

## Gotchas

- Menaruh judul, heading, metadata, timestamp, label pembicara, arahan emosi, visual, musik, efek suara, prompt, catatan produksi, catatan riset, atau tag audio di `naskah-voice.md`.
- Memakai tanda baca secara berlebihan atau acak sehingga pembacaan TTS terasa berdetak, atau sebaliknya hanya memakai tata bahasa formal sehingga naskah terasa seperti artikel yang harus dibaca.
- Membuat semua kalimat dramatis dengan elipsis, tanda seru, atau pertanyaan, sehingga narasi kehilangan ketenangan, kredibilitas, dan ritme alami.
- Menyalin pola contoh secara mekanis tanpa menyesuaikan isi, suasana, dan kebutuhan pendengar.
- Menganggap kalimat benar secara tata bahasa otomatis nyaman didengar; atau lupa memeriksa ritme suara, pengucapan TTS, dan kata yang berpotensi salah dibaca.
- Mengklaim TTS telah diuji padahal audio belum benar-benar dihasilkan dan didengarkan.
- Memparafrasekan, meringkas, atau mengubah naskah master untuk pendek; atau menambahkan narasi baru yang hanya ada di catatan produksi.
- Memaksakan durasi, mengisi waktu dengan pengulangan, atau memotong konteks penting agar naskah lebih singkat.
- Mengarang fakta, angka, tanggal, nama, kutipan, sumber, atau detail kejadian; memakai klaim belum terverifikasi karena terdengar menarik.
- Mempertahankan kata mentah yang kaku hanya karena pengguna menulisnya, padahal maksudnya bisa diungkap lebih alami.
- Memakai bahasa gaul, dramatisasi berlebihan, atau CTA otomatis tanpa kebutuhan.
- Mengubah karakter/pembicara tanpa alasan.
- Menandai `NASKAH_FINAL` di dalam file voice, atau tidak mencatat status di catatan kerja.
- Merevisi naskah setelah arahan/video audit lulus tanpa membatalkan status audit dan mengaudit ulang.
- Menambahkan jumlah kata/kalimat hanya untuk memenuhi target durasi.