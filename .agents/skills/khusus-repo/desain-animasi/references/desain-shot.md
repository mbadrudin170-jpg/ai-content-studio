# Panduan Desain Shot

## Untuk tiap Beat

- Satu fokus utama. Tentukan apa yang dilihat penonton lebih dulu.
- Gerakan harus menjelaskan sesuatu. Jika tidak, kamera diam.
- Tulis kondisi awal, perubahan, dan kondisi akhir.
- Tulis juga apa yang belum boleh diperlihatkan.

## Video vertikal pendek

- Frame pertama sudah berisi aksi dan objek utama.
- Objek penting di tengah, jauhkan dari tepi atas dan bawah yang tertutup antarmuka.
- Detail harus terbaca di layar ponsel.

## Pilihan kamera

| Kebutuhan                     | Pilihan   |
| ----------------------------- | --------- |
| Mengenalkan tempat            | wide      |
| Mendekati hal penting         | push-in   |
| Melihat isi wadah atau lubang | top-down  |
| Menunjukkan bagian dalam      | cutaway   |
| Mengikuti aliran atau benda   | tracking  |
| Membandingkan dua hal         | match cut |

## Cek hitungan kamera

Untuk rasio 9:16, sensor vertikal 36 mm:

- lebar frame pada jarak d = d x 20,25 / lensa(mm)
- jarak minimum agar objek selebar D muat = D x lensa / 20,25
- beri ruang tepi minimal 15%
- kamera di bawah tinggi mulut wadah tidak bisa melihat lubangnya
- di Blender set `sensor_fit = 'VERTICAL'` dan `sensor_height = 36` agar rumus ini berlaku

## Timing

- Durasi mengikuti audio final. Sebelum ada, tandai semua durasi sebagai sementara.
- Ukur awal dan akhir tiap frasa, catat di `status.md`.
- frame = detik x FPS
- Jeda hanya disisipkan di batas frasa, narasi tidak dipotong atau dipercepat.
- Ambience dan musik di jalur terpisah agar tetap berjalan saat narasi jeda.
- Jika gerakan tidak muat, sederhanakan gerakan atau usulkan jeda.
