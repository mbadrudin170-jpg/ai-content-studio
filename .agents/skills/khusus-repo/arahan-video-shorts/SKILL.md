---
name: arahan-video-shorts
description: Skill ini mengatur pembuatan, pemeriksaan, dan revisi berkas `arahan-video.md` untuk YouTube Shorts mandiri di folder `video_short/`. Berkas ini disusun sebagai prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, dengan storyboard visual per adegan, kutip voice persis dari `naskah.md`, pemicu foto/peta/diagram, teks layar, dan batasan visual agar konsisten dengan naskah final dan riset. Setiap elemen gerak dan animasi harus menggunakan gaya 3D. Karakter manusia 3D wajib dibangun dengan edge loop di sendi, referensi multi-sudut, dan tidak boleh menggunakan silinder tunggal agar tidak berbentuk kapsul. Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal atau horizontal) agar Claude tahu orientasi yang harus dibuat. Pemicu: saat menyusun atau merevisi `arahan-video.md` berdasarkan naskah final (T07 dalam alur produksi Shorts). Cakupan: referensi visual, prinsip visual, karakter manusia 3D, dan pemetaan adegan. Mengatur musik, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, dan mixing per adegan sebagai bagian dari arahan video, serta tidak mencakup produksi video panjang (`video_panjang/`).
metadata:
  scope: khusus-repo
  category: video-production
---

# Arahan Video Video Pendek (Shorts)

## Tujuan

Mengubah naskah voice final (`naskah.md`) menjadi rencana visual yang dapat diproduksi untuk YouTube Shorts, konsisten sepanjang durasi, tanpa menambahkan klaim atau detail yang tidak didukung naskah dan riset.

## Format yang dipakai

Berkas target: `video_short/<topik>/generate-video/arahan-video.md`

## Pola standar wajib

Setiap `arahan-video.md` untuk `video_short/` wajib mengikuti struktur berikut:

```
## Naskah Berstruktur

[HOOK]

# Kutipan narasi:

"Teks persis dari naskah.md."

# Arahan visual:

- [instruksi visual 3D per poin]
- ...
- Format vertikal 9:16.

[KONTEKS]

[teks konteks]

[REVEAL]

[teks reveal]

[RE-HOOK]

[teks re-hook]

[MINI-PAYOFF]

[teks mini-payoff]

[BUKTI]

[teks bukti]

[PAYOFF-UTAMA]

[teks payoff]
```

### Arahan visual per adegan

Setiap adegan wajib memiliki:

- **Penanda fungsi adegan:** `[HOOK]`, `[KONTEKS]`, `[REVEAL]`, `[RE-HOOK]`, `[MINI-PAYOFF]`, `[BUKTI]`, atau `[PAYOFF-UTAMA]`, sesuai urutan narasi.
- **# Kutipan narasi:** teks voice persis dari `naskah.md`, tanpa parafrase atau meringkas.
- **# Arahan visual:** daftar bullet instruksi visual 3D yang dapat dieksekusi, mencakup lingkungan, objek, material, tekstur, pencahayaan, kamera, gerak objek, simulasi (air, angin, dll.), dan transisi.
- Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar Claude tahu orientasi yang harus dibuat.
- Setiap elemen gerak dan animasi harus menggunakan gaya 3D; animasi 2D dan 2,5D dilarang.
- Karakter manusia 3D wajib dibangun dengan edge loop di sendi, referensi multi-sudut, dan tidak boleh menggunakan silinder tunggal agar tidak berbentuk kapsul.
- Visual hook (Adegan 1) wajib menarik pada detik 0–3, relevan dengan isi hook, dan tidak boleh statis, kosong, atau tidak berkaitan dengan hook.
- Jangan menambahkan klaim atau detail visual yang tidak didukung naskah dan riset.
- Jangan menempelkan file gambar ke `arahan-video.md`; gunakan path aset saja.

## Prinsip visual

- Gunakan foto asli, peta lokasi sederhana, skema penampang 2D, dan teks layar hanya sebagai referensi; tidak ditempelkan ke file `arahan-video.md`.
- Setiap elemen gerak dan animasi harus menggunakan gaya 3D; animasi 2D dan 2,5D dilarang.
- Jangan menghubungkan elemen yang tidak disebut naskah, membuat ilustrasi lengkap, atau menggambarkan dugaan sebagai fakta.
- Diagram harus berlabel SKEMA PENJELASAN.

## Karakter Manusia 3D (hindari bentuk kapsul)

Jika adegan mengandung karakter manusia dalam gaya 3D, wajib memenuhi syarat berikut agar bentuk tidak seperti kapsul atau tabung seragam:

