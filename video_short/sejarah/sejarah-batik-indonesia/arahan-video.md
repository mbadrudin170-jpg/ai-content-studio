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

> Mungkin kamu sering melihat orang-orang mengenakan kain batik.
>
> Ke kantor, acara resmi, atau sekadar jalan-jalan — kain ini ada di mana-mana.
>
> Tapi tahukah kamu, di balik kain yang sudah akrab ini... tersembunyi sebuah perjalanan panjang?
>
> Perjalanan yang mengubah identitas bangsa.
>
> Batik bukan sekadar kain bermotif indah.
>
> Di balik setiap corak, tersimpan rahasia: perpaduan kebudayaan, nilai generasi, dan cerita yang belum banyak diketahui.
>
> Apa sebenarnya yang tersembunyi di balik pola-pola itu?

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

> Batik Indonesia telah diakui UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan sejak 2009. Tapi kenapa kain yang begitu dekat dengan kehidupan sehari-hari, baru mendapat pengakuan internasional pada tahun itu?
>
> Lalu, bagaimana perjalanan batik dari kain sederhana menjadi salah satu identitas terbesar Indonesia?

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

**Fungsi:** Menjelaskan definisi KBBI dan memperkenalkan malam sebagai bahan perintang warna.
**Durasi perkiraan:** 0:35
**Kutipan voice (paragraf 5, 6, 7):**

> Menurut KBBI, batik adalah kain bergambar yang pembuatannya secara khusus dengan menuliskan atau menerakan malam pada kain itu, kemudian pengolahannya melalui proses tertentu. Malam di sini bukan waktu malam, melainkan bahan sejenis lilin yang menjadi perintang warna.
> Fungsinya? Menghalangi zat pewarna agar tidak meresap ke bagian kain yang telah dilapisi. Dengan begitu, bagian tertentu mempertahankan warna lama, sementara bagian lain menerima warna baru.
> Proses pelapisan malam dan pewarnaan ini bisa diulang berulang kali. Setiap ulangan menambahkan warna baru, meningkatkan kerumitan corak. Tapi itu masih belum cukup untuk menjelaskan keindahan batik — ada teknik lain yang lebih menarik.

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

- Paragraf 5: Definisi KBBI tentang batik; malam adalah bahan perintang warna, bukan waktu malam.
- Paragraf 6: Malam menghalangi pewarna meresap ke bagian kain yang dilapisi.
- Paragraf 7: Proses dapat diulang untuk warna dan kerumitan corak.

#### Adegan 4 — Malam sebagai rintang

**Fungsi:** Menjelaskan cara malam mencegah pewarna meresap dan proses berulang.
**Durasi perkiraan:** 0:25
**Kutipan voice (paragraf 8, 9, 10):**

> Setiap ulangan menambahkan warna baru, meningkatkan kerumitan corak. Tapi itu masih belum cukup untuk menjelaskan keindahan batik — ada teknik lain yang lebih menarik.
> Dalam perkembangannya, masyarakat Indonesia dikenal beberapa teknik pembuatan batik. Setiap teknik punya cara sendiri, dan masing-masing menciptakan hasil yang berbeda. Yang mana yang paling sulit dibuat?
> Pertama, batik tulis. Teknik ini menggunakan canting — alat kecil untuk menggoreskan malam panas pada kain. Dengan canting, pembatik menciptakan titik, garis, dan pola secara manual. Prosesnya butuh ketelitian ekstra dan waktu yang tidak sedikit. Mengapa seseorang masih memilih teknik ini meski butuh waktu lama?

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

- Paragraf 8: Terdapat beberapa teknik pembuatan batik yang dikenal masyarakat.
- Paragraf 9: Setiap teknik punya cara sendiri, hasil yang berbeda. Yang mana yang paling sulit?
- Paragraf 10: Batik tulis memakai canting untuk menggoreskan malam panas; manual, teliti, dan memakan waktu.

#### Adegan 5 — Tiga teknik dan batik tulis

**Fungsi:** Memperkenalkan tiga teknik lalu fokus pada batik tulis dan canting.
**Durasi perkiraan:** 0:30
**Kutipan voice (paragraf 11, 12):**

> Kedua, batik cap. Menggunakan stempel tembaga yang disebut cap. Cap dicelupkan ke malam panas, lalu ditekan pada kain untuk membentuk pola. Teknik ini lebih cepat daripada batik tulis dan cocok untuk menerapkan pola yang berulang.
> Ketiga, batik lukis. Teknik ini menggunakan kuas sebagai pengganti canting atau cap untuk menerakan malam pada kain. Cara tersebut memberi ruang lebih bebas bagi pembatik untuk membentuk gambar dan corak.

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

- Paragraf 11: Batik cap memakai stempel tembaga dan mempercepat penerapan pola berulang.
- Paragraf 12: Batik lukis menggunakan kuas sebagai pengganti canting atau cap untuk menerakan malam pada kain.

