# Arahan Animasi dan Audio — Bagaimana Listrik Dihasilkan

**Status:** DRAFT.
**Rujukan utama:** `arahan-video.md` untuk storyboard, visual, dan kutipan narasi; `../naskah.md` untuk seluruh kata yang diucapkan.
**Format:** Video edukasi vertikal 9:16.

## Instruksi kerja

Baca naskah, riset, dan arahan video lengkap sebelum menyiapkan gerak dan audio. Dokumen ini hanya melengkapi perilaku gerak, musik, ambience, efek suara umum, sinkronisasi, dan mixing. Jangan menyalin storyboard, prompt gambar, komposisi, atau arahan kamera dari `arahan-video.md`. Jangan mengubah isi fakta atau menambahkan narasi.

## Prinsip gerak

- Gerakan mesin harus terasa memiliki bobot dan hubungan sebab-akibat. Turbin mulai berputar setelah fluida menggerakkan bilah; poros dan rotor mengikuti gerakan tersebut.
- Gerak rotor konsisten dan tidak berubah arah tanpa alasan. Kumparan stator tetap pada tempatnya pada visualisasi generator yang dipilih.
- Uap, air, dan angin hanya bergerak ketika sumbernya aktif. Jangan membuat aliran berhenti dan bergerak tanpa transisi.
- Pada panel fotovoltaik, perubahan visual mengikuti cahaya yang mengenai sel dan aliran listrik menuju inverter; tidak ada gerak turbin.
- Perubahan simbol DC ke AC harus terbaca sebagai perubahan jenis arus melalui inverter, bukan sebagai energi baru yang muncul.
- Gerak jalur jaringan dan indikator tegangan dibuat sederhana, tidak menampilkan angka atau spesifikasi yang tidak bersumber.
- Gunakan easing pada awal/akhir gerakan; hindari getaran, zoom, atau partikel berlebihan yang mengganggu penjelasan.

## Musik latar

- Pilih musik instrumental edukatif yang ringan, modern, dan memiliki rasa ingin tahu.
- Tempo sedang; hindari musik heroik, tegang, atau terlalu ramai.
- Pertahankan musik sebagai lapisan pendukung yang konsisten di sepanjang video.
- Turunkan intensitas saat istilah teknis dijelaskan; jangan membuat perubahan musik pada setiap kalimat.
- Gunakan fade-in dan fade-out halus. Jangan menutup narasi dengan musik yang lebih keras daripada suara.

## Ambience dan SFX umum

- **Pembangkit uap:** suara aliran uap dan dengung mesin yang sangat halus; cukup sebagai atmosfer, bukan simulasi realistis tingkat industri.
- **Generator:** dengung mekanis lembut ketika rotor bergerak. Tidak perlu bunyi listrik berlebihan.
- **Turbin air dan angin:** ambience air atau angin dapat digunakan singkat, dengan level rendah.
- **Panel surya dan inverter:** SFX elektronik lembut hanya bila membantu transisi DC ke AC; hindari bunyi futuristis yang menyiratkan teknologi fiksi.
- **Jaringan listrik:** ambience rendah; jangan menambahkan suara petir atau percikan listrik karena tidak ada kejadian semacam itu dalam narasi.
- Tidak ada SFX yang diwajibkan muncul tepat pada kata tertentu. Bila kebutuhan baru muncul, tentukan pemicu dan posisinya terlebih dahulu di `arahan-video.md`, kemudian jelaskan realisasinya di sini.

## Sinkronisasi dan mixing

- Voice-over menjadi elemen paling jelas dan berada di depan musik serta ambience.
- Gerakan utama mengikuti makna kalimat dan kutipan adegan dalam `arahan-video.md`; jangan memaksakan setiap kata mempunyai satu gerakan.
- Musik tidak boleh menutupi istilah seperti induksi elektromagnetik, fotovoltaik, arus searah, arus bolak-balik, inverter, dan transformator.
- SFX mengikuti gerakan visual umum dan tidak mengubah makna narasi.
- Sisakan jeda visual singkat ketika diagram rotor/kumparan dan perubahan DC ke AC perlu dipahami.
- Caption ditambahkan saat editing, satu baris maksimal empat kata, dan disinkronkan dengan audio final. Posisi harus aman dari 40% bagian bawah frame.

## Keluaran dan batas produksi

1. Arahan gerak per bagian yang mengikuti `arahan-video.md`.
2. Rancangan musik, ambience, SFX umum, dan mixing.
3. Catatan sinkronisasi yang dapat diperiksa kembali saat editing.
4. Semua file audio, visual, dan video hasil generate disimpan lokal di luar repository.

Jangan generate media hanya karena dokumen arahan tersedia. Generate dilakukan setelah naskah dan arahan final, audit keselarasan berstatus LULUS, serta ada permintaan eksplisit pengguna. Tidak ada media yang dibuat dalam perubahan repository ini.
