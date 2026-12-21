---
name: video-short-arahan-video
description: Wajib digunakan saat membuat atau merevisi arahan adegan, storyboard, prompt gambar/video, ekspresi, gerakan animasi, suasana, dan kamera untuk setiap kalimat naskah.
---

# Skill Arahan Video

## Tujuan

Mengubah naskah voice yang sudah disepakati menjadi arahan visual terperinci agar generator gambar/video dapat menghasilkan animasi yang sesuai dengan ucapan, emosi, dan alur cerita.

File utama yang dihasilkan adalah `arahan-video.md`. File ini khusus untuk visual dan produksi video, bukan sumber teks voice.

## Ketergantungan pada naskah voice

- Selalu baca `naskah-voice.md` terlebih dahulu.
- Perlakukan `naskah-voice.md` sebagai satu-satunya sumber kebenaran untuk semua kata yang diucapkan.
- Setiap adegan harus menyertakan kutipan kalimat yang persis sama dengan file voice sebagai penanda sinkronisasi.
- Jangan memperbaiki, memparafrasekan, meringkas, memperpanjang, atau mengganti kutipan narasi.
- Jangan menambahkan dialog atau voice-over baru di `arahan-video.md`.
- Kutipan narasi di file ini adalah referensi sinkronisasi, bukan teks tambahan untuk dibacakan.
- Jika naskah voice berubah, perbarui kutipan dan timing yang terdampak. Jika hanya visual yang berubah, jangan sentuh file voice.

## Prinsip visual

1. **Satu aksi utama per adegan.** Jika satu kalimat membutuhkan beberapa momen visual, pecah menjadi shot/klip kecil dan ulangi kutipan acuan yang sama.
2. **Visual harus bermakna.** Tampilkan hal yang membantu penonton memahami ucapan, merasakan emosi, atau mengikuti cerita. Hindari visual dekoratif yang tidak mendukung narasi.
3. **Jelaskan secara konkret.** Jangan hanya menulis "ekspresi sedih" atau "suasana dramatis". Jelaskan perubahan wajah, gerak tubuh, cahaya, warna, lingkungan, dan gerakan kamera yang terlihat.
4. **Jaga kontinuitas.** Identitas karakter, wajah, rambut, pakaian, proporsi, properti, lokasi, gaya animasi, dan palet warna harus konsisten kecuali perubahan memang menjadi bagian cerita.
5. **Jangan mengarang fakta visual.** Ilustrasi kreatif boleh digunakan untuk menjelaskan konsep, tetapi jangan menyajikan rekonstruksi rekaan sebagai rekaman kejadian nyata.
6. **Hindari teks di dalam gambar.** Gunakan teks layar hanya jika memang diperlukan dan rencanakan penambahannya saat editing, bukan mengandalkan generator menggambar tulisan panjang dengan benar.
7. **Patuhi kemampuan generator.** Jangan mengarang parameter, rasio, durasi maksimum, atau fitur khusus generator yang belum diketahui.

## Elemen wajib per adegan

Untuk setiap adegan/shot, tentukan sesuai kebutuhan:

- **Kutipan voice:** satu kalimat atau rentang kalimat yang disalin persis dari `naskah-voice.md`.
- **Timing:** perkiraan waktu mulai, selesai, dan durasi shot; sisakan ruang untuk jeda audio.
- **Subjek:** karakter, objek, atau fokus visual utama.
- **Ekspresi:** perubahan ekspresi wajah, arah pandang, dan bahasa tubuh.
- **Aksi/animasi:** kondisi awal, gerakan yang terjadi, tempo, dan kondisi akhir.
- **Suasana:** emosi adegan, atmosfer, dan intensitas.
- **Latar:** lokasi, waktu, cuaca, properti, dan detail lingkungan.
- **Pencahayaan/warna:** sumber cahaya, arah, kelembutan, kontras, serta palet warna.
- **Kamera:** ukuran shot, sudut, komposisi, fokus, dan gerakan kamera.
- **Transisi/kontinuitas:** hubungan visual dengan shot sebelumnya dan sesudahnya.
- **Prompt generator:** prompt gambar/keyframe dan/atau video yang siap disesuaikan dengan alat yang digunakan.
- **Batasan:** hal yang harus tetap konsisten atau tidak boleh muncul; negative prompt hanya jika didukung generator.

