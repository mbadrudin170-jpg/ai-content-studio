# Arahan Animasi dan Audio — Mengapa Bisa Kering

## 1. Status dan hubungan dengan storyboard

- Format: YouTube Shorts vertikal 9:16.
- Storyboard, urutan shot, dan pemicu perubahan visual: arahan-video.md.
- Sumber ucapan: ../naskah.md; jangan mengubah atau menulis ulang narasi.
- Sumber batas faktual: ../riset-sumber.md.
- Fungsi dokumen ini: mengatur gerak objek 3D, kamera, transisi, musik, ambience, SFX, sinkronisasi, dan mixing. Jangan mengganti keputusan adegan pada storyboard.
- Standar visual final: animasi 3D penuh yang dirender dari scene Blender.
- Audio final belum tersedia. Jangan menetapkan timestamp, durasi frame, atau sinkronisasi final sebelum audio terbaru tersedia.
- Jangan memulai produksi final sebelum audio terbaru dan aset/model 3D yang dipakai benar-benar diperiksa.

## 2. Instruksi umum produksi 3D

Buat video dokumenter edukasi vertikal 9:16 dengan lingkungan 3D realistis di Blender. Seluruh visual final harus berasal dari geometri 3D, material, pencahayaan, kamera, dan animasi 3D.

**Tidak boleh digunakan sebagai visual final:**
- Footage live-action.
- Foto dokumentasi atau foto stok.
- Gambar 2D sebagai latar atau pengganti objek.
- Penampang 2.5D berbasis bidang gambar, layer datar, atau parallax foto.
- Komposit yang mencampur footage nyata dengan scene 3D.

Foto dan diagram nyata hanya digunakan sebagai referensi untuk memeriksa bentuk, material, proporsi, susunan, dan mekanisme sebelum membuat aset 3D. Jangan menempelkan referensi tersebut ke render final.

### Lingkungan dan model utama

Bangun lingkungan 3D yang konsisten dan gunakan kembali model yang sama antaradegan:

- Permukaan tanah terbuka.
- Jalan aspal dan bagian atap bangunan sebagai contoh permukaan kedap.
- Volume tanah dan lapisan batuan.
- Zona penyimpan air tanah dan muka air tanah.
- Sumur, pipa, dan pompa.

Gunakan geometri cutaway yang benar-benar memiliki volume dan ketebalan untuk memperlihatkan bawah permukaan. Hindari gambar potongan datar. Penampang merupakan ilustrasi konseptual, bukan rekonstruksi geologi lokasi tertentu.

Pertahankan bentuk, ukuran relatif, material, orientasi, posisi, dan identitas objek dari awal sampai akhir. Jangan membuat ulang model hanya karena shot atau sudut kamera berubah.

### Air, hujan, dan material

- Hujan dibuat sebagai efek/partikel 3D yang bereaksi secara visual terhadap permukaan.
- Percikan dan limpasan air harus mengikuti geometri serta kemiringan jalan/atap.
- Infiltrasi divisualisasikan sebagai gerakan air yang masuk secara bertahap ke pori atau jalur yang masuk akal.
- Pergerakan air bawah tanah tidak boleh terlihat seperti sungai atau pipa besar.
- Gunakan material basah, roughness, refleksi, dan tetesan secukupnya agar permukaan terbaca realistis.
- Jangan menambahkan simulasi cairan kompleks yang tidak menambah pemahaman atau membuat bentuk air tidak konsisten.
- Jika proses disederhanakan demi keterbacaan, jaga maknanya dan perlakukan sebagai ilustrasi.

### Kamera dan kontinuitas

- Gunakan kamera perspektif 3D; hindari tampilan ortografis datar kecuali ada alasan teknis yang jelas.
- Perubahan kamera harus memiliki motivasi naratif.
- Pertahankan screen direction dan sumbu gerak untuk proses yang berlanjut.
- Saat berpindah dari permukaan ke bawah tanah, gunakan reveal/cutaway geometri, bukan kamera yang menembus objek padat secara tidak masuk akal.
- Jaga pencahayaan, tone warna, skala, dan material tetap konsisten.
- Pastikan satu shot hanya memiliki satu fokus visual dominan.

