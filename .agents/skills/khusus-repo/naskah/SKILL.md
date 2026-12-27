---
name: naskah
description: >-
  Gunakan saat menyusun, menulis, merevisi, atau memeriksa naskah voice-over untuk video panjang dan pendek, termasuk meracik bahan mentah, menambahkan informasi, serta menilai hook, alur, payoff, ritme, dan kelayakan narasi berdasarkan teks.
  Skill ini mengatur akurasi klaim, gaya tutur, tanda baca, durasi, struktur cerita, dan konsistensi naskah dengan kerangka serta riset.
  Skill ini menetapkan format `naskah.md` dengan peta struktur berlabel untuk penulis dan Claude serta bagian `Naskah TTS` yang bersih tanpa label agar dapat diolah menjadi audio.
  Gunakan juga saat menyiapkan, meninjau, atau memperbarui `naskah.md` sebelum membuat arahan visual atau berkas TTS; pengaturan voice/provider dan tag audio mengikuti skill `audio-voice-over`.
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

## Format wajib `naskah.md` untuk penulis dan Claude

Setiap `naskah.md` memiliki dua bagian:

1. **`## Peta Struktur Cerita`** — penanda non-ucapan yang memberi nama fungsi tiap bagian, misalnya Hook, Konteks/Setup, Perkembangan/Value-Beats, Konflik/Pendalaman, Puncak, Payoff, Penutup, atau Next/Loop. Setiap penanda menyebut rentang paragraf pada bagian TTS atau kalimat awal sebagai jangkar jika beberapa bagian berada dalam satu paragraf. Tambahkan keterangan singkat; jangan menyalin ulang seluruh narasi ke peta.
2. **`## Naskah TTS`** — seluruh kata yang benar-benar diucapkan, disusun dalam paragraf terpisah. Bagian ini menjadi sumber teks berkas TTS, kutipan voice, dan sinkronisasi arahan video. Jangan masukkan label struktur, nomor paragraf, timestamp, catatan, atau arahan ke bagian ini.

Untuk Shorts, struktur yang lazim adalah Hook → Konteks/Setup → Perkembangan/Value-Beats → Payoff; Next/Loop hanya dipakai jika muncul alami dan tidak menggantikan payoff. Untuk video panjang, gunakan Hook/Pembuka → Konteks → satu atau beberapa bagian Perkembangan/Pendalaman → Puncak atau Penjelasan Utama → Payoff/Penutup. Ini pola bantu, bukan urutan kaku: sesuaikan label dan jumlah bagian dengan cerita, jangan memaksakan konflik, CTA, atau loop yang tidak ada.

Peta struktur bukan caption/subtitle dan tidak perlu dibuat sebagai file terpisah untuk diberikan kepada Claude. Berikan `naskah.md` lengkap; Claude menggunakan peta untuk memahami alur dan hanya mengambil bagian `Naskah TTS` sebagai teks ucapan. Saat urutan atau batas paragraf berubah, perbarui peta. Jangan membuat salinan narasi kedua di dalam peta karena dapat menyebabkan dua versi teks tidak sinkron.

## Standar naskah yang wajib diterapkan

