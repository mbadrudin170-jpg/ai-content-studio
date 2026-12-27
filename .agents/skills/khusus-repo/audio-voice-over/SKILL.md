---
name: audio-voice-over
description: >-
  Wajib dibaca saat menyusun, memeriksa, atau merevisi berkas TTS untuk video panjang maupun pendek. Skill ini menjaga kesetiaan narasi terhadap `naskah-generate-audio/generate-aistudio.md`, mengarahkan style/delivery secara kontekstual, dan mengatur pemilihan voice. Saat voice belum ditetapkan, skill wajib membaca `referensi-voice.md`, menyusun shortlist kandidat yang relevan untuk dipilih pengguna, serta mencatat kandidat dan keputusan di `konsep-audio.md`. Pemilihan mempertimbangkan kebutuhan cerita, kualitas voice, hasil uji sampel setara, dan konsistensi identitas kanal; bukan stereotip gender atau genre. Untuk Google AI Studio/Gemini, simpan arahan style pada `Style instructions:` dan naskah ucapan pada `Text:` di `generate-aistudio.md`, lalu pilih voice melalui kontrol resmi. ElevenLabs memakai narasi + tag inline. Provider lain mengikuti mekanisme masing-masing. Skill ini juga mengatur tag resmi, dokumentasi provider, dan audit hasil generate.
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
- `naskah-generate-audio/generate-aistudio.md` — input Google AI Studio berisi `Style instructions:` dan `Text:` sebagai adaptasi lisan dari naskah master untuk kelancaran pengucapan;
- `generate-aistudio.md` dan `generate-elevenlabs.md` — file input generate TTS per provider; narasi harus identik dengan bagian `Text:` dari `generate-aistudio.md`, sementara arahan style/delivery disesuaikan melalui mekanisme resmi masing-masing (`Style instructions:` + `Text:` untuk Google AI Studio, narasi + tag inline untuk ElevenLabs);
- `generate-video/arahan-animasi.md` — arahan musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing, dan perilaku gerak;
- `generate-video/arahan-video.md` — arahan visual dan pemicu SFX yang wajib tepat mengikuti kata/frasa narator.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Kerangka file saat audit konten

Saat command `/audit-konten` dijalankan, sebelum audit isi dimulai wajib disiapkan empat file generate: `generate-video/arahan-video.md`, `generate-video/arahan-animasi.md`, `naskah-generate-audio/generate-aistudio.md`, dan `naskah-generate-audio/generate-elevenlabs.md`, serta `konsep-audio.md` di root folder topik. Buat hanya file yang belum ada. Kedua file arahan dibuat dengan judul, status `BELUM DIISI`, dan heading minimal yang ditetapkan command; kedua file provider TTS dibuat benar-benar kosong (0 byte); `konsep-audio.md` dibuat dengan status `BELUM DIISI` serta kerangka minimal kebutuhan suara, kandidat voice, dan keputusan voice. Jangan menimpa atau mengosongkan file yang sudah ada. Verifikasi keberadaan semua file setelah pembuatan. File provider yang ada tetapi kosong berstatus `BELUM DIISI`, bukan `BELUM TERSEDIA`; keberadaan file kosong hanya memenuhi struktur, bukan kesiapan generate. Jika pembuatan atau verifikasi gagal, hentikan audit dan laporkan file yang gagal.

## Tujuan

File di dalam `naskah-generate-audio/` adalah **input generate TTS**. Untuk Google AI Studio, file `generate-aistudio.md` memisahkan arahan style/delivery dari teks yang dibacakan melalui dua bagian berlabel: `Style instructions:` dan `Text:`. Arahan dipilih berdasarkan situasi, konteks, tujuan narasi, suasana adegan, dan perkembangan emosi cerita. Jangan membuat arahan baru untuk setiap kalimat atau membagi naskah menjadi segmen tetap. Untuk provider lain, gunakan kontrol style global/arahan resmi atau tag inline sesuai mekanisme masing-masing.

`naskah.md` adalah naskah master yang memiliki `Peta Struktur Cerita` dan bagian `Naskah TTS`. Bagian `Text:` pada `generate-aistudio.md` diturunkan hanya dari `Naskah TTS`, dengan penyesuaian diksi, susunan, panjang kalimat, dan tanda baca agar alami saat diucapkan; peta struktur tidak boleh ikut dibacakan. Teks yang dibacakan pada file provider harus identik dengan bagian `Text:` dari `generate-aistudio.md`; arahan style tidak ikut dibacakan dan ditentukan dari situasi narasi secara utuh. Tag resmi hanya digunakan sesuai kebutuhan serta dukungan provider. Folder `tag/` adalah dokumentasi referensi resmi, bukan teks yang dibacakan.

## Peran AI

Bertindak sebagai penghubung antara naskah final, situasi cerita, dokumentasi resmi provider, dan generator TTS. Jangan mengubah fakta atau makna naskah master; adaptasi lisan hanya dilakukan di bagian `Text:` `naskah-generate-audio/generate-aistudio.md`; jangan mengarang tag atau mencampur format antarprovider. Pilih arahan style yang membuat penyampaian mengikuti situasi dan perkembangan cerita secara alami, tanpa pemenggalan mekanis. Pastikan teks ucapan terpisah dari arahan style; JSON/API, metadata teknis, dan arahan visual tidak boleh masuk ke bagian `Text:` yang dibacakan.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- menyusun, memindahkan, atau memeriksa file di `naskah-generate-audio/` untuk video panjang/pendek dan provider tertentu;
- memeriksa apakah narasi file cocok dengan `naskah.md`;
- memeriksa atau merevisi tag TTS ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara;
- memastikan arahan style/delivery sesuai situasi, konteks, dan perkembangan cerita, tanpa kewajiban membuat arahan baru untuk setiap kalimat atau segmen;
- memastikan tidak ada heading, metadata, instruksi pemilihan suara, atau catatan teknis di file tersebut;
- membuat atau membandingkan lebih dari satu file `naskah-generate-audio/` untuk penyedia berbeda dan memastikan semuanya memakai arahan universal yang sama;
- menentukan tag atau mekanisme untuk provider tertentu setelah membaca dokumentasi resminya;
- memeriksa sinkronisasi performa voice-over dengan narasi dan aksi visual.

