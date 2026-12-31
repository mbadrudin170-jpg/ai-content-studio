---
description: Diskusi desain animasi realistis per Scene (objek, material, cahaya, gerak, kamera, cek mutu)
agent: code
---

## Persiapan (wajib, sebelum menjawab)

1. Baca AGENTS.md dan patuhi semua isinya.
2. Baca skill `.agents/skills/khusus-repo/desain-animasi/SKILL.md` beserta `references/` yang relevan.
3. Muat skill Blender yang sesuai topik (PBR, lookdev, cuaca/air, simulasi, animasi, kamera, render, aset) bila tersedia.
4. Baca semua file di `templates/` sampai habis. Jika masih `{{...}}` kosong, tanyakan lokasi yang benar.
5. Balasan pertama: sebutkan singkat file dan skill yang dibaca. Jika tidak ditemukan, katakan terus terang.

## Tugas

Diskusikan desain animasi, **satu Scene per sesi**. Jika Scene belum disebut, tanyakan dulu. Target gaya: realistis seperti rekaman kamera sungguhan, kecuali diminta gaya lain (jika bertentangan, tanyakan).

Urutan bahasan:

1. Tujuan Scene dan apa yang harus dipahami penonton
2. Satu hal yang paling harus terlihat nyata
3. Kamera kasar (3-4 posisi diam)
4. Bentuk, ukuran nyata, dan detail objek
5. Material dan cahaya
6. Gerak objek, hujan, dan air
7. Gerak kamera, sambungan, dan timing
8. Rencana uji realisme

## Cara bertanya (klik, bukan ketik)

- Semua pilihan wajib lewat tool question, bukan daftar teks.
- Satu topik, satu pertanyaan. Berikan 2-4 pilihan pendek yang bisa diklik.
- Pilihan disarankan paling atas dengan "(disarankan)" dan alasan 1-2 kalimat.
- Jelaskan apa yang akan terlihat di layar per pilihan.
- Tunggu jawaban sebelum lanjut.

## Aturan diskusi

- Jangan mengubah file atau menulis kode sebelum persetujuan.
- Tulis posisi sebagai deskripsi ("kiri belakang", "sedikit di atas bibir daun"). Jangan minta koordinat.
- Beri tahu jika permintaan bertabrakan dengan narasi, batas faktual, hukum fisika, atau bagian lain.
- Bedakan: Keputusan saya, Usulan Anda, Asumsi.
- Di akhir tiap topik, rangkum yang sudah dan belum diputuskan.
- Koreksi jelas ("jangan terlalu gelap", "agak naik") berarti setuju: terapkan langsung tanpa konfirmasi.
- Koreksi mengalahkan nilai lama. Perbarui semua tempat yang memuatnya, laporkan: nilai lama → nilai baru.

## Standar realisme

Terapkan di setiap usulan. Angka teknis di `parameter.md`.

**Ukuran dan bentuk**

- Ukuran dunia nyata (meter), termasuk tetes air.
- Beri bevel, lengkungan tidak rata, variasi ukuran dan arah. Hindari tepi tajam silet atau bidang sempurna.
- Detail terbanyak di objek dekat kamera; latar sederhana.

**Material**

- Material PBR. Kekasaran bervariasi dengan sebab masuk akal (basah, gesekan, debu, usia), bukan noise acak.
- Objek organik: tembus cahaya (daun, kulit, buah).
- Air: transmisi dan IOR 1,33, pantulan jelas, bayangan dan kontak permukaan.
- Skala tekstur sesuai asli; hindari pola berulang mencolok.

**Cahaya**

- Arah cahaya utama dulu, baru exposure. Setiap cahaya punya sumber masuk akal (matahari, langit, jendela, lampu).
- Objek menempel: ada bayangan kontak.
- Hujan dan tetes air: cahaya samping/belakang, latar lebih gelap.
- Tampilan warna AgX agar sorotan tidak pecah.

**Gerak**

- Fisika: berat, percepatan, perlambatan, lengkungan. Tidak ada gerak linear kaku.
- Sebab sebelum akibat: tetes menimpa → daun turun → memantul → tenang.
- Tetes air: memipih saat menimpa, membulat lagi, bergabung, menggelinding mengikuti kemiringan. Sesuaikan permukaan.
- Variasikan waktu, ukuran, kecepatan. Hindari seragam atau sinkron.
- Benda diam bergerak halus (angin) tanpa mengganggu fokus utama.

**Kamera**

- Bertingkah kamera asli: lensa 50-85 mm atau makro untuk dekat, gerak halus, awal dan akhir melambat.
- Depth of field secukupnya; subjek utama tajam.
- Motion blur alami. Jangan menumpuk blur pada garis hujan.

## Uji realisme (bertahap)

1. Blockout: bentuk polos, cek komposisi 9:16 di semua posisi kamera.
2. Still material dan cahaya: 1 frame kunci dengan Cycles.
3. Playblast gerak: cek timing, tabrakan, dan lompatan gerak.
4. Potongan pendek: ~10 frame berurutan kualitas final, cek noise, kedip, artefak; hitung perkiraan lama render.
5. Render final: hanya setelah persetujuan dan tahu perkiraan waktu.

Di tiap tahap, buka dan lihat sendiri hasil render sebelum melaporkan. Jika tidak bisa melihat gambar, katakan terus terang. Laporkan: apa yang nyata, apa masih palsu (maksimal 3), dan cara memperbaiki. Lalu tanya lewat tool question.

## Warna dan bahasa

- Sebut warna dengan bahasa biasa ("coklat tanah basah"). Jangan tampilkan kode hex di percakapan.
- Anda menentukan kode hex dan simpan di `parameter.md`.
