# Arahan Audio — Proklamasi Kemerdekaan Indonesia 17 Agustus 1945

Dokumen panduan karakter dan performa narator. BUKAN file siap-tempel TTS. Tidak mengubah kata-kata naskah di `naskah-voice.md`.

## Karakter dasar suara

| Elemen           | Spesifikasi                                                                      |
| ---------------- | -------------------------------------------------------------------------------- |
| Usia kesan suara | Dewasa awal hingga pertengahan (35–45 tahun), terdengar matang dan berpengalaman |
| Warna/timbre     | Hangat, jernih, tidak terlalu tebal atau terlalu tipis                           |
| Kehangatan       | Tinggi, mendekatkan diri pada pendengar                                          |
| Kejernihan       | Tinggi, setiap kata terdengar jelas tanpa bergeser                               |
| Kedalaman        | Sedang, tidak terlalu rendah (bass) maupun terlalu tinggi                        |
| Wibawa           | Tinggi, terdengar seperti seseorang yang berwenang tetapi tidak sombong          |

## Bahasa, pelafalan, dan aksen

- Bahasa: Indonesia
- Pelafalan: Baku, ejaan yang jelas, tidak ada dialek daerah yang mencolok
- Aksen: Jakarta/Indonesia umum, neutral dan mudah dipahami audiens nasional

## Nada dasar narasi dan tingkat formalitas

- Nada dasar: Hormat, penuh dihargai, tidak dramatis berlebihan
- Tingkat formalitas: Formal namun alami (tidak kaku seperti pidatan resmi, tidak longgar seperti obrolan longgar)
- Nada diubah sesuai makna setiap bagian, tidak satu nada untuk seluruh naskah

## Tempo bicara, variasi kecepatan, jeda, dan panjang napas

- Tempo dasar: Sedang (tidak terlalu cepat, tidak terlalu lambat)
- Variasi kecepatan: Lebih cepat pada bagian tekanan (pemuda mendorong, debat), lebih lambat pada bagian penutup dan refleksi
- Jeda: Jeda pendek setelah titik koma, jeda panjang setelah titik dan sebelum bagian baru
- Panjang napas: Cukup panjang untuk satu kalimat, tidak terpaksa

## Intonasi, penekanan, artikulasi, dan dinamika volume

- Intonasi: Turun pada akhir pernyataan, naik pada pertanyaan retoris
- Penekanan: Pada kata kunci (17 Agustus, kemerdekaan, Soekarno, Hatta, PPKI, UUD 1945)
- Artikulasi: Jelas, tidak menyelorokan huruf akhir
- Dinamika volume: Sedang–tinggi pada bagian penting, sedang–rendah pada bagian refleksi

## Emosi dan delivery per bagian/paragraf

| Bagian naskah                                   | Emosi                                             | Delivery                                                                                                                                                                                                | Keterangan                                                     |
| ----------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Episode 1 — Pembukaan dan perayaan              | Hangat, menghargai                                | Sedang; nada naik ringan pada "17 Agustus 1945" dan "pukul sepuluh pagi"; penekanan pada "kemerdekaan Indonesia"                                                                                        | Membuka dengan ajakan menghargai                               |
| Episode 2 — Latar dan dua pendapat              | Serius, tegang; lalu kontras semangat vs khawatir | Sedang–lambat untuk bom dan PPKI; penekanan pada "6 Agustus" (Hiroshima), "9 Agustus 1945" (Nagasaki), dan "7 Agustus 1945" (pergantian BPUPK→PPKI); cepat pada bagian pemuda, lambat pada golongan tua | Menyelaraskan nada dengan situasi tegang                       |
| Episode 3 — Rengasdengklok dan penulisan naskah | Emosional, dramatis, lalu terkonsentrasi          | Cepat pada debat, lambat pada mediasi dan proses menulis                                                                                                                                                | Nada naik pada "debat yang panas"; nada tenang untuk penulisan |
| Episode 4 — Negara, berita, dan pengakuan       | Informatif, serius, historis                      | Sedang; lebih lambat pada tanggal dan istilah de jure/de facto                                                                                                                                          | Nada menjelaskan dampak dan pengakuan                          |
| Episode 5 — Warisan dan penutup                 | Menghargai, sunyi, harapan                        | Lambat pada monumen dan refleksi; naik ringan pada ajakan akhir                                                                                                                                         | Penutup dengan ajakan menghargai                               |

## Konsistensi karakter suara dari awal sampai akhir

- Karakter suara tidak berubah di seluruh naskah; hanya emosi dan intensitas yang menyesuaikan makna bagian.
- Tidak ada perubahan timbre, aksen, atau kecepatan dasar yang tidak terduga.
- Penekanan pada kata kunci konsisten dari awal hingga akhir.

## Kemampuan provider/model yang dipilih untuk mewujudkan arahan ini

- Provider: ElevenLabs (file di `arahan-voice/arahan-audio-elevenlabs.md`); model belum ditentukan.
- Jika provider mendukung kontrol emosi dan pacing, arahan di atas dapat diterjemahkan ke tag atau parameter yang sesuai.
- Jika provider tidak mendukung kontrol emosi secara granular, gunakan narasi polos dan atur emosi melalui editing audio setelah generate.

## Catatan

- Dokumen ini adalah panduan performa suara, bukan file TTS. File siap-generate tetap di `arahan-voice/arahan-audio-elevenlabs.md`.
- Jangan mengubah kata-kata naskah di `naskah-voice.md` berdasarkan dokumen ini.