- Jangan bangun tubuh dari satu silinder atau kubus tunggal. Blokir bagian besar terpisah (kotak untuk dada/punggung, kotak untuk pinggul, silinder untuk lengan/kaki, bola untuk kepala), lalu gabungkan dan bentuk ulang agar siluetnya sesuai referensi depan dan samping.
- Gunakan referensi foto dari banyak sudut (depan, samping, belakang). Periksa profil agar bahu, dada, pinggang, dan bokong memiliki kontur bervariasi, bukan tabung rata.
- Terapkan retopologi dengan edge loop di sendi dan sekitar wajah: mata, mulut, bahu, siku, pergelangan tangan, pinggang, lutut, pergelangan kaki. Minimal tiga loop di setiap sendi sebagai titik awal sehingga kulit memiliki geometri untuk melipat saat dianimasi tanpa runtuh.
- Hindari pole (vertex dengan lebih/kurang dari 4 edge) di area yang bereformasi. Pole di siku dalam akan mencubit setiap kali lengan ditekan. Gunakan segitiga hanya di area datar dan kaku, jika perlu.
- Model dalam A-pose (lengan turun 45 derajat), bukan T-pose, agar deformasi bahu lebih rapi setelah rig ditambahkan.
- Uji deformasi: siku dan lutut hingga 90 derajat, angkat lengan di atas kepala, putar pergelangan tangan. Cari volume loss, candy-wrapper twisting, dan shoulder collapse. Jika ditemukan, tambah loop pendukung atau perbaiki bobot rig.

Sumber: dokumentasi edge loop Blender 5.4 Manual dan panduan pemodelan manusia 3D (verifikasi 8 Desember 2026).

## Gaya Visual (wajib detail)

- Deskripsi gaya visual harus detail dan operasional: warna dominan, kecerahan, kontras, tekstur, komposisi frame, jenis transisi, kecepatan gerak kamera (jika ada), dan suasama visual keseluruhan.
- Setiap adegan dapat memiliki gaya visual yang berbeda jika cerita memerlukannya, tetapi harus dijelaskan secara spesifik dan dapat diterapkan dalam produksi.
- Dilarang menggunakan deskripsi umum seperti "modern", "clean", atau "dramatis" tanpa menjelaskan bagaimana hal tersebut terlihat dalam frame.
- Gaya visual harus mendukung emosi narasi dan tidak boleh bersaing dengan narasi suara.
- Bagian ini wajib diisi untuk setiap `arahan-video.md`; kosongkan dengan "Tidak ada gaya khusus" hanya jika benar-benar tidak ada perlakuan visual tertentu.

## Perhatian terhadap Detail Kecil

Setiap arahan visual wajib menyertakan spesifikasi kecil yang dapat dieksekusi, bukan deskripsi umum atau perkiraan:

- Warna harus ditetapkan dalam kode heksadesimal (misal #7A7A7A), bukan kata warna umum seperti "abu-abu" atau "coklat".
- Roughness, bump strength, dan nilai material lainnya harus diberikan dalam rentang angka spesifik, bukan kata sifat seperti "tinggi" atau "rendah".
- Posisi kamera harus menyertakan koordinat (X, Y, Z) atau parameter yang dapat diverifikasi, bukan hanya deskripsi kualitatif.
- Gerak objek dan kamera harus disebutkan arah, kecepatan, dan fase secara eksplisit.
- Setiap elemen material (base color, roughness, bump, displacement, normal) harus dijelaskan secara terpisah jika berbeda.
- Jangan menggunakan kata tidak pasti seperti "secukupnya", "sedikit", "beberapa", "cukup", atau "lama" tanpa batasan angka atau parameter.
- Setiap perubahan pada elemen kecil (misal bibir sumur, dasar sumur, tepi lumpur) harus dicatat secara konsisten di semua bagian yang terkait (Objek 3D utama, Material, Beat, Shot).
- Verifikasi setiap detail kecil terhadap `naskah.md` dan `riset-sumber.md` sebelum menyimpan.

## Konsistensi Logis Narasi dan Visual

Setiap elemen visual harus konsisten logis dengan narasi, tidak ada kontradiksi yang membuat cerita tidak masuk akal:

- Jika naskah menyatakan kondisi cuaca atau lingkungan (misal hujan deras), visual harus menunjukkan efeknya secara konsisten di semua elemen yang relevan (tanah basah, air limpasan, permukaan basah, dll.).
- Jangan menampilkan elemen visual yang bertentangan langsung dengan narasi tanpa penjelasan narasi yang mendukung (misal: tidak boleh menunjukkan sumur kering total saat narasi menyebut hujan deras, kecuali ada penjelasan ilmiah yang disertakan).
- Jika ada elemen yang tampak kontradiksi (seperti sumur yang tetap kering meskipun hujan deras), harus ada penjelasan narasi yang mendukung atau revisi visual agar nyambung logis dengan narasi.
- Setiap adegan harus memeriksa konsistensi dengan adegan sebelumnya dan berikutnya; tidak ada adegan yang menunjukkan hal yang berlawanan terhadap adegan lain tanpa alasan narasi.
- Sebelum menyimpan, verifikasi bahwa semua elemen visual mendukung inti narasi dan tidak menciptakan kesalahan logis yang dapat menyesatkan penonton.

## Hindari Konflik Antar Animasi

Setiap animasi di setiap adegan, beat, dan shot harus bebas dari konflik satu sama lain:

- Gerak kamera di shot yang berbeda tidak boleh bertabrakan (dua kamera tidak boleh melintasi posisi yang sama pada waktu yang bersamaan).
- Gerak objek dalam satu shot tidak boleh bertabrakan dengan gerak objek dalam shot lain jika keduanya terjadi pada waktu yang berdekatan atau saling berhubungan.
- Simulasi air, hujan, atau partikel di setiap adegan harus konsisten: tidak boleh ada air yang muncul di satu adegan dan menghilang tiba-tiba di adegan berikutnya tanpa alasan narasi.
- Perubahan material, tekstur, atau warna pada objek yang sama harus konsisten di semua shot yang menampilkan objek tersebut.
- Transisi antar shot tidak boleh membuat objek atau karakter muncul/hilang secara tiba-tiba tanpa gerak masuk/keluar yang jelas.
- Setiap shot harus memeriksa apakah posisi akhir shot sebelumnya cocok dengan posisi awal shot berikutnya (jika ada hubungan spasial antar shot).
- Sebelum menyimpan, verifikasi bahwa tidak ada gerak, simulasi, atau transisi yang bentrok satu sama lain di seluruh `arahan-video.md`.

## Berkas adalah Prompt untuk Claude AI

Berkas `arahan-video.md` wajib disusun sebagai prompt untuk Claude AI, bukan sekadar catatan produksi:

- Instruksi langsung, terstruktur, dan dapat dijalankan oleh Claude tanpa penafsiran tambahan.
- Setiap adegan memiliki fungsi, kutip voice persis, subjek, aksi, latar, kamera, transisi, dan prompt gambar/video yang jelas.
- Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar Claude tahu orientasi yang harus dibuat.
- Hindari kalimat ambigu atau terlalu umum; gunakan spesifikasi visual yang dapat dieksekusi langsung.
- Jika ada elemen yang membutuhkan aset eksternal (foto, peta, diagram), sebutkan jenis dan referensi yang diperlukan; path dapat ditambahkan bila tersedia.

## Peta adegan dan fungsi

Adegan wajib diurutkan sesuai fungsi narasi: hook, konteks, reveal, re-hook, mini-payoff, bukti, payoff utama. Label fungsi mengikuti kebutuhan cerita, bukan jumlah atau urutan tetap. Label non-ucapan dihapus saat menyiapkan teks TTS.

## Struktur Scene → Beat → Shot

File `arahan-video.md` wajib diorganisir menggunakan tiga tingkatan untuk menjaga konsistensi dan kemudahan pemeliharaan:

- **SCENE** — Kesatuan lingkungan dan adegan. Mengatur lingkungan, tata letak objek, objek 3D dan hubungan spasial, material dan karakter visual, pencahayaan, cuaca, atmosfer, koleksi serta organisasi aset Blender, kontinuitas lingkungan dan objek, dan kondisi awal/akhir lingkungan.
- **BEAT** — Peristiwa dan perkembangan visual. Mengatur kutipan narasi yang sedang diucapkan, informasi yang harus dipahami penonton, perubahan keadaan visual, aksi utama dan objek yang terlibat, pemicu masuk dan titik keluar, batas informasi yang boleh diperlihatkan, serta hubungan dengan Beat sebelumnya dan berikutnya.
- **SHOT** — Pengambilan gambar kamera. Mengatur komposisi dan framing, posisi/sudut/focal length kamera, pergerakan kamera, aksi yang terlihat dari sudut kamera tersebut, fokus dan depth of field, arah gerak objek pada layar, titik masuk dan keluar, dan transisi ke Shot berikutnya.

Satu Scene dapat memiliki beberapa Beat dan Shot. Satu Beat dapat menggunakan satu atau beberapa Shot. Satu Shot adalah satu tampilan kamera yang berlangsung tanpa terputus. Beberapa Beat dapat berlangsung dalam satu Shot jika kamera bergerak secara kontinu dan tidak terjadi pergantian pengambilan gambar.

Perubahan informasi tidak otomatis berarti pergantian Shot. Pergantian Shot dilakukan saat membutuhkan sudut pandang, framing, atau pengambilan gambar baru.

Setiap Shot wajib mencakup: Beat yang dicakup, tipe shot, komposisi dan kamera, urutan gerakan kamera, dan catatan teknis jika diperlukan.

## Langkah

1. Baca `naskah.md` dan pastikan sudah ditandai `NASKAH_FINAL`. Penanda `NASKAH_FINAL` ditempatkan di baris 1, sebelum `## Naskah Berstruktur`, sebagai penanda bahwa naskah sudah final dan siap digunakan sebagai sumber kutipan narasi untuk setiap adegan.
2. Susun header `## Naskah Berstruktur`.
3. Untuk setiap adegan, tulis penanda fungsi (`[HOOK]`, `[KONTEKS]`, `[REVEAL]`, dst.).
4. Di setiap adegan, tulis `# Kutipan narasi:` dengan teks persis dari `naskah.md`.
5. Di setiap adegan, tulis `# Arahan visual:` dengan daftar bullet instruksi visual 3D, akhiri dengan `Format vertikal 9:16.`
6. Ulangi untuk setiap adegan sesuai fungsi dan urutan ucapan.

## Pemicu penggunaan

- Menyusun, memeriksa, atau merevisi `arahan-video.md` untuk topik `video_short/`.
- Dalam alur produksi Shorts T07 (penyusunan storyboard).

## Kebijakan Produksi — Tidak Ada File arahan-video.md

File `arahan-video.md` tidak lagi dibuat di folder konten `video_short/` apa pun, baik topik baru maupun topik yang sudah ada. Semua file `arahan-video.md` yang sudah ada telah dihapus. Skill ini tidak memicu pembuatan file `arahan-video.md` baru. Desain animasi per adegan tidak lagi dilakukan melalui berkas `arahan-video.md`.

## Standar Folder Templates per Konten

Setiap topik konten di `video_short/<kategori>/<slug-topik>/` wajib memiliki folder `templates/` yang berisi minimal 4 file berikut:

- `00-umum.md` — ketentuan umum produksi (format, gaya visual, software, FPS, narasi master, batas faktual, scope aktif, struktur Scene/Beat/Shot, batas faktual global, standar QA)
- `parameter.md` — parameter produksi (kamera, ukuran objek, warna, roughness, render)
- `scene.md` — scene, beat, dan shot (tujuan scene, kutipan narasi, lingkungan dan aset, kontinuitas, informasi, material dan cahaya, detail per beat dan shot, transisi antar-scene dan shot)
- `status.md` — checklist produksi, audio dan timing, konflik terbuka, keputusan

Folder `templates/` adalah standar dokumentasi produksi yang menggantikan fungsi `generate-video/arahan-video.md` yang telah dihapus.

## Yang tidak dilakukan

- Jangan menambahkan, mengubah, memparafrasekan, atau meringkas narasi voice.
- Jangan menambahkan klaim atau detail visual yang tidak didukung naskah/riset.
- Jangan menampilkan rekonstruksi, ilustrasi, atau dugaan sebagai rekaman dokumenter asli.
- Jangan menempelkan file gambar ke `arahan-video.md`; gunakan path aset saja.
- Mengatur musik, ambience, SFX umum, realisasi teknis SFX, sinkronisasi, dan mixing per adegan; narasi harus tetap jelas dan tidak ditutupi elemen pendukung.
- Jangan menggeser pemicu SFX terikat narasi dari arahan video.
- Jangan menggunakan skill ini untuk `video_panjang/`.

## Aturan wajib

- Setiap adegan perlu menjelaskan fungsi visual dan kaitannya dengan bagian narasi yang relevan.
- Semua diagram harus berlabel SKEMA PENJELASAN.
- Format layar adalah vertikal 9:16 untuk YouTube Shorts.
- Semua hasil media (gambar, audio, animasi, render) disimpan di luar repository.
- Berkas `arahan-video.md` wajib berupa prompt untuk Claude AI: instruksi langsung, terstruktur, dan dapat dijalankan, dengan informasi format/ukuran layar (vertikal 9:16 atau horizontal) agar Claude tahu orientasi yang harus dibuat.
- Adegan 1 (Hook) wajib memiliki visual menarik pada detik 0–3 yang langsung relevan dengan isi hook naskah; dilarang visual statis, kosong, atau tidak berkaitan dengan hook.
- Untuk adegan induksi elektromagnetik/generator, garis medan magnet adalah visualisasi konseptual 3D (garis dari kutub N menuju S); dilarang menggambarkannya sebagai petir, percikan listrik, atau efek energi futuristik.
- Setiap segmen narasi dari `naskah.md` wajib terdaftar di `arahan-video.md` dengan penanda fungsi, `# Kutipan narasi:`, dan `# Arahan visual:`. Tidak boleh ada segmen narasi yang diabaikan atau tidak terdaftar.

```

```