## Sumber dan batas file

- `naskah.md`: naskah master/faktual berisi `Peta Struktur Cerita` non-ucapan dan `Naskah TTS`; hanya bagian `Naskah TTS` yang menjadi sumber teks untuk adaptasi provider.
- `naskah-generate-audio/generate-aistudio.md`: input siap-generate Google AI Studio. Berisi dua bagian berlabel: `Style instructions:` (arahan delivery kontekstual untuk seluruh narasi, tidak dibacakan) dan `Text:` (adaptasi lisan dari bagian `Naskah TTS` pada `naskah.md`). Pada bagian `Text:`, boleh menyesuaikan diksi, susunan, panjang kalimat, pengulangan yang membantu pendengaran, dan tanda baca, tetapi tidak boleh mengubah fakta, makna, kronologi, atau menambahkan klaim. Jangan menaruh label emosi, tag nonresmi, judul, metadata, atau catatan produksi di `Text:`; tag event vokal/jeda resmi Gemini hanya bila didukung dan benar-benar diperlukan.
- `naskah-generate-audio/generate-<provider>.md`: input TTS untuk provider lain. Narasi harus identik dengan bagian `Text:` dari `generate-aistudio.md`; yang berbeda hanya mekanisme resmi provider. Google AI Studio sudah memakai `generate-aistudio.md` dengan `Style instructions:` + `Text:`. ElevenLabs memakai narasi satu blok + tag inline resmi bila diperlukan, tanpa label `Style instructions`. Provider lain memakai kontrol style global/arahan resmi atau tag resmi sesuai dokumentasinya. Jangan memaksa style per kalimat atau membagi naskah menjadi segmen tetap. Hindari judul, metadata, timestamp, nomor segmen yang tidak diperlukan, JSON/API request, arahan visual, musik, ambience, SFX adegan, dan catatan editing.
- `tag/`: dokumentasi referensi tag resmi masing-masing provider. Dokumentasi tag tidak boleh disalin ke file siap-generate. Jangan mencampur tag antarprovider.
- `referensi-voice.md` di root repository: katalog kandidat voice Google AI Studio yang telah dikumpulkan. Wajib dibaca sebelum merekomendasikan nama voice dari katalog tersebut. Gunakan hanya nama dan atribut yang benar-benar tercantum; jika gender, karakter, atau pitch tidak tersedia/ambigu, tandai belum terverifikasi dan jangan menebaknya.
- `konsep-audio.md` di root folder setiap topik video panjang maupun pendek: catatan perencanaan identitas suara, shortlist kandidat yang menunggu pilihan pengguna, dan keputusan voice final. File ini bukan input TTS dan tidak ditempatkan di dalam `naskah-generate-audio/`.
- `arahan-video.md`: sumber storyboard dan arahan visual, bukan input TTS. Jika SFX harus muncul tepat pada kata/frasa tertentu yang diucapkan narator, pemicu dan posisi presisinya wajib dicatat di sini sebagai bagian sinkronisasi adegan.
- `arahan-animasi.md`: sumber arahan musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi audio adegan, dan mixing. Untuk SFX yang terikat pada ucapan, dokumen ini mengikuti pemicu di `arahan-video.md` dan tidak boleh menggesernya. Skill ini tidak mengatur produksi audio adegan secara rinci; semua arahan tersebut bukan bagian file TTS.
- `tag/tag_elevenLabs.md` dan `tag/tag_google.md`: baca seluruh isi keduanya pada sesi kerja saat ini sebelum menyusun, memeriksa, atau mengubah file di `naskah-generate-audio/`. Bila ada penyedia lain, baca juga dokumentasi tag resminya. Jangan mengandalkan ingatan, ringkasan, atau daftar tag dari percakapan sebelumnya.
- Bila satu topik memiliki beberapa file provider, semuanya harus diturunkan dari naskah dan satu arahan universal yang sama; perbedaan hanya sintaks, format tag, dan mekanisme pengaturan.
- Simpan audio hasil generate dan seluruh media di luar repository.

Catatan: jangan memakai referensi `tag_voice.md` di root; file itu sudah tidak ada dan bukan sumber resmi.

## Format file siap-generate

