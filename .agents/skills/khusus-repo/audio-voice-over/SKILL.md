---
name: audio-voice-over
description: Wajib dibaca saat menyusun, memeriksa, atau merevisi file siap-generate di `naskah-generate-audio/` untuk voice-over video panjang/pendek; file berisi narasi final dan tag TTS resmi inline saja, narasi harus mengikuti `naskah-tts.md`, adaptasi lisan dari naskah master `naskah.md` tanpa mengubah fakta atau makna, semua penyedia memakai arahan universal yang sama dengan adaptasi sintaks masing-masing, dan dokumentasi tag tetap di `tag/`.
metadata:
  scope: khusus-repo
  category: audio-production
---

# Skill Audio Voice-Over

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk struktur file audio **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, subtitle);
- `naskah.md` — naskah master/faktual, sumber kebenaran isi, alur, dan fakta;
- `naskah-tts.md` — adaptasi lisan dari naskah master untuk kelancaran pengucapan;
- `naskah-generate-audio/generate-aistudio.md` dan `generate-elevenlabs.md` — file siap-generate TTS per provider, narasi final identik dengan `naskah-tts.md` ditambah tag resmi inline bila perlu;
- `generate-video/arahan-animasi.md` — arahan musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing, dan perilaku gerak;
- `generate-video/arahan-video.md` — arahan visual dan pemicu SFX yang wajib tepat mengikuti kata/frasa narator.

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

File di dalam `naskah-generate-audio/` adalah **naskah final yang langsung diberikan kepada generator TTS**, bukan dokumen panduan kerja. Seluruh isi file harus dapat disalin dan dibuka langsung di generator tanpa membersihkan heading, metadata, atau instruksi. File tersebut hanya boleh berisi kata-kata narasi yang diucapkan dan tag TTS resmi yang didukung provider, bila memang diperlukan.

`naskah.md` adalah naskah master yang menjaga fakta, konteks, dan alur. `naskah-tts.md` diturunkan darinya dengan penyesuaian diksi, susunan, panjang kalimat, dan tanda baca agar alami saat diucapkan. File provider harus identik dengan `naskah-tts.md` pada bagian narasi; tag resmi boleh ditambahkan inline. Folder `tag/` hanya dokumen referensi tag resmi; dokumentasi itu tidak boleh disalin ke file siap-generate.

## Peran AI

Bertindak sebagai penghubung antara naskah final, dokumentasi tag resmi provider, dan generator TTS. Jangan mengubah fakta atau makna naskah master; adaptasi hanya cara penyampaian lisan di `naskah-tts.md`; jangan mengarang tag; jangan mencampur format atau tag antarprovider; jangan memasukkan heading, metadata, instruksi, contoh, JSON, atau arahan non-narasi ke file yang akan diproses sebagai suara.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- menyusun, memindahkan, atau memeriksa file di `naskah-generate-audio/` untuk video panjang/pendek dan provider tertentu;
- memeriksa apakah narasi file cocok dengan `naskah.md`;
- memeriksa atau merevisi tag TTS ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara;
- memastikan file siap-generate hanya berisi narasi dan tag resmi inline;
- memastikan tidak ada heading, metadata, instruksi pemilihan suara, atau catatan teknis di file tersebut;
- membuat atau membandingkan lebih dari satu file `naskah-generate-audio/` untuk penyedia berbeda dan memastikan semuanya memakai arahan universal yang sama;
- menentukan tag atau mekanisme untuk provider tertentu setelah membaca dokumentasi resminya;
- memeriksa sinkronisasi performa voice-over dengan narasi dan aksi visual.

## Sumber dan batas file

