# World, light and colour: Rick's Clips (measured Nov 26 2026)

**Scope.** 167 full-res frames (every 5 s, all 14 Shorts, 1080x1920) plus 4 fps thumbnails for the curves. Detail crops were checked at 100 %.

**Outputs.** Everything is in `study/world/`:

- `ref_sheet_4x4.jpg`: 16 frames covering day, night, interior and VFX.
- `palette_sheet.png` and `palettes.json`: 8 k-means colours per video.
- `hsv_curves.png`: per-second V, S, warm share, cool share and hue for Railroads, StormOil, Jar, GraveBell and Crash.
- `frame_stats.json`: every frame's stats.
- `curves.json`: the per-second data.
- `strips/`: one strip per video.
- `crops/c1–c5.jpg`: crops at 100 %.

**Scripts.** All in `study/tools/world/`: `measure.py`, `palette_curves.py`, `tint.py`, `crop.py`, `sheet.py`, `strips.py`.

**Correction to STYLE-BIBLE.** "Real 3D with real materials" is only half true. Rick runs **two render families**, and the toon-ink family is the one behind the biggest hits:

| Family                                              | Shorts                                                                                                | Look                                                                                                                                                                  |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A: ink-outlined toon 3D** ("illustrated diorama") | Jar 35.7M, StormOil 17M, Office 19M, Pachinko 16M, GraveBell 14M, Burglar, Cashier, PinkCell (hybrid) | Cel-shaded sets with thin dark **same-hue ink lines**, hand-drawn line detail (bricks, shingles, planks), soft painterly gradients, rich saturated sky/ambient colour |
| **B: stylized game-engine**                         | Railroads 31.7M, Crash, Cart, Coaster, MineSalt                                                       | Real-time PBR-lite with soft sun shadows, AO, alpha-card foliage and bloom. **No outlines on sets.** Textures are stylized (clay rocks, painted canyon strata)        |

In **both** families the characters are identical flat 2D cut-outs with a heavy outline. So the "premium" feel does not come from PBR. It comes from **grade + light + density**.

Our v1 Blender frames (grey overcast, neutral-grey shadows, pure-white sky, sparse road) failed exactly on these points. The kit's `look.ts` (neutral-grey 3-step ramp, pure-white highlights, no outlines) will fail the same way if used as-is.

---

## 1. Rendering style

### Sets, family A (copy this one; the Three.js toon engine is already close)

- **Shading.**
  - Toon with **2 bands plus a soft gradient**, not hard 3-step posterisation.
  - The terminator is soft-ish: about 10–15 % of the ramp width.
  - Shadow bands are **hue-shifted, not darkened**:
    - shadows go toward blue-violet;
    - lit faces go toward warm cream.
  - Example: GraveBell's house wall is lit `#8e6f97`, shadow `#352f8a`, deep `#2a1b3d`.
- **Outlines.**
  - About **2–3 px at 1080 w** on silhouettes and creases.
  - The colour is the **local surface colour multiplied ~0.25 and pushed toward navy or plum**. Never pure black. Crop c1 shows a navy line on the blue house and a dark line on the water cooler.
  - Interior detail is drawn as lines on textures: brick joints, fish-scale shingles, plank seams (crops c1, c2).
- **Textures.**
  - Mostly flat fills plus drawn line detail plus a subtle large-scale gradient (grime/AO toward corners).
  - No photo textures.

### Sets, family B

- Stylized PBR with soft shadow maps and visible AO in creases (rocks, ballast, under props).
- Foliage is alpha cards with lit/back-lit colour variation (crop c3).
- No set outlines.
- Detail is geometric: hundreds of rocks, planks, rails.

### Characters (both families)

- **Outline.**
  - Heavy **10–14 px** near-black brown, `#231a1c`.
  - Inner lines (mouth, clothes seams) 4–6 px.
- **Fills.**
  - The head is off-white with a **soft inner edge darkening**: about 10 % darker at the rim, like a radial AO.
  - Hats and hair get a glossy specular streak (crops c1, c3).
- **Lighting integration (important).**
  - Characters take the **scene's colour temperature**:
    - warm amber in the mine (c2);
    - cool lavender in neon night (Pachinko, c2);
    - blue under moonlight (GraveBell).
  - They **receive set shadows**: in PinkCell 30 s the window-bar shadow stripes run straight across the guards' faces and hats (c3).
  - Ground contact is a soft, small dark blob, often hardly visible. Rick's integration is weaker in family B (Railroads 0 s: the character floats on the ground with no contact shadow, c5).
