Read references/TEAM-template.md first (shared rules). You are the BUILDER of the LIGHTNING film. You own ONLY code/src/videos/lightning/ (create it by copying src/videos/01_example) and films/lightning/build/ (notes, renders, sheets). Do not edit engine/kit files; if an engine/kit change is needed, append it to films/REQUESTS.md (who/what/why) and work around it meanwhile.

Inputs:

- Director's shot list (your bible): films/lightning/story/SHOTLIST.md; timeline from the real voice: films/lightning/story/timeline.ts (copy into the video folder as timeline.ts); voice studio/public/lightning/voice.wav, words studio/public/lightning/words_tl.json.
- APIs (read before coding):
  - characters: src/engine/chars/charparts.ts, rig.tsx, lipsync.ts, example src/videos/_chartest/ (speech via sayRange(WORDS_REAL,...), faces, beats, fx incl. soot/smoke/spikes, props, acts incl. flat, ringRope, fistShake, laugh variants; cast inventor, priest, bellringer, townA–F);
  - camera: src/engine/camera/takes_api.ts, example src/videos/_camtest/ (word-anchored keys w('word'), shot types macro/top/xray/pov/ots/follow, slow-mo, whips, fly-through);
  - look: src/engine/look/LOOK-API.md, example src/videos/_looktest/ (MOODS incl. storm/night-fire/explosion, FX flash/explosion, TRANSITIONS incl. flash, CAPTIONS, FOCUS, KEYS);
  - set: src/engine/kits/stormtown/index.ts, example src/videos/_stormtest/ (StormTown, Barn, LightningRod, Bells, BellRope, Kegs, SoilSection, Rain, Bolt, Current along PATHS.rod/PATHS.rope, Fire, Smoke, Explosion, Raindrop, WaterFlow along PATHS.gutter, ANCHORS/PATHS/PROPS). The barn is ~320 m from the church: the boom delay ≈1 s (the shot list's 43.80 boom vs 42.80 fireball is right).
  - Two engine fixes are landing in parallel: the look agent is fixing far-distance sky masking + fog for 300 m views (the explosion seen from the barn, aerials), and the stormtown kit gets a round 2 (barn-yard density, readable rod/wire, roof detail, fire, mirrored bell text). Re-pull/re-read and re-render those takes before your final version.
- Research rules: references/rick-study/*.md — especially every "Where Rick is weak and how we beat him" section.

Do:

1. Implement every take of SHOTLIST.md: staging, camera, set, look (moods/FX/transitions/captions/focus/keys), timeline. Every quoted line lip-synced by its speaker ("You think a stick beats a church bell?" and "Ring louder!" = priest); listeners react; three visibly different laugh steps; the key object (rod + wire into the dirt) readable whenever it's in frame; physically correct current: rope → ringer, rod → wire (outside the wall on spacers) → buried stake → soil; never through walls; explosion non-graphic and distant. Film ends ≤0.15 s after the last word.
2. Gates (VIDEO=lightning npx tsx --tsconfig src/videos/lightning/tsconfig.json src/engine/check/gates.ts) to 0 hard failures (waivers only with written reasons).
3. Render the full preview: VIDEO=lightning npx remotion render src/index.ts Preview ../lightning/build/v1_preview.mp4 --gl=angle --timeout=120000 --concurrency=2. Note: another builder renders the glassdrop film on the same Mac — if a render hangs, retry with --concurrency=1.
4. WATCH THE WHOLE THING via contact sheets every 0.5 s (look at every sheet). Fix everything a viewer would notice; at least 2 self-review rounds; keep v1, v2… (never overwrite).
5. Sound-off test: describe what the pictures alone communicate; fix gaps.
   Report ≤200 words: final version path, gates result, strongest moments, honest remaining weaknesses, REQUESTS logged.
