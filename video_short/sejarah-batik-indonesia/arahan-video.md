# Arahan Video — Sejarah Batik Indonesia

**Status:** draft kerja. Naskah belum ditandai `NASKAH_FINAL` dan audit tahap 3 belum dilakukan. File ini untuk menyusun prompt visual, bukan untuk generate sebelum audit lulus.

**Sumber narasi:** `naskah-voice.md` (sumber kebenaran kata-kata). Kutipan di bawah disalin persis dari naskah.

**Target durasi:** sekitar 8–9 menit, tergantung tempo baca dan jeda. Estimasi adegan di bawah ini perkiraan; titik in/out final harus disetel dari audio hasil generate.

**Asumsi format:** 16:9, 1080p/4K, 24–25 fps untuk video panjang. Jika brief berbeda, sesuaikan tanpa mengubah narasi.

## Konsep dan gaya visual

**Konsep “Perjalanan Kain”:** satu kain mori indigo mulai kosong, lalu perlahan mendapat corak sepanjang cerita. Kain menjadi penanda visual yang menghubungkan masa lalu, keraton, pesisir, industri, pengakuan UNESCO, dan kehidupan sekarang. Di penutup, pola kain mengalir menjadi latar pesan.

**Gaya:** animasi 2.5D painterly/motion-graphic, tekstur kertas/linen, pencahayaan alami hangat, bukan rekaman dokumenter fotorealistis. Adegan sejarah ditandai gaya ilustrasi; jangan menampilkan foto arsip, dokumen, atau wajah tokoh yang tidak diketahui.

**Palet tetap:** indigo/nil, cokelat susu, creme, terakota, sage, dan emas lembut. Kontras cukup untuk keterbacaan, tetapi tidak berlebihan.

**Elemen tetap:**
- Kain indigo dengan tekstur mori dan lubang/ketebalan alami; corak berubah secara bertahap.
- Tangan anonim (tanpa wajah identik) untuk canting, cap, pewarnaan, dan memindahkan kain.
- Panel/alfabet motif: parang, mega mendung, phoenix, merak, sakura, bunga Eropa, kaligrafi Arab.
- Peta/timeline tangan dan kartu teks bersih untuk konsep/angka/tanggal terverifikasi.
- Transisi utama: pattern wipe, ink bleed, lipatan kain; durasi 0,5–1 detik.

**Kamera:** medium/macro untuk detail, wide untuk establishing; gerak lambat dan stabil; hindari shaky cam. Satu klip satu aksi utama.

**Aturan fakta/rekonstruksi:**
- Adegan sejarah adalah ilustrasi, bukan rekaman asli. Jika perlu label, gunakan “ilustrasi/rekonstruksi”.
- Jangan membuat wajah/tokoh sejarah spesifik, dokumen resmi, cap, atau sertifikat palsu.
- Peta bersifat konsep; jangan menampilkan batas/tahun/port spesifik yang tidak didukung.
- Untuk temuan 2022, gunakan rekonstruksi/stilisasi kain dan label ilustrasi; jangan menampilkan foto artefak spesifik.
- Untuk African wax print, gunakan bahasa inspirasi/adaptasi/pertukaran, bukan panah satu arah yang menyiratkan kain batik Indonesia langsung berubah menjadi wax print. Sejarah produksi dan distribusi wax print kompleks; beri label ilustrasi.
- Kartu teks boleh memakai nama/angka terverifikasi (misalnya “Keppres No. 33 Tahun 2009”), tetapi jangan membuat dokumen palsu.

## Prompt utama untuk Claude AI / generator visual

Gunakan prompt berikut untuk meminta Claude AI menyusun atau menyempurnakan prompt per adegan:

> Anda adalah direktur visual untuk video edukasi animasi panjang berbahasa Indonesia tentang sejarah batik Indonesia. Naskah voice di `naskah-voice.md` adalah sumber kebenaran; jangan mengubah, menambah, atau meringkas narasi. Gunakan daftar adegan di dokumen ini: untuk setiap paragraf/kalimat, pilih nuansa visual yang sesuai, lalu hasilkan prompt gambar dan prompt video yang konsisten.
>
> Pertahankan konsep “Perjalanan Kain”, palet indigo/cokelat/creme/terakota/sage/emas, gaya 2.5D painterly, tangan anonim, kain indigo, dan transisi pattern wipe/ink bleed. Variasi shot (wide, medium, macro, diagram, tapestri, montage) tanpa mengganggu fokus.
>
> Untuk setiap adegan, keluarkan: nomor adegan, kutipan narasi persis, durasi perkiraan, subjek/aksi, ekspresi/bahasa tubuh, latar/suasana, pencahayaan/warna, kamera/komposisi, gerakan animasi, transisi, prompt gambar/keyframe, prompt video, dan batasan. Jangan menambahkan klaim fakta, tokoh, dokumen, atau angka yang tidak ada di naskah/riset.
>
> Untuk adegan sejarah, gunakan gaya ilustrasi dan beri label “ilustrasi/rekonstruksi” bila perlu. Jangan menampilkan wajah tokoh spesifik, arsip palsu, atau dokumen resmi palsu. Untuk Afrika wax print, jangan menyimpulkan transformasi langsung; tampilkan inspirasi/adaptasi/pertukaran dan label ilustrasi.
>
> Jika ada paragraf yang belum punya visual yang jelas, usulkan nuansa visual yang setia pada makna kalimat itu, bukan menambahkan cerita baru.

## Struktur bagian

### Bagian 1 — Pembuka dan Kehidupan Sehari-hari

Berisi adegan 1, 2.

#### Adegan 1 — Kain yang ada di sekitar
**Fungsi:** Pembuka: mengaitkan batik dengan keseharian dan memperkenalkan motif “perjalanan kain”.
**Durasi perkiraan:** 0:30
**Kutipan voice (paragraf 1, 2):**
> Mungkin kamu sering melihat orang-orang mengenakan kain batik. Ada yang memakainya ke kantor, menghadiri acara resmi, atau sekadar berjalan-jalan. Tapi, pernahkah kamu berpikir, bagaimana sebenarnya sejarah kain batik yang begitu dekat dengan kehidupan masyarakat Indonesia?
> Batik ternyata bukan sekadar kain bermotif indah. Di balik setiap coraknya, tersimpan sejarah panjang, perpaduan berbagai kebudayaan, serta nilai-nilai yang diwariskan dari generasi ke generasi.

- Subjek dan aksi: Suatu kain batik indigo yang berkaliber kain mori; tangan-tangan anonim dan suasana rumah/jalan Indonesia yang hangat.
- Ekspresi/bahasa tubuh: Tidak ada wajah tokoh utama; fokus pada gerak tangan, lipatan kain, dan ekspresi lewat suasana.
- Latar dan suasana: Rumah tinggal sederhana, ruang kerja, dan jalan kecil pagi hari; tekstil kayu, laminen, dan jendela berupa cahaya alami.
- Pencahayaan/warna: Cahaya pagi hangat, bayangan lembut, palet indigo, cokelat susu, creme, dan terakota.
- Kamera/komposisi: Establishing wide → medium → macro detail kain; kamera stabil, push-in lambat ke corak.
- Gerakan animasi: Kain bergerak halus oleh angin; corak berkilau tipis; kain kosong di meja mulai tampil.
- Transisi: Pattern wipe dari corak kain ke adegan berikutnya.
- Prompt gambar/keyframe: 2.5D painterly animation, warm Indonesian home and small street, indigo batik cloth on a wall and shoulder, soft morning light, linen and wood textures, subtle batik pattern, no text, no logos, no realistic documentary look.
- Prompt video: Slow, calm camera move from wide home scene to macro batik detail; fabric gently moves; light warms the scene; one main action: the cloth catches the morning light.
- Batasan/kontinuitas: Jangan menampilkan logo merek, dokumen palsu, atau wajah tokoh spesifik. Gaya ilustrasi, bukan rekaman dokumenter.

