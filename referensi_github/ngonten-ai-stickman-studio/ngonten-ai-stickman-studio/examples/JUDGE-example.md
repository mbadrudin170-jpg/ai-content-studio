# JUDGE v46: "Lightning" Short (540x960 preview with final mix, 30 fps, 67.1 s)

**Score: 7.9 / 10.** For calibration: v41 scored 8.0 and v45 scored 7.7.

v46 removes the worst v45 tells:

- The barrels no longer rain from the ceiling or hang in mid-air.
- The black hair blob at 47.55 s is gone.
- The tally glyphs are gone.
- The explosion boom is now in sync with the blast.

It is still not above v41. Three things stop it:

- **A claimed fix is not in this file.** The rope2 glow gap at 53.5 s is still there.
- **The vault walk-in still looks merged.** The villager's head still pokes out of the priest's hat.
- **The rest of the v45 list is untouched:** the glow bar sits off the rope, the landing is stiff, the canopy floats, there are sticks on the roof, the bell model looks doubled, and the explosion has no fireball.

The sound mix is on spec: -14.0 LUFS integrated, -1.3 dBTP true peak, LRA 2.0.

## Method

Same method as v45:

- **Contact sheets:** 4 fps over the whole film.
- **Strips:** 6-30 fps strips of 36.4-41.6, 37.0-38.0 (30 fps), 39.0-40.6, 23.0-25.3, 25.1-27.3, 42.4-44.0, 47.2-48.2, 52.6-56.3 and 61.9-67.1 s.
- **Gap check:** a 30 fps crop of 53.3-54.3 s.
- **Full-resolution crops:** 8.6, 25.45, 25.5, 26.8, 39.3, 54.0, 54.9 and 66.9 s.
- **Frame comparison against v45:** PSNR (a pixel-similarity score) at 37.7 s and 53.6-54.1 s.
- **Audio:** EBU R128 loudness, 50 ms mix vs. voice-stem windows, and a 120 Hz low-pass level track.

## Verified fixes

| Fix                                           | Status                                                                                                                                                                     |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vault fills by time-lapse                     | **Done.** Jump cuts at 39.17, 39.57 and 40.33 s. No barrel drops or floats.                                                                                                |
| Tally glyphs removed                          | **Done.** "90 TONS" is still painted on the wall in English.                                                                                                               |
| Arms of the fallen ringer flop onto the floor | **Partly.** The arm no longer reads as an antenna. It still sticks up bent at the chest (26.8 s), and the body still lands as a rigid board.                               |
| Rope lighting unified                         | **Mostly.** The rope reads warm orange-red in the lit room (8.6 s, 25.2 s) and dark maroon in the storm room (54 s). That is acceptable as a lighting difference.          |
| Grip at chest height                          | **Partly.** In the x-ray frames the rope wraps at the chest (25.45 s). In normal frames the hand is still a nub beside the cheek, half hidden by the head (8.6 s, 54.0 s). |
| Hard cut at 47.6 s                            | **Done.** No stray blob. A whip-push blur remains at 47.95 s; that is acceptable.                                                                                          |
| Hard cut at 64.15 s                           | **Done.** The new angle still shows outside sky and landscape at the left edge, but now it reads as the door opening. Minor.                                               |
| Explosion boom at 42.88 s                     | **Done.** The low-frequency peak is -15 dBFS at 42.95 s, on the white glow.                                                                                                |
| Louder zaps                                   | **Slightly.** At 25.55 s the zap is about -20 dBFS against the voice's -34 (about +3 dB on v45). The 54.9 s zap is still around -19 to -24, under "through".               |
| New strike sound at 56.38 s                   | **Weak.** At 56.4-56.45 s the mix is -14/-12 against the voice's -15/-13. The crack is barely above the narration.                                                         |
| Rope2 glow emerges straight away              | **NOT in this render.** See problem 1.                                                                                                                                     |

## Remaining problems (ranked)

1. **The rope2 glow gap is still there (53.47-54.07 s).**
   - What I see: at 30 fps the bell shot shows the glow reaching the bottom of the rope by 53.3 s. The cut to the ringer lands at 53.47 s. Then the rope stays fully dark for 18 frames until the glow appears at the ceiling at 54.07 s. A viewer sees the same event twice, with a dead pause between.
   - Frames differ from v45 (PSNR about 27 dB), so it was re-rendered, but the change did not take.
   - Fix:
     - Check that the rope2 glow start is tied to the cut frame (53.47 s), not to the old cue.
     - Also stop the bell-shot glow about a third of the way down, so the event is not shown completing twice.

