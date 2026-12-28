# Arahan Gerak dan Audio — Bagaimana Listrik Dihasilkan

**Status:** LENGKAP — siap diaudit pada gerbang T08; belum mengizinkan generate.
**Format keluaran:** YouTube Shorts vertikal 9:16 (1080 × 1920 sebagai kanvas acuan; sesuaikan hanya bila pipeline produksi menetapkan resolusi lain).
**Durasi:** mengikuti audio final; estimasi storyboard 90–100 detik bukan timing final.
**Sumber kebenaran:** `../naskah.md` untuk ucapan; `arahan-video.md` untuk urutan adegan, kutipan voice, aksi visual, dan pemicu pergantian shot; `../konsep-audio.md` untuk karakter narator.
**Arah produksi:** dokumenter nyata sebagai visual utama, gerak digital halus pada footage/foto, dan diagram 2D sederhana hanya untuk konsep yang tidak tampak. Jangan menambahkan animasi 3D kompleks hanya demi efek.

## Berkas adalah Prompt untuk Claude AI
Berkas ini disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, melengkapi `arahan-video.md` dengan perilaku gerak objek, musik latar, ambience, SFX umum, sinkronisasi, dan mixing per adegan, tanpa menggeser pemicu SFX terikat narasi yang sudah dicatat di `arahan-video.md`. Setiap prompt menyertakan informasi format/ukuran layar (vertikal 9:16 untuk YouTube Shorts) agar Claude tahu orientasi yang harus dibuat. Hindari kalimat ambigu; gunakan spesifikasi audio dan gerak yang dapat dieksekusi langsung. Pemicu SFX terikat narasi tidak boleh dipindahkan dari `arahan-video.md`; di sini hanya menjelaskan realisasi teknisnya dan merujuk titik pemicu yang sudah ada.

## Instruksi utama untuk Claude AI

Buat rencana gerak dan audio pendukung untuk video edukasi vertikal 9:16. Ikuti tujuh adegan dan urutan narasi di `arahan-video.md`. Dokumen ini adalah pelengkap, bukan storyboard baru.

1. Jangan mengubah, menambah, mengurangi, atau memparafrasekan narasi. Jangan mengubah urutan adegan maupun pemicu visual yang telah ditetapkan di `arahan-video.md`.
2. Jangan mengulang prompt footage, keyframe, komposisi, atau arahan kamera yang sudah ada di `arahan-video.md`. Fokus pada gerak objek/diagram, perilaku gerak foto, musik, ambience, SFX umum, sinkronisasi, dan mixing.
3. Utamakan gerak alami dari footage nyata. Untuk foto dokumentasi, gunakan pan/zoom digital sangat ringan bila membantu; jangan mengubah perspektif, bentuk, atau isi bukti pada foto. Jangan membuat foto seolah-olah bergerak atau merekam detail yang sebenarnya tidak ada.
4. Diagram generator dan diagram alur boleh 2D. Pertahankan satu desain magnet–gulungan kawat sepanjang adegan generator. Gerak harus menunjukkan perubahan gerak relatif, bukan membuat efek listrik ajaib. Garis medan adalah simbol penjelas.
5. Jangan membuat gerak turbin, poros, rotor, air, uap, angin, atau panel surya yang bertentangan dengan proses pada naskah. Jangan membuat panel surya memiliki bagian berputar.
6. Musik, ambience, dan SFX hanya memperkuat konteks. Hindari musik heroik/tegang, suara petir, percikan listrik, laser, whoosh berulang, atau bunyi futuristis yang tidak sesuai.
7. Tidak ada SFX yang diwajibkan tepat pada kata tertentu dalam storyboard saat ini. Jangan menciptakan pemicu sinkronisasi kata baru. Jika kelak ada SFX yang harus tepat pada ucapan, pemicu dan posisinya harus lebih dahulu dicatat di adegan terkait pada `arahan-video.md`.
8. Jangan menetapkan timestamp final dari perkiraan storyboard. Gunakan pemicu kalimat dan rentang relatif; setelah audio final tersedia, editor menyesuaikan titik masuk/keluar berdasarkan waveform dan ucapan yang benar-benar terdengar.
9. Jangan menampilkan teks caption di area 40% terbawah frame. Caption ditangani pada T13, satu baris maksimal empat kata, bukan bagian dari prompt audio/animasi ini.
10. Hasilkan hanya arahan/prompt produksi tertulis. Jangan mengklaim audio, footage, animasi, atau video sudah dibuat, didengar, ditonton, maupun diuji.