**Nuansa per paragraf:**
- Paragraf 1: Hari biasa: kantor, acara resmi, dan jalan-jalan; kain batik hadir sebagai bagian hidup.
- Paragraf 2: Kain bukan hanya motif indah; sejarah, perpaduan budaya, dan nilai tersimpan di corak.


#### Adegan 2 — UNESCO dan pertanyaan
**Fungsi:** Menampilkan pengakuan UNESCO dan mengantarkan pertanyaan besar tentang perjalanan batik.
**Durasi perkiraan:** 0:15
**Kutipan voice (paragraf 3, 4):**
> Batik Indonesia bahkan telah diakui oleh UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan sejak tahun 2009.
> Lalu, bagaimana perjalanan batik hingga menjadi salah satu identitas budaya Indonesia?

- Subjek dan aksi: Kartu teks bersih dan peta/timeline kertas; kain indigo di meja.
- Ekspresi/bahasa tubuh: Nada penasaran, dramatisasi ringan; tanpa tokoh.
- Latar dan suasana: Ruang kerja abstrak dengan tekstur kertas dan kain; latar gradien hangat.
- Pencahayaan/warna: Cahaya studio lembut, konten rendah, fokus pada tipografi dan tekstur kain.
- Kamera/komposisi: Kartu teks statis → transisi ke jalan/timeline kertas; slow pan.
- Gerakan animasi: Teks muncul halus; garis jalan dan tanda tanya menggambar; kain bergerak.
- Transisi: Ink bleed dari tanda tanya ke kain.
- Prompt gambar/keyframe: Minimal 2.5D motion-graphic title card, clean paper texture, indigo and cream palette, elegant Indonesian sans typography, no UNESCO logo, no fake certificate, no heraldry.
- Prompt video: Text card appears softly, then a hand-drawn road/question mark animates across paper; cut to the indigo cloth on a table.
- Batasan/kontinuitas: Gunakan nama daftar dan tahun yang sudah terverifikasi; jangan membuat kop atau sertifikat UNESCO palsu.

**Nuansa per paragraf:**
- Paragraf 3: Batik diakui UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan sejak 2009.
- Paragraf 4: Pertanyaan: bagaimana perjalanan batik menjadi identitas budaya Indonesia?


### Bagian 2 — Apa Itu Batik dan Teknik Dasar

Berisi adegan 3, 4, 5, 6, 7.

#### Adegan 3 — Kata batik dan malam
**Fungsi:** Menjelaskan etimologi/definisi singkat dan memperkenalkan malam sebagai lilin perintang.
**Durasi perkiraan:** 0:35
**Kutipan voice (paragraf 5, 6):**
> Kata batik berasal dari bahasa Jawa. Istilah ini berkaitan dengan tradisi membuat pola pada kain menggunakan teknik perintang warna. Menurut Kamus Besar Bahasa Indonesia, batik adalah kain bergambar yang pembuatannya secara khusus dilakukan dengan menuliskan atau menerapkan malam pada kain, kemudian diolah melalui proses tertentu.
> Malam yang dimaksud bukanlah malam hari, melainkan bahan sejenis lilin yang digunakan dalam proses membatik.

- Subjek dan aksi: Tangan anonim menulis/menutup pola di kain; blok lilin/malam; detail makro.
- Ekspresi/bahasa tubuh: Fokus dan ketelitian; gerakan tangan pelan.
- Latar dan suasana: Meja kayu kerja, lilin, kain mori, alat kecil; latar tenang.
- Pencahayaan/warna: Cahaya meja hangat, bayangan halus, tekstur lilin dan kain jelas.
- Kamera/komposisi: Top-down dan macro; slow push pada tanda/titik dan permukaan lilin.
- Gerakan animasi: Titik-titik dan garis membentuk corak; lilin meleleh/lembut; transisi dari kata ke properti.
- Transisi: Macro lilin menjadi pola batik.
- Prompt gambar/keyframe: Macro 2.5D animation, anonymous hands working on indigo cotton, wax block and warm candle light, wood table, fine dots and lines, no clock, no text, no face.
- Prompt video: Hands slowly place wax/dots on cloth; wax surface catches light; pattern forms from small marks; calm, precise movement.
- Batasan/kontinuitas: Jangan menampilkan jam untuk “malam waktu”; malam di sini adalah lilin perintang. Hindari klaim etimologi tunggal yang tidak didukung.

**Nuansa per paragraf:**
- Paragraf 5: Kata batik dari bahasa Jawa; definisi KBBI: kain bergambar dengan malam dan pengolahan tertentu.
- Paragraf 6: Malam bukan waktu, melainkan lilin yang dipakai dalam membatik.


#### Adegan 4 — Malam sebagai rintang
**Fungsi:** Menjelaskan cara malam mencegah pewarna meresap dan proses berulang.
**Durasi perkiraan:** 0:25
**Kutipan voice (paragraf 7, 8):**
> Fungsinya adalah menghalangi zat pewarna agar tidak meresap ke bagian kain yang telah dilapisi malam. Dengan begitu, bagian tertentu dapat mempertahankan warna sebelumnya, sementara bagian lainnya menerima warna baru.
> Proses pelapisan malam dan pewarnaan ini dapat dilakukan berulang kali untuk menghasilkan corak dengan berbagai warna dan tingkat kerumitan.

- Subjek dan aksi: Diagram animasi kain, lapisan malam, pewarna, dan proses pengelupaan lilin.
- Ekspresi/bahasa tubuh: Edukatif dan jelas; tanpa tokoh.
- Latar dan suasana: Latar grafis bersih dengan tekstur kain halus; meja kerja abstrak.
- Pencahayaan/warna: Cahaya studio bersih, warna lembut, kontras cukup untuk membaca diagram.
- Kamera/komposisi: Cutaway 2.5D dan close-up bahan; kamera stabil, gerak lambat.
- Gerakan animasi: Pewarna mengalir di sekitar malam; lilin dipisahkan; lapisan warna baru; ikut berulang.
- Transisi: Loop diagram ke demonstrasi canting.
- Prompt gambar/keyframe: Clean 2.5D diagram of fabric, wax resist, dye layers, and wax removal; indigo, cream, terakota; educational, not a laboratory photograph; no fake data or labels with numbers.
- Prompt video: Animated cutaway shows dye flowing around wax, wax being removed, and a new color layer; repeat cycle indicated by a simple loop motion.
- Batasan/kontinuitas: Gunakan diagram sederhana; jangan mengarang angka, persentase, atau data laboratorium.

**Nuansa per paragraf:**
- Paragraf 7: Malam menghalangi pewarna agar tidak meresap; bagian yang dilapisi mempertahankan warna.
- Paragraf 8: Proses dapat diulang untuk warna dan kerumitan corak.


#### Adegan 5 — Tiga teknik dan batik tulis
**Fungsi:** Memperkenalkan tiga teknik lalu fokus pada batik tulis dan canting.
**Durasi perkiraan:** 0:30
**Kutipan voice (paragraf 9, 10):**
> Dalam perkembangannya, terdapat beberapa teknik pembuatan batik yang dikenal masyarakat.
> Pertama, batik tulis. Teknik ini menggunakan alat bernama canting untuk menggoreskan malam panas pada kain. Dengan canting, pembatik dapat membuat titik, garis, dan berbagai pola secara manual. Prosesnya membutuhkan ketelitian dan waktu yang tidak sedikit.

