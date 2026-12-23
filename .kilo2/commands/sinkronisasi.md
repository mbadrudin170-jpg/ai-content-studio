---
description: Audit sinkronisasi seluruh dokumen dalam satu folder konten dari riset hingga arahan audio sebelum generate.
---

# Perintah: Sinkronisasi Konten

## Tujuan

Melakukan audit menyeluruh terhadap seluruh dokumen dalam satu folder konten agar riset, naskah, kerangka, file TTS, arahan video, arahan animasi, dan rencana penyampaian audio saling sesuai sebelum proses generate.

Contoh pemanggilan:

- `/sinkronisasi angklung`
- `/sinkronisasi video_short/angklung`
- `/sinkronisasi video_panjang/sejarah-batik`

Perintah ini adalah audit dan diskusi kesiapan, bukan perintah untuk langsung mengubah dokumen atau men-generate media.

## Argumen dan penentuan folder

1. Baca seluruh argumen dari `$ARGUMENTS`.
2. Jika argumen berupa path relatif yang valid, gunakan folder tersebut.
3. Jika argumen hanya nama topik, cari folder dengan nama itu pada lokasi konten yang benar-benar tersedia, terutama `video_panjang/` dan `video_short/`.
4. Jika hanya ditemukan satu folder, gunakan folder tersebut.
5. Jika ditemukan lebih dari satu folder dengan nama sama, jangan memilih sendiri. Tanyakan folder yang dimaksud.
6. Jika argumen kosong, tampilkan cara pemanggilan dan minta nama folder konten.
7. Pastikan target berada di dalam direktori konten repository. Jangan menerima path yang keluar dari repository.
8. Inventarisasi seluruh file secara rekursif di dalam folder target. Baca semua dokumen produksi yang relevan dan telusuri referensi silang. Abaikan hanya media biner/hasil generate yang memang disimpan di luar repository atau file non-dokumentasi yang tidak relevan; laporkan dokumen yang tidak dapat dibaca.

## Prasyarat

Sebelum audit:

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, seluruh aturan lokal yang berlaku, dan command/skill terkait.
2. Wajib baca skill berikut dari repository aktif, jika tersedia:
   - `.agents/skills/produksi-video-konsisten/SKILL.md`
   - `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md`
   - `.agents/skills/naskah-voice/SKILL.md`
   - `.agents/skills/audio-voice-over/SKILL.md`
   - `.agents/skills/arahan-video-konsisten/SKILL.md`
   - Skill arahan video panjang atau pendek yang sesuai jenis konten.
   - `.agents/skills/render-animasi-cairo/SKILL.md` jika arahan animasi menggunakan atau merujuk Cairo.
3. Baca seluruh referensi wajib yang disebutkan oleh skill yang terpicu. Jangan mengandalkan ingatan, ringkasan lama, judul tautan, atau cuplikan pencarian.
4. Jika skill wajib atau referensi wajib tidak dapat dibaca setelah mencoba cara alternatif, catat keterbatasannya dan jangan menyatakan tahap yang bergantung padanya lulus.
5. Jangan menganggap dokumen sudah benar hanya karena pernah diaudit atau memiliki label FINAL/LULUS. Audit ulang isi aktual pada sesi ini.

## Urutan audit dan gerbang tahap

Kerjakan tahap secara berurutan. Jika tahap berstatus `GAGAL` atau `PERLU KEPUTUSAN`, hentikan audit dan bahas temuan sebelum melanjutkan. Status `BELUM TERSEDIA` boleh dicatat lalu audit dokumen lain tetap dilanjutkan jika file tersebut tidak menjadi prasyarat isi tahap berikutnya; namun status ini selalu menghalangi kesimpulan siap generate bila file tersebut dibutuhkan. Gunakan status:

- `LULUS`: seluruh kriteria tahap terpenuhi dan didukung bukti.
- `GAGAL`: ditemukan ketidaksesuaian yang harus diperbaiki.
- `PERLU KEPUTUSAN`: terdapat ambiguitas atau pertentangan yang membutuhkan keputusan pengguna.
- `BELUM TERSEDIA`: file atau materi belum dibuat; jangan menganggapnya lulus.

Jika tahap berstatus `GAGAL` atau `PERLU KEPUTUSAN`, hentikan urutan audit pada tahap tersebut. Laporkan temuan dan diskusikan perbaikannya. Jangan melompati tahap atau meneruskan seolah-olah lulus. Status `BELUM TERSEDIA` bukan kelulusan; lanjutkan hanya pemeriksaan yang tidak bergantung pada file tersebut dan pertahankan statusnya di laporan. Setelah perbaikan disetujui dan dilakukan melalui instruksi terpisah, audit ulang tahap yang terdampak serta seluruh tahap berikutnya yang mungkin terpengaruh.

