# Riset dan Sumber — Bagaimana Listrik Dihasilkan

## Status riset

- **Status:** RISET AWAL DAN PUTARAN TAMBAHAN PASCA-DRAF SELESAI; temuan K10 diterapkan pada naskah master revisi.
- **Tanggal pemeriksaan:** 28 Desember 2026 (Asia/Jakarta).
- **Topik:** Prinsip pembangkitan listrik dan penyalurannya melalui jaringan.
- **Metode:** Meninjau ulang draf naskah, kerangka, seluruh riset-sumber.md dan gudang-riset.md; membuka langsung sumber resmi EIA/DOE serta sumber pendidikan fisika/teknik yang relevan; mencocokkan fakta, konteks, batas klaim, dan temuan potensial.
- **Batas cakupan:** Penjelasan prinsip teknologi secara umum. Sumber EIA/DOE yang digunakan merupakan sumber Amerika Serikat; dokumen ini tidak mengklaim menjelaskan bauran pembangkit, standar tegangan, atau konfigurasi jaringan listrik Indonesia.

## Klaim yang digunakan

| ID  | Klaim                                                                                                                  | Status        | Bukti dan batasan                                                                                                                                                                                                                    |
| --- | ---------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| K1  | Generator mengubah bentuk energi menjadi listrik.                                                                      | Terverifikasi | EIA menjelaskan generator sebagai perangkat yang mengubah suatu bentuk energi menjadi listrik. Ini merupakan definisi umum, bukan klaim tentang tipe generator tertentu.                                                             |
| K2  | Pada generator elektromagnetik, gerakan relatif magnet dan kumparan menginduksi listrik.                                  | Terverifikasi | EIA menjelaskan magnet atau kumparan yang bergerak relatif dapat menimbulkan arus; OpenStax menjelaskan induksi pada kumparan ketika fluks magnetik berubah. Naskah membatasi contoh rotor pembawa magnet sebagai salah satu desain, bukan desain universal. |
| K10 | Magnet yang diam relatif terhadap kumparan tidak menginduksi arus; gerakan relatif dapat menimbulkan induksi.             | Terverifikasi | EIA menjelaskan gerakan magnet atau kumparan; OpenStax menyatakan magnet diam relatif terhadap kumparan tidak menginduksi arus. Kalimat digunakan untuk memperjelas bahwa magnet bukan sumber arus mandiri. |
| K3  | Pada pembangkit listrik tenaga uap, panas mengubah air menjadi uap yang memutar turbin; turbin menggerakkan generator. | Terverifikasi | EIA menjelaskan boiler menghasilkan air panas/uap dan uap menggerakkan turbin yang memutar generator. Contoh ini tidak boleh digeneralisasi ke semua pembangkit.                                                                     |
| K4  | Panas untuk menghasilkan uap dapat berasal dari pembakaran bahan bakar atau reaksi nuklir.                             | Terverifikasi | EIA menjelaskan pembakaran bahan bakar pada boiler serta penggunaan bahan bakar nuklir di reaktor untuk menghasilkan uap. Reaksi nuklir tidak boleh divisualisasikan sebagai pembakaran bahan bakar fosil.                           |
| K5  | Turbin hidroelektrik digerakkan oleh air yang bergerak dan turbin angin digerakkan oleh angin.                         | Terverifikasi | EIA menjelaskan gaya air memutar turbin hidroelektrik dan angin menggerakkan rotor turbin angin. Tidak semua sistem air atau angin memiliki desain yang sama.                                                                        |
| K6  | Sel fotovoltaik mengubah cahaya matahari langsung menjadi listrik tanpa mekanisme turbin.                              | Terverifikasi | EIA menyebut sel fotovoltaik sebagai perangkat nonmekanis yang mengubah cahaya matahari langsung menjadi listrik. Jangan menyamakan fotovoltaik dengan pembangkit surya termal.                                                      |
| K7  | Sel fotovoltaik menghasilkan arus searah (DC), lalu inverter mengubahnya menjadi arus bolak-balik (AC).                | Terverifikasi | EIA menyatakan sel PV menghasilkan DC dan inverter mengubahnya menjadi AC; DOE juga menjelaskan fungsi inverter pada integrasi panel surya dengan jaringan.                                                                          |
| K8  | Transformator menaikkan atau menurunkan tegangan pada tahap transmisi dan distribusi.                                  | Terverifikasi | EIA menjelaskan transformator di gardu menaikkan tegangan untuk saluran transmisi jarak jauh dan menurunkannya untuk saluran distribusi. Dokumen ini tidak menetapkan nilai tegangannya untuk Indonesia.                             |

