# Catatan Revisi — Bagaimana Listrik Dihasilkan

## Revisi 28 Desember 2026 — Penyederhanaan untuk audiens awam

### Masukan dan masalah

- Pengguna ingin naskah dapat dipahami penonton awam, bukan hanya orang yang sudah mengenal istilah kelistrikan.
- Versi sebelumnya memakai istilah seperti rotor, kumparan, medan magnet, bergerak relatif, arus searah/bolak-balik, inverter, dan transformator tanpa penjelasan yang cukup.
- Penjelasan teknis harus tetap benar, tetapi istilah diperkenalkan saat dibutuhkan dan langsung diterangkan dengan kata sehari-hari.

### Perubahan yang diterapkan

- Menjelaskan turbin melalui bilah yang didorong aliran uap, serta menjelaskan poros sebagai batang penghubung turbin dan generator.
- Mengganti istilah kumparan menjadi gulungan kawat dan menerangkan bahwa kawat dililit berkali-kali.
- Menjelaskan medan magnet sebagai pengaruh magnet di sekitarnya.
- Menjelaskan bahwa listrik muncul ketika posisi magnet dan gulungan berubah satu sama lain; perubahan medan magnet yang melewati gulungan menghasilkan listrik. Konfigurasi magnet berputar tetap dibatasi sebagai salah satu jenis generator.
- Menjelaskan arus searah sebagai listrik yang mengalir satu arah dan arus bolak-balik sebagai arus yang arah alirannya berubah-ubah.
- Menjelaskan transformator berdasarkan fungsinya mengubah tegangan.
- Menyelaraskan kerangka, TTS AI Studio, TTS ElevenLabs, dan kutipan storyboard. Arahan visual diarahkan ke footage dokumenter dan diagram sederhana, bukan animasi 3D kompleks.

### Pemeriksaan dan hasil

- Naskah master berisi 227 kata narasi, tidak termasuk label segmen.
- Teks TTS ElevenLabs dan gabungan bagian Text AI Studio sama persis dengan naskah master setelah label fungsi dipisahkan.
- Kerangka memuat urutan penjelasan dan estimasi durasi sekitar 90–100 detik.
- Kutipan storyboard diselaraskan dengan narasi terbaru; prompt footage/keyframe per adegan masih belum lengkap sehingga T07 tetap GAGAL.
- Riset yang sudah ada mendukung klaim teknis yang dipertahankan; tidak ada klaim faktual baru yang memerlukan penambahan sumber.
- Belum ada audio yang digenerate/didengarkan dan belum ada visual/video yang digenerate atau diperiksa.

### Evaluasi yang belum tersedia

- Tingkat pemahaman nyata belum diuji kepada penonton awam.
- Kelancaran TTS dan durasi aktual belum diverifikasi melalui audio.
- Keterbacaan visual dan kecocokan footage belum dapat dinilai sebelum aset tersedia.

## Revisi 28 Desember 2026 — Memperjelas alur pembangkit listrik tenaga air

### Masukan dan masalah

- Pengguna menyetujui pengayaan pada bagian [RE-HOOK] agar proses pembangkit listrik tenaga air tidak berhenti pada turbin yang berputar.
- Redaksi sebelumnya menyebut air memutar turbin, tetapi belum menyatakan bahwa putaran turbin diteruskan untuk menggerakkan generator.

### Perubahan yang diterapkan

- Mengganti kalimat “Air yang mengalir bisa memutar turbin di pembangkit listrik tenaga air.” menjadi: “Air yang mengalir memutar turbin di pembangkit listrik tenaga air. Putaran turbin itu kemudian menggerakkan generator untuk menghasilkan listrik.”
- Menyelaraskan redaksi pada naskah, kerangka, kedua input TTS, kutipan adegan storyboard, dan teks caption.

### Dasar dan batas fakta

- Riset K5 pada `riset-sumber.md` berstatus terverifikasi: gaya air memutar turbin hidroelektrik; putaran turbin menggerakkan generator untuk menghasilkan listrik.
- Redaksi menjelaskan hubungan sebab-akibat umum dan tidak mengklaim semua pembangkit air memakai desain turbin atau konfigurasi mekanis yang sama.