#### Adegan 6 — Batik cap

**Fungsi:** Menjelaskan cap tembaga, celup lilin, tekan, dan kecepatan produksi.
**Durasi perkiraan:** 0:20
**Kutipan voice (paragraf 13):**

> Tiga teknik ini sudah ada, tapi pertanyaan terbesar masih belum terjawab: sejak kapan sebenarnya masyarakat Indonesia mengenal batik?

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

#### Adegan 7 — Batik lukis

**Fungsi:** Menjelaskan kombinasi canting dan kuas serta kebebasan desain.
**Durasi perkiraan:** 0:15
**Kutipan voice (paragraf 14):**

> Sejarah awal batik memang belum sepenuhnya jelas. Namun, ada satu temuan material yang memberi petunjuk penting.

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

- Paragraf 14: Jawaban belum benar-benar pasti; para peneliti masih berdebat asal-usul dan perkembangan awal.

### Bagian 3 — Asal-usul dan Perkembangan Awal

Berisi adegan 8, 9, 10, 11.

#### Adegan 8 — Sebab-sebab tidak tunggal

**Fungsi:** Menampilkan temuan penelitian 2022 dan batas bukti tentang sejarah awal batik.
**Durasi perkiraan:** 0:30
**Kutipan voice (paragraf 15, 16):**

> Penelitian yang terbit pada 2022 membahas sebuah kain biru-putih yang ditemukan di Sulawesi. Penulis memperkirakan kain itu berasal dari abad ke-13 atau ke-14. Residu malam pada kain menunjukkan penggunaan teknik perintang warna yang serupa dengan batik.
> Menurut penulis, kain tersebut kemungkinan ditenun di India, sementara pola atau motifnya dibuat di Jawa. Mereka menyebutnya sebagai bukti material paling awal yang sejauh ini diketahui untuk produksi batik rumit di Asia Tenggara. Namun, temuan ini belum menjawab seluruh pertanyaan tentang asal-usul batik.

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

- Paragraf 15: Penelitian 2022 membahas kain biru-putih dari Sulawesi yang diperkirakan berasal dari abad ke-13 atau ke-14.
- Paragraf 16: Penulis menduga kain ditenun di India dan motif dibuat di Jawa; disebut sebagai bukti material paling awal yang sejauh ini diketahui untuk produksi batik rumit di Asia Tenggara.

#### Adegan 9 — Batik di rumah dan keraton

**Fungsi:** Menampilkan konteks pembuatan batik Jawa di rumah dan keraton, serta peran sosial motif keraton.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 17, 18):**

> Batik Jawa tidak hanya dibuat di lingkungan keraton. Perempuan Jawa secara tradisional membatik di rumah, dan batik juga dibuat di keraton-keraton Jawa Tengah.
> Di lingkungan keraton, motif dan warna batik dapat mencerminkan kedudukan seseorang, nilai kehidupan, serta tradisi. Apa artinya jika seseorang memakai motif tertentu?

- Subjek dan aksi: Split scene rumah perajin perempuan dan lingkungan keraton Jawa Tengah; panel motif sebagai penanda status sosial.
- Ekspresi/bahasa tubuh: Solemn, hangat, dan simbolik; tanpa wajah spesifik.
- Latar dan suasana: Rumah perajin dan ruang batik di lingkungan keraton Jawa Tengah; cahaya siang hangat.
- Pencahayaan/warna: Cahaya sore hangat, bayangan panjang, tekstur batik dan kayu.
- Kamera/komposisi: Wide arsitektur → medium siluet → macro motif; slow push.
- Gerakan animasi: Panel motif menyala sebagai status; pintu terbuka; pola berpindah.
- Transisi: Pintu/gerbang membuka ke sebaran ke luar keraton.
- Prompt gambar/keyframe: Stylized Javanese keraton courtyard and architecture, generic silhouettes, batik motif panels as status markers, warm late-afternoon light; 2.5D illustration; no realistic portraits, no named historical figures, no fake insignia.
- Prompt video: Wide courtyard, motif panels highlight, a gate/door opens; silhouettes move through space; one main action: the space of the keraton and its visual hierarchy.
- Batasan/kontinuitas: Jangan menciptakan wajah/tokoh sejarah spesifik. Gunakan siluet/generik. Jangan menampilkan lambang atau aturan keraton yang tidak diketahui.

**Nuansa per paragraf:**

- Paragraf 17: Batik Jawa dibuat di rumah perempuan dan juga di lingkungan keraton Jawa Tengah.
- Paragraf 18: Motif dan warna batik di lingkungan keraton dapat mencerminkan kedudukan, nilai, dan tradisi.

#### Adegan 10 — Keraton, status, dan motif