- Simpan satu file per provider/situs di `<topik>/naskah-generate-audio/`. Nama baku provider utama proyek ini adalah `generate-aistudio.md` untuk Google AI Studio dan `generate-elevenlabs.md` untuk ElevenLabs. Provider tambahan menggunakan `generate-<provider>.md`.
- Semua provider memakai teks narasi dan maksud performa yang sama; yang berbeda hanya cara memasukkan arahan ke kontrol resmi provider.
- Tentukan style berdasarkan situasi secara menyeluruh: siapa yang berbicara, kepada siapa, tujuan penyampaian, suasana adegan, bobot informasi, dan perkembangan emosi cerita dari awal hingga akhir. Arahan harus membuat narator terdengar merespons konteks, bukan membacakan seluruh naskah dengan nada datar.
- **Jangan membuat style wajib per kalimat dan jangan membagi naskah menjadi segmen tetap.** Berikan arahan yang sesuai dengan situasi narasi. Jelaskan perjalanan delivery secara alami, misalnya tenang ketika memberi konteks, lebih tegang ketika konflik meningkat, lebih cepat saat aksi memuncak, lalu lebih lembut ketika refleksi atau penutup—hanya bila sesuai isi cerita.
- Arahan style boleh mencakup perubahan suasana sepanjang naskah, tetapi tidak perlu memetakan setiap kalimat, menetapkan batas segmen, atau mengulang instruksi yang sama berkali-kali. Pertahankan kesinambungan karakter suara dan biarkan teks serta tanda baca membantu model memahami konteks.
- Untuk Google AI Studio/Gemini, gunakan `Style instructions` yang ringkas tetapi cukup kontekstual untuk teks yang digenerate, lalu masukkan seluruh naskah pada kolom `Text`. Di `generate-aistudio.md`, simpan keduanya sebagai dua bagian berlabel `Style instructions:` dan `Text:`. Arahan dapat menjelaskan bagaimana delivery berkembang mengikuti situasi cerita. Jangan menyisipkan instruksi style ke dalam teks yang dibacakan dan jangan otomatis memecah naskah menjadi beberapa generasi. Pisahkan generasi hanya bila ada batas teknis nyata, perubahan pembicara, atau kebutuhan produksi yang memang tidak dapat ditangani dalam satu generasi.
- Untuk ElevenLabs atau provider lain, gunakan kontrol style global atau arahan performa yang tersedia secara resmi. Tambahkan tag inline hanya pada titik perubahan atau vokalisasi sesaat yang memang perlu dan didukung; jangan memberi tag baru pada setiap kalimat.
- Teks ucapan harus sama dengan bagian `Text:` dari `generate-aistudio.md`, berurutan tanpa penambahan, penghilangan, atau perubahan makna. Bagian `Style instructions:` adalah instruksi produksi dan tidak boleh ikut dibacakan.
- Jangan gunakan JSON sebagai pengganti kontrol antarmuka AI Studio. JSON hanya digunakan bila memang membuat request melalui API dan diminta dalam alur kerja; bukan untuk ditempel sebagai naskah ke kolom teks.
- Jangan memasukkan arahan visual, musik, ambience, SFX adegan, atau editing ke file TTS.
- Simpan audio hasil generate dan media di luar repository.

## Pembagian tanggung jawab

- `naskah.md`: naskah master/faktual; sumber kebenaran isi, fakta, konteks, dan alur.
- `naskah-generate-audio/generate-aistudio.md`: input Google AI Studio yang memuat `Style instructions:` + `Text:`; bagian `Text:` adalah adaptasi lisan dari naskah master dan boleh mengubah cara penyampaian, bukan fakta atau makna.
- `naskah-generate-audio/generate-<provider>.md`: input TTS untuk provider lain; narasi harus identik dengan bagian `Text:` dari `generate-aistudio.md`, dan arahan style disesuaikan melalui mekanisme resmi provider; arahan tidak boleh ikut dibacakan.
- `tag/`: dokumentasi referensi tag resmi; bukan input generate.
- `arahan-video.md`: arahan visual; bukan input TTS.
- `arahan-video.md`: penentu pemicu SFX yang harus tepat mengikuti kata/frasa narator.
- `arahan-animasi.md`: arahan musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing, dan perilaku gerak; bukan input TTS. Untuk SFX terikat narasi, titik pemicu tetap mengikuti `arahan-video.md`.
- Model rujukan struktur file video panjang: `pola standar/` — `naskah.md` sebagai naskah master, `naskah-generate-audio/generate-aistudio.md` sebagai input Google AI Studio dengan `Style instructions:` + `Text:`, `naskah-generate-audio/` per provider untuk TTS final, `arahan-video.md` untuk arahan visual, dan `arahan-animasi.md` untuk audio pendukung.

## Aturan penempatan tag

- Arahan style/delivery ditentukan berdasarkan situasi dan konteks narasi. Arahan dapat berlaku untuk keseluruhan naskah dan berubah secara alami ketika suasana, tujuan, atau emosi cerita berubah.
- Jangan membuat arahan style wajib untuk setiap kalimat dan jangan menetapkan pembagian segmen tetap. Pilih titik perubahan hanya ketika konteks memang membutuhkan perubahan delivery.
- Untuk provider yang memakai tag inline, tempatkan tag performa resmi pada bagian yang dipengaruhi. Gunakan tag hanya untuk fungsi yang benar-benar didukung provider; jangan menumpuk tag tanpa alasan atau mengulangnya pada setiap kalimat.
- Tag vokalisasi sesaat berbeda dari arahan style. Gunakan napas, tawa, desah, batuk, dan sejenisnya hanya ketika peristiwa suara tersebut memang terjadi.
- Jika beberapa tag diperlukan pada bagian yang sama, pastikan tidak saling bertentangan dan ikuti format resmi provider.
- Jangan menaruh arahan style sebagai teks yang akan dibacakan. Pada provider dengan kolom style terpisah, masukkan arahan ke kolom tersebut; pada provider berbasis tag, gunakan hanya sintaks resmi inline.
- Jangan menambahkan tag hanya agar dialog terdengar dramatis. Ekspresi harus sesuai konteks, karakter, dan maksud kalimat.
- `naskah.md` boleh memakai paragraf untuk keterbacaan, tetapi bagian `Text:` dan file ElevenLabs tidak memakai paragraf atau baris kosong; isinya satu blok teks berkesinambungan, sedangkan `generate-aistudio.md` memakai dua bagian berlabel. Jangan menambah paragraf hanya untuk memperpanjang jeda; gunakan mekanisme jeda resmi provider bila memang diperlukan.
- Jangan membaca nama pembicara, nomor segmen, atau instruksi pemilihan suara sebagai dialog.
- Gunakan hanya tag yang tercantum di dokumentasi resmi `tag/` untuk provider tersebut. Jangan membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.
- Jika tag tidak didukung provider, jangan menggantinya dengan tag hasil karangan. Hapus tag atau gunakan narasi polos; tentukan format yang benar berdasarkan dokumentasi provider.

