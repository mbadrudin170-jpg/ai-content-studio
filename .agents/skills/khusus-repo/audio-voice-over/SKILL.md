---
name: audio-voice-over
description: >-
  Wajib dibaca saat menyusun, memeriksa, atau merevisi berkas TTS siap-generate di `naskah-generate-audio/` untuk video panjang maupun pendek. Skill ini mengatur kesetiaan narasi terhadap `naskah-tts.md` dan mewajibkan setiap kalimat memiliki arahan style/delivery yang sesuai konteks agar pembacaan tidak monoton tanpa mengubah identitas suara atau makna. Untuk Google AI Studio/Gemini, setiap kalimat dipasangkan dengan `Style instructions` dan `Text` secara terpisah; untuk provider lain, gunakan mekanisme per kalimat yang benar-benar didukung dan tag resmi bila relevan. Skill ini juga mengatur konsistensi arahan universal lintas provider, dokumentasi tag, serta audit hasil sebelum dan sesudah generate.
metadata:
  scope: khusus-repo
  category: audio-production
---

# Skill Audio Voice-Over

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk struktur file audio **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `naskah.md` — naskah master/faktual, sumber kebenaran isi, alur, dan fakta;
- `naskah-tts.md` — adaptasi lisan dari naskah master untuk kelancaran pengucapan;
- `naskah-generate-audio/generate-aistudio.md` dan `generate-elevenlabs.md` — file instruksi generate TTS per provider, narasi tetap identik dengan `naskah-tts.md` dan setiap kalimat dipasangkan dengan arahan style/delivery melalui mekanisme resmi provider;
- `generate-video/arahan-animasi.md` — arahan musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing, dan perilaku gerak;
- `generate-video/arahan-video.md` — arahan visual dan pemicu SFX yang wajib tepat mengikuti kata/frasa narator.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

File di dalam `naskah-generate-audio/` adalah **lembar instruksi generate TTS per kalimat**, bukan naskah master atau dokumen penjelasan. File harus memisahkan arahan style/delivery dari teks yang dibacakan sehingga pengguna dapat memasukkan keduanya ke kontrol yang sesuai tanpa arahan style ikut diucapkan. Format tiap provider mengikuti antarmukanya: Google AI Studio memakai pasangan `Style instructions` dan `Text`, sedangkan provider lain memakai mekanisme resmi masing-masing.

`naskah.md` adalah naskah master yang menjaga fakta, konteks, dan alur. `naskah-tts.md` diturunkan darinya dengan penyesuaian diksi, susunan, panjang kalimat, dan tanda baca agar alami saat diucapkan. Bagian `Text`/narasi pada file provider harus identik dengan kalimat `naskah-tts.md`; arahan style disimpan terpisah dan tag resmi hanya digunakan sesuai kebutuhan serta dukungan provider. Folder `tag/` adalah dokumentasi referensi resmi, bukan teks yang dibacakan.

## Peran AI

Bertindak sebagai penghubung antara naskah final, peta style per kalimat, dokumentasi resmi provider, dan generator TTS. Jangan mengubah fakta atau makna naskah master; adaptasi lisan hanya dilakukan di `naskah-tts.md`; jangan mengarang tag atau mencampur format antarprovider. Pastikan kolom `Text` hanya berisi ucapan dan kolom `Style instructions` hanya berisi arahan performa; JSON/API, metadata teknis, dan arahan visual tidak boleh masuk ke kolom teks yang dibacakan.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- menyusun, memindahkan, atau memeriksa file di `naskah-generate-audio/` untuk video panjang/pendek dan provider tertentu;
- memeriksa apakah narasi file cocok dengan `naskah.md`;
- memeriksa atau merevisi tag TTS ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara;
- memastikan setiap kalimat pada file siap-generate memiliki arahan style/delivery yang terpisah dari teks ucapan dan semua tag inline sesuai dokumentasi provider;
- memastikan tidak ada heading, metadata, instruksi pemilihan suara, atau catatan teknis di file tersebut;
- membuat atau membandingkan lebih dari satu file `naskah-generate-audio/` untuk penyedia berbeda dan memastikan semuanya memakai arahan universal yang sama;
- menentukan tag atau mekanisme untuk provider tertentu setelah membaca dokumentasi resminya;
- memeriksa sinkronisasi performa voice-over dengan narasi dan aksi visual.