**Fungsi:** Menjelaskan motif khusus keraton dan perkembangan keterampilan membatik di luar lingkungan keraton.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 19, 20):**

> Beberapa motif tertentu bahkan diperuntukkan bagi kalangan keraton dengan aturan penggunaan khusus.
> Di luar keraton, keterampilan membatik juga berkembang. Para pembatik membawa tradisi ini ke berbagai daerah, sementara masyarakat mengembangkannya sesuai lingkungan masing-masing.

- Subjek dan aksi: Aktivitas membatik di rumah dan bengkel masyarakat; tangan perajin meneruskan pola pada kain; keluarga bekerja bersama tanpa penetapan gender.
- Ekspresi/bahasa tubuh: Hangat, lembut, dan lestari; tanpa wajah spesifik.
- Latar dan suasana: Pintu keraton → desa/rumah tangga; kayu, kain, cahaya pagi/sore.
- Pencahayaan/warna: Cahaya hangat, lembut, tekstur rumah dan kain.
- Kamera/komposisi: Wide lingkungan rumah dan bengkel → medium tangan perajin → close-up motif; slow push.
- Gerakan animasi: Pola dan alat membatik hadir di rumah serta bengkel masyarakat; keterampilan diteruskan antargenerasi tanpa menggambarkan jalur ibu-anak sebagai satu-satunya.
- Transisi: Desa/pola berubah ke pesisir.
- Prompt gambar/keyframe: Generic Indonesian village/homestay setting, a gate opening to daily life, anonymous hands passing cloth/tools, mother-daughter silhouettes, warm light; 2.5D illustration; no identifiable faces, no logos.
- Prompt video: A gate opens to a village; hands pass a cloth/tool; a generational line of hands appears; pattern spreads outward.
- Batasan/kontinuitas: Jangan menampilkan tokoh nyata atau wajah spesifik. Hindari klaim bahwa semua pembatik adalah wanita; naskah menyebut pekerjaan kaum wanita rumah tangga sebagai meluas.

**Nuansa per paragraf:**

- Paragraf 19: Beberapa motif diperuntukkan bagi kalangan keraton dengan aturan penggunaan khusus.
- Paragraf 20: Keterampilan membatik juga berkembang di luar keraton dan diadaptasi masyarakat di berbagai daerah.

#### Adegan 11 — Sebar dan warisan keluarga

**Fungsi:** Menjelaskan pewarisan pengetahuan membatik antargenerasi dan perkembangan batik pesisir.
**Durasi perkiraan:** 0:25
**Kutipan voice (paragraf 21, 22, 23):**

> Lambat laun, membatik menjadi mata pencaharian masyarakat. Keterampilan ini diwariskan dalam keluarga, dari satu generasi ke generasi berikutnya. Pengetahuan tentang motif, warna, dan tekniknya terus dijaga agar tidak hilang ditelan zaman.
> Perkembangan batik memasuki titik balik saat mencapai wilayah pesisir utara Pulau Jawa dan Madura. Di sini, batik bertemu dengan dunia luar — dan berubah.
> Daerah pesisir adalah jalur perdagangan yang mempertemukan masyarakat dari berbagai bangsa. Para pedagang dan pendatang membawa kebudayaan, kebiasaan, dan seni yang kemudian mewarnai batik. Hasilnya? Batik pesisir memiliki karakter yang sangat berbeda dari batik pedalaman.

- Subjek dan aksi: Peta konsep Jawa utara/Madura, garis perdagangan, dermaga/market ilustrasi, split screen pedalaman vs pesisir.
- Ekspresi/bahasa tubuh: Budaya dan pengetahuan; nada eksplorasi.
- Latar dan suasana: Peta kertas, pesisir pantai, pasar/dermaga ilustrasi; latar laut dan udara.
- Pencahayaan/warna: Cahaya siang laut hangat, biru/indigo dan pasir; kontras pesisir.
- Kamera/komposisi: Slow pan peta → establishing pesisir → split screen; stabil.
- Gerakan animasi: Garis jalur perdagangan menarik; koin/barang/tekstil bergerak; split screen menonjolkan perbedaan.
- Transisi: Split screen menjadi panel corak pedalaman vs pesisir.
- Prompt gambar/keyframe: Conceptual hand-drawn map of northern Java and Madura with trade routes, a generic coastal market/landing, split screen interior vs coast; 2.5D illustration; no precise historical borders, no specific ports or dates, no fake documentary look.
- Prompt video: Trade lines draw across the map, a coastal market feels alive, then the screen splits to compare interior and coast batik.
- Batasan/kontinuitas: Peta bersifat konsep; jangan menampilkan batas/tahun/port spesifik yang tidak didukung. Jangan menggeneralisasi semua pesisir.

**Nuansa per paragraf:**

