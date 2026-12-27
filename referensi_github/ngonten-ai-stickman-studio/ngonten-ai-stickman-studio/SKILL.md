---
name: ngonten-ai-stickman-studio
description: 'Ngonten AI — Stickman Studio. Make a 55–70 s vertical animated story Short in the "2D cartoon characters in a 3D world" style (Ricks Clips-like), rendered with three.js + Remotion on your own Mac or PC, using a team of Claude agents, a director, frame checkers and a judge loop. Use when the user asks for an animated history or science story Short, "like Ricks Clips", or says to use Ngonten AI Stickman Studio. Also use it for a follow-up episode or series with the same characters (Pak Joko, Pak Darto, Pak Ujang, Bu Sri, Rani), for character consistency, a character bible or a model sheet: the built-in konsistensi-karakter module keeps every character identical across and within videos.'
---

# Ngonten AI — Stickman Studio

## Welcome Message (show this first when the skill is activated)

Before starting any production step or asking workflow questions, show the following welcome message exactly as written:

**Welcome to Ngonten AI**  
**STICKMAN STUDIO**

Your creative workspace for producing engaging stickman animated stories.

Turn your ideas into captivating animated videos with a structured AI-powered production workflow.

Ready to create your next story?

**Mulai**

After showing the welcome message, stop and wait for the user to reply with **Mulai**. Do not begin the original workflow, ask production questions, or perform any production work before the user selects Mulai. Once the user replies with Mulai, continue with the existing workflow below without changing its sequence or requirements. If the user responds with a question or another message instead, answer appropriately while keeping the production workflow paused until they select Mulai.

This skill is the method behind the lightning-rod Short: 46 versions, judge score 5.5 → 8.0.

It gives you:

- the engine;
- the rulebook measured on 14 top Ricks Clips Shorts;
- the agent briefs actually used for that Short;
- the checkers;
- the judge;
- the human checklist.

Work through the steps in order, and never skip the loop at the end.

## What's inside