## Model dan format tag per provider

### Arahan universal (sumber maksud)

Satu naskah boleh memiliki beberapa file provider. Semua file harus mengikuti maksud performa universal yang sama: suasana utama, perkembangan emosi, tujuan penyampaian, titik perubahan delivery yang memang diperlukan, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan. Yang boleh berbeda hanya sintaks, format tag, dan mekanisme pengaturan yang diwajibkan provider. Jangan membuat interpretasi emosi atau intensitas yang berbeda hanya karena provider berbeda.

Model arahan universal untuk setiap bagian naskah:

| Elemen            | Isi yang harus sama di semua provider                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| Urutan            | Urutan seluruh ekspresi dari awal ke akhir                                                      |
| Situasi perubahan | Bagian cerita ketika suasana, tujuan, atau emosi memang berubah dan delivery perlu menyesuaikan |
| Emosi/intensitas  | Emosi dan kekuatannya, bukan label sintaks                                                      |
| Penekanan         | Kata/kalimat yang ditekankan                                                                    |
| Tempo/karakter    | Laju dan gaya penyampaian yang sesuai dengan situasi narasi                                     |
| Kesinambungan     | Karakter suara dan delivery tetap alami sepanjang narasi                                        |
| Jeda              | Posisi dan panjang relatif jeda, termasuk jeda dari tanda baca                                  |
| Vokalisasi        | Apakah ada, jenisnya, dan posisinya                                                             |
| Keberlanjutan     | Efek yang berlanjut sampai perubahan berikutnya dan kapan harus diulang                         |

Contoh: naskah "Ah, ternyata begitu. Saya tidak menyangka!" berarti "Ah," diucapkan terkejut atau sesuai konteks; setelah itu nada berubah menjadi kesal; "ternyata begitu. Saya tidak menyangka!" disampaikan kesal; urutan terkejut → kesal; perubahan tepat setelah "Ah,"; tanpa emosi tambahan.

Arahan universal adalah artefak perencanaan/audit, bukan isi `naskah.md`. Di `generate-aistudio.md`, arahan universal dipadatkan menjadi bagian `Style instructions:` dan narasi masuk `Text:`; bagian `Text:` tidak memuat label emosi atau tag TTS, kecuali tag event vokal/jeda resmi Gemini yang benar-benar diperlukan.

### ElevenLabs

- Rujuk `tag/tag_elevenLabs.md`.
- Format tag inline `[...]`; bukan format Gemini `<...>` atau style.
- Tag yang tersedia mencakup emosi, delivery/volume, pacing, reaksi manusia, aksen/karakter, efek suara, dan tag lama. Dokumentasi juga mengizinkan tag bahasa alami, tetapi tetap gunakan yang relevan dan didukung.
- Jangan memakai `<short pause>`, `<long pause>`, atau tag bertanda kurung sudut di file ElevenLabs; format tersebut bukan untuk ElevenLabs.
- Perubahan emosi = tag baru tepat sebelum bagian yang berubah; ikuti aturan carry-forward. Jika dokumentasi menjamin keberlanjutan, satu tag boleh menutup rentang sampai perubahan berikutnya; jika tidak, ulangi tag di posisi yang sama. Pengulangan bukan emosi baru.

### Google AI Studio / Gemini

- Rujuk `tag/tag_google.md` untuk aturan inline vocal tags dan dokumentasi resmi Gemini TTS untuk kontrol style terkini.
- Gunakan `Style instructions` untuk memberi arahan kontekstual tentang cara keseluruhan teks disampaikan; kolom `Text` hanya berisi naskah yang diucapkan.
- Arahan style harus menjelaskan suasana utama dan perkembangan delivery yang relevan dengan isi, misalnya mulai dengan rasa ingin tahu, menjadi lebih intens ketika konflik muncul, lalu melunak saat refleksi. Pilih perubahan hanya bila didukung situasi cerita.
- Jangan membuat style wajib per kalimat atau membagi naskah menjadi segmen tetap. Jangan memecah satu naskah menjadi banyak generasi hanya untuk mengganti style; lakukan hanya bila ada kebutuhan produksi atau batas teknis nyata.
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
- `naskah-generate-audio/generate-aistudio.md` diturunkan dari `naskah.md` untuk kebutuhan lisan; bagian `Text:` memuat naskah lisan dan bagian `Style instructions:` memuat arahan delivery. Penyesuaian diksi, susunan, pemenggalan, dan tanda baca pada `Text:` diperbolehkan selama fakta, makna, kronologi, dan maksud tetap sama.
- Jika ditemukan kesalahan fakta atau perubahan isi, koreksi `naskah.md` terlebih dahulu, lalu selaraskan bagian `Text:` `generate-aistudio.md`.
- File provider harus mempertahankan kata-kata dan urutan bagian `Text:` dari `generate-aistudio.md`; hanya tag resmi dan sintaks provider yang boleh ditambahkan. Bagian `Style instructions:` hanya untuk Google AI Studio dan tidak dibacakan.
- Tag TTS tidak boleh masuk ke `naskah.md` atau bagian `Text:` `generate-aistudio.md`; tag event vokal/jeda resmi Gemini hanya bila didukung dan benar-benar diperlukan.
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