2. **The vault walk-in still merges into the priest (37.4-38.0 s).**
   - What I see:
     - The carrier walks from the right straight at the priest and passes behind him at almost zero depth.
     - From 37.53 to 37.97 s his tricorn and face poke out of the top of the priest's hat. It reads as a two-headed priest.
     - An orange keg appears behind the priest at about 37.87 s.
   - Fix: route him at least 1 m behind the priest, or have him exit frame right toward the stairs, and keep his hat below the priest's brim line.

3. **The rope glow is a rigid straight bar beside the rope (25.4-25.8 s and 54.0-56.2 s).**
   - What I see: the rope curves, but the glow is a straight, segmented tube offset to the left of it. At 25.5 s it kinks sideways through his chest.
   - Fix: make the rope mesh itself emissive along its real curve, with a soft halo.

4. **The explosion has no blast (42.9-43.2 s).**
   - What I see: the church glows white, then at about 43.2 s the tower is simply replaced by flat flame cards. There is no fireball, no flying stones and no shock ring. The sound is now right; the picture is not.
   - Fix: add a 3-4 frame orange-white fireball from the church base, with debris thrown outward.

5. **The landing is stiff and the screen direction is wrong (25.83-27.3 s).**
   - What I see:
     - The cut opens on an empty room, then he flies in from the right edge travelling left, back toward the rope's side.
     - He goes from a 45-degree angle to flat in one frame with no squash or bounce.
     - The thud is still weak: about -26 to -30 dBFS at 26.1-26.2 s.
   - Fix:
     - Start the new shot with him already mid-arc, moving right.
     - Add 1 squash frame, a 3-4 frame bounce, a dust puff, and limbs that settle a beat later.
     - Raise the thud about 6 dB.

6. **The grip is still at the face in normal frames (8.3-9.6 s and 53.5-54.3 s).**
   - What I see: the hand is a dark nub at cheek height, hidden behind the head, so the glow appears to reach his head rather than his fists.
   - Fix: move the visible grip to chest height in the non-x-ray pose too, matching the x-ray frames.

7. **A floating pine canopy behind the barn rod (47.6-48.8 s).**
   - What I see: an umbrella-pine canopy with no visible trunk hovers right behind the rod tip and its sparkle.
   - Fix: move the tree or show its trunk, and keep the rod silhouetted against clear sky.

8. **The bell close-up looks like two bells fused (9.75-10.5 s, also 52.6-53.4 s).**
   - What I see: a second lighter lip shape overlaps the bell, with a row of dark rivet blobs, and rain falls inside the belfry.
   - Fix: use one clean bell mesh with a single shade band, and keep the rain outside the arches.

9. **Two loose dark sticks on the roof in the opening shot (0-1.7 s).**
   - What I see: two parallel bars lying on the tiles below the rod base.
   - Fix: delete them, or turn them into the copper down-wire with clips.

10. **The time-lapse has no time cue (39.17-40.33 s).**
    - What I see: the jump cuts also jump the camera, and the characters re-appear in the same stiff poses. At 39.2-39.6 s a dark robe and a half face sit cropped at the left edge.
    - Fix: keep the camera locked across the jumps, change the candle or light level and the poses each step, and clear the left-edge sliver.

11. **"90 TONS" is painted on the wall in English (40.33-41.4 s)** next to the Italian sign.
    - Fix: make it a caption graphic in the caption style instead of wall paint.

12. **Impacts are still soft under the voice.**
    - What I hear: the 54.9 s zap and the 56.38 s strike barely clear the narration, and strike 1 at 22.8-23.3 s sits around -20 dBFS.
    - Fix: raise the zap and the 56.38 s crack by about 6 dB with a 2-3 dB voice duck, and strike 1 by about 4 dB.

13. **The church rod's wire barely reads (65.7-67.1 s).** Keeping the rod beside the cross is accepted as the owner's choice.
    - What I see: the copper wire on the front-left corner reads as corner trim, not a wire.
    - Fix: make it thinner and brighter copper with visible clips, standing slightly off the stone, and give it a glint on the final hold.

14. **Minor nits.**
    - **The priest's "march" (15.5-16.3 s):** "marches over" plays on a shot with no priest in it.
    - **Crowd eyelines (19.2-20.3 s, 33.6-35.4 s):** the crowds still laugh into the lens.
    - **The barn ending (64.15-64.7 s):** the priest is wedged against a giant door panel.

## Solid

These hold up well:

- The cross raise.
- The priest's yell close-up.
- The steeple fire.
- The wire-to-the-dirt explanation (56.2-61.8 s).
- The "asking for a rod" acting.
- The end clank and the music sting.
- Loudness is on spec.
