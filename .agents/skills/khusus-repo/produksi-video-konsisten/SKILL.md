---
name: produksi-video-konsisten
description: Wajib dibaca saat menyusun, menulis, merevisi, atau menyiapkan produksi konten video agar urutan kerja, pembagian file, verifikasi fakta naskah, pembaruan progres task.md, dan batas repository konsisten dengan AGENTS.md. Setiap pekerjaan pada konten wajib membaca serta menyinkronkan task.md terkait setelah perubahan dan sebelum pekerjaan diakhiri, termasuk status, bukti, hambatan, dependensi, dan satu tindakan berikutnya. Untuk proyek ini, YouTube Shorts mandiri dari topik baru adalah jalur produksi aktif dan default; satu peristiwa dapat memiliki beberapa Shorts dengan sudut berbeda. Materi video panjang diperlakukan sebagai legacy dan hanya ditangani bila pengguna secara eksplisit memintanya atau meminta clipping dari materi yang sudah tersedia. Pembuatan dan penggunaan media dilakukan di luar repository; status task hanya mencatat pekerjaan dokumen dan keputusan pengguna. Skill ini menjadi panduan umum dan tidak menggantikan skill riset, naskah, metadata, audio, maupun arahan visual.
metadata:
  scope: khusus-repo
  category: video-production
---

# Produksi Video Konsisten

## Tujuan

Panduan kerja agar materi produksi konsisten dengan `AGENTS.md`: urutan kerja, pembagian file, fakta naskah, dan sinkronisasi task. Skill ini tidak menetapkan pemeriksaan audio, storyboard, animasi, atau aset sebagai gerbang produksi.

## Peran AI

Koordinator produksi: baca konteks repositori dan skill relevan; tentukan cakupan; jalankan langkah yang diminta; laporkan hasil, temuan, asumsi, dan batasan secara jujur.

Sebelum menggunakan template atau membuat folder topik baru, wajib muat skill global pemeliharaan-template dan pastikan template aktif telah diperiksa. Perubahan preferensi yang disetujui, standar kanal, prosedur skill, dan ketentuan resmi platform harus memicu pemeriksaan template terdampak pada pekerjaan yang sama.

## Batas pekerjaan media

Pembuatan dan penggunaan media dilakukan di luar repository. Tidak ada audit audio, storyboard, animasi, atau verifikasi ketersediaan aset sebagai gerbang produksi.

## Kapan wajib digunakan

- pengguna meminta membuat/menghasilkan/menulis/merevisi/meninjau materi produksi video panjang/pendek;
- muncul istilah "generate video", "buat video", "produksi", "narasi", "voice-over", "arahan visual", "storyboard", "prompt", "shorts", "clipping";
- ada permintaan menyusun `naskah.md`, `arahan-video.md`, file di `naskah-generate-audio/`, `riset-sumber.md`, kerangka, paket produksi, rencana editing;
- ada permintaan edit/meninjau file topik yang memuat produksi video;
- ada permintaan membuat Shorts dari master panjang atau dari topik baru;
- sebelum membuat folder topik atau menyalin template, serta ketika preferensi/standar/skill produksi/pedoman YouTube berubah dan berdampak pada template; muat pemeliharaan-template.

Jika tugas hanya membuat/edit skill, gunakan juga `panduan-pembuatan-skill`. Jika fakta, gunakan `verifikasi-fakta-dan-sumber`. Jika naskah voice, gunakan `naskah`. Jika pengguna meminta generate media, gunakan skill generate-video yang tersedia. Jika arahan visual, gunakan skill arahan video sesuai.

## Sumber dan prioritas

Urutan prioritas:

1. Permintaan pengguna + brief disepakati: tujuan, audiens, sudut pandang, cakupan, bahasa, jumlah pembicara, durasi, format, batasan.
2. `AGENTS.md`, `README.md`, `MEMORI.md` bila ada, semua `.agents/rules/`, `topik/README.md` bila ada, materi topik relevan.
3. `.agents/rules/SKILL_INDEX.md` dan seluruh `SKILL.md` relevan. Baca versi repository saat ini, jangan andalkan ingatan.
4. Model rujukan produksi video panjang: `pola standar/` — `brief.md` (ejaan tokoh, format 16:9 + Shorts 9:16, safe zone UI, tag klaim, larangan mengarang biografi, penanda `[ILUSTRASI AI]`), `naskah.md` (sumber kebenaran ucapan), `kerangka.md` (pembagian bagian + durasi), `riset-sumber.md` (klaim terverifikasi), `arahan-video.md` (panduan kontinuitas dan struktur per adegan). Semua topik video panjang harus mengikuti pola dan standar ini, termasuk topik yang sudah ada (mis. `gajah-mada`) yang perlu diperbarui agar konsisten dengan `pola standar/`.
5. `naskah.md` sebagai sumber kebenaran semua kata yang diucapkan.
6. `riset-sumber.md` dan sumber terverifikasi untuk fakta, angka, tanggal, konteks, batasan.
7. `arahan-video.md` sumber utama storyboard/visual/pemicu SFX, musik latar, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, dan mixing wajib tepat mengikuti kata/frasa narator; `naskah-generate-audio/` file TTS final per provider; catatan kerja/metadata sumber status/produksi.
8. `arahan-video.md` tidak boleh meniru storyboard/prompt/kamera/komposisi/detail visual yang sudah ada di `arahan-video.md`. Jika beda visual, ikuti `arahan-video.md` dan perbaiki dokumen. SFX wajib mengikuti kata/frasa narator harus punya pemicu & posisi di `arahan-video.md`; `arahan-video.md` juga menentukan realisasi teknis musik, ambience, SFX umum, dan mixing tanpa menggeser pemicu. Musik/ambience/SFX umum dirancang di `arahan-video.md`, bukan di file TTS.

Prioritas isi: naskah untuk ucapan, riset untuk fakta, `arahan-video.md` untuk storyboard/visual, musik, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, dan mixing per adegan, `naskah-generate-audio/` untuk file TTS final per provider (`generate-aistudio.md` dengan `Style instructions:` + `Text:`, `generate-elevenlabs.md` dengan narasi + tag resmi), catatan kerja untuk status. Jika dua sumber bertentangan, jangan pilih diam-diam: hentikan, sebutkan pertentangan, minta keputusan bila memengaruhi hasil.

## Standar Folder Templates per Konten (video_short)

Setiap topik konten di `video_short/<kategori>/<slug-topik>/` wajib memiliki folder `templates/` yang berisi minimal 4 file berikut:

- `00-umum.md` — ketentuan umum produksi (format, gaya visual, software, FPS, narasi master, batas faktual, scope aktif, struktur Scene/Beat/Shot, batas faktual global, standar QA)
- `parameter.md` — parameter produksi (kamera, ukuran objek, warna, roughness, render)
- `scene.md` — scene, beat, dan shot (tujuan scene, kutipan narasi, lingkungan dan aset, kontinuitas, informasi, material dan cahaya, detail per beat dan shot, transisi antar-scene dan shot)
- `status.md` — checklist produksi, audio dan timing, konflik terbuka, keputusan

Folder `templates/` menggantikan fungsi `generate-video/arahan-video.md` untuk topik `video_short/`. File `arahan-video.md` tidak lagi dibuat di folder konten `video_short/` apa pun.

## Penggunaan standar performa kanal

`standar-konten-per-kategori.md` adalah sumber benchmark dan pembelajaran Analytics kanal. Sebelum pekerjaan Shorts, periksa kategori dan benchmark yang relevan; saat evaluasi pascapublikasi, gunakan skill manajemen-task-konten dan simpan temuan per konten di catatan-revisi.md. Jangan menyalin angka snapshot ke aturan produksi atau mengubah hipotesis satu video menjadi kewajiban umum. Pembaruan standar kategori dan sintesis instruksi lintas konten dilakukan setelah audit statistik yang terstruktur, hanya pada skill/command/aturan pemilik topik yang benar-benar didukung bukti. Jendela pengukuran harus sepadan, Shorts dan video panjang dipisahkan, dan data demografi tingkat kanal tidak boleh diperlakukan sebagai demografi setiap video.

## Peta task wajib untuk setiap konten

Setiap folder topik Shorts wajib memiliki `task.md`. Sebelum produksi atau melanjutkan topik yang belum memiliki peta kerja, gunakan command `/siapkan-task-konten`. Skill `.agents/skills/video-production/manajemen-task-konten/SKILL.md` adalah sumber definisi T00–T08 dan T16: tujuan, fungsi, dependensi, bukti, kriteria selesai, dan pembukaan ulang task ketika materi berubah.

`task.md` mencatat progres dokumen, keputusan, dan satu task berikutnya. Baca sebelum melanjutkan konten dan perbarui setelah perubahan dokumen. Jika sumber berubah, selaraskan dokumen turunan yang terdampak. `/audit-konten` hanya memeriksa riset, naskah, kerangka, dan metadata; bukan gerbang pra-generate.

Caption dapat disusun dari naskah master atau teks TTS sesuai kebutuhan; timing media bukan bagian dari task dokumen.