- **No rim light** on characters as a rule. Their separation comes from the outline plus a value contrast (white head on a mid or dark ground).

### Three.js spec (sets, family A)

- **Material.** Custom toon `ShaderMaterial`, or `MeshToonMaterial` with an `onBeforeCompile` patch:
  - `NdotL` goes through a smoothstep ramp: `shadow→mid` at 0.35±0.06, `mid→lit` at 0.72±0.05.
  - Ramp colours are **multiplied tints**, not grey:
    - shadow `rgb(0.42,0.40,0.62)` (violet);
    - mid `rgb(0.80,0.78,0.86)`;
    - lit `rgb(1.05,0.98,0.90)` (warm).
  - Night variant:
    - shadow `rgb(0.25,0.28,0.65)`;
    - lit `rgb(0.75,0.82,1.10)`;
    - **practical lights additive** in warm `#ffb35c`.
- **Outline pass.** Screen-space Sobel on depth and normals, run after the toon pass:
  - width **2 px at 1080 w** (1.5 px for distant objects: fade width by depth, min 1 px);
  - depth threshold 0.002 (linear, relative);
  - normal threshold 0.4;
  - colour = scene colour × 0.22, then mix 30 % toward `#1b1640`.
  - Exclude the character planes (they have their own outline).
  - Back-face inverted-hull at 0.012 world units is acceptable for hero props.
- **AO.** SSAO/N8AO with radius 0.6 m, intensity 1.2, AO colour `#2a1b3d` (tinted, not black).
- **Characters.**
  - Unlit textured planes, multiplied by a per-shot **light tint uniform**:
    - day `#fff4e6`;
    - golden `#ffd9a8`;
    - night moon `#aab4ff`;
    - neon `#e0b8ff`;
    - mine `#ffcf8a`.
  - Mix the tint at about 35 % so the white heads stay near white.
  - `receiveShadow` on, using the shadow map. Shadow strength on the character is 0.45, and its colour is the scene shadow tint.
  - Add a contact-shadow blob under the feet: radial gradient, opacity 0.55, radius 0.6 × body width. **Always on** (this beats Rick).

---

## 2. Colour

### Global measured stats

All 167 frames, with the caption band masked:

| Metric                      | Mean  | Median | Range by video                         |
| --------------------------- | ----- | ------ | -------------------------------------- |
| CIE L*                      | 46.7  | 46.8   | 25 (IdeaZone) to 57 (Burglar/PinkCell) |
| L* std (contrast)           | 20.6  | 21.0   | 18–23                                  |
| HSV saturation              | 0.47  | 0.46   | 0.30 (Crash) to 0.63 (StormOil)        |
| HSV value                   | 0.59  | 0.62   | 0.31–0.71                              |
| L* 1st pct (black level)    | 8.5   | 7.1    | 2.3–13.3                               |
| L* 99th pct (white level)   | 91.6  | 94.9   | 85.6–96.4                              |
| Clipped highlights (V>0.98) | 4.8 % | 2.3 %  | up to 10 % (Burglar/StormOil)          |
| Warm share (sat>0.2)        | 36 %  | 29 %   | 13 % Office to 90 % MineSalt           |
| Cool share                  | 33 %  | 27 %   | 1 % MineSalt to 56 % StormOil          |

### Tint by tone

Median across all frames (from `tint.py`):

| Tone                | Lab a / b       | RGB                                                                    |
| ------------------- | --------------- | ---------------------------------------------------------------------- |
| Shadows (L*<18)     | a +9.2, b −3.6  | **(35,25,36)**, plum-violet. **Blacks are never neutral.**             |
| Midtones (L* 40–60) | a +11.5, b +3.9 | (126,110,114), slightly rosy-warm                                      |
| Highlights (L*>85)  | a +0.4, b +5.5  | **(240,230,221)**, warm cream. Pure white is rare and saved for glows. |

### Palette signature (palette sheet)