- Subjek dan aksi: Dapur/studio batik; tiga alat/teknik; tangan anonim dengan canting dan lilin panas.
- Ekspresi/bahasa tubuh: Senang dan fokus; lewat gerakan tangan, bukan wajah.
- Latar dan suasana: Studio batik sederhana: meja kayu, kain, lilin, canting, cahaya jendela.
- Pencahayaan/warna: Cahaya siang hangat, kontras lembut, tekstur kayu dan lilin.
- Kamera/komposisi: Wide studio → medium tangan → macro titik/garis; slow push.
- Gerakan animasi: Tiga ikon teknik muncul; canting menoreh lilin; pola terbentuk perlahan.
- Transisi: Close-up lilin menuju adegan cap.
- Prompt gambar/keyframe: Warm batik workshop, anonymous hands holding a canting, hot wax, indigo cloth, wooden table, soft window light; 2.5D painterly animation; no faces, no logos, no text.
- Prompt video: Wide workshop reveals tools; hands begin drawing with a canting; wax flows in thin lines; pattern grows slowly; one main action: manual drawing.
- Batasan/kontinuitas: Jangan menampilkan wajah tokoh spesifik atau merek. Canting digambarkan sebagai alat, bukan tokoh.

**Nuansa per paragraf:**
- Paragraf 9: Terdapat beberapa teknik pembuatan batik yang dikenal masyarakat.
- Paragraf 10: Batik tulis memakai canting untuk menggoreskan malam panas; manual, teliti, dan memakan waktu.


#### Adegan 6 — Batik cap
**Fungsi:** Menjelaskan cap tembaga, celup lilin, tekan, dan kecepatan produksi.
**Durasi perkiraan:** 0:20
**Kutipan voice (paragraf 11):**
> Kedua, batik cap. Teknik ini menggunakan alat berbentuk stempel yang disebut cap, biasanya terbuat dari tembaga. Cap dicelupkan ke dalam malam panas, kemudian ditekan pada kain untuk membentuk pola. Teknik ini memungkinkan produksi kain batik dilakukan lebih cepat dibandingkan batik tulis.

- Subjek dan aksi: Cap tembaga, wajan lilin, kain, dan tekanan alat; pola berulang.
- Ekspresi/bahasa tubuh: Rasional dan efisien; gerakan repetitif.
- Latar dan suasana: Studio/workshop batik dengan wajan lilin dan meja produksi.
- Pencahayaan/warna: Cahaya hangat, bayangan alat, detail logam dan lilin.
- Kamera/komposisi: Macro cap → medium tekan → top-down pola berulang.
- Gerakan animasi: Cap dicelupkan, ditekan, pola berulang; perbandingan tempo dengan tulis.
- Transisi: Pola cap berulang menuju batik lukis.
- Prompt gambar/keyframe: Copper stamp cap, wax melting pot, indigo cloth, workshop hands, warm industrial light; 2.5D animation; no faces, no brand, no text.
- Prompt video: Cap dips into wax, presses onto cloth, pattern repeats; show a rhythmic, efficient motion compared with hand drawing.
- Batasan/kontinuitas: Gambarkan cap secara umum; jangan mengarang ukuran, bahan, atau angka produksi spesifik.

**Nuansa per paragraf:**
- Paragraf 11: Batik cap memakai stempel tembaga; lebih cepat untuk produksi massal, detail lebih kasar dari tulis.


#### Adegan 7 — Batik lukis
**Fungsi:** Menjelaskan kombinasi canting dan kuas serta kebebasan desain.
**Durasi perkiraan:** 0:15
**Kutipan voice (paragraf 12):**
> Ketiga, batik lukis. Berbeda dengan teknik sebelumnya, batik lukis memberikan kebebasan kepada pembatik untuk membuat gambar dan corak secara langsung menggunakan canting maupun kuas.

- Subjek dan aksi: Tangan anonim dengan canting dan kuas; kain; coretan bebas.
- Ekspresi/bahasa tubuh: Creative and free; expressive hand movement.
- Latar dan suasana: Meja kerja luas dengan kain, canting, kuas, dan lilin.
- Pencahayaan/warna: Cahaya hangat, kontras soft, warna kain terasa kaya.
- Kamera/komposisi: Close-up tangan → overhead kain; slow pan.
- Gerakan animasi: Garis kuas dan titik canting bertemu; corak bebas terbentuk.
- Transisi: Pola bebas berpindah ke pertanyaan asal-usul.
- Prompt gambar/keyframe: Artist hands using a brush and canting on indigo cloth, painterly strokes, warm workshop light, 2.5D animation; no face, no logo, no text.
- Prompt video: Brush and canting work together; free strokes and dots combine into a design; motion feels open and expressive.
- Batasan/kontinuitas: Jangan menambahkan gaya atau alat yang tidak disebut naskah; fokus pada kombinasi canting dan kuas.

**Nuansa per paragraf:**
- Paragraf 12: Batik lukis menggabungkan canting dan kuas, memberi kebebasan membuat gambar/corak.


### Bagian 3 — Asal-usul dan Perkembangan Awal

Berisi adegan 8, 9, 10, 11.

#### Adegan 8 — Sebab-sebab tidak tunggal
**Fungsi:** Menampilkan perdebatan asal-usul: India/Sri Lanka, Hindu-Buddha, dan ketidakpastian.
**Durasi perkiraan:** 0:30
**Kutipan voice (paragraf 13, 14, 15):**
> Lantas, sejak kapan masyarakat Indonesia mengenal batik?
> Pertanyaan ini ternyata belum memiliki jawaban yang benar-benar pasti. Para peneliti masih memperdebatkan asal-usul dan perkembangan awal teknik batik di Nusantara.
> Ada pendapat yang menghubungkan teknik perintang warna menggunakan lilin dengan tradisi tekstil dari India. Ada pula yang mengaitkan perkembangan batik di Jawa dengan masa kerajaan Hindu-Buddha.

- Subjek dan aksi: Peta/timeline kertas dengan jalur beberapa arah, tanda tanya, dan teori; tanpa satu titik asal tunggal.
- Ekspresi/bahasa tubuh: Nada akademik-hangat; rasa ingin tahu dan kehati-hatian.
- Latar dan suasana: Laboratorium ide abstrak: kertas, peta tangan, garis ink; latar tekstil lembut.
- Pencahayaan/warna: Cahaya kertas hangat, garis ink kontras halus, palet indigo/creme.
- Kamera/komposisi: Slow pan atas peta/timeline; cutaway antar jalur; kamera stabil.
- Gerakan animasi: Beberapa jalur muncul dan bertemu; tanda tanya berputar ringan; tidak ada satu penanda pasti.
- Transisi: Jalur berhenti sebelum lompat ke temuan arkeologis.
- Prompt gambar/keyframe: Conceptual hand-drawn map and timeline on paper, multiple possible routes, question marks, indigo ink and warm paper; 2.5D animation; no precise historical borders, no fake dates, no text claiming a single origin.
- Prompt video: Several pathways draw across the map/timeline and meet without a single winner; question marks appear; mood is exploratory, not definitive.
- Batasan/kontinuitas: Sampaikan sebagai teori/pendapat, bukan fakta tunggal. Jangan membuat peta sejarah yang presisi jika tidak didukung.

**Nuansa per paragraf:**
- Paragraf 13: Pertanyaan: sejak kapan masyarakat Indonesia mengenal batik?
- Paragraf 14: Jawaban belum benar-benar pasti; para peneliti masih berdebat asal-usul dan perkembangan awal.
- Paragraf 15: Ada pendapat hubungkan dengan tekstil India; ada yang mengaitkan dengan masa Hindu-Buddha.


#### Adegan 9 — Temuan 2022
**Fungsi:** Menampilkan temuan kain biru-putih di Sulawesi, residu malam, dugaan tenun di India dan motif di Jawa, serta batasan bukti.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 16, 17, 18, 19):**
> Salah satu temuan menarik muncul dalam penelitian yang diterbitkan pada tahun 2022. Penelitian tersebut membahas sebuah kain biru-putih yang ditemukan di Sulawesi. Berdasarkan penanggalan radiokarbon, kain itu diperkirakan berasal dari akhir abad ke-13 hingga abad ke-14.
> Pada kain tersebut ditemukan residu malam yang menunjukkan penggunaan teknik perintang warna, mirip dengan teknik batik.
> Menariknya, para peneliti menduga kain tersebut ditenun di India, tetapi pola atau motifnya dibuat di Jawa. Temuan ini menjadi salah satu bukti material tertua mengenai penggunaan teknik batik yang rumit di kawasan Asia Tenggara.
> Meskipun begitu, asal-usul batik tetap tidak bisa disederhanakan menjadi satu tempat atau satu masa tertentu.

