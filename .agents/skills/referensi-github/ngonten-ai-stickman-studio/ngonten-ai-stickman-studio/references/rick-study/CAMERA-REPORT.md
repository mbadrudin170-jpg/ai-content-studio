# Ricks Clips: camera and edit report (measured, Nov 26 2026)

Scope: all 14 Shorts in `video/` (1080x1920, 30 fps, 39–67 s). Camera motion was measured automatically on all 14.
Every edit candidate was checked by eye, frame by frame, on 6 Shorts:

- Jar (VS1Z), 36M views
- Storm Oil (Mz72), 17M
- Coaster (QlDP), 14M
- Japan (0m6G), 19M
- Brain (PL-Y), 17M
- Pink Cell (Hxqt), 12M

A seventh, Burglar (nzbk), was checked for 0–24 s only. Shot sizes were labelled by hand at 1 Hz on 202 s of footage.

Scripts are in `study/tools/camera/`. Data and images are in `study/camera/`. Section 0 explains how it was measured. Sections 1–7 give the findings. Section 8 gives the rules to implement. Section 9 covers Rick's weaknesses.

---

## 0. Method (and why some old numbers change)

| Step | Script                                | What it does                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | `analyze.py`                          | Decodes every frame at 216x384. Computes, per frame: mean absolute difference (MAD), HSV-histogram correlation, and Farneback dense flow with a RANSAC similarity fit (pan x/y, zoom, roll, inlier ratio). Also the **motion-compensated residual**: the part of the frame change that the flow cannot explain. That is high on cuts and dissolves and low on camera moves.                                                          |
| 2    | `robust.py`                           | Dense flow **collapses on Rick's fast snap moves**: the Jar push at 0.63–1.0 s measured ~10 %/s with flow alone, but really peaks at ~1000 %/s. So for every frame pair, a brute-force scale search (±35 %) plus phase correlation is also run at 108x192. Its result is used only when the warp residual falls below 0.8x the flow fit's residual.                                                                                  |
| 3    | `events.py`                           | Finds edit candidates: single-frame residual spikes (cut?), blend-of-neighbours frames (dissolve?) and palette jumps between f-6 and f+6 (jump?). Writes `raw/verify_<id>_N.jpg`: 13 consecutive frames per candidate.                                                                                                                                                                                                               |
| 4    | By eye                                | **Every candidate was looked at** on the 6 verified Shorts (plus 1/3 of Burglar). Detector false positives included lightning (Storm 25.6, 28.9, 40.7, 41.9), lamp flicker (Pink 34.8), face swaps (Jar 3.4, 3.9, 38.97), explosions (Coaster 61.2) and fast moves (Japan 1.2, 24.2, 29.7). Missed dissolves were added from the 2-fps sheets (Jar 20.4 and 61.5). The verified list is in `camera/edits.json` (`"verified": true`). |
| 5    | `strip.py`                            | Frame strips at 10–30 fps around ambiguous events (`raw/chk_*.jpg`) and the example sequences.                                                                                                                                                                                                                                                                                                                                       |
| 6    | `motion.py`                           | Camera speed per frame, in % of frame width per second: (\|tx\| + \|ty\| + \|ln zoom\| x half-height) / width, 5-frame median, edit frames masked out. Each move is classified by its biggest integrated component (zoom in = push, zoom out = pull, x = pan/truck/arc, y = tilt/crane). Secondary components are recorded when they are more than 35 % of the main one.                                                             |
| 7    | `summary.py`, `easefit.py`, `blur.py` | Aggregates, ease-curve fits, word alignment against a random-time baseline, and sharpness vs speed.                                                                                                                                                                                                                                                                                                                                  |

Caveat: the characters are animated 2D cut-outs. Big gesturing characters add some non-camera motion. The RANSAC fit removes most of it, but the "% moving" figures are about ±5 points.

---

## 1. Edits: cuts, dissolves, hidden cuts

### Per video (eye-verified)

| Short                 | Duration | Hard cuts     | Hidden cuts                             | Dissolves                 | Shots | ASL                              | Typical dissolve length (by eye) |
| --------------------- | -------- | ------------- | --------------------------------------- | ------------------------- | ----- | -------------------------------- | -------------------------------- |
| Jar                   | 64.8 s   | **1** (3.07)  | 0                                       | 18                        | 20    | 3.2 s                            | 4 fr                             |
| Storm Oil             | 64.6 s   | 0             | 1 (26.7, foreground wipe)               | 12                        | 14    | 4.6 s                            | 8 fr                             |
| Coaster               | 63.2 s   | **1** (21.00) | 0                                       | 9                         | 11    | 5.7 s                            | 7 fr                             |
| Japan                 | 60.5 s   | 0             | 0 (24–25: push _into_ the phone screen) | 17                        | 18    | 3.4 s                            | 5 fr                             |
| Brain                 | 39.1 s   | 0             | 1 (28.73, zoom into the iris, then cut) | 7                         | 9     | 4.3 s                            | 5 fr                             |
| Pink Cell             | 65.2 s   | 0             | 1 (39.2, crane up through the roof)     | 8                         | 10    | 6.5 s                            | 6 fr                             |
| Burglar (0–24 s only) | –        | 0             | 0                                       | 6                         | –     | ~3.5 s                           | 8 fr                             |
| **Mean (6 full)**     |          | **0.33**      | **0.5**                                 | **11.8 (12.8 edits/min)** |       | **4.4 s mean, 3.1 s median gap** | **~6 fr (range 3–10)**           |