- Dilarang menggunakan elipsis/titik tiga (`...` atau `…`) di `naskah-generate-audio/generate-aistudio.md` maupun file `naskah-generate-audio/`.
- Jangan mengganti elipsis dengan tanda baca berulang seperti `,,`, `!!!`, atau kombinasi tanda baca dekoratif.
- Gunakan koma untuk jeda singkat, titik untuk mengakhiri kalimat, tanda tanya untuk intonasi pertanyaan, dan tanda seru hanya untuk penekanan yang sesuai konteks.
- Atur ritme dengan memecah kalimat terlalu panjang dan menyusun ulang kalimat agar alami saat diucapkan. `naskah.md` memakai paragraf pada batas alur yang wajar; bagian `Text:` dan file ElevenLabs tidak memakai paragraf dan tetap satu blok, sedangkan `generate-aistudio.md` memakai dua bagian berlabel.
- Pilih perkiraan durasi berdasarkan kecepatan bicara realistis, bukan asumsi cepat. Untuk naskah Bahasa Indonesia, gunakan kisaran ± 130–140 kata/menit untuk perkiraan awal dan verifikasi setelah generate; naskah 125 kata kira-kira 50–60 detik pada kecepatan itu.
- Tulis semua angka sebagai kata (huruf) pada file siap-generate TTS, termasuk tahun, jumlah, dan ukuran, agar pelafalan natural dan sesuai TTS. Pengecualian: untuk Google AI Studio, angka boleh tetap dalam bentuk digit karena model sudah menangani pelafalan angka dengan baik; cukup pastikan angka ditulis jelas dan tidak ambigu.

- Terapkan aturan ini untuk semua provider. Jika naskah master memakai elipsis, adaptasikan tanda bacanya di `naskah-generate-audio/generate-aistudio.md` tanpa mengubah makna.

## Paragraf, jeda, dan pemakaian tag

- Style/delivery harus mengikuti situasi dan tujuan narasi secara menyeluruh. Berikan arahan baru hanya ketika perubahan suasana atau maksud penyampaian memang diperlukan, bukan karena setiap kalimat atau bagian harus diberi label.
- Tag vokalisasi sesaat tetap selektif: gunakan hanya saat karakter benar-benar perlu tertawa, menghela napas, batuk, atau melakukan vokalisasi lain.
- Bagian `Text:` dan file ElevenLabs tidak memakai paragraf baru atau baris kosong; jeda diatur oleh tanda baca dan tag jeda resmi provider bila diperlukan. `generate-aistudio.md` memakai dua bagian berlabel. Jangan menambah paragraf sekunder hanya untuk membuat jeda lebih lama.
- Bila memerlukan jeda lebih panjang, gunakan tag jeda resmi provider (`<long pause>` untuk Gemini, `[long pause]` untuk ElevenLabs) bila didukung model/antarmuka yang digunakan.
- Atur ritme dengan tanda baca dan susunan kalimat yang alami. Hindari elipsis/titik tiga sesuai standar penulisan TTS pada skill ini.

## Menentukan suara narator

Pemilihan suara narator dilakukan setelah naskah, audiens, dan karakter penyampaiannya dipahami. Jangan otomatis memilih perempuan atau laki-laki berdasarkan genre, topik sejarah, atau anggapan bahwa satu gender selalu lebih cocok untuk jenis konten tertentu.

Pertimbangkan secara berurutan:

1. **Peran narator:** tentukan apakah narator berperan sebagai pencerita yang dekat dengan pendengar, pengamat dokumenter, penyampai informasi, atau suara dramatik.
2. **Karakter cerita:** identifikasi suasana dominan, tingkat keintiman, bobot informasi, intensitas konflik, dan perjalanan emosi dari pembukaan hingga penutup.
3. **Karakter suara yang dibutuhkan:** tentukan kualitas yang dicari, seperti artikulasi jelas, warna/timbre, pitch, kematangan, kehangatan, ketegasan, fleksibilitas emosi, dan kenyamanan didengar. Gender adalah salah satu atribut, bukan penentu tunggal.
4. **Kecocokan dengan style:** perkirakan apakah kandidat dapat membawakan arahan delivery secara alami tanpa terdengar dibuat-buat atau monoton.
5. **Konsistensi kanal:** jika kanal sudah memiliki voice utama yang telah disetujui, prioritaskan kesinambungan identitas tersebut. Jangan menawarkan penggantian voice pada setiap konten tanpa alasan naratif atau permintaan pengguna.

Jangan memakai stereotip sebagai keputusan final. Suara perempuan tidak otomatis lebih hangat atau emosional, dan suara laki-laki tidak otomatis lebih berwibawa atau epik. Nilai kandidat berdasarkan atribut yang tersedia dan hasil audio yang benar-benar didengar.

### Sumber katalog kandidat

