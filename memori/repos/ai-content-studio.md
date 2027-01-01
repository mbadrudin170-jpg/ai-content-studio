# Lokasi aturan dan indeks .agents

> Diperbarui: 2027-01-02 00:02:21 WIB (Asia/Jakarta)

Root `.agents/rules/` hanya memuat `pemuatan_skill.md` dan `skill_index/`; aturan `build_hanya_github_actions.md` dan `integritas_linter.md` yang dirujuk `AGENTS.md` ada di `docs/.agents/rules/code/` karena `docs` adalah git submodule. Kanonik aturan dan skill tetap di `docs/.agents/`, sedangkan root hanya akses.

## Akses skill dan indeks code

Root `.agents/skills/global-code` adalah direktori berisi satu skill (`render-blender-colab`), sedangkan `docs/.agents/skills/code/global-code/` memuat sepuluh skill dan indeks `global-code.md` hanya memuat satu entri, sehingga sembilan skill di folder itu belum terdaftar atau diakses melalui `.agents/skills`; tidak ada direktori maupun indeks `flutter`/`react_expo`. Skill global lain dan `.agents/skills/memori` adalah symlink ke `docs/.agents/skills/global/`, sehingga path indeks `.agents/skills/<nama>/SKILL.md` bisa diikuti. Perubahan isi tetap di submodule `docs`, jadi pembaruan kanonik dan pembuatan symlink perlu ditangani terpisah bila repo diminta di-commit.

## Audit inventaris skill

Audit terakhir: 32 file `SKILL.md` di bawah `.agents/skills` (ikut symlink) dan 32 entri indeks aktif pada `global.md` (15), `global-code.md` (1), `khusus-repo.md` (15), dan `video-production.md` (1), dengan nol path mati dan nol ketidaksesuaian nama setelah koreksi `generate-video`; `referensi-github.md` memuat 129 entri, tetapi hanya tiga yang ada setelah dipetakan ke `referensi_github/` (`ngonten-ai-stickman-studio`, `oraurus-yann`, `ricksclips-style-shorts`), sehingga 126 entri masih mati. `docs/.agents/skills/code/global-code/` memuat sepuluh skill tetapi indeks `global-code.md` hanya satu entri, sembilan skill belum terindeks; ini perlu keputusan terpisah.

## Standar cerita Shorts

Untuk cerita animasi Shorts di repository ini, pengguna menyetujui pendekatan drama kehidupan sehari-hari yang realistis, natural, sederhana, dan tidak alay atau lebay. Penonton diharapkan merasa sedang berada di posisi tokoh utama, bukan hanya menyaksikan drama dari luar. Utamakan tokoh biasa, situasi yang mudah dikenali, konflik dan keputusan yang masuk akal, dialog percakapan sehari-hari, serta emosi yang tampak melalui tindakan dan reaksi wajar; hindari melodrama, tangisan berlebihan, dialog puitis, twist paksa, dan pesan moral yang disampaikan lewat ceramah. Untuk ide playlist cerita, nama playlist yang disepakati adalah "Cerita Kehidupan Sehari-hari".