### What gets cut, and why

- **Hard cuts are nearly absent: 2 in 6 videos.** Both land on a new character's entrance at a sentence boundary:
  - Jar 3.07: wide throne room on "the emperor," cuts to an MS of the minister.
  - Coaster 21.00: "Not really." cuts to "His rival", a new character with a telescope.
- **Hidden cuts are used for big space jumps:**
  - Storm 26.6–26.7: the camera pushes and arcs past the captain's face, which fills the lens, then over the railing. It lands on the open sea on "Deeper" (`ex2`).
  - Brain 28.4–28.73: a push into the iris fills the frame, then a cut to the corkboard on "connecting ideas".
  - Pink Cell 38.8–41.8: one crane move goes up from an overhead of the cell, through the roof, to an aerial of the country, then flies back down to a prison on "within a year … jails all over the country" (`ex3`). This is a time skip done as a camera move.
- **The dissolve is the default edit (93 % of all edits)**. It is used at:
  - every location change;
  - every time change ("Weeks later", "one night", "The next morning", "By the month");
  - every cutaway to an object or diagram (clock on "ticking", calendar on "Friday", sleep-depth chart, oil macro).
- **Graphic or match dissolves** (the same shape in the same screen position) appear only 4 times in 76 edits:
  - Japan 2.47: FIRE button to FIRE button.
  - Jar 20.4: frog's ball to the wine cup.
  - Pink 8.17: pink paint to the pink cell.
  - Brain 20.73: "you" face to Edison's face.
- **Same-angle time dissolves** (camera position kept, staging changes):
  - Pink 15.07: door to door with the man.
  - Japan 45.23: chair to chair closer.
- **Dissolve length is not the "3–6 frames" claimed before.** By eye it is 3–10 frames, median about 6 (0.2 s). It depends on the Short: Jar 4, Japan and Brain 5, Pink 6, Coaster 7, Storm and Burglar 8.
- The camera **keeps moving through the dissolve on both sides**. Both shots are mid-move, usually in the same direction, so the dissolve reads as a continuation.

### Edit timing (`summary.py`, 76 verified edits)

- **Edits lock to phrase onsets.** 78 % fall within 0.25 s of a phrase start (random baseline 41 %). The median distance is 0.15 s (baseline 0.33).
- The dissolve **midpoint sits ~0.1 s after the first word of the new phrase** (IQR −0.05 to +0.18 s). So the new shot is half-visible as the new phrase begins.
- 47 % of edits fall within 0.5 s of a **sentence** start (baseline 24 %).
- 26 % (20/76) still fall inside a word. Rick is not strict about this.

---

## 2. Camera motion

### Per video (all 14; speeds in % of frame width per second)

