# Characters & Animation: how the Ricks Clips Shorts animate their characters

Scope: 14 Shorts in `video/` (all 1080x1920, 30 fps). I looked frame by frame at the talking and emotional-peak moments, every frame at 30 fps, with the faces cropped and enlarged.
Tools: `study/tools/chars/`

- `grab.py` / `g.sh`: per-frame montages
- `sheet.py` + `expressions.json`: the expression crop sheet
- `track.py`: template tracker. It was unreliable on faces that change shape (match confidence about 0.5), so the motion numbers below were counted by eye from the frame montages.
- `words.py`: word timings
- `preview.py`: grid thumbnails for picking crops

Outputs in `study/chars/`:

| file                                 | what                                                                             |
| ------------------------------------ | -------------------------------------------------------------------------------- |
| `expressions_sheet.jpg`              | 37 key expressions, labelled with video id and time                              |
| `mouth_strip_boss_talk.jpg`          | 54 consecutive frames (0m6G8pDtzNs 31.50-33.30): the full lip-sync of one line   |
| `mouth_strip_captain_yell.jpg`       | 36 frames of a yell (Mz72MuPgnGY 14.60-15.80)                                    |
| `anger_purple_steam_frames.jpg`      | purple flood + steam build-up, frame by frame (7xS87iActkU 16.90-17.90)          |
| `laugh_burst_frames.jpg`             | stern face turning into a burst of laughter (VS1Z_Q-Klt8 5.90-6.60)              |
| `blink_masked_expression_switch.jpg` | grin to deadpan, hidden behind a blink (QlDPMzGmYac 6.10-6.50)                   |
| `head_pop_on_stressed_word.jpg`      | anticipation dip, pop and settle on "No, YOU go check" (GM9UKnZ6JFw 20.40-21.00) |

Note: every video has one narrator (`speaker_0`). There are no separate character voice tracks. Characters "speak" by lip-syncing the narrator.

---

## 0. The 10 rules (TL;DR)

1. **Lip-sync is real and audio-driven.** There are 6–7 distinct mouth shapes, and they are matched to phonemes, not just open/close. Each shape holds **1–7 frames, 2.2 frames on average** (mostly on 2s, with many 1-frame shapes). The mouth starts **1–2 frames before** the word's audio.
2. **The character lip-syncs the narrator** whenever the narration quotes or describes their speech. Example: "…to ask how you're enjoying your new role" is spoken by the narrator, and the boss's mouth syncs it word for word (0m6G 31.53–33.30). Same for "The captain yells that they'll never survive it" (Mz72 14.3–16.3).
3. **Talking mouths are big:** 25–35 % of head width (HW) when open, with a dark-maroon inside, a pink tongue and a white top-teeth band. **Resting mouths are small:** 8–14 % HW. The big expression shapes (grin, yell) reach 35–40 % HW.
4. **Non-speaking characters keep their mouths still.** Listeners hold one face (often eyes closed `= =`, or lidded), and only the speaker's mouth moves.
5. **Expression changes are hidden behind a blink or a squint.** The sequence is half-lid 1 fr, then closed 2 fr, then half 1 fr, then the new face. Blinks are rare and placed on purpose, not on a timer.
6. **Emotion peaks use full-face graphics, not just features:**
   - the face floods purple from the chin up (8 frames) with bubbles, then steam puffs come out of both sides of the head;
   - tear streams while laughing;
   - pink blush;
   - shock eyes drawn as hollow grey rings;
   - sweat drops;
   - tick-mark emanata (short strokes) around the head.
7. **Bodies are mostly held still (limited animation), but every move is snappy and tweened on 1s.** A gesture is anticipation (4–7 fr), then a 1–2 fr snap, then a peak hold (2–3 fr), then settle (4–6 fr), and it lands **3–6 frames before** the stressed word.
8. **Reactions lead the narration.** The laugh starts 6 frames before "burst". The purple flood starts on "face", 16 frames before "purple". The head pop lands 4 frames before "you".
9. **Group mockery** is staged as 2–4 characters in one frame:
   - eyes squeezed shut (`^ ^` / `> <`);
   - mouths open showing gap-teeth;
   - tears;
   - heads tilted 15–25° and leaning toward each other;
   - rhythmic bob.
     The target of the mockery is in frame or cut in right after, and holds a stern or unmoved face.
