# SOUND REPORT: Ricks Clips vs our rejected catseyes v1

What we measured: all 14 Rick Shorts at mix level, and 7 of them split into voice and music+SFX with demucs htdemucs:
0m6G8pDtzNs, 7xS87iActkU, GM9UKnZ6JFw, HxqtHI62otM, Mz72MuPgnGY, PL-Yro2meY4 and QlDPMzGmYac.
Our rejected mix (`catseyes/renders/v1_preview_share.mp4`) was measured two ways:

1. The same demucs split as Rick's, so the numbers compare directly.
2. True stems, re-rendered from `assemble.py` with the exact same gains and sidechain.

Demucs notes: the GPU (MPS) run fails ("Output channels > 65536 not supported"), even with `PYTORCH_ENABLE_MPS_FALLBACK=1`. It works on CPU at about 3 minutes per Short. The other 7 Ricks were left unsplit to save time.

How accurate demucs is, checked on our mix where we know the true stems:

- It reads the voice about 1.6 dB too high.
- Where the bed is music only, it reads the bed 2–3 dB too low.
- Where the bed is noisy (rain, cars), it reads the bed up to 10 dB too low.

So Rick's real bed-under-voice gap is probably about 17–20 dB, not the measured 20.5 dB. A cross-check that does not use demucs agrees: in every split Short, Rick's mix integrated loudness equals the voice-only loudness within 0.2 dB. That is only possible if the bed sits at least about 15 dB under the voice.

Files:

- Scripts in `study/tools/sound/`:
  - `run_demucs.sh`: the separation run.
  - `our_stems.py`: re-renders our true stems.
  - `our_cues.py`: level of each of our SFX cues.
  - `analyze.py`: per-Short stem metrics.
  - `mix_all.py`: metrics for all 14 mixes, plus the PNG.
  - `stereo.py`: stereo width.
  - `mix_recipe.py`: the recipe below, runnable.
- Outputs in `study/sound/`:
  - `metrics.json` and `mix_metrics.json`.
  - `ours_cues.json`: every SFX cue with its dB relative to the voice.
  - `*.curves.json`: loudness every 0.1 s.
  - `loudness_curves.png`.
  - `spec_bed_*.png`: spectrograms of the bed.
  - `recipe_test.wav`: our same VO, music and SFX re-mixed with the recipe.

Units: LUFS is loudness (−14 LUFS is the platform target). "Momentary" loudness uses a 0.4 s window and "short-term" uses 3 s.

---

## Headline

**Rick's mix is simply "a loud, steady, compressed voice with everything else about 20 dB below it."**

- Voice: −14.1 to −14.4 LUFS (−15.8 in PL-Yro).
- Music and SFX bed: −29 to −34.5 LUFS integrated, sitting about 35 LUFS momentary under speech.
- No word in any of the 7 split Shorts is covered. At most 1 word per Short has the bed louder than the voice.

**Ours is the opposite: the bed is louder than the voice.**

- True stems before the final `loudnorm`: voice −19.7 LUFS, bed −16.7 LUFS.
- In the final file that becomes about −17.9 for the voice and −14.9 for the bed.
- 70 of our 202 words (35%) have the music+SFX bed louder than the voice.
- 84 words have it within 3 dB of the voice.

The music is not the problem. Our score sits at −35.6 LUFS, which is fine. **The SFX are the problem.** ElevenLabs SFX come out of the generator hot, at −4 to −8 LUFS momentary. We gave them fixed offsets of −3 to −16 dB without measuring them. So cars, sirens, pops and the rain start land **4 to 14 dB above the voice**.

---

## 1. Voice vs bed

Rick figures are for the 7 split Shorts.

