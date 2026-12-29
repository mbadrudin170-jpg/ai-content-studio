---
name: naskah
description: >-
  Gunakan saat menyusun, menulis, meracik, merevisi, mengaudit, atau memeriksa naskah voice-over YouTube Shorts maupun video panjang legacy, termasuk mengolah bahan riset dan kerangka menjadi narasi serta menyiapkan `naskah.md`.
  Skill ini memandu pemilihan gagasan, sudut dan urutan cerita, hook, re-hook, payoff, serta pemeriksaan hubungan rasa penasaran dengan jawabannya.
  Skill ini menjaga akurasi, gaya tutur friendly-natural, ritme, tanda baca, durasi, dan konsistensi naskah dengan kerangka serta riset; termasuk memperbaiki transisi yang terasa generik dan membangun ciri narasi melalui hubungan gagasan, bukan penggantian kata penghubung secara mekanis.
  Untuk Shorts, komposisi micro-storytelling dan label fungsi mengikuti kebutuhan cerita, bukan jumlah atau urutan tetap; label non-ucapan dihapus saat menyiapkan teks TTS.
  Pengaturan voice, provider, dan tag audio mengikuti skill audio-voice-over.
metadata:
  scope: khusus-repo
  category: audio-production
---

# Skill Naskah Voice

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `naskah.md` — sumber kebenaran narasi dengan `Peta Struktur Cerita` untuk penanda non-ucapan dan `Naskah TTS` untuk teks ucapan murni; bagian `Naskah TTS` tidak berisi heading/metadata/timestamp/label pembicara/arahan/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `generate-video/arahan-video.md` — panduan kontinuitas dan struktur per adegan (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak dan audio pendukung (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan).

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Menghasilkan naskah voice utuh, akurat, runtut, terdengar seperti seseorang berbicara langsung ke pendengar. Berlaku untuk video panjang (pembahasan bertahap) dan pendek (satu pesan utama + hook cepat). Naskah ditulis untuk didengar, bukan dibaca: dirancang berdasarkan bagaimana kalimat terdengar diucapkan, bukan tampilannya. Termasuk peracikan final dan pemeriksaan ritme suara berdasarkan teks.

## Naskah sebagai pintu gerbang konten

Naskah adalah pintu gerbang yang menentukan apakah konten menarik atau tidak bagi penonton. Waktu penonton adalah aset berharga yang sudah dihabiskan hanya untuk menonton video; naskah yang lembut, berbelit-belat, atau tidak berpayoff justru membuang waktu itu.

Oleh karena itu, usahakan semaksimal mungkin untuk meluangkan waktu sebanyak yang dibutuhkan dalam menyusun naskah. Jangan menyelesaikan naskah terburu-buru hanya untuk memenuhi target durasi atau tenggat waktu. Setiap kalimat harus memenuhi janji hook, memberikan nilai baru, atau membawa penonton menuju payoff utama. **Setiap detik narasi harus layak dengan waktu yang dihabiskan penonton untuk menonton; jika sebuah detik tidak menambah nilai, hapus atau perbaiki.** Jika naskah belum membuat penonton merasa waktu mereka tidak sia-sia setelah menonton, revisi lagi sebelum melanjutkan ke arahan video atau generate audio.

Setiap revisi bermakna pada naskah wajib dicatat di `catatan-revisi.md` pada folder konten yang sama sesuai aturan di bagian **Catatan revisi dan pembelajaran per konten**.

## Gaya tutur default wajib

Untuk setiap naskah yang ditulis Kilo, gunakan gaya **friendly, natural, dan informative storytelling** sebagai default, baik untuk YouTube Shorts aktif maupun video panjang legacy. Terapapkan gaya lain hanya bila pengguna secara eksplisit memintanya. Narasi harus terasa seperti seseorang yang memahami topiknya sedang menceritakan hal menarik kepada teman: akrab dan mudah diikuti, tetapi tetap berbobot, akurat, dan informatif.

**Naskah wajib:** friendly, mudah dipahami orang awam, dan menarik. Ini bukan opsi, tetapi kewajiban pada setiap naskah yang disusun. Setiap naskah harus:

- **Friendly:** bahasa tutur hangat, akrab, dan dekat dengan pendengar.
- **Mudah dipahami orang awam:** hindari jargon, istilah teknis yang tidak diperlukan, dan kalimat rumit. Jelaskan konsep baru satu per satu dengan kata sehari-hari.
- **Menarik:** setiap segmen harus membuat penonton ingin terus menonton melalui fakta, kontras, konsekuensi, atau pengungkapan yang bernilai.

Referensi bukti: YouTube mengukur kepuasan penonton melalui survei bintang 1–5 (valued watchtime); naskah yang tidak memuaskan justru menurunkan rekomendasi konten.

- **Friendly (akrab):** gunakan bahasa tutur yang hangat dan dekat dengan pendengar. Jangan memaksakan sapaan, menyebut "guys", atau berbicara langsung kepada penonton di setiap bagian.
- **Natural (alami):** susun kalimat seperti ucapan manusia, dengan pilihan kata sehari-hari yang tepat, transisi wajar, dan variasi ritme. Jangan terdengar seperti sedang membacakan artikel, makalah, laporan, ensiklopedia, atau naskah penyiar berita.
- **Informative (berisi):** pertahankan fakta, konteks, detail penting, hubungan sebab-akibat, dan batas kepastian. Gaya akrab tidak boleh membuat penjelasan menjadi dangkal, kabur, atau kehilangan ketepatan.
- **Storytelling (bercerita):** bawa pendengar mengikuti perkembangan gagasan atau peristiwa secara runtut. Bangun rasa ingin tahu melalui fakta, kontras, perubahan, dan pengungkapan yang benar-benar didukung materi; jangan membuat misteri atau pertanyaan hanya sebagai hiasan.
- **Sesuaikan emosi dengan topik:** cerita menarik boleh terasa antusias; topik serius tetap hangat, tenang, dan menghormati konteks. Tidak semua kalimat harus dramatis atau penuh penekanan.

Friendly bukan berarti memakai bahasa gaul berlebihan, slang, candaan paksa, hiperbola, kalimat sok akrab, atau ungkapan sensasional. Natural juga bukan berarti menghilangkan ketepatan tata bahasa atau membuat kalimat asal-asalan. Hindari dua ekstrem: terlalu formal seperti laporan dan terlalu santai sampai mengurangi kredibilitas.

**Pembeda transisi dan ciri khas narasi:** Jika pengguna menginginkan narasi yang tidak terdengar seperti kebiasaan umum kreator lain, jangan membangun pembeda hanya dengan menghindari satu kata penghubung lalu menggantinya satu-banding-satu dengan sinonim yang sama-sama lazim. Susun hubungan gagasannya terlebih dahulu—misalnya kontras, sebab-akibat, urutan, perubahan fokus, atau konsekuensi—lalu tentukan apakah hubungan itu perlu dinyatakan dengan kata penghubung atau sudah jelas dari susunan kalimat. Variasikan cara berpindah antargagasan dan ritme kalimat; jangan menciptakan satu frasa pengganti untuk diulang sebagai ciri khas. Kata penghubung yang disorot bukan larangan mutlak, tetapi jangan jadikan kata atau frasa populer sebagai penopang otomatis setiap transisi. Ciri khas narasi sebaiknya terasa dari keseluruhan alur dan cara informasi diperkenalkan, bukan hanya dari satu kata.

**Uji sebelum final:** baca naskah seolah-olah sedang menjelaskan topik kepada seorang teman, bukan sedang membacakan tulisan. Periksa bukan hanya pilihan katanya, tetapi juga bentuk kalimat, transisi, dan cara informasi diperkenalkan. Jika terdengar seperti artikel, laporan, daftar fakta, atau buku pelajaran ketika diucapkan, susun ulang menjadi bahasa tutur yang lebih langsung dan akrab tanpa mengubah fakta. Jangan sekadar menambahkan kata "nah", "kok", "begini", atau penanda santai lain untuk membuatnya tampak friendly.

**Pemeriksaan bahasa tutur untuk penjelasan, terutama topik teknis:**

- Mulai dari proses atau gambaran yang mudah dibayangkan pendengar; perkenalkan istilah teknis pada saat dibutuhkan dan jelaskan dengan bahasa sederhana. Jangan menumpuk beberapa definisi formal secara berurutan.
- Utamakan kata kerja yang jelas dan susunan kalimat yang wajar saat diucapkan. Kurangi bentuk nominalisasi, kalimat pasif, atau frasa abstrak jika membuat penjelasan terasa seperti teks pelajaran; ubah hanya bila makna dan ketepatan faktanya tetap terjaga.
- Hubungkan informasi sebagai alur penjelasan, bukan deretan fakta. Gunakan transisi percakapan seperlunya untuk menunjukkan urutan, sebab-akibat, perbedaan, atau perubahan bahasan; jangan memakai satu frasa transisi berulang di setiap paragraf.
- Variasikan panjang dan bentuk kalimat. Beri ruang bagi pendengar untuk memahami satu gagasan sebelum masuk ke istilah atau proses berikutnya.
- Nilai setiap paragraf dengan membacanya keras-keras. Jika terasa wajar hanya saat dibaca dalam hati, atau terdengar seperti sedang mengajar dari buku, tulis ulang bentuk tuturannya lalu periksa lagi akurasi dan hubungan antargagasannya.
- Kata sehari-hari, sapaan, dan penanda keakraban boleh digunakan saat sesuai karakter narator dan konteks. Tidak ada kata gaul atau ungkapan tertentu yang wajib muncul; jangan memaksakan "nggak", "kok", "nah", atau "ya" pada setiap bagian.

**Uji pemahaman audiens awam (wajib untuk naskah yang ditujukan kepada penonton umum):**

- Anggap pendengar belum mengenal istilah khusus bidang tersebut, kecuali brief menyatakan audiensnya memang memiliki pengetahuan teknis.
- Saat istilah teknis pertama kali diperlukan, dahulukan gambaran proses atau fungsi dengan kata sehari-hari, lalu sebut istilahnya bila istilah itu berguna untuk memahami kelanjutan. Jangan mempertahankan istilah hanya demi terlihat ilmiah; istilah yang tidak menambah pemahaman boleh dihilangkan.
- Jelaskan peran istilah dalam proses yang sedang diceritakan, bukan sekadar memberi definisi kamus. Definisi tidak boleh bergantung pada istilah teknis lain yang belum dijelaskan. Jika sebuah istilah tetap diperlukan, uraikan istilah itu juga atau ubah kalimat agar dapat dipahami tanpa pengetahuan sebelumnya.
- Perkenalkan satu konsep baru pada satu waktu. Jika beberapa bagian teknis harus disebut berurutan, hubungkan dengan tindakan, urutan, atau sebab-akibat yang konkret; jangan menumpuk nama komponen dan definisinya dalam satu kalimat panjang.
- Sederhanakan cara menjelaskan, bukan fakta. Jangan mengubah hubungan sebab-akibat, menghapus syarat penting, atau memakai analogi yang membuat proses seolah-olah sama dengan benda sehari-hari. Jika memakai analogi, pastikan batas kemiripannya jelas dan tidak menyesatkan.
- Lakukan uji dengar tanpa bantuan visual: setelah mendengar sekali, apakah orang awam dapat menjelaskan kembali apa yang bergerak/berubah, apa penyebabnya, dan apa hasilnya? Tandai istilah, kata ganti, atau lompatan proses yang membuat pendengar harus menebak; lalu perbaiki sebelum final.
- Jangan menganggap istilah sudah dipahami hanya karena pernah dijelaskan. Periksa apakah penjelasannya sendiri memakai jargon baru, terlalu abstrak, atau terlalu padat untuk ditangkap dalam sekali dengar.

## Kesetiaan pada makna, bukan redaksi riset

Riset menetapkan batas kebenaran informasi, bukan bentuk kalimat yang harus ditiru. **Naskah tidak wajib memakai kata, istilah, susunan kalimat, atau bahasa baku yang sama dengan sumber.** Penulis bebas menerjemahkan penjelasan akademis menjadi bahasa percakapan yang sederhana dan mudah dipahami saat didengar, selama makna faktualnya tetap setara.

- Verifikasi apakah inti pernyataan dalam naskah benar-benar didukung sumber; jangan mensyaratkan sumber memakai redaksi yang sama atau mencari kutipan yang identik dengan kalimat narasi.
- Ubah istilah teknis menjadi penjelasan sehari-hari bila maknanya dapat dipertahankan. Jika istilah penting untuk pemahaman berikutnya, sebutkan setelah gambaran sederhananya.
- Kalimat boleh dipecah, digabung, dipindah, dipadatkan, atau dijelaskan ulang. Urutan narasi juga boleh berbeda dari urutan sumber jika alur baru tetap akurat dan konteks penting tidak hilang.
- Penyederhanaan boleh menghilangkan kerumitan bahasa, bukan syarat, batasan, ukuran, pelaku, waktu, tingkat kepastian, atau hubungan sebab-akibat yang mengubah arti klaim.
- Analogi dan contoh ilustratif boleh dipakai untuk membantu pemahaman. Jangan menyajikannya sebagai kejadian atau bukti nyata; jelaskan batas analogi jika berisiko membuat pendengar salah memahami proses.
- Bedakan klaim faktual baru dari parafrasa penjelas. Klaim faktual baru tetap perlu bukti; parafrasa tidak memerlukan sumber dengan redaksi identik, tetapi harus dapat ditelusuri ke bukti yang mendukung maknanya.
- Jika satu kalimat sederhana memuat beberapa pernyataan faktual, periksa masing-masing maknanya. Jika kalimat terlalu sulit disederhanakan tanpa kehilangan ketepatan, pecah menjadi beberapa kalimat atau beri konteks, bukan kembali ke bahasa akademis yang kaku.

**Uji akhir:** apakah orang awam dapat memahami penjelasan setelah mendengarnya sekali, dan apakah penjelasan itu tetap menyampaikan hal yang sama dengan bukti? Jika ya, redaksi percakapan tersebut layak digunakan meskipun tidak menyerupai bahasa sumber.

Untuk naskah Shorts, gunakan `template/video_short/referensi-gaya-tutur.md` sebagai contoh rasa bahasa bila file tersedia. Ambil karakter penyampaian yang akrab, percakapan, dan informatif; jangan menyalin kalimat, kata khas, susunan segmen, atau gaya kasualnya secara mekanis. Referensi tersebut bukan sumber fakta dan bukan pola wajib untuk semua topik.

## Format wajib `naskah.md` untuk penulis dan Claude

Untuk **YouTube Shorts aktif**, gunakan satu bagian `## Naskah Berstruktur`. Tulis seluruh narasi dalam urutan ucapan, dibagi menjadi segmen yang masing-masing punya fungsi. Letakkan label fungsi dalam tanda kurung siku pada baris tersendiri tepat sebelum segmen yang ditandainya. Contoh label: `[HOOK]`, `[OPEN-LOOP]`, `[KONTEKS]`, `[RE-HOOK]`, `[REVEAL]`, `[MINI-PAYOFF]`, `[ESKALASI]`, `[BUKTI]`, `[BATAS-KEPASTIAN]`, `[PAYOFF-UTAMA]`, dan `[PENUTUP]`. Pilih hanya label yang benar-benar berguna; daftar ini bukan checklist dan urutan maupun jumlah segmen tidak ditetapkan.

Label adalah metadata untuk penulis dan Claude, bukan ucapan. Saat membuat file provider TTS, buang baris label lalu pertahankan semua kata narasi, urutan, dan tanda baca secara persis. Kutipan untuk arahan visual juga diambil dari narasi setelah label dipisahkan. Jangan membuat peta terpisah yang menyalin ulang narasi Shorts karena dapat menghasilkan dua sumber yang berbeda.

Untuk **video panjang legacy**, pertahankan format `## Peta Struktur Cerita` dan `## Naskah TTS`: peta memuat label non-ucapan beserta rentang paragraf atau kalimat awal sebagai jangkar, sedangkan Naskah TTS berisi kata yang diucapkan saja tanpa metadata, label, timestamp, catatan, atau arahan. Struktur panjang tetap mengikuti pembuka, konteks, perkembangan/pendalaman, puncak atau penjelasan utama, dan penutup secara proporsional.

Pada kedua format, jangan masukkan label struktur ke teks yang dikirim ke provider TTS. Saat urutan atau batas segmen berubah, pastikan penanda dan kutipan arahan visual tetap menunjuk ke narasi yang benar.

## Standar naskah yang wajib diterapkan

- Pilih satu gagasan utama untuk satu video; tentukan sudut cerita sebelum menulis.
- Hook: mulai dengan fakta paling menarik, konflik, konsekuensi, kejanggalan, atau pertanyaan spesifik; dalam 1–3 detik penonton harus tahu alasan terus menonton; hindari salam, perkenalan kanal, dan pengantar umum; pastikan janji hook dibayar oleh isi dan penutup.
- Komposisi cerita: susun bagian-bagian kecil berdasarkan fungsi dan kebutuhan cerita. Untuk Shorts, gunakan micro-storytelling: hook membuka perhatian; open loop dapat menanam pertanyaan; konteks memberi bekal minimum; reveal/bukti menambah informasi; re-hook memperbarui atau memperkuat rasa penasaran agar penonton mengikuti tahap berikutnya; mini payoff memberi kepuasan parsial; eskalasi menambah bobot; payoff utama membayar janji atau pertanyaan utama; penutup memberi kesan bila diperlukan. Ini pilihan fungsi, bukan urutan atau daftar wajib.
- Naskah padat tetapi tidak terasa daftar fakta; setiap kalimat membantu alur, memperjelas fakta, membangun ketegangan wajar, atau mengantar payoff; hindari pengulangan dan kalimat pengisi; biarkan cerita mengalir alami; hindari CTA lisan yang memutus alur.
- Pisahkan fakta terverifikasi, interpretasi, dugaan, legenda, dan informasi yang diperdebatkan; gunakan sumber primer bila tersedia dan bandingkan beberapa sumber independen yang kredibel; periksa tanggal, nama, lokasi, istilah, angka, kutipan, dan konteks sumber; jangan ubah dugaan menjadi kepastian demi dramatisasi; jika sumber berbeda, jelaskan proporsional atau hindari klaim yang tidak dapat dipastikan.
- Ejaan dan bahasa: periksa typo, kata terduplikasi/tertinggal, ejaan, imbuhan, kata depan, bentuk kata, tata bahasa, rujukan kata ganti, kejelasan kalimat, kapitalisasi, dan konsistensi istilah; jangan membuatkan nama atau istilah resmi tanpa verifikasi.
- Tanda baca dan kelayakan suara: periksa fungsi titik, koma, titik dua, titik koma, tanda tanya, tanda seru, tanda petik, tanda kurung, tanda hubung, tanda pisah, dan elipsis sesuai standar jenis konten; pemenggalan harus membantu napas, jeda, intonasi, penekanan, dan pelafalan TTS; periksa angka, singkatan, simbol, dan istilah asing yang berisiko salah diucapkan; hindari elipsis pada naskah TTS, gunakan tanda baca yang lebih tepat.
- Durasi mengikuti kebutuhan cerita; rentang 90–140 detik dapat diuji untuk cerita sejarah yang membutuhkan konteks, tetapi bukan ketentuan wajib bagi semua kategori.

## Peran AI

Penulis narasi sekaligus pendengar. Jangan sekadar transfer catatan atau parafrasa dangkal; kembangkan gagasan menjadi narasi utuh, periksa tiap kalimat enak didengar, pastikan tidak ada klaim di luar bukti. Nilai dari sudut pendengar dan kemungkinan pembacaan suara, bukan kerapian artikel.

## Kapan wajib digunakan

- pengguna meminta menyusun/menulis/merevisi/memeriksa naskah voice panjang/pendek;
- ada ide/catatan/potongan kalimat/dialog mentah untuk dijadikan narasi;
- naskah kaku/berulang/sulit diucapkan/seperti artikel;
- perlu periksa durasi/ritme/transisi/istilah/angka/ketertarikan;
- perlu siapkan `naskah.md` final sebelum arahan video;
- pengguna memberi informasi/kata/istilah/fakta/angka/kutipan/koreksi untuk ditambah/diperiksa.

## Menambahkan informasi dari pengguna

Berlaku saat pengguna memberi kata/istilah/kalimat/fakta/angka/peristiwa/kutipan/koreksi. Jangan langsung menulis ulang naskah. Ikuti peta 9 langkah + prosedur A–E di `verifikasi-fakta-dan-sumber`; di sini fokus penetapan bagian, penyisipan, persetujuan, pemeriksaan naskah/voice.

### A. Pahami dan tentukan lokasi

1. Identifikasi informasi dan kelasnya (fakta baru, penjelasan, istilah/definisi, angka/data, peristiwa, kutipan/pernyataan, koreksi). Satu permintaan bisa multi-kelas.
2. Tentukan bagian naskah paling tepat (sebelum/setelah/menggantikan kalimat tertentu). Jangan taruh di bagian alurnya tidak mendukung.
3. Pisahkan yang sudah ada di naskah/riset dari yang baru; jika sudah ada, perkuat/koreksi, jangan duplikat.
4. Jika ambigu dan tafsir dapat mengubah isi, ajukan satu klarifikasi paling penting; jika tidak, gunakan tafsir wajar dan nyatakan asumsi.

### B. Susun usulan kalimat

1. Tulis kalimat menyatu dengan alur, gaya tutur, panjang sehat. Pertahankan makna, jangan melampaui bukti.
2. Tambah transisi bila perlu; hindari pengulangan informasi yang sudah ada.
3. Jangan ubah bagian lain yang tidak berkaitan. Jika informasi baru bertentangan dengan naskah lama, jelaskan pertentangan sebelum mengubah kesimpulan.
4. Simpan usulan sebagai teks ucapan, bukan catatan produksi. Untuk Shorts, masukkan narasi ke `Naskah Berstruktur` dan sesuaikan label segmen; untuk video panjang, masukkan kata ucapan ke `Naskah TTS` dan perbarui `Peta Struktur Cerita`.

### Persetujuan sebelum mengedit

Jika pengguna hanya meminta informasi ditambah/diperiksa, jangan langsung ubah file. Sampaikan dulu: informasi yang diminta; hasil pemeriksaan tautan riset tersedia; sumber baru yang ditemukan; bukti pendukung; usulan kalimat; bagian naskah yang akan diubah; perubahan file riset. Perbarui `naskah.md` dan `riset-sumber.md` bersamaan dalam satu perubahan; jangan hanya salah satu. Jika struktur/alur naskah berubah, perbarui `kerangka.md`; bila hanya perbaikan ejaan/tanda baca tanpa perubahan struktur/alur, `kerangka.md` tidak perlu diubah. Jangan ubah arahan video/arahan voice/file produksi lain kecuali terdampak dan disepakati. Jangan commit/push kecuali diminta eksplisit. Jika naskah berubah setelah arahan dibuat, batalkan status audit lulus, perbarui bagian visual terdampak, audit ulang sebelum generate.

### Pemeriksaan konsistensi

- Setiap informasi baru dapat ditelusuri ke file riset dan sumber benar-benar mendukung kalimatnya (rincian di `verifikasi-fakta-dan-sumber`).
- Tidak ada klaim melampaui bukti; bila bertentangan dengan naskah lama, jelaskan sebelum ubah kesimpulan.
- File riset mencatat semua sumber (lama+baru).
- Perubahan tidak menimbulkan pertentangan dengan bagian naskah lain; gaya/alur tetap alami.
- `naskah.md` dan `naskah-generate-audio/` tidak tercampur catatan riset/sumber/metadata/arahan produksi.

## Sumber dan ketergantungan

- Klaim faktual: wajib `verifikasi-fakta-dan-sumber` sebelum finalisasi.
- Penambahan info dari pengguna & gerbang persetujuan di **Menambahkan informasi dari pengguna**.
- Jika naskah berubah struktur/alur, periksa/perbarui `kerangka.md`; jangan biarkan usang/melewatkan bagian penting. Hanya perbaikan ejaan/tanda baca tanpa perubahan struktur/alur tidak memerlukan perubahan kerangka.
- Satu topik dapat punya beberapa file `naskah-generate-audio/` per provider; semua memakai naskah & arahan universal sama; jangan menyusun independen. Ikuti `audio-voice-over`.
- Ikuti alur empat tahap di `AGENTS.md`: finalkan naskah sebelum arahan video. Jika naskah direvisi setelah arahan tersedia, batalkan status audit lulus, perbarui bagian visual terdampak, audit ulang sebelum generate.
- Peracikan final termasuk dalam skill ini; jangan pakai skill terpisah untuk hal sama.
- Ikuti `AGENTS.md` dan struktur topik. Default Bahasa Indonesia, satu pembicara, audiens umum, gaya tutur alami, kecuali pengguna menentukan lain. Jika banyak karakter, identitas pembicara jelas di arahan visual/dokumen produksi, bukan di file naskah voice.
- Model rujukan naskah voice video panjang: `pola standar/naskah.md` — satu pembicara, Bahasa Indonesia, gaya percakapan, `Peta Struktur Cerita` berisi penanda dan rentang bagian non-ucapan, sedangkan `Naskah TTS` hanya kata-kata yang diucapkan tanpa label/metadata/timestamp/arahan/visual/sumber/catatan produksi/tag audio; struktur pembuka–pengembangan–penutup proporsional.

- Sebelum membuat folder dari template atau mengubah pola naskah, muat skill pemeliharaan-template; pastikan template naskah mengikuti preferensi yang disetujui, standar kanal, dan prosedur naskah yang berlaku.

## Prinsip dasar

1. **Masukan adalah bahan gagasan, bukan naskah jadi.** Ide/catatan/contoh/potongan kalimat/ungkapan kasar bahan untuk memahami maksud, bukan teks wajib disalin. Tangkap pesan, sudut pandang, tujuan utama; susun ulang urutan bila perlu; kembangkan dengan definisi, konteks, alasan, contoh, analogi, transisi yang benar-benar membantu. Jangan berhenti pada parafrasa dangkal atau sekadar memperpanjang kalimat mentah.
2. **Pertahankan maksud.** Jangan ubah sudut pandang, pesan utama, atau janji/implikasi penting. Jika pengguna eksplisit meminta kata/kutipan/istilah/susunan tertentu dipertahankan, ikuti pada bagian yang dimaksud.
3. **Jangan mengarang fakta.** Setiap fakta, angka, contoh faktual, konteks tambahan wajib diperiksa via `verifikasi-fakta-dan-sumber`. Jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastian. Jangan isi kekosongan dengan asumsi/fakta rekaan.
4. **Bahasa dan gaya.** Wajib gunakan gaya default friendly, natural, dan informative storytelling sesuai bagian **Gaya tutur default wajib**: akrab seperti menjelaskan hal menarik kepada teman, alami saat diucapkan, serta tetap informatif dan akurat. Hindari gaya artikel/laporan yang kaku maupun bahasa gaul, slang, candaan paksa, hiperbola, dramatisasi berlebihan, dan CTA otomatis. Jelaskan istilah teknis sebelum mengulang.
5. **Naskah untuk didengar, bukan untuk dibaca.** Ditulis berdasarkan bagaimana kalimat akan terdengar diucapkan, bukan terlihat dibaca. Tidak perlu memaksakan struktur tulisan seperti artikel, membuat semua kalimat lengkap dan formal, atau menyamakan panjang paragraf. Kalimat boleh pendek/panjang/terputus/menggantung jika sesuai cara penyampaian. Gunakan bahasa tutur alami, variasikan panjang kalimat dan pola penyampaian, gunakan tanda baca ekspresif untuk jeda/intonasi/penekanan/alur suara. Utamakan kenyamanan pendengar daripada kerapian visual. Bukan izin untuk naskah berantakan/sulit dipahami: alur, akurasi, hubungan antargagasan tetap jelas; yang tidak diwajibkan adalah kerapian seperti artikel.
6. **Ambigu.** Jika maksud masukan ambigu dan tafsir dapat mengubah pesan, ajukan satu pertanyaan klarifikasi paling penting. Jika tidak, gunakan tafsir wajar dan nyatakan asumsi.
7. **Durasi.** Jangan isi durasi dengan pengulangan; jangan potong konteks penting agar naskah lebih singkat. Tentukan panjang dari cakupan, kompleksitas, audiens, tempo bicara, kebutuhan visual.

## Tanda baca ekspresif dan ritme suara

Tanda baca berfungsi sebagai arahan pembacaan: jeda, intonasi, penekanan, arah penyampaian; bukan sekadar tata bahasa. Setiap tanda baca harus membuat pembacaan lebih natural dan mudah dipahami; jangan tambahkan secara acak atau di setiap kalimat. Bagian tenang/informatif/serius/netral tetap boleh memakai tanda baca biasa; tidak setiap kalimat perlu elipsis/seru/tanya. Perubahan emosi/ritme mengikuti isi. **Untuk video pendek, elipsis dilarang sepenuhnya dan tidak boleh digunakan sebagai penanda jeda atau rasa penasaran.**

- **Koma (,):** jeda pendek; memisahkan bagian kalimat dengan ritme berbeda; memberi waktu paham; membangun alur tutur alami; penekanan ringan sebelum/sesudah gagasan.
- **Titik (.):** akhiri satu gagasan; jeda lebih tegas; memisahkan informasi yang sebaiknya tidak dibacakan satu tarikan; ubah ritme sebelum gagasan berikut.
- **Elipsis (...):** khusus video panjang, dapat digunakan untuk membangun rasa penasaran; memberi jeda lebih panjang; menggantung kalimat sebelum mengungkap info penting; membuat pendengar menunggu; mengubah suasana/pemikiran. Boleh di tengah/akhir kalimat jika memang dibutuhkan. Jangan selalu menggantinya dengan titik karena karakter jedanya berbeda. **Jangan gunakan elipsis dalam naskah video pendek.**
- **Tanda tanya (?):** intonasi bertanya; ajak pendengar berpikir; bangun rasa penasaran; hubungkan pertanyaan dengan jawaban berikut. Boleh di tengah narasi.
- **Tanda seru (!):** tekan info penting; tunjukkan keterkejutan; tekanan emosional; pernyataan lebih tegas. Jangan hampir semua kalimat; gunakan ketika ada alasan penyampaian.
- **Tanda pisah (—):** jeda sebelum penjelasan tambahan; sisipkan kontras; ubah arah pembicaraan; tekan bagian setelahnya.
- **Titik dua (:) dan titik koma (;):** jika membantu menghubungkan dua gagasan berkaitan atau memperkenalkan penjelasan. Jangan hindari hanya karena dianggap formal, tapi pastikan pembacaan wajar.
- **Kombinasi:** boleh dikombinasikan untuk ritme/intonasi tertentu selama tidak mengganggu pembacaan. Untuk video pendek, jangan mengombinasikan tanda baca dengan elipsis karena elipsis tidak diperbolehkan.

**Ritme dan variasi penyampaian:** jangan susun seluruh naskah dengan pola kalimat sama. Gunakan variasi sesuai konteks: kalimat pendek (tekanan, fakta penting, jeda tegas); kalimat panjang (proses, sebab-akibat, kesinambungan; pecah jika terlalu panjang untuk satu tarikan); kalimat menggantung (rasa penasaran sebelum jawaban); pertanyaan retoris; kontras; penekanan. Variasi tidak harus jumlah/urutan sama; sesuai kebutuhan topik/suasana/karakter.

**Contoh perbedaan penulisan:** gaya artikel vs voice-over. Contoh B (voice) lebih sesuai karena variasi kalimat, jeda, penekanan, tapi jangan salin pola B mekanis; setiap naskah ritme sesuai isi. Contoh C (rasa penasaran) dan D (ubah ritme) menunjukkan susunan kalimat juga disesuaikan agar nyaman didengar, bukan hanya tanda baca.

**Kesalahan yang harus dicegah:** terlalu utamakan tata bahasa formal; menganggap tanda baca harus sewajarnya; menambah tanda baca acak; semua kalimat dramatis; pola sama berulang; mengorbankan akurasi; memasukkan arahan audio ke file naskah (file tetap hanya kata-kata yang diucapkan; jika perlu arahan delivery atau tag suara, taruh di file siap-generate `naskah-generate-audio/` sesuai provider: Google AI Studio memakai `Style instructions:` + `Text:`, ElevenLabs memakai narasi + tag resmi inline).

**Penerapan panjang/pendek:** standar berlaku keduanya. Panjang: pertahankan variasi ritme; jangan semua pembahasan terdengar laporan/ceramah; gunakan pertanyaan/kontras/jeda/penekanan; ruang penjelasan; jangan semua dramatis; sesuaikan ritme dengan suasana. Elipsis boleh digunakan jika diperlukan untuk membangun jeda atau rasa penasaran. Pendek: hook kuat dan alami; penyampaian padat langsung; jeda untuk hook/info penting; hindari pembukaan panjang; satu pesan utama; jangan memaksakan semua durasi terisi suara. Gunakan koma, titik, tanda tanya, tanda seru, atau tanda pisah untuk mengatur ritme. **Jangan gunakan elipsis dalam bentuk apa pun.** `naskah.md` memakai paragraf terpisah (baris kosong antarparagraf) agar mudah dibaca, sedangkan bagian `Text:`/file ElevenLabs tidak memakai baris kosong dan ditulis sebagai satu blok teks berkesinambungan; `generate-aistudio.md` memakai dua bagian berlabel. Jika pendek dari naskah master panjang, patuhi aturan pemotongan naskah master; jangan ubah kata-kata naskah master hanya demi menyesuaikan tanda baca, kecuali aturan proyek mengizinkan revisi.

## Naskah video panjang

**Tujuan dan cakupan:** utuh, informatif, enak didengar sepanjang alur. Tidak ada batas durasi baku; tetapkan dari topik, kedalaman, audiens, kecepatan bicara. Video panjang format utama; jangan jadikan satu menit/format vertikal default.

**Struktur isi (dapat disesuaikan):** 1 pembuka (kenalkan persoalan/pertanyaan/konteks); 2 landasan (istilah, latar, info dasar); 3 pembahasan (gagasan utama urutan logis); 4 pendalaman (contoh, data, perbandingan, sebab-akibat); 5 nuansa dan batasan (pengecualian, ketidakpastian, sudut lain); 6 penutup (rangkum inti, kesimpulan tidak melebihi bukti). Jangan kaku; sesuaikan bentuk topik/tujuan, pastikan ada pembuka, pengembangan, penutup proporsional.

**Gaya tutur:** seolah-olah menjelaskan kepada seseorang; tulis untuk didengar, bukan dibaca; variasikan panjang kalimat/paragraf; gunakan tanda baca ekspresif (rujuk bagian Tanda baca); hindari nada monoton; gunakan pertanyaan/analogi/contoh/transisi percakapan bila membantu; jangan ulang gagasan hanya tambah durasi.

**Ketertarikan pendengar:** setiap segmen harus memberi nilai atau alasan yang wajar untuk menyimak bagian berikutnya, misalnya informasi baru, hubungan sebab-akibat, kontras, bukti, pertanyaan yang akan dijawab, atau perubahan pemahaman. Tidak semua kalimat harus menjadi pemancing rasa penasaran; variasikan kalimat informatif, penjelas, dan transisi agar narasi tetap alami. Jangan menambahkan misteri atau dramatisasi yang tidak didukung fakta.

**Durasi dan ritme:** perkirakan durasi dari jumlah kata dan kecepatan bicara wajar, termasuk jeda. Beri ruang visual menjelaskan tanpa narasi terus-menerus. Hindari bagian panjang monoton/penuh fakta tanpa penjelasan. Atur ritme dengan variasi kalimat, contoh, pertanyaan, jeda.

**Akurasi dan kejelasan:** jangan tambah klaim tidak didukung sumber; bedakan fakta/opini/interpretasi/hipotesis/prediksi; jelaskan periode/konteks angka/data; jangan sederhanakan hingga makna salah; jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastian; analogi alat bantu, bukan pengganti fakta.

**File voice:** `naskah.md` memuat `Peta Struktur Cerita` dan `Naskah TTS`. Peta boleh memiliki heading label seperti Hook, Konteks, Perkembangan, dan Payoff serta rentang paragraf; peta tidak dibacakan. Bagian `Naskah TTS` hanya kata-kata yang diucapkan, tanpa judul/heading/metadata/timestamp/label adegan/pembicara/arahan emosi/tempo/jeda/visual/sumber/catatan produksi/tag audio. Angka pada bagian `Naskah TTS` boleh ditulis dalam bentuk digit, kecuali aturan provider pada file siap-generate TTS. Sebelum menandai `NASKAH_FINAL`, periksa bagian TTS tidak memuat tag ekspresi/tempo/jeda dalam kurung. Gunakan paragraf dan tanda baca untuk ritme/kenyamanan pembacaan, bukan tata bahasa artikel.

## Naskah video pendek

**Tujuan dan satu pesan utama:** inti, cepat dipahami, nyaman didengar. Pilih satu ide inti saja; hindari banyak topik sekaligus. Untuk YouTube Shorts, durasi maksimum internal channel adalah 2,5 menit (150 detik) pada video persegi atau vertikal. YouTube platform mengizinkan hingga 3 menit, tetapi batas diatur lebih ketat; jangan melebihi 2,5 menit atau memperpanjang naskah hanya untuk mendekatinya. Keputusan format (satu Shorts, serial Shorts, video panjang) dan pembagian materi mengikuti `video-pendek-produksi`. Jika pendek diambil dari video panjang master, gunakan segmen naskah master secara persis tanpa mengubah kata-kata; jangan meringkas/parafrasekan narasi master.

**Komposisi mikro (micro-storytelling):** tulis Shorts sebagai rangkaian segmen pendek yang masing-masing punya fungsi jelas dan membuat alur terus bergerak. Letakkan label dalam tanda kurung siku pada baris tersendiri tepat sebelum segmen terkait di `Naskah Berstruktur`. Label yang dapat dipilih antara lain:

- `[HOOK]` — pembuka spesifik yang segera memberi alasan untuk menonton.
- `[OPEN-LOOP]` — pertanyaan atau informasi yang sengaja belum lengkap dan akan dibayar kemudian.
- `[KONTEKS]` — latar minimum agar penonton memahami cerita.
- `[RE-HOOK]` — bagian yang memperbarui atau memperkuat rasa penasaran agar penonton ingin mengikuti tahap cerita berikutnya; dapat memakai fakta, kontras, perubahan, konsekuensi, atau pertanyaan yang relevan dan tidak harus membuka misteri baru.
- `[REVEAL]` / `[BUKTI]` — pengungkapan atau bukti yang mengembangkan pemahaman.
- `[MINI-PAYOFF]` — jawaban atau kepuasan parsial sebelum bagian cerita berikutnya.
- `[ESKALASI]` — perkembangan yang menambah bobot, konsekuensi, atau kompleksitas.
- `[BATAS-KEPASTIAN]` — penjelasan tentang hal yang belum dapat dipastikan agar cerita tetap akurat.
- `[PAYOFF-UTAMA]` — jawaban atau pemahaman yang membayar janji dan pertanyaan utama.
- `[PENUTUP]` — kesan akhir atau penghubung tambahan bila memang diperlukan.

## Konsistensi format label fungsi

Label fungsi dalam `Naskah Berstruktur` harus menggunakan format yang konsisten dalam satu file `naskah.md`. Label multi-kata wajib menggunakan tanda hubung (`-`) sebagai pemisah, misal `[BATAS-KEPASTIAN]`, `[OPEN-LOOP]`, `[MINI-PAYOFF]`, `[PAYOFF-UTAMA]`. Spasi dan garis bawah (`_`) dilarang. Semua label dalam satu file harus menggunakan tanda hubung yang sama; jangan mencampur pemisah. Skill ini memaksakan tanda hubung agar pemicu sinkronisasi dan kutipan arahan visual tidak ambigu.

Daftar label dan urutannya bukan pola wajib. Pilih, ulangi, gabungkan, atau lewati fungsi sesuai materi. Re-hook boleh muncul beberapa kali, termasuk setelah mini payoff atau payoff utama, hanya bila ada informasi baru yang benar-benar layak dibuka. Pastikan payoff utama tetap menyelesaikan janji utama; jangan membuka loop baru hanya untuk menunda penyelesaian.

**Hook dan rasa penasaran:** buka dalam 0–3 detik dengan fakta, konflik, konsekuensi, kejanggalan, atau pertanyaan spesifik yang akurat. Jangan membuka dengan salam, perkenalan kanal, atau pengantar umum. Bayar janji pembuka secepat mungkin dan jangan menahan fakta utama tanpa alasan cerita. Open loop harus memiliki jawaban atau penyelesaian yang jelas; jangan membuat pertanyaan sensasional yang tidak dibayar.

**Retensi melalui perkembangan segmen:** setiap segmen harus menambah fakta, konteks, bukti, konsekuensi, perubahan pemahaman, atau pertanyaan lanjutan yang relevan. Mini payoff memberi kepuasan kecil agar semua informasi menarik tidak ditahan sampai akhir. Setelah mini payoff, re-hook dapat membuka lapisan cerita baru. Variasikan bentuknya; tidak semua re-hook harus berupa pertanyaan. Tidak semua kalimat harus dramatis atau menjadi pemancing rasa penasaran—kalimat penjelas yang diperlukan tetap boleh tenang dan langsung.

**Payoff dan penutup:** payoff utama membayar pertanyaan/pesan utama pada saat isi sudah siap, bukan pada persentase durasi yang ditetapkan secara kaku. Taruh payoff utama di sekitar 80–90% durasi video (mis. detik 25 dari 30, detik 40 dari 45, detik 50 dari 60), lalu berhenti seketika payoff mendarat. Setelah payoff utama, penutup boleh memberi implikasi, konteks lebih luas, atau re-hook tambahan hanya bila benar-benar menambah nilai narasi; jangan menambahkan sign-off, CTA, cliffhanger, atau kalimat penggantung secara paksa. Akhiri pada konten, bukan pada ucapan terima kasih atau rekap. Referensi bukti: YouTube mengukur kepuasan melalui survei bintang 1–5 (valued watchtime), like, dislike, dan "Not interested"; CTA paksaan dan penambahan waktu tanpa nilai justru menurunkan kepuasan.

**Isi dan pengisi durasi:** pegang satu pesan utama; hindari pengantar panjang, pengulangan, dan kalimat pengisi. Jangan menambah segmen hanya untuk memperpanjang durasi atau memaksa semua waktu terisi suara; beri ruang bagi jeda dan visual. Pastikan setiap segmen saling terhubung secara sebab-akibat atau perkembangan informasi.

**Word budget dan durasi:** tentukan panjang dari pesan utama dan kebutuhan visual, dengan batas YouTube Shorts maksimal 3 menit (180 detik) pada video persegi atau vertikal yang memenuhi syarat. Jangan memperpanjang atau memotong naskah demi mengejar angka durasi. Word budget tetap menjadi estimasi awal: sekitar 60–80 kata untuk 30 detik, 120 kata untuk 45 detik, dan 140–160 kata untuk 60 detik pada kecepatan sekitar 150 kata/menit; ukur kecepatan aktual dengan membaca keras-keras.

**Gaya tutur:** kalimat cenderung ringkas dan mudah diucapkan, tetapi panjangnya boleh bervariasi mengikuti kebutuhan. Gunakan bahasa sederhana, konkret, dan alami. Gunakan koma, titik, tanda tanya, tanda seru, atau tanda pisah untuk ritme; elipsis (`...`) tetap dilarang dalam naskah video pendek. Bangun rasa penasaran lewat isi dan urutan informasi, bukan tanda baca berlebihan, dramatisasi, atau bahasa gaul yang dipaksakan.

## Sinyal kepuasan penonton (YouTube)

YouTube mengukur kepuasan penonton bukan hanya dari durasi tonton, tetapi dari "valued watchtime": waktu tonton yang penonton penilai berharga melalui survei bintang 1–5. Hanya video yang diberi rating 4–5 bintang yang dihitung sebagai valued watchtime. Sinyal kepuasan mencakup survei, like, share, dislike, "Not interested", dan "Don't recommend channel" (YouTube Help; YouTube Insider, 15 Sep 2021).

Implikasi untuk naskah:

- Janji hook harus dibayar di akhir video; janji yang tidak terpenuhi membuat penonton merasa ditipu dan puasannya turun.
- Durasi harus sesuai isi; memperpanjang dengan pengisi atau pengulangan justru menurunkan kepuasan.
- Akhiri segera setelah payoff utama mendarat; jangan tambahkan sign-off, outro, atau rekap yang tidak menambah nilai.
- CTA paksaan (subscribe, like, komentar wajib) dilarang karena memutus alur dan mengurangi nilai yang diterima penonton.

**Format naskah dan TTS:** `naskah.md` untuk Shorts memakai `## Naskah Berstruktur`, paragraf narasi, dan label fungsi non-ucapan sebelum segmen terkait. Saat menyusun file provider, hapus semua baris label dan gabungkan narasi sesuai urutan menjadi satu blok teks bersih tanpa baris kosong; pertahankan kata, urutan, dan tanda baca. Google AI Studio tetap memakai `Style instructions:` + `Text:`, sedangkan ElevenLabs memakai narasi dan tag resmi inline sesuai skill `audio-voice-over`. Teks layar/caption tetap disusun terpisah sesuai kebutuhan visual; jangan mencampur arahan visual atau produksi ke narasi.

## Peracikan final

Berlaku untuk naskah panjang dan pendek, serta bahan mentah/dialog yang perlu diracik menjadi ucapan. Tujuan: ucapan alami, jelas, mudah dipahami, nyaman didengar—bukan kalimat hanya terlihat bagus dibaca.

**Jenis bahan:** ide/pemikiran belum tersusun, potongan kata/kalimat, ungkapan sehari-hari, naskah voice-over kaku, dialog antartokoh, narasi perlu disesuaikan emosi adegan, kalimat perlu disesuaikan durasi. Pengguna tidak perlu naskah lengkap; bahan mentah dapat diracik jadi ucapan utuh.

**Prinsip peracikan:** pertahankan maksud (pahami pesan utama sebelum ubah susunan; jangan tambah fakta/konteks/kesimpulan yang tidak diberikan; jangan ubah sudut pandang/pesan utama; jika ambigu tanyakan satu hal paling penting); gunakan bahasa percakapan (Bahasa Indonesia alami/lazim; hindari gaya artikel/laporan/akademis bila konteks percakapan; hindari kata formal tak perlu dan istilah rumit jika ada ungkapan lebih sederhana; hindari pengulangan; jangan semua kalimat berpola/panjang sama; jangan memaksakan bahasa gaul); sesuaikan emosi (pahami suasana dan tujuan sebelum pilih kata; emosi terasa dari pilihan kata dan cara penyampaian, bukan hanya seru/kata dramatis; contoh suasana: penasaran, terkejut, sedih, antusias, serius, santai); utamakan kenyamanan diucapkan (kalimat tidak terlalu panjang satu tarikan, susunan mudah diucapkan, perpindahan antarkalimat natural, jeda tepat, penekanan tidak ambigu, pendengar dapat ikuti alur; pecah kalimat panjang bila perlu tapi jangan potong hubungan antargagasan); tulis untuk didengar (nilai dari cara ia akan terdengar, bukan kerapian tulisan; gunakan kalimat pendek/panjang/menggantung; gunakan pertanyaan/kontras/jeda/tanda baca ekspresif; jangan semua dramatis atau tanda baca berlebihan). Untuk video pendek, terapkan larangan elipsis; `naskah.md` memakai paragraf terpisah, sedangkan bagian `Text:`/`generate-elevenlabs.md` satu blok tanpa baris kosong dan `generate-aistudio.md` memakai dua bagian berlabel.

**Pemeriksaan sebagai pendengar:** sebelum menyerahkan, bayangkan seseorang mendengarkan tanpa melihat teks. Tanyakan 12 poin: terdengar seperti seseorang berbicara langsung? ada kalimat terlalu formal/seperti artikel? variasi panjang kalimat cukup? ada bagian datar/monoton? tanda baca membantu jeda? membantu intonasi? info penting mendapat penekanan? butuh jeda untuk rasa penasaran? perpindahan antarkalimat natural? terlalu banyak tanda baca mengganggu kelancaran pembacaan? kalimat berpotensi dibaca keliru? keseluruhan nyaman didengar awal-akhir? Jika gagal, perbaiki sebelum menyerahkan (pecah/gabung/ubah urutan/tambah pertanyaan/kontras/ubah tanda baca/jeda sebelum info penting/ubah bentuk kalimat percakapan), berdasarkan kebutuhan bukan satu pola semua kalimat. Untuk video pendek, pastikan bagian `Text:`/`generate-elevenlabs.md` tidak ada baris kosong dan tidak ada elipsis; `generate-aistudio.md` memakai dua bagian berlabel; `naskah.md` tetap memakai paragraf.

**Pemeriksaan bahasa dan pengucapan:** ejaan, tata bahasa, susunan kalimat, tanda baca yang memengaruhi jeda/intonasi, kata ambigu, istilah asing, singkatan, angka, tanggal, simbol, kata sulit, dan kata yang berpotensi salah dibaca. Periksa berdasarkan teks, kaidah bahasa, dan perkiraan pelafalan yang wajar. Pastikan tanda baca ekspresif menghasilkan jeda/intonasi yang diinginkan tanpa berlebihan atau membuat makna ambigu. Elipsis/seru/tanya berulang dalam satu kalimat dapat menimbulkan pembacaan berlebihan. Untuk video pendek, jangan gunakan elipsis sama sekali; ganti dengan susunan kalimat atau tanda baca lain yang menghasilkan ritme sesuai. Jika perlu, tuliskan bentuk pengucapan yang lebih mudah dipahami tanpa mengubah penulisan fakta/istilah asli sembarangan.

**Penyesuaian durasi:** sesuaikan panjang ucapan dengan waktu tersedia, termasuk perkiraan kecepatan bicara, jeda, dan perubahan emosi. Jangan memenuhi seluruh durasi dengan suara; beri ruang aksi/ekspresi/momen visual. Jika terlalu panjang, padatkan tanpa hilangkan inti. Jangan percepat secara tidak wajar agar seluruh teks masuk durasi.

**Format hasil:** jika pengguna memberi bahan mentah, tampilkan hasil ucapan yang sudah diracik. Jika memberi naskah lengkap, tampilkan hasil sesuai cakupan. Untuk Shorts aktif, `naskah.md` memuat `Naskah Berstruktur` dengan label fungsi non-ucapan sebelum segmen; teks provider dibuat dengan menghapus label dan mempertahankan narasi secara persis. Untuk video panjang legacy, pertahankan `Peta Struktur Cerita` dan `Naskah TTS`. Catatan emosi, tempo, jeda, penekanan, serta pengucapan tidak dimasukkan ke teks ucapan; kontrol audio ditempatkan di `naskah-generate-audio/` sesuai tool/provider.

**Aturan penting:** jangan ubah maksud demi kalimat terdengar indah; jangan buat ucapan terlalu puitis jika konteks percakapan biasa; jangan gunakan ungkapan dramatis berlebihan; jangan buat setiap kalimat seperti slogan; jangan ulang informasi hanya perpanjang durasi; jangan anggap kalimat benar tata bahasa otomatis nyaman didengar; jangan ubah karakter pembicara tanpa alasan; utamakan kejelasan dan kenyamanan pendengar daripada keindahan tulisan.

## Alur kerja

### Workflow penyusunan naskah Shorts (jalur aktif)

Ikuti urutan keputusan berikut. Mulailah dari memahami materi dan membangun alur cerita; jangan mulai dengan memaksakan hook, re-hook, jumlah segmen, atau pola yang sama pada setiap video. Tujuan workflow ini adalah menghasilkan cerita yang jelas dan menjaga perhatian melalui perkembangan yang benar-benar terjadi.

1. **Periksa masukan dan bahan yang tersedia.**
   - Baca brief, kerangka, riset-sumber, task, dan catatan revisi yang tersedia pada folder konten.
   - Terapkan pelajaran terdahulu yang relevan; jangan memaksakan catatan yang tidak sesuai.
   - Pastikan klaim faktual telah ditangani melalui skill verifikasi-fakta-dan-sumber. Jangan memakai klaim yang belum didukung hanya karena berpotensi menjadi hook.
   - Pastikan tujuan, audiens, satu pesan utama, batas cakupan, dan batas durasi dipahami.
   - Hasil tahap ini: kumpulan bahan yang dapat dipakai dan batas cerita yang jelas.

2. **Identifikasi dan seleksi poin penting.**
   - Ekstrak peristiwa, fakta, tokoh, perubahan, sebab-akibat, konflik, konsekuensi, dan bukti yang membentuk cerita.
   - Pisahkan poin utama yang diperlukan untuk memahami cerita dari poin pendukung yang memperkuatnya.
   - Singkirkan pengulangan, detail yang tidak mendukung sudut cerita, dan informasi yang belum layak disajikan sebagai fakta.
   - Jangan menulis hook dulu pada tahap ini.
   - Hasil tahap ini: daftar poin penting yang sudah dipilih dan memiliki dasar informasi.

3. **Tentukan inti dan sudut cerita.**
   - Rumuskan apa yang sebenarnya diceritakan dalam satu pesan utama.
   - Tentukan perubahan, persoalan, kejanggalan, konflik, konsekuensi, atau hal paling bernilai yang membuat cerita layak diikuti.
   - Pastikan semua poin utama mendukung inti tersebut. Bila materi mengandung beberapa cerita yang berdiri sendiri, pertimbangkan pemisahan sudut sesuai aturan produksi; jangan mencampur banyak pesan ke satu Shorts.
   - Hasil tahap ini: inti cerita dan arah penyampaiannya.

4. **Susun urutan alur dari poin penting.**
   - Atur poin agar hubungan antarbagiannya dapat diikuti: kronologi, sebab-akibat, perubahan situasi, pengungkapan bertahap, atau susunan lain yang paling jelas dan tetap akurat.
   - Tentukan konteks minimum yang perlu diketahui penonton sebelum memahami perkembangan berikutnya.
   - Pastikan setiap tahap membawa informasi, bukti, konsekuensi, perubahan pemahaman, atau perkembangan yang diperlukan.
   - Jangan menahan fakta penting hanya demi dramatisasi; penundaan pengungkapan harus memiliki alasan cerita.
   - Hasil tahap ini: perjalanan cerita dari pembuka sampai penyelesaian, sebelum kalimat narasi ditulis.

5. **Pilih hook utama setelah keseluruhan alur terlihat.**
   - Tinjau inti dan urutan cerita, lalu pilih fakta, konflik, konsekuensi, kejanggalan, kontras, atau pertanyaan paling kuat yang benar-benar didukung materi.
   - Hook harus mewakili janji utama cerita dan memberi alasan yang jelas untuk terus menonton.
   - Pastikan bagian akhir cerita memiliki informasi yang dapat memenuhi janji tersebut. Hindari pembuka yang lebih besar daripada bukti atau isi sebenarnya.
   - Untuk Shorts, perhatikan standar pembuka 0–3 detik tanpa memaksa semua hook berbentuk pertanyaan.
   - Hasil tahap ini: hook utama yang terhubung dengan inti dan penyelesaian cerita.

6. **Evaluasi kebutuhan re-hook di sepanjang alur.**
   - Telusuri narasi dari satu tahap ke tahap berikutnya. Nilai apakah perkembangan cerita yang sedang disampaikan sudah cukup membuat penonton ingin mengikuti kelanjutannya.
   - Tambahkan re-hook hanya ketika diperlukan untuk memperbarui atau memperkuat rasa penasaran dan mendorong penonton mengikuti tahap cerita berikutnya.
   - Re-hook harus terhubung dengan hook utama atau perkembangan cerita yang relevan. Bentuknya dapat berupa fakta baru, kontras, perubahan, konsekuensi, pengungkapan sebagian, atau pertanyaan; tidak harus selalu membuka misteri baru.
   - Setelah re-hook, narasi berikutnya harus benar-benar mengembangkan hal yang dijanjikan atau diarahkan oleh re-hook tersebut.
   - Jika re-hook digunakan lebih dari sekali, susun sebagai perkembangan rasa penasaran, bukan pengulangan: re-hook awal dapat mempersempit fokus ke mekanisme atau pertanyaan inti; setelah penjelasan atau mini payoff memberi kemajuan, re-hook berikutnya dapat menggeser fokus ke dimensi lain yang masih terkait, seperti kontras, pengecualian, konsekuensi, atau penerapan. Jangan mengulang pertanyaan pertama dengan kata berbeda.
   - Setiap re-hook lanjutan harus punya alasan dan arah pengembangan yang jelas; bagian setelahnya perlu benar-benar membayar atau mengembangkan arah tersebut.
   - Jangan membuat re-hook hanya sebagai kalimat dramatis, pertanyaan kosong, atau transisi yang tidak menambah alasan untuk menyimak.
   - Jumlah dan posisi re-hook tidak ditetapkan. Boleh berulang, hanya sekali, atau tidak diperlukan jika perkembangan cerita sudah cukup kuat. Jangan memasang re-hook pada setiap paragraf atau pada jarak yang seragam; dua kali bukan pola wajib.
   - Hasil tahap ini: titik re-hook yang memang diperlukan, beserta alasan dan perkembangan cerita yang mengikutinya.

7. **Rencanakan payoff dan penyelesaian rasa penasaran.**
   - Periksa janji hook utama serta rasa penasaran yang sengaja dibangun oleh re-hook atau open loop.
   - Untuk setiap rasa penasaran yang bermakna, tentukan bagian cerita yang akan memberi jawaban, pengungkapan, akibat, atau penyelesaian yang sesuai.
   - Beberapa rasa penasaran boleh tetap terbuka bersamaan dan dijawab pada tahap berbeda. Jawaban juga boleh diberikan bertahap; satu payoff dapat menyelesaikan lebih dari satu rasa penasaran.
   - Selama jawaban ditunda, narasi tetap harus memberi perkembangan yang bernilai. Jangan menumpuk pertanyaan tanpa informasi baru atau menunda jawaban hanya untuk memperpanjang video.
   - Pastikan payoff utama memenuhi janji utama cerita. Jika suatu rasa penasaran tidak memiliki jawaban yang didukung bukti, ubah cara membukanya, berikan batas kepastian, atau hilangkan janji tersebut.
   - Catat hubungan pembuka dan penyelesaiannya seperlunya pada kerangka atau catatan kerja yang sudah tersedia. Jangan membuat file baru hanya untuk memetakan hook-payoff.
   - Hasil tahap ini: jalur penyelesaian yang jelas untuk rasa penasaran utama dan pendukung.

8. **Tulis narasi lengkap mengikuti alur yang sudah dirancang.**
   - Rangkai poin penting menjadi ucapan yang alami, runtut, dan nyaman didengar.
   - Bangun transisi yang membuat hubungan antartahap terasa wajar. Narasi tidak harus selalu dramatis; bagian penjelas tetap perlu memberi informasi yang jelas.
   - Setiap segmen harus mendukung inti cerita, memberi nilai, mengembangkan perkembangan sebelumnya, atau membawa penonton menuju tahap berikutnya.
   - Gunakan label fungsi yang sudah tersedia pada Naskah Berstruktur hanya ketika label tersebut membantu memahami fungsi segmen. Jangan menganggap seluruh daftar label wajib dipakai.
   - Jangan menambahkan istilah, label, urutan, atau definisi elemen narasi baru sebagai standar tanpa membahas dan menyepakatinya terlebih dahulu.
   - Hasil tahap ini: draf Naskah Berstruktur yang utuh.

9. **Audit hubungan hook, perkembangan narasi, dan payoff.**
   - Baca naskah dari awal sampai akhir seolah-olah pendengar belum mengetahui ceritanya.
   - Telusuri setiap hook, re-hook, dan open loop yang benar-benar membangun rasa penasaran: di bagian mana dibuka, bagaimana narasi mengembangkannya, dan di bagian mana diselesaikan.
   - Tandai dan perbaiki masalah berikut:
     - rasa penasaran yang tidak mendapatkan jawaban atau penyelesaian;
     - jawaban ada, tetapi tidak memenuhi janji yang dibangun;
     - jawaban terlalu lama ditunda tanpa perkembangan yang bernilai;
     - re-hook menjanjikan sesuatu yang tidak dikembangkan oleh narasi berikutnya;
     - hook tidak sesuai dengan inti atau bukti cerita;
     - beberapa rasa penasaran membuat cerita kehilangan arah utama.
   - Periksa juga akurasi, kelogisan urutan, kecukupan konteks, transisi, pengulangan, kepadatan, durasi, gaya tutur, dan kenyamanan saat dibacakan.
   - Jika masalah berada pada alur, perbaiki urutan atau pemilihan poin; jangan otomatis menambah hook baru sebagai solusi.
   - Hasil tahap ini: naskah yang alurnya jelas, rasa penasarannya terjaga, dan janji ceritanya dibayar.

10. **Finalisasi naskah.**
    - Periksa kembali label non-ucapan dan pastikan format Naskah Berstruktur sesuai aturan.
    - Jika perubahan naskah mengubah struktur atau urutan cerita, perbarui kerangka.md agar tetap sesuai.
    - Siapkan teks provider TTS dengan membuang label dan mempertahankan kata, urutan, serta tanda baca narasi secara persis, mengikuti skill audio-voice-over.
    - Tandai status NASKAH_FINAL di catatan kerja di luar file voice.
    - Jangan mulai membuat atau memperbarui arahan video selama naskah masih direvisi. Jika naskah berubah setelah arahan tersedia atau audit keselarasan lulus, ikuti aturan pembatalan status dan audit ulang.

### Video panjang legacy

Untuk materi video panjang yang memang diminta secara eksplisit, pertahankan format Peta Struktur Cerita dan Naskah TTS. Baca brief, kerangka, serta riset; susun perkembangan pembahasan secara bertahap; tentukan pembuka, konteks, pendalaman, penjelasan atau puncak utama, dan penyelesaian secara proporsional; lalu tulis dan audit naskah sebagai satu alur utuh. Jangan menerapkan batas hook 0–3 detik, label Shorts, atau pola mikro Shorts secara otomatis pada video panjang. Pertahankan model arsip dan ketentuan video panjang yang sudah berlaku.

### Batas workflow

- Workflow ini mengatur proses penyusunan narasi, bukan menggantikan workflow produksi Shorts secara keseluruhan.
- Definisi formal, daftar label, dan taksonomi elemen narasi tidak diperluas atau diubah hanya melalui workflow ini. Pembaruan definisi atau istilah harus dibahas dan disepakati terlebih dahulu.
- Tidak ada jumlah hook, re-hook, open loop, mini payoff, atau jarak kemunculan yang diwajibkan.
- Jangan membuat file tambahan untuk workflow ini. Gunakan kerangka dan catatan kerja yang sudah menjadi bagian proses produksi.

## Catatan revisi dan pembelajaran per konten

Setiap revisi bermakna pada naskah atau materi produksi wajib dicatat di `catatan-revisi.md` pada folder konten yang sama.

**Catatan ini wajib dipakai sebagai masukan kerja, bukan hanya diisi sebagai arsip:**

1. Saat mulai mengerjakan konten, cari dan baca `catatan-revisi.md` di folder konten tersebut. Jika belum ada, lanjutkan tanpa membuat file kosong; buat ketika revisi bermakna pertama benar-benar terjadi. Untuk konten baru yang belum punya catatan, periksa catatan konten lain hanya jika topik, format, atau masalahnya relevan.
2. Sebelum menyusun atau merevisi naskah, pilih pelajaran terdahulu yang relevan dan terapkan pada keputusan konkret. Jangan menyalin semua catatan atau memaksakan pelajaran yang tidak sesuai konteks.
3. Setelah revisi bermakna diterapkan, perbarui catatan pada folder konten yang sama. Catat perubahan dan hasil yang benar-benar dapat diamati; jika belum ada data atau pengujian, tulis bahwa dampaknya belum diketahui.
4. Pada evaluasi konten berikutnya, periksa apakah pelajaran sebelumnya berhasil mencegah masalah atau perlu diperbaiki. Jika pelajaran tidak lagi relevan atau terbukti keliru, tandai dengan alasan; jangan hapus riwayatnya.
5. Saat pola serupa muncul pada beberapa konten, bandingkan bukti dan konteksnya. Usulkan pembaruan skill hanya jika pelajaran cukup berulang, dapat diterapkan lintas konten, dan tidak bertentangan dengan aturan yang lebih tinggi. Setelah skill diperbarui, catatan per konten tetap dipertahankan sebagai jejak kasus.
6. Sebelum menyusun naskah untuk konten baru, baca `.agents/knowledge/revisi/indeks.md` jika tersedia, lalu baca rangkuman kategori yang sesuai. Terapkan prinsip tervalidasi; gunakan temuan sementara sebagai pertimbangan yang perlu diuji, bukan aturan mutlak. Buka catatan sumber jika konteks kasus diperlukan.
7. Setelah catatan revisi bertambah atau pola lintas konten perlu disintesis, jalankan `/rangkum-revisi`. Jangan menyalin seluruh riwayat ke skill atau mengubah rangkuman tanpa memeriksa sumber aslinya.

8. Sebelum merevisi, periksa apakah `catatan-revisi.md` sudah ada. Jika belum, buat file tersebut; jangan menaruh riwayat revisi di root repository atau mencampurnya ke `naskah.md`.
9. Catat setelah revisi benar-benar diterapkan, bukan sekadar usulan yang belum disetujui. Setiap entri memuat masalah/masukan, penyebab yang ditemukan, arah dan perubahan yang diterapkan, hasil evaluasi, serta pelajaran yang dapat dipakai pada konten berikutnya.
10. Catat revisi yang memengaruhi hook, pesan, alur, sebab-akibat, karakter, emosi, akurasi, retensi, struktur, atau kualitas produksi. Koreksi typo, format, dan tanda baca kecil yang tidak mengubah makna tidak perlu menjadi entri tersendiri.
11. Gunakan bukti dari naskah, masukan pengguna, riset, atau hasil evaluasi. Bedakan penyebab yang terkonfirmasi dari dugaan; jangan mengarang alasan atau mengklaim hasil performa yang belum diukur.
12. Pertahankan riwayat lama dan tambahkan entri baru secara kronologis. Jika beberapa perubahan merupakan satu rangkaian revisi, kelompokkan dalam satu entri agar catatan tidak terpecah-pecah.
13. Tulis pelajaran yang spesifik dan dapat digunakan ulang. Jangan otomatis mengubah satu kasus menjadi aturan umum; pola yang berulang dan sudah tervalidasi dapat diusulkan untuk dirangkum ke skill terkait.
14. Setelah revisi, pastikan catatan menjelaskan hasil akhir dan hal yang masih perlu diuji. Catatan revisi adalah sumber pembelajaran per konten, bukan pengganti riset, kerangka, atau status audit.

Format entri yang disarankan:

```markdown
## Revisi: <fokus perubahan>

- Masalah/masukan:
- Penyebab:
- Perubahan:
- Hasil:
- Pelajaran:
- Status evaluasi: <terverifikasi / perlu diuji>
```

## Pemeriksaan akhir

Naskah harus mudah diikuti tanpa melihat layar, cakupan cukup, tidak mengulang, tidak terasa artikel, dan tidak menyampaikan klaim melampaui bukti. Pastikan gaya default friendly, natural, dan informative storytelling terasa akrab tanpa dibuat-buat, nyaman diucapkan, tetap informatif, serta tidak bergeser menjadi terlalu formal atau terlalu gaul. Untuk Shorts, periksa satu pesan utama, hook 0–3 detik, komposisi segmen mikro yang fungsional, variasi re-hook/mini payoff hanya bila relevan, serta payoff utama yang membayar janji cerita. Telusuri setiap hook, re-hook, dan open loop yang bermakna ke bagian pengembangan dan penyelesaiannya; perbaiki rasa penasaran yang tidak terjawab, payoff yang tidak memadai, penundaan tanpa perkembangan, atau re-hook yang tidak diikuti narasi sesuai janjinya. Tidak ada pengisi atau elipsis. Setiap segmen harus menambah nilai atau mengantar perkembangan berikutnya; tidak semua kalimat harus dramatis. `naskah.md` Shorts memakai `Naskah Berstruktur` dengan label non-ucapan sebelum segmen; teks provider dibuat dengan membuang label dan mempertahankan narasi persis dalam satu blok tanpa baris kosong. `generate-aistudio.md` memakai `Style instructions:` + `Text:`, sedangkan `generate-elevenlabs.md` memakai narasi dan tag resmi inline. Untuk video panjang legacy, pertahankan `Peta Struktur Cerita` dan `Naskah TTS`. Periksa ritme dari sudut pendengar: variasi kalimat, jeda, intonasi, penekanan, serta tanda baca yang tidak berlebihan atau monoton.

## Batas repository

- `naskah.md` teks produksi; simpan di folder topik sesuai struktur repository.
- Kerangka/timestamp/catatan revisi/status `NASKAH_FINAL` disimpan di luar file voice.
- Audio/gambar/animasi/video disimpan lokal di luar repository.
- Jangan menaruh media biner di repository dan jangan membuat folder `shorts/`.

## Gotchas

- Memasukkan label seperti `[HOOK]` atau `[RE-HOOK]` ke teks provider TTS; pada Shorts label hanya menjadi penanda di `Naskah Berstruktur` dan wajib dibuang sebelum generate. Pada video panjang legacy, heading serta label struktur tetap hanya berada di `Peta Struktur Cerita`, bukan di `Naskah TTS`.
- Memakai tanda baca berlebihan/acak sehingga pembacaan terasa tersendat, atau sebaliknya hanya tata bahasa formal sehingga naskah terasa artikel yang harus dibaca.
- Membuat semua kalimat dramatis dengan elipsis/seru/tanya, sehingga narasi kehilangan ketenangan, kredibilitas, ritme alami. **Khusus video pendek, elipsis tidak boleh digunakan sama sekali.**
- Menggunakan elipsis dalam naskah video pendek sehingga menghasilkan jeda panjang dan mengganggu kesinambungan narasi.
- Memisahkan paragraf pada file `naskah-generate-audio/` sehingga narasi terputus menjadi beberapa blok; paragraf pada `naskah.md` justru diizinkan untuk keterbacaan.
- Menyalin pola contoh secara mekanis tanpa menyesuaikan isi/suasana/kebutuhan pendengar.
- Menganggap kalimat benar tata bahasa otomatis nyaman didengar; atau lupa memeriksa ritme suara, pengucapan, dan kata yang berpotensi salah dibaca.
- Mengklaim kualitas pembacaan sudah diuji melalui audio padahal pemeriksaan hanya berdasarkan teks.
- Memparafrasekan/meringkas/mengubah naskah master untuk pendek; atau menambah narasi baru yang hanya ada di catatan produksi.
- Memaksakan durasi, mengisi waktu dengan pengulangan, atau memotong konteks penting agar naskah lebih singkat.
- Mengarang fakta/angka/tanggal/nama/kutipan/sumber/detail kejadian; memakai klaim belum terverifikasi karena terdengar menarik.
- Mempertahankan kata mentah yang kaku hanya karena pengguna menulisnya, padahal maksudnya bisa diungkap lebih alami.
- Memakai bahasa gaul/dramatisasi berlebihan/CTA otomatis tanpa kebutuhan.
- Mengubah karakter/pembicara tanpa alasan.
- Menandai `NASKAH_FINAL` di dalam file voice, atau tidak mencatat status di catatan kerja.
- Merevisi naskah setelah arahan/video audit lulus tanpa membatalkan status audit dan mengaudit ulang.
- Menambahkan jumlah kata/kalimat hanya untuk memenuhi target durasi.

## Checklist validasi sebelum finalisasi naskah

Sebelum menandai naskah sebagai `NASKAH_FINAL`, verifikasi semua item berikut:

**Format dan struktur**

- [ ] File `naskah.md` untuk Shorts diawali langsung dengan `## Naskah Berstruktur`, tidak diawali dengan header lain seperti `# naskah-voice.md`.
- [ ] File `naskah.md` untuk Shorts tidak menggunakan format `## Peta Struktur Cerita` + `## Naskah TTS` (format video panjang legacy).
- [ ] Label fungsi non-ucapan berada pada baris tersendiri, di dalam tanda kurung siku, tepat sebelum segmen yang ditandai.
- [ ] Label tidak dimasukkan ke teks provider TTS; semua baris label dibuang sebelum generate.

**Label dan konsistensi**

- [ ] Label yang digunakan berasal dari daftar standar: `[HOOK]`, `[OPEN-LOOP]`, `[KONTEKS]`, `[RE-HOOK]`, `[REVEAL]`, `[MINI-PAYOFF]`, `[ESKALASI]`, `[BUKTI]`, `[BATAS-KEPASTIAN]`, `[PAYOFF-UTAMA]`, `[PENUTUP]`.
- [ ] Label kustom disengajakan agar tidak ambigu dengan sinkronisasi arahan visual.
- [ ] Pemisah label wajib tanda hubung (`-`); spasi dan garis bawah (`_`) dilarang. Jangan mencampur pemisah dalam satu file.

**Isi segmen**

- [ ] Setiap segmen menambah fakta, konteks, bukti, konsekuensi, perubahan pemahaman, atau pertanyaan lanjutan yang relevan.
- [ ] Tidak ada kalimat pengisi atau pengulangan hanya untuk memperpanjang durasi.
- [ ] **Setiap detik narasi harus bernilai bagi penonton; detik yang tidak menambah nilai harus dihapus atau diperbaiki.**
- [ ] Elipsis (`...`) tidak digunakan dalam naskah video pendek.

**Payoff dan penutup**

- [ ] `[PAYOFF-UTAMA]` membayar janji hook dan pertanyaan utama setelah isi siap, tidak pada persentase durasi yang ditetapkan secara kaku.
- [ ] `[PAYOFF-UTAMA]` tidak berakhir dengan kata-kata yang menahan janji atau menyatakan "belum terjawab" tanpa alasan cerita.
- [ ] `[PENUTUP]` hanya muncul bila benar-benar menambah implikasi, konteks lebih luas, atau re-hook tambahan yang bernilai narasi.
- [ ] `[PENUTUP]` tidak hanya mengulang isi `[PAYOFF-UTAMA]`.
- [ ] Tidak ada sign-off, CTA, cliffhanger, atau kalimat penggantung secara paksa setelah payoff utama.
- [ ] Tidak ada ajakan subscribe, like, atau komentar wajib dalam narasi.

**CTA dan ajakan**

- [ ] Tidak ada CTA lisan yang memutus alur narasi.
- [ ] Jika ada CTA, itu satu kalimat, opsional, dan hanya bila alami menurut alur cerita.

**Isi dan batasan naskah.md**

- [ ] `naskah.md` hanya berisi kata-kata yang diucapkan; tidak ada catatan produksi, arahan visual/kamera, musik, efek suara, metadata, timestamp, atau tag audio di dalamnya.
- [ ] Hal yang bukan ucapan (arahan visual, metadata, teks layar, catatan produksi) diletakkan di file terpisah (`arahan-video.md`, `naskah-generate-audio/`, dst.), bukan di `naskah.md`.
- [ ] Default satu pembicara, Bahasa Indonesia, audiens umum, gaya tutur alami, kecuali pengguna menentukan lain.
- [ ] Satu pesan utama per video; tidak mencampur banyak pesan ke satu Shorts.