| K14 | Generator listrik menginduksi emf dengan memutar koil dalam medan magnet, berdasarkan hukum Faraday induksi elektromagnetik. | Terverifikasi | OpenStax College Physics 23.5 menjelaskan bahwa generator listrik menginduksi emf dengan memutar koil dalam medan magnet; hukum Faraday menyatakan emf diinduksi ketika medan magnet yang menembus koil berubah. | Ini adalah prinsip umum generator; tidak semua generator memiliki konfigurasi koil yang sama. | S-09, S-10 |
| K15 | Fluks magnetik dipengaruhi oleh kekuatan medan magnet, luas loop, dan orientasi loop terhadap medan; emf sebanding dengan laju perubahan fluks dan jumlah lilitan. | Terverifikasi | OpenStax University Physics Volume 2, 13.1 menjelaskan hukum Faraday: emf diinduksi ketika fluks magnetik berubah, dengan emf sebanding dengan jumlah lilitan dan laju perubahan fluks; fluks dipengaruhi oleh medan magnet, luas loop, dan sudut orientasi. | Ukuran fisik rotor saja tidak cukup untuk memprediksi keluaran generator; geometri dan desain juga berpengaruh. | S-09, S-11 |

## Klaim yang tidak digunakan

- Persentase pembangkitan dari batu bara, gas, nuklir, air, angin, atau surya di Amerika Serikat. Angka semacam itu terikat negara dan tahun, sehingga tidak relevan sebagai gambaran Indonesia.
- Klaim bahwa sebagian sumber energi selalu lebih murah, bersih, efisien, atau dominan daripada sumber lain. Perbandingan tersebut memerlukan data dan konteks tersendiri.
- Angka tegangan transmisi/distribusi, frekuensi jaringan, kapasitas pembangkit, serta jumlah tahap transformasi khusus Indonesia.
- Klaim bahwa semua pembangkit listrik menggunakan turbin atau generator elektromagnetik berputar. Sistem fotovoltaik bekerja tanpa turbin.
- Detail teknis desain spesifik pembangkit, rotor, stator, turbin, atau inverter yang tidak diperlukan untuk penjelasan dasar.

## Sumber yang dibuka langsung

