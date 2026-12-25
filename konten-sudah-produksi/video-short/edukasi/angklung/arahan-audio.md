# Arahan Audio — Angklung

Status: DRAFT (menunggu persetujuan pengguna)
Topik: angklung
Format: video pendek, satu pembicara, audiens umum, Bahasa Indonesia
Naskah sumber: naskah-voice.md

## Karakter dasar suara

- Usia kesan: 30–40 tahun, dewasa, matang, terpercaya.
- Warna/timbre: hangat, jernih, dengan sedikit kedalaman.
- Kehangatan: tinggi, ramah, mengundang.
- Kejernihan: tinggi, artikulasi jelas.
- Kedalaman: sedang (bukan narator film dokumenter berat).
- Wibawa: sedang, terpercaya namun tidak kaku.

## Bahasa, pelafalan, dan aksen

- Bahasa: Indonesia baku namun alami, tidak kaku.
- Pelafalan: jelas, terutama istilah asing (UNESCO, diatonis, laras Barat) dan nama (Daeng Soetigna, Baduy, Dewi Sri).
- Aksen: Indonesia standar.

## Nada dasar dan tingkat formalitas

- Nada dasar: ramah, informatif, hangat. Tidak terlalu formal (bukan ceramah), tidak terlalu santai (bukan vlog).
- Tingkat formalitas: sedang, cocok untuk audiens umum.

## Tempo, variasi kecepatan, jeda, dan panjang napas

- Tempo dasar: sedang (sekitar 140–160 kata/menit).
- Variasi: sedikit lebih cepat pada bagian perkembangan (paragraf 4), sedikit lebih lambat pada bagian budaya (paragraf 3) dan penutup (paragraf 6).
- Jeda: pendek antar kalimat, sedang antar paragraf. Lebih panjang sebelum penutup.
- Panjang napas: kalimat tidak terlalu panjang; pecah kalimat panjang jika perlu.

## Intonasi, penekanan, artikulasi, dan dinamika volume

- Intonasi: naik pada hook, datar pada penjelasan, naik pada penekanan.
- Penekanan: "satu nada", "kerja sama", "Baduy", "Dewi Sri", "1938", "2010", "harmoni", "saling bekerja sama".
- Artikulasi: jelas, terutama istilah teknis.
- Dinamika volume: sedikit lebih keras pada hook dan klimaks (2010), sedikit lebih pelan pada bagian budaya dan penutup.

## Emosi dan delivery per bagian

### Paragraf 1 — Hook

Kutipan: "Satu angklung berbunyi sendiri. Tapi akor dan melodi butuh beberapa pemain."

- Emosi: penasaran, sedikit misterius, kontras.
- Delivery: suara menarik perhatian, mulai dengan intonasi yang mengundang rasa ingin tahu.

### Paragraf 2 — Penjelasan

Kutipan: "Alat musik itu berasal dari tanah Sunda dan merupakan warisan budaya Indonesia. Terbuat dari bambu, angklung memiliki cara bermain yang unik. Setiap angklung terdiri dari dua atau lebih tabung bambu. Saat digoyang, bagian bawahnya bergetar dan tabung-tabung itu menghasilkan satu nada. Karena itu, beberapa pemain harus bekerja sama agar nada-nada dari berbagai angklung membentuk akor dan melodi yang indah."

- Emosi: informatif, tenang, jelas.
- Delivery: netral-positif, artikulasi jelas, penekanan pada "satu nada" dan "kerja sama".

### Paragraf 3 — Budaya

Kutipan: "Namun, angklung bukan sekadar alat musik untuk hiburan. Sejak dahulu, angklung memiliki hubungan erat dengan kehidupan masyarakat, khususnya tradisi pertanian. Di beberapa daerah, angklung dimainkan dalam upacara menanam padi dan merayakan panen. Masyarakat Baduy, yang dianggap sebagai sisa-sisa masyarakat Sunda asli, memainkannya dalam ritual awal penanaman padi. Bagi masyarakat Sunda, tradisi ini juga berkaitan dengan penghormatan kepada Dewi Sri, yang dikenal sebagai Dewi Padi."

- Emosi: hormat, reflektif, hangat.
- Delivery: lembut, tempo sedikit lebih lambat, penekanan pada "Baduy" dan "Dewi Sri".

### Paragraf 4 — Perkembangan

Kutipan: "Seiring perkembangan zaman, angklung terus mengalami perubahan. Sekitar tahun 1938, muncul variasi angklung dengan tangga nada diatonis (laras Barat) yang dikenal sebagai angklung padaeng, sehingga alat musik ini bisa memainkan lebih banyak jenis lagu."

- Emosi: antusias, optimis.
- Delivery: sedikit lebih cepat dan energik, penekanan pada "1938" dan "lebih banyak jenis lagu".

### Paragraf 5 — UNESCO

Kutipan: "Hingga akhirnya, pada tahun 2010, UNESCO menetapkan angklung sebagai Warisan Budaya Takbenda Kemanusiaan."

- Emosi: bangga, tegas.
- Delivery: kuat, penekanan pada "2010" dan "UNESCO".

### Paragraf 6 — Penutup

Kutipan: "Dari sebatang bambu sederhana, lahirlah alat musik yang mengajarkan kita satu hal penting: untuk menghasilkan harmoni, setiap orang harus saling bekerja sama."

- Emosi: hangat, menginspirasi, reflektif.
- Delivery: lambat, lembut, dengan jeda. Penekanan pada "harmoni" dan "saling bekerja sama".

## Konsistensi karakter suara

Karakter suara (hangat, jernih, ramah) tetap konsisten sepanjang video. Variasi hanya pada tempo, intonasi, dan penekanan, bukan identitas suara.

## Kemampuan provider/model

- ElevenLabs v4: mendukung emosi, delivery, pacing, aksen/karakter. Tag `[curious]`, `[peaceful]`, `[thoughtful]`, `[proud]` sesuai.
- Google AI Studio (Gemini): mendukung style level-turn dan inline pause tags. `<short pause>` sesuai. Emosi level-turn via `speechMetadata.style`.

## Sinkronisasi dengan file TTS

- File `arahan-voice/arahan-audio-elevenlabs.md` menggunakan tag `[curious]`, `[peaceful]`, `[thoughtful]`, `[proud]` sesuai arahan universal di atas.
- File `arahan-voice/arahan-audio-google-ai-studio.md` menggunakan tag `<short pause>` sesuai arahan universal di atas.
- Perbedaan antarprovider hanya sintaks/format; arahan universal (urutan ekspresi, lokasi perubahan, emosi, penekanan, jeda, keberlanjutan) sama.

## Catatan

- File ini adalah dokumen arahan karakter dan performa suara, bukan file siap-generate TTS.
- File TTS final tetap di `arahan-voice/` sesuai provider.
- Status final memerlukan persetujuan pengguna.