- `naskah.md`: naskah master/faktual dan sumber kebenaran isi, fakta, konteks, serta alur. Bukan naskah yang wajib dibacakan kata demi kata.
- `naskah-tts.md`: adaptasi lisan dari `naskah.md`. Boleh menyesuaikan diksi, susunan, panjang kalimat, pengulangan yang membantu pendengaran, dan tanda baca, tetapi tidak boleh mengubah fakta, makna, kronologi, atau menambahkan klaim. Hanya berisi teks ucapan; tanpa tag atau instruksi produksi.
- `naskah-generate-audio/generate-<provider>.md`: file TTS final siap tempel. Berisi narasi yang sama dengan `naskah-tts.md` ditambah tag TTS resmi inline bila diperlukan. Tidak boleh mengubah, meringkas, menambah, atau menghilangkan kata-kata narasi. Tidak boleh ada heading, judul, nama provider/model, instruksi pemilihan suara, penjelasan teknis, metadata, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh penggunaan, JSON/konfigurasi generator, arahan visual, musik, ambience, SFX adegan, atau editing. File ini harus langsung bisa ditempel ke generator.
- `tag/`: dokumentasi referensi tag resmi masing-masing provider. Dokumentasi tag tidak boleh disalin ke file siap-generate. Jangan mencampur tag antarprovider.
- `arahan-video.md`: sumber storyboard dan arahan visual, bukan input TTS. Jika SFX harus muncul tepat pada kata/frasa tertentu yang diucapkan narator, pemicu dan posisi presisinya wajib dicatat di sini sebagai bagian sinkronisasi adegan.
- `arahan-animasi.md`: sumber arahan musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi audio adegan, dan mixing. Untuk SFX yang terikat pada ucapan, dokumen ini mengikuti pemicu di `arahan-video.md` dan tidak boleh menggesernya. Skill ini tidak mengatur produksi audio adegan secara rinci; semua arahan tersebut bukan bagian file TTS.
- `tag/tag_elevenLabs.md` dan `tag/tag_google.md`: baca seluruh isi keduanya pada sesi kerja saat ini sebelum menyusun, memeriksa, atau mengubah file di `naskah-generate-audio/`. Bila ada penyedia lain, baca juga dokumentasi tag resminya. Jangan mengandalkan ingatan, ringkasan, atau daftar tag dari percakapan sebelumnya.
- Bila satu topik memiliki beberapa file provider, semuanya harus diturunkan dari naskah dan satu arahan universal yang sama; perbedaan hanya sintaks, format tag, dan mekanisme pengaturan.
- Simpan audio hasil generate dan seluruh media di luar repository.

Catatan: jangan memakai referensi `tag_voice.md` di root; file itu sudah tidak ada dan bukan sumber resmi.

## Format file siap-generate

- Simpan satu file per provider/situs di `<topik>/naskah-generate-audio/` dengan nama `generate-<provider>.md`, mis. `generate-google-ai-studio.md` atau `generate-elevenlabs.md`.
- Bila topik memiliki beberapa provider, semua file memakai naskah dan arahan universal yang sama; perbedaan hanya sintaks, format tag, dan mekanisme pengaturan.
- Isi file adalah teks biasa: paragraf narasi, opsional tag inline. Jangan gunakan heading, blok kode, JSON, tabel, daftar tag, atau contoh.
- Jangan memasukkan judul, nama provider/model, instruksi pemilihan suara, gaya/voice, parameter, timestamp, nomor segmen, label pembicara, atau catatan produksi.
- Tag hanya ditempel tepat sebelum kata/frasa yang dipengaruhi. Tag tidak wajib ada pada setiap kalimat; gunakan hanya bila ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara memang diperlukan.
- Jika tidak ada tag yang diperlukan, cukup gunakan narasi polos.
- Seluruh isi file adalah input generator. Tidak ada bagian yang perlu dibaca sebagai instruksi atau dibersihkan lebih dulu.

## Pembagian tanggung jawab

- `naskah.md`: naskah master/faktual; sumber kebenaran isi, fakta, konteks, dan alur.
- `naskah-tts.md`: adaptasi lisan dari naskah master; boleh mengubah cara penyampaian, bukan fakta atau makna.
- `naskah-generate-audio/generate-<provider>.md`: narasi final identik dengan `naskah-tts.md` + tag resmi inline bila perlu; siap tempel ke provider tersebut.
- `tag/`: dokumentasi referensi tag resmi; bukan input generate.
- `arahan-video.md`: arahan visual; bukan input TTS.
- `arahan-video.md`: penentu pemicu SFX yang harus tepat mengikuti kata/frasa narator.
- `arahan-animasi.md`: arahan musik, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, mixing, dan perilaku gerak; bukan input TTS. Untuk SFX terikat narasi, titik pemicu tetap mengikuti `arahan-video.md`.
- Model rujukan struktur file video panjang: `pola standar/` — `naskah.md` sebagai naskah master, `naskah-tts.md` sebagai adaptasi lisan, `naskah-generate-audio/` per provider untuk TTS final, `arahan-video.md` untuk arahan visual, dan `arahan-animasi.md` untuk audio pendukung.

## Aturan penempatan tag