## Sistem gerak global

- **Footage dokumenter:** pertahankan gerak asli. Stabilkan hanya jika guncangan mengganggu pemahaman. Hindari slow motion yang mengubah persepsi kecepatan proses; gunakan hanya bila memang dibutuhkan untuk memperjelas detail dan tidak memberi kesan ukuran/kecepatan faktual yang salah.
- **Foto dokumentasi:** gerak digital opsional dan minimal—satu dorongan perlahan atau pan pendek per kemunculan. Jangan memakai efek 2.5D/parallax yang menciptakan kedalaman atau objek yang tidak ada dalam foto.
- **Diagram:** gerakkan satu variabel utama pada satu waktu. Tahan posisi sebelum dan sesudah perubahan agar penonton sempat memahami. Gunakan easing lembut; hindari bounce, overshoot, partikel, dan gerak dekoratif.
- **Mesin:** jangan menganimasikan poros/rotor yang tidak tampak pada footage seolah-olah terlihat. Bila hubungan mekanis tidak terlihat, gunakan diagram berlabel **SKEMA PENJELASAN**.
- **Transisi:** utamakan cut bersih sesuai pergantian ide pada `arahan-video.md`. Tidak perlu transisi preset pada setiap shot. Gunakan match cut hanya bila bentuk/arah gerak benar-benar membantu hubungan gagasan.
- **Gerak grafis:** panah dan simbol tampil sederhana, tidak bercahaya, tidak menyerupai arus listrik yang terlihat mata. Tidak ada angka teknis baru.
- **Pacing:** jangan memotong terlalu cepat. Pertahankan jeda visual pada konsep magnet–gulungan, perubahan DC–AC, dan urutan transformator agar informasi dapat diproses.

## Musik latar global

**Karakter:** instrumental modern minimal, edukatif, hangat, sedikit rasa ingin tahu. Gunakan tekstur ringan seperti soft pluck, muted keys, atau pad tipis; tanpa vokal dan tanpa melodi yang terlalu menonjol.

**Tempo dan intensitas:** tempo sedang dan stabil. Energi cukup untuk menjaga gerak Shorts, tetapi tidak terasa seperti trailer. Hindari beat berat, build-up dramatis, drop, atau ketegangan yang tidak ada dalam materi.

**Kontinuitas:**
- Musik masuk setelah hook mulai terbaca; jangan menutupi kata pertama.
- Pertahankan satu tema musik sepanjang video agar tujuh adegan terasa satu cerita.
- Lakukan perubahan tekstur/intensitas kecil pada perpindahan konsep, bukan pergantian lagu setiap adegan.
- Turunkan kepadatan musik selama definisi istilah dan penjelasan induksi elektromagnetik.
- Beri sedikit dorongan ritmis saat perbandingan air, angin, dan panel surya, lalu tenangkan kembali saat penutup.
- Akhiri dengan resolusi musik yang natural dan fade pendek setelah kalimat payoff selesai; jangan membuat ending trailer atau loop paksa.

**Prompt musik:**