## Sumber dan batas file

- `naskah.md`: naskah master/faktual dan sumber kebenaran isi, fakta, konteks, serta alur. Bukan naskah yang wajib dibacakan kata demi kata.
- `naskah-tts.md`: adaptasi lisan dari `naskah.md`. Boleh menyesuaikan diksi, susunan, panjang kalimat, pengulangan yang membantu pendengaran, dan tanda baca, tetapi tidak boleh mengubah fakta, makna, kronologi, atau menambahkan klaim. Hanya berisi teks ucapan; tanpa tag atau instruksi produksi.
- `naskah-generate-audio/generate-<provider>.md`: lembar instruksi TTS per kalimat. Untuk Google AI Studio, setiap entri memuat `Style instructions` dan `Text` secara terpisah; untuk provider lain, gunakan kontrol atau tag resmi yang setara. Bagian teks ucapan harus identik dengan `naskah-tts.md` dan tidak boleh diubah, diringkas, ditambah, atau dihilangkan. Jangan memasukkan arahan style ke kolom teks. Hindari judul, metadata, timestamp, nomor segmen yang tidak diperlukan, JSON/API request, arahan visual, musik, ambience, SFX adegan, dan catatan editing.
- `tag/`: dokumentasi referensi tag resmi masing-masing provider. Dokumentasi tag tidak boleh disalin ke file siap-generate. Jangan mencampur tag antarprovider.
- `arahan-video.md`: sumber storyboard dan arahan visual, bukan input TTS. Jika SFX harus muncul tepat pada kata/frasa tertentu yang diucapkan narator, pemicu dan posisi presisinya wajib dicatat di sini sebagai bagian sinkronisasi adegan.
- `arahan-animasi.md`: sumber arahan musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi audio adegan, dan mixing. Untuk SFX yang terikat pada ucapan, dokumen ini mengikuti pemicu di `arahan-video.md` dan tidak boleh menggesernya. Skill ini tidak mengatur produksi audio adegan secara rinci; semua arahan tersebut bukan bagian file TTS.
- `tag/tag_elevenLabs.md` dan `tag/tag_google.md`: baca seluruh isi keduanya pada sesi kerja saat ini sebelum menyusun, memeriksa, atau mengubah file di `naskah-generate-audio/`. Bila ada penyedia lain, baca juga dokumentasi tag resminya. Jangan mengandalkan ingatan, ringkasan, atau daftar tag dari percakapan sebelumnya.
- Bila satu topik memiliki beberapa file provider, semuanya harus diturunkan dari naskah dan satu arahan universal yang sama; perbedaan hanya sintaks, format tag, dan mekanisme pengaturan.
- Simpan audio hasil generate dan seluruh media di luar repository.

Catatan: jangan memakai referensi `tag_voice.md` di root; file itu sudah tidak ada dan bukan sumber resmi.

## Format file siap-generate