| metric                                          | Rick (range, mean)                                         | Ours, demucs               | Ours, true stems           |
| ----------------------------------------------- | ---------------------------------------------------------- | -------------------------- | -------------------------- |
| Mix integrated                                  | −14.0…−15.6 over all 14 (mean −14.27)                      | −14.7                      | —                          |
| Voice integrated                                | −14.1…−15.8 (mean −14.4)                                   | −16.3                      | −17.9 (final)              |
| Bed (music+SFX) integrated                      | −28.9…−34.5 (mean −31.4)                                   | −16.7                      | −14.9 (final)              |
| Voice momentary during speech, p10–p90          | about −17 to −12 (5.0 dB spread)                           | −24 to −13 (11 dB)         | −27.6 to −16.5 (11 dB)     |
| Bed momentary during speech, median             | −34.1 to −36.7                                             | −36.7                      | −26.6 (final)              |
| **Bed under voice during speech, median**       | **19.0–22.3 dB (mean 20.5; probably about 18 in reality)** | 17.0                       | **6.2**                    |
| Bed under voice, p10 (the worst 10% of moments) | 14.8 dB                                                    | −5.6 (bed 5.6 dB **over**) | −9.6 (bed 9.6 dB **over**) |
| Words with bed ≥ voice                          | 0–1 per Short                                              | 37                         | 70                         |
| Bed short-term spread (p90−p10)                 | 4.6–12.9 dB                                                | 23.8                       | 16.7                       |
| Mix short-term spread (p90−p10)                 | 2.0 dB mean (all 14)                                       | 3.8                        | —                          |

- **Ducking.** Rick has essentially no gaps to duck into: 0–1 pauses of 0.3 s or more per Short. Gap-vs-speech bed level is −4.4 to +4.3 dB, so there is no systematic ducking. **The bed is a constant pad about 20 dB down and never moves.**
- **Ours does duck, but in the wrong direction.** In our 19 pauses the bed jumps up (gap median −24.3 vs −28.4 under speech). That is because we parked SFX in the gaps, and they spill into the next words.
- **Gaps.** When Rick does have a gap, it is filled by the same quiet music. There is no sudden swell.

## 2. SFX