> Create a subtle instrumental background track for a vertical 9:16 Indonesian educational science short, approximately 90–100 seconds but adaptable to the final narration edit. Use a warm, curious, modern minimal sound with soft plucks, muted keys, and a light atmospheric pad. Moderate steady tempo, restrained pulse, no vocals, no heroic orchestral build, no dramatic risers, no heavy bass drops, and no distracting lead melody. Keep space for a clear spoken Indonesian narrator. Slightly reduce density during technical explanations, add only a gentle rhythmic lift during the comparison of water, wind, and solar power, then resolve calmly at the final line. Provide clean edit points and a natural short ending.

## Ambience dan SFX global

Gunakan ambience hanya bila footage memang menampilkan atau mengisyaratkan lingkungan tersebut. Ambience tidak boleh dipaksakan ke diagram bersih. Hindari menumpuk banyak lapisan suara.

- **Pembangkit/ruang mesin:** low mechanical room tone yang halus; jangan menambahkan alarm, sirene, dentuman, atau suara mesin ekstrem.
- **Uap:** desis uap singkat dan lembut hanya saat visual benar-benar menampilkan uap. Jangan menyamakan desis uap dengan ledakan.
- **Turbin/generator:** dengung mekanis rendah yang stabil dan sangat pelan. Jangan gunakan suara listrik statis, petir, atau percikan.
- **Air:** ambience aliran air natural pada shot pembangkit hidro; jangan menutupi narasi.
- **Angin:** ambience angin tipis pada shot turbin angin; hindari hembusan badai.
- **Panel surya/inverter:** ambience luar ruang yang tenang. Bunyi elektronik kecil hanya opsional saat pergantian diagram ke inverter; jangan memberi kesan panel mengeluarkan bunyi.
- **Jaringan/rumah:** ambience ruang/lingkungan yang sangat tipis. Suara sakelar hanya bila footage memang memperlihatkan tindakan menyalakan sakelar; jika tidak, jangan tambahkan.
- **Diagram:** tidak perlu ambience realistis. Gunakan musik saja atau hening relatif agar penjelasan teknis terasa bersih.

SFX tidak harus hadir di setiap adegan. Jika suara yang sesuai tidak tersedia atau tidak memberi nilai informasi, lebih baik tidak digunakan.

## Arahan gerak dan audio per adegan

### Adegan 1 — Hook: putaran turbin dan generator

**Acuan visual:** Adegan 1 di `arahan-video.md`; footage turbin lalu generator.
**Pemicu:** mengikuti kutipan hook persis pada storyboard.

**Gerak:**
- Pertahankan rotasi asli mesin pada footage; jangan menambahkan putaran digital pada bagian yang tidak bergerak.
- Bila footage generator statis, biarkan statis. Perbedaan turbin bergerak dan generator sebagai mesin tujuan sudah cukup untuk membangun pertanyaan.
- Jangan tambahkan kilatan, aliran cahaya, atau efek listrik keluar dari generator.
- Potong ke shot berikutnya secara tegas, bukan transisi glitch atau zoom cepat.

**Audio:**
- Mulai dengan room tone industri yang sangat tipis jika footage memperlihatkan ruang mesin.
- Tambahkan low mechanical hum lembut di bawah shot mesin; hindari suara putaran yang terlalu keras.
- Musik masuk pelan setelah kata pembuka mulai terdengar, lalu stabil.
- Tidak perlu SFX whoosh saat cut turbin ke generator.

**Sinkronisasi dan mixing:** narasi selalu paling depan. Hum hanya mengikuti shot mesin dan berhenti saat berpindah ke konteks berbeda. Jangan memberi aksen suara yang mengesankan listrik sudah terlihat.

### Adegan 2 — Panas, uap, turbin, poros, generator

**Acuan visual:** Adegan 2 di `arahan-video.md`; sumber panas/uap, turbin, poros, generator.
**Pemicu:** pergantian shot mengikuti frasa panas, uap, bilah turbin, poros, generator, lalu sumber panas.