## Prinsip inti

- Bahasa Indonesia untuk komunikasi & materi produksi. Default satu pembicara, audiens umum, gaya tutur alami. Jika banyak karakter, identitas pembicara jelas di dokumentasi produksi/arahan visual, bukan di file naskah voice atau siap-generate.
- YouTube Shorts mandiri dari topik baru adalah format aktif dan jalur default proyek. Satu peristiwa dapat dikembangkan menjadi beberapa Shorts jika tiap video memiliki sudut, pesan utama, bukti, hook, dan payoff yang berbeda.
- Video panjang adalah jalur legacy, bukan prioritas atau prasyarat Shorts. Tangani atau produksi video panjang hanya jika pengguna secara eksplisit memintanya. Clipping dari materi video panjang yang sudah ada juga hanya dilakukan atas permintaan eksplisit; jangan menganggap setiap Shorts harus berasal dari master. Ikuti `video-pendek-produksi` untuk seluruh jalur Shorts.
- YouTube Shorts wajib mengikuti batas resmi hingga 3 menit (180 detik) untuk video persegi atau vertikal yang memenuhi syarat. Periksa dokumentasi resmi saat ketentuan ini berubah; jangan memperpanjang naskah untuk mendekati batas.
- Shorts lebih dari 1 menit yang memuat konten berhak cipta dapat diblokir unggahan atau tayangannya secara global bila ada klaim hak cipta aktif. Periksa hak cipta dan lisensi sebelum mengunggah Shorts lebih dari 1 menit; jangan mengandalkan platform untuk membersihkan klaim atau menghapus blokir.
- Masukan pengguna berupa ide/catatan/kalimat kasar bahan untuk memahami gagasan, bukan teks final yang harus disalin. Kembangkan jadi narasi utuh/natural; pertahankan maksud, tapi jangan mempertahankan susunan/kata mentah yang kaku/hilang konteks/keliru. Hormati permintaan eksplisit mempertahankan kata/kutipan/istilah/susunan tertentu.
- Jika ambigu dan tafsir dapat mengubah isi, tanyakan satu klarifikasi penting sebelum menulis. Jika tidak, gunakan tafsir wajar dan nyatakan asumsi. Jangan mengarang fakta.
- Jangan mengarang fakta/angka/tanggal/nama/kutipan/sumber/detail kejadian. Semua klaim faktual wajib melalui `verifikasi-fakta-dan-sumber`. Hanya klaim berstatus **Terverifikasi** atau **Perlu konteks** boleh masuk naskah final, dan yang kedua wajib menyertakan konteksnya. Status lain tidak boleh disajikan sebagai fakta.
- Format `naskah.md` mengikuti jenis konten: Shorts aktif memakai `Naskah Berstruktur` dengan label fungsi non-ucapan pada baris tersendiri sebelum setiap segmen; video panjang legacy memakai `Peta Struktur Cerita` dan `Naskah TTS`. Pada Shorts, baris label tidak dibacaan dan harus dihapus saat menyusun file provider; jangan masukkan metadata, timestamp, label pembicara, arahan emosi/visual/kamera/musik/efek suara, prompt, catatan produksi/riset, atau tag audio ke narasi. Pada video panjang legacy, heading dan label struktur hanya boleh berada di peta, sedangkan `Naskah TTS` hanya kata-kata yang diucapkan.
- `arahan-video.md` menampung prinsip gerak, musik latar, ambience, SFX umum, realisasi teknis SFX terikat narasi, sinkronisasi, dan mixing. Pemicu dan posisi presisi SFX yang harus muncul tepat pada kata/frasa tertentu yang diucapkan narator wajib ditentukan di sini. Jangan menaruh arahan audio adegan tersebut di `naskah-generate-audio/`.
- Arahan video harus menyalin kutipan voice secara persis sebagai penanda sinkronisasi. Tidak ada narasi/dialog/tokoh/lokasi/angka/detail baru yang hanya ada di arahan video.
- Produksi mengikuti urutan kerja sesuai cakupan permintaan: finalisasi naskah, penyiapan dokumen pendukung, lalu generate dan editing bila diminta. Jangan mengerjakan naskah dan arahan visual bolak-balik selama naskah masih direvisi.
- Fase produksi menandai urutan kerja; ID task kanonis adalah T00–T08 dan T16.
- Produksi audio dan visual dilakukan sesuai kebutuhan serta instruksi pengguna. Tidak ada verifikasi aset atau audit media sebagai gerbang generate.
- File input TTS disimpan di `naskah-generate-audio/` sesuai provider yang digunakan.
- Semua hasil generate dan editing disimpan lokal di luar repository: voice-over, aset gambar/animasi, video panjang hasil render, Shorts hasil clipping. Repository hanya untuk teks dan dokumentasi produksi.
- Setiap generate video yang menghasilkan media mengikuti tiga keluaran: video di luar repository, kode Python di repository sebagai teks, dan skill referensi per video. Generate non-Python atau tanpa renderer dinyatakan sebagai pengecualian yang jelas.
- Jangan membuat folder `shorts/` di repository. Materi teks Shorts mandiri berada di dalam folder topiknya. Jangan mengunggah media besar ke Git/GitHub.
- Jangan commit tanpa persetujuan eksplisit pengguna. Periksa status dan diff, hanya file relevan, pesan commit singkat Bahasa Indonesia.
- Jangan amend commit lama, force push, ubah workflow CI, atau picu build/deploy kecuali diminta.
- Jangan ubah `.kilo2/kilo2.json` atau file rahasia seperti `.env` tanpa instruksi eksplisit.
- Jangan andalkan ingatan terhadap file atau skill yang mungkin berubah. Baca versi repository saat ini.

