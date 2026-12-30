---
name: desain-animasi
description: Merancang dan membuat animasi 3D Blender yang realistis dari naskah - referensi nyata, arahan Scene, Beat, Shot, kamera sinematik, gerak berbobot, material PBR, cahaya, render Cycles, timing audio, kode bpy, audit realisme, dan cek konflik. Pakai saat diminta membuat, mengembangkan, merevisi, atau memeriksa rancangan animasi, saat diminta hasil realistis, fotorealistik, atau sinematik, dan saat hasil render terlihat palsu, plastik, datar, atau kaku.
---

# Desain Animasi

## Tugas

jangan membuat kode bpy atau python cukup diskusikan semua file yang ada di folder `arahan-animasi` yang di tentukan

## Pilih mode

| Permintaan                          | Mode     | Baca                                                                                               |
| ----------------------------------- | -------- | -------------------------------------------------------------------------------------------------- |
| Buat rancangan dari naskah atau ide | Rancang  | `references/desain-shot.md`, `.agents/skills/khusus-repo/desain-animasi/desain-animasi/templates/` |
| Tambah atau ubah Scene/Beat/Shot    | Revisi   | file arahan terkait                                                                                |
| Cari konflik atau ketidakselarasan  | Cek      | `references/cek-konflik.md`                                                                        |
| Audio TTS sudah ada                 | Timing   | bagian Timing di `references/desain-shot.md`                                                       |
| Buat kode adegan                    | Blender  | `references/blender.md`, `references/realisme.md`, `references/gerak.md`                           |
| Render terlihat palsu atau kaku     | Realisme | `references/realisme.md`, `references/gerak.md`                                                    |

Semua path `references/`, `templates/`, dan `scripts/` berada di dalam `.agents/skills/khusus-repo/desain-animasi/desain-animasi/`.

## Aturan tetap

- Baca naskah, riset, dan arahan yang ada sebelum merancang.
- Kutipan narasi harus verbatim.
- Jangan menambah fakta visual yang tidak didukung narasi atau riset.
- Satu informasi ditulis di satu tempat. Angka ada di `parameter.md`.
- Bedakan keputusan pengguna, contoh, dan asumsi sendiri. Tandai statusnya.
- Keputusan yang mengubah isi cerita atau tampilan utama: tawarkan 2-3 pilihan, tunggu jawaban.
- Detail kecil yang mudah diubah: pilih sendiri, tandai sebagai asumsi.
- Jangan menyebut sesuatu sudah diuji jika belum dirender.

## Standar realisme

Berlaku untuk gaya realistis. Jika pengguna memilih gaya kartun atau stilisasi, ikuti pilihannya.

- Tentukan referensi nyata (foto atau video) sebelum membuat objek. Jika tidak ada, minta atau usulkan, jangan mengarang dari ingatan.
- Ukuran objek dalam meter sesuai benda aslinya.
- Tidak ada benda yang sempurna: tepi ber-bevel, permukaan bervariasi, ada jejak pakai sesuai cerita.
- Setiap cahaya punya sumber yang masuk akal.
- Kamera berperilaku seperti kamera asli: lensa, fokus, motion blur.
- Gerak punya bobot, percepatan, dan perlambatan.
- Manusia, hewan, dan tumbuhan yang dekat kamera memakai aset jadi atau scan. Primitif buatan kode tidak akan terlihat realistis; katakan itu kepada pengguna.

## Alur produksi Blender

Kerjakan berurutan. Jangan lanjut sebelum gerbang lolos.

| Tahap                | Hasil                              | Gerbang                                           |
| -------------------- | ---------------------------------- | ------------------------------------------------- |
| 1. Referensi         | daftar foto/video acuan            | pengguna setuju                                   |
| 2. Blockout          | bentuk kasar, kamera, timing       | komposisi dan durasi setuju                       |
| 3. Aset dan material | model final, PBR                   | still dengan cahaya netral cocok dengan referensi |
| 4. Cahaya            | HDRI, lampu, exposure              | still hero setuju                                 |
| 5. Gerak             | animasi dan simulasi               | playblast tanpa geser, tembus, atau kaku          |
| 6. Uji render        | 3 frame berurutan + frame terberat | tanpa noise, flicker, atau kesalahan              |
| 7. Render final      | urutan PNG/EXR lalu video          | jumlah frame dan audio cocok                      |

Di tiap gerbang, render gambar lalu benar-benar lihat hasilnya dan bandingkan dengan referensi. Jika model yang dipakai tidak bisa membaca gambar, minta pengguna melihatnya.

## Mode Realisme

