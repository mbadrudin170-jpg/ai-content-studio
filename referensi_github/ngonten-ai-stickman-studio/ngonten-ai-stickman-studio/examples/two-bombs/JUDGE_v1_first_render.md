# JUDGE v1: Two Bombs (`build/v1_preview_mix.mp4`, 540x960, 61.0 s)

Harsh independent judge. I watched the film as 2 fps sheets next to Rick refs 0m6G8pDtzNs and Mz72MuPgnGY at the same size, then pulled 10 fps strips at the hook, lodge, blast and quote beats, plus full-size stills. Sound was measured only, never played. Previous judge: none.

## Score table

| #   | Row                  | Score | Main reason                                                                                                                                                                            |
| --- | -------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hook (0–2 s)         | 6     | Strong image: mushroom cloud, face visible on frame 0. But his mouth flaps on the narrator's line, so it is a glitch.                                                                  |
| 2   | Clarity, sound off   | 7     | The maps (route, 3 KM, 30 MIN WALK) and calendars carry it. The blast, "3 days later" and the second flash read poorly.                                                                |
| 3   | Camera / cut rhythm  | 6     | About 6 shot changes per 10 s, similar to the refs. But there are dead pulls to empty walls and a 3.5 s certificate hold, and the camera stays at eye level and static.                |
| 4   | Staging / framing    | **4** | Empty frames, a floating arm, his head cut at the bottom edge, he is off-screen on the key action, and the cake and nameplate are cropped.                                             |
| 5   | Acting / lip-sync    | 5     | Mouth moves on narration, his good eye is an empty ring, the blast throw is a stiff upright float, there are no props in hands, and most beats are holds.                              |
| 6   | World detail vs refs | 5     | The Hiroshima street is good. The train, station corridor, walk-in, harbour and old man's room are plain boxes. Interiors are magenta, and set edges have no ink lines.                |
| 7   | Big moments          | **4** | Flat pink cut-out B-29, balloon parachutes, a flat saturated blue sky with black bars, a dust wall that is a flat orange card, and a washed-out second flash.                          |
| 8   | Captions             | 5     | Proper nouns are lowercased, captions sit at 84–93 % height (under the Shorts UI) and jump position, they run 2–4 words where the refs use 1–2, and one sits on top of blueprint text. |
| 9   | Sound                | 5     | The sub rumbles are 5–7 dB louder than the voice under three lines. Otherwise the level is fine.                                                                                       |
| 10  | Overall vs refs      | 5     | Reads as "AI-made Rick-like". A Rick viewer would notice within 3 s, mainly from the colour, captions and plane.                                                                       |

AI-weird glitches: mouth flapping on narration (0.0–1.1 s), a floating disembodied arm (12.2–13.0 s), and his head cut off at the bottom edge (25.6–26.1 s). Two or more glitches cap the film at 6. The lowest row is 4, so the formula allows at most 5.

**OVERALL: 4/10.** That is the formula's 5, docked one more point for the stacked framing glitches. This is not close to "could post on Ricks Clips today".

## Facts check (on screen vs facts list)

- OK: AUGUST 6 1945 MONDAY, the 8:15 clock, 3 KM on both maps, "30 MIN WALK", 7 TUESDAY, 9 THURSDAY, the certificate dates (HIROSHIMA 6 AUG 1945 / NAGASAKI 9 AUG 1945 / JAPAN · 2009), "3 MONTHS", and the nameplate kanji 彊.
- Weak: "3 days later" plays over a **7** page first (39.4 s). A sound-off viewer reads "7 = 3 days later". Flip straight to 9, or show 6→7→8→9 fast.
- Weak: the certificate header is 被爆者健康手帳, which means "survivor health handbook", a booklet, not a certificate. Anyone who reads Japanese will find a framed handbook title odd. Use 認定証 (certificate) or drop the kanji line.
- Weak: the 93 cake (52.5 s) does not show "93". The red blobs on it are unreadable, and the candles are cut by the right edge.
- Missing: there is no 11:02 anywhere. The VO does not say it, but the refs always land a readable clock on a time beat, and the office clock is about 10 px.
- Caption proper nouns are lowercased: "tsutomu yamaguchi", "nagasaki", "hiroshima", "japan", "august". The refs use normal capitalisation ("Japan,", "Friday,", "The captain").

## Sound (measured)