| Short (views)     | Moving >5 %/s | Moving >10 %/s | Fast >60 %/s | Moves | Moves per 10 s | Median move                | Median hold   | Peak at                  | Median mean / peak speed | Push / pull / pan / tilt |
| ----------------- | ------------- | -------------- | ------------ | ----- | -------------- | -------------------------- | ------------- | ------------------------ | ------------------------ | ------------------------ |
| Jar (36M)         | 82 %          | 66 %           | 17 %         | 37    | 5.7            | 1.17 s                     | 0.60 s        | 0.38                     | 39 / 71                  | 18 / 10 / 2 / 7          |
| Railroads (32M)   | 85 %          | 64 %           | 27 %         | 39    | 6.0            | 0.90 s                     | 0.60 s        | 0.35                     | 62 / 124                 | 17 / 6 / 11 / 5          |
| Japan (19M)       | 91 %          | 80 %           | 37 %         | 31    | 5.1            | 1.37 s                     | 0.60 s        | 0.44                     | 68 / 172                 | 17 / 5 / 6 / 3           |
| Storm Oil (17M)   | 79 %          | 57 %           | 24 %         | 24    | 3.7            | 1.56 s                     | 0.94 s        | 0.42                     | 39 / 98                  | 10 / 5 / 4 / 5           |
| Brain (17M)       | 62 %          | 43 %           | 12 %         | 12    | 3.1            | 1.58 s                     | 1.43 s        | 0.49                     | 40 / 83                  | 8 / 2 / 0 / 2            |
| Window (16M)      | 82 %          | 46 %           | 8 %          | 10    | 2.2            | 1.96 s                     | 0.60 s        | 0.39                     | 24 / 42                  | 7 / 1 / 2 / 0            |
| Grave Bell (14M)  | 81 %          | 64 %           | 34 %         | 29    | 4.9            | 1.10 s                     | 0.60 s        | 0.29                     | 55 / 106                 | 14 / 7 / 4 / 4           |
| Coaster (14M)     | 84 %          | 73 %           | 26 %         | 28    | 4.4            | 1.23 s                     | 0.64 s        | 0.48                     | 52 / 92                  | 15 / 6 / 2 / 5           |
| Crash (12M)       | 68 %          | 47 %           | 21 %         | 26    | 4.4            | 0.73 s                     | 0.78 s        | 0.41                     | 75 / 132                 | 8 / 8 / 4 / 6            |
| Pink Cell (12M)   | 71 %          | 44 %           | 20 %         | 25    | 3.8            | 1.20 s                     | 1.24 s        | 0.44                     | 81 / 131                 | 15 / 5 / 3 / 2           |
| Cashiers (11M)    | 51 %          | 32 %           | 14 %         | 19    | 3.3            | 0.97 s                     | 1.60 s        | 0.45                     | 69 / 123                 | 8 / 3 / 2 / 6            |
| Burglar (11M)     | 82 %          | 68 %           | 22 %         | 25    | 4.3            | 1.20 s                     | 0.60 s        | 0.42                     | 35 / 72                  | 9 / 5 / 8 / 3            |
| Cart (10M)        | 84 %          | 72 %           | 26 %         | 26    | 3.9            | 1.07 s                     | 0.80 s        | 0.49                     | 45 / 79                  | 13 / 5 / 5 / 3           |
| Mine Salting (7M) | 75 %          | 61 %           | 29 %         | 33    | 5.4            | 0.87 s                     | 0.82 s        | 0.42                     | 68 / 104                 | 17 / 5 / 6 / 5           |
| **Mean / median** | **77 %**      | **58 %**       | **23 %**     | 26    | **4.4**        | **1.17 s** (IQR 0.73–1.83) | **0.6–0.8 s** | **0.42** (IQR 0.22–0.61) | 52 / 95                  | **48 / 20 / 16 / 15 %**  |

Overall: 364 moves, all thresholds measured on unmasked frames.

### Findings

- **"Moving 77 % of the time" is true only at a >5 %/s threshold.** At the earlier >10 %/s definition the channel mean is **58 %** (range 32–80 %). On the three earlier test Shorts it is 57–66 %, not 73–83 %.
- **Any drift (>2 %/s): 93 %.** This confirms the "never fully still" point. During holds the camera **creeps at a median of 4 %/s** (IQR 2–6).
- **The two most-viewed Shorts (Jar, Railroads) have the most moves: 5.7–6.0 per 10 s.** The weakest-camera Shorts (Cashiers, Brain, Window) have 2.2–3.3 per 10 s and long holds of 1.4–1.6 s. Treat this as a hint, not proof (n = 14).
- **Move mix: push 48 %, pull 20 %, pan/arc 16 %, tilt/crane 15 %.** The prior figure of push 53 % / pull 22 % holds. New:
  - **About 60 % of moves are compound.** Most common:
    - pure push: 84;
    - push+tilt: 48 + 19;
    - push+pan: 23 + 17;
    - push+pan+tilt: 21;
    - pull+tilt: 22;
    - pull+pan+tilt: 17.
  - A Rick move is usually **a push that also re-aims**, sliding up or down to the next subject.
- **Zoom amount per move:**
  - push: median x1.41 (IQR x1.10–x2.15, 90th percentile x3.5);
  - pull: median x0.56 (IQR x0.40–x0.88).
  - This is scale change, so it covers dolly and FOV moves together.
- **Speeds:**
  - Per-move mean speed: median 52 %/s (10th–90th percentile 14–173).
  - Peak speed: median 95 %/s, 75th percentile 203, 90th percentile 341.
  - 23 % of non-edit time runs above 60 %/s.
  - The extreme case is the **snap push** at Jar 0.63–1.00 s: x3.5 scale in 0.37 s, peaking at ~1000 %/s (`ex1`).