- Pilih satu gagasan utama untuk satu video; tentukan sudut cerita sebelum menulis.
- Hook: mulai dengan fakta paling menarik, konflik, konsekuensi, kejanggalan, atau pertanyaan spesifik; dalam 1–3 detik penonton harus tahu alasan terus menonton; hindari salam, perkenalan kanal, dan pengantar umum; pastikan janji hook dibayar oleh isi dan penutup.
- Alur: hook → konteks minimum → perkembangan bertahap (tiap bagian menambah informasi) → puncak/penjelasan (jawaban, bukti, mekanisme, titik balik) → payoff (konsekuensi/pemahaman yang menutup cerita).
- Naskah padat tetapi tidak terasa daftar fakta; setiap kalimat membantu alur, memperjelas fakta, membangun ketegangan wajar, atau mengantar payoff; hindari pengulangan dan kalimat pengisi; biarkan cerita mengalir alami; hindari CTA lisan yang memutus alur.
- Pisahkan fakta terverifikasi, interpretasi, dugaan, legenda, dan informasi yang diperdebatkan; gunakan sumber primer bila tersedia dan bandingkan beberapa sumber independen yang kredibel; periksa tanggal, nama, lokasi, istilah, angka, kutipan, dan konteks sumber; jangan ubah dugaan menjadi kepastian demi dramatisasi; jika sumber berbeda, jelaskan proporsional atau hindari klaim yang tidak dapat dipastikan.
- Ejaan dan bahasa: periksa typo, kata terduplikasi/tertinggal, ejaan, imbuhan, kata depan, bentuk kata, tata bahasa, rujukan kata ganti, kejelasan kalimat, kapitalisasi, dan konsistensi istilah; jangan membakukan nama atau istilah resmi tanpa verifikasi.
- Tanda baca dan kelayakan suara: periksa fungsi titik, koma, titik dua, titik koma, tanda tanya, tanda seru, tanda petik, tanda kurung, tanda hubung, tanda pisah, dan elipsis sesuai standar jenis konten; pemenggalan harus membantu napas, jeda, intonasi, penekanan, dan pelafalan TTS; periksa angka, singkatan, simbol, dan istilah asing yang berisiko salah diucapkan; hindari elipsis pada naskah TTS, gunakan tanda baca yang lebih tepat.
- Respons penonton (Like, Subscribe, Komentar): strategi T19 harus selaras dengan nilai cerita dan janji channel; like berbasis nilai nyata, subscribe berbasis alasan mengikuti yang realistis, komentar berasal dari isi video; secara default naskah tidak meminta like/subscribe/komentar secara lisan; payoff tetap penutup utama; tolak engagement bait, kontroversi palsu, pertanyaan generik, iming-iming hadiah, dan instruksi komentar satu kata; jangan janjikan peningkatan metrik.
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
4. Simpan usulan sebagai teks ucapan, bukan catatan produksi; masukkan kata yang dibacakan ke bagian `Naskah TTS`, lalu pastikan `Peta Struktur Cerita` tetap sesuai.

### Persetujuan sebelum mengedit

Jika pengguna hanya meminta informasi ditambah/diperiksa, jangan langsung ubah file. Sampaikan dulu: informasi yang diminta; hasil pemeriksaan tautan riset tersedia; sumber baru yang ditemukan; bukti pendukung; usulan kalimat; bagian naskah yang akan diubah; perubahan file riset. perbarui `naskah.md` dan `riset-sumber.md` bersamaan dalam satu perubahan; jangan hanya salah satu. Jika struktur/alur naskah berubah, perbarui `kerangka.md`; bila hanya perbaikan ejaan/tanda baca tanpa perubahan struktur/alur, `kerangka.md` tidak perlu diubah. Jangan ubah arahan video/arahan voice/file produksi lain kecuali terdampak dan disepakati. Jangan commit/push kecuali diminta eksplisit. Jika naskah berubah setelah arahan dibuat, batalkan status audit lulus, perbarui bagian visual terdampak, audit ulang sebelum generate.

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

## Prinsip dasar

1. **Masukan adalah bahan gagasan, bukan naskah jadi.** Ide/catatan/contoh/potongan kalimat/ungkapan kasar bahan untuk memahami maksud, bukan teks wajib disalin. Tangkap pesan, sudut pandang, tujuan utama; susun ulang urutan bila perlu; kembangkan dengan definisi, konteks, alasan, contoh, analogi, transisi yang benar-benar membantu. Jangan berhenti pada parafrasa dangkal atau sekadar memperpanjang kalimat mentah.
2. **Pertahankan maksud.** Jangan ubah sudut pandang, pesan utama, atau janji/implikasi penting. Jika pengguna eksplisit meminta kata/kutipan/istilah/susunan tertentu dipertahankan, ikuti pada bagian yang dimaksud.
3. **Jangan mengarang fakta.** Setiap fakta, angka, contoh faktual, konteks tambahan wajib diperiksa via `verifikasi-fakta-dan-sumber`. Jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastian. Jangan isi kekosongan dengan asumsi/fakta rekaan.
4. **Bahasa dan gaya.** Bahasa Indonesia jelas, alami, mudah dipahami lewat suara. Hindari gaya artikel/makalah/laporan/ensiklopedia/presentasi formal, bahasa gaul, dramatisasi berlebihan, CTA otomatis. Jelaskan istilah teknis sebelum mengulang.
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