- Subjek dan aksi: Potongan kain biru-putih hasil rekonstruksi/ilustrasi; overlay ghost/residu malam; peta India–Jawa–Sulawesi; garis waktu; catatan batasan.
- Ekspresi/bahasa tubuh: Rasa penasaran dan kehati-hatian; bukan kebanggaan dramatis.
- Latar dan suasana: Ruang museum/studio abstrak dengan latar kain dan tekstur kertas; peta dan timeline sebagai grafis.
- Pencahayaan/warna: Cahaya museum lembut, fokus pada kain dan ghost overlay; warna biru-putih dan indigo.
- Kamera/komposisi: Macro kain → top-down → peta/timeline; slow push; cutaway grafis.
- Gerakan animasi: Ghost scan menunjukkan residu malam; garis India–Jawa/Sulawesi; penanda abad ke-13/14; catatan ketidakpastian.
- Transisi: Timeline berhenti di masa lalu dan masuk ke keraton.
- Prompt gambar/keyframe: Stylized recreation of a blue-and-white cloth fragment, museum-like neutral backdrop, subtle ghost/wax-residue overlay, conceptual map and timeline; 2.5D animation; clearly illustrative, not a photograph of a specific artifact; no fake museum label or provenance document.
- Prompt video: Cloth fragment is revealed slowly; a ghost overlay highlights wax residues; map lines and a timeline appear; the tone remains cautious and explanatory.
- Batasan/kontinuitas: Jangan menampilkan foto artefak spesifik atau provenance palsu. Jangan mengklaim “tertua” mutlak; naskah mengatakan “salah satu bukti material tertua”. Tampilkan batasan umur/iklim tropis.

**Nuansa per paragraf:**
- Paragraf 16: Penelitian 2022 tentang kain biru-putih di Sulawesi; karbon abad ke-13/14.
- Paragraf 17: Residu malam menunjukkan teknik perintang mirip batik.
- Paragraf 18: Dugaan tenun di India, motif di Jawa; salah satu bukti material tertua batik rumit di Asia Tenggara.
- Paragraf 19: Asal-usul tidak bisa direduksi satu tempat/masa; bukti punya batasan.


#### Adegan 10 — Keraton, status, dan motif
**Fungsi:** Menjelaskan perkembangan di keraton Islam, fungsi status, dan pembatasan motif.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 20, 21, 22):**
> Seiring berjalannya waktu, batik berkembang pesat di lingkungan keraton-keraton Jawa, terutama pada masa kerajaan Islam seperti Mataram, serta lingkungan Kasunanan Surakarta dan Kesultanan Yogyakarta.
> Di lingkungan keraton, batik bukan sekadar pakaian. Motif, warna, dan cara penggunaannya dapat mencerminkan kedudukan sosial, nilai kehidupan, serta tradisi kerajaan.
> Pada masa itu, sejumlah motif tertentu diperuntukkan bagi kalangan kerajaan dan memiliki aturan penggunaan tersendiri.

- Subjek dan aksi: Altarnya keraton/istana gaya Jawa; siluet tokoh generik; panel motif sebagai penanda status; pintu/gerbang.
- Ekspresi/bahasa tubuh: Solemn, hangat, dan simbolik; tanpa wajah spesifik.
- Latar dan suasana: Halaman keraton, ruang batik, arsitektur Jawa; cahaya sore.
- Pencahayaan/warna: Cahaya sore hangat, bayangan panjang, tekstur batik dan kayu.
- Kamera/komposisi: Wide arsitektur → medium siluet → macro motif; slow push.
- Gerakan animasi: Panel motif menyala sebagai status; pintu terbuka; pola berpindah.
- Transisi: Pintu/gerbang membuka ke sebaran ke luar keraton.
- Prompt gambar/keyframe: Stylized Javanese keraton courtyard and architecture, generic silhouettes, batik motif panels as status markers, warm late-afternoon light; 2.5D illustration; no realistic portraits, no named historical figures, no fake insignia.
- Prompt video: Wide courtyard, motif panels highlight, a gate/door opens; silhouettes move through space; one main action: the space of the keraton and its visual hierarchy.
- Batasan/kontinuitas: Jangan menciptakan wajah/tokoh sejarah spesifik. Gunakan siluet/generik. Jangan menampilkan lambang atau aturan keraton yang tidak diketahui.

**Nuansa per paragraf:**
- Paragraf 20: Batik berkembang di keraton-keraton Islam Jawa, termasuk Mataram, Surakarta, Yogyakarta.
- Paragraf 21: Motif/warisi/cara pakai dapat mencerminkan kedudukan sosial, nilai, dan tradisi.
- Paragraf 22: Sebagian motif diperuntukkan kalangan kerajaan dengan aturan tersendiri.


#### Adegan 11 — Sebar dan warisan keluarga
**Fungsi:** Menjelaskan sebaran keterampilan keluar keraton dan warisan keluarga, terutama ibu ke anak perempuan.
**Durasi perkiraan:** 0:25
**Kutipan voice (paragraf 23, 24):**
> Namun, seiring perkembangan masyarakat, keterampilan membatik mulai menyebar ke luar lingkungan keraton. Para pembatik dan keluarga kerajaan turut membawa tradisi tersebut ke berbagai daerah.
> Lambat laun, kegiatan membatik berkembang menjadi mata pencaharian masyarakat. Keterampilan ini juga diwariskan melalui keluarga, terutama dari ibu kepada anak perempuannya.

- Subjek dan aksi: Pintu/gerbang keraton terbuka ke desa; tangan memindahkan kain/alat; siluet ibu-anak; pola menular.
- Ekspresi/bahasa tubuh: Hangat, lembut, dan lestari; tanpa wajah spesifik.
- Latar dan suasana: Pintu keratan → desa/rumah tangga; kayu, kain, cahaya pagi/sore.
- Pencahayaan/warna: Cahaya hangat, lembut, tekstur rumah dan kain.
- Kamera/komposisi: Wide pintu/desa → medium tangan → close-up tangan ibu-anak; slow push.
- Gerakan animasi: Pola menyebar dari keraton ke kain/desa; garis keturunan ibu-anak; alat berpindah.
- Transisi: Desa/pola berubah ke pesisir.
- Prompt gambar/keyframe: Generic Indonesian village/homestay setting, a gate opening to daily life, anonymous hands passing cloth/tools, mother-daughter silhouettes, warm light; 2.5D illustration; no identifiable faces, no logos.
- Prompt video: A gate opens to a village; hands pass a cloth/tool; a generational line of hands appears; pattern spreads outward.
- Batasan/kontinuitas: Jangan menampilkan tokoh nyata atau wajah spesifik. Hindari klaim bahwa semua pembatik adalah wanita; naskah menyebut pekerjaan kaum wanita rumah tangga sebagai meluas.

**Nuansa per paragraf:**
- Paragraf 23: Keterampilan membatik menyebar keluar keraton; pembatik/keluarga kerajaan membawa tradisi.
- Paragraf 24: Membatik menjadi mata pencaharian; keterampilan diwariskan dalam keluarga, terutama ibu ke anak perempuan.


### Bagian 4 — Pesisir, Akulturasi, dan Pengaruh Luar

Berisi adegan 12, 13, 14, 15.

#### Adegan 12 — Pesisir dan jalur perdagangan
**Fungsi:** Memperkenalkan pesisir utara Jawa/Madura, jalur perdagangan, dan perbedaan dengan pedalaman.
**Durasi perkiraan:** 0:35
**Kutipan voice (paragraf 25, 26, 27):**
> Perkembangan batik kemudian semakin menarik ketika memasuki wilayah pesisir utara Pulau Jawa dan Madura.
> Daerah pesisir merupakan jalur perdagangan yang mempertemukan masyarakat dari berbagai bangsa. Para pedagang dan pendatang membawa kebudayaan, kebiasaan, serta ragam seni yang kemudian memengaruhi perkembangan batik.
> Akibatnya, batik pesisir memiliki karakter yang berbeda dengan batik pedalaman.