- **Rate.** Rick: 1.9–14.9 hits per minute, mean 10.7 (Mz72 is almost music only). Ours: 17.8 per minute from 52 cues, many of them overlapping.
- **Level relative to the voice** (each event's peak momentary loudness minus the voice at that moment):
  - Rick: median −10.3 to −16.6 dB, mean **−13.9 dB**.
  - Rick's loudest hits are −2 to −7 dB under the voice, and only on story-literal sounds that the script names. Examples:
    - QlD 16.5 and 17.3 s: hammer "beats the bottom".
    - PL 2.2 and 33.7 s: "balls smash", "the crash".
    - GM9 11.3, 32.8 and 49.4 s: "bell starts ringing", "that ring".
    - Hxq 25.2 and 27.9 s.
  - Ours: median **+2.8 dB above** the voice on true stems.
- **Types in Rick's bed spectrogram** (`spec_bed_0m6G8pDtzNs.png`): short vertical transients (whooshes and impacts), and an opening hit at 0.7–2.2 s in 6 of the 7 split Shorts. There are almost no broadband sustained noises.
- **Ambience.** Rick has no audible ambience (rain, wind, crowd) above the music in any split Short. The bed's top end (> 5 kHz) is dark throughout.
- **Our rain section, 30–38 s** (true stems), where the bed is louder than the voice:
  - `rain_start` 30.02 s: **+1.6 dB** over the voice.
  - `car_pass_wet` 31.80, 34.08 and 35.64 s: **+4 to +5 dB** over the voice, 2.5 s each.
  - `rain_loop` 31.6 s: an 8 s broadband wash at 1–10 kHz, right in the consonant band.
  - `sad_trombone` 36.94 s: +2.6 dB.
  - 2-second windows: bed − voice = −0.8, **+5.5**, +0.7, **+5.6** dB.
  - This is exactly the reviewer's "the rain is so loud I cannot hear the voiceover".
- **Do SFX ever cover a word?** Rick: no (0–1 words per Short). Ours: 70 words.

## 3. Music

- **One track, start to end.** Chroma similarity of every 5 s block to the first block is 0.86–0.99 across all 7, so it is the same harmony throughout. Tempo is 99–123 BPM and steady.
- **Style.** Plucky, staccato, mallet- and pizzicato-like notes at 400 Hz–3 kHz, with a soft rhythmic low end (see the spectrogram). It is light "curious explainer" underscore with no big swells.
- **Story beats.** The music does not change at beats. Rick only uses 0.3–0.4 s micro-dropouts at a pivot:
  - 0m6 50.3 s: "You see, Japanese law…".
  - PL 30.6 s: "Normally, you…".
  - PL 16.8 s: "the noise".
  - Hxq 12.9 s and QlD 56.2 s.
  - At most 0–2 per Short.
- **Stingers.** There are no standalone stingers. In 5 of the 7, the bed rises 8–15 dB in the last ~1 s: a closing swell or hit at −6 to −10 dB under the voice that overlaps the final words (7xS, Hxq, QlD, Mz7, 0m6).
- **Intro and outro.** There is no intro. The voice starts at 0.06–0.14 s, the music is already playing, and frame 1 is at full level (first 0.5 s RMS is −13 to −19 dBFS). There is no outro (see section 6).
- **Ours.** Also one score, but with 5–6 composed section changes (14.3, 30.1, 37.9, 47.0, 51.8 and 62.3 s). The level is fine at −35.6 LUFS. It is mono.

## 4. Voice

|                                     | Rick (7 split)                          | Ours (v2.mp3)             |
| ----------------------------------- | --------------------------------------- | ------------------------- |
| Spectral centroid                   | 771–1251 Hz (mean 951)                  | **676 Hz** (dull)         |
| 2–5 kHz vs 250 Hz–2 kHz             | −14.0 dB                                | −16.3 dB                  |
| 10–16 kHz air vs body               | −17 to −22 dB                           | **−23.6 dB**              |
| < 80 Hz vs body                     | −5 to −9 dB (not high-passed)           | −14.5 dB                  |
| Crest factor in words               | 14.0–15.0 dB                            | 18.3 dB                   |
| 10 ms RMS spread in words (p95−p10) | 17–22 dB                                | 32 dB                     |
| Momentary spread during speech      | about 5 dB                              | 11 dB                     |
| Pace                                | **199–245 wpm, mean 221 (all 14)**      | 181 wpm                   |
| Pauses ≥ 0.3 s                      | **0–1 per Short (mean 0.36)**           | **19** (about 0.4 s each) |
| Median inter-word gap               | 60 ms                                   | 80 ms                     |
| F0 median / spread                  | about 200 Hz, 4.9–5.6 semitones         | 131 Hz, 4.0 semitones     |
| Stereo (side vs mid)                | voice −34 to −36 dB (dead centre, mono) | mono                      |

- **Processing.**
  - Heavy leveling: about 5 dB momentary spread, crest about 14 dB. That suggests a compressor plus limiter, or a very consistent TTS.
  - Brighter and more present than ours.
  - Sibilance is moderate (5–9 kHz is −14 to −16 dB), so a light de-esser at most.
  - Bone dry. There is no measurable stereo reverb (side −35 dB), and the absence of pauses leaves no tails to measure.
- **Pace.** Rick's VO is breath-edited or sped up, with almost no pauses. F0 around 200 Hz is high for a narrator, which suggests an energetic pitched-up delivery or a time-compressed voice.
- **Character voices.**
  - words.json shows `speaker_0` only in all 14 Shorts, so there is no second voice.
  - Quoted lines are mostly the narrator with slight inflection: +1.2 to +1.7 semitones (0m6, GM9, Mz72), with a timbre centroid ratio of 1.06–1.17.
  - One real character voice: 7xS quotes are +7.8 semitones.
  - Ours: quotes are +9 semitones (a character voice) with the same timbre.

## 5. Loudness shape

`sound/loudness_curves.png` has two panels:

- **Top:** short-term loudness every 0.5 s for Rick 0m6G8, TRUkQ1 and i4hYq vs ours.
- **Bottom:** voice vs bed stems for Rick 0m6G8 vs ours.

What the curves show:

- **Rick sits on a flat line**: short-term standard deviation 0.5–1.1 dB, p90−p10 2.0 dB, LRA 1.8.
- **Ours swings** (σ 1.5, p90−p10 3.8). After about 30 s it sags to −17 to −19 LUFS short-term.
  - The cause: single-pass `loudnorm` in dynamic mode turned the **whole** mix down whenever the SFX spiked (30–60 s). So the voice itself drops 3–5 dB in the second half.
  - The bed curve crosses the voice at 31–37, 40–43, 46–48, 52–54 and 58–60 s.

## 6. Ending

- **Rick** cuts hard: audio ends 0.05–0.30 s after the last word (mean 0.14 s over all 14).
  - The last second is still at full level (RMS −15 to −20 dBFS), with a closing swell or hit in the bed.
  - There is no fade and no outro music. This seamless cut helps the Short loop.
- **Ours**: 0.42–0.49 s of tail.
  - The voice fades in level from 64 s on.
  - `final_pop` at 66.39 s is **+10 dB over the voice**.
  - A 0.15 s fade-out follows; the last second's RMS is −25 dBFS, a deflated ending.

---

## 7. Mixing recipe (ffmpeg)

This is implemented and tested in `study/tools/sound/mix_recipe.py`:

```
python3 mix_recipe.py vo.mp3 music.mp3 cues.json out.wav [--stems DIR]
```

Each cue in `cues.json` is `{"file", "t", "cls": "hit|foley|amb|stinger"}`. **Every level is set from measured loudness, never a blind dB offset.**

| Stem                                                         | Target                                                                                                                              |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Voice                                                        | **−14 LUFS integrated**, momentary p10–p90 within about 5 dB                                                                        |
| Music                                                        | **18 LU under the voice** (−32 LUFS integrated), constant                                                                           |
| SFX "hit" (whoosh, impact, pop on a word)                    | peak momentary **voice −10** (about −24 LUFS M)                                                                                     |
| SFX "foley" under speech (cars, laughs, meows, engines)      | peak **voice −14**                                                                                                                  |
| SFX "stinger" (only in a gap ≥ 0.4 s or after the last word) | peak **voice −6**                                                                                                                   |
| Ambience (rain, wind, crowd, siren)                          | peak **voice −24** (≤ −38 LUFS M under speech, never above −30), HPF 150 Hz, LPF 7 kHz, 0.6 s fade-in, **max 4–5 s**, then fade out |
| Hard rule                                                    | nothing in the bed may come within 6 dB of the voice while a word is sounding                                                       |
| Master                                                       | −14 LUFS integrated, true peak ≤ −1.5 dBTP, LRA ≤ 3                                                                                 |

The filter chains:

```
# VOICE
highpass=f=80:poles=2,
equalizer=f=300:t=q:w=1:g=-2,            # de-mud
equalizer=f=3500:t=q:w=1.2:g=1.5,        # presence (ours is 2 dB darker than Rick)
highshelf=f=10000:g=3,                   # air (ours is 4-6 dB darker)
deesser=i=0.4:m=0.5:f=0.5,
acompressor=threshold=-24dB:ratio=3:attack=5:release=80:makeup=4dB:knee=4,
acompressor=threshold=-12dB:ratio=6:attack=1:release=40:knee=2,   # 2-stage leveling
volume=<-14 - measured_I>dB              # linear gain to -14 LUFS (measure with ebur128)

# MUSIC
volume=<(-14-18) - measured_I>dB, equalizer=f=3000:t=q:w=1:g=-3,
[music][voice_key]sidechaincompress=threshold=0.05:ratio=2.5:attack=30:release=400:knee=4
                                         # 2-3 dB breathing; Rick does not duck harder

# EACH SFX
volume=<(-14 - under[cls]) - measured_peak_M>dB, equalizer=f=3000:t=q:w=1:g=-3 (hit/foley),
adelay=<ms>:all=1        (+ for amb: highpass=150,lowpass=7000,afade in 0.6 s, trim 5 s, afade out 1 s)

# BUS
[vo][mus][sfx]amix=inputs=3:normalize=0,alimiter=limit=0.84:attack=5:release=50:level=false,
atrim=0:<last_word_end+0.15>        # Rick-style hard end; no fade longer than 0.15 s
-> measure -> volume=<-14 - I>dB,alimiter=limit=0.84 -> -ar 48000 -ac 2
```

**Do not use single-pass `loudnorm`** (dynamic mode). It pumped our whole mix down whenever an SFX spiked. Use linear gain from a measurement plus a limiter, or two-pass `loudnorm ... linear=true`. Output **48 kHz stereo**: ours is 96 kHz mono, while Rick has a mono voice over a stereo bed (side −6 to −13 dB).

**Verified.** The recipe was run on our exact catseyes VO, score and 52 cues and measured with the same tools. Ours v1 vs the recipe:

|                             | Ours v1 | Recipe      | Rick    |
| --------------------------- | ------- | ----------- | ------- |
| Voice                       | −17.9   | −14.0 LUFS  |         |
| Bed under voice, median     | 6.2     | 20.2 dB     | 19–22   |
| Words covered (bed ≥ voice) | 70      | 0           |         |
| Words within 3 dB           | 84      | 1           |         |
| Voice momentary p10–p90     | 11 dB   | −17.3/−12.0 | −17/−12 |
| SFX vs voice, median        | +2.8    | −12.2 dB    | −13.9   |
| LRA                         | —       | 2.1         | 1.8     |
| True peak                   | —       | −1.3 dBTP   |         |
| Voice centroid              | 676     | 957 Hz      | 951     |

The recipe matches or beats every Rick number.

Edit-side rules (not mixing):

- Tighten the VO to Rick's pace: 210–230 wpm and inter-word gaps of 60 ms or less. Keep exactly one deliberate 0.35–0.5 s pause before the punchline (see section 9).
- Re-time the captions after any VO edit.

## 8. What was wrong in our mix (timestamps in the final render)

1. **The bed is louder than the voice overall**: bed −14.9 vs voice −17.9 LUFS. Rick's bed is about 20 dB under.
2. **SFX gains were blind offsets on hot ElevenLabs files.** Cues above the voice (true stems, dB over the voice at that moment):
   - cat_meow 11.46 s: +6.0
   - brakes 14.24 s: +5.4
   - lorry_pass 25.0 s: +2.1
   - squish_pop 27.66 s: +7.2
   - squish_pop 28.80 s: +14.0
   - cheer 29.40 s: +9.6
   - **rain_start 30.02 s: +1.6**
   - **car_pass_wet 31.80, 34.08, 35.64 s: +4 to +5**
   - sad_trombone 36.94 s: +2.6
   - squish_pop 36.76 s: +9.6
   - **siren 39.48 s: +6.1 for 4 s** (bed −12.6 vs voice −21.2 at 40–42 s)
   - tape_rip 43.56 s: +2.8
   - **skid_ditch 45.30 s: +11.3**
   - **wonder 47.24 s: +7.8 for 3 s**
   - ray_zing 52.35 s: +8.6
   - ray_zing 52.85 s: +6.5
   - squish_pop 56.10 s: +8.0
   - **water_wipe 58.72 s: +14.0**
   - cat_glow 59.20 s: +6.0
   - lorry_pass 64.60 s: +4.6
   - final_pop 66.39 s: +10.0
3. **Rain section, 30–38 s**: rain_start, an 8 s rain_loop broadband wash and three wet car passes stacked. The bed is 0.7–5.6 dB over the voice for 8 s, and the words "comes" (30.7 s) and "blind" (37.0 s) are buried.
4. **The opposite problem at 0–3 s**: the five hammer_tinks are 27–38 dB under the voice, so they are inaudible. The first 3 s bed is −44 LUFS, so there is effectively no opening hit (Rick: a hit at 0.7–2 s, −8 to −15 dB under the voice).
5. **Dynamic `loudnorm` pumping**: from 30 s on, the voice sags 3–5 dB (short-term −15 to −19/−20) because the limiter and normalizer reacted to SFX spikes.
6. **Unleveled VO**: momentary spread 11 dB vs Rick's 5. Quiet words such as "up." (29.4 s), "Britain." (41.6 s), "ditches." (46.2 s) and "road," (47.9 s) are the ones that get buried.
7. **Dull voice**: centroid 676 Hz vs Rick's 951; air −23.6 vs −17 to −22 dB.
8. **19 pauses of about 0.4 s at 181 wpm.** Every pause was then filled with an SFX that rides into the next word ("sometimes too loud").
9. **Ending, 64.6–67.4 s**: the voice fades, then lorry_pass +4.6 and final_pop +10 over the voice, then a 0.15 s fade to silence. The last second is 6–10 dB quieter than Rick's.
10. **Mono 96 kHz master.** There is no stereo width for the bed, which would otherwise separate it from the centred voice.

## 9. Where Rick is weak and how we beat him

1. **Static bed with no dynamics at story beats.** Every Short is one loop (chroma 0.86–0.99), and the beat changes are 0.3 s micro-dips at most. Examples: 0m6 50.3 s "You see, Japanese law…" and 7xS 28–31 s, where the music doesn't react.
   **Upgrade:** 3 music states (setup / twist / payoff) cut on the beat; a 0.4 s full music drop right before the punchline, then re-enter with a hit at voice −6.
2. **No breathing room for punchlines.** There are 0–1 pauses of 0.3 s or more per Short. The payoff line is rushed and then cut 0.05–0.3 s later. Examples:
   - 7xS 64.2 s: "right as a train rolls onto it", end at 65.2 s.
   - QlD 61.9 s: "hits the bottom of that perfect circle".

   **Upgrade:** keep Rick's 220 wpm everywhere except one 0.35–0.5 s beat before the payoff, with a stinger in that gap, then the hard loop cut.

3. **Thin world sound.** Mz72 has 1.9 SFX per minute and 7xS has 8.3, with none in long stretches (7xS 2.8–23.8 s: 21 s with no SFX; Hxq 56–64 s).
   **Upgrade:** 12–18 SFX per minute under the rules above, so every visual action has a sound, but always 10+ dB under the voice.
4. **No ambience or place.** Rick never uses room tone, rain or crowd.
   **Upgrade:** short ambience swells (≤ 5 s, voice −24, HPF/LPF) at scene changes only. This gives place without masking. It's the thing we tried to do, done at the right level.
5. **Quotes don't sound like characters.** speaker_0 only, quotes +1.2 to +1.7 semitones (0m6, GM9, Mz72): "Your new job is nothing" reads as narration.
   **Upgrade:** a distinct ElevenLabs voice (or +4–6 semitones plus a band-pass "phone/radio" or a slight room) for every quoted line. Keep it at the same −14 LUFS.
6. **Muddy low end.** Rick's voice keeps −5 to −9 dB below 80 Hz (not high-passed). Phone speakers turn that into boom and it eats limiter headroom.
   **Upgrade:** HPF at 80 Hz plus a −2 dB cut at 300 Hz. This gives a cleaner, louder-sounding voice at the same LUFS.
7. **Inconsistent delivery level across uploads.** PL-Yro is −15.6 LUFS / −2.9 dBTP and VKsF is −15.1 / −3.3, so they sound quieter than the feed.
   **Upgrade:** a fixed −14.0 LUFS, −1.5 dBTP master on every upload (the recipe enforces it).
8. **The closing swell overlaps the last words.** In 7xS, Hxq and QlD the bed jumps 10–15 dB in the last second, under the last words.
   **Upgrade:** keep the last word clean (bed ≥ 14 dB under), then put the button hit after the last word and cut within 0.15 s so it still loops.