**Gerak:**
- Pada footage uap, pertahankan gerak uap asli. Jangan membuat aliran uap muncul dari pipa yang tidak mengeluarkannya.
- Pada footage turbin, pertahankan arah dan kecepatan putaran asli. Bila menggunakan diagram poros, gerakkan turbin dan poros sebagai satu rangkaian mekanis yang terhubung; generator mengikuti poros tanpa gerak yang terputus.
- Pada diagram urutan energi, tampilkan panah satu per satu: sumber panas → uap → turbin → poros → generator. Jangan animasikan semua panah sekaligus.
- Bila dua contoh sumber panas (pembakaran dan nuklir) ditampilkan, gunakan pergantian shot yang jelas. Jangan satukan keduanya dalam satu lokasi atau satu sistem pembakaran.
- Tahan diagram beberapa saat setelah hubungan poros–generator terbaca; jangan langsung memotong sebelum penonton memahami.

**Audio:**
- Ambience ruang mesin tipis menjadi dasar pada footage pembangkit.
- Desis uap lembut hanya saat uap terlihat; fade cepat ketika shot berganti ke poros/generator.
- Low mechanical hum dapat berlanjut dari turbin ke generator untuk memberi kontinuitas.
- Musik tetap stabil; turunkan sedikit kepadatan saat penjelasan poros agar definisi terdengar jelas.
- Tidak perlu SFX api, ledakan, reaktor berdengung dramatis, atau suara mekanis berlebihan.

**Sinkronisasi dan mixing:** perubahan ambience mengikuti shot, bukan setiap kata. Hum tidak boleh menutupi istilah “turbin”, “poros”, dan “generator”. Jangan menambahkan SFX yang wajib tepat pada kata karena storyboard tidak menetapkan pemicu tersebut.

### Adegan 3 — Mekanisme generator: magnet dan gulungan kawat

**Acuan visual:** Adegan 3 di `arahan-video.md`; satu diagram 2D konsisten.
**Pemicu:** mengikuti urutan kalimat pada kutipan voice adegan 3.

**Gerak:**
1. Mulai dari magnet dan gulungan dalam posisi yang jelas. Tahan sebentar agar penonton mengenali kedua komponen.
2. Gerakkan magnet perlahan relatif terhadap gulungan yang tetap. Jangan menggerakkan magnet dan gulungan bersamaan dengan kecepatan sama.
3. Saat gulungan dijelaskan, gunakan sorotan tipis yang mengikuti beberapa lilitan. Jangan menggandakan gulungan atau membuat kawat tumbuh tanpa akhir.
4. Garis medan muncul perlahan sebagai simbol penjelas. Pertahankan desain garis dan arah visual secara konsisten.
5. Saat narator mengatakan magnet saja belum menghasilkan arus, hentikan magnet dan biarkan indikator arus tetap tidak aktif.
6. Saat gerak relatif dimulai, gerakkan magnet; ubah representasi medan yang melewati area gulungan secara halus.
7. Aktifkan indikator arus sebagai simbol konsep setelah perubahan medan ditunjukkan. Jangan membuat lampu meledak terang atau kabel menyala.
8. Tahan diagram akhir sejenak saat istilah induksi elektromagnetik disebut agar penonton sempat menghubungkan nama dengan proses.

**Audio:**
- Tidak perlu ambience pembangkit atau suara mesin nyata selama diagram konseptual.
- Musik ditipiskan paling jelas di adegan ini, terutama ketika istilah “medan magnet” dan “induksi elektromagnetik” diucapkan.
- SFX gerak magnet tidak wajib. Jika digunakan, cukup bunyi geser mekanis yang sangat halus dan abstrak, bukan suara magnet menarik logam atau percikan listrik.
- Jangan memberi bunyi “arus menyala” yang menyesatkan seolah listrik menghasilkan suara khas.

**Sinkronisasi dan mixing:** gerak relatif dimulai pada kalimat yang menjelaskan magnet dan gulungan bergerak terhadap satu sama lain. Indikator baru aktif setelah visual perubahan medan terbaca. Musik dan SFX tidak boleh mendahului penjelasan sehingga memberi kesimpulan sebelum narator menyatakannya.