10. **Design:** a big near-white ball head (about 33–37 % of the figure's height), a capsule or sack body, dark stick limbs, an outline of about 2.5–3 % HW, and no nose. Features sit in the lower 60 % of the head. One to three characters per shot, framed waist-up to face-only for acting beats.

---

## 1. Mouth animation (measured)

### 1a. Shape inventory (boss line, 54 consecutive frames, `mouth_strip_boss_talk.jpg`)

| code   | look                                                                   | used for                                     | approx. width % HW                |
| ------ | ---------------------------------------------------------------------- | -------------------------------------------- | --------------------------------- |
| G      | closed teeth **grid** (rounded box, 3–4 vertical tooth lines)          | M/B/P and the rest pose inside a grin        | 22–25                             |
| S      | thin **slit**: top-teeth band + dark line under it, lips nearly closed | consonants T/D/S/N, "st"                     | 28–32                             |
| E      | **wide open**: top-teeth band, dark mouth, tongue                      | E/I/"ee"/"en", and most vowels inside a grin | 30–35                             |
| A      | **open D**, deeper drop, big tongue                                    | A/"ask", loud vowels                         | 28–32, height about 60 % of width |
| O      | **round/oval**, tongue at the bottom, no teeth                         | O/U/W ("how", "new", "role")                 | 18–22                             |
| o      | small round                                                            | "you", short unstressed vowels               | 12–15                             |
| (rest) | small line / smile / frown                                             | not speaking                                 | 8–14                              |

Timeline of the line (31.30 + frame/30), as runs of shape × frame count:
`G×4 g×3 A×2 S×3 G×1 O×2 o×2 E×1 o×2 E×4 G×1 E×2 O×1 E×5 S×1 E×1 O×2 E×1 S×1 E×2 O×2 G×1 E×1 O×4 E×7 S×1 G×2`

This is **27 shape changes in 59 frames, mean hold 2.2 fr, median 2, maximum 7** (the held final vowel of "role"). Holds by length: 1 fr 33 %, 2 fr 37 %, 3–4 fr 19 %, 5+ fr 11 %.

So the animation runs on a mix of 1s and 2s, and the shape follows the phoneme. "how" gives O for 2 frames, "new" gives O, "role" gives O then E. The first open shape (A at 31.53) comes 1–2 frames before "ask" (31.58).

The captain's yell (Mz72 14.6–15.8) uses the same set with the shapes pushed bigger. The opens are about 30–33 % HW, and the jaw drops so the mouth is about 70 % as tall as it is wide. Shapes change every 1–3 frames. The head also jitters ±1–2 % HW each frame while yelling.

### 1b. Position

- The mouth centre sits at about **68–72 % of head height** from the top of the head (the eyes sit at about 48–55 %).
- The open shapes grow **downward**: the top edge stays fixed and the jaw drops.
- At rest the mouth is often a little off-centre (2–5 % HW) and tilted.
- With a mustache, the mouth sits directly under it and the mustache does not move.

### 1c. When a non-speaking character's mouth moves

- **Only** for a reaction: a gasp gives a small "o" (VKs 2.6–3.0), laughing gives an open mouth, a sneer gives a smirk.
- Listeners in a dialogue hold one shape for the whole line. The cook holds the same small mouth for 60 frames while the captain yells (Mz72 14.3–16.3).
- In dialogue the **speaking role passes back and forth**: in GM9 19.3–21.6 the man speaks, then the woman. The speaker's mouth stops within 2–3 frames of the end of their words.

---

## 2. Eyes, brows, blinks

- **Blinks** are short, rare and purposeful:
  - closed (a flat line, or an arc for happy eyes) for **2 frames**, sometimes with 1 frame of half-lid before and/or after;
  - in 14 videos I found **no timer-like periodic blinking**; faces hold open-eyed for 30–60 frames (QlDP 5.13–6.20, 32 frames without a blink);
  - blinks appear (a) to **switch expression** (QlDP 6.23–6.37: grin, half, closed 2 fr, half, deadpan; VKs 3.13–3.17 and 3.37–3.43: shock to deadpan) and (b) as a beat after a punchline.
  - Shots last 1–3 s, so a periodic 3–5 s blink would rarely show on screen anyway.
- **Brows** are thick slabs. They **don't wiggle on stressed words**; they change in steps together with the eyes when the expression changes.
  - Brow angle carries the mood: V for anger, inner ends raised for worry, one brow up for smug.
  - The anger brows are lowered onto the eyes.
- **Eye types** (see sheet):
  - default lidded black ovals;
  - tall black ovals with a white highlight (happy/proud, #3);
  - **white eyes with small black pupils** (startled, scared, yelling, #8, #14, #16, #23);
  - **hollow grey rings** with no pupil (pale shock, #19);
  - `^ ^` arcs (happy, laughing);
  - `> <` / `= =` squeezed lines (cackle #36, unimpressed listener #15);
  - half-lid bars (annoyed/smug).
- **Eye darts:** pupils jump in 1 frame to a new target and hold. They don't drift.
- **Eye squash:** on anger onset the eyes squeeze shut for 2 frames (7xS 16.97–17.00) before the angry eyes appear. On a laugh, eyes go straight to `^ ^`.

---

## 3. Emotions (seen on screen, with crops in `expressions_sheet.jpg`)

Expression types seen:

- beaming grin (1)
- laugh-talk (2)
- proud grin (3)
- deadpan (4)
- smug side-eye (5)
- sly smirk (6)
- content squint (7)
- ringed-eye shock (8)
- suspicious glare (9)
- anger with gritted grid teeth (10)
- purple flood (11)
- rage with steam (12)
- purple yell (13)
- yelling (14)
- unimpressed listener (15)
- scared with sweat (16)
- indignant yell (17)
- terror with grid teeth (18)
- pale hollow-eyed shock (19)
- blink (20)
- grumpy frown (21)
- scheming half-smile (22)
- startled (23)
- nervous with sweat (24)
- stern frown (25)
- burst laugh with blush (26)
- cry-laughing (27)
- evil laugh (28)
- annoyed (29)
- mocking laugh-talk (30)
- stunned grin (31)
- barking order (32)
- mocking smirk (33)
- creepy toothy grin (34)
- strained grimace (35)
- cackle (36)
- giggling pair (37)

### Colour and effects (with timings)

| effect                | how                                                                                                                                                    | timing                                                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purple rage**       | A liquid fill rises from the chin with a wavy top edge and small bubble circles. The fill covers the whole face; the features stay black on top of it. | Starts 7xS 17.13 (on "face", 17.06), full at 17.37: **8 frames**. Holds for the rest of the shot (about 2 s), then carries into the next shot. |
| **Steam**             | White cloud puffs come out of both sides of the head, at hat level. Each puff grows, drifts outward and up, and fades; new puffs appear in a loop.     | Starts 4 frames after the fill completes (17.43, about 10 fr after the fill began). Loop of about 10–12 frames.                                |
| **Pale shock**        | The eyes become hollow grey rings, the face looks washed out (lower contrast), and a sweat drop appears.                                               | Instant cut-in. Held 15–20 fr, then a blink switches to deadpan.                                                                               |
| **Sweat drop**        | Light-blue teardrop at the temple, with a white highlight.                                                                                             | Pops on in 1 frame. Sometimes slides down 2–4 % HW over 10 fr.                                                                                 |
| **Tears of laughter** | Light-blue bead streams fall from the closed eye corners while laughing.                                                                               | Continuous while the laugh lasts (VS1Z 6.6–7.4).                                                                                               |
| **Blush**             | Soft pink oval patches under the eyes. Used on laughing, embarrassed and yelling faces (the captain has them).                                         | Appears together with the expression change.                                                                                                   |
| **Emanata**           | Short tick strokes around the head on a burst (GM9 20.77 head pop). Squiggles also appear on the comic beats.                                          | 2–4 frames.                                                                                                                                    |
| **Comic props**       | A fly buzzing around the deadpan face (QlDP 6.50–6.70).                                                                                                | Arrives 6–8 fr after the expression lands.                                                                                                     |

Hold times: peak emotions hold about **0.7–2 s** (20–60 fr), which in practice means the whole shot. The transition into a new expression is **0–4 frames**. There is never a slow morph: the face pops, or blinks into the new face.

---

## 4. Body animation

- **Idle:** close to none. Standing characters in medium shots hold still. Motion comes from the slow camera push (almost every shot has a drift or push of 3–8 % scale per second) and from small head tilts. I saw no visible breathing in medium and close shots.
  - Head **tilt** is set per pose (5–20°) and held. It is not a sine sway.
  - Rick's characters therefore look **planted**, and only move with intent.
- **Gestures on stressed words** (GM9 20.40–21.00, head pop on "No, YOU go check"):
  - "No" is spoken on the spot (mouth open, 3 fr);
  - **anticipation**: the head drops about 40 % of head height over **6–7 fr** (20.50–20.70);
  - **snap up 1 frame** (20.73) to a peak above the start position (**overshoot about 15 % HW**), with tick emanata;
  - **hold 2–3 fr**;
  - **settle 4–5 fr** (20.83–20.97);
  - the peak comes 4 fr before "you" (20.86).
- **Laugh body** (VS1Z 6.0–7.4):
  - head and torso tilt back and to the side 15–25° over about 6 frames;
  - then a bob of about 3–5 % of body height with a **period of about 8–10 frames**;
  - characters lean toward each other.
- **Yell body** (Mz72): body stays still, the head jitters ±1–2 % HW frame to frame, and the hat follows.
- **Shock body** (0m6G 1.5): arms shoot straight up and the body hops. Wiggle lines appear by the hands.
- **Walk** (0m6G 4.9–5.8):
  - the legs scissor with a **step of about 7–8 frames** (a full cycle of about 15–16 fr, 0.5 s);
  - small vertical bob, about 2 % of figure height;
  - arms mostly hang;
  - the camera tracks along with the walkers.
- **Squash & stretch:** used sparingly, on pops and landings only (the head pop stretches about 5 % on the up-frame). Faces never squash while talking.
- **Verdict:** **pose-to-pose limited animation with holds.** Transitions are fully tweened on 1s, with no 2s stepping on body motion. Faces swap drawings: mouths on 1s/2s, expressions as instant swaps.

---

## 5. Acting: mockery and reaction timing

- **Group laugh (VS1Z 5.6–7.4, "The whole court burst out laughing"):**
  - the emperor goes from stern frown (#25) straight to burst laugh (#26) at 6.03;
  - that is **6 frames before** the word "burst" (6.22);
  - the head tilts back, then the shot widens to show the guards cry-laughing (#27): eyes squeezed, tears, gap-teeth, blush, leaning together;
  - each guard's laugh is offset from the others by a few frames.
- **Pirates laughing (Mz72 3.4–5.6):** faces go grin, then cackle `> <` (#36) at 5.20, about 6 fr after "laughing" (5.02). Several characters are lined up in one frame, and they switch to the squeeze-eye laugh one after another.
- **Mockery:**
  - a smirking duo, where one is lidded and smug and the other has a toothy smirk (i4hY 7.5, #33);
  - the old workers laughing while the young engineer grins nervously and scratches the back of his head (7xS 11.8–13.3);
  - the mocked character holds still with a fixed nervous grin. The contrast is the joke.
- **Reaction delay:**
  - visual reactions **lead** the matching word by **2–16 frames** (laugh −6, head pop −4, purple −16);
  - listener reactions (the cook's eyes closing, the old man's sweat) are already in place when the shot starts. They don't react after the line;
  - **gaps between shapes inside a line:** none; the mouth keeps moving.

---

## 6. Character design

- **Proportions:**
  - the head is a ball (height:width about 0.95–1.05) and about **33–37 % of figure height**;
  - body is a capsule or sack (suit, apron, robe) about 35–40 % of figure height, with stick legs making up the rest;
  - the arms are thin dark sticks with ball hands, and hang to the hip.
- **Line:** dark brown-black, about 2.5–3 % HW on the head outline, slightly heavier on the lower edge. Features are solid black (eyes, brows) or a dark outline with fills (mouths).
- **Colours:**
  - faces are near-white or warm peach and take the scene's light (warm interiors read peach, for example GM9 and the 0m6G boss);
  - costumes are saturated, flat and cel-shaded with one shadow band: red and navy suits, mustard, teal, purple;
  - headwear carries the identity (bowler, striped cap, chef toque, tricorn, nightcap, pith helmet, hard hat) and so do mustaches;
  - props are held tight to the body (a newspaper covering the whole torso, a stopwatch, a shotgun, a soup pot).
- **Characters per shot:**
  - 1 character in about 55 % of acting shots;
  - 2 in about 35 % (speaker plus listener, heads at 50–80 % of frame width, overlapping);
  - groups of 3–5 for laugh and crowd beats;
  - wide shots shrink characters to 10–20 % of frame height.
- **Scale in frame:** acting beats are framed tight. The face fills 40–100 % of frame width in close-ups (the boss at 30–33 s, the cashier at 2.5–6 s). Medium two-shots keep heads at about 25–35 % of width. The camera is low and slightly wide-angle, so heads look big.

---

## 7. Engine vs Ricks: what the engine does now

Sources: `charparts.ts` (`EXPR`, `eyesTex`, `browsTex`, `mouthTex`) and `rig.tsx` (`viseme`, `blinkAt`, `idle`, `talk`, `computePose`), compared against `out/still.png`.

| area               | engine now                                                                                        | Ricks                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| lip-sync           | `viseme(f,s)` is a **random hash every 3 frames** (M/A/E/O), not tied to the audio                | phoneme-matched, 6–7 shapes, mean hold 2.2 fr, opens 1–2 fr early                           |
| talking mouth size | `openD` A = 0.036 half-width, about **14 % HW**; O about 8 % HW                                   | open shapes **28–35 % HW** with teeth band + tongue                                         |
| mouth shapes       | M/A/E/O (4)                                                                                       | G (grid), S (slit), E, A, O, o, + rest (7)                                                  |
| blinks             | periodic every 78–142 fr, 3 fr closed, plus random doubles                                        | rare, 2 fr closed (+1 half), used to switch expressions                                     |
| idle               | continuous sines: breath 3.3 s, torso sway 6.4 s, head 4.7 s, arms lag, random glance every 70 fr | essentially held poses; motion only on accents                                              |
| talk body          | right-arm gestures re-targeted every 16 fr with backOut easing, head bob 0.03 sin                 | gesture only on stressed words (anticipation, pop, hold, settle), head jitter on yells      |
| expressions        | 16 (neutral … shock)                                                                              | about 37 distinct looks, including colour floods, tears, steam, ring eyes, `> <`, gap teeth |
| effects            | sweat drop only; accessory blush at 14 % alpha                                                    | purple/red flood, steam, tears, pale, strong blush, emanata, sweat                          |
| expression change  | crossfade over `fade` = 6 frames                                                                  | blink-masked pop, 0–4 fr                                                                    |

Looking at `still.png`: lidded eyes, smirk and slab brows are close to RC's deadpan. But the mouth is a small smirk stroke that never opens, so lines read as "mouth not moving". That matches the rejection note about the businessman's mouth.

---

## 8. What the engine must add or change (ranked by visual impact)

1. **Audio-driven lip-sync (replaces `viseme()` hashing).**
   - Generate per-frame visemes from the VO with Rhubarb Lip Sync, or by mapping the ElevenLabs word timings plus a phoneme dictionary to 7 classes: `G(MBP) S(TDSNLKG) E(EIY) A(AH/AE) O(OW/UW/W) o(short) F(FV, optional, top teeth on lip)` + `rest`.
   - Rules: shift the whole track **−1 frame** (open slightly before the sound); **minimum hold 2 fr**, except `G` on plosives, which may be 1 fr; mean target about 2.2 fr.
   - Held vowels at phrase ends: up to 7 fr.
   - Return to `rest` within 2–3 fr after the last word.
   - Drive the mouth of **the character the narration is quoting or describing**. Add a `lipsync: [t0, t1, who]` track per shot.
2. **Bigger, real talking mouths** (`mouthTex` talk branch):
   - A / E / slit: width **0.15–0.17 m half-width** with the head at RX 0.258, i.e. about **30–33 % HW**; O: about 20 % HW; o: about 13 % HW;
   - all with a dark-maroon interior `#6a1e2a`, a **white top-teeth band** about 25 % of the mouth height, and a pink tongue at the bottom;
   - the jaw grows downward only, with the top edge fixed at about 0.70 head height;
   - add a **G teeth-grid** closed shape (the `teethBox` gap=0 already exists) and an **S slit** shape;
   - for yells, scale everything ×1.15 and add ±0.01 m head jitter per frame.
3. **Kill the idle sine soup; go pose-to-pose.**
   - Breathing to 0 in medium and close-up shots (keep about 0.005 only in wides).
   - Remove the random glances.
   - Hold poses; add motion only as authored **accents**: anticipation 4–7 fr (head/body dip 30–40 % HW), snap 1–2 fr, overshoot 10–15 %, hold 2–3 fr, settle 4–6 fr.
   - Each accent lands **3–6 fr before** its stressed word (from the word timings).
   - Talking gestures: one per stressed word, not every 16 frames.
4. **Expression switch = blink mask**, not a 6-frame crossfade: half-lid 1 fr, closed 2 fr, half 1 fr, then the new expression. Re-time `blinkAt` to fire **only** on expression switches and on authored beats. Default: no periodic blinking on shots under 4 s; on longer holds, one blink every 3–5 s.
5. **Emotion overlays (new face layers):**
   - `flood(color, t)`: purple `#7a4fc4` or red `#d4403a`. Fill rises from chin to crown over **8 fr** with a wavy top edge and 3–6 bubble circles, then holds;
   - `steam`: 2–3 puffs per side at hat level, each growing 0→1.4× while drifting up and outward and fading over 10–12 fr, looping, starting about 4 fr after the flood completes;
   - `tears`: bead streams from the eye corners at about 1 drop per 4 fr while laughing;
   - `blush`: 60–70 % alpha pink ovals (the current 14 % is invisible);
   - `pale`: desaturate and lighten the face plus grey ring eyes;
   - `emanata`: 3–5 tick strokes for 2–4 fr on pops;
   - `sweat`: slide down 0.02 m over 10 fr.
6. **New eye and mouth kinds to reach about 30 expressions:**
   - eyes: `ring` (hollow grey), `squeeze` (`> <`), `lines` (`= =`), `white+pupil` big (startled/yell, with pupil darts that jump in 1 fr), `tall-oval+highlight` (proud);
   - mouths: `gapTeeth` laugh (open D with 2–4 separate teeth), `bigGrin` (teeth smile 35–40 % HW), `yell` (open with teeth + tongue, about 33 % HW), `grimace` grid;
   - add to `EXPR`: `laugh`, `cryLaugh`, `cackle`, `yell`, `terror`, `paleShock`, `unimpressed`, `evilGrin`, `nervousGrin`, `strained`, `rage` (+ flood + steam), `stern`.
7. **Laugh / mock acts:**
   - `laugh`: tilt back 15–25° over 6 fr, then bob at 3–5 % body height with a period of 8–10 fr;
   - `cryLaugh`: as `laugh`, plus tears, and the character leans toward its neighbour;
   - `point` and `kneeSlap` (arm down-strike on every second bob);
   - in groups, stagger each character's start by 2–5 fr;
   - the laugh starts about **6 fr before** the word "laugh"/"burst".
8. **Listener discipline:** non-speakers hold one face with a still mouth, then make one reaction beat (blink, eye-close, lean away 5°) timed to the speaker's peak word.
9. **Walk:** keep it, but step 7–8 fr (cycle 15–16 fr), bob 2–3 % of figure height, arms hanging with ±10° swing.
10. **Framing for acting beats** (stage/camera side): close-ups with the face at 60–100 % of frame width for any line the character speaks; two-shots with heads at 25–35 % width.

---

## 9. Where Rick is weak and how we beat him

1. **Mouth popping with no in-betweens; teeth-grid flashes mid-word.**
   - Seen: 1-frame `G` flashes inside vowels at 0m6G 31.70, 32.13, 32.80, and slit/open swaps on 1s at 32.33–32.47.
   - Effect: the mouth looks jittery up close.
   - **Upgrade:** coarticulation smoothing; `G` only on real M/B/P; minimum hold 2 fr; a 1-frame in-between size when jumping from closed to wide open.
2. **Listeners frozen like cardboard.**
   - Seen: the cook holds the identical face and pose for 60 fr while being yelled at (Mz72 14.3–16.3); the guards hold the same grins (Hxqt 12–13.5).
   - **Upgrade:** one timed micro-reaction per line: a wince squash of 4 fr on the loudest word, a slow blink, an ear-side lean of 5–8°.
3. **Yells are face-only.**
   - Seen: the captain (Mz72 14.6–15.8) and the commander (i4hY 9.5–12) yell with static arms and only head jitter.
   - **Upgrade:** add a fist shake or point jab on stressed syllables (anticipation 4 fr, snap, 3-fr hold), plus a squash of the body on the loudest vowel.
4. **Cross-dissolves ghost the characters.**
   - Seen: 0m6G 4.57–4.73, 13.5, 33.30; GM9 21.9; VS1Z 7.43–7.57. Double-exposed heads look cheap.
   - **Upgrade:** hard cuts or whip/match cuts on action; no character-on-character dissolves.
5. **Group laughs are copy-paste.**
   - Seen: the guards' cry-laugh drawings are near-identical and cycle in sync (VS1Z 6.6–7.4).
   - **Upgrade:** a different laugh type per character (cackle, wheeze, silent shake, knee slap) with start offsets of 2–5 fr, plus one character pointing at the target.
6. **Stiff walk.**
   - Seen: 0m6G 4.9–5.8, scissor legs with almost no bounce, arms hanging dead, and both characters in lockstep.
   - **Upgrade:** a 7–8 fr step with a 2–3 % bob, ±10° arm swing, a head that lags 2 fr, and a different phase per character.
7. **Rage steam loops visibly.**
   - Seen: 7xS 17.4–19.9, the same puff cycle over and over for 2.5 s, and the purple face doesn't evolve.
   - **Upgrade:** randomised puff sizes and timing, a hat that pops up 0.02 m on each big puff, and the face going darker with a heat-wobble ring at the peak word.
8. **Some expression swaps snap without a mask.**
   - Seen: the switch into angry eyes at 7xS 17.00–17.03 is a 1-frame pop; QlDP 6.20–6.37 is good.
   - **Upgrade:** always blink-mask or squint-mask (4 fr), and add a 2-fr anticipation squash of the head (95 % height) before a big emotional swap.

If we do all of this, we match Rick's phoneme lip-sync and peak-emotion graphics, and we clearly beat him on listeners, body acting, crowd variety and polish.
