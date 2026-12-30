# Gerak Realistis

## Prinsip

- Benda berat mulai dan berhenti lebih lambat.
- Ada ancang-ancang sebelum aksi besar dan sisa gerak sesudahnya.
- Bagian lentur (rambut, kain, daun, tali) menyusul badan utama.
- Gerak alami mengikuti lengkung, bukan garis lurus.
- Tidak semua bagian mulai dan berhenti di frame yang sama.
- Interpolasi linear hanya untuk gerak yang memang konstan (roda, konveyor).

## Pilih cara

| Gerak                     | Cara                                                 |
| ------------------------- | ---------------------------------------------------- |
| Jatuh, tumbukan, tumpukan | rigid body, atau `jatuh()` untuk satu benda          |
| Kain, bendera             | cloth simulation                                     |
| Air, asap, api            | Mantaflow; bake dulu, mahal                          |
| Daun, rumput tertiup      | modifier Wave atau Geometry Nodes dengan fase acak   |
| Manusia berjalan, gestur  | mocap (Mixamo, BVH) di-retarget, bukan keyframe kode |
| Kamera                    | ease in/out, getar halus opsional                    |

## Karakter

- Aset dasar: MPFB2 (MakeHuman) atau model berlisensi yang jelas. Catat lisensinya.
- Kaki menapak tidak boleh meluncur.
- Tambahkan kedipan, gerak mata, dan napas pada close-up.
- Jika aset tidak cukup bagus untuk close-up, ubah framing (siluet, tangan, dari belakang) dan minta persetujuan.

## Cek

- Playblast seluruh Shot, bukan hanya satu frame.
- Periksa frame kontak, sambungan antar Shot, dan objek tembus.