### Adegan 4 — Air dan angin juga memutar turbin

**Acuan visual:** Adegan 4 di `arahan-video.md`; footage hidro lalu turbin angin.
**Pemicu:** cut sesuai frasa “Air” dan “Angin”.

**Gerak:**
- Pada footage hidro, pertahankan aliran air yang benar-benar terekam. Jangan menambah pusaran atau mengubah arah aliran.
- Pada footage turbin angin, pertahankan rotasi bilah asli. Jangan mempercepat gerak agar tampak lebih dramatis.
- Jika foto digunakan, cukup satu pan/zoom lembut ke sumber air atau bilah turbin; jangan membuat bilah bergerak dari foto.
- Cut dari air ke angin secara bersih untuk menegaskan sumber penggerak yang berbeda.

**Audio:**
- Gunakan ambience air natural selama shot hidro dan fade sebelum shot angin.
- Gunakan ambience angin tipis pada shot turbin angin. Hindari suara badai, siulan ekstrem, atau desiran yang mengganggu.
- Musik mendapat sedikit dorongan ritmis saat berpindah dari air ke angin, tanpa menambah layer dramatis.
- Tidak perlu SFX benturan air, deru turbin, atau whoosh transisi.

**Sinkronisasi dan mixing:** ambience mengikuti lokasi yang tampak. Saat kata “angin” mulai diucapkan, ambience air turun dan ambience angin masuk secara halus. Narasi tetap dominan.

### Adegan 5 — Panel surya: jalur tanpa turbin

**Acuan visual:** Adegan 5 di `arahan-video.md`; panel fotovoltaik, diagram DC–inverter–AC, dan footage inverter.
**Pemicu:** pergantian mengikuti frasa panel surya, sel, arus searah, inverter, arus bolak-balik.

**Gerak:**
- Pada footage panel, gunakan gerak asli atau pan/zoom digital sangat ringan. Jangan menganimasikan panel seolah-olah berputar atau membuka.
- Pada diagram, tampilkan simbol cahaya menuju panel, lalu panah keluaran satu arah. Jangan membuat sinar matahari berubah menjadi petir atau cahaya di kabel.
- Saat inverter muncul, transisikan panah DC menjadi simbol gelombang AC melalui satu perubahan yang jelas. Pertahankan posisi panel dan inverter agar alur mudah diikuti.
- Jangan menggambar gelombang seolah-olah terlihat secara fisik di kabel. Simbol hanya berada pada diagram.
- Tahan diagram sesaat setelah perubahan DC ke AC selesai.

**Audio:**
- Ambience luar ruang yang sangat tipis pada footage panel; tidak perlu suara matahari atau efek sci-fi.
- Saat diagram tampil, ambience turun/hilang agar visual terasa bersih.
- Bunyi elektronik lembut boleh dipakai sekali saat perubahan simbol pada inverter, tetapi opsional dan sangat rendah. Tidak perlu bunyi saat panel menerima cahaya.
- Musik tetap ringan dan tidak menambah ketegangan.

**Sinkronisasi dan mixing:** perubahan simbol DC ke AC terjadi ketika narator menyebut inverter mengubah arus. Jangan mengaktifkan simbol AC lebih awal. Istilah arus searah dan arus bolak-balik harus tetap terdengar jelas.

### Adegan 6 — Jaringan listrik dan transformator

**Acuan visual:** Adegan 6 di `arahan-video.md`; saluran transmisi, transformator, diagram alur, rumah.
**Pemicu:** pergantian mengikuti kabel, transformator, menaikkan tegangan, menurunkan tegangan, rumah.