**Ketertarikan pendengar:** setiap kalimat wajib membuat penasaran untuk mendengar kalimat berikutnya hingga akhir. Hindari kalimat hanya menyampaikan info datar tanpa pemicu ketertarikan lanjutan (pertanyaan tersirat, kontras, janji penjelasan, revelasi, glimps). Setiap kalimat jembatan ke berikutnya. Gunakan kontras, pertanyaan retoris, analogi, contoh menarik, transisi membuka ketertarikan baru, tanpa pengisi durasi. Pemicu berdasarkan fakta terverifikasi, bukan klaim rekaan/sensasi menyesatkan.

**Durasi dan ritme:** perkirakan durasi dari jumlah kata dan kecepatan bicara wajar, termasuk jeda. Beri ruang visual menjelaskan tanpa narasi terus-menerus. Hindari bagian panjang monoton/penuh fakta tanpa penjelasan. Atur ritme dengan variasi kalimat, contoh, pertanyaan, jeda.

**Akurasi dan kejelasan:** jangan tambah klaim tidak didukung sumber; bedakan fakta/opini/interpretasi/hipotesis/prediksi; jelaskan periode/konteks angka/data; jangan sederhanakan hingga makna salah; jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastian; analogi alat bantu, bukan pengganti fakta.

**File voice:** `naskah.md` memuat `Peta Struktur Cerita` dan `Naskah TTS`. Peta boleh memiliki heading label seperti Hook, Konteks, Perkembangan, dan Payoff serta rentang paragraf; peta tidak dibacakan. Bagian `Naskah TTS` hanya kata-kata yang diucapkan, tanpa judul/heading/metadata/timestamp/label adegan/pembicara/arahan emosi/tempo/jeda/visual/sumber/catatan produksi/tag audio. Angka pada bagian `Naskah TTS` boleh ditulis dalam bentuk digit, kecuali aturan provider pada file siap-generate TTS. Sebelum menandai `NASKAH_FINAL`, periksa bagian TTS tidak memuat tag ekspresi/tempo/jeda dalam kurung. Gunakan paragraf dan tanda baca untuk ritme/kenyamanan pembacaan, bukan tata bahasa artikel.

## Naskah video pendek

**Tujuan dan satu pesan utama:** inti, cepat dipahami, nyaman didengar. Pilih satu ide inti saja; hindari banyak topik sekaligus. Durasi wajib di bawah batas platform: kurang dari 2,5 menit pada platform batas 2,5 menit, atau kurang dari 3 menit pada platform batas 3 menit; jangan memperpanjang naskah hingga menyentuh batas. Keputusan format (satu Shorts, serial Shorts, video panjang) dan pembagian materi mengikuti `video-pendek-produksi`. Jika pendek diambil dari video panjang master, gunakan segmen naskah master secara persis tanpa mengubah kata-kata; jangan meringkas/parafrasekan narasi master.

**Struktur 5 bagian:** setiap Shorts pendek mengikuti urutan Hook → Setup → Value/Beats → Payoff → Next/Loop. Setiap bagian harus "membayar" bagian berikutnya agar penonton tetap bertahan.

**Pembuka dan hook:** buka dengan hook 0–3 detik pertama: fakta paling mengejutkan, konflik, konsekuensi, pertanyaan spesifik, atau pernyataan yang memancing rasa ingin tahu dan benar-benar dibayar oleh isi. Jangan membuka dengan salam, perkenalan kanal, atau pengantar umum. Mulai langsung manfaat/hasil utama dalam 1–3 detik pertama. Tidak ada "Hai guys", "Ini video tentang", atau pembukaan panjang. Janji hook wajib dibayar oleh isi dan penutup. Satu angka konkret diperbolehkan di hook bila didukung riset dan divalidasi via `verifikasi-fakta-dan-sumber`.

