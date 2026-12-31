# Animasi Karakter Manusia

## Tujuan
Panduan teknis untuk menghasilkan animasi manusia 3D yang realistis, ekspresif, dan sesuai konteks setiap konten. Berlaku untuk cerita fiksi, sejarah, edukasi, dokumenter, dan genre lain. Jangan menerapkan gerakan secara mekanis tanpa memahami adegan.

## 1. Analisis Konteks
Sebelum menganimasikan, identifikasi:
- **Adegan dan situasi:** apa yang sedang terjadi dan apa yang perlu dipahami penonton?
- **Karakter:** peran, tujuan, kebiasaan, kondisi fisik, serta hubungan dengan karakter lain.
- **Emosi:** emosi utama, intensitas, pemicu, dan perubahannya sepanjang adegan.
- **Aksi dan dialog:** apa yang dilakukan/diucapkan, kepada siapa, dengan maksud dan intonasi apa?
- **Lingkungan:** ruang, permukaan, benda, hambatan, jarak, dan kondisi sekitar.
- **Kontinuitas:** posisi, pose, arah pandang, benda yang dibawa, dan keadaan karakter dari shot sebelumnya.

Jangan memilih gerakan sebelum unsur yang relevan dipahami. Jika informasi tidak tersedia, gunakan asumsi paling wajar dan jangan mengarang detail cerita yang bertentangan.

## 2. Bahasa Tubuh
Rancang postur dan gerak seluruh tubuh sesuai tujuan serta kondisi karakter:
- Kepala, leher, bahu, torso, pinggul, lengan, tangan, jari, kaki, dan telapak kaki.
- Arah tubuh, pusat gravitasi, distribusi berat, keseimbangan, dan perpindahan tumpuan.
- Gestur, kebiasaan kecil, ketegangan/kelenturan tubuh, serta perubahan postur.
- Anticipation, aksi utama, reaksi, follow-through, overlap, dan settling bila sesuai.

Gerakan yang sama harus memiliki variasi kontekstual. Berjalan santai, berjalan karena takut, berjalan kelelahan, dan berjalan terburu-buru tidak boleh memakai pola yang identik.

## 3. Ekspresi Wajah dan Tatapan
Sesuaikan mata, alis, kelopak, pipi, rahang, dan mulut dengan emosi serta dialog. Atur arah pandang, fokus perhatian, kedipan, jeda, dan perubahan ekspresi secara bertahap. Hindari ekspresi berlebihan, tatapan kosong, atau ekspresi yang tidak berubah sepanjang adegan. Ekspresi tidak boleh menjadi stereotip tunggal untuk suatu emosi.

## 4. Aktivitas dan Interaksi
Pilih serta adaptasikan gerak sesuai aktivitas: berjalan, berlari, duduk, berdiri, bekerja, makan, berbicara, mengambil/membawa benda, atau aktivitas lain yang diperlukan adegan.
- Pastikan tindakan memiliki tujuan, urutan, kontak, dan hasil yang terbaca.
- Perhitungkan ukuran, posisi, berat, pegangan, dan respons benda.
- Untuk interaksi antarkarakter, atur jarak, orientasi tubuh, giliran bicara, perhatian, respons, dan kontak fisik.
- Karakter yang mendengarkan tetap hidup melalui reaksi kecil yang relevan, bukan bergerak terus-menerus.
- Jaga hubungan spasial dan kontinuitas antarshot.

## 5. Mekanika dan Fisika Tubuh
Jaga anatomi, rentang gerak sendi, keseimbangan, gravitasi, momentum, inersia, akselerasi/deselerasi, serta respons terhadap kontak. Pastikan kaki menapak dan tidak meluncur tanpa sebab; tangan benar-benar mencapai dan menggenggam objek; tubuh merespons beban, benturan, dorongan, dan perubahan tumpuan secara masuk akal. Tambahkan secondary motion pada bagian yang relevan, bukan sebagai gerakan dekoratif. Hindari penetrasi mesh dan gerak yang melanggar batas rig/anatomi.

## 6. Eksekusi Animasi di Blender
- Periksa rig, bone, kontrol wajah, batas deformasi, skala, orientasi, dan kemampuan karakter yang benar-benar tersedia. Jangan mengasumsikan nama atau struktur bone.
- Gunakan blocking pose kunci terlebih dahulu, lalu perhalus timing, spacing, kurva, transisi, dan detail.
- Gunakan keyframe, constraint, driver, atau prosedur sesuai kebutuhan dan kemampuan rig.
- Bangun gerakan dari pose dan prinsip gerak yang dapat digunakan ulang, tetapi sesuaikan parameter serta transisinya dengan konteks; jangan memaksakan klip/pola generik.
- Sinkronkan gerak mulut dengan audio/dialog bila tersedia; selaraskan gestur, ekspresi, tatapan, dan jeda dengan makna serta intonasi.
- Pertahankan identitas visual, proporsi, pakaian, material, dan karakteristik rig sepanjang produksi.
- Jangan menambahkan kompleksitas rig atau simulasi yang tidak diperlukan oleh hasil visual.

## 7. Timing dan Kualitas Gerak
Atur timing dan spacing untuk menunjukkan bobot, tenaga, usia/kondisi fisik, urgensi, dan emosi. Gunakan anticipation, easing, overlap, follow-through, serta jeda hanya saat mendukung aksi. Hindari gerakan seragam, terlalu halus hingga kehilangan bobot, terlalu cepat, tersentak tanpa sebab, berulang, atau terus aktif tanpa motivasi. Gerakan kecil harus mendukung aksi utama, bukan mengalihkan perhatian.

## 8. Evaluasi Realisme
Periksa hasil pada pose awal, pose ekstrem, titik kontak, transisi, dan akhir gerak:
- Apakah aksi terbaca dan sesuai konteks, tujuan, serta emosi?
- Apakah postur, gestur, ekspresi, dan tatapan saling mendukung?
- Apakah keseimbangan, tumpuan kaki, kontak tangan, beban, dan momentum masuk akal?
- Apakah interaksi dengan karakter, objek, dan lingkungan meyakinkan?
- Apakah timing, transisi, dan kontinuitas antarklip/shot terjaga?
- Apakah ada foot sliding, penetrasi mesh, popping, jitter, pose patah, atau gerakan repetitif?
- Apakah gerakan tetap terbaca dari kamera dan durasi shot yang digunakan?

Perbaiki penyebab utama terlebih dahulu; jangan menutupi kesalahan gerak dengan kamera atau efek.

## Aturan Wajib
1. Pahami konteks sebelum menentukan animasi.
2. Jangan gunakan satu pola gerak untuk semua situasi.
3. Tubuh, wajah, tatapan, dialog, dan tindakan harus konsisten.
4. Setiap gerakan harus memiliki motivasi dan konsekuensi yang masuk akal.
5. Sesuaikan gerakan dengan karakter, lingkungan, properti, dan kemampuan rig aktual.
6. Utamakan gerakan yang alami dan terbaca, bukan banyaknya gerakan.
7. Jaga kontinuitas karakter dan ruang antarshot.
8. Evaluasi hasil animasi secara visual; keberhasilan skrip bukan bukti bahwa gerak sudah realistis.
