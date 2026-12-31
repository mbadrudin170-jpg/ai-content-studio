# Lokasi aturan dan indeks .agents

> Diperbarui: 2026-12-31 21:57:00 WIB (Asia/Jakarta)

Root `.agents/rules/` hanya memuat `pemuatan_skill.md` dan `skill_index/`; aturan `build_hanya_github_actions.md` dan `integritas_linter.md` yang dirujuk `AGENTS.md` ada di `docs/.agents/rules/code/` karena `docs` adalah git submodule. Kanonik aturan dan skill tetap di `docs/.agents/`, sedangkan root hanya akses.

## Akses skill dan indeks code

Root `.agents/skills/global-code`, `.agents/skills/flutter`, dan `.agents/skills/react_expo` serta root `.agents/rules/skill_index/global-code.md`, `flutter.md`, dan `react_expo.md` dibuat sebagai symlink ke `docs/.agents/`; path ini membuat entri indeks `.agents/skills/<scope>/...` bisa diikuti. Perubahan isi tetap di submodule `docs`, jadi pembaruan kanonik dan pembuatan symlink perlu ditangani terpisah bila repo diminta di-commit.

## Audit inventaris skill

Audit terakhir menemukan 53 skill dan 53 entri indeks dengan nol ketidaksesuaian setelah menambahkan 10 entri `global-code` dan 1 entri `panduan-eslint`, menyamakan deskripsi `audio-voice-over`, `expo-modules-native-integration`, `musik-artwork`, `setup-tabs-expo-router`, `setup-tema-expo`, `penanganan-data-null-expo`, `scrollview-layout`, `proguard-r8-android`, `ux-engineering-expo`, `sqlite-expo`, dan `supabase-expo` dengan frontmatter, serta menyesuaikan nama `arahan-video` dan `naskah`.

## Standar cerita Shorts

Untuk cerita animasi Shorts di repository ini, pengguna menyetujui pendekatan drama kehidupan sehari-hari yang realistis, natural, sederhana, dan tidak alay atau lebay. Penonton diharapkan merasa sedang berada di posisi tokoh utama, bukan hanya menyaksikan drama dari luar. Utamakan tokoh biasa, situasi yang mudah dikenali, konflik dan keputusan yang masuk akal, dialog percakapan sehari-hari, serta emosi yang tampak melalui tindakan dan reaksi wajar; hindari melodrama, tangisan berlebihan, dialog puitis, twist paksa, dan pesan moral yang disampaikan lewat ceramah. Untuk ide playlist cerita, nama playlist yang disepakati adalah "Cerita Kehidupan Sehari-hari".