### Pemeriksaan

- Naskah master, kedua input TTS, kerangka, storyboard, dan caption diselaraskan.
- Riset-sumber.md dan gudang-riset.md tidak diubah karena klaim sudah tercakup oleh K5.
- Caption dihitung ulang dari seluruh narasi, termasuk segmen penutup; setiap unit berisi maksimal empat kata.

## Revisi 28 Desember 2026 — Audit akhir dan penghapusan penutup berulang

### Temuan audit

- Segmen [PENUTUP] mengulang gagasan [PAYOFF-UTAMA] bahwa berbagai sumber energi menghasilkan listrik yang digunakan setiap hari.
- Kalimat penutup tidak menambahkan fakta atau perspektif baru, sehingga memperpanjang akhir tanpa memperkuat pesan.
- Teks TTS sebelumnya masih memuat hook/penutup versi lama; storyboard memiliki adegan penutup kedelapan yang tidak lagi diperlukan.

### Keputusan dan perubahan

- Atas persetujuan pengguna, segmen [PENUTUP] dihapus. Video berakhir pada [PAYOFF-UTAMA].
- Naskah final menjadi tujuh segmen. Kerangka, Google AI Studio, ElevenLabs, storyboard, arahan animasi/audio, metadata, dan caption diperbarui agar mengikuti narasi final.
- Storyboard dan arahan animasi kini memiliki tujuh adegan. Adegan payoff menjadi adegan akhir; tidak ada adegan refleksi tambahan.
- Gaya visual yang sebelumnya berupa placeholder diisi dengan arahan dokumenter natural dan diagram 2D sederhana.
- Caption dibuat ulang dari naskah final, maksimal empat kata per unit, tanpa timestamp.

### Pemeriksaan

- Jumlah narasi final: 241 kata.
- Jumlah unit caption: 61; seluruh unit maksimal empat kata.
- Gabungan tujuh bagian Text AI Studio dan narasi ElevenLabs cocok persis dengan naskah master setelah tag delivery diabaikan.
- Ketujuh kutipan voice storyboard cocok dengan segmen terkait pada naskah master.
- Arahan gerak/audio mengikuti tujuh adegan dan tidak lagi memiliki instruksi adegan kedelapan.
- K5 di riset-sumber.md tetap mendukung penjelasan bahwa putaran turbin air menggerakkan generator; tidak ada klaim baru sehingga file riset tidak diubah.
- Timestamp caption, durasi audio aktual, dan sinkronisasi media belum diperiksa karena audio/video belum dibuat.

### Status

- T04, T06, T07, T08, dan T16 selesai untuk dokumen dan keputusan tertulis.
- Penyelesaian ini tidak menyatakan audio/video sudah digenerate, didengar, ditonton, atau siap dipublikasikan.

## Revisi 31 Desember 2026 — Turbin angin di laut lepas pantai

### Masukan dan masalah

- Pengguna meminta turbin angin ditempatkan di laut lepas pantai.

### Perubahan yang diterapkan

- Mengubah kalimat [RE-HOOK] terakhir menjadi: "Turbin angin juga bisa dipasang di tengah laut, memanfaatkan angin lepas pantai untuk menghasilkan listrik."
- Memperbarui arahan animasi scene-04: turbin angin di tengah laut, bilah berputar karena angin lepas pantai; kata kunci pencarian gambar ditambah detail laut.
- Menambahkan detail ladang turbin: beberapa turbin angin berjejer di tengah laut.
- Menambahkan detail langit cerah biru siang hari di atas laut.
- Menambahkan detail bayangan: turbin yang tidak tersorot matahari diberi sedikit hitam.

### Dasar dan batas fakta

- Riset belum diverifikasi untuk klaim spesifik turbin angin lepas pantai; klaim faktual baru perlu verifikasi via verifikasi-fakta-dan-sumber sebelum final.