- **Ease (velocity peak position; position curve fitted as a CSS cubic-bezier):**

  | Move class                  | Count | Peak at  | Bezier fit                         | Median length |
  | --------------------------- | ----- | -------- | ---------------------------------- | ------------- |
  | All                         | 364   | **0.42** | **cubic-bezier(0.30, 0, 0.60, 1)** |               |
  | Slow (peak <60 %/s)         |       | 0.38     | (0.20, 0, 0.70, 1)                 | 0.9 s         |
  | Medium (60–200 %/s)         |       | 0.38     | (0.45, 0, 0.50, 1)                 | 1.4 s         |
  | Fast snap / whip (≥200 %/s) |       | **0.28** | (0.35, 0, 0.45, 1)                 | 1.2 s         |
  | Push                        |       | 0.38     | (0.30, 0, 0.70, 1)                 |               |
  | Pull                        |       | 0.47     | (0.25, 0, 0.55, 1)                 |               |
  - The median velocity profile in 20 bins rises from 0.09 to 0.74 by 25 % of the move, holds a **broad plateau to about 60 %**, then decays to 0.09.
  - Speed in the first 20 % of the move is 0.29 of peak; in the last 20 % it is 0.23. Both ends ease; the settle is slightly longer.
  - **Fast moves are front-loaded, with a long exponential settle.** The Jar whip pull-back at 2.27–2.70 s decays 373 → 363 → 334 → 297 → 236 → 183 → 128 → 81 → 38 → 13 → 4 %/s. Each frame keeps about 85 % of the previous frame's speed.

- **Moves do NOT land on words more often than chance.** This is the biggest correction to 03_CAMERA_GRAMMAR. Against 20 random times per move:

  | Move event                         | Measured to          | Median distance | Random baseline | Within 0.1 s | Random within 0.1 s |
  | ---------------------------------- | -------------------- | --------------- | --------------- | ------------ | ------------------- |
  | Start                              | Nearest phrase onset | 0.31 s          | 0.32 s          |              |                     |
  | End                                | Nearest content word | 0.17 s          | 0.14 s          | 32 %         | 37 %                |
  | Peak                               | Nearest content word | 0.15 s          | 0.14 s          |              |                     |
  | Big moves (peak ≥100 %/s, n = 179) | Nearest phrase onset | 0.31 s          | 0.33 s          |              |                     |
  - Camera speed averaged around sentence onsets is the only weak effect. The camera is **faster in the last 0.8 s of the old sentence (1.3x median speed) and slowest right at the new sentence (0.75x)**: it tends to finish travelling as a sentence starts.
  - The "lands on the word" impression is **semantic, within about ±0.4 s, not frame-locked.** The frame shows the noun being spoken:
    - Jar snap push: peaks at 0.80 and settles at 1.00; "ball" is at 0.90.
    - Jar whip pull: settles at 2.70; "emperor" is at 2.80.
    - Railroads tilt-push onto the gap: settles at 15.53; "gap" is at 15.12.

- **Camera roll is almost absent.** The median integrated roll per move is 1.0° (90th percentile 8°, largely fit noise on arcs). Dutch angles appear only in chaos beats: the Railroads fall at 7.5, a roll inside a whip at Jar 2.0, the Japan 20.1 diagonal overhead and the tilted Burglar overhead at 44–47.
- **Handheld shake: none.** The high-frequency translation residual is about 0.01 % of width per frame. Every move is a smooth spline. Rick never simulates shake, even for explosions; the VFX carries the impact.

---

## 3. Shot sizes, lens, height

Shot sizes were labelled at 1 Hz on Jar (65 s), Railroads (65 s), Pink 0–24, Coaster 24–48 and Burglar 24–48 (`camera/shots.json`).

|               | ECU  | CU  | MCU  | MS       | FS   | WS       | EWS |
| ------------- | ---- | --- | ---- | -------- | ---- | -------- | --- |
| Share of time | 10 % | 7 % | 10 % | **27 %** | 12 % | **26 %** | 8 % |

- **Size changes every ~2 s** (5.1 changes per 10 s; median run 2.0 s), about 2.5x more often than edits. **Most size changes are made by camera moves inside one shot**, not by cuts.
- **Step size:**
  - 73 % of changes are ±1–2 sizes (MS↔MCU, MS↔WS).
  - About 20 % are big jumps of ±3–5. These are snap pushes from MS to an ECU of the object, and whip pulls from ECU to WS.
- **Shot-size grammar per beat:**

  | Beat               | Typical sizes                                                                                            |
  | ------------------ | -------------------------------------------------------------------------------------------------------- |
  | Hook / setup       | MS of the character next to the object, then a snap push to an object ECU, then a pull to WS for context |
  | Characters talking | MS/MCU, face to lens                                                                                     |
  | Reaction / emotion | MCU/CU with the face swap                                                                                |
  | Explanation        | ECU/macro or overhead CU                                                                                 |
  | Scale / payoff     | WS/EWS (army, palace explosion, canyon, aerial)                                                          |
  | Last beat          | EWS or a cross-section diagram (Jar 62–64.5, Railroads 63–64.5)                                          |

- **Lens feel: wide and close.** Strong converging lines (rails, deck planks, jail corridor), big foreshortening when characters lean into the lens (Railroads boss 14.0–15.0, Burglar 4.1) and a near-fisheye overhead (Burglar 44–47).
  - Estimated vertical FOV: **~55–70°** for WS/MS; ~40–45° on character CUs. The camera is physically close, not on a long lens.
  - A long-lens (tele) look appears only on far reveals: the army EWS (Jar 15), ships on the horizon (Storm 2.3–3.3).