- Subjek dan aksi: Peta konsep Jawa utara/Madura, garis perdagangan, dermaga/market ilustrasi, split screen pedalaman vs pesisir.
- Ekspresi/bahasa tubuh: Budaya dan pengetahuan; nada eksplorasi.
- Latar dan suasana: Peta kertas, pesisir pantai, pasar/dermaga ilustrasi; latar laut dan udara.
- Pencahayaan/warna: Cahaya siang laut hangat, biru/indigo dan pasir; kontras pesisir.
- Kamera/komposisi: Slow pan peta → establishing pesisir → split screen; stabil.
- Gerakan animasi: Garis jalur perdagangan menarik; koin/barang/teksil bergerak; split screen menonjolkan perbedaan.
- Transisi: Split screen menjadi panel corak pedalaman vs pesisir.
- Prompt gambar/keyframe: Conceptual hand-drawn map of northern Java and Madura with trade routes, a generic coastal market/landing, split screen interior vs coast; 2.5D illustration; no precise historical borders, no specific ports or dates, no fake documentary look.
- Prompt video: Trade lines draw across the map, a coastal market feels alive, then the screen splits to compare interior and coast batik.
- Batasan/kontinuitas: Peta bersifat konsep; jangan menampilkan batas/tahun/port spesifik yang tidak didukung. Jangan menggeneralisasi semua pesisir.

**Nuansa per paragraf:**
- Paragraf 25: Perkembangan menuju pesisir utara Jawa dan Madura.
- Paragraf 26: Pesisir jadi jalur perdagangan; pedagang/pendatang membawa budaya dan seni.
- Paragraf 27: Batik pesisir berbeda dari batik pedalaman.


#### Adegan 13 — Dua corak dan pengaruh
**Fungsi:** Membandingkan corak pedalaman/pesisir dan menampilkan pengaruh budaya plus sintesis.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 28, 29, 30, 31):**
> Batik pedalaman, seperti yang berkembang di Surakarta dan Yogyakarta, umumnya memiliki corak yang lebih teratur, warna yang cenderung kalem, serta simbolisme yang berkaitan dengan tradisi keraton.
> Sementara itu, batik pesisir lebih terbuka terhadap pengaruh budaya luar. Motifnya berkembang dengan warna yang lebih beragam dan bentuk yang lebih bebas.
> Kita dapat menemukan pengaruh berbagai kebudayaan, seperti kaligrafi Arab, rangkaian bunga Eropa, burung phoenix dari kebudayaan Tionghoa, bunga sakura Jepang, serta burung merak yang dikenal dalam tradisi India dan Persia.
> Perpaduan tersebut menunjukkan bahwa batik bukan hanya berkembang melalui tradisi lokal, tetapi juga melalui interaksi panjang masyarakat Indonesia dengan dunia luar.

- Subjek dan aksi: Panel corak pedalaman vs pesisir; motif kaligrafi Arab, bunga Eropa, phoenix Tionghoa, sakura Jepang, merak India/Persia; tapestri/collage.
- Ekspresi/bahasa tubuh: Kaya, hangat, dan apresiatif; tanpa tokoh.
- Latar dan suasana: Laboratorium pola: latar kain/kertas, panel motif, tapestri abstrak.
- Pencahayaan/warna: Cahaya studio hangat, warna kaya tetapi tidak berlebihan, tekstur kain.
- Kamera/komposisi: Macro panel → top-down tapestri → slow zoom; kamera stabil.
- Gerakan animasi: Panel membandingkan; motif bergerak dan bergabung; tapestri selesai.
- Transisi: Tapestri menjadi latar adegan industri.
- Prompt gambar/keyframe: Split-screen batik pattern panels, interior vs coast, then a tapestry collage of Arabic calligraphy, European florals, Chinese phoenix, Japanese sakura, and Indian/Persian peacock; stylized 2.5D; no fake museum textile photographs, no logos.
- Prompt video: Panels compare two styles; motif tiles move and blend into a fuller tapestry; the camera settles on the completed pattern.
- Batasan/kontinuitas: Tunjukkan pengaruh sebagai kombinasi, bukan satu asal tunggal. Jangan membuat klaim filosofi motif yang tidak ada di naskah.

**Nuansa per paragraf:**
- Paragraf 28: Batik pedalaman (Surakarta/Yogyakarta) corak lebih teratur, warna kalem, simbolis keraton.
- Paragraf 29: Batik pesisir lebih terbuka, warna beragam, bentuk bebas.
- Paragraf 30: Pengaruh: kaligrafi Arab, bunga Eropa, phoenix Tionghoa, sakura Jepang, merak India/Persia.
- Paragraf 31: Perpaduan menunjukkan batik tumbuh dari tradisi lokal dan interaksi dengan dunia luar.


#### Adegan 14 — Industri modern
**Fungsi:** Menjelaskan industri batik a
bad ke-19–awal ke-20, peran keturunan Tionghoa dan Indo-Eropa, cap, pewarna sintetis, produksi lebih besar.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 32, 33, 34):**
> Memasuki abad ke-19 hingga awal abad ke-20, perkembangan industri batik semakin pesat.
> Masyarakat keturunan Tionghoa dan Indo-Eropa turut berperan dalam produksi serta perdagangan batik, terutama di wilayah pesisir.
> Mereka ikut mengembangkan berbagai inovasi, termasuk penggunaan teknik cap dan pewarna sintetis. Inovasi tersebut memungkinkan produksi batik dalam jumlah lebih besar serta menghadirkan pilihan warna yang semakin beragam.

- Subjek dan aksi: Studio/workshop produksi; cap, cetakan, bak pewarna, tangan anonim, pakain/teknologi sederhana; pola berulang dan warna baru.
- Ekspresi/bahasa tubuh: Rasional, dinamis, dan progresif; tanpa wajah spesifik.
- Latar dan suasana: Workshop produksi batik: meja, cap, bak pewarna, kain; cahaya industrial hangat.
- Pencahayaan/warna: Cahaya siang/industrial hangat, warna pewarna menonjol, tekstur kain.
- Kamera/komposisi: Wide workshop → medium tangan/bak → macro pewarna/pola; slow move.
- Gerakan animasi: Cap berulang, warna menyebar, produksi lebih cepat; transisi tekstil.
- Transisi: Mesin/pola berkelanjutan ke jalur ekspor.
- Prompt gambar/keyframe: Batik production workshop with copper caps, dye vats, fabric, anonymous hands, warm industrial light; 2.5D animation; no faces, no brand logos, no fake machinery labels.
- Prompt video: Caps repeat, dye colors spread, production rhythm accelerates; show larger output and more color choices without numbers or charts.
- Batasan/kontinuitas: Jangan menambahkan statistik atau angka produksi. Jangan menampilkan tokoh spesifik; peran komunitas cukup digambarkan lewat tangan/gerban umum.

**Nuansa per paragraf:**
- Paragraf 32: Abad ke-19–awal ke-20 industri batik semakin pesat.
- Paragraf 33: Masyarakat keturunan Tionghoa dan Indo-Eropa berperan dalam produksi/perdagangan, terutama pesisir.
- Paragraf 34: Inovasi cap dan pewarna sintetis memungkinkan produksi lebih besar dan warna lebih beragam.