**Gerak:**
- Pada footage menara/kabel, gunakan gerak kamera asli atau pan perlahan mengikuti bentang jaringan. Jangan menambahkan garis cahaya bergerak di kabel.
- Pada diagram, gerakkan panah secara bertahap dari pembangkit ke transformator penaik, jaringan transmisi, transformator penurun, lalu distribusi/rumah.
- Bedakan dua fungsi transformator dengan label dan posisi diagram, bukan dengan angka atau efek ukuran yang dramatis.
- Saat menjelaskan tegangan naik lalu turun, cukup ubah indikator grafis sederhana (misalnya panah/tingkat simbol) tanpa angka. Jangan menambahkan spesifikasi.
- Pada shot rumah, pertahankan adegan natural. Lampu boleh terlihat menyala jika memang ada di footage; jangan tambahkan kilatan listrik di kabel.

**Audio:**
- Ambience luar ruang sangat tipis pada shot jaringan.
- Tidak perlu dengung tegangan tinggi, suara listrik mendesis, petir, atau percikan.
- Pada diagram, kurangi ambience dan pertahankan musik tipis.
- Saat pindah ke rumah, gunakan room tone hangat yang sangat halus bila sesuai footage.

**Sinkronisasi dan mixing:** panah diagram bergerak mengikuti urutan yang disebut narator. Jangan menggerakkan panah ke rumah sebelum proses penurunan tegangan dijelaskan. Narasi tetap dominan; musik sedikit menghangat pada bagian rumah.

### Adegan 7 — Payoff: sumber berbeda, hasil digunakan sehari-hari

**Acuan visual:** Adegan 7 di `arahan-video.md`; empat sumber energi dan rumah.
**Pemicu:** empat cut mengikuti urutan kata “panas, air, angin, atau cahaya matahari”, lalu shot rumah pada payoff.

**Gerak:**
- Pertahankan tiap footage sumber energi sebagai shot terpisah; jangan menggabungkan semua sumber menjadi satu fasilitas.
- Gunakan cut bersih dengan durasi yang cukup seimbang untuk panas/uap, air, angin, dan panel surya.
- Pada grid perbandingan, elemen masuk sederhana dan berhenti stabil. Jangan membuat ikon bergerak atau berputar tanpa tujuan.
- Saat kalimat “Cara mengubahnya menjadi listrik berbeda-beda” terdengar, pertahankan empat sumber sebagai empat panel terpisah.
- Pada “Hasil akhirnya sama”, transisikan grid ke footage rumah dengan satu cut bersih. Beri ruang visual untuk kalimat terakhir selesai.
- Jangan menambahkan CTA, tombol subscribe, atau animasi logo.

**Audio:**
- Ambience masing-masing sumber hanya muncul selama shot sumbernya dan tidak saling tumpang tindih berlebihan.
- Musik sedikit lebih terbuka pada montage empat sumber, lalu kembali tenang saat rumah tampil.
- Gunakan room tone rumah yang hangat dan rendah bila tersedia.
- Fade musik setelah kalimat payoff selesai, bukan sebelum kata terakhir.

**Sinkronisasi dan mixing:** empat shot mengikuti urutan narasi. Transisi ke rumah terjadi pada frasa hasil akhirnya sama. Jangan memotong shot penutup sebelum seluruh narasi selesai.

### Adegan 8 — Penutup: refleksi dan penghargaan energi

**Acuan visual:** Adegan 8 di `arahan-video.md`; empat sumber energi dan rumah.
**Pemicu:** empat cut mengikuti urutan kata “panas, air, angin, atau cahaya matahari”, lalu shot rumah pada payoff.

**Gerak:**
- Pertahankan tiap footage sumber energi sebagai shot terpisah; jangan menggabungkan semua sumber menjadi satu fasilitas.
- Gunakan cut bersih dengan durasi yang cukup seimbang untuk panas/uap, air, angin, dan panel surya.
- Pada kalimat “Memahami sumbernya membantu kita menghargai energi yang kita pakai setiap hari”, pertahankan shot rumah stabil dan tenang.
- Jangan menambahkan CTA, tombol subscribe, atau animasi logo.

