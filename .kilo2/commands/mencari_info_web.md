# Perintah: Mencari Informasi di Website

File ini berisi instruksi untuk AI dalam mencari informasi di situs web menggunakan alat browser.

## Tujuan

Mengumpulkan informasi dari situs web publik untuk mendukung pembuatan naskah video, riset topik, atau verifikasi fakta.

## Langkah Pencarian

1. **Buka halaman web**  
   Gunakan `browser_open` untuk membuka URL yang relevan dengan topik yang dicari.

2. **Lihat isi halaman**  
   Gunakan `browser_snapshot` untuk melihat struktur dan konten halaman yang dibuka.

3. **Klik elemen yang relevan**  
   Gunakan `browser_click` untuk menavigasi ke halaman lain, membuka artikel, atau menampilkan informasi lebih lanjut.

4. **Ketik pada form pencarian**  
   Gunakan `browser_type` untuk memasukkan kata kunci ke dalam kotak pencarian situs web.

5. **Ambil konten halaman**  
   Gunakan `webfetch` untuk mengambil isi halaman dalam format teks, markdown, atau HTML.

## Contoh Alur Kerja

```
browser_open(url: "https://contoh.com/topik")
browser_snapshot()
browser_click(target: "tombol baca selengkapnya")
webfetch(url: "https://contoh.com/topik/detail", format: "markdown")
```

## Aturan

- Hanya buka situs web publik dengan HTTPS. Jangan buka halaman lokal atau privasi.
- Jangan melakukan autentikasi, login, atau upload file melalui browser.
- Jangan melakukan tindakan destruktif (hapus, ubah data, dll.) di situs web.
- Semua hasil pencarian harus disampaikan dalam Bahasa Indonesia.
- Sertakan sumber URL dalam setiap hasil pencarian yang diberikan kepada pengguna.

## Output yang Diharapkan

- Ringkasan informasi yang ditemukan dalam Bahasa Indonesia.
- Sumber URL yang diacu.
- Catatan jika informasi tidak ditemukan atau halaman tidak dapat diakses.