#### Adegan 15 — Ekspor: Afrika dan Malaya
**Fungsi:** Menampilkan pengaruh batik ke Afrika (African wax print) dan Semenanjung Malaya, plus sintesis.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 35, 36, 37, 38):**
> Pengaruh batik Jawa bahkan menjangkau wilayah yang lebih jauh.
> Pada abad ke-19, kain batik dan teknik perintang lilin yang berkembang di Nusantara ikut memengaruhi perkembangan kain bercorak lilin di Afrika Barat. Dalam perjalanannya, kain tersebut berkembang menjadi tekstil yang dikenal sebagai African wax print, dengan karakter motif dan warna yang khas.
> Batik juga menyebar ke Semenanjung Malaya dan memengaruhi perkembangan tradisi membatik di kawasan tersebut.
> Dari sini kita bisa melihat bahwa batik bukan hanya mengalami perubahan di Indonesia, tetapi juga memberikan pengaruh terhadap perkembangan seni tekstil di berbagai belahan dunia.

- Subjek dan aksi: Peta jalur perdagangan, kapal umum, kain wax print Afrika, motif batik sebagai inspirasi, pasar/workshop Malaya, collage sintesis.
- Ekspresi/bahasa tubuh: Explorasi dan koneksi; bukan dramatisasi sejarah peristiwa spesifik.
- Latar dan suasana: Peta kertas, laut/jalur perdagangan, tekstil Afrika, pasar/workshop Malaya; latar abstrak.
- Pencahayaan/warna: Cahaya laut/studio hangat, warna indigo, tanah liat, dan wax print cerah.
- Kamera/komposisi: Peta jalur → macro tekstil → split/comparison → sintesis; stabil.
- Gerakan animasi: Garis jalur terbentuk; motif batik mengalir ke pola wax print; kain berpindah konteks; collage menyatu.
- Transisi: Collage sintesis masuk ke momen UNESCO.
- Prompt gambar/keyframe: Conceptual trade-route map, generic ships, batik motifs inspiring wax-print patterns, a generic African wax-print textile, and a Malayan market/workshop; 2.5D illustration; clearly illustrative, no specific historical events, no portraits, no fake documents.
- Prompt video: Trade routes draw, batik motifs flow into wax-print patterns, textiles change context, and a collage connects Indonesia, Africa, and the Malay Peninsula.
- Batasan/kontinuitas: Jangan membuat visual yang menyiratkan kain batik Indonesia langsung berubah menjadi African wax print. Gunakan bahasa inspirasi/adaptasi/pertukaran; sejarah produksi dan distribusi wax print kompleks. Beri label ilustrasi. Hindari peristiwa/patok spesifik yang tidak didukung.

**Nuansa per paragraf:**
- Paragraf 35: Pengaruh batik menjangkau wilayah jauh.
- Paragraf 36: Abad ke-19: batik/teknik perintang lilin memengaruhi tekstil bercorak lilin di Afrika Barat; berkembang menjadi African wax print.
- Paragraf 37: Batik menyebar ke Semenanjung Malaya dan memengaruhi tradisi membatik.
- Paragraf 38: Batik tidak hanya berubah di Indonesia, tetapi memengaruhi seni tekstil dunia.


### Bagian 5 — Pengakuan UNESCO dan Hari Batik Nasional

Berisi adegan 16, 17.

#### Adegan 16 — UNESCO 2009
**Fungsi:** Menampilkan pengakuan UNESCO 2009, alasan pengakuan, dan peran batik dalam kehidupan.
**Durasi perkiraan:** 0:50
**Kutipan voice (paragraf 39, 40, 41, 42):**
> Kemudian, tibalah salah satu momen penting dalam sejarah batik Indonesia.
> Pada tanggal 2 Oktober 2009, UNESCO secara resmi memasukkan Batik Indonesia ke dalam Daftar Perwakilan Warisan Budaya Takbenda Kemanusiaan.
> Pengakuan ini bukan semata-mata diberikan karena keindahan motifnya, tetapi juga karena teknik pembuatan, simbolisme, serta tradisi budaya yang menyertainya.
> UNESCO menjelaskan bahwa batik memiliki peran dalam berbagai tahap kehidupan masyarakat Indonesia.

- Subjek dan aksi: Kartu teks terverifikasi, timeline kehidupan (bayi, kerja/belajar, pernikahan, wayang/ritual), kain batik di setiap tahap.
- Ekspresi/bahasa tubuh: Formatif, hangat, dan hormat; tanpa drama berlebihan.
- Latar dan suasana: Ruang grafis bersih, lalu adegan kehidupan generik (bayi, kerja/studi, pernikahan, wayang/ritual).
- Pencahayaan/warna: Cahaya hangat/studio lembut, warna kain dan kertas, kontras cukup.
- Kamera/komposisi: Kartu teks → timeline → medium life stages; stabil.
- Gerakan animasi: Timeline menggambar; motif muncul pada bayi, pakaian, wayang; transisi halus.
- Transisi: Timeline kehidupan menuju tanggal 2 Oktober.
- Prompt gambar/keyframe: Clean verified text card for the UNESCO list and 2009, then a simple life-stage timeline with batik in a baby carrier, clothing, wayang, and ritual; warm, respectful 2.5D illustration; no UNESCO logo, no fake certificate, no specific ritual details beyond the script.
- Prompt video: Text card appears, then a timeline draws through life stages; batik patterns connect baby, daily wear, ceremony, and performance.
- Batasan/kontinuitas: Gunakan nama daftar/tahun yang terverifikasi. Jangan membuat sertifikat/ kop UNESCO palsu. Jangan menambahkan detail ritual spesifik yang tidak ada di naskah.

**Nuansa per paragraf:**
- Paragraf 39: 2 Oktober 2009: UNESCO memasukkan batik Indonesia ke Daftar Perwakilan Warisan Budaya Takbenda Kemanusiaan.
- Paragraf 40: Pengakuan karena teknik, simbolisme, dan tradisi, bukan hanya keindahan.
- Paragraf 41: UNESCO menyatakan batik berperan di berbagai tahap kehidupan.
- Paragraf 42: Batik dipakai dari bayi, kerja/belajar, pernikahan, kehamilan, wayang, ritual.


#### Adegan 17 — Hari Batik Nasional
**Fungsi:** Menjelaskan pemanfaatan batik dalam kehidupan, makna penghargaan, Keppres 33/2009, dan momentum 2 Oktober.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 43, 44, 45, 46, 47):**
> Sejak bayi dilahirkan, kain batik dengan motif tertentu dapat digunakan sebagai kain gendongan yang dipercaya membawa keberuntungan. Dalam kehidupan sehari-hari, batik dikenakan untuk bekerja dan belajar.
> Motif khusus juga digunakan dalam upacara pernikahan, kehamilan, pertunjukan wayang, hingga berbagai ritual tradisional.
> Dengan kata lain, batik bukan hanya bagian dari dunia seni dan pakaian, melainkan juga melekat dalam kehidupan sosial dan kebudayaan masyarakat Indonesia.
> Sebagai bentuk penghargaan terhadap warisan tersebut, pemerintah Indonesia menetapkan tanggal 2 Oktober sebagai Hari Batik Nasional melalui Keputusan Presiden Nomor 33 Tahun 2009.
> Sejak saat itu, setiap tanggal 2 Oktober menjadi momentum untuk mengenakan, mengenal, dan melestarikan batik Indonesia.

- Subjek dan aksi: Kain gendongan bayi, pakaian kerja/studi, upacara pernikahan/kehamilan/wayang/ritual, kalender 2 Oktober, kartu teks Keppres No. 33 Tahun 2009, orang berbatik.
- Ekspresi/bahasa tubuh: Hangat, bermakna, dan sempat; tanpa dramatifikasi berlebihan.
- Latar dan suasana: Rumah/keluarga, kerja/studi, acara adat, kalender/ruang grafis; cahaya alami hangat.
- Pencahayaan/warna: Cahaya alami hangat, warna kain kaya, latar domestik/akademik/netral.
- Kamera/komposisi: Macro kain bayi → medium daily → ceremony/calendar → text card; stabil.
- Gerakan animasi: 2 Oktober muncul; pola menghubungkan berbagai momen; kartu Keppres muncul halus.
- Transisi: Kartu/calendar masuk ke batik kini.
- Prompt gambar/keyframe: Warm Indonesian home and everyday scenes: baby carrier, work/study clothing, wedding/ritual, a calendar marked 2 October, and a clean text card reading “Keppres No. 33 Tahun 2009”; 2.5D illustration; no fake government seal/documents, no identifiable people, no invented ritual details.
- Prompt video: Scenes move from baby carrier to daily wear to ceremony; a calendar highlights 2 October; a text card states the decree; motifs connect the moments.
- Batasan/kontinuitas: Jangan membuat dokumen/resmi Keppres palsu atau cap resmi. Gunakan teks card untuk nomor keputusan. Jangan menambah klaim hukum/hari libur yang tidak ada di naskah.