1. **How electricity is generated** — U.S. Energy Information Administration (EIA). URL: https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php. Halaman menyebut pembaruan terakhir 31 Oktober 2023 dengan data yang tersedia pada saat pembaruan. Diakses 27 Desember 2026. Digunakan untuk K1–K5 dan batas perbedaan jenis pembangkit.
2. **Photovoltaics and electricity** — U.S. Energy Information Administration (EIA). URL: https://www.eia.gov/energyexplained/solar/photovoltaics-and-electricity.php. Tanggal pembaruan tidak ditampilkan pada bagian halaman yang diperiksa. Diakses 27 Desember 2026. Digunakan untuk K6–K7.
3. **Delivery to consumers** — U.S. Energy Information Administration (EIA). URL: https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php. Tanggal pembaruan tidak ditampilkan pada bagian halaman yang diperiksa. Diakses 27 Desember 2026. Digunakan untuk K8 dan alur transmisi/distribusi.
4. **PV Cells 101: A Primer on the Solar Photovoltaic Cell** — U.S. Department of Energy (DOE), 3 Desember 2019. URL: https://www.energy.gov/cmei/systems/articles/pv-cells-101-primer-solar-photovoltaic-cell. Diakses 27 Desember 2026. Digunakan sebagai pemeriksaan silang prinsip sel semikonduktor, aliran elektron, dan inverter untuk K6–K7.
5. **Solar Integration: Inverters and Grid Services Basics** — U.S. Department of Energy (DOE). URL: https://www.energy.gov/cmei/systems/solar-integration-inverters-and-grid-services-basics. Tanggal terbit tidak ditampilkan pada halaman yang diperiksa. Diakses 27 Desember 2026. Digunakan sebagai pemeriksaan silang fungsi inverter untuk K7.
6. **Magnets and electricity** — U.S. Energy Information Administration (EIA). URL: https://www.eia.gov/energyexplained/electricity/magnets-and-electricity.php. Tanggal pembaruan tidak ditampilkan pada halaman yang diperiksa. Diakses 28 Desember 2026. Digunakan untuk K9–K10 dan penjelasan konversi energi mekanik melalui gerak relatif magnet/kumparan.
7. **20.3 Electromagnetic Induction** — OpenStax, *Physics* (Rice University). URL: https://openstax.org/books/physics/pages/20-3-electromagnetic-induction. Tanggal publikasi tidak ditampilkan pada bagian halaman yang diperiksa. Diakses 28 Desember 2026. Digunakan untuk K10–K11 dan K13: magnet diam relatif terhadap kumparan, pengaruh kecepatan pada eksperimen sederhana, fluks magnetik, luas loop, orientasi, dan jumlah lilitan.
8. **Chapter 3 Alternating Current Generators — Rotating-Armature Alternators** — Integrated Publishing, memuat NEETS Module 05 — Introduction to Generators and Motors. URL: https://electriciantraining.tpub.com/14177/css/Rotating-Armature-Alternators-64.htm. Tanggal publikasi tidak ditampilkan pada halaman yang diperiksa. Diakses 28 Desember 2026. Digunakan sebagai sumber pelatihan sekunder untuk K12; halaman ini menyebut armature alternator dapat berada pada rotor atau stator.
9. **23.5 Electric Generators — College Physics** — OpenStax (Rice University). URL: https://openstax.org/books/college-physics/pages/23-5-electric-generators. Tanggal publikasi tidak ditampilkan pada halaman yang diperiksa. Diakses 28 Desember 2026. Digunakan untuk K14: generator menginduksi emf dengan memutar koil dalam medan magnet.
10. **23.2 Faraday's Law of Induction: Lenz's Law — College Physics** — OpenStax (Rice University). URL: https://openstax.org/books/college-physics/pages/23-2-faradays-law-of-induction-lenzs-law. Tanggal publikasi tidak ditampilkan pada halaman yang diperiksa. Diakses 28 Desember 2026. Digunakan untuk K14 dan K15: aplikasi induksi elektromagnetik, hukum Faraday, dan Lenz's law.
11. **13.1 Faraday's Law — University Physics Volume 2** — OpenStax (Rice University). URL: https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law. Tanggal publikasi tidak ditampilkan pada halaman yang diperiksa. Diakses 28 Desember 2026. Digunakan untuk K15: emf diinduksi ketika fluks magnetik berubah, sebanding dengan jumlah lilitan dan laju perubahan fluks.

## Catatan metode dan keterbatasan

- Sumber pemerintah EIA/DOE menjadi rujukan utama untuk proses pembangkitan, fotovoltaik, inverter, dan jaringan. OpenStax menjadi rujukan pendidikan fisika untuk hukum Faraday dan batas eksperimen magnet-kumparan; NEETS/Integrated Publishing menjadi rujukan pelatihan sekunder untuk variasi posisi armature. Sumber sekunder tidak menggantikan rujukan prinsip fisika.
- Data statistik yang tercantum pada halaman EIA tidak dipakai dalam naskah karena contoh angkanya khusus Amerika Serikat dan terikat tahun data.
- Tidak ada klaim mengenai komposisi pembangkitan atau rincian jaringan PLN. Tambahkan sumber Indonesia yang sesuai sebelum memasukkan angka atau praktik yang spesifik Indonesia.
- Halaman EIA tentang cara pembangkitan mencantumkan pembaruan terakhir 31 Oktober 2023. Prinsip dasar yang dipakai tidak bergantung pada statistik tahun tersebut; jangan mengambil angka bauran listrik AS sebagai gambaran Indonesia.
- OpenStax menunjukkan fluks magnetik dipengaruhi medan magnet, luas loop, dan orientasi serta emf dipengaruhi jumlah lilitan dan laju perubahan fluks. Karena itu, klaim bahwa ukuran fisik rotor sama sekali tidak berpengaruh tidak dapat disimpulkan dari sumber yang dibuka.
- Halaman eCampusOntario yang dicatat sebelumnya tidak berhasil diakses pada pemeriksaan tambahan ini; pernyataan P-008 dalam gudang-riset.md tidak dipromosikan sebagai fakta terverifikasi baru.

## Hasil putaran riset tambahan setelah draf

Putaran tambahan dilakukan dengan membaca ulang naskah.md, kerangka.md, riset-sumber.md, dan gudang-riset.md. Pertanyaan R-001 dan R-002 ditinjau sebagai bahan pemeriksaan, bukan otomatis dimasukkan ke naskah.