- Mix is −14.0 LUFS integrated, peak −1.5 dBFS, LRA 1.5 LU. Voice file alone is −17.1 LUFS. There is a continuous low bed at about −33 dB in gaps, with no holes and no digital silence.
- `tools_soundcheck.py` flagged "sudden hits" at 20.30, 48.20, 48.25 and 48.30 s. I checked all four against `voice.wav`: they are the voice's own onsets ("Then", "Same"), where the voice jumps from −65 to −13 dB in the same 50 ms window. **Not counted.**
- **Real problem: the deep-rumble cues are louder than the voice.** The non-voice part of the mix hits −11 to −12 dB RMS at 25–26.5 s and 48–50.5 s, while the voice there is −16 to −19 dB. More than 90 % of that energy is below 150 Hz. On headphones this is a big boom sitting on "throws him off his feet" and "Same flash. Same three kilometers. And again". On phone speakers it disappears and only pumps the limiter.
- Story sounds as cued: train 1.9 s, plane drone 17–20.4 s, rumble 25 s, bonk 26.7 s, platform 32 s, room tone 35–46 s, rumble 47.6 s, train at the end. There is nothing on cuts, captions, cards or dates. Good.

## Sound-off read (one line per ~5 s)

- 0–5: A burned, bandaged man stands in a burning city under a mushroom cloud, then a dark train window and a route map with two bomb icons. Clear.
- 5–10: An office with a man and a nameplate, a ship blueprint, a window, then a map drawing a line to Hiroshima with "3 MONTHS". Clear, though the window shot is a filler beat.
- 10–15: Calendar 6 August Monday, then a pink wall and a suitcase with nobody there, then he pops in cheering. The empty wall reads as a mistake.
- 15–20: A street at 8:15; he looks up; a pink plane and two pink discs. The discs read as balloons or umbrellas, not parachutes.
- 20–25: White flash, then the map with 3 KM and 30 MIN WALK. Clear.
- 25–30: A cloud over the street, the back of his head at the bottom edge, a flat orange screen, then he is lying in rubble, small, at the right edge. Burn and burst-eardrums close-up. It took two views to see that he was thrown.
- 30–35: He watches the fire from behind, then a dark station and the route map home. OK.
- 35–40: A dark red wall and a man walking out of frame, then the office, the calendar 7 then 9, and the boss. "Three days later" vs a 7 is confusing.
- 40–47: The quote exchange. Reads well; this is the best section.
- 47–52: A wide office that goes white, then a hazy harbour with a pale blob and a box hull, then the Nagasaki map 3 KM, then he gets up from a wrecked office. The harbour shot does not read as "the bomb hit Nagasaki".
- 52–57: An old man with a cake, then a long certificate hold, then the old man beside it. Slow.
- 57–61: The hook image again, then the train window. It ends on a half-hidden face and does not loop to frame 0.

## Ranked problem list (all of them, worst first)

