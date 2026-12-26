You are the WORLD, LIGHT & COLOUR analyst on a team reverse-engineering "Ricks Clips" animated story Shorts (10–35M views) so our next Short beats them. Answer in English only.

Context: our Blender attempt was rejected: "the graphics are not like Rick's". We'll now build with Version Six's Three.js/Remotion engine (sets in project/video4/studio/src/engine/kits/, look in studio/src/engine/look/; sample frame: studio/out/still.png). Its "premium look" layer (grading, AO, bloom, depth of field, ink outlines on sets) is NOT included, so we must design it ourselves. Our rejected frames are in project/video4/catseyes/judge/v1/*.png for contrast.

Material (read-only) in refs (your downloaded reference Shorts)/: video/<id>.webm (14 Shorts, 1080x1920), study/sheets/<id>_N.jpg (2 fps), STYLE-BIBLE.md (earlier rough notes — verify/correct).
Tools: ffmpeg; Python via `uvx --with numpy --with opencv-python-headless --with pillow python script.py`. Scripts → study/tools/world/, outputs → study/world/.

Pull full-res frames (at least 40 across all videos, spanning day/night/interior/VFX) and LOOK closely (crop details at 100%). Measure and describe:

1. Rendering style: is it toon/cel shaded, PBR, or a mix? Shading steps, outlines on sets/props (width, colour), texture detail, how characters (flat 2D) are integrated (shadows on ground, lighting on them, outlines).
2. Colour: palette per scene, saturation/brightness stats, warm/cool split, how colour changes with the story beat (measure per-second mean hue/sat/value curves for 5 videos), contrast and black level, grading (lift/gamma/gain feel).
3. Light: key direction, shadow softness, rim light, god rays, fog/haze/atmospheric depth, bloom/glow, night lighting, practical lights.
4. Post effects: depth of field (how strong, on which shots), vignette, grain, chromatic aberration, motion blur, lens flares.
5. Set dressing: density (objects per frame), foreground framing elements, background depth layers, signs/text in the world, how the KEY OBJECT is made the most readable thing (size, contrast, light, colour isolation).
6. VFX payoffs: explosions, water, smoke, sparks — style and duration.
   For each, give implementable specs for Three.js (e.g. toon ramp steps and colours, outline pass params, fog density, bloom threshold/strength, DOF focus/bokeh, LUT-like grade numbers, vignette strength, grain amount).

Make a 4×4 reference frame sheet and a palette sheet, save to study/world/. Write the report to references/rick-study/WORLD-REPORT.md. Do not edit the studio code. Return a ≤250-word summary of the top rules and the premium-look recipe.