| ID | Klaim/temuan tambahan | Status | Bukti dan batasan |
| --- | --- | --- | --- |
| K9 | Generator elektromagnetik tidak menciptakan energi dari nol; generator mengubah energi gerak/mekanik menjadi energi listrik. | Terverifikasi | EIA menjelaskan generator sebagai perangkat yang mengubah bentuk energi menjadi listrik dan menyebut generator elektromagnetik yang digerakkan energi kinetik/mekanik. Ini merupakan penjelasan konversi energi, bukan klaim bahwa semua jenis pembangkit memakai generator berputar. |
| K10 | Magnet yang diam relatif terhadap kumparan tidak menginduksi arus; gerakan relatif dapat berasal dari magnet atau kumparan yang bergerak. | Terverifikasi | EIA menjelaskan magnet atau kumparan yang bergerak relatif dapat menimbulkan arus. OpenStax 20.3 menyatakan tidak ada arus induksi ketika magnet diam relatif terhadap kumparan. Klaim dibatasi pada induksi elektromagnetik pada konduktor/kumparan, bukan seluruh cara menghasilkan listrik. |
| K11 | Pada eksperimen magnet-kumparan sederhana dengan kondisi lain tetap, gerakan relatif yang lebih cepat meningkatkan besar tegangan induksi; arus pada rangkaian contoh juga meningkat. | Perlu konteks | OpenStax 20.3 menjelaskan hubungan kecepatan gerak relatif dengan besar arus pada contoh magnet-kumparan dan menjelaskan bahwa emf sebanding dengan laju perubahan fluks magnetik. Jangan mengubah ini menjadi klaim universal bahwa menaikkan rpm selalu meningkatkan daya atau jumlah listrik pada semua generator; beban, hambatan, desain, eksitasi, batas mesin, dan pengaturan tegangan ikut berpengaruh. |
| K12 | Rotor adalah bagian yang berputar dan stator bagian yang diam; pada generator elektromagnetik dasar, rotor dapat membawa medan elektromagnet dan stator memuat kumparan. Namun, posisi armature/kumparan yang menerima tegangan tidak sama pada semua alternator. | Terverifikasi | EIA menjelaskan konfigurasi dasar dengan stator berkumparan dan rotor elektromagnetik. NEETS Module 05 menyebut armature pada alternator dapat berada pada rotor atau stator. Karena itu, visual rotor magnet dan stator kumparan harus diperlakukan sebagai satu konfigurasi yang dipilih, bukan gambaran universal setiap generator. |
| K13 | Tegangan induksi bergantung pada laju perubahan fluks magnetik dan jumlah lilitan; fluks magnetik dipengaruhi medan magnet, luas loop, dan orientasi. Ukuran rotor saja tidak cukup untuk memprediksi keluaran generator. | Perlu konteks | Hukum Faraday pada OpenStax 20.3 menyatakan emf sebanding dengan jumlah lilitan dan laju perubahan fluks; fluks dijelaskan melalui medan magnet, luas loop, dan sudut. Ini tidak mendukung klaim mutlak bahwa ukuran rotor tidak berpengaruh sama sekali: geometri/luas dapat memengaruhi fluks dan ukuran mesin berkaitan dengan desain serta kapasitas. Klaim ukuran rotor harus dinilai berdasarkan rancangan generator tertentu. |

### Evaluasi temuan dari gudang-riset.md

- **R-001/P-001 dan P-005:** sejalan dengan K9 dan sudah didukung oleh EIA. Nilai pengayaannya adalah menegaskan bahwa generator mengubah energi, bukan menciptakan energi dari nol.
- **R-001/P-006:** inti rotor berputar dan stator diam benar. Namun, bagian armature pada alternator dapat berada pada rotor atau stator; jangan menggeneralisasi kumparan selalu stator.
- **R-001/P-007/F-006:** bukti lama berupa dua PDF jurnal tidak terbaca penuh dan sebelumnya hanya didukung cuplikan/abstrak. OpenStax menambah dukungan pada prinsip dasar bahwa laju perubahan fluks meningkatkan emf/arus dalam eksperimen sederhana, tetapi tidak membuktikan bahwa semua generator menghasilkan daya lebih besar tanpa batas ketika rpm dinaikkan. Status yang aman tetap **Perlu konteks**.
- **R-001/P-008/F-007:** pernyataan bahwa tegangan tidak bergantung pada ukuran rotor terlalu mutlak. Sumber eCampusOntario yang pernah dicatat tidak berhasil dibuka pada pemeriksaan ini. Hukum Faraday justru memperlihatkan luas loop sebagai salah satu unsur fluks. Kesimpulan yang aman: ukuran rotor saja tidak cukup untuk memprediksi keluaran; bukan berarti dimensi/geometri sama sekali tidak berpengaruh.
- **R-002/P-001–P-005:** klaim bahwa magnet diam relatif terhadap kumparan tidak menginduksi arus, gerakan relatif menimbulkan induksi, dan kecepatan relatif memengaruhi emf/arus didukung oleh EIA dan OpenStax. Batasan tentang kondisi eksperimen sederhana tetap harus dipertahankan.
- Klaim sejarah penemuan induksi pada 1831 merupakan konteks tambahan, tetapi tidak diperlukan untuk menjawab pesan utama naskah ini.
- Materi AC/DC dari R-001/P-003 tidak direkomendasikan untuk naskah saat ini karena tidak dibutuhkan oleh pesan utama dan akan menambah detail desain yang belum diteliti ulang secara khusus.