Tidak semua adegan membutuhkan semua elemen dengan tingkat detail yang sama. Pilih detail yang membuat hasil visual jelas dan dapat dieksekusi, bukan memperpanjang dokumen tanpa manfaat.

## Alur kerja

1. Baca naskah voice final dan catat urutan kalimat persisnya.
2. Pahami maksud dan emosi setiap kalimat serta fungsi visualnya.
3. Tetapkan panduan karakter, lokasi, gaya animasi, palet warna, dan aturan kontinuitas sebelum menyusun adegan.
4. Pecah narasi menjadi adegan/shot berdasarkan perubahan aksi, lokasi, informasi, atau emosi; jangan otomatis membuat satu shot baru untuk setiap tanda baca.
5. Untuk setiap adegan, salin kutipan voice tanpa perubahan.
6. Rancang ekspresi, aksi, suasana, latar, pencahayaan, komposisi, kamera, dan gerakan animasi.
7. Tulis prompt per klip dengan kondisi awal, urutan gerak, dan kondisi akhir yang mudah dibaca generator.
8. Periksa apakah visual mendukung ucapan dan tidak menampilkan klaim atau kejadian yang tidak berdasar.
9. Cocokkan seluruh kutipan di arahan video dengan file voice; pastikan tidak ada teks voice yang hilang, berubah, atau ditambahkan.
10. Periksa kontinuitas karakter, timing, dan sambungan antarklip.

## Format file arahan-video.md

Gunakan struktur Markdown berikut:

# Arahan Video — [Judul Topik]

## Panduan kontinuitas

- **Karakter:** ciri tetap, pakaian, proporsi, dan identitas.
- **Gaya animasi:** medium, tekstur, tingkat realisme, dan palet.
- **Lokasi/lingkungan:** detail tetap yang relevan.
- **Aturan konsistensi:** hal yang tidak boleh berubah antaradegan.

## Adegan 1 — [fungsi adegan] ([rentang waktu])

**Kutipan voice:** "Salin kalimat persis dari naskah-voice.md."

- **Subjek dan aksi:** ...
- **Ekspresi/bahasa tubuh:** ...
- **Suasana:** ...
- **Latar dan properti:** ...
- **Pencahayaan/warna:** ...
- **Kamera/komposisi:** ...
- **Gerakan animasi:** ...
- **Transisi:** ...
- **Prompt gambar/keyframe:** ...
- **Prompt video:** ...
- **Batasan/negative prompt:** ...

Ulangi struktur sesuai kebutuhan. Jika satu kalimat dipecah menjadi beberapa shot, gunakan kutipan voice yang sama pada setiap shot terkait.

## Sinkronisasi dan pemeriksaan

- Setiap kutipan sama persis dengan sumber voice.
- Semua kalimat voice memiliki cakupan visual yang memadai; jeda tanpa narasi boleh memiliki visual tambahan tanpa membuat dialog baru.
- Tidak ada narasi atau dialog baru yang hanya muncul di file ini.
- Timing visual realistis terhadap durasi ucapan.
- Ekspresi, aksi, suasana, latar, kamera, dan pencahayaan mendukung maksud kalimat.
- Karakter, pakaian, properti, dan gaya tetap konsisten.
- Prompt menjelaskan gerakan yang dapat dilakukan dalam durasi klip.
- Tidak ada detail fakta atau rekonstruksi yang disajikan secara menyesatkan.

## Batas repository

File ini hanya berisi arahan dan prompt berbasis teks. Jangan membuat atau merender media di repository.