1. **12.2–13.0 s: floating arm and empty frame.** The lodge pull-back shows only a pink wall, a suitcase and a lone black arm stub poking in from the left edge for about 1 s. Then he pops in, motion-blurred. Viewers read the arm as a glitch, and this alone caps the score. _Fix:_ frame him in the shot from its first frame, sitting by the suitcase and packing it on "Tomorrow", then stand up and cheer on "home".
2. **25.6–26.4 s: subject cut off, then off-screen on the key action.** On "the blast still throws him" only the top of his head shows at the bottom edge. A flat orange card then fills the frame for 0.3 s, and the throw happens upright, small, in a different angle. The climax of the first act is unreadable. _Fix:_ use a medium-wide with him fully in frame, waist up, facing camera with the cloud behind. Show the shock ring crossing the street towards him (cause), then him lifted and tumbling (bent pose, arms up) across frame, then a landing close-up.
3. **0.0–1.1 s: mouth flaps on the narrator's line in the hook.** His mouth opens and closes while the narrator says "He survived an atomic bomb". It reads as him speaking in a different voice. _Fix:_ closed mouth with a stunned expression, mouth shapes only on his quoted lines. Same at 41.0–41.6 s: the mouth is held open on the narrator's "he says".
4. **16.8–20.4 s: the B-29 and parachutes look like toys.** The plane is a flat pale-pink cross with no metal shading. The "tiny" parachutes are huge pale pink discs that read as umbrellas or balloons. The sky is a flat saturated #1030ff blue with three thick black wire bars across it, and roof tiles fill a third of the frame. The refs' skies are soft gradients with puffy clouds. _Fix:_ silver-metal B-29 with a dark outline and a glint, small and high. Make the parachutes small, white, with visible lines and a dangling canister. Use a gradient sky with clouds, and reduce the wires to thin lines.
5. **Captions at 84–93 % height, under the Shorts UI.** "day.", "he goes home.", "at 8:15", "august 6th,", "3 days later,", "wrapped in bandages," and "both bombs." sit at about 93 % (y ≈ 890/960). The rest sit at 84 %. The refs keep captions at about 70 % and never jump position. On a phone, the channel name and title cover the lower 15–20 %. _Fix:_ one caption position at about 68–72 % height, 1–2 words per caption like the refs, a heavier rounded font, and normal capitalisation.
6. **Sub rumbles louder than the voice (25–26.5 s, 48–50.5 s).** These run 5–7 dB over the voice, as measured above. _Fix:_ rumble at −28 to −30 dB under the voice with sidechain ducking, high-pass at 35 Hz, and a little 80–150 Hz so phones hear it softly.
7. **Grade: interiors are pink and magenta.** The office walls, lodge walls, calendar pages, certificate paper, station platform and train carriage are all mauve. The refs use clean saturated greens, blues and creams with white paper. The whole film looks like one dusk filter. _Fix:_ neutral white paper, a clean green or cream office, and save the warm and red tones for the burning city only.
8. **35.9–37.5 s: walk-in is an empty, plain frame.** A dark red wall and grey void; he exits frame left, leaving about 0.5 s of nothing on "he walks back". _Fix:_ a Nagasaki street or office doorway with signs, coworkers turning to stare, and him walking in towards camera.
9. **48.4–49.2 s: second flash is weak.** A hazy harbour with a pale pink blob behind a box warehouse and a red box hull floating on a flat plate. It does not read as "the same bomb hit Nagasaki". _Fix:_ a big, designed second mushroom cloud over a dressed hillside city seen from the office window, the same design as Hiroshima so "same flash" pays off visually.
10. **Hard, blunt cuts.** The refs blend shots with quick motion-blur pushes and crossfades. v1 hard-cuts nearly everywhere, plus odd ghost wipes at 13.0 s and 56.5 s. _Fix:_ a consistent 4–6 frame push-blur transition style, and no stray ghost wipes.
11. **5.9–9.4 s: name and ships shots.** The nameplate is huge in the foreground with 山 cut off by the left edge. The ships beat is a blueprint whose text collides with the caption ("he designs ships" sits on "CARGO SHIP / NAGASAKI 1945"). The window shot is a dark lamp cone, warehouse roofs and tiny cranes. _Fix:_ a smaller nameplate, fully in frame. Show him at the drafting table with a pencil in hand, drawing a hull, and keep the blueprint text above the caption zone.
12. **World plainness vs the refs.** The train is a flat dark box with a pink window band. The station is a purple floor and dark corridor with one extra. The harbour uses box warehouses. Set edges have no black ink lines, while the refs outline everything (ship rails, desks, doors). _Fix:_ outline pass on sets, wood and metal wear, signage, and 3–5 extras per public place.
13. **Acting is mostly holds.** On "his eardrums burst" his hand at his ear reads as scratching his head. The burn reads as a blush. His uninjured eye is drawn as an empty ring (40–46 s), which looks blind or odd. There are no props in hands anywhere. _Fix:_ hands clamp both ears with a wince. Make the burn a darker, textured red-brown, the normal eye a filled dot, a suitcase in hand at the station, and a pencil at the drafting table.
14. **39.4 s: "3 days later" over a 7 page.** _Fix:_ see Facts.
15. **52.0–53.0 s: cake shot.** "93" is not readable, the candles are cut by the right edge, and the old man is cut by the left edge. _Fix:_ centre the cake with "93" piped large, and frame him fully.
16. **52.9–56.4 s: certificate hold is about 3.5 s of a near-static purple frame.** It is the most boring stretch. _Fix:_ 1.5 s max on the certificate with a push, then him proudly beside it. A Japanese headline that matches the English is covered under Facts.
17. **60.0–61.0 s: no loop.** The last frame is a train window with a half-hidden face, and frame 0 is the bandaged man before the cloud. _Fix:_ end on the same framing as frame 0, or start frame 0 on the train window, so the last word cuts cleanly into the first frame.
18. **Hook logic.** He is bandaged in front of the Hiroshima cloud while it is still rising. The bandages came later, and a sharp viewer will notice. _Fix:_ burned but not bandaged in the Hiroshima hook, or set the hook at the Nagasaki office window.
19. **47.0–47.6 s: the "window turns white" wide.** Both characters are about 60 px tall and the clock is unreadable. _Fix:_ over-the-shoulder towards the window with both faces readable, and the flash blooming through the glass.

## a member failures: repeated or not

- Wrong dates: **not repeated.** All dates are correct.
- Unclear "3 km": **fixed.** The map shows 3 KM plus "30 MIN WALK".
- Tiny captions: caption size is now OK, but they are **too low and lowercased, the same as a member
- Out-of-frame characters: **repeated** at 12.2 s, 25.6 s, 37.0 s and 52.5 s.
- Plain cities: Hiroshima street is fixed. **Repeated** in the station, walk-in and Nagasaki harbour.
- Basic explosion: the first cloud is better. **Repeated** in the flat orange dust card and the weak second flash.
- Harsh sounds: no clicks or gunshot hits, but the **sub rumbles overpower the voice**, a softer version of the same problem.

## What got worse since the previous judge

No previous judge (v1).