- Simpan satu file per provider/situs di `<topik>/naskah-generate-audio/` dengan nama `generate-<provider>.md`, misalnya `generate-google-ai-studio.md` atau `generate-elevenlabs.md`.
- Semua provider memakai naskah dan peta performa per kalimat yang sama; yang berbeda hanya cara memasukkan arahan ke kontrol resmi provider.
- **Setiap kalimat yang diucapkan wajib memiliki arahan style/delivery tersendiri.** Tulis arahan itu secara eksplisit untuk setiap kalimat, termasuk ketika arahnya sama dengan kalimat sebelumnya. Arahan boleh sama pada beberapa kalimat berurutan bila kesinambungan cerita memerlukannya; variasikan ketika emosi, informasi, atau fungsi dramatik berubah. Jangan memaksakan perubahan emosi pada setiap kalimat.
- Untuk Google AI Studio/Gemini, tulis pasangan `Style instructions:` dan `Text:` untuk setiap kalimat. Satu pasangan berisi satu kalimat narasi dan satu arahan style yang hanya berlaku pada kalimat/turn tersebut. Jangan menaruh arahan style di dalam teks yang dibacakan.
- Jika antarmuka menyediakan editor screenplay/dialog per baris atau turn, masukkan setiap pasangan sebagai satu baris/turn dengan style masing-masing. Jika hanya tersedia satu kolom teks dan satu kolom style untuk satu generasi, proses pasangan satu per satu sesuai urutan naskah; jangan menggabungkan beberapa kalimat dengan style berbeda dalam satu generasi. Gabungkan hasil audio menurut urutan naskah saat editing.
- Untuk ElevenLabs atau provider lain, representasikan arahan setiap kalimat dengan kontrol atau tag performa resmi yang didukung provider. Periksa dokumentasinya; jangan menciptakan tag atau menganggap sintaks provider lain berlaku. Tag vokalisasi sesaat (napas, tawa, desah, dan sejenisnya) tetap hanya digunakan ketika peristiwa itu memang terjadi.
- Konten `Text`/narasi harus sama dengan kalimat pada `naskah-tts.md`, berurutan tanpa penambahan, penghilangan, atau perubahan makna. Label `Style instructions` adalah arahan produksi dan tidak boleh ikut ditempel ke kolom teks ucapan.
- Jangan gunakan JSON sebagai pengganti kontrol antarmuka AI Studio. JSON hanya digunakan bila memang membuat request melalui API dan diminta dalam alur kerja; bukan untuk ditempel sebagai naskah ke kolom teks.
- File boleh memakai label/struktur pemisah yang diperlukan untuk membedakan arahan style dari teks ucapan. Jangan memasukkan arahan visual, musik, ambience, SFX adegan, atau editing ke file TTS.
- Simpan audio hasil generate dan media di luar repository.

## Pembagian tanggung jawab

- `naskah.md`: naskah master/faktual; sumber kebenaran isi, fakta, konteks, dan alur.
- `naskah-tts.md`: adaptasi lisan dari naskah master; boleh mengubah cara penyampaian, bukan fakta atau makna.
- `naskah-generate-audio/generate-<provider>.md`: lembar input TTS yang memasangkan setiap kalimat identik dengan `naskah-tts.md` dan arahan style/delivery resmi provider; arahan tidak boleh ikut dibacakan.
- `tag/`: dokumentasi referensi tag resmi; bukan input generate.
- `arahan-video.md`: arahan visual; bukan input TTS.
- `arahan-video.md`: penentu pemicu SFX yang harus tepat mengikuti kata/frasa narator.
- `arahan-animasi.md`: arahan musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing, dan perilaku gerak; bukan input TTS. Untuk SFX terikat narasi, titik pemicu tetap mengikuti `arahan-video.md`.
- Model rujukan struktur file video panjang: `pola standar/` — `naskah.md` sebagai naskah master, `naskah-tts.md` sebagai adaptasi lisan, `naskah-generate-audio/` per provider untuk TTS final, `arahan-video.md` untuk arahan visual, dan `arahan-animasi.md` untuk audio pendukung.

## Aturan penempatan tag

- Arahan style/delivery wajib dipetakan secara eksplisit untuk setiap kalimat. Arahan ini berbeda dari tag vokalisasi sesaat: style mengatur cara seluruh kalimat disampaikan, sedangkan tag vokal seperti napas atau tawa hanya ditambahkan bila peristiwa itu benar-benar terjadi.
- Untuk provider yang memakai tag inline, tempel tag performa tepat sebelum kalimat yang dipengaruhinya. Gunakan posisi yang paling tepat menurut peta performa per kalimat; jangan menumpuk semua arahan di awal paragraf bila delivery berubah di tengahnya.
- Jangan membuat tag vokalisasi hanya untuk memenuhi kewajiban style. Setiap kalimat tetap harus mempunyai arahan delivery, tetapi tidak setiap kalimat harus memiliki napas, tawa, desah, atau efek vokal.
- Jangan menaruh arahan style sebagai teks yang akan dibacakan. Pada provider dengan kolom style terpisah, masukkan arahan ke kolom itu; pada provider berbasis tag, gunakan hanya sintaks resmi inline.
- Tag vokalisasi atau efek sesaat tidak wajib ada pada setiap kalimat. Gunakan hanya ketika peristiwa suara tersebut memang terjadi; kewajiban arahan style/delivery per kalimat tetap berlaku melalui mekanisme resmi provider.
- Jika ekspresi berubah di tengah dialog, letakkan tag baru tepat sebelum bagian yang berubah.
- Jika provider menjamin emosi berkelanjutan (mis. ElevenLabs), satu tag boleh menutup rentang sampai perubahan berikutnya; jika tidak dijamin, ulangi tag di posisi yang sama. Posisi perubahan tetap sesuai arahan universal; pengulangan bukan emosi baru.
- Jika beberapa tag diperlukan pada bagian yang sama, tulis berurutan sebelum bagian ucapan tersebut dan pastikan tidak saling bertentangan; ikuti format yang didukung provider.
- Tag berlaku untuk bagian yang dituju. Ulangi tag ketika bagian berikutnya perlu mempertahankan efek yang sama tetapi generator tidak menjamin efek sebelumnya berlanjut.
- Jangan menambahkan tag hanya untuk membuat dialog terdengar dramatis. Ekspresi harus sesuai konteks, karakter, dan maksud kalimat.
- Gunakan tag hanya saat ingin mengekspresikan sesuatu; selain itu cukup gunakan tanda baca. Jeda antar paragraf berbeda dengan jeda dalam paragraf; jangan menambah paragraf hanya untuk memperpanjang jeda. Jika ingin jeda lebih lama, gunakan tag jeda resmi provider.
- Jangan membaca nama pembicara, nomor segmen, atau instruksi pemilihan suara sebagai dialog.
- Gunakan hanya tag yang tercantum di dokumentasi resmi `tag/` untuk provider tersebut. Jangan membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.
- Jika tag tidak didukung provider, jangan menggantinya dengan tag hasil karangan. Hapus tag atau gunakan narasi polos; tentukan format yang benar berdasarkan dokumentasi provider.