### Tahap 1 — Riset dan sumber: `riset-sumber.md`

1. Periksa apakah `riset-sumber.md` tersedia. Jika konten faktual memerlukannya tetapi file tidak ada, beri status `GAGAL`.
2. Baca seluruh isi riset, daftar klaim, catatan, dan semua URL yang dicantumkan.
3. Buka setiap tautan sumber dan baca bagian halaman yang benar-benar mendukung klaim. Jangan hanya mengandalkan judul, snippet, ringkasan AI, atau daftar pustaka.
4. Periksa sumber primer terlebih dahulu, kemudian sumber sekunder tepercaya untuk konteks dan pemeriksaan silang. Nilai otoritas, tanggal, relevansi, cakupan, definisi, metode, serta keterbatasan sumber.
5. Cocokkan setiap klaim dalam riset dengan bukti pada sumbernya. Periksa nama, angka, tanggal, lokasi, kronologi, kutipan, hubungan sebab-akibat, konteks, dan batas kepastian.
6. Pastikan status klaim di riset akurat: terverifikasi, perlu konteks, belum terverifikasi, bertentangan, atau salah. Klaim yang hanya berupa mitos/kepercayaan/interpretasi harus diberi framing yang sesuai.
7. Jika tautan tidak mendukung klaim, sudah berubah, tidak dapat diakses, atau bukti belum cukup, cari sumber lain yang kredibel dan relevan. Buka serta verifikasi sumber pengganti sebelum merekomendasikannya. Jangan mengarang URL atau menyatakan sumber sudah diperiksa jika belum.
8. Cocokkan seluruh klaim yang akan dipakai dengan naskah. Catat klaim naskah yang tidak memiliki dukungan, klaim riset yang tidak digunakan, serta informasi penting yang hilang.
9. Jangan mengedit riset atau naskah secara diam-diam. Sajikan bukti, tautan, perbedaan, dan usulan koreksi terlebih dahulu.

Kriteria `LULUS`: semua klaim faktual yang dipakai naskah memiliki dukungan sumber yang dapat ditelusuri; konteks dan status klaim benar; tidak ada konflik penting yang belum diselesaikan; tautan penting telah dibuka dan diperiksa.

### Tahap 2 — Naskah: `naskah-voice.md`

Setelah riset lulus:

1. Baca naskah lengkap.
2. Cocokkan setiap klaim faktual dengan riset yang sudah diverifikasi.
3. Periksa apakah naskah menyimpulkan lebih jauh daripada bukti, menghilangkan konteks penting, salah menyebut nama/angka/tanggal/lokasi, atau mengubah makna sumber.
4. Periksa alur narasi, kejelasan, transisi, pengulangan, konsistensi istilah, dan kenyamanan saat didengar.
5. Pastikan file hanya berisi kata-kata yang diucapkan, sesuai aturan repository. Catatan riset, metadata, visual, arahan emosi, dan instruksi produksi tidak boleh masuk ke file ini.
6. Tandai kalimat atau paragraf yang perlu diperbaiki dengan lokasi yang jelas. Jangan menulis ulang naskah tanpa persetujuan.

Kriteria `LULUS`: isi faktual sesuai riset, narasi utuh dan jelas, tidak ada klaim tanpa dukungan, serta format file sesuai aturan.

### Tahap 3 — Kerangka: `kerangka.md`

Setelah naskah lulus:

1. Baca seluruh kerangka.
2. Cocokkan tujuan, hook/pembukaan, urutan pembahasan, poin utama, transisi, klimaks/bagian terpenting, dan penutup dengan naskah aktual.
3. Pastikan tidak ada bagian kerangka yang sudah dihapus dari naskah dan tidak ada bagian penting naskah yang terlewat.
4. Periksa apakah perubahan struktur atau alur naskah sudah tercermin pada kerangka. Perubahan ejaan/tanda baca tanpa perubahan struktur tidak mewajibkan perubahan kerangka.
5. Jika kerangka tidak ada, atau strukturnya tidak mewakili naskah, beri status `GAGAL` dan jelaskan bagian yang harus diselaraskan.

Kriteria `LULUS`: kerangka merupakan representasi akurat dari struktur dan alur naskah terbaru.

### Tahap 4 — File TTS: folder `arahan-voice/`

Setelah kerangka lulus:

1. Inventarisasi semua file di folder `arahan-voice/`. Periksa setiap file provider, bukan hanya satu file pilihan.
2. Jika folder tidak ada atau belum berisi file, beri status `BELUM TERSEDIA`; jangan mengarang file atau menyatakan TTS siap. Catat bahwa file provider masih perlu dibuat sebelum generate.
3. Untuk setiap file TTS, baca dokumentasi tag resmi provider yang sesuai secara lengkap, termasuk file di folder `tag/`. Baca seluruh referensi tag wajib yang ditetapkan skill.
4. Cocokkan seluruh kata narasi dengan `naskah-voice.md`. Narasi harus identik; tag resmi inline boleh menjadi tambahan sesuai mekanisme provider, tetapi tidak boleh mengubah kata-kata yang diucapkan.
5. Periksa tag: valid untuk provider/model, benar-benar didukung dokumentasi, diletakkan pada bagian yang tepat, tidak berlebihan, dan tidak mencampur sintaks antarprovider.
6. Pastikan semua file provider mewakili arahan penyampaian universal yang sama. Perbedaan hanya boleh pada sintaks tag atau mekanisme provider, bukan maksud emosi, delivery, jeda, penekanan, tempo, atau urutan penyampaian.
7. Pastikan file siap-tempel hanya berisi narasi dan tag TTS resmi inline. Tidak boleh ada heading, metadata, nama model/voice, instruksi, penjelasan teknis, JSON, contoh, atau arahan visual/musik/editing.
8. Laporkan setiap file secara terpisah dengan status dan bukti. Jangan mengubah file secara otomatis.

Kriteria `LULUS`: seluruh file TTS yang tersedia sesuai naskah, tag, provider, dan aturan. Jika belum ada file TTS, tahap ini tetap `BELUM TERSEDIA` dan status kesiapan generate keseluruhan tidak boleh dinyatakan siap.

### Tahap 5 — Arahan visual: `arahan-video.md`

Setelah tahap sebelumnya lulus atau status ketersediaan TTS sudah dicatat:

1. Baca seluruh `arahan-video.md`.
2. Cocokkan setiap kutipan voice secara persis dengan `naskah-voice.md`.
3. Pastikan semua bagian naskah terwakili secara visual; tidak ada narasi yang terlewat atau narasi/dialog tambahan yang hanya muncul di arahan.
4. Periksa kesesuaian makna, konteks, urutan adegan, timing, durasi, transisi, kontinuitas karakter, lokasi, properti, gaya, palet, pencahayaan, dan kamera.
5. Cocokkan visual faktual dengan riset. Bedakan rekonstruksi, simbol, ilustrasi, mitos, dan kejadian yang benar-benar terdokumentasi.
6. Pastikan prompt tidak menambahkan fakta, tokoh, lokasi, angka, atau detail yang tidak didukung naskah dan riset.
7. Jika kutipan tidak identik, visual bertentangan, atau cakupan tidak lengkap, beri status `GAGAL` dan tunjukkan adegan serta kutipan terkait.

Kriteria `LULUS`: seluruh narasi tercakup dan setiap arahan visual sesuai isi, urutan, fakta, serta kontinuitas.

### Tahap 6 — Arahan animasi: `arahan-animasi.md`

Setelah arahan video lulus:

1. Jika `arahan-animasi.md` tersedia, baca seluruh isinya.
2. Cocokkan gerakan objek, karakter, ekspresi, interaksi, perubahan bentuk, timing gerak, dan batasan animasi dengan adegan yang ditetapkan di `arahan-video.md`.
3. Pastikan arahan animasi hanya melengkapi kebutuhan gerak. Jangan menduplikasi atau mengganti storyboard, prompt, komposisi, kamera, transisi, maupun detail visual utama yang menjadi tanggung jawab `arahan-video.md`.
4. Pastikan tidak ada gerakan atau objek baru yang mengubah fakta, konteks, atau makna adegan.
5. Jika file tidak tersedia, catat `BELUM TERSEDIA`. Jangan menganggap file wajib untuk semua konten; tentukan berdasarkan kebutuhan dan aturan proyek.
6. Jika arahan animasi bertentangan dengan arahan video, `arahan-video.md` menjadi sumber utama. Catat konflik dan minta persetujuan untuk perbaikan bila diperlukan.

Kriteria `LULUS`: seluruh arahan gerak yang tersedia konsisten dengan arahan video dan tidak menambahkan detail yang bertentangan.

## Tahap akhir — Diskusi arahan audio

Tahap ini hanya boleh dimulai setelah audit riset, naskah, kerangka, file TTS yang tersedia, arahan video, dan arahan animasi selesai diperiksa tanpa kegagalan atau konflik yang belum diselesaikan. Status `BELUM TERSEDIA` harus tetap dilaporkan dan tidak boleh disamakan dengan `LULUS`.

Tujuannya menentukan bagaimana narator membawakan konten, bukan mengubah kata-kata naskah.

