# Skill: Mencari Informasi di Web

## Deskripsi

Skill ini berisi instruksi bagi AI untuk mencari informasi di situs web publik menggunakan alat yang tersedia di lingkungan ini. Skill ini mengidentifikasi alat-alat yang dapat digunakan, alat yang tidak tersedia, dan cara penggunaan yang benar.

## Alat yang Tersedia

### 1. `webfetch`

Fungsi: Mengambil konten dari halaman web publik dalam format teks, markdown, atau HTML.

Parameter:
- `url` (string, wajib): URL halaman web yang akan diambil (harus HTTPS publik).
- `format` (string, opsional): Format output — `"text"`, `"markdown"`, atau `"html"`. Default: `"markdown"`.
- `timeout` (number, opsional): Waktu tunggu maksimum dalam detik (maksimum 120).

Contoh pemanggilan:
```
webfetch({ url: "https://detik.com", format: "markdown" })
```

Catatan:
- Hanya bisa mengakses situs web publik dengan HTTPS.
- Tidak bisa mengakses halaman lokal, localhost, atau situs yang memerlukan login/authentikasi.
- Beberapa situs (misalnya Google Search) mungkin memblokir akses otomatis.

### 2. `search` (via Code Mode / `execute`)

Fungsi: Mencari alat-alat yang tersedia dalam katalog tools Code Mode.

Parameter:
- `query` (string): Kata kunci pencarian alat.
- `namespace` (string, opsional): Namespace alat untuk difilter.
- `limit` (number, opsional): Jumlah hasil maksimum.

Contoh pemanggilan (di dalam `execute`):
```
await tools.search({ query: "browser", limit: 10 })
```

Catatan: Ini digunakan untuk menemukan nama alat yang tersedia, bukan untuk mengambil konten web langsung.

## Alat yang TIDAK Tersedia (di lingkungan ini)

Berikut alat browser yang terdapat dalam katalog namun **tidak dapat digunakan** karena Playwright Chromium tidak terpasang:

- `browser_open` — gagal dengan pesan: "A compatible Playwright Chromium browser was not found."
- `browser_snapshot` — tidak tersedia (tergantung Chromium).
- `browser_click` — tidak tersedia (tergantung Chromium).
- `browser_type` — tidak tersedia (tergantung Chromium).
- `browser_press` — tidak tersedia.
- `browser_scroll` — tidak tersedia.
- `browser_select` — tidak tersedia.
- `browser_check` — tidak tersedia.
- `browser_uncheck` — tidak tersedia.
- `browser_drag_to` — tidak tersedia.
- `browser_hover` — tidak tersedia.
- `browser_keyboard` — tidak tersedia.
- `browser_mouse` — tidak tersedia.
- `browser_touchscreen` — tidak tersedia.

Jika Anda memerlukan alat browser, aktifkan Chromium melalui **Kilo Settings > Experimental > Use System Chrome**, atau pasang Playwright Chromium terlebih dahulu.

## Alur Kerja Pencarian Web (Direkomendasikan)

Karena alat browser tidak tersedia, gunakan alur berikut:

1. **Tentukan URL target** — Kumpulkan URL situs web publik yang relevan dengan topik yang dicari.
2. **Ambil konten dengan `webfetch`** — Gunakan `webfetch` dengan format `"markdown"` untuk mendapatkan isi halaman yang mudah dibaca.
3. **Baca hasil** — Analisis konten yang diperoleh untuk mencari informasi yang diperlukan.
4. **Jika diperlukan detail lebih lanjut** — Panggil `webfetch` lagi pada URL halaman detail atau artikel terkait yang ditemukan dalam hasil awal.
5. **Sajikan hasil dalam Bahasa Indonesia** — Ringkas informasi yang ditemukan, sertakan sumber URL, dan catatan jika informasi tidak ditemukan.

Contoh alur:
```
webfetch({ url: "https://finance.detik.com/", format: "markdown" })
// baca hasil, cari artikel yang relevan
webfetch({ url: "https://finance.detik.com/berita-ekonomi-bisnis/d-xxxxxx/judul-artikel", format: "markdown" })
```

## Aturan Penggunaan

- Semua komunikasi dan hasil pencarian harus dalam **Bahasa Indonesia**.
- Jangan mencoba login, autentikasi, atau mengakses halaman yang memerlukan kredensial.
- Jangan melakukan tindakan destruktif di situs web (hapus, ubah data, submit form, dll.).
- Sertakan sumber URL dalam setiap hasil pencarian yang diberikan kepada pengguna.
- Jika halaman tidak dapat diakses atau diblokir, laporkan kepada pengguna dengan jelas.
- Gunakan `/tmp/kilo2` untuk menyimpan file sementara jika diperlukan, hindari direktori temp generik lainnya.

## Contoh Output yang Diharapkan

```
Hasil Pencarian: [Topik]

Sumber: https://contoh.com/halaman

Ringkasan:
- Poin penting 1...
- Poin penting 2...

Catatan: Informasi terakhir diperbarui pada [tanggal].
```

## File Terkait

- `.kilo2/commands/mencari_info_web.md` — Perintah terkait pencarian web (jika ada).
- `AGENTS.md` — Instruksi global repositori (semua komunikasi dalam Bahasa Indonesia).