- Paragraf 21: Membatik menjadi mata pencaharian; keterampilan diwariskan dalam keluarga, terutama ibu ke anak perempuan.
- Paragraf 22: Perkembangan menuju pesisir utara Jawa dan Madura; batik bertemu dengan dunia luar.
- Paragraf 23: Pesisir jadi jalur perdagangan; pedagang/pendatang membawa budaya dan seni; batik pesisir berbeda dari pedalaman.

### Bagian 4 — Pesisir, Akulturasi, dan Pengaruh Luar

Berisi adegan 12, 13, 14, 15.

#### Adegan 12 — Pesisir dan jalur perdagangan

**Fungsi:** Memperkenalkan pesisir utara Jawa/Madura, jalur perdagangan, dan perbedaan dengan pedalaman.
**Durasi perkiraan:** 0:35
**Kutipan voice (paragraf 24, 25):**

> Batik pedalaman, seperti di Surakarta dan Yogyakarta, umumnya punya corak yang lebih teratur, warna yang kalem, dan simbolisme yang berkaitan dengan keraton.
> Sementara batik pesisir lebih terbuka terhadap pengaruh luar, dengan warna yang lebih beragam dan bentuk yang lebih bebas.

- Subjek dan aksi: Panel corak pedalaman vs pesisir; motif kaligrafi Arab, bunga Eropa, phoenix Tionghoa, sakura Jepang, merak India/Persia; tapestri/collage.
- Ekspresi/bahasa tubuh: Kaya, hangat, dan apresiatif; tanpa tokoh.
- Latar dan suasana: Laboratorium pola: latar kain/kertas, panel motif, tapestri abstrak.
- Pencahayaan/warna: Cahaya studio hangat, warna kaya tetapi tidak berlebihan, tekstur kain.
- Kamera/komposisi: Macro panel → top-down tapestri → slow zoom; kamera stabil.
- Gerakan animasi: Panel membandingkan; motif bergerak dan bergabung; tapestri selesai.
- Transisi: Tapestri menjadi latar adegan industri.
- Prompt gambar/keyframe: Split-screen batik pattern panels, interior vs coast, then separate motif studies inspired by Arabic calligraphy, European florals, Chinese phoenix, Japanese sakura, and Indian/Persian peacock; stylized 2.5D; do not imply all motifs occur on one cloth; no fake museum textile photographs, no logos.
- Prompt video: Panels compare two styles; motif tiles move and blend into a fuller tapestry; the camera settles on the completed pattern.
- Batasan/kontinuitas: Tampilkan contoh pengaruh sebagai keragaman motif dalam tradisi batik; jangan menggambarkan semua motif hadir pada satu kain. Jangan membuat klaim filosofi motif yang tidak ada di naskah.

**Nuansa per paragraf:**

- Paragraf 24: Batik pedalaman (Surakarta/Yogyakarta) corak lebih teratur, warna kalem, simbolis keraton.
- Paragraf 25: Batik pesisir lebih terbuka, warna beragam, bentuk bebas.

#### Adegan 13 — Dua corak dan pengaruh

**Fungsi:** Membandingkan corak pedalaman/pesisir dan menampilkan keragaman pengaruh budaya menurut UNESCO.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 26, 27):**

> UNESCO mencatat bahwa keragaman motif batik mencerminkan pengaruh berbagai budaya: kaligrafi Arab, rangkaian bunga Eropa, phoenix Tionghoa, bunga sakura Jepang, hingga merak dari tradisi India atau Persia. Pengaruh tersebut hadir dalam beragam karya batik, tidak berarti semuanya selalu muncul dalam satu kain.
> Perpaduan ini menunjukkan bahwa batik tidak hanya tumbuh dari tradisi lokal. Batik juga adalah hasil interaksi panjang antara masyarakat Indonesia dengan dunia luar.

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

- Paragraf 26: UNESCO mencatat beragam pengaruh budaya pada motif batik; pengaruh tersebut tidak selalu hadir bersamaan dalam satu kain.
- Paragraf 27: Perpaduan menunjukkan batik tumbuh dari tradisi lokal dan interaksi dengan dunia luar.

#### Adegan 14 — Industri modern

**Fungsi:** Menjelaskan industri batik abad ke-19–awal ke-20, peran keturunan Tionghoa dan Indo-Eropa, cap, pewarna sintetis, produksi lebih besar.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 28, 29):**

> Memasuki abad ke-19, industri batik mengalami perubahan besar. Sekitar tahun 1840, cap tembaga mulai digunakan dalam industri batik Jawa. Teknik ini membuat pola dapat diterapkan lebih cepat dan berulang, meskipun canting tetap digunakan untuk pekerjaan yang membutuhkan detail.
> Pada periode berikutnya, batik gaya Indische berkembang melalui pertemuan berbagai latar budaya. Para perajin perempuan memadukan unsur Indonesia, Tionghoa, Arab, dan Belanda. Sejumlah kainnya tampil dengan warna-warna cerah yang menggunakan pewarna sintetis.