**Audio:**
- Ambience masing-masing sumber hanya muncul selama shot sumbernya dan tidak saling tumpang tindih berlebihan.
- Musik sedikit lebih terbuka pada montage empat sumber, lalu kembali tenang saat rumah tampil.
- Gunakan room tone rumah yang hangat dan rendah bila tersedia.
- Fade musik setelah kalimat payoff selesai, bukan sebelum kata terakhir.

**Sinkronisasi dan mixing:** empat shot mengikuti urutan narasi. Transisi ke rumah terjadi pada frasa yang sesuai. Jangan memotong shot penutup sebelum seluruh narasi selesai. Narasi tetap dominan; musik di bawah narasi.

## Sinkronisasi, mixing, dan pemeriksaan teknis

### Urutan prioritas mixing

1. **Narasi:** paling jelas, stabil, tanpa clipping, dan seluruh kata mudah dipahami.
2. **Musik:** selalu di bawah narasi; lakukan ducking otomatis/manual ketika narasi aktif dan lebih banyak diturunkan pada istilah teknis.
3. **Ambience:** hanya mengisi ruang saat konteks visual sesuai; level rendah dan tidak wajib berlanjut saat diagram.
4. **SFX:** aksen seperlunya, singkat, tidak menarik perhatian melebihi informasi utama. Hapus SFX yang tidak menambah pemahaman.

Jangan menetapkan angka dB final sebelum mendengar audio dan memeriksa materi sumber. Atur berdasarkan keterbacaan narasi pada speaker ponsel dan headphone. Hindari limiter/kompresi agresif yang membuat ambience dan musik terangkat saat jeda.

### Sinkronisasi relatif

- Gunakan kutipan dan pemicu adegan pada `arahan-video.md` sebagai sumber urutan.
- Letakkan gerak utama pada kalimat yang menjelaskan aksi tersebut, bukan pada kalimat sebelumnya.
- Gunakan jeda alami narator untuk menahan diagram atau membiarkan ambience berubah.
- Timing akhir baru ditetapkan setelah audio final tersedia. Estimasi 90–100 detik tidak boleh dipakai sebagai timestamp frame-level.
- Jika durasi audio final berbeda, sesuaikan panjang shot/gerak tanpa mempercepat narasi atau mengubah urutan fakta.

### Checklist audit T08

- [x] Format vertikal 9:16 dan orientasi tercantum pada instruksi prompt.
- [x] Dokumen melengkapi, bukan mengulang, storyboard dan prompt pada `arahan-video.md`.
- [x] Delapan adegan memiliki arahan gerak dan audio yang relevan.
- [x] Musik memiliki karakter, tempo, intensitas, kontinuitas, perubahan, dan titik akhir.
- [x] Ambience dan SFX umum memiliki konteks serta batas penggunaan.
- [x] Tidak ada SFX yang dibuat wajib pada kata tertentu tanpa pemicu di `arahan-video.md`.
- [x] Sinkronisasi mengikuti kalimat/aksi; timestamp final ditunda sampai audio tersedia.
- [x] Mixing memprioritaskan narasi dan tidak menetapkan angka level tanpa pengujian.
- [x] Preferensi dokumenter dan diagram sederhana dipertahankan; tidak memaksakan 3D.
- [x] Tidak mengklaim audio/visual/video telah digenerate atau diperiksa.
- [ ] Uji sinkronisasi hasil render dan kualitas audio final belum dilakukan; berada di luar audit dokumen T08 dan memerlukan media final serta pemeriksaan operator.

**Hasil pemeriksaan dokumen T08:** LULUS untuk kelengkapan arahan tertulis per adegan, konsistensi dengan storyboard/naskah, rancangan musik/ambience/SFX, sinkronisasi relatif, dan mixing. Status ini tidak menyatakan media sudah dibuat atau diuji.