## Model dan format tag per provider

### Arahan universal (sumber maksud)

Satu naskah boleh memiliki beberapa file provider. Semua file harus disampaikan dari satu arahan universal: urutan ekspresi, lokasi perubahan, emosi/intensitas, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan. Yang boleh berbeda hanya sintaks, format tag, dan mekanisme pengaturan yang diwajibkan provider. Jangan membuat interpretasi emosi, posisi perubahan, atau intensitas yang berbeda hanya karena provider berbeda.

Model arahan universal untuk setiap bagian naskah:

| Elemen           | Isi yang harus sama di semua provider                                           |
| ---------------- | ------------------------------------------------------------------------------- |
| Urutan           | Urutan seluruh ekspresi dari awal ke akhir                                      |
| Lokasi perubahan | Kata/frasa/kalimat tepat tempat emosi, penekanan, jeda, atau vokalisasi berubah |
| Emosi/intensitas | Emosi dan kekuatannya, bukan label sintaks                                      |
| Penekanan        | Kata/kalimat yang ditekankan                                                    |
| Tempo/karakter   | Laju dan gaya penyampaian yang ditetapkan secara eksplisit pada setiap kalimat |
| Style per kalimat | Arahan style/delivery untuk setiap kalimat; boleh berulang bila kesinambungan memerlukannya |
| Jeda             | Posisi dan panjang relatif jeda, termasuk jeda dari tanda baca                  |
| Vokalisasi       | Apakah ada, jenisnya, dan posisinya                                             |
| Keberlanjutan    | Efek yang berlanjut sampai perubahan berikutnya dan kapan harus diulang         |

Contoh: naskah "Ah, ternyata begitu. Saya tidak menyangka!" berarti "Ah," diucapkan terkejut atau sesuai konteks; setelah itu nada berubah menjadi kesal; "ternyata begitu. Saya tidak menyangka!" disampaikan kesal; urutan terkejut → kesal; perubahan tepat setelah "Ah,"; tanpa emosi tambahan.

Arahan universal adalah artefak perencanaan/audit, bukan isi `naskah.md` atau `naskah-tts.md`; keduanya tidak memuat tag atau instruksi TTS.

### ElevenLabs

- Rujuk `tag/tag_elevenLabs.md`.
- Format tag inline `[...]`; bukan format Gemini `<...>` atau style.
- Tag yang tersedia mencakup emosi, delivery/volume, pacing, reaksi manusia, aksen/karakter, efek suara, dan tag lama. Dokumentasi juga mengizinkan tag bahasa alami, tetapi tetap gunakan yang relevan dan didukung.
- Jangan memakai `<short pause>`, `<long pause>`, atau tag bertanda kurung sudut di file ElevenLabs; format tersebut bukan untuk ElevenLabs.
- Perubahan emosi = tag baru tepat sebelum bagian yang berubah; ikuti aturan carry-forward. Jika dokumentasi menjamin keberlanjutan, satu tag boleh menutup rentang sampai perubahan berikutnya; jika tidak, ulangi tag di posisi yang sama. Pengulangan bukan emosi baru.