## Gotchas

1. Menaruh judul/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi di `naskah.md`.
2. Membuat/merevisi arahan visual sebelum naskah final, atau bolak-balik naskah dan arahan selama revisi naskah.
3. Memparafrasekan/meringkas/mengubah kutipan voice; menambah narasi baru hanya di arahan video; atau mengasumsikan kutipan cukup tanpa memeriksa cakupan seluruh naskah.
4. Menganggap keberadaan dokumen arahan berarti media sudah dihasilkan.
5. Mengarang fakta/angka/tanggal/nama/kutipan/sumber/detail kejadian; memakai klaim belum terverifikasi karena terdengar menarik; atau mengandalkan ingatan daripada membaca file dan skill terkini.
6. Menaruh media hasil generate di repository, membuat folder `shorts/`, mengunggah media besar, atau berkomitmen tanpa persetujuan.
7. Memakai default satu menit/vertikal untuk video panjang, memaksa durasi, mengisi waktu dengan pengulangan dan pengisi, atau membiarkan YouTube Shorts melebihi batas resmi 3 menit.
8. Memakai tag TTS yang tidak ada di folder `tag/`, mencampur tag provider berbeda, menaruh tag di naskah voice, memasukkan arahan style ke bagian `Text:`/narasi, atau memasukkan heading/metadata/instruksi/JSON/contoh ke file siap-generate.
9. Membuat dokumen arahan video yang meniru storyboard/prompt `arahan-video.md` itu sendiri, menghilangkan arahan audio pendukung dari `arahan-video.md`, atau memindahkan musik/ambience/SFX adegan ke file TTS.
10. Menganggap helper/nama fungsi/parameter/kode contoh Cairo tersedia/teruji tanpa membaca renderer aktual; atau mengklaim render berhasil tanpa output nyata.
11. Menganggap "generate video" berarti Claude sendiri menghasilkan media biner, padahal yang diminta hanya teks/prompt/kode; atau sebaliknya, mengklaim media sudah ada tanpa alat dan output.
12. Mengabaikan kewajiban memuat skill, atau membuat skill baru tanpa mendaftarkannya ke `SKILL_INDEX.md` dengan nama/deskripsi konsisten.
13. Mengubah `.kilo2/kilo2.json`, workflow CI, file rahasia, atau melakukan amend/force push tanpa instruksi eksplisit.
14. Memperlakukan catatan pengguna mentah sebagai naskah final, mempertahankan kata yang kaku justru karena dibaca ulang, atau menambahkan fakta/pengembangan yang tidak relevan dan belum terverifikasi.
15. Melaporkan hasil tanpa menyebut asumsi, temuan, batasan, atau keterbatasan alat; atau mengklaim selesai ketika pemeriksaan wajib belum lulus.
16. Menganggap generate selesai hanya karena video ada, tanpa kode Python dan skill referensi per video; atau menyimpan skrip sebagai biner/arsip.
17. Memakai konten berhak cipta tanpa pengecekan lisensi pada Shorts lebih dari 1 menit, lalu menganggap blokir global tidak akan terjadi atau menunggu platform untuk membersihkan klaim.

## Ringkasan alur kerja

1. Baca konteks, aturan, dan skill relevan.
2. Siapkan riset, kerangka, dan naskah final.
3. Siapkan input TTS, storyboard, arahan animasi, dan metadata sesuai kebutuhan.
4. Generate dan editing sesuai instruksi pengguna; simpan media di luar repository.