- Subjek dan aksi: Studio/workshop produksi; cap, cetakan, bak pewarna, tangan anonim, pakain/teknologi sederhana; pola berulang dan warna baru.
- Ekspresi/bahasa tubuh: Rasional, dinamis, dan progresif; tanpa wajah spesifik.
- Latar dan suasana: Workshop produksi batik: meja, cap, bak pewarna, kain; cahaya industrial hangat.
- Pencahayaan/warna: Cahaya siang/industrial hangat, warna pewarna menonjol, tekstur kain.
- Kamera/komposisi: Wide workshop → medium tangan/bak → macro pewarna/pola; slow move.
- Gerakan animasi: Cap berulang, warna menyebar, produksi lebih cepat; transisi tekstil.
- Transisi: Mesin/pola berkelanjutan ke jalur ekspor.
- Prompt gambar/keyframe: Batik production workshop with copper caps, dye vats, fabric, anonymous hands, warm industrial light; 2.5D animation; no faces, no brand logos, no fake machinery labels.
- Prompt video: Caps repeat, dye colors spread, production rhythm accelerates; show larger output and more color choices without numbers or charts.
- Batasan/kontinuitas: Jangan menambahkan statistik atau angka produksi. Jangan menampilkan tokoh spesifik; peran komunitas cukup digambarkan lewat tangan/gerbang umum.

**Nuansa per paragraf:**

- Paragraf 28: Abad ke-19–awal ke-20 industri batik semakin pesat; Tionghoa dan Indo-Eropa berperan dalam produksi/perdagangan.
- Paragraf 29: Inovasi cap dan pewarna sintetis memungkinkan produksi lebih besar dan warna lebih beragam.

#### Adegan 15 — Ekspor: Afrika dan Malaya

**Fungsi:** Menjelaskan pengaruh batik Indonesia pada produksi wax print Eropa dan perkembangan batik di Semenanjung Malaya.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 30, 31):**

> Pengaruh batik Jawa bahkan menjangkau wilayah yang lebih jauh. Pada abad ke-19, produsen Eropa mengembangkan kain cetak bermotif lilin secara mekanis dengan meniru teknik batik Indonesia. Awalnya, kain itu ditujukan untuk pasar Indonesia, tetapi tidak mendapat sambutan yang kuat. Pasar yang justru berkembang ada di Afrika Barat, terutama sejak akhir abad ke-19. Produsen Eropa kemudian menyesuaikan motif berdasarkan selera pelanggan di sana. Masyarakat Afrika Barat turut menerima dan membentuk identitas kain tersebut. Menariknya, meski dikenal sebagai wax print, lilin jarang digunakan dalam proses produksinya.
> Pengaruh batik Jawa juga sampai ke Semenanjung Malaya. Batik dari Jawa sudah dikenal di kawasan itu sebelum produksi lokal berkembang. Masyarakat Melayu mengadopsi teknik dan pola dari Jawa. Pada 1920-an, teknik cetak saring digunakan untuk mempercepat produksi kain bermotif; produksi batik dengan malam dan cap mulai berkembang sekitar 1930.

- Subjek dan aksi: Peta jalur perdagangan, kain wax print hasil produksi Eropa, pasar Afrika Barat, lalu workshop batik di Semenanjung Malaya dengan teknik cetak saring dan cap.
- Ekspresi/bahasa tubuh: Explorasi dan koneksi; bukan dramatisasi sejarah peristiwa spesifik.
- Latar dan suasana: Peta kertas, laut/jalur perdagangan, tekstil Afrika, pasar/workshop Malaya; latar abstrak.
- Pencahayaan/warna: Cahaya laut/studio hangat, warna indigo, tanah liat, dan wax print cerah.
- Kamera/komposisi: Peta jalur → macro tekstil → split/comparison → sintesis; stabil.
- Gerakan animasi: Garis jalur perdagangan terbentuk; pola batik menjadi inspirasi desain cetak mekanis; tampilkan konteks pasar Afrika Barat dan workshop batik Malaya secara terpisah.
- Transisi: Collage sintesis masuk ke momen UNESCO.
- Prompt gambar/keyframe: Conceptual trade-route map, generic European textile factory, African wax-print textile in a West African market, and a separate Malayan batik workshop; 2.5D illustration; clearly illustrative, no specific historical events, no portraits, no fake documents.
- Prompt video: Trade routes draw; a European mechanical-print process creates wax-print cloth; cut to West African market context; then show a separate Malayan workshop using screen-print and wax-stamp techniques.
- Batasan/kontinuitas: Jangan membuat visual yang menyiratkan kain batik Indonesia langsung berubah menjadi African wax print. Tampilkan produksi mekanis Eropa dan adaptasi pasar Afrika Barat sebagai tahapan berbeda. Untuk Malaysia, jangan menampilkan migrasi pembatik sebagai fakta; tunjukkan adopsi teknik/pola dan perkembangan teknik cetak saring serta cap.