### Google AI Studio / Gemini

- Rujuk `tag/tag_google.md` untuk aturan inline vocal tags dan dokumentasi resmi Gemini TTS untuk kontrol style terkini.
- **Setiap kalimat harus memiliki pasangan `Style instructions` dan `Text` sendiri.** Kolom `Style instructions` berisi arahan emosi, prosodi, tempo, penekanan, dan delivery; kolom `Text` hanya berisi kalimat yang diucapkan. Jangan menyisipkan instruksi style ke dalam transkrip karena dapat ikut dibacakan.
- Gunakan editor screenplay/line-by-line bila tersedia agar satu kalimat/turn dapat diberi style masing-masing. Jika antarmuka hanya memberi satu style untuk satu generasi, hasilkan setiap pasangan kalimat secara terpisah dan gabungkan audio sesuai urutan naskah. Jangan menganggap satu style prompt mengatur perubahan berbeda di tengah satu turn.
- Style tidak harus selalu berbeda. Pertahankan arahan yang sama pada kalimat berurutan ketika emosi dan fungsi narasinya berlanjut; ubah secara terukur saat cerita berpindah dari hook, penjelasan, ketegangan, kejutan, refleksi, atau penutup. Hindari pergantian emosi yang dibuat-buat hanya agar semua kalimat berbeda.
- Untuk API, padanan style turn-level berada di `speech_metadata.style`; JSON/API request bukan format yang ditempel ke kolom naskah AI Studio. Antarmuka Studio dan API adalah dua jalur input berbeda; jangan mencampur sintaksnya.
- Inline tags Gemini hanya untuk event vokal sesaat dan jeda yang didukung, bukan label emosi umum. Gunakan tag resmi dari dokumentasi yang berlaku; jangan mengarang tag seperti `<angry>` atau menganggap tag ElevenLabs `[...]` berlaku di Gemini.
- `<short pause>` dan `<long pause>` hanya digunakan bila didukung model/antarmuka target dan memang diperlukan. Jangan menganggap tag tersebut otomatis tersedia untuk provider lain.

### Umum

- Pastikan tag sesuai provider yang dipakai. Jangan mencampur tag ElevenLabs dan Gemini dalam satu file/voice.
- Jika provider/situs tidak jelas, tanyakan ke pengguna sebelum generate; jangan menebak.
- Dokumentasi teknis, panduan penggunaan tag, dan contoh tetap di `tag/` atau skill ini, bukan di file siap-generate.
- Satu topik boleh memiliki banyak file provider. Bandingkan semuanya lintas file: kata/urutan, lokasi perubahan emosi, urutan ekspresi, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan. Hanya sintaks/format/mekanisme boleh berbeda; perbaiki perbedaan makna/posisi. Jika elemen tidak didukung, laporkan keterbatasan; jangan mengganti emosi atau menambah efek pengganti diam-diam.

### Sinkronisasi naskah master, TTS, dan provider

- `naskah.md` adalah sumber kebenaran fakta, konteks, dan alur cerita.
- `naskah-tts.md` diturunkan dari `naskah.md` untuk kebutuhan lisan. Penyesuaian diksi, susunan, pemenggalan, dan tanda baca diperbolehkan selama fakta, makna, kronologi, dan maksud tetap sama.
- Jika ditemukan kesalahan fakta atau perubahan isi, koreksi `naskah.md` terlebih dahulu, lalu selaraskan `naskah-tts.md`.
- File provider harus mempertahankan kata-kata dan urutan `naskah-tts.md`; hanya tag resmi dan sintaks provider yang boleh ditambahkan.
- Tag TTS tidak boleh masuk ke `naskah.md` atau `naskah-tts.md`.
- Jika salah satu naskah berubah, periksa keterkaitannya lalu perbarui semua file turunan yang terdampak.
- Periksa juga `kerangka.md` bila naskah master berubah struktur/alur.

## Menentukan tag secara tepat

