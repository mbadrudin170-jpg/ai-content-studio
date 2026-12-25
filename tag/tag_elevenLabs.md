# Tag Audio — ElevenLabs (Audio Tags v4)

Panduan daftar tag dan cara penggunaan untuk model TTS Eleven v4. Sumber: https://elevenlabs.io/blog/elevenlabs-audio-tags-list

## Apa itu Audio Tags?

Audio Tags adalah cue bahasa alami yang ditulis di dalam tanda kurung siku `[...]` dan ditempatkan inline dalam naskah. Eleven v4 membacanya sebagai arahan performa yang mengubah cara pengucapan kata/frasa berikutnya.

## Cara penggunaan

- Tempatkan tag sebelum kata yang dipengaruhi: `"[shouts] I can't believe you said that to me"` → seluruh baris diteriakkan.
- Emosi berkelanjutan (carry forward): setelah tag, emosi berlanjut hingga tag berikutnya. Contoh: `"[proud] I've been cooking for over a decade. I know how to boil an egg. [startled] What's that burning smell?"`
- Kombinasikan tag: pisahkan dengan koma dalam satu kurung siku, mis. `[whispering, playful]`.
- Pasangkan dengan tanda baca: tag mengatur mood/delivery, tanda baca (elipsis, dash, kapital) mengatur pacing/prosodi.

## Daftar Audio Tags

### Emosi (Emotion)

High energy: `[excited]`, `[playful]`, `[amazed]`, `[powerful]`, `[proud]`, `[optimistic]`, `[startled]`

Heated: `[mad]`, `[aggressive]`, `[bitter]`, `[critical]`, `[repelled]`

Tense: `[anxious]`, `[stressed]`, `[scared]`, `[threatened]`, `[vulnerable]`, `[confused]`, `[busy]`

Low energy: `[tired]`, `[bored]`, `[distant]`, `[despair]`, `[let down]`

Calm & reflective: `[peaceful]`, `[content]`, `[curious]`, `[thoughtful]`, `[trusting]`

Contoh lain (natural language): `[jittery]`, `[intrigued]`, `[smug]`, `[puzzled]`, `[disgusted]`, `[frazzled]`, `[hopeful]`, `[nervous]`, `[triumphant]`, `[mischievous]`.

### Delivery & volume

`[whispers]`, `[shouts]`, `[softly]`, `[quietly]`, `[low, threatening]`, `[hushed]`, `[barely audible]`, `[booming]`, `[disbelief]`.

### Pacing

`[slowly]`, `[rushed]`, `[pause]`, `[drawn out]`, `[snappy]`, `[long pause]`, `[speedy]`, `[slightly pause]`.

### Reaksi manusia (Human-like reactions)

`[laughs]`, `[sighs]`, `[gasps]`, `[clears throat]`, `[crying]`, `[starts crying]`, `[gulp]`.

### Aksen & karakter (Accent & character)

`[British accent]`, `[French accent]`, `[Australian accent]`, `[Irish accent]`, `[pirate voice]`.

### Efek suara (Sound effects)

`[thunder rumbling]`, `[footsteps]`, `[door creaking]`, `[clapping]`, `[owl hooting]`, `[twig snapping]`, `[many footsteps]`, `[zipper opening]`, `[dog barking]`.

### Tag lama (dari daftar awal)

Emotion: `[weak]`, `[angry]`, `[bored]`, `[menacing]`, `[playful]`, `[tired]`, `[excited]`

Vocalizations: `[clears throat]`, `[coughing]`, `[chuckling]`, `[sighing]`, `[sniffling]`, `[yawning]`, `[laughing]`, `[sharp exhale]`, `[scoffing]`, `[humming]`, `[panting]`, `[gasping]`

Delivery: `[whispering]`, `[singing]`, `[slowly]`, `[softly]`, `[pause]`, `[voice breaking]`

Character: `[sleepy drowsy voice]`, `[witch voice]`, `[drunken voice]`

Sound effects: `[keyboard typing]`, `[echoing]`, `[knocking on door]`, `[bell ringing]`, `[phone ringing]`, `[dog barking]`, `[crowd cheering]`, `[applause]`, `[rain falling]`, `[drum roll]`, `[heartbeat]`, `[engine starting]`

## Menulis tag sendiri (natural language)

Tag tidak terbatas pada daftar tetap; bisa ditulis bebas dalam bahasa alami:

- Kombinasikan emosi & kualitas: `[tense, cautious]`, `[whispering, fearful]`
- Jelaskan cara: `[like a sports commentator, speeding up]`
- Jelaskan situasi: `[out of breath after running up the stairs]`
- Jelaskan karakter: `[a tired detective who has heard it all before]`
- Jelaskan perubahan: `[starting calm, then losing patience]`
- Jelaskan gaya: `[hushed and reverent, like a nature documentary narrator]`

## Tips memilih Audio Tags

- Dengarkan dulu: putar emosi di emotion wheel untuk mendengar interpretasi v4, lalu pilih yang paling dekat.
- Ganti tag sebelum menulis ulang baris: jika delivery meleset, coba emosi tetangga (mis. `[let down]` alih-alih `[despair]`).
- Gunakan satu tag per klausa: tag kontras pada kata yang sama dapat memburamkan performa. Tambahkan tag baru di titik perubahan emosi.
- Beri konteks scene lengkap: v4 performa lebih baik dengan konteks. Window hingga 10.000 karakter per generasi.
- Mulai dari preset, lalu spesifik: jika `[nervous]` mendekati tapi belum tepat, tulis yang kurang: `[nervous, trying to sound confident]`.
- Eksperimen di TTS app adalah cara terbaik mempelajari.

## Catatan

- Audio Tags bekerja via ElevenAPI pada Eleven v4, Eleven v4 Turbo, dan Eleven v3.
- Tidak ada daftar definitif; tag kreatif apa pun yang masuk akal akan dicoba model.
- Jika tag terbaca sebagai teks (bukan arahan), periksa format kurung siku dan penempatan.
  path: /home/thefarmercompanyba/video_short/tag/tag_elevenLabs.md