- Untuk Google AI Studio, baca `referensi-voice.md` di root repository sebelum menyebut nama kandidat. Katalog tersebut mencatat kelompok Masculine dan Feminine, persona, pitch, kecocokan awal, serta data yang belum lengkap.
- Gunakan nama voice, gender, persona, dan pitch sesuai katalog. Jangan mengarang atribut yang tidak tercatat, menyimpulkan gender dari nama, atau mengubah label pitch seperti `Low`, `Lower`, dan `Lower middle` menjadi seolah-olah identik.
- Jika katalog menandai atribut belum diketahui atau ambigu, jangan jadikan atribut tersebut sebagai alasan rekomendasi sampai pengguna memeriksanya di AI Studio.
- Jika provider bukan Google AI Studio, gunakan katalog dan kontrol pemilihan voice resmi provider tersebut. Jangan menerapkan nama atau atribut voice Google ke provider lain.

### Prosedur shortlist kandidat yang wajib diberikan kepada pengguna

Jika voice utama kanal belum diputuskan, atau pengguna sedang meminta pemilihan voice untuk kanal/proyek baru, jangan berhenti pada rekomendasi gender atau satu nama voice. Sediakan **shortlist 3–5 kandidat yang benar-benar dapat dipilih pengguna**.

1. Baca naskah lengkap dan pahami audiens, tujuan, genre, sudut pandang, suasana, serta perubahan emosi.
2. Tentukan gender yang paling layak diuji berdasarkan kebutuhan narasi dan jelaskan alasannya. Bila gender belum jelas, sajikan kandidat dari kedua kelompok secara seimbang agar pengguna dapat membandingkan; jangan memaksakan satu gender.
3. Pilih 3–5 voice dari katalog yang sesuai dengan profil suara. Utamakan perbedaan karakter yang berguna untuk dibandingkan, bukan sekadar mengumpulkan pitch paling rendah atau persona yang terdengar paling dramatis.
4. Sajikan kandidat dalam tabel ringkas dengan kolom: **Voice**, **Gender**, **Persona**, **Pitch**, dan **Alasan cocok untuk naskah ini**. Pastikan data gender, persona, dan pitch sesuai katalog; tulis “belum tercantum/perlu verifikasi” bila tidak diketahui.
5. Beri tanda satu **rekomendasi utama untuk diuji**, lalu jelaskan singkat perbedaannya dengan alternatif. Rekomendasi utama bukan keputusan final.
6. Akhiri dengan permintaan agar pengguna memilih satu kandidat atau meminta uji sampel. Jangan menyatakan voice sudah dipilih sebelum pengguna menyetujuinya.
7. Jangan menampilkan seluruh isi katalog setiap kali. Tampilkan shortlist yang relevan untuk proyek tersebut; rujuk katalog lengkap bila pengguna meminta daftar semua voice.

Jika kanal sudah memiliki voice utama yang telah disetujui dan naskah baru masih cocok, gunakan voice tersebut sebagai pilihan default dan catat bahwa identitas suara dipertahankan. Berikan shortlist pengganti hanya bila pengguna meminta perbandingan, voice lama tidak tersedia, atau ada kebutuhan cerita yang memang menuntut suara berbeda. Jangan membuat pengguna memilih ulang pada setiap konten.

### Pencatatan di `konsep-audio.md`

Simpan hasil analisis dan shortlist di `konsep-audio.md` pada root folder topik, sejajar dengan file perencanaan/naskah. Gunakan file ini untuk video panjang dan video pendek. Jika belum ada, buat mengikuti pola ringkas berikut:

```markdown
# Konsep Audio

## Kebutuhan Suara

- Peran narator:
- Gender yang direkomendasikan:
- Karakter suara yang dicari:
- Alasan:

## Kandidat Voice untuk Dipilih

Status: Menunggu pilihan pengguna

| Voice          | Gender | Persona | Pitch | Alasan cocok |
| -------------- | ------ | ------- | ----- | ------------ |
| Kandidat utama | ...    | ...     | ...   | ...          |
| Alternatif 1   | ...    | ...     | ...   | ...          |
| Alternatif 2   | ...    | ...     | ...   | ...          |

## Keputusan Voice

- Voice terpilih: Belum dipilih
- Disetujui pengguna: Belum
- Alasan pemilihan:
- Status uji audio: Belum diuji
```

- Isi hanya kandidat yang relevan; 3–5 kandidat cukup. Jangan menyalin seluruh katalog ke setiap folder topik.
- Sebelum pengguna memilih, pertahankan status **Menunggu pilihan pengguna** dan **Voice terpilih: Belum dipilih**.
- Setelah pengguna memilih, pindahkan nama tersebut ke bagian keputusan, catat persetujuan dan alasan, lalu simpan kandidat lain sebagai alternatif bila masih berguna.
- Jika voice utama kanal sudah ditetapkan, catat sebagai voice terpilih dan sebutkan bahwa pilihan itu diwarisi dari identitas kanal; jangan membuat shortlist baru kecuali ada alasan.
- Untuk dialog, buat identitas dan shortlist terpisah hanya bagi tokoh yang memang memerlukan voice berbeda. Jangan mencampur kandidat narator dengan kandidat karakter dialog.
- Jangan menaruh shortlist, gender, atau instruksi pemilihan voice ke dalam `Style instructions`, bagian `Text:`, atau teks ucapan file provider.

### Uji sampel dan keputusan akhir

- Jika dua atau lebih kandidat masih seimbang, buat sampel pendek dari kutipan naskah yang sama. Samakan teks, bahasa, Style instructions, tempo yang diminta, dan pengaturan lain sejauh kontrol provider memungkinkan.
- Dengarkan sampel pada perangkat dan volume yang lazim digunakan audiens. Bandingkan artikulasi Bahasa Indonesia, pelafalan nama tokoh/tempat, kealamian, ekspresi, kestabilan, kenyamanan durasi panjang, dan kecocokan suasana.
- Jika uji audio belum dilakukan, nyatakan bahwa rekomendasi masih berdasarkan deskripsi katalog, bukan kualitas suara yang telah diverifikasi.
- Keputusan final ditentukan setelah pengguna memilih dan/atau mendengar sampel. Jangan mengubah status menjadi disetujui hanya karena AI merekomendasikannya.