- **Emosi:** gunakan untuk emosi yang terdengar jelas pada bagian ucapan.
- **Vocalizations:** gunakan hanya jika karakter benar-benar melakukan vokalisasi seperti tertawa, batuk, atau menghela napas.
- **Delivery:** gunakan untuk cara menyampaikan ucapan, seperti berbisik atau berbicara perlahan.
- **Pacing:** gunakan untuk jeda/tempo, sesuai daftar tag provider.
- **Character:** gunakan bila memang diperlukan perubahan karakteristik suara yang didukung generator.
- **Sound effects:** tag hanya digunakan jika suara tersebut benar-benar merupakan bagian dari keluaran voice/TTS yang didukung provider dan diperlukan sebagai bagian dari suara yang diucapkan. SFX eksternal yang harus muncul tepat pada kata/frasa narator (misalnya bunyi benturan tepat setelah kata “terjatuh”) bukan tag TTS: tetapkan pemicu dan posisinya di `arahan-video.md`, lalu jelaskan realisasi teknisnya di `arahan-animasi.md`. SFX lingkungan/aksi umum, musik, dan ambience dicatat di `arahan-animasi.md`.

Jangan menambahkan vokalisasi atau efek suara yang tidak sesuai adegan. Jangan menggunakan tag suara karakter untuk mengganti pemilihan model suara pembicara.

## Standar penulisan TTS

- Dilarang menggunakan elipsis/titik tiga (`...` atau `…`) di `naskah-tts.md` maupun file `naskah-generate-audio/`.
- Jangan mengganti elipsis dengan tanda baca berulang seperti `,,`, `!!!`, atau kombinasi tanda baca dekoratif.
- Gunakan koma untuk jeda singkat, titik untuk mengakhiri kalimat, tanda tanya untuk intonasi pertanyaan, dan tanda seru hanya untuk penekanan yang sesuai konteks.
- Atur ritme dengan memecah kalimat terlalu panjang, menyusun ulang kalimat agar alami saat diucapkan, dan memakai paragraf pada batas alur yang wajar.
- Pilih perkiraan durasi berdasarkan kecepatan bicara realistis, bukan asumsi cepat. Untuk naskah Bahasa Indonesia, gunakan kisaran ± 130–140 kata/menit untuk perkiraan awal dan verifikasi setelah generate; naskah 125 kata kira-kira 50–60 detik pada kecepatan itu.
- Tulis semua angka sebagai kata (huruf) pada file siap-generate TTS, termasuk tahun, jumlah, dan ukuran, agar pelafalan natural dan sesuai TTS. Pengecualian: untuk Google AI Studio, angka boleh tetap dalam bentuk digit karena model sudah menangani pelafalan angka dengan baik; cukup pastikan angka ditulis jelas dan tidak ambigu.

- Terapkan aturan ini untuk semua provider. Jika naskah master memakai elipsis, adaptasikan tanda bacanya di `naskah-tts.md` tanpa mengubah makna.

## Paragraf, jeda, dan pemakaian tag

- Setiap kalimat wajib memiliki arahan style/delivery yang sesuai maksudnya. Arahan dapat berupa style prompt terpisah atau tag performa resmi sesuai provider; jangan membiarkan kalimat tanpa arahan penyampaian.
- Tag vokalisasi sesaat tetap selektif: gunakan hanya saat karakter benar-benar perlu tertawa, menghela napas, batuk, atau melakukan vokalisasi lain. Kewajiban style per kalimat tidak berarti menambahkan vokalisasi pada semua kalimat.
- Paragraf baru menambahkan jeda singkat pada nada bicara. Gunakan paragraf hanya pada batas alur/narasi yang memang perlu; jangan menambah paragraf sekunder hanya untuk membuat jeda lebih lama.
- Bila memerlukan jeda lebih panjang, gunakan tag jeda resmi provider (`<long pause>` untuk Gemini, `[long pause]` untuk ElevenLabs), bukan tambahan paragraf.
- Contoh: `aku akan kesana karena dia` satu paragraf; `aku akan kesana` lalu baris kosong lalu `karena dia` membuat jeda lebih panjang. Untuk jeda yang jauh lebih lama, pakai tag jeda resmi provider, bukan banyak paragraf.

## Prosedur penyusunan dan audit