**Nuansa per paragraf:**
- Paragraf 43: Bayi: kain gendongan untuk keberuntungan; sehari-hari: kerja/belajar.
- Paragraf 44: Motif khusus untuk pernikahan, kehamilan, wayang, ritual.
- Paragraf 45: Batik melekat dalam sosial dan kebudayaan, bukan seni/pakaian semata.
- Paragraf 46: Pemerintah menetapkan 2 Oktober sebagai Hari Batik Nasional melalui Keppres No. 33 Tahun 2009.
- Paragraf 47: Setiap 2 Oktober menjadi momentum mengenakan, mengenal, melestarikan.


### Bagian 6 — Batik Kini dan Penutup

Berisi adegan 18, 19.

#### Adegan 18 — Batik kini
**Fungsi:** Menampilkan batik di era sekarang: beragam, dipakai berbagai kalangan, dan tetap berhubungan sejarah.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 48, 49, 50):**
> Saat ini, batik terus mengalami perkembangan. Motif dan desainnya semakin beragam. Batik tidak lagi hanya dikenakan dalam acara resmi atau oleh kalangan tertentu.
> Anak muda, pekerja, pelajar, hingga berbagai kalangan masyarakat dapat mengenakan batik dalam beragam kesempatan.
> Meskipun zaman terus berubah, batik tetap mempertahankan hubungan dengan sejarah dan identitas budaya bangsa Indonesia.

- Subjek dan aksi: Kehidupan Indonesia kontemporer: kantor, kampus, pasar, jalan; anak muda, pekerja, pelajar; kain batik dengan gaya modern; panel kuno-kini.
- Ekspresi/bahasa tubuh: Segar, ruang, dan hangat; tanpa wajah spesifik.
- Latar dan suasana: Kantor, kampus, pasar, jalan, rumah; cahaya alami siang/sore.
- Pencahayaan/warna: Cahaya alami modern, warna kain tetap kaya, latar bersih natural.
- Kamera/komposisi: Montage wide/medium, walking shot stabil, close-up kain; tidak shaky.
- Gerakan animasi: Pola kain menghubungkan masa lalu dan kini; tekstil modern; gerak alamiah.
- Transisi: Montage modern masuk ke penutup.
- Prompt gambar/keyframe: Contemporary Indonesian life: office, campus, market, street; young people, workers, students wearing batik with modern clothing; natural light, diverse ages; 2.5D/illustrative mixed with clean real-world-inspired backgrounds; no identifiable people, no brand logos.
- Prompt video: A stable montage of everyday settings shows batik in modern life; fabric details connect past and present; camera moves calmly between scenes.
- Batasan/kontinuitas: Jangan hanya menampilkan acara formal; tampilkan pemakaian sehari-hari. Jangan menampilkan orang/brand spesifik.

**Nuansa per paragraf:**
- Paragraf 48: Sekarang batik terus berkembang; motif/desain beragam; bukan hanya acara resmi/kalangan tertentu.
- Paragraf 49: Anak muda, pekerja, pelajar, dan berbagai kalangan memakai batik.
- Paragraf 50: Meski berubah, batik tetap terhubung sejarah dan identitas budaya.


#### Adegan 19 — Penutup
**Fungsi:** Menegaskan makna di luar pakaian, merangkum cerita/perajin/nilai, dan menutup dengan refleksi.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 51, 52, 53):**
> Pada akhirnya, mengenakan batik bukan sekadar memilih pakaian dengan corak yang indah.
> Di balik setiap motif, terdapat cerita tentang perjalanan sejarah, pertemuan berbagai kebudayaan, keterampilan para perajin, serta nilai-nilai yang diwariskan selama berabad-abad.
> Dengan mengenal sejarah batik, kita tidak hanya belajar tentang selembar kain, tetapi juga memahami salah satu bagian penting dari perjalanan kebudayaan Indonesia.

- Subjek dan aksi: Kain indigo kembali; tangan generik; siluet generasi; pemandangan Indonesia/kota; pola menjadi latar.
- Ekspresi/bahasa tubuh: Reflektif, hangat, dan tenang; bukan melodramatis.
- Latar dan suasana: Rumah/kerja/alam Indonesia; latar luas; kain sebagai fokus.
- Pencahayaan/warna: Cahaya sore/mukim, hangat, lembut; akhir yang tenang.
- Kamera/komposisi: Macro kain → medium tangan → wide landscape/fade; slow.
- Gerakan animasi: Pola memenuhi layar; tangan generasi; fade lembut; kain menjadi pola.
- Transisi: Fade out pada pesan penutup.
- Prompt gambar/keyframe: Warm closing image: indigo cloth, anonymous hands, generational silhouettes, and a calm Indonesian landscape/city; batik pattern fills the frame like light; 2.5D painterly animation; no text, no logos, no identifiable people.
- Prompt video: Return to the cloth; hands and generations appear; the pattern expands across the screen; slow fade to the closing message.
- Batasan/kontinuitas: Jangan menambahkan klaim baru atau CTA paksa. Akhiri sesuai naskah: mengenali sejarah adalah memahami kebudayaan.

**Nuansa per paragraf:**
- Paragraf 51: Memakai batik bukan sekadar memilih pakaian indah.
- Paragraf 52: Setiap motif membawa sejarah, pertemuan budaya, keterampilan perajin, dan nilai.
- Paragraf 53: Mengenal sejarah batik berarti memahami bagian perjalanan kebudayaan Indonesia.



## Peta sinkronisasi narasi–visual