**Pedoman Retensi Penonton (Audience Retention):** setiap kalimat wajib membuat pendengar penasaran hingga akhir; hindari kalimat datar tanpa pemicu ketertarikan lanjutan (pertanyaan tersirat, kontras, janji penjelasan, revelasi, glimps). Jangan mulai dengan salam panjang/logo/pengantar tanpa nilai; mulai langsung manfaat/hasil utama dalam 1–3 detik pertama. Janji awal terpenuhi dalam 20 detik pertama; jangan tunda topik utama ke akhir. Setiap kalimat harus membawa informasi penting atau pemicu ketertarikan baru, bukan pengulangan. Penutup singkat dan jelas; untuk pendek akhir nyambung kembali ke pembuka agar penonton replay. Pemicu berdasarkan fakta terverifikasi, bukan klaim rekaan/sensasi menyesatkan.

**Isi dan pengisi durasi:** sampaikan satu pesan utama saja; hindari pengantar panjang, pengulangan, pengisi durasi; jangan tambah kalimat hanya memperpanjang waktu; jangan memaksa semua waktu terisi suara; beri ruang jeda dan visual; hindari kalimat terlalu panjang untuk satu tarikan ucapan.

**Word budget dan durasi:** tentukan panjang dari satu pesan utama dan kebutuhan visual, dengan batas wajib kurang dari 2,5 menit pada platform batas 2,5 menit atau kurang dari 3 menit pada platform batas 3 menit. Jangan perpanjang naskah hanya mendekati atau menembus batas. Word budget target: sekitar 60–80 kata untuk 30 detik, 120 kata untuk 45 detik, 140–160 kata untuk 60 detik (pada kecepatan bicara ~150 kata/menit). Ukur kecepatan bicara sendiri dengan membaca naskah keras-keras dengan stopwatch; jangan mengandalkan rata-rata umum. Jika materi tidak muat dalam satu Shorts, pertimbangkan serial Shorts atau video panjang sesuai `video-pendek-produksi`.

**Payoff sebelum akhir:** payoff wajib mendarat di sekitar 80–90% durasi (misalnya detik ke-25 dari 30 detik, detik ke-40 dari 45 detik, atau detik ke-50 dari 60 detik), bukan di baris terakhir. Biarkan beberapa detik untuk Next/Loop line. Hindari sign-off seperti "Terima kasih sudah menonton" atau "Follow untuk selanjutnya" di akhir narasi.

**Next/Loop line:** akhiri dengan satu kalimat yang mengembalikan penonton ke pembuka (loop), bukan sign-off. Contoh: kalimat terakhir menegaskan kembali ide yang sama dengan hook pertama, sehingga penonton yang sampai akhir tertarik menonton ulang.

**Gaya tutur:** prinsip sama seperti panjang tapi lebih padat: kalimat lebih pendek, satu ide per kalimat, maksimal sekitar 20 kata per kalimat, transisi langsung, hindari kalimat terlalu kompleks untuk satu tarikan. Tetap variesikan ritme dan hindari nada monoton. Gunakan tanda baca ekspresif dengan bijak untuk menegaskan hook/info penting/jeda. Gunakan koma, titik, tanda tanya, tanda seru, atau tanda pisah sesuai kebutuhan. **Dilarang menggunakan elipsis (`...`) dalam naskah video pendek karena berpotensi menghasilkan jeda panjang dan memutus kesinambungan narasi.** Jangan mengganti elipsis dengan rangkaian titik atau bentuk elipsis lain. Bangun rasa penasaran melalui susunan kalimat, pilihan kata, kontras, dan urutan informasi, bukan melalui elipsis atau jeda panjang. Jangan bahasa gaul/dramatisasi/CTA otomatis. Gunakan bahasa yang sangat sederhana (kata pendek, konkret, sehari-hari); hindari kata teknis yang tidak perlu dan kalimat abstrak.