**Nuansa per paragraf:**

- Paragraf 30: Produsen Eropa meniru teknik batik Indonesia; wax print berkembang di Afrika Barat dan menjadi bagian dari identitas tekstil setempat, meski lilin jarang dipakai dalam produksinya.
- Paragraf 31: Batik Jawa memengaruhi tradisi tekstil di Semenanjung Malaya; cetak saring 1920-an dan batik malam-cap sekitar 1930.

### Bagian 5 — Pengakuan UNESCO dan Hari Batik Nasional

Berisi adegan 16, 17.

#### Adegan 16 — UNESCO 2009

**Fungsi:** Menampilkan pengakuan UNESCO 2009, alasan pengakuan, dan peran batik dalam kehidupan.
**Durasi perkiraan:** 0:50
**Kutipan voice (paragraf 32, 33):**

> Kemudian, tiba momen penentu dalam sejarah batik Indonesia. Pada 2 Oktober 2009, UNESCO secara resmi memasukkan Batik Indonesia ke dalam Daftar Perwakilan Warisan Budaya Takbenda Kemanusiaan.
> Pengakuan ini tidak hanya karena keindahan motif. Tapi juga karena teknik pembuatan, simbolisme, dan tradisi budaya yang menyertainya. UNESCO sendiri menjelaskan bahwa batik memiliki peran dalam berbagai tahap kehidupan masyarakat Indonesia.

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

- Paragraf 32: 2 Oktober 2009: UNESCO memasukkan batik Indonesia ke Daftar Perwakilan Warisan Budaya Takbenda Kemanusiaan.
- Paragraf 33: Pengakuan karena teknik, simbolisme, dan tradisi, bukan hanya keindahan; peran dalam berbagai tahap kehidupan.

#### Adegan 17 — Hari Batik Nasional

**Fungsi:** Menjelaskan pemanfaatan batik dalam kehidupan, makna penghargaan, Keppres 33/2009, dan momentum 2 Oktober.
**Durasi perkiraan:** 1:00
**Kutipan voice (paragraf 34, 35, 36):**

> Dari saat bayi lahir, kain batik dengan motif tertentu bisa digunakan sebagai kain gendongan yang dipercaya membawa keberuntungan. Kemudian, batik dikenakan untuk bekerja dan belajar.
> Motif khusus juga hadir dalam upacara pernikahan, kehamilan, pertunjukan wayang, hingga berbagai ritual tradisional. Batik melekat dalam momen-momen paling penting kehidupan.
> Dengan kata lain, batik bukan hanya seni atau pakaian. Batik adalah bagian dari kehidupan sosial dan kebudayaan masyarakat Indonesia.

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

- Paragraf 34: Bayi: kain gendongan untuk keberuntungan; sehari-hari: kerja/belajar.
- Paragraf 35: Motif khusus untuk pernikahan, kehamilan, wayang, ritual; batik melezat momen penting kehidupan.
- Paragraf 36: Batik bukan hanya seni/pakaian; bagian dari kehidupan sosial dan kebudayaan.

### Bagian 6 — Batik Kini dan Penutup

Berisi adegan 18, 19.

#### Adegan 18 — Batik kini

**Fungsi:** Menampilkan batik di era sekarang: beragam, dipakai berbagai kalangan, dan tetap berhubungan sejarah.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 37, 38):**

> Sebagai penghargaan terhadap warisan ini, pemerintah Indonesia menetapkan 2 Oktober sebagai Hari Batik Nasional melalui Keputusan Presiden Nomor 33 Tahun 2009. Setiap tahun, tanggal ini menjadi momentum untuk mengenakan, mengenal, dan melestarikan batik.
> Saat ini, batik terus berkembang. Motif dan desainnya semakin beragam. Batik tidak lagi hanya untuk acara resmi atau kalangan tertentu.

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

- Paragraf 37: Pemerintah menetapkan 2 Oktober sebagai Hari Batik Nasional melalui Keppres No. 33 Tahun 2009.
- Paragraf 38: Sekarang batik terus berkembang; motif/desain beragam; bukan hanya acara resmi/kalangan tertentu.

#### Adegan 19 — Penutup

**Fungsi:** Menegaskan makna di luar pakaian, merangkum cerita/perajin/nilai, dan menutup dengan refleksi.
**Durasi perkiraan:** 0:40
**Kutipan voice (paragraf 39, 40):**