- Every video's darkest cluster sits in **#1f1428–#2a1b3d** (plum navy).
- The cool workhorse is **saturated ultramarine**: `#3348c7`, `#4449c2`, `#2234b9`, `#352f8a`. Not cyan, not grey-blue.
- The warm workhorse is **burnt orange / amber**: `#e28245`, `#d69b4c`, `#b67b3d`, `#cb5335`.
- The light cluster is **cream**: `#f0e3cd`, `#e5ddcc`, `#eddbc1`.
- Greens are yellow-leaning: `#a8be46`, `#609a4b`, `#85b27f`.
- Scene palettes:
  - **canyon / golden**: `#bf3827 #e28245 #f0e3cd` with `#343086` shadow;
  - **sea day**: `#5f8be1 #e0eeea` + orange sail accent `#e28245`;
  - **night**: `#192489 #3348c7 #8599f0` + warm practical `#ab6f33` / `#ffb35c`;
  - **interior wood/mine**: `#482c1f #8b5c35 #d0ae77`;
  - **neon**: `#18152b #59437a #c84f41` + magenta `#e0308a`;
  - **office**: `#0c228c` carpet + `#e8e7e5` walls + `#85b27f` tile.

### Colour and story beat (`hsv_curves.png`)

- **Warm and cool alternate in blocks of 3–10 s.** Warm share and cool share are almost perfectly anti-correlated: the scene flips, it does not drift.
  - StormOil: 0–25 s cool day sea, 25–30 s warm deck, 30–42 s cool storm, 42–52 s warm galley, 52 s+ cool night payoff.
  - Railroads: warm canyon, blue sky cutaways, warm, then a purple sunset payoff.
- **Payoff = a brightness and saturation lift**, not a darkening:
  - StormOil: V 0.65 → 0.80 and S 0.58 → 0.75 in the last 15 s;
  - GraveBell: V 0.55 → 0.74 at the 52 s sunrise;
  - Jar: V 0.47 → 0.70 at the end;
  - Railroads: V 0.62 → 0.72.
- Only Crash goes dark for its payoff (night crash, V 0.28). That is the exception, and it is the weakest look.
- Saturation stays at 0.45–0.75 almost the whole time. **No desaturated "flat grey" scenes exist**, except Crash's storm (S 0.25–0.30). Our v1 overcast day sat at about 0.12. That is the main reason it read as "not Rick".
- "Problem" and "mockery" beats get a tonal change of scene (night, interior, dusk), not a desaturation.

### Grade spec (final colour pass in linear space, before tonemapping)

- **Tonemap.** ACES filmic (`THREE.ACESFilmicToneMapping`), exposure 1.0–1.1. AgX also works but desaturates too much.
- **Lift / gamma / gain** (as a LUT or a small shader):
  - lift `+(0.030, 0.012, 0.035)`, which gives plum blacks: target p1 ≈ RGB (30–40, 22–28, 34–42);
  - gamma `(1.00, 0.98, 1.02)`;
  - gain `(1.02, 0.99, 0.95)`, which gives cream whites: cap at about `(242,232,220)` except emissive.
- **Saturation.** 1.15–1.25 overall, with **vibrance** on low-sat pixels: `+0.25 × (1−S)`. Target mean HSV S 0.45–0.60.
- **Contrast.** Target L* std ≈ 20 (S-curve, pivot 0.45, strength 1.1).
- **Black and white floors.**
  - Never below L* 2 except in vignetted corners.
  - Highlights clip on ≤3 % of the frame, and only on emissives or sun.
- **Per-time-of-day overrides:**

| Time of day | Shift / saturation                                                   | Shadow tint           | Practicals and light             |
| ----------- | -------------------------------------------------------------------- | --------------------- | -------------------------------- |
| Night       | Hue shift −10° toward ultramarine on everything below L 50, sat ×1.1 | `(0.10, 0.12, 0.35)`  | Warm, saturated `#ffb35c`        |
| Golden      | Gain `(1.08, 0.97, 0.85)`, sat 1.2                                   | `#2a1b3d`             | Sun disc white-yellow with bloom |
| Neon        | Gain `(1.0, 0.95, 1.08)`                                             | Deep indigo `#18152b` | Emissives `#ff3fa0 #ffd23f #6cf` |

---

## 3. Light