**Ketertarikan pendengar:** sama: setiap kalimat harus membuat pendengar ingin mendengar hingga akhir pendek; hindari kalimat datar tanpa pemicu; gunakan kontras/pertanyaan/analogi/transisi terbuka tanpa pengisi; pemicu berdasarkan fakta terverifikasi.

**Teks layar dan caption:** tulis teks layar bersama dengan ucapan, tidak terpisah. Teks layar di frame pertama harus memperkuat hook. Setiap kalimat caption maksimal 6–15 kata agar tidak pecah pada layar pendek. Angka ditulis sebagai digit di teks layar, dieja secara alami di suara. Posisi teks aman dari 20% bawah frame dan tepi kanan agar tidak tertutup UI platform.

**Format `naskah.md` dan file TTS:** `naskah.md` (panjang maupun pendek) memakai paragraf terpisah dengan baris kosong antarparagraf agar mudah dibaca; perpindahan gagasan diatur pada batas paragraf, bukan dengan menggabungkan gagasan yang tidak berkaitan. `generate-aistudio.md` memakai dua bagian berlabel `Style instructions:` dan `Text:`; bagian `Text:` dan file ElevenLabs tidak memakai baris kosong dan ditulis satu blok teks berkesinambungan, dengan tag jeda resmi provider bila jeda diperlukan. Setiap kalimat tetap harus mudah dipahami dan nyaman diucapkan. Ketentuan ini berlaku untuk isi `naskah.md` dan file TTS, bukan untuk dokumen skill, kerangka, riset, atau catatan produksi.

**File voice:** `naskah.md` memuat peta penanda struktur yang tidak dibacakan dan bagian `Naskah TTS` yang hanya berisi ucapan. Penanda Hook/Setup/Value-Beats/Payoff/Next-Loop berada di peta, bukan di dalam teks TTS; Next/Loop tidak wajib bila tidak alami. Bagian `Naskah TTS` tetap memakai paragraf terpisah dan tidak memuat metadata/label/arahan/visual/sumber/catatan editing/tag audio. File provider tetap mengikuti formatnya sendiri; bagian `Text:`/narasi ElevenLabs satu blok tanpa baris kosong dan tanpa elipsis.

## Peracikan final

Berlaku untuk naskah panjang dan pendek, serta bahan mentah/dialog yang perlu diracik menjadi ucapan. Tujuan: ucapan alami, jelas, mudah dipahami, nyaman didengar—bukan kalimat hanya terlihat bagus dibaca.

**Jenis bahan:** ide/pemikiran belum tersusun, potongan kata/kalimat, ungkapan sehari-hari, naskah voice-over kaku, dialog antartokoh, narasi perlu disesuaikan emosi adegan, kalimat perlu disesuaikan durasi. Pengguna tidak perlu naskah lengkap; bahan mentah dapat diracik jadi ucapan utuh.

**Prinsip peracikan:** pertahankan maksud (pahami pesan utama sebelum ubah susunan; jangan tambah fakta/konteks/kesimpulan yang tidak diberikan; jangan ubah sudut pandang/pesan utama; jika ambigu tanyakan satu hal paling penting); gunakan bahasa percakapan (Bahasa Indonesia alami/lazim; hindari gaya artikel/laporan/akademis bila konteks percakapan; hindari kata formal tak perlu dan istilah rumit jika ada ungkapan lebih sederhana; hindari pengulangan; jangan semua kalimat berpola/panjang sama; jangan memaksakan bahasa gaul); sesuaikan emosi (pahami suasana dan tujuan sebelum pilih kata; emosi terasa dari pilihan kata dan cara penyampaian, bukan hanya seru/kata dramatis; contoh suasana: penasaran, terkejut, sedih, antusias, serius, santai); utamakan kenyamanan diucapkan (kalimat tidak terlalu panjang satu tarikan, susunan mudah diucapkan, perpindahan antarkalimat natural, jeda tepat, penekanan tidak ambigu, pendengar dapat ikuti alur; pecah kalimat panjang bila perlu tapi jangan potong hubungan antargagasan); tulis untuk didengar (nilai dari cara ia akan terdengar, bukan kerapian tulisan; gunakan kalimat pendek/panjang/menggantung; gunakan pertanyaan/kontras/jeda/tanda baca ekspresif; jangan semua dramatis atau tanda baca berlebihan). Untuk video pendek, terapkan larangan elipsis; `naskah.md` memakai paragraf terpisah, sedangkan bagian `Text:`/`generate-elevenlabs.md` satu blok tanpa baris kosong dan `generate-aistudio.md` memakai dua bagian berlabel.

