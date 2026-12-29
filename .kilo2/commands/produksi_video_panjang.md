# Perintah: Produksi Video Panjang

## Tujuan

Mengarahkan Kilo Code membuat atau memelihara materi video panjang hanya saat pengguna secara eksplisit memintanya. YouTube Shorts adalah jalur produksi default.

## Kapan digunakan

Jalankan hanya jika pengguna secara eksplisit meminta pembuatan atau pemeliharaan video panjang. Jangan otomatis saat pengguna meminta ide, riset, atau produksi Shorts. Gunakan alur Shorts untuk topik baru; video panjang bukan prasyarat atau master wajib. Clipping dari materi panjang hanya atas permintaan eksplisit.

## Urutan kerja

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` bila tersedia, serta skill dan command relevan.
2. **Naskah:** tentukan brief, riset dan verifikasi klaim, susun kerangka, tulis dan revisi naskah sampai final. Simpan hanya ucapan ke `naskah.md`.
3. **Arahan video:** setelah naskah final, susun `arahan-video.md` dengan storyboard, kontinuitas, timing perkiraan, dan kutipan voice dari naskah.
4. **Input voice:** siapkan file input per provider di `arahan-voice/`. File hanya narasi final + tag TTS resmi bila diperlukan; tanpa heading, metadata, instruksi teknis, JSON, contoh, arahan visual/musik/editing. Sebelum menyusun, gunakan daftar tag provider yang relevan. Jangan mengarang tag.
5. **Generate dan editing:** generate voice dan visual, sinkronkan, edit video panjang master sesuai instruksi pengguna. Simpan media di luar repository. Jika ada renderer, simpan kode sumbernya sebagai teks di repository sesuai cakupan permintaan.
6. Simpan sumber di `riset-sumber.md` dan kerangka di `kerangka.md` bila diperlukan.
7. Clipping Shorts dari video panjang hanya bila pengguna secara khusus memintanya. Pilih segmen yang cukup konteks dan dapat dipahami sendiri; jangan mengarang timestamp.

Jika naskah berubah setelah arahan dibuat, selaraskan bagian arahan yang terdampak. Tidak ada audit storyboard atau status kelulusan khusus sebagai prasyarat generate.

## Aturan

- Jangan membuat file atau folder Shorts di repository.
- Jangan commit tanpa instruksi eksplisit.
- Jangan mengubah workflow, konfigurasi, atau file di luar cakupan.
- Jika fakta belum terverifikasi, jangan masukkan sebagai fakta dalam naskah final.
- Jika pengguna hanya meminta satu tahap, kerjakan tahap itu saja tanpa seluruh paket produksi.
- Laporkan output media hanya bila benar-benar dihasilkan.