## 3. Aturan gerak dan transisi

Semua gerakan harus menjelaskan objek atau proses yang disebut narator.

Untuk setiap gerakan, tentukan:
1. Objek yang bergerak.
2. Objek/lingkungan yang tetap.
3. Arah gerak.
4. Awal gerak berdasarkan pemicu narasi.
5. Perubahan yang harus terlihat.
6. Kondisi akhir gerak.

Gunakan hold saat penonton perlu memahami detail, gerak perlahan untuk proses bawah tanah, dan perubahan lebih cepat hanya untuk transisi atau penekanan yang punya alasan. Jangan membuat gerakan acak atau loop dekoratif.

## 4. Musik latar

**Karakter:** dokumenter edukasi yang tenang, modern, ingin tahu, dan jelas. Musik mendukung rasa penasaran pada hook, lalu memberi ruang bagi penjelasan ilmiah. Hindari kesan bencana atau ancaman.

**Tempo dan tekstur:** tempo sedang dengan denyut ringan dan konsisten. Gunakan tekstur instrumental minimal seperti muted keys, pluck lembut, dan pad atmosfer tipis. Tanpa vokal, lead melody yang ramai, bass berat, riser dramatis, atau drop.

**Perjalanan musik:**

- Masuk lembut setelah narasi hook mulai terdengar; jangan menutupi kata pertama.
- Pertahankan satu tema musik sepanjang enam adegan.
- Sedikit beri dorongan ritmis ketika jalur limpasan dan resapan dibandingkan.
- Kurangi kepadatan saat penjelasan lapisan tanah/batuan dan mekanisme muka air tanah.
- Pada penutup, buat resolusi yang tenang; musik baru fade setelah kalimat terakhir selesai.

**Prompt musik:**

> Create a subtle instrumental background track for a vertical 9:16 Indonesian educational 3D documentary short about why a well can remain dry after heavy rain. Use a calm, curious, modern minimal sound with soft muted keys, gentle plucks, and a light atmospheric pad. Keep a moderate steady tempo and restrained pulse. No vocals, no dramatic trailer build, no risers, no heavy bass drops, and no distracting lead melody. Leave generous space for a clearly spoken Indonesian narration. Slightly lift the rhythm during the explanation of surface runoff, then reduce musical density during the groundwater layers and pumping explanation. Resolve naturally and calmly after the final narration line.

## 5. Ambience

- Adegan hujan: gunakan ambience hujan yang sesuai dengan skala dan jarak kamera pada lingkungan 3D. Suara harus mendukung visual hujan yang dirender, bukan mengklaim bahwa suara berasal dari rekaman adegan.
- Adegan jalan/atap: ambience hujan dan limpasan boleh hadir selama visual memperlihatkan hujan atau air permukaan.
- Adegan bawah tanah: umumnya tanpa ambience realistis. Jangan menambahkan suara gemericik seolah-olah air tanah mengalir seperti sungai.
- Adegan pompa: gunakan suara pompa hanya ketika pompa terlihat aktif dalam animasi 3D. Pilih karakter suara yang sesuai dengan jenis pompa yang direferensikan; jika jenisnya tidak diketahui, gunakan SFX netral dan halus.
- Hentikan atau fade ambience saat konteks visual berubah.
- Jangan menumpuk hujan, limpasan, suara bawah tanah, dan pompa sekaligus.
- Ambience selalu berada di bawah narasi dan tidak wajib hadir pada setiap shot.

## 6. SFX umum

- SFX tidak wajib. Gunakan hanya bila membantu penonton memahami aksi 3D.
- Suara hujan, tetesan, dan percikan hanya hadir saat gerak tersebut terlihat.
- Hindari whoosh pada setiap cut, impact dramatis, bunyi gelembung, atau suara air sintetis yang memberi gambaran ilmiah keliru.
- Jika memakai SFX pompa, sinkronkan hanya ketika model pompa terlihat aktif.
- Jangan menambahkan SFX pada kata/frasa tanpa pemicu visual yang disetujui dalam storyboard.
- Jangan membuat suara bawah tanah atau suara aliran air yang menyiratkan sungai di dalam akuifer.

