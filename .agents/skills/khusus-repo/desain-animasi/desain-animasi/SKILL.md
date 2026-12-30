---
name: desain-animasi
description: Merancang animasi video dari naskah - arahan Scene, Beat, Shot, kamera, gerak, material, cahaya, timing audio, kode Blender, dan cek konflik. Pakai saat diminta membuat, mengembangkan, merevisi, atau memeriksa rancangan animasi.
---

# Desain Animasi

## Pilih mode

| Permintaan                          | Mode    | Baca                                                                                               |
| ----------------------------------- | ------- | -------------------------------------------------------------------------------------------------- |
| Buat rancangan dari naskah atau ide | Rancang | `references/desain-shot.md`, `.agents/skills/khusus-repo/desain-animasi/desain-animasi/templates/` |
| Tambah atau ubah Scene/Beat/Shot    | Revisi  | file arahan terkait                                                                                |
| Cari konflik atau ketidakselarasan  | Cek     | `references/cek-konflik.md`                                                                        |
| Audio TTS sudah ada                 | Timing  | bagian Timing di `references/desain-shot.md`                                                       |
| Buat kode adegan                    | Blender | `references/blender.md`                                                                            |

## Aturan tetap

- Baca naskah, riset, dan arahan yang ada sebelum merancang.
- Kutipan narasi harus verbatim.
- Jangan menambah fakta visual yang tidak didukung narasi atau riset.
- Satu informasi ditulis di satu tempat. Angka ada di `parameter.md`.
- Bedakan keputusan pengguna, contoh, dan asumsi sendiri. Tandai statusnya.
- Keputusan yang mengubah isi cerita atau tampilan utama: tawarkan 2-3 pilihan, tunggu jawaban.
- Detail kecil yang mudah diubah: pilih sendiri, tandai sebagai asumsi.
- Jangan menyebut sesuatu sudah diuji jika belum dirender.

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
