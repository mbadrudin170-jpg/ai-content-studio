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

## Sinkronisasi naskah, caption, dan gerak

- `naskah-voice.md` tetap sumber kebenaran teks. Caption tidak boleh menambah, mengubah, atau meringkas isi naskah.
- Satu caption tampil sebagai satu baris, maksimal 4 kata. Jangan menampilkan dua baris sekaligus atau kalimat panjang dalam satu cue.
- Pecah kalimat panjang menjadi beberapa caption berurutan. Setiap caption punya waktu mulai–selesai sendiri.
- Kata dalam satu caption muncul bersamaan, bukan satu per satu. Data timing per kata boleh dipakai untuk memicu gerakan, tetapi tampilannya digabung per baris.
- Bila naskah disimpan sebagai teks satu blok, gunakan baris untuk batas adegan/kutipan dan `|` untuk batas frasa. Pecah frasa menjadi kata, lalu kelompokkan kata menjadi caption singkat.
- Simpan data timing agar bisa dicari frasa/kata dan mengambil waktu mulai. Jangan menghubungkan gerakan hanya dengan nomor baris.
- Caption ditampilkan singkat dengan penekanan kata kunci; gerakan boleh dipicu pada kata kunci tersebut, tetapi tidak boleh menambah narasi.
- Posisi caption tidak terlalu bawah: letakkan di area tengah sekitar 50–65% dari tinggi frame (dari atas), dengan jarak aman dari tepi bawah dan tombol/UI platform. Hindari menaruhnya di sepertiga bawah frame, dan pakai posisi yang konsisten untuk seluruh video.
- Contoh pola generik (bukan helper proyek; sesuaikan dengan renderer dan durasi audio final):

```python
MAX_KATA = 4

# Setiap entri CAP: (waktu_mulai, waktu_selesai, teks_caption)
C = "masuk ke rumah yang sunyi\nbuka pintu dan masuk"
T = [0.0, 2.0]
CAP = []

for i, line in enumerate(C.split("\n")):
    line_start = T[i]
    line_end = T[i + 1] - 0.2 if i + 1 < len(T) else line_start + 5.0
    kata = line.split()
    for j in range(0, len(kata), MAX_KATA):
        bagian = kata[j:j + MAX_KATA]
        mulai = line_start + (line_end - line_start) * j / len(kata)
        selesai = line_start + (line_end - line_start) * (j + len(bagian)) / len(kata)
        CAP.append((mulai, selesai, " ".join(bagian)))
```

- Pencarian caption sederhana:

```python
def waktu_mulai(teks):
    for mulai, selesai, caption in CAP:
        if teks in caption:
            return mulai
    return 0.0
```

- Contoh ini hanya ilustrasi pola; waktu final mengikuti audio dan harus diuji pada renderer yang dipakai. Caption tetap ditambahkan saat editing agar keterbacaannya terjaga.

## Batas tanggung jawab

- `arahan-video.md` adalah sumber utama untuk isi dan urutan adegan serta seluruh arahan visual.
- `arahan-animasi.md` hanya menjelaskan prinsip, perilaku gerak, dan sinkronisasi dengan narasi yang perlu diperhatikan.
- Jika ada perbedaan, ikuti `arahan-video.md`; jangan membuat adegan, prompt, atau gerakan kamera baru dari dokumen ini.
- Keyframe dan hasil animasi belum dibuat hanya dengan adanya dokumen arahan ini.