1. Tentukan provider target dan model TTS; baca seluruh dokumentasi tag resmi provider (`tag_elevenLabs.md`, `tag_google.md`, atau dokumentasi penyedia lain). Pilih file yang ada di `naskah-generate-audio/` dengan nama `generate-<provider>.md`; jangan membuat file provider baru hanya untuk variasi.
2. Baca `naskah-tts.md` secara lengkap sebagai sumber teks untuk file siap-generate.
3. Susun atau verifikasi satu arahan universal: urutan ekspresi, lokasi perubahan, emosi/intensitas, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan.
4. Petakan setiap paragraf `naskah-tts.md` ke file provider. Pastikan urutan, jumlah paragraf, dan kata-kata sama.
5. Buat peta style/delivery untuk setiap kalimat sebelum menerapkan mekanisme provider. Pastikan setiap kalimat memiliki arahan eksplisit yang sesuai konteks; pertahankan arahan yang sama bila kesinambungan narasi membutuhkannya, dan ubah bila fungsi/emosi cerita berubah.
6. Terapkan arahan per kalimat dengan kontrol, style prompt, atau tag performa yang benar-benar didukung provider; untuk Google AI Studio buat pasangan `Style instructions` + `Text` terpisah per kalimat/turn. Jangan letakkan arahan di teks yang dibacakan; sesuaikan sintaks per provider.
7. Hapus konten yang tidak diperlukan dari setiap bidang input. Kolom `Text` hanya memuat narasi; kolom `Style instructions` hanya memuat arahan delivery. Jangan menaruh JSON/konfigurasi API, instruksi pemilihan voice, arahan visual, musik, ambience, SFX adegan, atau catatan editing pada kolom teks ucapan.
8. Periksa ulang kecocokan setiap pasangan: satu kalimat narasi dengan satu arahan style/delivery. Pastikan label style tidak terbaca sebagai ucapan dan urutan kalimat sama dengan `naskah-tts.md`.
9. Verifikasi setiap tag atau mekanisme style terhadap dokumentasi provider. Jika tidak didukung, jangan mengarang pengganti; laporkan keterbatasannya dan jangan mengklaim arahan tersebut sudah diterapkan.
10. Jika ada lebih dari satu file provider, bandingkan semuanya lintas file: kata/urutan, arahan style setiap kalimat, lokasi perubahan emosi, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan. Hanya sintaks/format/mekanisme yang boleh berbeda; perbaiki perbedaan makna/posisi. Periksa sinkronisasi dengan naskah dan, bila struktur berubah, perbarui `kerangka.md`.
11. Setelah generate, periksa pengucapan, konsistensi karakter suara, variasi delivery antarkalimat, jeda, potongan, tumpang tindih, dan sinkronisasi dengan visual. Catatan teknis hasil pemeriksaan tetap di luar bidang teks/style siap-generate.

## Pemeriksaan mutu

- `naskah-tts.md` harus setia pada fakta, makna, dan alur `naskah.md`; penyesuaian hanya untuk kelancaran lisan.
- Narasi file provider identik dengan `naskah-tts.md`: kata, urutan, dan tanda baca sama; tag tidak dihitung sebagai narasi.
- Tidak ada heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing.
- Setiap kalimat memiliki arahan style/delivery eksplisit yang sesuai konteks dan diterapkan melalui mekanisme resmi provider.
- Semua tag vokalisasi berasal dari dokumentasi resmi provider yang sesuai dan ditempel inline pada bagian yang dipengaruhi; tidak ada vokalisasi tambahan hanya untuk memenuhi style.
- Format tag benar untuk provider (`[...]` untuk ElevenLabs, `<...>` untuk Gemini); tidak ada campuran format atau tag antarprovider.
- Semua file provider pada satu topik memakai naskah dan arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.
- Lokasi perubahan emosi, urutan ekspresi, penekanan, jeda, dan vokalisasi sama di semua file; tidak ada arahan hilang atau tambahan.
- Paragraf dan jeda: jumlah paragraf mengikuti naskah; tidak ada paragraf berlebihan; jeda lebih panjang memakai tag resmi provider, bukan banyak paragraf.
- Setiap elemen yang tidak didukung satu provider dilaporkan sebagai keterbatasan; tidak diganti dengan emosi atau efek lain.
- Pemeriksaan teks hanya boleh diklaim konsistensi maksud dan penempatan arahan; jangan menyatakan audio identik tanpa generate dan dengarkan.
- Untuk Google AI Studio, setiap pasangan `Style instructions` dan `Text` dapat dimasukkan secara terpisah tanpa arahan style ikut terbaca sebagai ucapan; untuk provider lain, file mengikuti format input resmi masing-masing.
- Dokumentasi teknis dan panduan penggunaan tag tetap di `tag/` atau skill ini.
- Audio tidak terpotong, tidak tumpang tindih, dan sinkron dengan aksi/ekspresi visual.
- Performa voice-over tetap jelas dan sesuai naskah. Musik, ambience, dan SFX adegan diperiksa serta diatur melalui `arahan-animasi.md`, bukan file TTS.