## 7. Gerak dan audio per adegan

### Adegan 1 — Hook

**Pemicu narasi:** “Hujan deras, tapi sumur masih kering. Kok bisa?”

- Animasi hujan 3D sudah aktif saat hook dimulai. Tetesan, percikan, dan aliran permukaan harus bereaksi pada geometri aspal.
- Cut ke model sumur 3D yang tampak kering dalam jangkauan sumur.
- Gunakan push-in kamera yang stabil; lalu lakukan reveal cutaway 3D untuk mengungkap volume bawah tanah.
- Jangan tampilkan seluruh penyebab sebelum narasi membangunnya.
- Musik masuk lembut setelah kata pertama mulai terdengar.
- Ambience hujan mengikuti shot hujan 3D, lalu fade ketika fokus berpindah ke sumur/cutaway.

### Adegan 2 — Hujan tidak otomatis masuk ke cadangan

**Pemicu narasi:** “Karena air hujan yang jatuh tidak otomatis masuk ke cadangan air tanah.”

- Mulai dari lingkungan cutaway 3D; kamera bergerak dari permukaan ke volume tanah.
- Perlihatkan jalur limpasan dan infiltrasi menggunakan gerak air 3D, bukan panah 2D.
- Gerakkan masing-masing jalur dengan jeda agar perbedaan mudah dibaca.
- Jangan membuat semua air bergerak ke zona air tanah.
- Musik tetap stabil dan tipis; tidak perlu SFX tambahan.

### Adegan 3 — Limpasan dari jalan dan atap

**Pemicu narasi:** “Kalau hujan jatuh di jalan atau atap, airnya cenderung mengalir di permukaan, bukan meresap ke tanah.”

- Gunakan model jalan dan atap 3D dengan material yang dapat dibedakan.
- Animasi air mengikuti kemiringan permukaan dan bergerak menyamping.
- Cutaway geometri 3D memperlihatkan bahwa permukaan kedap menghambat infiltrasi langsung.
- Jika tanah terbuka terlihat sebagai pembanding, tunjukkan sebagian air dapat meresap.
- Musik boleh mendapat sedikit dorongan ritmis saat limpasan terlihat, lalu kembali stabil.
- Ambience hujan hanya selama hujan terlihat di scene 3D; fade saat berpindah ke close-up bawah tanah.
- Hindari SFX whoosh atau suara saluran yang tidak mempunyai dasar visual.

### Adegan 4 — Infiltrasi melewati lapisan tanah dan batuan

**Pemicu narasi:** “Air yang meresap pun masih harus melewati lapisan tanah dan batuan sebelum menambah cadangan air di bawah tanah. Kecepatannya berbeda-beda. Di beberapa lapisan batuan, air bahkan bergerak sangat lambat.”

- Gunakan volume tanah/batuan 3D yang sama; kamera mengikuti jalur infiltrasi.
- Perlihatkan air bergerak bertahap di pori atau rekahan yang masuk akal.
- Pada material yang digambarkan lebih sulit dilalui, perlambat gerak secara halus dan kualitatif.
- Jangan membuat air menembus batuan padat tanpa jalur.
- Saat “Kecepatannya berbeda-beda”, tampilkan dua jalur 3D dengan laju visual berbeda.
- Saat “sangat lambat”, tahan gerak sejenak; jangan menampilkan angka waktu atau hitung mundur.
- Kurangi kepadatan musik. Tidak perlu ambience bawah tanah atau SFX tetesan.

### Adegan 5 — Pengambilan air dan penurunan muka air tanah

**Pemicu narasi:** “Air tanah juga terus diambil lewat sumur. Kalau pengambilannya lebih cepat daripada air yang masuk kembali ke lapisan penyimpan itu, tinggi air tanah bisa turun sampai airnya tidak lagi terjangkau dari sumur.”