- **Camera height: low.** It sits from the characters' knees to their chest (stick-figure scale), tilted slightly up at the characters. That makes them feel monumental against detailed ceilings and skies.
  - Ground-level macros, with the lens a few cm above the surface: Railroads 38–43 at rail height, Burglar 41–43 at the couch leg, Jar 12–13 frog.
  - Top-down overheads for diagrams: Jar 49–52.5 inside the jar, Pink 6–7.5 paint mixing, Burglar 25.5–30 bed and 44–47.5 living room, Japan 20.1.
- **Characters mostly face the lens, narrator-style.** So classic eyeline matching rarely matters.
  - Where two characters share a frame, screen sides stay consistent. In Railroads the worker is left and the boss right at 19–20 and again at 45–47.
  - Subjects sit near the horizontal centre. The vertical frame is used by placing the subject upper-centre and the caption at 64–70 %.

---

## 4. How the key object or mechanism is shown

Eye-verified examples:

- **Snap push to an object ECU** on its first mention: Jar 0.63–1.0 on "ball", the dragon head; Pink 5.7–6.0 on "red", the paint tin.
- **Locked or creeping macro while the mechanism changes** (`ex4`). Railroads 38–43: ground-level ECU of the rail joint. The rail **colour-codes heat** (purple → pink → yellow) as the gap closes on "gaps start shrinking … in May". A coin, then a sheet of paper, are inserted. The camera almost stops (creep under 5 %/s) so the change reads. Same idea at Burglar 40.5–43 (couch leg "one inch left").
- **Inside or cutaway view:** Jar 48.7–55.4 dissolves into the jar. A top-down view of the pendulum and rods ("a heavy pendulum", "a rod pointing at each dragon"), then low-angle ECUs of the pendulum swinging and the rod.
- **Cross-section or diagram:**
  - Jar 61.5–64.5: an earth cross-section with a fault line.
  - Brain 23.8: sleep-depth layers ("AWAKE / LIGHT SLEEP").
  - Brain 12.5–17: an x-ray body revealed by a scanline wipe.
  - Coaster 46+: the clothoid loop shape.
  - Japan 25: the phone inbox UI, reached by pushing _into_ the screen.
- **POV shots:**
  - Coaster 36.5–41.5: from the cart cresting the hill, looking at the "tall, skinny loop".
  - Burglar 21.9–23.4: through the door peephole, with a fisheye vignette.
  - Railroads 3.5 and 9–10: speed POV along the rails.
- **Analogy cutaway:** Coaster 41.5–45.5. A car taking a hairpin at "five" vs "60" flips, to explain the forces.
- **Aerial / overhead as a diagram:** Pink 39–41 (prisons across the country), Burglar 44–47 (couch position in the room, like a plan view).
- **Slow motion: not clearly used.** Payoffs (explosions, flips, the wave) play at normal speed with VFX.
- **Time-lapse in one shot:** lighting dims while the camera creeps (Japan 49.6), and the heat colour ramps (Railroads 39–42).

---

## 5. Depth of field, focus, motion blur