Rekomendasi gender, shortlist kandidat, dan keputusan voice adalah catatan perencanaan, bukan bagian dari `Style instructions`, teks narasi, atau tag TTS. Jangan menaruh instruksi memilih gender/voice di kolom teks yang dibacakan. Pada Google AI Studio/Gemini, pilih voice melalui kontrol pemilihan suara resmi; jangan mencoba mengubah identitas gender atau karakter permanen voice melalui style. Pada provider lain, ikuti kontrol resmi pemilihan voice masing-masing.

## Prosedur penyusunan dan audit

1. Tentukan provider target dan model TTS; baca seluruh dokumentasi resmi provider yang relevan, termasuk `tag_elevenLabs.md`, `tag_google.md`, atau dokumentasi penyedia lain.
2. Baca `naskah-generate-audio/generate-aistudio.md` secara lengkap: bagian `Style instructions` untuk arahan delivery dan bagian `Text:` sebagai sumber teks yang akan dibacakan.
3. Pahami konteks naskah secara utuh: tujuan, audiens, suasana, alur, perubahan emosi, dan bagian yang membutuhkan penekanan atau perubahan tempo.
4. Tentukan style utama dan perubahan delivery yang memang diperlukan berdasarkan situasi. Jangan membuat peta per kalimat, format segmen tetap, atau perubahan emosi mekanis.
5. Terapkan arahan melalui kontrol resmi provider. Untuk Google AI Studio, isi `Style instructions` dengan arahan kontekstual yang koheren dan `Text` dengan seluruh naskah; jangan letakkan arahan style di bagian teks yang dibacakan. Provider lain mengikuti mekanisme resminya.
6. Pastikan teks ucapan identik dengan bagian `Text:` dari `generate-aistudio.md` dan tidak ada arahan style yang ikut dibacakan. Jangan memasukkan JSON/konfigurasi API, instruksi pemilihan voice, arahan visual, musik, ambience, SFX adegan, atau catatan editing pada bagian `Text:` yang dibacakan.
7. Periksa apakah arahan style cocok dengan isi, tidak monoton, tidak berlebihan, dan berubah hanya ketika situasi narasi memerlukannya.
8. Verifikasi setiap tag atau mekanisme style terhadap dokumentasi provider. Jika tidak didukung, jangan mengarang pengganti; laporkan keterbatasannya.
9. Jika ada lebih dari satu file provider, bandingkan semuanya dari sisi maksud performa, suasana utama, perubahan delivery, penekanan, tempo, jeda, dan vokalisasi. Hanya sintaks/format/mekanisme yang boleh berbeda; perbaiki perbedaan makna. Periksa sinkronisasi dengan naskah dan, bila struktur berubah, perbarui `kerangka.md`.
10. Setelah generate, periksa pengucapan, konsistensi karakter suara, variasi delivery sesuai situasi, jeda, potongan, tumpang tindih, dan sinkronisasi dengan visual. Catatan teknis hasil pemeriksaan tetap di luar teks dan arahan style.

## Pemeriksaan mutu

- `naskah-generate-audio/generate-aistudio.md` harus setia pada fakta, makna, dan alur `naskah.md` pada bagian `Text:`; penyesuaian hanya untuk kelancaran lisan.
- Narasi file provider identik dengan bagian `Text:` dari `generate-aistudio.md`: kata, urutan, dan tanda baca sama; tag tidak dihitung sebagai narasi.
- Tidak ada heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen yang tidak diperlukan, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing di bagian `Text:` yang dibacakan.
- Arahan style/delivery sesuai situasi, konteks, tujuan narasi, dan perkembangan cerita; tidak diterapkan sebagai template wajib per kalimat atau pembagian segmen tetap.
- Jika voice belum ditetapkan, shortlist 3–5 kandidat disusun berdasarkan `referensi-voice.md` atau katalog resmi provider, memuat atribut yang dapat diverifikasi, dan dicatat di `konsep-audio.md` dengan status menunggu pilihan pengguna.
- Rekomendasi gender dan karakter suara narator memiliki alasan yang terkait dengan naskah; rekomendasi utama tidak dianggap sebagai keputusan final sebelum pengguna memilih/menyetujui voice.
- Jika voice utama kanal sudah disetujui dan masih sesuai, identitas suara dipertahankan tanpa meminta pengguna memilih ulang pada setiap konten.
- Semua tag vokalisasi berasal dari dokumentasi resmi provider yang sesuai dan hanya digunakan ketika memang diperlukan.
- Format tag benar untuk provider (`[...]` untuk ElevenLabs, `<...>` untuk Gemini); tidak ada campuran format atau tag antarprovider.
- Semua file provider pada satu topik menyampaikan maksud performa yang sama; perbedaan hanya sintaks, format, atau mekanisme yang diwajibkan provider.
- Perubahan emosi, penekanan, jeda, dan vokalisasi sesuai konteks; tidak ada arahan tambahan yang mengubah maksud naskah.
- `naskah.md` memakai paragraf dan jeda pada alur wajar; bagian `Text:` dan file ElevenLabs satu blok tanpa paragraf, sedangkan `generate-aistudio.md` memakai dua bagian berlabel. Jangan membuat paragraf berlebihan pada naskah hanya untuk memperpanjang jeda.
- Setiap elemen yang tidak didukung provider dilaporkan sebagai keterbatasan, bukan diganti dengan emosi atau efek lain.
- Pemeriksaan teks hanya boleh mengklaim konsistensi maksud dan penempatan arahan; jangan menyatakan audio identik tanpa generate dan mendengarkan.
- Untuk Google AI Studio, `generate-aistudio.md` memakai `Style instructions:` untuk arahan kontekstual dan `Text:` untuk naskah ucapan; arahan style tidak ikut dibacakan.
- Dokumentasi teknis dan panduan penggunaan tag tetap di `tag/` atau skill ini.
- Audio tidak terpotong, tidak tumpang tindih, dan sinkron dengan aksi/ekspresi visual.
- Performa voice-over tetap jelas dan sesuai naskah. Musik, ambience, dan SFX adegan diperiksa serta diatur melalui `arahan-animasi.md`, bukan file TTS.