- **Key direction.** Mostly a **3/4 back or side sun at 20–35° elevation**. This gives long cast shadows toward camera (Cart 40–50 s, PinkCell, Railroads canyon). Top-down noon is rare.
- **Interiors use one visible practical:** hanging bulb (IdeaZone), lanterns (Mine), barred window (PinkCell).
- **Shadows.**
  - Family B has soft sun shadows (penumbra about 3–6 px at 1080) and dark contact AO.
  - Family A has softer, painterly shadows, sometimes faked as gradients.
  - Shadow colour is always tinted violet-blue (day) or deep navy (night).
- **God rays / light shafts.** Common:
  - PinkCell window shafts;
  - Pachinko alley spill;
  - StormOil 60 s searchlight beams;
  - Railroads 55 s anamorphic streak;
  - Mine lantern cone (c5, ref 11);
  - Crash 45 s headlight haze.
- **Fog and haze.** Strong atmospheric depth on every exterior:
  - distant hills shift toward the sky colour at 40–70 % mix;
  - the horizon band is lighter.
  - Night uses blue-violet fog. Interiors use light warm haze in the mine.
- **Bloom and glow.**
  - Always on emissives: lamps, neon, sun, gold objects, fire, the lit rail edge.
  - The bloom is wide and soft, with a halo around **1/8 of the frame width** on the sun and lamps (Railroads 60 s headlight, Jar 51 s chandelier).
- **Night lighting.**
  - The scene is lit, not black: L* mean around 35–45, never the v1 near-black.
  - Moonlight is ultramarine; practicals are warm amber, which gives strong complementary contrast.
  - Snow and wet ground reflect the practicals: Pachinko has wet-asphalt neon reflections, Crash has a wet road.
- **Practical lights.** Every interior and night scene has 2–6 visible practicals (bulbs, lanterns, lit windows, lamp posts, neon). They are both composition points and light sources.

### Three.js spec

- **Sun.**
  - `DirectionalLight`, intensity 3.0, colour `#ffe2b8` (golden: `#ffb873`), elevation 25°, azimuth 120–150° from camera (3/4 back).
  - Shadow map 4096, PCFSoft, radius 4, bias −0.0005, normalBias 0.02.
- **Fill.** `HemisphereLight`, sky `#6b7fe0`, ground `#a0614a`, intensity 0.8. The fill must be blue-violet, not white.
- **Fog.** `FogExp2`:
  - colour = horizon sky colour (day `#c9d4ef`, golden `#f2b48a`, night `#2a3590`);
  - density 0.018–0.030 for 50 m sets.
  - Better: a height fog in the post shader, `fogAmount = (1−exp(−d·0.02)) · exp(−max(y,0)·0.15)`.
- **God rays.**
  - Use a GodRaysEffect (postprocessing lib) from the sun or window mesh:
    - density 0.9;
    - decay 0.93;
    - weight 0.4;
    - exposure 0.35;
    - samples 60.
  - Or cheap additive cone meshes: gradient alpha 0.15 → 0, colour = key light.
- **Bloom.** `UnrealBloomPass` / `postprocessing` BloomEffect:
  - luminance threshold 0.85 (on HDR, before tonemap);
  - smoothing 0.2;
  - intensity 0.9 by day, 1.4 at night;
  - mipmap blur radius 0.75.
  - Emissive values are 2–6 for lamps and neon, 8 for the sun or explosion core.
- **Night.** Moon directional 0.8 `#7f8cff`, hemi 0.5 (sky `#3340b0`, ground `#20183a`). Practicals are `PointLight` `#ffb35c`, intensity 4–8, decay 2, plus an emissive bulb mesh plus bloom.
- **Wet or reflective floors at night.** `MeshStandardMaterial` roughness 0.25 on the ground, or SSR.

---

## 4. Post effects

- **Depth of field.**
  - Used on close-ups and over-the-shoulder shots:
    - Jar 15 s, balcony background soft;
    - Cart 5–15 s, wall behind the characters;
    - Mine interiors;
    - StormOil 45 s galley;
    - Office 30 s.
  - The background blurs moderately: equivalent to f/2.8 at 50 mm, bokeh discs about 10–25 px. Foreground props are sometimes also blurred.
  - Wides keep everything sharp.
  - Measured proxy: Laplacian variance of the top third is 9–58 % of the middle third (median about 30 %). Part of that is sky, but it confirms soft backgrounds.