- **Shallow depth of field on CUs and macros only.** Examples: bokeh candles behind the dragon head (Jar 1.0–1.9), the blurred hall behind the emperor (Jar 21), the soft balcony background (Jar 13.5–14). WS and EWS are deep-focus with atmospheric haze.
- **No rack focus or focus pull was found** in the frames inspected. Focus changes come only with a move, as the subject approaches.
- **Motion blur is rendered only on the fastest moves** (`blur.py`, variance of Laplacian relative to still frames of the same Short):

  | Speed         | Sharpness vs still frames                        |
  | ------------- | ------------------------------------------------ |
  | Under 100 %/s | 0.9–1.2x (no visible blur; content-dependent)    |
  | 100–300 %/s   | 0.8–1.1x                                         |
  | Over 300 %/s  | **0.36–0.83x** (Storm Oil's rain makes it noisy) |

  So: crisp creeps and medium moves; heavy directional blur only on snaps and whips (Jar 0.75–0.88, 2.0–2.4).

---

## 6. Transitions between story beats and time skips

| Device                                                                                     | Where (verified)                                                                                                        | Used for                                                         |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Plain dissolve, 4–8 frames, both sides moving                                              | about 60 of 76 edits                                                                                                    | any location or time change                                      |
| Dissolve on a time phrase ("Weeks later", "one night", "The next morning", "By the month") | Jar 17.83, 33.10, 46.03; Burglar 1.77, 5.67                                                                             | time skip                                                        |
| Calendar / clock insert                                                                    | Railroads 36.0 ("Calendar 1880 MAY"), Japan 28.7 (calendar pages tear "Friday" → 11 → 25), Japan 9.43 (clock "ticking") | time passing                                                     |
| Day → night window dissolve                                                                | Japan 36.43 and 39.57                                                                                                   | days passing                                                     |
| Same-angle match dissolve (staging changed)                                                | Pink 15.07; Japan 45.23                                                                                                 | repetition, routine                                              |
| Graphic match dissolve                                                                     | Japan 2.47; Jar 20.4; Pink 8.17; Brain 20.73                                                                            | linking two ideas                                                |
| Crane / aerial through the ceiling                                                         | Pink 38.8–41.8                                                                                                          | big time and space skip ("within a year … all over the country") |
| Foreground fly-past (face, railing)                                                        | Storm 26.5–26.7                                                                                                         | jump from deck to open sea                                       |
| Zoom-through (iris, phone screen)                                                          | Brain 28.4–28.73; Japan 24–25                                                                                           | into the mind, into a UI                                         |
| Hard cut                                                                                   | Jar 3.07; Coaster 21.00                                                                                                 | new character enters at a sentence start                         |

---

## 7. What makes it feel "professional"

1. **One continuous camera per shot.** It never stops dead: a 4 %/s creep in holds, moves every ~2.3 s, both ends eased, no linear ramps.
2. **Moves re-aim while they push.** The compound push+tilt/pan means the subject arrives framed, not merely enlarged.
3. **Fast moves are front-loaded and settle exponentially.** About 85 % of speed is kept per frame, so arrivals feel like a real camera operator, not an elastic bounce. There is **no overshoot**: no oscillation was seen after any settle.
4. **Blur only when it is earned** (over 300 %/s). Everything else is crisp, and there is **no jitter** (high-frequency residual about 0.01 % of width per frame).
5. **Edits hide inside motion.** Dissolves land on phrase onsets, with the camera moving through them.
6. **Low, wide, close camera** with a full frame (foreground, subject, background). Mechanisms get their own visual mode: macro, overhead or cross-section.
7. **Consistent screen sides** in two-shots, and characters address the lens.

What looks "weird" when copied badly:

- linear moves;
- constant-speed zooms;
- stopping dead;
- cutting mid-move without a dissolve;
- whips with no destination subject;
- one rate of creep for everything;
- hard cuts every 1.5 s (our v3 had 41).

---

## 8. Rules for our Three.js / Remotion camera (implementable)

Units: fps = 30. "%W/s" = image motion in % of frame width per second. For a push, use (scale change) x 0.5 x frame height, expressed in widths.

### 8.1 Shot / take structure

- **Takes:** 3–5 s each (target median 3.1 s, mean 4.4 s). Total edits = 11–13 per minute.
- **Edit types per 60 s:**

  | Edit type   | Count | When                                                             |
  | ----------- | ----- | ---------------------------------------------------------------- |
  | Dissolves   | 10–12 | default                                                          |
  | Hidden cuts | 1     | whip, fly-past or zoom-through                                   |
  | Hard cuts   | 1–2   | only on a punchline, a new character's entrance or a mood switch |

- **Edit placement:** dissolve midpoint = **first word onset of the new phrase + 0.10 s**, tolerance ±0.1 s. Never place one inside a word (`word.start + 0.05 < t < word.end − 0.05` is forbidden).
- **Dissolve duration:**
  - 6 frames (0.2 s) default;
  - 4 for fast and comedic beats;
  - 8–10 for mood or time skips (night → day).
  - Cross-fade both renders linearly in linear-light, not sRGB.
  - **Both cameras must be moving through the dissolve**: the outgoing move continues 0.3 s past the cut point, and the incoming move starts 0.3 s before it.

### 8.2 Move schedule inside a take

- **Rate:** 5–6 moves per 10 s for the most-viewed look (never under 4). Median hold between moves 0.6 s (0.4–0.9).
- **During holds:** creep at **3–6 %/s**, usually a slow push of +1–3 % scale per second.
- **Move durations by class:**

  | Class       | Duration                           | Peak speed   |
  | ----------- | ---------------------------------- | ------------ |
  | creep-push  | 0.9 s                              | under 60 %/s |
  | standard    | 1.2–1.4 s                          | 60–200 %/s   |
  | snap / whip | 0.35–0.6 s core + 0.4–0.5 s settle | 200–1000 %/s |

- **Mix:**

  | Push-in | Pull-back | Pan / arc / truck | Tilt / crane |
  | ------- | --------- | ----------------- | ------------ |
  | 48 %    | 20 %      | 16 %              | 15 %         |

  60 % of moves carry a secondary re-aim component of at least 35 % of the main one.

- **Push scale per move:** median x1.4 (range x1.1–x2.2). Snap push to an object ECU: x2.5–3.5. Pull-back: x0.55 (range x0.4–x0.9).
- **Ease curves:**

  | Move        | Curve                                                    |
  | ----------- | -------------------------------------------------------- |
  | standard    | `cubic-bezier(0.30, 0, 0.60, 1)` (velocity peak at 0.40) |
  | push        | `cubic-bezier(0.30, 0, 0.70, 1)`                         |
  | pull reveal | `cubic-bezier(0.25, 0, 0.55, 1)`                         |
  - **Snap / whip:** velocity ramps to peak in 4–5 frames (peak at 0.25–0.30), then exponential decay `v[n+1] = 0.85·v[n]` until under 5 %/s. No overshoot, no spring bounce.
  - Never linear. Never stop dead: blend into the next creep.

- **Word timing:** do not try to frame-lock every move.
  - Rick's moves are not locked to words beyond chance, but they **show the spoken noun within ±0.4 s**.
  - **Our upgrade:** the move **reaches 90 % of its travel on the stressed syllable of the key noun, −2 to +3 frames**. Start it `duration × 0.9` earlier.
  - Prefer finishing travel as a sentence starts: Rick's camera runs 1.3x faster in the last 0.8 s of a sentence and 0.75x at the next sentence onset.

### 8.3 Shot-size sequence per beat

Change size every 2 s, mostly by moves. 75 % of changes are ±1–2 steps; 20 % are big jumps (snap or whip), at most once per take.

| Beat                    | Size sequence                                                                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hook (0–3 s)            | MS of character + object (0.6 s creep), then **snap push to object ECU on its noun**, then 0.5 s creep, then **whip pull + tilt to WS** for context, then a hard cut or dissolve to a reaction MS      |
| Setup / dialogue        | MS ↔ MCU; 2-shots in MS with fixed screen sides; face swap on MCU/CU reactions                                                                                                                         |
| Explanation / mechanism | **locked or creeping macro** (ECU, lens 5–15 cm from the surface, creep under 5 %/s, held at least 2 s so the change reads), or a **top-down overhead** CU; at least one cross-section or diagram shot |
| Time skip               | same-angle match dissolve, calendar or clock insert, or one crane up to an aerial and back down (3–4 s total)                                                                                          |
| Payoff / scale          | WS → EWS reveal by pull-back or crane; VFX carries the impact; camera speed peaks before the payoff and settles on it                                                                                  |
| End                     | EWS or cross-section with a slow creep                                                                                                                                                                 |

### 8.4 Lens, height, rendering

- **Vertical FOV:**

  | Shot                                   | Vertical FOV        |
  | -------------------------------------- | ------------------- |
  | WS / MS                                | 60° (portrait 9:16) |
  | Ground-level macros, low heroic angles | 70°                 |
  | Character CU                           | 42°                 |
  | Distant reveals (army, horizon)        | 30°                 |

  Change FOV only together with a dolly. Never use a pure FOV zoom except on a snap push, where Rick's scale jumps also behave like a zoom.

- **Camera height:**
  - default 0.35–0.6 x character height, looking up 3–8° at characters;
  - mechanism macros 2–10 cm above the surface;
  - overheads straight down (pitch −90°) with 0° roll.
- **Roll:** 0° except in chaos beats, where up to ±8° may arrive with a whip and must settle back.
- **Shake:** none. No handheld noise anywhere.
- **Depth of field:**
  - CU / ECU: f-stop look ~f/2.8 equivalent, background blur of about 1.5–3 % of frame width;
  - WS / EWS: deep focus plus haze;
  - no rack focus.
- **Motion blur:** shutter blur only when image motion is over **300 %/s (10 % of frame width per frame)**. Use a 180° shutter (half-frame exposure) on snaps and whips; off otherwise.

---

## 9. Where Rick is weak and how we beat him

1. **The caption sits on the key object.**
   - Examples: the caption band (64–70 % height) covers the rail gap at Railroads 38.5–41 ("His / gaps / shrinking"), the dragon's mouth at Jar 1.0–1.9 ("ball in", "mouth") and the paint at Pink 6.0–7.5.
   - **Upgrade:** a framing solver that keeps the key object's bounding box inside 18–58 % of frame height on every macro or mechanism shot, and moves the caption to 72 % when the object must sit low.
2. **Everything is the same dissolve.** 71 of 76 edits are a 4–8 frame cross-fade. Several produce muddy ghosted double faces (Japan 16.13, Pink 11.33, Burglar 15.47), and 20 of 76 land inside a word.
   - **Upgrade:** use dissolves only for time and place. Use **graphic match-dissolves** (shape-locked: same object in the same screen position) for idea links; Rick does this in only 4 of 76 edits. Use **whip or fly-past hidden cuts** for space jumps. Snap edits never land mid-word.
3. **Punchlines are not punctuated.** Hard cuts happen 0.33 times per video, and payoffs arrive through dissolves: the earthquake cross-section at Jar 61.5, the oil macro to the calm ship at Storm 52.47.
   - **Upgrade:** a **hard cut on the payoff word** (frame-exact, see 8.2), plus a 6-frame snap push to x1.15 on the reaction, plus a 0.3 s hold. Allow 1–2 per video.
4. **Moves are loose against the narration.** Move starts, peaks and ends are no closer to content words or phrase onsets than random times (0.15–0.17 s vs 0.14 s; 32 % within 0.1 s vs 37 % random). Example: Railroads 14.7–15.53 settles 0.4 s after "gap".
   - **Upgrade:** keyframe each move's 90 % arrival to the stressed syllable of the noun, −2 to +3 frames. That gives the "on the word" feel Rick only approximates.
5. **Whips pass through mush.** At Jar 2.0–2.25 the whip crosses a blank grey jar surface for about 6 frames with incoherent motion: the estimator residual is 3x normal and nothing readable is on screen.
   - **Upgrade:** whips at most 8 frames, with a readable foreground element crossing (railing, pillar, character) so it reads as a fly-past. Directional blur matched to speed.
6. **Camera energy is uneven across the channel.** Moving >10 %/s ranges from 32 % (Cashiers) to 80 % (Japan). Pink, Brain and Cashiers hold for 1.2–1.6 s, and their moves-per-10 s (2.2–3.8) are well below the two biggest hits (5.7–6.0).
   - **Upgrade:** enforce 5–6 moves per 10 s, holds at most 0.9 s with a 3–6 %/s creep, as a checker metric.
7. **The mechanism is sometimes abstract or too short.**
   - Storm Oil explains "oil calms the waves" with a yellow bubble macro (49.8–52.5): no cross-section of the oil film flattening a wave.
   - The Jar payoff (ball into the frog's mouth, 57.0–58.0) gets about 1 s in a medium shot.
   - **Upgrade:** every mechanism gets (a) a creeping macro held at least 2 s, (b) a cross-section or overhead diagram shot, and (c) the payoff action in **0.5x slow motion for 1–1.5 s**. Rick never uses slow motion.
8. **No rack focus and no depth staging inside a shot.** Focus never shifts to guide the eye (section 5).
   - **Upgrade:** in 2–3 explanation beats, a 12–18 frame focus pull from the character to the object as the object is named, with the same ease as the moves.

---

## Files

- `tools/camera/` scripts:
  - `analyze.py`: per-frame metrics;
  - `robust.py`: brute-force similarity for fast moves;
  - `events.py`: edit candidates and verification sheets;
  - `span.py` and `alpha.py`: transition-length probes (confounded by camera motion; dissolve lengths were therefore counted by eye);
  - `motion.py`: speed and moves;
  - `summary.py`: aggregates and word alignment;
  - `easefit.py`: bezier fits;
  - `blur.py`: sharpness vs speed;
  - `strip.py`: annotated strips.
- `camera/`:
  - `edits.json`: verified edits with notes (`"verified": true`) and auto candidates for the others;
  - `motion.json`: per-frame speed and per-move records;
  - `summary.json`;
  - `ease.json`;
  - `shots.json`: 1 Hz shot-size labels;
  - `raw/`: npz metrics, verification sheets, check strips.
- Example sequences:
  - `camera/ex1_jar_snap-push_whip-pull_cut_0.0-3.5.jpg`: 8 fps; snap push x3.5 on "ball", whip pull-back that settles on "the emperor", the hard cut at 3.07.
  - `camera/ex2_stormoil_foreground-wipe_26.0-27.5.jpg`: 10 fps; push and arc past the captain's face over the railing to open sea (hidden cut), then a dissolve.
  - `camera/ex3_pinkcell_crane-timeskip_38.5-42.5.jpg`: 6 fps; crane up through the roof to an aerial and back down, a "within a year" time skip in one move.
  - `camera/ex4_railroads_locked-macro-mechanism_36-44.jpg`: 6 fps; calendar insert, push to a ground-level rail ECU, locked macro with colour-coded heat as the gap closes, coin and paper inserts.

## Versus 03_CAMERA_GRAMMAR claims

| Claim                  | Verdict                                                                                                                                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ~1 hard cut per video  | **0.33 visible** (2 in 6 Shorts) **plus 0.5 hidden** (fly-past, zoom-through, crane). Close: under one.                                                                                                   |
| 3–6 frame dissolves    | **3–10 frames, median about 6**; Short-dependent (Jar 4, Storm and Burglar 8).                                                                                                                            |
| Camera moving 77 %     | **77 % only at >5 %/s. At the stated >10 %/s it is 58 %** (32–80 %). The 93 % drift figure is confirmed.                                                                                                  |
| Push-in 53 %           | **48 %** (pull 20 %, pan 16 %, tilt 15 %). Confirmed. New: 60 % of moves are compound re-aims.                                                                                                            |
| Moves land on the word | **Not supported statistically.** Moves are no closer to words or phrases than chance. They are only _semantically_ matched, within about ±0.4 s. **Edits** are what lock to phrase onsets (78 % vs 41 %). |
| Ease peak ~40 %        | **Confirmed: 0.42** (IQR 0.22–0.61). Fast moves peak at 0.28 and settle exponentially with no overshoot.                                                                                                  |
| ASL ~4.2 s             | **4.4 s mean, 3.1 s median gap.** Confirmed.                                                                                                                                                              |