- Tampilkan model pompa dan pipa 3D yang sama dengan shot sebelumnya.
- Gerakkan air naik melalui pipa hanya ketika pengambilan disebut.
- Ketika perbandingan pengambilan dan pengisian dijelaskan, tampilkan kedua proses secara bersamaan dalam cutaway.
- Muka air tanah sebagai batas permukaan 3D turun secara bertahap, tidak mendadak.
- Jangan membuat seluruh zona air tanah menghilang.
- SFX pompa hanya terdengar ketika pompa tampak aktif.
- Musik stabil dan lebih tipis; narasi harus paling jelas.

### Adegan 6 — Penutup dan tiga faktor

**Pemicu narasi:** “Jadi, hujan deras tidak menjamin sumur langsung terisi. Yang menentukan juga berapa banyak air yang meresap, seberapa cepat cadangan terisi, dan seberapa banyak air yang diambil.”

- Kembali ke dunia 3D yang sama; jangan menyisipkan footage atau foto.
- Sorot secara bergantian jalur resapan, zona penyimpan air tanah, dan pipa pengambilan.
- Jangan membuat ketiganya menyala bersamaan jika mengganggu keterbacaan.
- Tahan visual pada rangkuman tiga faktor, lalu kembali ke sumur dan muka air tanah.
- Kurangi gerak kamera menjelang akhir.
- Musik menyelesaikan frasa secara tenang dan fade setelah narasi selesai.
- Ambience hujan hanya boleh kembali bila adegan 3D memang kembali memperlihatkan hujan.

## 8. Sinkronisasi dan mixing

### Sinkronisasi

- Jadikan narasi final hasil TTS sebagai acuan waktu tunggal.
- Ikuti urutan dan kutipan pada arahan-video.md; jangan menggeser gerak utama ke kalimat sebelum pemicunya.
- Gerak tetesan, limpasan, infiltrasi, pompa, muka air tanah, dan kamera dimulai saat narator menjelaskan proses terkait.
- Gunakan jeda alami narator untuk menahan shot.
- Jangan menetapkan timestamp sebelum audio final tersedia.
- Jika durasi audio berubah, sesuaikan panjang shot dan kecepatan animasi; jangan mempercepat narasi atau menghapus klaim.

### Prioritas mixing

1. **Narasi:** paling jelas, stabil, tanpa clipping, dan dapat dipahami melalui speaker ponsel.
2. **Musik:** berada di bawah narasi; lakukan ducking ketika narasi aktif, terutama pada penjelasan teknis.
3. **Ambience:** hanya hadir ketika sesuai dengan lingkungan 3D yang terlihat; level rendah.
4. **SFX:** seperlunya, singkat, dan sinkron dengan aksi 3D.

Jangan menetapkan angka dB sebelum mendengar audio dan menguji hasil mix pada speaker ponsel serta headphone. Periksa agar musik/ambience tidak menutupi konsonan atau istilah penting.

## 9. Pemeriksaan konsistensi 3D

- [ ] Seluruh visual final dirender dari scene 3D Blender.
- [ ] Tidak ada footage live-action, foto, gambar 2D, atau penampang 2.5D yang masuk ke video final.
- [ ] Jalan, atap, tanah, batuan, sumur, pipa, pompa, dan air dibuat sebagai elemen 3D.
- [ ] Cutaway menggunakan geometri bervolume dan bukan bidang gambar.
- [ ] Model yang sama digunakan ulang antarshot.
- [ ] Gerak air mengikuti permukaan, pori, atau rekahan yang masuk akal.
- [ ] Tidak ada tambahan objek atau mekanisme tanpa dasar.
- [ ] Kamera, pencahayaan, skala, dan material konsisten.
- [ ] Audio sinkron dengan aksi yang benar-benar terlihat.
- [ ] Tidak ada timestamp yang dikarang sebelum audio final tersedia.

**Status storyboard/animasi:** arahan 3D sudah ditetapkan. **Gerbang produksi final:** tetap menunggu audio final dan pemeriksaan model/aset 3D aktual.