- **Vignette.**
  - Corner/centre luminance ratio: median 0.73.
  - Strong in night and interior shots (IdeaZone 0.38, Pachinko 0.50) and mild in bright day (Burglar 0.93).
  - So: an **adaptive vignette**, darker for night and interiors.
- **Grain.** No deliberate film grain. Flat-region residual noise is very low (0.03–0.10 DN in flat areas); higher values (Cart, Mine 0.27–0.30) come from texture. YouTube compression smooths everything. **Skip grain**, or use ≤1.5 % to fight banding in gradients.
- **Chromatic aberration.** None seen.
- **Motion blur.**
  - Heavy on whip pans and transitions, plus speed lines and streaks on fast objects (Railroads 55 s, Coaster 49–51 s glowing trail).
  - **Cross-dissolve and double-exposure transitions** are common: Jar 5 s, 61.5 s; StormOil 50 s; Office 15 s; Burglar 25 s.
- **Lens flares.**
  - Sun flares and anamorphic streaks on golden and sunset shots (Jar 30 s, 56 s; Railroads 55 s).
  - Searchlight beams at night (StormOil 60 s).
  - Not on every shot.

### Spec

| Effect                                                                | Close-up / OTS                                                                                                  | Wide / day  | Night / interior |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------- | ---------------- |
| DOF (BokehPass / DepthOfFieldEffect)                                  | Focus on the character plane; focal length/aperture tuned so bokeh max is ≈ 20 px at 1080 w; foreground blur on | Off         | As close-up      |
| Vignette (darkness / offset)                                          | —                                                                                                               | 0.25 / 0.35 | 0.45 / 0.30      |
| Grain                                                                 | 0.012 (anti-banding only)                                                                                       | 0.012       | 0.012            |
| Motion blur (velocity buffer or 8-sub-frame accumulation in Remotion) | Shutter 180° on camera moves; whips at 360°                                                                     | Same        | Same             |
| Flares                                                                | Lens-flare sprite on sun in golden-hour shots only, intensity 0.6                                               | Same        | Same             |

---

## 5. Set dressing and the key object

- **Density.**
  - A typical frame holds **15–40 distinct readable objects**:
    - Cart 20 s: grass, rope coil, cart, 3 characters, tower, wall, banners, roof;
    - Office 20 s: about 30 props;
    - Pachinko 0 s: neon sign, lit shops, crowd, lamps, plants, crates.
  - Every frame has three depth layers plus sky:
    - **foreground** (grass blades, railing, table edge, lamp post, out-of-focus prop);
    - **subject layer**;
    - **detailed middle ground**;
    - **atmospheric background**: hills, skyline, castle, mountain, painted clouds.
  - Empty floor never covers more than about 25 % of the frame.
- **Foreground framing.** Bars (PinkCell, Jar 35 s portcullis), hanging lamps at the top edge, grass at the bottom, door frames. Corners are dark or busy, never flat.
- **Signs and text in the world.** Constant and legible, with a story function:
  - "TREE TOWING CASH ONLY"; "SHERIFF OFFICE"; "SURE THING MINE"; "PRIZE HALL"; "PACHINKO"; "CAREER DEVELOPMENT ROOM"; "STORM OIL"; "DON'T HIT THIS TREE";
  - a newspaper headline ("The Clickety Clack Line").
  - Style: serif or western lettering, cream on dark or red, with a drop shadow. Large: 15–30 % of the frame width.
- **Key-object readability** (Jar dragons, rail gap, oil pot, stud of gold, cart of rockets). Rick uses these tools:
  1. **Size.** Push in until the object takes 25–45 % of the frame (Jar 49–52 s top-down pendulum; Mine 0 s gold nugget).
  2. **Colour isolation.** The object is warm gold or orange against a cool or neutral set:
     - gold jar on blue-grey stone;
     - yellow rocket fan on blue sky;
     - green oil in an orange pot on a blue deck.
  3. **Light and glow.** The object is emissive or specular and blooms:
     - the lit rail edge glows yellow (Railroads 40–55 s);
     - the Coaster track gets a **glowing trail tracer** along the path (49–56 s);
     - the Mine nugget has a light cone (0 s).
  4. **Centre and leading lines.** Rails, roads and planks converge on it.
  5. **Value contrast.** The brightest highlight in the frame sits on the object.