**Pemeriksaan sebagai pendengar:** sebelum menyerahkan, bayangkan seseorang mendengarkan tanpa melihat teks. Tanyakan 12 poin: terdengar seperti seseorang berbicara langsung? ada kalimat terlalu formal/seperti artikel? variasi panjang kalimat cukup? ada bagian datar/monoton? tanda baca membantu jeda? membantu intonasi? info penting mendapat penekanan? butuh jeda untuk rasa penasaran? perpindahan antarkalimat natural? terlalu banyak tanda baca mengganggu kelancaran pembacaan? kalimat berpotensi dibaca keliru? keseluruhan nyaman didengar awal-akhir? Jika gagal, perbaiki sebelum menyerahkan (pecah/gabung/ubah urutan/tambah pertanyaan/kontras/ubah tanda baca/jeda sebelum info penting/ubah bentuk kalimat percakapan), berdasarkan kebutuhan bukan satu pola semua kalimat. Untuk video pendek, pastikan bagian `Text:`/`generate-elevenlabs.md` tidak ada baris kosong dan tidak ada elipsis; `generate-aistudio.md` memakai dua bagian berlabel; `naskah.md` tetap memakai paragraf.

**Pemeriksaan bahasa dan pengucapan:** ejaan, tata bahasa, susunan kalimat, tanda baca yang memengaruhi jeda/intonasi, kata ambigu, istilah asing, singkatan, angka, tanggal, simbol, kata sulit, dan kata yang berpotensi salah dibaca. Periksa berdasarkan teks, kaidah bahasa, dan perkiraan pelafalan yang wajar. Pastikan tanda baca ekspresif menghasilkan jeda/intonasi yang diinginkan tanpa berlebihan atau membuat makna ambigu. Elipsis/seru/tanya berulang dalam satu kalimat dapat menimbulkan pembacaan berlebihan. Untuk video pendek, jangan gunakan elipsis sama sekali; ganti dengan susunan kalimat atau tanda baca lain yang menghasilkan ritme sesuai. Jika perlu, tuliskan bentuk pengucapan yang lebih mudah dipahami tanpa mengubah penulisan fakta/istilah asli sembarangan.

**Penyesuaian durasi:** sesuaikan panjang ucapan dengan waktu tersedia, termasuk perkiraan kecepatan bicara, jeda, dan perubahan emosi. Jangan memenuhi seluruh durasi dengan suara; beri ruang aksi/ekspresi/momen visual. Jika terlalu panjang, padatkan tanpa hilangkan inti. Jangan percepat secara tidak wajar agar seluruh teks masuk durasi.

**Format hasil:** jika pengguna memberi bahan mentah, tampilkan hasil ucapan yang sudah diracik. Jika memberi naskah lengkap, tampilkan naskah hasil perbaikan secara utuh sesuai cakupan. Untuk kerja, `naskah.md` memuat peta struktur non-ucapan dan bagian `Naskah TTS` yang berisi teks narasi final; catatan emosi, tempo, jeda, penekanan, serta pengucapan tidak dimasukkan ke bagian TTS dan hanya dicatat terpisah bila diperlukan. Kontrol audio ditempatkan di `naskah-generate-audio/` sesuai tool/provider.

**Aturan penting:** jangan ubah maksud demi kalimat terdengar indah; jangan buat ucapan terlalu puitis jika konteks percakapan biasa; jangan gunakan ungkapan dramatis berlebihan; jangan buat setiap kalimat seperti slogan; jangan ulang informasi hanya perpanjang durasi; jangan anggap kalimat benar tata bahasa otomatis nyaman didengar; jangan ubah karakter pembicara tanpa alasan; utamakan kejelasan dan kenyamanan pendengar daripada keindahan tulisan.