> Anak muda, pekerja, pelajar, dan berbagai kalangan masyarakat sekarang dapat mengenakan batik dalam beragam kesempatan. Meski zaman berubah, batik tetap mempertahankan hubungan dengan sejarah dan identitas bangsa.
> Pada akhirnya, mengenakan batik bukan sekadar memilih pakaian dengan corak yang indah. Di balik setiap motif, ada cerita tentang perjalanan sejarah, pertemuan kebudayaan, keterampilan perajin, dan nilai yang diwariskan selama berabad-abad.
> Dengan mengenal sejarah batik, kita tidak hanya belajar tentang selembar kain. Kita memahami salah satu bagian penting dari perjalanan kebudayaan Indonesia.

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

- Paragraf 39: Anak muda, pekerja, pelajar memakai batik; meski berubah, tetap terhubung sejarah dan identitas.
- Paragraf 40: Memakai batik bukan sekadar pakaian indah; setiap motif membawa cerita sejarah, budaya, keterampilan, dan nilai. Mengenal sejarah batik = memahami kebudayaan Indonesia.

## Peta sinkronisasi narasi–visual

| Paragraf/Kalimat |                             Adegan | Nuansa visual                                                                                                              | Durasi adegan |
| ---------------: | ---------------------------------: | -------------------------------------------------------------------------------------------------------------------------- | ------------: |
|                1 |       1 — Kain yang ada di sekitar | Hari biasa: kantor, acara resmi, dan jalan-jalan; kain batik hadir sebagai bagian hidup.                                   |          0:30 |
|                2 |       1 — Kain yang ada di sekitar | Kain bukan hanya motif indah; sejarah, perpaduan budaya, dan nilai tersimpan di corak.                                     |          0:30 |
|                3 |          2 — UNESCO dan pertanyaan | Batik diakui UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan sejak 2009.                                                |          0:15 |
|                4 |          2 — UNESCO dan pertanyaan | Pertanyaan: bagaimana perjalanan batik menjadi identitas budaya Indonesia?                                                 |          0:15 |
|                5 |           3 — Kata batik dan malam | Kata batik dari bahasa Jawa; definisi KBBI: kain bergambar dengan malam dan pengolahan tertentu.                           |          0:35 |
|                6 |           3 — Kata batik dan malam | Malam bukan waktu, melainkan lilin yang dipakai dalam membatik; fungsi sebagai rintang pewarna.                            |          0:35 |
|                7 |           3 — Kata batik dan malam | Proses pelapisan malam dan pewarnaan bisa diulang; setiap ulangan menambahkan warna baru.                                  |          0:35 |
|                8 |          4 — Malam sebagai rintang | Setiap ulangan meningkatkan kerumitan corak; ada teknik lain yang lebih menarik.                                           |          0:25 |
|                9 |          4 — Malam sebagai rintang | Beberapa teknik pembuatan batik dikenal masyarakat; setiap teknik punya hasil yang berbeda.                                |          0:25 |
|               10 |          4 — Malam sebagai rintang | Batik tulis: canting, malam panas, titik dan garis manual; butuh ketelitian dan waktu lama.                                |          0:25 |
|               11 |    5 — Tiga teknik dan batik tulis | Kedua, batik cap: stempel tembaga, lebih cepat untuk pola berulang.                                                        |          0:30 |
|               12 |    5 — Tiga teknik dan batik tulis | Ketiga, batik lukis: kebebasan penuh, canting dan kuas, tanpa batasan pola.                                                |          0:30 |
|               13 |                      6 — Batik cap | Tiga teknik sudah ada, pertanyaan terbesar: sejak kapan Indonesia mengenal batik?                                          |          0:20 |
|               14 |                    7 — Batik lukis | Asal-usul belum dapat dipastikan; penelitian kain Sulawesi memberi petunjuk material.                                      |          0:15 |
|               15 |      8 — Sebab-sebab tidak tunggal | Penelitian 2022: kain biru-putih di Sulawesi, karbon abad ke-13/14, residu malam ditemukan.                                |          0:30 |
|               16 |      8 — Sebab-sebab tidak tunggal | Dugaan tenun di India, motif di Jawa; salah satu bukti material tertua batik rumit di Asia Tenggara.                       |          0:30 |
|               17 |                    9 — Temuan 2022 | Asal-usul tidak bisa disederhanakan satu tempat/masa; tapi berkembang di keraton Jawa.                                     |          1:00 |
|               18 |                    9 — Temuan 2022 | Di keraton Islam Jawa, batik bukan sekadar pakaian; mencerminkan kedudukan sosial dan tradisi.                             |          1:00 |
|               19 |    10 — Keraton, status, dan motif | Sebagian motif hanya untuk kalangan keraton; aturan penggunaan ketat.                                                      |          0:40 |
|               20 |    10 — Keraton, status, dan motif | Batik menyebar keluar keraton; pembatik dan keluarga kerajaan membawa tradisi ke berbagai daerah.                          |          0:40 |
|               21 |    11 — Sebar dan warisan keluarga | Membatik menjadi mata pencaharian; keterampilan diwariskan, terutama ibu ke anak perempuan.                                |          0:25 |
|               22 |    11 — Sebar dan warisan keluarga | Perkembangan menuju pesisir utara Jawa dan Madura; batik bertemu dengan dunia luar.                                        |          0:25 |
|               23 |    11 — Sebar dan warisan keluarga | Pesisir jadi jalur perdagangan; pedagang/pendatang membawa budaya dan seni.                                                |          0:25 |
|               24 | 12 — Pesisir dan jalur perdagangan | Batik pedalaman: corak teratur, warna kalem, simbolisme keraton.                                                           |          0:35 |
|               25 | 12 — Pesisir dan jalur perdagangan | Batik pesisir: terbuka terhadap pengaruh luar, warna beragam, bentuk bebas.                                                |          0:35 |
|               26 |        13 — Dua corak dan pengaruh | Pengaruh kebudayaan: kaligrafi Arab, bunga Eropa, phoenix Tionghoa, sakura Jepang, merak India/Persia.                     |          1:00 |
|               27 |        13 — Dua corak dan pengaruh | Perpaduan menunjukkan batik tumbuh dari tradisi lokal dan interaksi dengan dunia luar.                                     |          1:00 |
|               28 |               14 — Industri modern | Sekitar 1840, cap tembaga mulai digunakan di industri batik Jawa dan mempercepat penerapan pola berulang.                  |          0:40 |
|               29 |               14 — Industri modern | Batik gaya Indische berkembang melalui percampuran pengaruh budaya; sejumlah kain memakai pewarna sintetis.                |          0:40 |
|               30 |     15 — Ekspor: Afrika dan Malaya | Produsen Eropa meniru teknik batik Indonesia, lalu mengadaptasi Dutch wax untuk pasar Afrika Barat sejak akhir abad ke-19. |          1:00 |
|               31 |     15 — Ekspor: Afrika dan Malaya | Batik Jawa memengaruhi tradisi tekstil Semenanjung Malaya; cetak saring 1920-an dan batik malam-cap sekitar 1930.          |          1:00 |
|               32 |                   16 — UNESCO 2009 | 2 Oktober 2009: UNESCO memasukkan batik Indonesia ke Daftar Perwakilan Warisan Budaya Takbenda Kemanusiaan.                |          0:50 |
|               33 |                   16 — UNESCO 2009 | Pengakuan karena teknik, simbolisme, dan tradisi; peran dalam berbagai tahap kehidupan.                                    |          0:50 |
|               34 |           17 — Hari Batik Nasional | Bayi: kain gendongan untuk keberuntungan; sehari-hari: kerja/belajar.                                                      |          1:00 |
|               35 |           17 — Hari Batik Nasional | Motif khusus untuk pernikahan, kehamilan, wayang, ritual; batik melezat momen penting kehidupan.                           |          1:00 |
|               36 |           17 — Hari Batik Nasional | Batik bukan hanya seni/pakaian; bagian dari kehidupan sosial dan kebudayaan masyarakat Indonesia.                          |          1:00 |
|               37 |                    18 — Batik kini | Pemerintah menetapkan 2 Oktober sebagai Hari Batik Nasional melalui Keppres No. 33 Tahun 2009.                             |          0:40 |
|               38 |                    18 — Batik kini | Sekarang batik terus berkembang; motif/desain beragam; bukan hanya acara resmi/kalangan tertentu.                          |          0:40 |
|               39 |                       19 — Penutup | Anak muda, pekerja, pelajar memakai batik; meski berubah, tetap terhubung sejarah dan identitas.                           |          0:40 |
|               40 |                       19 — Penutup | Memakai batik bukan sekadar pakaian indah; setiap motif membawa cerita, budaya, keterampilan, dan nilai.                   |          0:40 |

## Pemeriksaan sinkronisasi mandiri

- Cakupan paragraf: 40/40 tercakup; setiap paragraf berada di satu adegan.
- Kutipan di adegan disalin dari `naskah-voice.md`; tidak ada narasi baru di arahan visual.
- Durasi adegan bersifat perkiraan; timing final mengikuti audio.
- Visual fakta/rekonstruksi sudah diberi batasan ilustrasi; klaim Afrika wax print tidak divisualisasikan sebagai transformasi langsung.
- Kontinuitas kain indigo, tangan anonim, palet, dan transisi sudah ditetapkan.
- Status ini **draft**; audit tahap 3 terhadap `naskah-voice.md` dan `arahan-video.md` masih wajib sebelum generate.

## Catatan produksi

- Simpan semua keyframe, audio, animasi, dan render di luar repository.
- Untuk generate, gunakan prompt per adegan, bukan satu prompt untuk video utuh, agar konsistensi lebih mudah dikontrol.
- Jika naskah berubah, perbarui kutipan, durasi, dan adegan yang terdampak; ulangi audit sinkronisasi.