### Spec

- The key object gets `emissiveIntensity` 0.3–0.6 in its own hue plus bloom, a 10 % saturation boost (masked by object ID), and a rim or specular boost.
- Everything else gets an object-ID "focus" mask:
  - other objects get **−8 % saturation and −5 % value**;
  - the object keeps the grade.
- Use a **tracer**: an emissive tube or ribbon along the motion path, `#ffd23f`, intensity 4, fading over 0.8 s, for "this is the mechanism" beats.
- Every set needs ≥1 foreground element within 1.5 m of camera, ≥10 dressing props in the subject layer, and a 2-layer background (mid set plus painted or blurred far set with fog).

---

## 6. VFX payoffs

| Short                | Payoff                      | Style                                                                                                                                      | Duration                                                         |
| -------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| Coaster 61–63 s      | Explosion → mushroom cloud  | Toon-PBR volumetric: **white flash (1 frame block) → orange fireball → brown-red cap + white shock ring + dust skirt**                     | Flash 0.25 s, fireball 0.5 s, mushroom holds 1.5 s until the cut |
| Jar 45–48 s, 61–64 s | Tower collapse / earthquake | Pink-cream billowing smoke column (soft spheres), flying debris chunks, birds; crack with **glowing lava-gold line** through ground strata | 3 s collapse; crack 2.5 s                                        |
| StormOil 40–60 s     | Giant wave                  | Stylized ultramarine wave with **white drawn foam lines** (toon), rain streaks, searchlight beams, bloom                                   | Builds over 10 s, hero wave 3–4 s                                |
| Railroads 55–62 s    | Rail kinks sideways, train  | Rails glow orange-hot where bent; black smoke column (soft volumetric)                                                                     | 3–5 s                                                            |
| Cart 50–60 s         | 82 rockets                  | Gold rods in a radial fan, white-hot ignition flare, then white-smoke contrails across the blue sky                                        | Ignition 1 s, fan 2 s, contrails 3 s                             |
| Crash 30 s           | Tornado / debris            | Grey swirl with a blue sky hole, flying debris                                                                                             | ~2 s                                                             |
| Mine 0 s, 55 s       | Gold                        | Gold glow cone and sparkles, a gold vein glows                                                                                             | 1–2 s                                                            |

### Style rules

- VFX are **saturated and bright** (white-hot core, warm mid, dark smoke edge).
- Every VFX payoff is **brighter than the surrounding shots** (V +0.1 to +0.3).
- Smoke is soft spheres with toon shading, not realistic. Sparks and debris are chunky.
- The flash peak always clips white for 2–6 frames.

### Spec

- Explosion = an additive **flash sphere** (emissive 10, scale-up over 6 frames, fade over 8) plus a **fireball of instanced toon spheres** (emissive orange `#ff8a2a` → `#c2401a`, rise 2 m/s) plus **smoke spheres** (`#5a3a3a` → `#8a6a6a`, alpha 0.9, slow expansion) plus a shock-ring torus (white, opacity 0.6 → 0 over 0.6 s).
- Bloom intensity ramps to 2.0 during the flash.
- Camera shake: amplitude 0.04 → 0, over 0.5 s.

---

## 7. Where Rick is weak and how we beat him

1. **Inconsistent render style between Shorts, and even within one.**
   - Seen in: Coaster 35–45 s looks like a default Planet-Coaster screenshot (blotchy low-res grass texture, flat lighting, crop c5), while Jar is a lush painted diorama. PinkCell mixes toon characters with near-photo prison sets.
   - **Upgrade:** one locked look (family A toon-ink plus the grade above) on every set, applied by one post stack, so every frame looks "Jar-tier".
2. **Characters float; their contact with the ground is weak.**
   - Seen in: Railroads 0 s (no ground shadow, c5); Crash 0 s (tiny character, no shadow); Coaster 50 s.
   - **Upgrade:** always-on contact shadow, character light-tint matching, and set-shadow receiving on every shot (Rick only does this in PinkCell).
3. **Muddy dissolves and double exposures.**
   - Seen in: Jar 5 s and 61.5 s; StormOil 50 s (soap-bubble overlay mush, S drops, V 0.97 blown out); Office 15 s; Burglar 25 s (smeared texture).
   - **Upgrade:** motivated whip pans or match cuts with motion blur. Never hold a 50/50 blend frame for more than 4 frames.