## Penerapan temuan riset pada naskah

Pengayaan yang sebelumnya diusulkan kini diterapkan pada bagian [REVEAL] dalam `naskah.md`. Bagian ini menjelaskan bahwa magnet bukan sumber arus mandiri dan bahwa gerakan relatif antara magnet dan kumparan memicu induksi elektromagnetik.

Redaksi yang diterapkan:

> Magnetnya sendiri tidak menghasilkan arus. Arus muncul ketika magnet dan kumparan bergerak relatif, sehingga medan magnet yang menembus kumparan berubah.

Kalimat sebelum dan sesudahnya membatasi contoh pada salah satu desain generator: rotor membawa magnet yang berputar di dekat kumparan kawat. Ini tidak menyatakan bahwa semua generator memiliki konfigurasi rotor dan kumparan yang sama.

Bukti utama:
- EIA, **Magnets and electricity** — gerakan magnet di sekitar kawat atau gerakan kumparan di sekitar magnet mendorong elektron dan menghasilkan arus: https://www.eia.gov/energyexplained/electricity/magnets-and-electricity.php
- OpenStax, **20.3 Electromagnetic Induction** — tidak ada arus induksi ketika magnet diam relatif terhadap kumparan; gerakan relatif mengubah fluks magnetik: https://openstax.org/books/physics/pages/20-3-electromagnetic-induction

Batas klaim tetap dijaga: K11 mengenai pengaruh kecepatan, K13 mengenai luas loop/geometri, serta pernyataan ukuran rotor tidak dimasukkan. Penjelasan ini tidak menyatakan bahwa magnet sendiri menghasilkan energi atau bahwa semua generator memakai susunan yang sama.

### Catatan benchmark kategori

Kategori utama tetap **4.5 — Sains dan teknologi terapan**. Benchmark Desalinasi pada standar kanal menunjukkan pola umum yang relevan untuk diuji: masalah/hasil yang mudah dibayangkan, penjelasan mekanisme secara berurutan, dan visual input–proses–output. Namun, folder produksi asli untuk video benchmark ID `FwfGYD9tVWM` tidak ditemukan pada tree repository; karena itu, audit proses naskah, visual, dan audio benchmark belum dapat dilakukan. Statistik benchmark hanya dipakai sebagai konteks, bukan bukti bahwa satu pola tertentu menyebabkan performa tersebut.

## Sinkronisasi

- Naskah master revisi menggunakan K1–K8 dan K10 tanpa angka statistik. K9 serta K11–K13 tetap menjadi batas konteks, bukan klaim yang ditambahkan ke narasi.
- Arahan video wajib menggambarkan generator, turbin, panel fotovoltaik, inverter, transformator, dan jaringan sesuai batas K1–K8.
- Visual pembangkit nuklir harus menunjukkan sumber panas dari reaktor, bukan adegan pembakaran batu bara atau gas.
- Visual panel fotovoltaik tidak boleh memperlihatkan panel memutar turbin.
- Batasan konfigurasi generator: storyboard yang menggunakan rotor elektromagnet dan stator berkumparan harus dipahami sebagai konfigurasi dasar yang dipilih, bukan satu-satunya desain alternator.
- Pengayaan K10 tentang magnet dan gerakan relatif telah diterapkan pada bagian [REVEAL]; konfigurasi rotor pembawa magnet dibatasi sebagai salah satu desain.
- Status audit keselarasan naskah dan arahan visual: BELUM DILAKUKAN. File TTS dan arahan visual perlu diselaraskan ulang dengan naskah revisi sebelum audit akhir.