## Penerapan untuk video panjang dan pendek

- **Panjang:** pilih style yang mampu mengikuti perkembangan cerita dari pembukaan hingga penutup. Atur perubahan delivery hanya ketika situasi membutuhkan perubahan suasana dan jaga kesinambungan karakter suara.
- **Pendek:** sesuaikan style dengan tujuan video, seperti hook, penjelasan, kejutan, atau penutup. Jangan memberi label pada setiap kalimat; pastikan keseluruhan penyampaian tetap hidup dan tidak monoton.
- Untuk kedua format, hindari delivery datar dan hindari perubahan emosi yang tidak didukung isi cerita.

## Batas repository

- `naskah.md`, `generate-aistudio.md`, `generate-elevenlabs.md`, dan `naskah-generate-audio/` adalah dokumen produksi; simpan di folder topik sesuai struktur repository.
- Audio hasil generate, musik, efek suara, dan video disimpan lokal di luar repository.
- Jangan menaruh media biner di repository dan jangan membuat folder `shorts/`.

## Gotchas

- Menaruh heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen yang tidak diperlukan, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing di kolom teks yang dibacakan.
- Menaruh tag TTS di `naskah.md`, atau menaruh label emosi/tag nonresmi di bagian `Text:` `generate-aistudio.md`; gunakan hanya tag event vokal/jeda resmi Gemini yang didukung.
- Mengubah fakta atau makna ketika mengadaptasi `naskah.md` menjadi `naskah-generate-audio/generate-aistudio.md`.
- Menganggap kedua naskah harus identik kata demi kata.
- Membuat tag baru, menerjemahkan tag, atau mengubah ejaan/kurung tag.
- Memakai tag dari provider yang tidak dipakai atau mencampur ElevenLabs/Gemini tanpa pemisahan.
- Menganggap `<short pause>` atau tag `<...>` otomatis tersedia di semua provider; memakai `[...]` di Gemini atau `<...>` di ElevenLabs.
- Menggunakan satu delivery datar untuk seluruh narasi ketika situasi cerita sebenarnya berubah.
- Memilih gender narator hanya berdasarkan genre atau stereotip, menganggap satu gender selalu lebih cocok, atau memutuskan tanpa membandingkan sampel ketika kecocokan belum jelas.
- Hanya menyebut satu voice tanpa memberikan shortlist 3–5 kandidat ketika voice utama belum ditetapkan atau pengguna meminta pemilihan voice.
- Merekomendasikan nama/atribut voice tanpa membaca `referensi-voice.md`, menebak gender/pitch yang belum tercantum, atau menganggap rekomendasi AI sebagai persetujuan pengguna.
- Tidak mencatat kandidat dan status pilihan di `konsep-audio.md`, atau memasukkan catatan pemilihan voice ke teks yang dibacakan.
- Memaksakan perubahan style, label per kalimat, atau pembagian segmen tetap tanpa kebutuhan naratif.
- Menambah vokalisasi atau tag hanya agar dialog terdengar dramatis.
- Memasukkan musik, ambience, atau SFX eksternal ke dalam file TTS. SFX eksternal yang terikat tepat pada ucapan harus ditandai di `arahan-video.md` dan direalisasikan melalui `arahan-animasi.md`; SFX umum, musik, dan ambience dikelola di `arahan-animasi.md`.
- Mengandalkan `tag_voice.md` yang sudah tidak ada.
- Membiarkan tag mengubah kata-kata naskah atau membuat audio tumpang tindih/potongan.
- Membuat interpretasi emosi atau intensitas yang berbeda antarprovider hanya karena format tag berbeda.
- Mengarang tag/mekanisme yang tidak didokumentasikan, memakai tag emosi inline seperti `<angry>` di Gemini, menukar style level-turn dengan tag inline, atau memasukkan arahan style ke bagian `Text:` yang dibacakan.
- Menyusun file provider secara independen tanpa membandingkan maksud performa dan konsistensi narasinya.
- Menganggap elemen tidak didukung otomatis bisa ditiru dengan vokalisasi/efek tambahan; atau mengganti emosi dengan emosi lain.
- Mengklaim audio identik antarprovider tanpa generate dan dengarkan; pemeriksaan teks hanya membuktikan konsistensi maksud dan penempatan arahan.
- Mengabaikan pembaruan `kerangka.md` bila naskah berubah struktur/alur.
- Menyimpan file TTS final di root topik atau menggabungkan dua provider dalam satu file.
- Menganggap keberadaan file arahan berarti audio sudah siap; generate tetap memerlukan gate dan verifikasi output.