4. **Blown highlights and flat white interiors.**
   - Seen in: Office 20–25 s (10 % of pixels clipped; ceiling and walls pure white, no light direction); Burglar and StormOil, 10 % clipped.
   - **Upgrade:** a cream gain cap (`240,230,221`) plus a visible window or ceiling-light direction with violet shadows in every interior.
5. **Murky grey night and storm shots.**
   - Seen in: Crash 45–60 s (S 0.25, V 0.28, low-contrast grey rain); IdeaZone (L* mean 25, crushed blacks at p1 2.3, characters hard to read).
   - **Upgrade:** use the ultramarine-night grade (moon blue plus warm practicals), and keep the face at L* ≥ 70 with a soft key on the character.
6. **The key object is sometimes lost in a busy frame.**
   - Seen in: Railroads 5 s (a confusing blue plane, unreadable); Burglar 40 s (abstract slipper close-up); Cart 15 s (rods blend into grass).
   - **Upgrade:** the object-ID focus mask (desaturate the rest by 8 %), an emissive or tracer on the key object, and a ≥25 %-of-frame push-in.
7. **Compression-soft and low-res assets in family B.**
   - Seen in: canyon walls with stretched texture (Railroads 0 s, c5); Crash foliage clumps that read as noise (c3).
   - **Upgrade:** procedural or drawn line-detail textures (no stretched bitmaps), plus the outline pass. Render at 1080x1920 with 2x SSAA so lines stay crisp after YouTube compression.
8. **Lighting is uncinematic in some wides.**
   - Seen in: Coaster day shots and Crash day; flat noon sun, no haze gradient, saturated green floor covering 40 % of the frame.
   - **Upgrade:** 3/4 backlit low sun, height fog, foreground framing element, and graded greens toward yellow (`#a8be46`).

---

## 8. Premium-look recipe (Three.js / Remotion stack, in order)

1. **Toon material with tinted ramp.**
   - Lit `(1.05,0.98,0.90)`, mid `(0.80,0.78,0.86)`, shadow `(0.42,0.40,0.62)`.
   - Soft steps at 0.35 / 0.72.
2. **Lights.** Low 3/4-back warm sun (25°, `#ffe2b8`, 3.0, PCFSoft 4096) plus violet hemi fill (`#6b7fe0` / `#a0614a`, 0.8). At night: moon `#7f8cff` plus warm practicals `#ffb35c`.
3. **N8AO / SSAO.** Radius 0.6, intensity 1.2, AO colour `#2a1b3d`.
4. **Outline pass** (depth + normal Sobel). 2 px, colour = scene × 0.22 mixed 30 % with `#1b1640`. Characters excluded.
5. **Height fog.** Density 0.02, colour = horizon sky.
6. **God rays** where a window or sun is visible: density 0.9, decay 0.93, weight 0.4.
7. **Bloom.** Threshold 0.85, intensity 0.9 (day) / 1.4 (night), radius 0.75. Emissives at 2–6.
8. **DOF on close-ups only.** About 20 px max bokeh, focus on the character plane.
9. **Tonemap.** ACES, exposure 1.05.
10. **Grade.**
    - Lift `(+0.030,+0.012,+0.035)`, gain `(1.02,0.99,0.95)`, saturation 1.2 plus vibrance 0.25, S-curve 1.1.
    - Targets: p1 L* ≈ 7, p99 L* ≈ 93, mean S 0.45–0.60.
11. **Key-object focus mask.** Others −8 % sat, −5 % val.
12. **Vignette.** 0.25 (day) / 0.45 (night, interior).
13. **Grain.** 0.012 (anti-banding only). Motion blur on camera moves (180°).
14. **Characters.** Unlit planes × per-shot light tint (35 %), receive shadows at 0.45, contact blob 0.55, outline 10–14 px `#231a1c`.

### Acceptance check per frame

Run `tools/world/measure.py` on our renders:

- mean S 0.42–0.62;
- L* std 18–23;
- p1 L* 4–12;
- clipped ≤3 %;
- the darkest k-means cluster has a ≥ 6 (plum);
- warm and cool shares are both >15 % across a 10 s window, or the scene deliberately flips.
