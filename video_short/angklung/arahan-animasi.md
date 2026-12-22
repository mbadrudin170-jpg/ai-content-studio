# Arahan Animasi — Angklung

Dokumen ini hanya melengkapi `arahan-video.md`. Semua deskripsi adegan, storyboard, kamera, transisi, komposisi, dan prompt generator tetap mengacu pada `arahan-video.md`. Jangan menyalin atau mengulang detail tersebut di sini.

## Prinsip gerakan

- Gerakan harus halus, sederhana, dan memiliki bobot; hindari gerakan patah, berlebihan, atau objek berubah bentuk.
- Satu klip cukup memiliki satu gerakan utama. Gerakan pendukung dibuat minimal.
- Awali dan akhiri gerakan dengan easing agar tidak terasa mendadak.
- Sisakan jeda ketika objek sudah mencapai posisi akhir.
- Pertahankan bentuk, ukuran, jumlah tabung, bahan, dan warna angklung pada seluruh frame.
- Jangan menambahkan aksi atau detail budaya/sejarah yang tidak ditetapkan dalam `arahan-video.md`.

## Gerakan objek utama

**Angklung**
- Goyangkan rangka secara terkontrol ke kiri dan kanan.
- Tabung bambu mengikuti gerakan rangka dengan sedikit keterlambatan dan getaran yang cepat mereda.
- Rangka, simpul, dan tabung harus tetap utuh serta memiliki proporsi yang sama.

**Tangan dan pemain**
- Tangan menggenggam bagian rangka secara konsisten; jari tidak boleh menembus atau berubah jumlah.
- Gerakan tangan menjadi sumber gerak angklung. Hindari angklung bergerak sendiri tanpa sebab.
- Untuk kelompok, gerakan pemain mengikuti urutan atau koordinasi yang sudah ditentukan dalam arahan video.

**Lingkungan**
- Daun dan padi cukup bergerak perlahan seperti tertiup angin ringan.
- Gerakan objek latar tidak boleh mengalihkan perhatian dari aksi utama.

## Pola teknis gerakan

Contoh fungsi matematis berikut hanya referensi untuk gerak angklung yang berosilasi dan getaran tabung yang mereda. Sesuaikan dengan renderer atau generator yang benar-benar digunakan; jangan menganggap proyek sudah memiliki helper ini.

```python
import math


def sudut_goyang_angklung(waktu, frekuensi=2.0, amplitudo=0.10):
    return amplitudo * math.sin(2.0 * math.pi * frekuensi * waktu)


def getaran_tabung(waktu, waktu_mulai, durasi=0.45):
    progres = (waktu - waktu_mulai) / durasi
    if not 0.0 <= progres <= 1.0:
        return 0.0

    redaman = 1.0 - progres
    return redaman * math.sin(2.0 * math.pi * 9.0 * progres)
```

Jika menggunakan Python Cairo, periksa helper gambar, titik pivot, sistem koordinat, dan pengaturan waktu pada renderer sebelum mengintegrasikan fungsi. Potongan ini bukan skrip renderer lengkap dan belum diuji pada proyek.

## Batas tanggung jawab

- `arahan-video.md` adalah sumber utama untuk isi dan urutan adegan serta seluruh arahan visual.
- `arahan-animasi.md` hanya menjelaskan prinsip dan perilaku gerak yang perlu diperhatikan.
- Jika ada perbedaan, ikuti `arahan-video.md`; jangan membuat adegan, prompt, atau gerakan kamera baru dari dokumen ini.
- Keyframe dan hasil animasi belum dibuat hanya dengan adanya dokumen arahan ini.