## Alur kerja

1. Pahami brief, audiens, tujuan, satu pesan utama (untuk pendek), batas cakupan.
2. Riset & verifikasi klaim faktual via `verifikasi-fakta-dan-sumber`. Bila pengguna memberi info untuk ditambah, ikuti **Menambahkan informasi dari pengguna**; jangan menulis ulang naskah sebelum bukti dan persetujuan. Setelah persetujuan, perbarui naskah dan riset bersamaan; perbarui `kerangka.md` bila struktur/alur berubah.
3. Tentukan apakah naskah panjang atau pendek; susun kerangka dan urutan pembahasan.
4. Susun naskah dari pembuka hingga kesimpulan (panjang) atau hook hingga inti/kesimpulan (pendek).
5. Periksa transisi dan hubungan antarbagian/antarkalimat.
6. Periksa setiap paragraf/bagian dari perspektif pendengar audio.
7. Periksa ritme suara: variasi panjang kalimat, jeda, intonasi, dan penekanan berdasarkan susunan kata serta tanda baca.
8. Periksa durasi, pengulangan, istilah, angka, pengucapan, dan potensi kesalahan pembacaan.
9. Lakukan peracikan final: rapikan kata, susunan, transisi, emosi, tempo, jeda, penekanan tanpa mengubah maksud.
10. Periksa tanda baca ekspresif satu per satu: apakah setiap tanda baca membantu pembacaan, apakah berlebihan, apakah pola monoton. Untuk video pendek, pastikan tidak ada elipsis.
11. Finalkan teks ucapan saja dan tandai status `NASKAH_FINAL` di catatan kerja di luar file voice.
12. Jangan membuat/memperbarui arahan video selama naskah masih direvisi. Setelah arahan video dibuat, setiap revisi naskah membatalkan kelulusan analisis keselarasan; perbarui bagian visual terdampak dan audit ulang sebelum generate.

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

Naskah harus mudah diikuti tanpa melihat layar, cakupan cukup, tidak mengulang, tidak terasa artikel, tidak menyampaikan klaim melampaui bukti. Setiap kalimat wajib membuat penasaran hingga akhir; tidak ada kalimat datar tanpa pemicu ketertarikan lanjutan. Untuk pendek: satu pesan utama, hook 3–5 detik, tanpa pengisi, dan tanpa elipsis. `naskah.md` memakai paragraf terpisah; `generate-aistudio.md` memakai dua bagian berlabel `Style instructions:` + `Text:`, sedangkan bagian `Text:`/`generate-elevenlabs.md` satu blok berkesinambungan tanpa baris kosong. Untuk panjang: alur pembahasan utuh dan proporsional. Periksa ritme suara dari sudut pendengar: variasi kalimat, jeda, intonasi, penekanan, tanda baca tidak berlebihan/monoton. Pastikan tidak ada aturan/kebiasaan menjadikan naskah terasa tulisan artikel yang harus dibaca. Pastikan `naskah.md` memiliki peta struktur yang sesuai dan bagian `Naskah TTS` hanya berisi teks ucapan; bagian `Text:`/`generate-elevenlabs.md` hanya berisi narasi, tanpa metadata/label/arahan/visual/sumber/catatan editing/tag audio.

## Batas repository

- `naskah.md` teks produksi; simpan di folder topik sesuai struktur repository.
- Kerangka/timestamp/catatan revisi/status `NASKAH_FINAL` disimpan di luar file voice.
- Audio/gambar/animasi/video disimpan lokal di luar repository.
- Jangan menaruh media biner di repository dan jangan membuat folder `shorts/`.

## Gotchas

- Menaruh metadata/timestamp/label pembicara/arahan emosi/visual/musik/efek suara/prompt/catatan produksi/tag audio di `Naskah TTS`; heading dan label struktur hanya boleh berada di `Peta Struktur Cerita`.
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