| Paragraf/Kalimat | Adegan | Nuansa visual | Durasi adegan |
|---:|---:|---|---:|
| 1 | 1 — Kain yang ada di sekitar | Hari biasa: kantor, acara resmi, dan jalan-jalan; kain batik hadir sebagai bagian hidup. | 0:30 |
| 2 | 1 — Kain yang ada di sekitar | Kain bukan hanya motif indah; sejarah, perpaduan budaya, dan nilai tersimpan di corak. | 0:30 |
| 3 | 2 — UNESCO dan pertanyaan | Batik diakui UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan sejak 2009. | 0:15 |
| 4 | 2 — UNESCO dan pertanyaan | Pertanyaan: bagaimana perjalanan batik menjadi identitas budaya Indonesia? | 0:15 |
| 5 | 3 — Kata batik dan malam | Kata batik dari bahasa Jawa; definisi KBBI: kain bergambar dengan malam dan pengolahan tertentu. | 0:35 |
| 6 | 3 — Kata batik dan malam | Malam bukan waktu, melainkan lilin yang dipakai dalam membatik. | 0:35 |
| 7 | 4 — Malam sebagai rintang | Malam menghalangi pewarna agar tidak meresap; bagian yang dilapisi mempertahankan warna. | 0:25 |
| 8 | 4 — Malam sebagai rintang | Proses dapat diulang untuk warna dan kerumitan corak. | 0:25 |
| 9 | 5 — Tiga teknik dan batik tulis | Terdapat beberapa teknik pembuatan batik yang dikenal masyarakat. | 0:30 |
| 10 | 5 — Tiga teknik dan batik tulis | Batik tulis memakai canting untuk menggoreskan malam panas; manual, teliti, dan memakan waktu. | 0:30 |
| 11 | 6 — Batik cap | Batik cap memakai stempel tembaga; lebih cepat untuk produksi massal, detail lebih kasar dari tulis. | 0:20 |
| 12 | 7 — Batik lukis | Batik lukis menggabungkan canting dan kuas, memberi kebebasan membuat gambar/corak. | 0:15 |
| 13 | 8 — Sebab-sebab tidak tunggal | Pertanyaan: sejak kapan masyarakat Indonesia mengenal batik? | 0:30 |
| 14 | 8 — Sebab-sebab tidak tunggal | Jawaban belum benar-benar pasti; para peneliti masih berdebat asal-usul dan perkembangan awal. | 0:30 |
| 15 | 8 — Sebab-sebab tidak tunggal | Ada pendapat hubungkan dengan tekstil India; ada yang mengaitkan dengan masa Hindu-Buddha. | 0:30 |
| 16 | 9 — Temuan 2022 | Penelitian 2022 tentang kain biru-putih di Sulawesi; karbon abad ke-13/14. | 1:00 |
| 17 | 9 — Temuan 2022 | Residu malam menunjukkan teknik perintang mirip batik. | 1:00 |
| 18 | 9 — Temuan 2022 | Dugaan tenun di India, motif di Jawa; salah satu bukti material tertua batik rumit di Asia Tenggara. | 1:00 |
| 19 | 9 — Temuan 2022 | Asal-usul tidak bisa direduksi satu tempat/masa; bukti punya batasan. | 1:00 |
| 20 | 10 — Keraton, status, dan motif | Batik berkembang di keraton-keraton Islam Jawa, termasuk Mataram, Surakarta, Yogyakarta. | 0:40 |
| 21 | 10 — Keraton, status, dan motif | Motif/warisi/cara pakai dapat mencerminkan kedudukan sosial, nilai, dan tradisi. | 0:40 |
| 22 | 10 — Keraton, status, dan motif | Sebagian motif diperuntukkan kalangan kerajaan dengan aturan tersendiri. | 0:40 |
| 23 | 11 — Sebar dan warisan keluarga | Keterampilan membatik menyebar keluar keraton; pembatik/keluarga kerajaan membawa tradisi. | 0:25 |
| 24 | 11 — Sebar dan warisan keluarga | Membatik menjadi mata pencaharian; keterampilan diwariskan dalam keluarga, terutama ibu ke anak perempuan. | 0:25 |
| 25 | 12 — Pesisir dan jalur perdagangan | Perkembangan menuju pesisir utara Jawa dan Madura. | 0:35 |
| 26 | 12 — Pesisir dan jalur perdagangan | Pesisir jadi jalur perdagangan; pedagang/pendatang membawa budaya dan seni. | 0:35 |
| 27 | 12 — Pesisir dan jalur perdagangan | Batik pesisir berbeda dari batik pedalaman. | 0:35 |
| 28 | 13 — Dua corak dan pengaruh | Batik pedalaman (Surakarta/Yogyakarta) corak lebih teratur, warna kalem, simbolis keraton. | 1:00 |
| 29 | 13 — Dua corak dan pengaruh | Batik pesisir lebih terbuka, warna beragam, bentuk bebas. | 1:00 |
| 30 | 13 — Dua corak dan pengaruh | Pengaruh: kaligrafi Arab, bunga Eropa, phoenix Tionghoa, sakura Jepang, merak India/Persia. | 1:00 |
| 31 | 13 — Dua corak dan pengaruh | Perpaduan menunjukkan batik tumbuh dari tradisi lokal dan interaksi dengan dunia luar. | 1:00 |
| 32 | 14 — Industri modern | Abad ke-19–awal ke-20 industri batik semakin pesat. | 0:40 |
| 33 | 14 — Industri modern | Masyarakat keturunan Tionghoa dan Indo-Eropa berperan dalam produksi/perdagangan, terutama pesisir. | 0:40 |
| 34 | 14 — Industri modern | Inovasi cap dan pewarna sintetis memungkinkan produksi lebih besar dan warna lebih beragam. | 0:40 |
| 35 | 15 — Ekspor: Afrika dan Malaya | Pengaruh batik menjangkau wilayah jauh. | 1:00 |
| 36 | 15 — Ekspor: Afrika dan Malaya | Abad ke-19: batik/teknik perintang lilin memengaruhi tekstil bercorak lilin di Afrika Barat; berkembang menjadi African wax print. | 1:00 |
| 37 | 15 — Ekspor: Afrika dan Malaya | Batik menyebar ke Semenanjung Malaya dan memengaruhi tradisi membatik. | 1:00 |
| 38 | 15 — Ekspor: Afrika dan Malaya | Batik tidak hanya berubah di Indonesia, tetapi memengaruhi seni tekstil dunia. | 1:00 |
| 39 | 16 — UNESCO 2009 | 2 Oktober 2009: UNESCO memasukkan batik Indonesia ke Daftar Perwakilan Warisan Budaya Takbenda Kemanusiaan. | 0:50 |
| 40 | 16 — UNESCO 2009 | Pengakuan karena teknik, simbolisme, dan tradisi, bukan hanya keindahan. | 0:50 |
| 41 | 16 — UNESCO 2009 | UNESCO menyatakan batik berperan di berbagai tahap kehidupan. | 0:50 |
| 42 | 16 — UNESCO 2009 | Batik dipakai dari bayi, kerja/belajar, pernikahan, kehamilan, wayang, ritual. | 0:50 |
| 43 | 17 — Hari Batik Nasional | Bayi: kain gendongan untuk keberuntungan; sehari-hari: kerja/belajar. | 1:00 |
| 44 | 17 — Hari Batik Nasional | Motif khusus untuk pernikahan, kehamilan, wayang, ritual. | 1:00 |
| 45 | 17 — Hari Batik Nasional | Batik melekat dalam sosial dan kebudayaan, bukan seni/pakaian semata. | 1:00 |
| 46 | 17 — Hari Batik Nasional | Pemerintah menetapkan 2 Oktober sebagai Hari Batik Nasional melalui Keppres No. 33 Tahun 2009. | 1:00 |
| 47 | 17 — Hari Batik Nasional | Setiap 2 Oktober menjadi momentum mengenakan, mengenal, melestarikan. | 1:00 |
| 48 | 18 — Batik kini | Sekarang batik terus berkembang; motif/desain beragam; bukan hanya acara resmi/kalangan tertentu. | 0:40 |
| 49 | 18 — Batik kini | Anak muda, pekerja, pelajar, dan berbagai kalangan memakai batik. | 0:40 |
| 50 | 18 — Batik kini | Meski berubah, batik tetap terhubung sejarah dan identitas budaya. | 0:40 |
| 51 | 19 — Penutup | Memakai batik bukan sekadar memilih pakaian indah. | 0:40 |
| 52 | 19 — Penutup | Setiap motif membawa sejarah, pertemuan budaya, keterampilan perajin, dan nilai. | 0:40 |
| 53 | 19 — Penutup | Mengenal sejarah batik berarti memahami bagian perjalanan kebudayaan Indonesia. | 0:40 |

## Pemeriksaan sinkronisasi mandiri

- Cakupan paragraf: 53/53 tercakup; setiap paragraf berada di satu adegan.
- Kutipan di adegan disalin dari `naskah-voice.md`; tidak ada narasi baru di arahan visual.
- Durasi adegan bersifat perkiraan; timing final mengikuti audio.
- Visual fakta/rekonstruksi sudah diberi batasan ilustrasi; klaim Afrika wax print tidak divisualisasikan sebagai transformasi langsung.
- Kontinuitas kain indigo, tangan anonim, palet, dan transisi sudah ditetapkan.
- Status ini **draft**; audit tahap 3 terhadap `naskah-voice.md` dan `arahan-video.md` masih wajib sebelum generate.

## Catatan produksi

- Simpan semua keyframe, audio, animasi, dan render di luar repository.
- Untuk generate, gunakan prompt per adegan, bukan satu prompt untuk video utuh, agar konsistensi lebih mudah dikontrol.
- Jika naskah berubah, perbarui kutipan, durasi, dan adegan yang terdampak; ulangi audit sinkronisasi.