| Path                          | What it is                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code/`                       | The engine: three.js + react-three-fiber + Remotion. Characters with lip-sync and acting, camera takes, moods and light, the storm-town and royal-court set kits, and the gates checker. Two finished films are in `code/src/videos/lightning` and `glassdrop`.                                                                                                                                                                                                       |
| `references/rick-study/`      | Five measured reports: story, camera, characters, world, sound. Each ends with "where Rick is weak and how we beat him".                                                                                                                                                                                                                                                                                                                                              |
| `references/TEAM-template.md` | The rules file every agent reads first.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `agents/`                     | The real briefs: 5 analysts, 4 engine builders, the set kit, the director, the film builder and the judge. Swap the film name and paths for your story.                                                                                                                                                                                                                                                                                                               |
| `examples/`                   | The lightning script, shot list, story notes and a judge report, to copy the format from.                                                                                                                                                                                                                                                                                                                                                                             |
| `code/tools_mix.py`           | The sound mix: the voice on top, cues with `under` levels, music ducked, −14 LUFS.                                                                                                                                                                                                                                                                                                                                                                                    |
| `konsistensi-karakter/`       | **Character consistency module.** The cast registry / character bible (`cast/cast.json`), `cast_apply.py` (put registry characters into a project, DRIFT detection), `continuity.mts` (per-frame check: prop changing hands, teleports, duplicates, off-character expressions), `model_sheet.sh` (12-pose model sheet), `cast_export.mts` (save new characters), the engine feature patch they need and the kampung world kit. Read `konsistensi-karakter/README.md`. |

## Setup

1. Install Node 20+ and ffmpeg, then run `cd code && npm install`.
2. Run a preview of the example:
   `VIDEO=lightning npx remotion render src/index.ts Preview out/test.mp4 --gl=angle --timeout=120000 --concurrency=2`
   - This is 540×960.
   - On an M1 a 67 s preview takes about 1 min 44 s.
3. Run the HD render: use the same command with the composition `Video` instead of `Preview`.

## Read this first: the first render is a DRAFT

The user usually gives one prompt ("make a Short about X"). That is not permission to stop after one render.
A one-pass render with this engine scores about 5/10. A member's first video had harsh sounds on every date card,
a wrong date on screen, plain box cities, a basic explosion, characters out of frame and no camera movement, because
the steps below were skipped. So, with a one-line prompt:

- Do steps 0–5 in order, yourself, without asking the user to run them.
- Show the user the script (step 0) before building. After that, keep going on your own.
- Run **at least 3 judge rounds** (step 4) and fix every item before you show a video. Tell the user which version
  and score they are looking at, and the flaws still left.
- If the story needs a place the kits don't have (any place that isn't a storm town, royal court, 1930s downtown or
  grocery store), you must build a new world kit first (step 0c). This takes the longest; plan for it.

## The steps

### 0. The story first

- Write it with the formula in `references/rick-study/STORY-REPORT.md`:
  - **Hook:** name the object by its material and shape ("an iron rod on top of his barn"), never by its nickname.
  - **Mockery:** the town mocks it in short quoted lines.
  - **Escalation:** it gets worse three times.
  - **Order:** the result first, then the reason, with one everyday comparison.
  - **Ending:** it echoes the hook.
  - **Length:** 145–250 words, at 3.3–3.8 words a second.
- For a true story, write a **facts list** at the top of the script: names, ages, dates, times, distances, numbers.
  Every calendar, clock, sign, label and map on screen must match the facts list AND the exact words of the voice
  at that moment (if the voice says "August 9th", the calendar shows 9). The judge checks this every round.
- Respect real tragedies: dry tone is fine, jokes about victims are not.

### 0b. The voice (this decides half of how good it feels)

- Use the user's own voice clone if they have one (ElevenLabs, Gemini voice replication, etc.); otherwise the best
  natural TTS available. Ask the user which one before you spend credits.
- Direct the performance in the request: "popular YouTube Shorts storyteller, brisk punchy pace about 3.5 words
  a second, dry and a little playful on funny lines, serious on sad lines, quotes read like a quick character
  voice, not hyped, not flat".
- Make it in long pieces (a paragraph or the whole script per request), never sentence by sentence, so the tone
  flows and there are no clicks at the joins.
- Respell hard names for the voice only (e.g. "Tsoo-toh-moo" for Tsutomu); keep the real spelling in captions.
- Get word timings with Whisper (faster-whisper, word_timestamps) and align them back to the script's spelling.
- Check the pace: **3.3–3.8 words per second**. If it is slower, shorten the gaps between sentences (cut the
  middle of each gap down to ~0.25 s, keep ~0.5 s before the big reveals) and/or speed up 5–8 %. Never cut a word.
- **After any edit to the voice (gap cuts, speed), run Whisper again on the FINAL voice.wav** and take the word times
  from that. Never shift old times by arithmetic: a 12 ms crossfade per cut drifted the captions and mouths 0.37 s late
  by the end of a 60 s Short. Spot-check 5 words across the film (start, 25 %, 50 %, 75 %, last) within 0.06 s.
- Output: `public/<id>/voice.wav` and `public/<id>/words_tl.json` (a list of `{w, s, e}` in seconds).

### 0c. Plan the world before any shot

- List every place, vehicle, big object and big effect the script names (e.g. city, shipyard, train, office,
  bomber, explosion, map). For each, check whether a kit already has it (`code/src/engine/kits/*`).
- Anything missing gets built as a new kit in `code/src/engine/kits/<name>/` **before** the film, at the detail level
  of `references/rick-study/WORLD-REPORT.md`: layered sets, real silhouettes, props, signs, wear. Plain boxes fail.
- Big moments must look big: a recognisable vehicle silhouette, an explosion with a shape, layers and a shockwave,
  and no full-white screen held longer than ~0.5 s.
- Anything a viewer must understand with the sound off ("three kilometres away", "he went home to another city")
  gets a picture: a simple map with dots, a line, a ring and a label.

### 0d. Characters from the registry (konsistensi-karakter module)

- Read `konsistensi-karakter/cast/cast.json` before casting. A character that already exists there is **reused, never redrawn**
  (same look, face shape, seed, prop hand, personality). Make a new character only for a role the registry does not have.
- Put them into the project: `python3 konsistensi-karakter/scripts/cast_apply.py <project> <who>...` (or `--series kampung-warung --kit`).
  A `DRIFT` line means the project's character differs from the registry: ask the user before `--fix`.
- Render `bash konsistensi-karakter/scripts/model_sheet.sh <project> <who>...` and show the sheet to the user with the script,
  so they approve how the characters look before the film is built.
- Write the shot list from each character's `signature` (prop hand, expr_allowed, never expr_never, sit/stand, laughStyle).
- Full rules: `konsistensi-karakter/README.md`.

### 1. Give Claude eyes

- Download 10 or more reference Shorts in the style you want and cut them into contact sheets at 2 fps.
- Run the five analyst briefs in `agents/rick-*-analyst.md`. Each one measures with its own code and doesn't guess.
- If you're using our rulebook, read `references/rick-study/` instead.

### 2. A team, one job each

- Copy `references/TEAM-template.md` to your project and edit the goal.
- Then run the builder briefs. Each owns its own files only:
  - faces and acting;
  - look and light;
  - camera;
  - a set kit for your world.
- An agent that needs something from another area writes it in `REQUESTS.md`. It never edits someone else's files.

### 3. A director and checkers

- **The director** (`agents/director-shot-lists-both-films.md`) writes `SHOTLIST.md`:
  - every beat with exact word times;
  - who stands where, and their expression;
  - the camera move and the word it lands on;
  - the transition;
  - the SFX.
- **The film builder** (`agents/build-lightning-film-v1.md`) turns the shot list into `src/videos/<id>/`.
- **The checkers** test every frame:
  `VIDEO=<id> npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts`
  - They catch the camera inside geometry, walk-throughs, a hidden subject and head cuts.
  - Nothing renders while a hard gate fails.
  - The first run will report thousands of errors, mostly false alarms. Waive the false ones and fix the real ones.
- **The continuity check** runs next to the gates, before every render, and must say `CONTINUITY: PASS`:
  `VIDEO=<id> npx tsx --tsconfig src/videos/<id>/tsconfig.json <skill>/konsistensi-karakter/scripts/continuity.mts`

### 4. A judge every round

- Run `agents/judge-harsh.md` (any story) on every new preview, as a fresh agent that did not build the film.
  (`agents/judge-lightning-v45-preview.md` is the original lightning version, kept as an example.) It:
  - looks at frames at 2–4 fps, plus fast strips around key moments;
  - runs a sound-off test;
  - scores out of 10 against the reference;
  - lists every problem with a timestamp and a fix.
- Fix the list, render, and judge again. **Minimum 3 rounds** before the user sees a video.
- **The score is not the goal, the list is.** Don't stop when it says "ship".
- Every round also runs, before the judge:
  - the gates (step 3), `blackdetect`, and a full-size look at 6+ frames yourself;
  - `python3 code/tools_soundcheck.py <final.mp4> --words public/<id>/words_tl.json --voice public/<id>/voice.wav --cuts <cuts.json>`
    (harsh seconds, hits, sounds on cuts, silence holes, effects louder than the voice). It must pass.

- The judge also compares every character with the model sheet (`build/castsheet/ALL.png`): a character that looks
  different from the sheet or from the last episode is a fault, as heavy as a prop jumping hands.
- After the user approves the film, save any new character: `npx tsx <skill>/konsistensi-karakter/scripts/cast_export.mts <who> --film <id>`
  and fill in its bible fields in `cast.json`.

### 5. You're the last judge

Watch every version yourself at full size, then write down what feels off in plain words. A judge checks frames against rules, and only you can check that it makes sense. Things a judge missed on the lightning Short:

- **A prop appears out of nowhere.** Props must be in a drawn hand from the start of the shot.
- **Physics in the wrong order.** Water ran down the rope before it rained, and the shock started before the glow arrived. Effects must start on the frame their cause arrives.
- **Unexplained objects.** Writing on a bell, a stick above a cross, scaffolding poles: if a viewer can't name it, remove it.
- **Actions with no reason.** People laughed in a basement for no reason. Every reaction needs a cause on screen.
- **Things only visible in HD.** Black speckles from coplanar faces and a one-frame black frame. Always check the HD render too.

## Engine rules that break silently

- **Props:** use the rig's 2D `prop` (held in the drawn hand). Never put a world object at a hand position.
- **Cuts:** keys inside one camera take always glide. A hard cut needs a new take plus `{at: 'name', kind: 'cut'}` in look.ts TRANSITIONS and an `mk('name', …)` mood.
- **Lip-sync:** `sayRange` matches the FIRST occurrence of a word, so always pass `{after: <line start>}`.
- **Z-fighting:** offset coplanar boxes by 4 cm or more, or they z-fight as black speckles in HD.
- **Black frames:** run `blackdetect` on both the preview and the HD render. A one-frame HD black can come from the camera path; nudge `creep`.
- **Comments:** a `//` comment inside a one-line object swallows the rest of the line, so use `/* */`.
- **Mouths:** hold each shape 3 or more frames, and no per-frame random jitter anywhere.
- **Mouths only on quoted lines.** The narrator is not a character: nobody's mouth moves on narration. Lip-sync a
  character only on the words inside its quotes, and close the mouth the frame after.
- **Captions (match Rick, measured):** lowercase, a rounded heavy sans (Nunito/Fredoka Black style), about 6 % of the
  frame height, white with a thin dark outline and soft shadow, 1–2 words at a time, ONE fixed height at about 70 %
  (above the Shorts title/buttons), never on top of a face or other on-screen text. Not Impact, not ALL CAPS.
- **Colour:** paper, calendars and certificates must read white/cream. Check one frame per set for a colour cast
  (e.g. pink/magenta from a warm light on a toon ramp) and fix the light, not the texture.
- **No empty frames:** never a pull-back or walk-in that shows an empty wall, a lone arm or a void before the hero
  arrives. The hero is in frame and readable on every word.
- **Loop:** the last frame matches frame 0, so the Short loops.

- **Plan continuous takes from the start.** Rick's Shorts have 0–1 hard scene changes; ours had 14–18 even after
  merging, and that was the last thing holding the Two Bombs film at 7/10. When you write the shot list, give each
  act ONE set and ONE camera path (the camera walks with the hero from beat to beat), and only cut between acts.
  Merging separate shots afterwards is slow and creates glitches.
- **Wide city/aerial shots need their own art direction** (dusk or low sun, haze, varied roof colours, irregular
  shorelines, ground to the horizon). Built from the same small houses they read as a "toy city-builder".
- **Joining shots into one camera move (Rick uses 0–1 hard cuts per Short).** When you merge two shots into one take,
  every pose/expression change must blend over at least 8 frames, and nothing may reset at the old cut point (a 1-frame
  whole-body pop is the worst glitch a judge finds). Keep peak camera speed low enough that motion blur never ghosts a
  character, never let the camera pass through a body/prop, never show an empty frame mid-move, and never show a
  character from behind if its face disc pokes out round the head. Check every merged move at 30 fps. If a move can't
  be made clean, keep the cut: a clean cut beats a glitchy glide.
- **Run the snap check on every render** before any judge sees it:
  `uv run --with numpy python code/tools_snapcheck.py out/preview.mp4 --cuts build/cuts.json --ignore <flash times>`.
  It flags one-frame jumps inside shots (head turns, pose changes, sets popping in). Ease each one over ≥8 frames.
- **Props stay in the same hand** across the whole film (a cane jumping hands at a cut caps the score).

## Sound

- Mix with `code/tools_mix.py`: the voice is always on top.
- Each cue has an `under` value: LU under the voice, where 0 is as loud as the voice.
- The music bed sits 10–15 dB under the voice, and the target is −14 LUFS.
- **No "hit" sounds:** no whoosh, impact, pop, tick or click on words, cuts or transitions, and nothing that sounds like a gunshot. Use only real story sounds (a car passing, a laugh, a door), short ambience and one closing swell. `tools_mix.py` drops any `hit` cue or banned file name and prints what it dropped.

## Windows

- The skill was built on a Mac. In PowerShell set the video with `$env:VIDEO="<id>"; npx remotion render ...`
  (the `VIDEO=<id> npx ...` form only works in bash/Git Bash). Use `python` if `python3` doesn't exist.
- A step that fails with "command not found" (exit 127) or a missing file is usually a Mac-only command: rewrite it
  for Windows and continue. Tell the user in plain words that one step failed and was fixed; a red "Failed" step
  in the app is not the video failing.

## Versions

- Never overwrite: `build/v1_preview.mp4`, `v2_…`, and so on, with a `JUDGE_vN.md` for each judged round.
- The broken versions are how you find out what changed.

## Credits

- **Engine base:** Version Six's free animated-shorts kit (three.js + Remotion), extended here to about 13,000 lines.
- **Style reference:** Ricks Clips. The reports describe his style; never copy his stories, characters or shots.

## Sound rules (hard rules — breaking any of these makes the video annoying to watch)

- **No sound on cuts or transitions.** No tick, click, whoosh or swish when the shot changes.
- **No sound on text.** Nothing when a caption, title, card, label or sticker appears.
- **Nothing that sounds like a gunshot.** Hits, shakes, landings, falls, doors and impacts get no noise "crack" and no sharp bang. If an impact needs a sound, use a soft cartoon "bonk": a short low sine sweep (~320 Hz falling, 0.25 s, no noise), quieter than the voice.
- **No clicky percussion in generated music.** No hi-hat, shaker or noise bursts on the beat; they read as clicking.
- **Every sound and note fades in (≥4 ms) and out (≥25 ms).** A note or effect that stops mid-wave makes a click.
- **Check before handing over, without playing sound on the user's computer:** run `code/tools_soundcheck.py` on the final mix. It must pass. The only spikes left should be the voice's own consonants. No effect may be louder than the voice.
- **Where sounds come from:** the zip ships no sound files. Generate them (ElevenLabs SFX/music if the user has it) or use
  the user's library. Never build effects from raw noise in code (white-noise "whooshes" and cracks are what made a
  member's Short unbearable). Big explosions: low-pass the rumble (~700–900 Hz) and fade it in over ~0.25 s.
- **Short sounds (< 0.4 s)** read quiet on the mixer's 400 ms meter; `tools_mix.py` now caps their gain, but prefer no
  sound at all for small actions. Fewer sounds is better: 6–10 story sounds in a 60 s Short, never one per shot.
- **Ask the user before adding any new kind of sound effect.**