1. Baca `arahan-audio.md` jika tersedia. Perlakukan dokumen ini sebagai panduan karakter dan performa narator, bukan sebagai file siap-tempel TTS. Jika file tidak ada, jangan membuatnya otomatis; siapkan rancangan untuk didiskusikan.
2. Baca `profil-narator.md` jika tersedia untuk mengetahui jenis/identitas suara, provider, model, Voice ID/Voice Name, bahasa, aksen, dan status persetujuan. Jangan mengarang identitas suara atau menganggap rekomendasi sudah disetujui.
3. Baca keseluruhan naskah dan petakan perubahan suasana serta kebutuhan penyampaian berdasarkan makna setiap bagian.
4. Diskusikan setidaknya:
   - karakter dasar suara: usia kesan suara, warna/timbre, kehangatan, kejernihan, kedalaman, dan wibawa;
   - jenis suara dan identitas narator yang dipilih, bila sudah ada keputusan;
   - bahasa, pelafalan, dan aksen;
   - nada dasar narasi dan tingkat formalitas;
   - tempo bicara, variasi kecepatan, jeda, dan panjang napas;
   - intonasi, penekanan kata/frasa, artikulasi, dan dinamika volume;
   - emosi serta delivery per bagian/paragraf, termasuk hook, penjelasan, bagian sejarah/fakta, bagian sensitif atau budaya, klimaks, dan penutup;
   - konsistensi karakter suara dari awal sampai akhir;
   - kemampuan provider/model yang dipilih untuk mewujudkan arahan tersebut.
5. Rekomendasikan karakter dan delivery berdasarkan topik, audiens, naskah, serta nuansa visual. Jangan menggunakan satu emosi, tempo, atau intensitas yang sama untuk seluruh naskah.
6. Berikan contoh arahan per bagian dengan kutipan pendek dari naskah agar pengguna dapat menilai apakah penyampaiannya cocok. Jangan mengubah naskah.
7. Jika provider berbeda, pertahankan maksud penyampaian yang sama. Adaptasi hanya pada tag, sintaks, dan kontrol yang benar-benar tersedia pada masing-masing provider.
8. Tampilkan usulan dalam bentuk diskusi dan minta keputusan pengguna. Jangan menandai arahan audio sebagai final, mengubah `arahan-audio.md`, menetapkan profil narator sebagai final, atau menyatakan siap generate sebelum pengguna menyetujui.
9. Setelah pengguna menyetujui arahan, perubahan file hanya dilakukan melalui instruksi penerapan yang jelas. `arahan-audio.md` tetap menjadi dokumen arahan karakter/performa suara; file di `arahan-voice/` tetap menjadi input TTS bersih sesuai aturan repository.

## Batas perubahan dan tindakan

- Perintah ini bersifat audit dan diskusi. Jangan membuat, mengedit, memindahkan, mengganti nama, atau menghapus file secara otomatis.
- Jangan memperbaiki klaim atau naskah secara diam-diam. Jika menemukan masalah, tampilkan bukti, lokasi, dampak, dan usulan koreksi; tunggu instruksi penerapan pengguna.
- Jangan men-generate audio, gambar, animasi, atau video.
- Jangan menandai seluruh konten siap generate hanya karena semua file ditemukan. Kesiapan memerlukan seluruh audit lulus, file TTS provider yang dibutuhkan tersedia, dan arahan audio disetujui.
- Jangan melakukan commit, push, merge, atau memicu workflow.
- Jika sumber, file, atau alat tidak dapat diakses, nyatakan batas pemeriksaan dan jangan mengarang hasil.

## Format laporan

Tampilkan ringkasan tahap dengan tabel:

| Tahap | File/area | Status | Temuan utama |
|---|---|---|---|
| 1 | Riset dan sumber | ... | ... |
| 2 | Naskah | ... | ... |
| 3 | Kerangka | ... | ... |
| 4 | Folder arahan-voice | ... | ... |
| 5 | Arahan video | ... | ... |
| 6 | Arahan animasi | ... | ... |
| Akhir | Diskusi arahan audio | ... | ... |

Untuk setiap temuan, sertakan path file, bagian/heading, kutipan atau klaim yang bermasalah, bukti pembanding, dampak, dan usulan koreksi. Cantumkan URL sumber yang benar-benar dibuka. Bedakan temuan pasti dari hal yang belum dapat diverifikasi.

Akhiri dengan salah satu kesimpulan yang sesuai:

- **Audit belum selesai:** sebut tahap pertama yang gagal atau memerlukan keputusan.
- **Dokumen sinkron, arahan audio menunggu persetujuan:** seluruh tahap pemeriksaan dokumen lulus, tetapi arahan audio belum disetujui.
- **Belum siap generate:** sebut file/provider atau persetujuan yang masih belum tersedia.
- **Siap masuk tahap generate:** hanya jika semua audit lulus, seluruh file TTS yang diperlukan tersedia dan sesuai, serta arahan audio telah disetujui. Perintah ini sendiri tidak menjalankan generate.