## Penerapan untuk video panjang dan pendek

- **Panjang:** petakan style pada setiap kalimat dengan variasi delivery yang mengikuti alur, transisi emosi, dan jeda. Jaga kesinambungan karakter suara; jangan memakai satu delivery datar untuk seluruh narasi.
- **Pendek:** setiap kalimat hook, penjelasan, kejutan, atau penutup tetap memiliki arahan style yang tepat. Perubahan delivery harus terasa jelas tetapi hemat, tidak berlebihan hanya untuk mengisi durasi.
- Untuk kedua durasi, satu aksi/ekspresi per bagian ucapan lebih mudah dikelola daripada banyak tag berantai yang saling bersaing.

## Batas repository

- `naskah.md`, `naskah-tts.md`, dan `naskah-generate-audio/` adalah dokumen produksi; simpan di folder topik sesuai struktur repository.
- Audio hasil generate, musik, efek suara, dan video disimpan lokal di luar repository.
- Jangan menaruh media biner di repository dan jangan membuat folder `shorts/`.

## Gotchas

- Menaruh heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing di file `naskah-generate-audio/`.
- Menaruh tag TTS di `naskah.md` atau `naskah-tts.md`.
- Mengubah fakta atau makna ketika mengadaptasi `naskah.md` menjadi `naskah-tts.md`.
- Menganggap kedua naskah harus identik kata demi kata.
- Membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.
- Memakai tag dari provider yang tidak dipakai atau mencampur ElevenLabs/Gemini tanpa pemisahan.
- Menganggap `<short pause>` atau tag `<...>` otomatis tersedia di semua provider; memakai `[...]` di Gemini atau `<...>` di ElevenLabs.
- Membiarkan satu kalimat tanpa arahan style/delivery.
- Memaksakan style berbeda pada setiap kalimat meskipun kesinambungan emosi menuntut gaya yang sama.
- Menambah vokalisasi atau tag hanya agar dialog terdengar dramatis.
- Memasukkan musik, ambience, atau SFX eksternal ke dalam file TTS. SFX eksternal yang terikat tepat pada ucapan harus ditandai di `arahan-video.md` dan direalisasikan melalui `arahan-animasi.md`; SFX umum, musik, dan ambience dikelola di `arahan-animasi.md`.
- Mengandalkan `tag_voice.md` yang sudah tidak ada.
- Membiarkan tag mengubah kata-kata naskah atau membuat audio tumpang tindih/potongan.
- Membuat interpretasi emosi, posisi perubahan, penekanan, jeda, atau vokalisasi yang berbeda antarprovider hanya karena format tag berbeda.
- Mengarang tag/mekanisme yang tidak didokumentasikan, memakai tag emosi inline seperti `<angry>` di Gemini, menukar style level-turn dengan tag inline, atau memasukkan arahan style ke kolom teks yang dibacakan.
- Menyusun file provider secara independen tanpa membandingkan dengan arahan universal; atau memperbarui satu provider sementara lainnya di versi naskah/arahan lama.
- Menganggap elemen tidak didukung otomatis bisa ditiru dengan vokalisasi/efek tambahan; atau mengganti emosi dengan emosi lain.
- Mengklaim audio identik antarprovider tanpa generate dan dengarkan; pemeriksaan teks hanya membuktikan konsistensi maksud dan penempatan arahan.
- Mengabaikan pembaruan `kerangka.md` bila naskah berubah struktur/alur.
- Menyimpan file TTS final di root topik atau menggabungkan dua provider dalam satu file.
- Menganggap keberadaan file arahan berarti audio sudah siap; generate tetap memerlukan gate dan verifikasi output.