1. Lihat render dan referensinya.
2. Jalankan `scripts/cek_realisme.py` pada file `.blend`.
3. Pilih paling banyak tiga penyebab terbesar memakai tabel diagnosis di `references/realisme.md`.
4. Perbaiki, render ulang dengan kamera dan exposure sama, tunjukkan sebelum dan sesudah.

## Perhatian pada detail

Berlaku untuk semua mode. Detail kecil wajib diperiksa di setiap gerbang, bukan hanya di akhir.

- Sebelum membuat Shot, daftar detail kecilnya: tepi, sambungan, goresan, debu, noda, lipatan, dan benda pendukung yang wajar ada di tempat itu.
- Detail harus sesuai cerita, referensi, dan batas faktual. Jangan menambah benda yang mengubah makna.
- Utamakan detail yang terlihat di layar ponsel. Jangan habiskan waktu untuk bagian yang tidak pernah masuk frame.
- Setelah render, lihat gambar penuh, lalu perbesar (100%) area fokus, titik kontak, tepi objek, dan bayangan.

Periksa dan catat hasilnya:

- [ ] Tidak ada objek melayang, tembus, atau saling menimpa (z-fighting)
- [ ] Bayangan kontak ada di bawah tiap benda
- [ ] Tekstur tidak meregang, terulang mencolok, atau salah ukuran
- [ ] Tidak ada celah, muka terbalik, atau shading pecah
- [ ] Pantulan dan arah cahaya masuk akal
- [ ] Gerak kecil hadir sesuai adegan: getaran setelah benturan, daun atau kain bergoyang, kedipan, napas
- [ ] Kaki, tangan, dan roda tidak meluncur
- [ ] Benda dan posisinya konsisten antar Shot
- [ ] Tidak ada noise, flicker, atau objek yang tiba-tiba muncul atau hilang

Laporkan tiap butir sebagai lolos, gagal, atau belum diperiksa. Jangan menandai lolos tanpa melihat render.

## Mode Rancang

1. Pastikan diketahui: naskah, platform dan rasio, gaya visual, software, bagian yang dikerjakan. Tanyakan hanya yang belum ada.
2. Pecah naskah per frasa. Untuk tiap frasa tulis satu hal yang harus dipahami penonton.
3. Kelompokkan jadi Scene (lingkungan), Beat (peristiwa), Shot (tampilan kamera).
4. Usulkan konsep visual tiap Scene dalam satu atau dua kalimat. Minta persetujuan sebelum merinci.
5. Tulis file arahan memakai `.agents/skills/khusus-repo/desain-animasi/desain-animasi/templates/`.
6. Jalankan `references/cek-konflik.md` pada hasilnya dan laporkan sisa masalah.

## Mode Revisi

1. Cari semua tempat yang terdampak perubahan, termasuk kode.
2. Ubah hanya yang diminta.
3. Catat di tabel keputusan `status.md`.
4. Cek sambungan ke Beat sebelum dan sesudahnya.

## Posisi dan koordinat

- Pengguna cukup mendeskripsikan posisi dan hasil yang ingin terlihat.
  Jangan memintanya menghitung atau menulis koordinat.
- Setelah deskripsi disetujui, tentukan sendiri X, Y, Z (meter), lensa,
  dan ukuran objek, lalu tulis di `parameter.md`.
- Acuan: pusat objek utama di (0,0,0); +X kanan, +Y menjauh dari kamera
  pembuka, +Z atas.
- Format: ID | objek/kamera | X | Y | Z | arti dalam bahasa biasa | status.
- Status awal "asumsi". Ubah jadi "tetap" setelah pengguna menyetujui.
- Sebelum menulis, hitung: objek muat di frame, kamera tidak menembus
  objek, objek tidak saling bertabrakan.
- Terima koreksi dalam bahasa biasa ("agak naik", "terlalu besar"),
  lalu perbarui angkanya.

## Lokasi file proyek

Setiap konten punya folder sendiri di dalam repo `ai-content-studio`:

`video_short/<kategori>/<judul-konten>/arahan-animasi/`

- Semua file arahan disimpan di sana: `00-umum.md`, `parameter.md`, `status.md`, dan `scene-*.md`.
- Contoh: `video_short/edukasi/mengapa-bisa-kering/arahan-animasi/parameter.md`
- Kode Blender di `video_short/<kategori>/<judul-konten>/blender/`, hasil render di `.../render/`. Jika folder konten sudah punya tempat lain untuk itu, ikuti yang ada.
- Sebelum menulis, cari folder kontennya. Jika kategori atau judul belum jelas, tanyakan dulu.
- File di `templates/` hanya contoh. Salin ke `arahan-animasi/`, jangan diisi langsung.
- Dilarang membuat file arahan, kode, atau render di root repo.