- Tempel tag tepat sebelum kata atau bagian ucapan yang dipengaruhinya, misalnya `[angry] Jangan lakukan itu!`.
- Tag boleh ditempatkan di antar kata/kalimat, bukan hanya di awal paragraf. Gunakan posisi yang paling tepat sesuai arahan universal (urutan ekspresi, lokasi perubahan, emosi, penekanan, jeda, vokalisasi, keberlanjutan). Jangan menumpuk semua tag di awal paragraf jika perubahan emosi/penekanan terjadi di tengah kalimat.
- Gunakan tag sesuai kebutuhan; jangan berlebihan. Tambahkan tag hanya pada posisi perubahan emosi, penekanan, atau jeda yang memang diperlukan. Tidak setiap kalimat memerlukan tag.
- Jangan menaruh tag sebagai metadata terpisah di atas dialog atau di heading.
- Tag tidak wajib ada pada setiap kalimat. Gunakan hanya ketika ekspresi, vokalisasi, delivery, pacing, karakter, atau efek suara memang diperlukan.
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
| Tempo/karakter   | Laju dan gaya penyampaian                                                       |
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

- Rujuk `tag/tag_google.md`.
- Format tag inline `<...>` untuk event point-in-time; `speechMetadata.style` adalah pengaturan level-turn di API, bukan bagian dari teks narasi. File siap-generate hanya berisi narasi + tag inline; style/pemilihan voice/parameter API tidak dimasukkan ke file ini.
- `<short pause>` dan `<long pause>` adalah tag jeda resmi untuk Gemini; jangan menganggapnya otomatis tersedia untuk provider lain.
- Jangan memakai tag `[...]` ElevenLabs di file Gemini.
- Inline `<...>` hanya untuk event point-in-time yang tercantum, bukan emosi umum. Emosi/prosodi/tempo level-turn lewat `speechMetadata.style`; perubahan emosi tengah dialog memakai pemisahan turn dengan style masing-masing. Jangan mengarang tag inline seperti `<angry>`. Jika alat target hanya menerima satu blok teks, laporkan keterbatasan dan gunakan mekanisme turn/multi-turn yang didukung; jangan menambahkan vokalisasi/efek pengganti yang mengubah maksud.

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

- Gunakan tag hanya saat ada ekspresi yang benar-benar perlu disampaikan, misalnya emosi, karakter, vokalisasi, atau delivery/pacing yang penting. Narasi plain cukup memakai tanda baca; jangan menambah tag hanya agar terdengar dramatis.
- Paragraf baru menambahkan jeda singkat pada nada bicara. Gunakan paragraf hanya pada batas alur/narasi yang memang perlu; jangan menambah paragraf sekunder hanya untuk membuat jeda lebih lama.
- Bila memerlukan jeda lebih panjang, gunakan tag jeda resmi provider (`<long pause>` untuk Gemini, `[long pause]` untuk ElevenLabs), bukan tambahan paragraf.
- Contoh: `aku akan kesana karena dia` satu paragraf; `aku akan kesana` lalu baris kosong lalu `karena dia` membuat jeda lebih panjang. Untuk jeda yang jauh lebih lama, pakai tag jeda resmi provider, bukan banyak paragraf.

## Prosedur penyusunan dan audit

1. Tentukan provider target dan model TTS; baca seluruh dokumentasi tag resmi provider (`tag_elevenLabs.md`, `tag_google.md`, atau dokumentasi penyedia lain). Pilih file yang ada di `naskah-generate-audio/` dengan nama `generate-<provider>.md`; jangan membuat file provider baru hanya untuk variasi.
2. Baca `naskah-tts.md` secara lengkap sebagai sumber teks untuk file siap-generate.
3. Susun atau verifikasi satu arahan universal: urutan ekspresi, lokasi perubahan, emosi/intensitas, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan.
4. Petakan setiap paragraf `naskah-tts.md` ke file provider. Pastikan urutan, jumlah paragraf, dan kata-kata sama.
5. Terapkan arahan universal ke setiap elemen dengan tag/mekanisme yang benar-benar didukung; tempatkan pada bagian ucapan yang tepat; sesuaikan sintaks per provider.
6. Hapus semua konten non-narasi/non-tag: heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, ambience, SFX adegan, dan editing.
7. Periksa ulang bahwa file hanya berisi narasi dan tag; salin seluruh isinya dan pastikan dapat ditempel ke generator tanpa membersihkan apa pun.
8. Verifikasi setiap tag terhadap dokumentasi provider. Jika tag tidak didukung, hapus atau gunakan narasi polos; jangan menggantinya dengan tag karangan. Jika suatu elemen tidak didukung, laporkan keterbatasannya.
9. Jika ada lebih dari satu file provider, bandingkan semuanya lintas file: kata/urutan, lokasi perubahan emosi, urutan ekspresi, penekanan, tempo/karakter, jeda, vokalisasi, dan keberlanjutan. Hanya sintaks/format/mekanisme boleh berbeda; perbaiki perbedaan makna/posisi. Periksa sinkronisasi dengan naskah dan, bila struktur berubah, perbarui `kerangka.md`.
10. Setelah generate, periksa pengucapan, jeda, potongan, tumpang tindih, dan sinkronisasi dengan visual. Catatan teknis hasil pemeriksaan tetap di luar file siap-generate.

