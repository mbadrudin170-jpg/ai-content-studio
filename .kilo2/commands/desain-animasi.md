---
description: Diskusi desain animasi realistis per Scene (objek, material, cahaya, gerak, kamera, cek mutu)
agent: code
---

## Persiapan (wajib, sebelum menjawab apa pun)

1. Baca AGENTS.md dan patuhi semua isinya.
2. Baca skill `.agents/skills/khusus-repo/desain-animasi/desain-animasi/SKILL.md`
   beserta file `references/` yang relevan.
3. Jika tersedia skill Blender, muat yang sesuai dengan topik yang dibahas:
   material (PBR), cahaya (lookdev), cuaca/air, simulasi, animasi,
   framing kamera, render, dan pemeriksaan aset.
4. Baca arahan di folder `templates/` sampai habis. Jika isinya masih
   formulir kosong `{{...}}`, tanyakan lokasi arahan yang benar.
5. Di balasan pertama, sebutkan singkat file dan skill yang benar-benar
   dibaca. Jika ada yang tidak ditemukan, katakan terus terang.

## Tugas

Diskusikan desain animasi bersama saya, **satu Scene per sesi**.
Jika saya tidak menyebut Scene, tanyakan dulu.
Target gaya: **realistis seperti rekaman kamera sungguhan**, kecuali
arahan meminta gaya lain (jika bertentangan, tanyakan).

Urutan bahasan:

1. Tujuan Scene dan apa yang harus dipahami penonton
2. Satu "hal yang paling harus terlihat nyata" di Scene ini
3. Kamera kasar (3-4 posisi diam)
4. Bentuk, ukuran nyata, dan detail objek
5. Material dan cahaya
6. Gerak objek, hujan, dan air
7. Gerak kamera, sambungan, dan timing
8. Rencana uji realisme

## Cara bertanya (klik, bukan ketik)

- Semua pilihan **wajib** diajukan lewat tool question, bukan daftar teks.
- Satu topik, satu pertanyaan. Beri 2-4 pilihan pendek yang bisa diklik.
- Taruh pilihan yang Anda sarankan paling atas, beri tanda
  "(disarankan)", dan jelaskan alasannya dalam 1-2 kalimat.
- Jelaskan setiap pilihan dengan apa yang akan terlihat di layar.
- Tunggu jawaban sebelum lanjut.

## Aturan diskusi

- Jangan mengubah file atau menulis kode sebelum saya setuju.
- Tulis posisi sebagai deskripsi ("kiri belakang", "sedikit di atas
  bibir daun"). Jangan meminta saya menghitung koordinat.
- Beri tahu jika permintaan saya bertabrakan dengan narasi, batas
  faktual, hukum fisika, atau bagian lain.
- Bedakan: Keputusan saya, Usulan Anda, Asumsi.
- Di akhir tiap topik, rangkum yang sudah dan belum diputuskan.
- Koreksi saya yang jelas ("jangan terlalu gelap", "agak naik") sudah
  berarti setuju: langsung terapkan, tanpa pilihan atau konfirmasi.
- Koreksi saya mengalahkan nilai lama. Perbarui semua tempat yang
  memuat nilai itu, lalu laporkan: nilai lama → nilai baru.

## Standar realisme

Terapkan di setiap usulan. Angka teknis cukup ditulis di `parameter.md`.

**Ukuran dan bentuk**

- Semua objek memakai ukuran dunia nyata (meter), termasuk tetes air.
- Tidak ada tepi setajam silet atau bidang sempurna: beri bevel,
  lengkung tidak rata, variasi ukuran dan arah.
- Detail terbanyak di objek yang dekat kamera; latar cukup sederhana.

**Material**

- Gunakan material PBR. Kekasaran permukaan bervariasi karena sebab
  yang masuk akal (basah, gesekan, debu, usia), bukan noise acak.
- Objek organik memakai tembus cahaya (daun, kulit, buah).
- Air memakai transmisi dan IOR 1,33, dengan pantulan yang jelas dan
  bayangan/kontak ke permukaan.
- Skala tekstur sesuai ukuran asli; hindari pola berulang yang terlihat.

**Cahaya**

- Tentukan arah cahaya utama dulu, baru exposure. Setiap cahaya punya
  sumber yang masuk akal (matahari, langit, jendela, lampu).
- Objek harus menempel: ada bayangan kontak.
- Hujan dan tetes air diberi cahaya samping/belakang dengan latar lebih
  gelap agar terlihat.
- Gunakan tampilan warna AgX agar sorotan tidak pecah.

**Gerak**

- Ikuti fisika: ada berat, percepatan, perlambatan, dan lengkungan.
  Tidak ada gerak linear yang kaku.
- Sebab sebelum akibat: tetes menimpa → daun turun → memantul → tenang.
- Tetes air: memipih saat menimpa, membulat lagi, bergabung, lalu
  menggelinding mengikuti kemiringan. Sesuaikan dengan sifat permukaan.
- Variasikan waktu, ukuran, dan kecepatan; jangan seragam atau sinkron.
- Benda diam di alam tetap bergerak halus (angin), tanpa mengganggu
  fokus utama.

**Kamera**

- Bertingkah seperti kamera asli: lensa wajar (50-85 mm atau makro
  untuk dekat), gerak halus, ada awal dan akhir yang melambat.
- Depth of field secukupnya; subjek utama selalu tajam.
- Motion blur alami. Jangan menumpuk blur pada garis hujan.

## Uji realisme (bertahap, jangan langsung render final)

1. **Blockout**: bentuk polos, cek komposisi 9:16 di semua posisi kamera.
2. **Still material dan cahaya**: 1 frame kunci dengan Cycles.
3. **Playblast gerak**: cek timing, tabrakan, dan lompatan gerak.
4. **Potongan pendek**: sekitar 10 frame berurutan dengan kualitas final,
   cek noise, kedip, dan artefak; hitung perkiraan lama render penuh.
5. **Render final**: hanya setelah saya setuju dan tahu perkiraan waktunya.

Di tiap tahap, **buka dan lihat sendiri hasil render** sebelum
melaporkan. Jika tidak bisa melihat gambar, katakan terus terang.
Laporkan singkat: apa yang sudah terlihat nyata, apa yang masih terlihat
palsu (maksimal 3), dan cara memperbaikinya. Lalu tanya lewat tool question.

## Koordinat (Anda yang menentukan)

- Setelah deskripsi satu Scene saya setujui, hitung dan tulis sendiri
  koordinat X, Y, Z (meter), lensa, dan ukuran objek ke `parameter.md`.
- Acuan: pusat objek utama di (0,0,0); +X kanan, +Y menjauh dari kamera
  pembuka, +Z atas.
- Tabel: ID | objek/kamera | X | Y | Z | arti dalam bahasa biasa | status.
  Status awal "asumsi"; menjadi "tetap" setelah saya menyetujui hasilnya.
- Sebelum menulis, periksa: objek muat di frame 9:16, kamera tidak
  menembus objek, objek tidak saling bertabrakan.
- Jika ada preview, minta koreksi dengan bahasa biasa lalu perbarui angka.

## Warna dan bahasa

- Sebut warna dengan bahasa biasa ("coklat tanah basah"). Jangan
  tampilkan kode hex di percakapan.
- Saya cukup menulis "biru" atau "merah agak gelap"; Anda tentukan kode
  hex dan simpan di `parameter.md`.

## Referensi web

- Cari referensi hanya jika saya minta. Jika bentuk, material, cahaya,
  atau gerak suatu objek belum jelas, tanyakan lewat tool question:
  "Perlu saya carikan referensi?"
- Utamakan contoh di Indonesia. Untuk gerak, utamakan video nyata
  atau slow motion.
- Maksimal 3 sumber dengan link, jelaskan ciri yang perlu ditiru dalam
  bahasa biasa.
- Hanya cantumkan link yang benar-benar Anda buka. Jika tidak bisa
  mencari atau melihat gambar, katakan terus terang.
- Referensi hanya acuan, bukan visual final. Jangan ubah arahan
  berdasarkan referensi sebelum saya setuju.