## Pemeriksaan mutu

- `naskah-tts.md` harus setia pada fakta, makna, dan alur `naskah.md`; penyesuaian hanya untuk kelancaran lisan.
- Narasi file provider identik dengan `naskah-tts.md`: kata, urutan, dan tanda baca sama; tag tidak dihitung sebagai narasi.
- Tidak ada heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, timestamp, nomor segmen, label pembicara, tabel/daftar tag, contoh, JSON/konfigurasi, arahan visual, musik, atau editing.
- Semua tag berasal dari dokumentasi resmi provider yang sesuai dan ditempel inline pada bagian yang dipengaruhi.
- Format tag benar untuk provider (`[...]` untuk ElevenLabs, `<...>` untuk Gemini); tidak ada campuran format atau tag antarprovider.
- Semua file provider pada satu topik memakai naskah dan arahan universal yang sama; perbedaan hanya sintaks/format/mekanisme.
- Lokasi perubahan emosi, urutan ekspresi, penekanan, jeda, dan vokalisasi sama di semua file; tidak ada arahan hilang atau tambahan.
- Paragraf dan jeda: jumlah paragraf mengikuti naskah; tidak ada paragraf berlebihan; jeda lebih panjang memakai tag resmi provider, bukan banyak paragraf.
- Setiap elemen yang tidak didukung satu provider dilaporkan sebagai keterbatasan; tidak diganti dengan emosi atau efek lain.
- Pemeriksaan teks hanya boleh diklaim konsistensi maksud dan penempatan arahan; jangan menyatakan audio identik tanpa generate dan dengarkan.
- File langsung siap ditempel ke generator; tidak ada bagian yang perlu dibersihkan atau dihapus.
- Dokumentasi teknis dan panduan penggunaan tag tetap di `tag/` atau skill ini.
- Audio tidak terpotong, tidak tumpang tindih, dan sinkron dengan aksi/ekspresi visual.
- Performa voice-over tetap jelas dan sesuai naskah. Musik, ambience, dan SFX adegan diperiksa serta diatur melalui `arahan-animasi.md`, bukan file TTS.

## Penerapan untuk video panjang dan pendek

- **Panjang:** pertimbangkan transisi antar bagian, variasi delivery, dan jeda agar pacing tidak monoton; tetap hanya gunakan tag yang perlu.
- **Pendek:** pacing lebih cepat; tag dibatasi pada yang benar-benar menegaskan pesan/hook/ekspresi. Jangan menambah tag atau audio hanya untuk mengisi durasi.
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
- Menambah tag hanya agar dialog terdengar dramatis.
- Memasukkan musik, ambience, atau SFX eksternal ke dalam file TTS. SFX eksternal yang terikat tepat pada ucapan harus ditandai di `arahan-video.md` dan direalisasikan melalui `arahan-animasi.md`; SFX umum, musik, dan ambience dikelola di `arahan-animasi.md`.
- Mengandalkan `tag_voice.md` yang sudah tidak ada.
- Membiarkan tag mengubah kata-kata naskah atau membuat audio tumpang tindih/potongan.
- Membuat interpretasi emosi, posisi perubahan, penekanan, jeda, atau vokalisasi yang berbeda antarprovider hanya karena format tag berbeda.
- Mengarang tag/mekanisme yang tidak didokumentasikan, memakai tag emosi inline seperti `<angry>` di Gemini, atau menukar style level-turn dengan tag inline.
- Menyusun file provider secara independen tanpa membandingkan dengan arahan universal; atau memperbarui satu provider sementara lainnya di versi naskah/arahan lama.
- Menganggap elemen tidak didukung otomatis bisa ditiru dengan vokalisasi/efek tambahan; atau mengganti emosi dengan emosi lain.
- Mengklaim audio identik antarprovider tanpa generate dan dengarkan; pemeriksaan teks hanya membuktikan konsistensi maksud dan penempatan arahan.
- Mengabaikan pembaruan `kerangka.md` bila naskah berubah struktur/alur.
- Menyimpan file TTS final di root topik atau menggabungkan dua provider dalam satu file.
- Menganggap keberadaan file arahan berarti audio sudah siap; generate tetap memerlukan gate dan verifikasi output.
