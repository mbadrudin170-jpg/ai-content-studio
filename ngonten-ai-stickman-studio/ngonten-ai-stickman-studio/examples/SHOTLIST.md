# LIGHTNING: shot list (director)

**Film.** "The iron rod and the bell-ringers". Voice 65.98 s, last word "church." ends 66.03 s. **Final frame 66.13 s (f1984)**, 0.10 s tail.
**Script with take markers.** `lightning/story/script_marked.txt` (19 takes, average 3.48 s).
**Clock.** 30 fps. Times are voice seconds from `studio/public/lightning/words_tl.json`, and `f` = frame (t × 30). A take's start is its marker word's onset (`SHOT_REAL`). **Dissolve midpoint = take start + 0.10 s.** Both cameras keep moving through every dissolve.
**"Arrives"** means the move reaches 90 % of its travel on the stressed syllable of that word, −2 to +3 f. Moves start `dur × 0.9` earlier. Use the CAMERA-REPORT eases: push `cubic-bezier(.30,0,.70,1)`, pull `(.25,0,.55,1)`, snap/whip front-loaded with a 0.85 per-frame decay and no overshoot. Holds creep at 3–6 %/s.

## Period and geography (keep consistent in every take)

**Period.** A Brescia-like Italian hill town in the 1760s.
- Terracotta roofs, ochre and pink plaster.
- The church of **San Nazaro**: a stone nave with a square stone campanile, and a wooden spire roof with an iron cross on top.
- The cellar doors are stone with iron bands, set into the church's side.

**One street climbs the hill:**
- At the BOTTOM is the piazza and the church. It is always **screen-LEFT / downhill**.
- At the TOP end, on the edge of the fields, is the inventor's **barn**. It is always **screen-RIGHT / uphill**, about 600–750 m from the church.
- From the piazza, the barn and its rod sit on the skyline. From the barn yard, you look down the street at the campanile.

**Cast.**
- **inventor.** Young, rolled sleeves, waistcoat, tricorn, leather apron. Calm. He never speaks.
- **priest.** Black cassock, round black *saturno* hat, crucifix on a chain.
- **bellringer.** Stocky, brown smock, red wool cap.
- **townsfolk:**
  - baker (flour apron);
  - washerwoman (basket);
  - farmer (pitchfork);
  - kid;
  - old man with a cane;
  - 2 powder carriers (leather caps).

## Looks

| Look | Takes |
|---|---|
| **golden** | Low 3/4-back sun, storm wall on the horizon. |
| **prestorm** | Overcast slate sky, wind, a thin gold rim from a horizon gap. |
| **storm-night** | Ultramarine moon-blue, rain, warm practicals. Faces stay at L* ≥ 70. |
| **night-fire** | Storm-night plus orange fire light. |
| **interior-lantern** | Warm practicals, violet shadows. |
| **grey-morning** | Wet, desaturated, smoke. |
| **dawn-smoke** | Grey-gold, haze. |
| **diagram** | Storm-night set at −20 % saturation. Only the conductor path glows blue-white `#cfe6ff` (emissive 4). |
| **rain-day** | Blue-grey, soft. |
| **morning-gold** | Clear sky after the storm. |

## 1. Shot list

Reaction leads are in frames (f) before the word. The caption band is 64–70 % of frame height; key objects stay at 18–58 %, and the caption moves to 72 % where noted.

| # | Take | Start–end (s) | Setting / light | Who stands where; action and expression (timing) | Camera: start framing → moves (arrives on WORD @ s) | Transition IN | Caption / SFX |
|---|---|---|---|---|---|---|---|
| 1 | **rod** | 0.00–2.39 | Barn roof ridge at the top of the street. **golden**, storm wall on the far horizon, screen-left. | **Setup:** inventor kneels on the ridge, screen-left. The **iron rod** (2 m, pointed, glinting) stands vertical, centre-right, already in frame at f0.<br>**Action:** hammer blow lands 0.03 (f1, before "nailed" 0.13). Second blow 0.78 (f23, 2 f before "rod"). Expression: focused content squint. | **Start:** MS low (0.5 × character height, FOV 60°, 6° up). Inventor + rod + sky.<br>**Snap push** ×3 to an ECU of the rod tip and nail bracket, arrives **"rod" @0.90**.<br>0.4 s creep.<br>**Whip pull-back + tilt down** to a WS of the whole barn, arrives **"barn" @1.92**. In the WS:<br>- the rod sits on the ridge;<br>- the wire runs down the gable corner into the dirt and catches a glint;<br>- the town roofs and campanile are downhill, screen-left;<br>- the storm is on the horizon. | n/a (first frame = loop partner of take 19) | Keep the barn's base and the wire's entry into the ground above 58 % (horizon at 40 %).<br>**SFX 1:** hammer clank at 0.37 (gap after "nailed"). |
| 2 | **insult** | 2.39–4.66 | Barn yard gate, bottom of the yard. **golden** | **Setup:** priest MS, screen-left, at the gate. Barn + rod upper-right in the background. The inventor on the roof is small in the background.<br>**Priest:**<br>- enters with ringed-eye shock (already set at take start);<br>- blink-mask (half 1 f, closed 2 f, half 1 f) to an indignant V-brow frown, done 3.38 (4 f before "insult");<br>- lip-syncs "an insult to God" 3.31–4.46 as a yell;<br>- raises the crucifix toward the rod: anticipation 4 f, snap lands 3.87 (4 f before "God").<br>**Inventor (background):** stops hammering, head turns down to the priest at 3.00. | **Start:** whip lands on MS priest.<br>Push + tilt up ×1.3 so the raised crucifix and the rod on the ridge line up in one frame (rod vs crucifix), arrives **"God" @4.05**. | **WHIP** (hidden cut). 6 f pan left/down past a fence post crossing in the foreground. Midpoint 2.49. | Crucifix + rod at 25–40 %.<br>**SFX 2:** distant thunder roll at 4.50 (gap after "God"). |
| 3 | **bells** | 4.66–8.20 | Town WS. golden → **storm** rolling in: slate clouds swallow the sun from the left; wind, washing lines flapping. | Townsfolk in the piazza look up at the sky: the washerwoman grabs her washing; the old man points.<br>The campanile bells start swinging at 6.80 (5 f before "rings" 6.95).<br>The barn + rod is tiny on the skyline, top-right. | **Start:** high in the clouds, looking up; cloud roll fills the frame ("storm" @5.61).<br>Crane down + tilt down onto the town, arrives **"town" @6.80**.<br>Push toward the belfry arches, arrives **"bells" @7.65**. | Dissolve **8 f** (mood change), midpoint 4.76. | Belfry at 25–35 %.<br>**SFX 3:** church bell DONG at 8.10 (gap after "bells"), tail ducked ≥12 dB under the voice. |
| 4 | **ringing** | 8.20–10.85 | Inside the tower base: stone walls, lantern, door open to the first rain. **interior-lantern** | **Bellringer** (centre):<br>- hauls the rope with a proud grin;<br>- pulls land 9.15 (4 f before "ringing") and 9.85;<br>- the rope runs straight up through a hole in the plank ceiling to the bell. It is darkened and dripping: **wet**. Establish this.<br>**Doorway:** 2 townsfolk nod confidently; the kid covers his ears. | **Start:** MCU bellringer, low angle, rope leading up.<br>**Crane/tilt up** along the rope, through the ceiling hole, to the swinging bell, arrives **"lightning" @10.05**. The bell's cast inscription **FULGURA FRANGO** reads on its waist.<br>Push past the bell through the belfry arch to the far hills, where a **distant** bolt flickers on the horizon, arrives **"away" @10.45**. | Dissolve 6 f, midpoint 8.30. | Rope fills the centre column; the bell inscription sits at 35–45 %. |
| 5 | **anatomy** | 10.85–15.61 | Barn gable corner. **prestorm**, no rain yet. | **The anatomy (all four parts visible):**<br>- the rod at the ridge;<br>- the dark iron **wire**, held 10 cm off the wall by 4 iron staples on wooden spacers, running from the rod base along the ridge, down the gable corner, into the ground;<br>- the ground slices away (ant-farm cross-section), showing the wire buried about 1 m to an iron stake in damp soil.<br>**Inventor** (screen-right) leans on a spade; the patting-down of the earth lands 14.85 (4 f before "dirt"). | **Start:** ECU of the rod tip against a dark sky, arrives **"rod" @12.35**.<br>Tilt down the rod to its base, then dolly along the ridge following the wire, arrives **"roof" @12.80**.<br>Crane down the corner with the wire, arrives **"wire" @13.55** → **"wall" @14.15**.<br>Continue below ground level while the soil cuts away (8 f), arrives **"dirt" @15.05** on the buried stake. | **Graphic match dissolve 6 f.** The vertical bell rope becomes the vertical wire at the same screen x. Midpoint 10.95. | **CAPTION AT 72 %** from 14.5 s: soil line at 40 %, buried stake at 55 %. |
| 6 | **mock** | 15.61–20.52 | Muddy lane in front of the barn. **prestorm**, wind. | **Priest:**<br>- marches uphill from screen-left (stiff angry walk, 8 f step, cassock flapping);<br>- stops at the barn corner, stop settles 16.25 (4 f before "over" 16.33).<br>**Two-shot:** priest LEFT, inventor RIGHT in the barn doorway. The wire on the corner sits between them.<br>**Priest lip-syncs** "You think a stick beats a church bell?" 16.92–18.75:<br>- flicks the wire with a finger, jab lands 17.36 (4 f before "stick"), and the wire twangs;<br>- jabs a thumb over his shoulder toward the distant campanile, lands 18.00 (4 f before "church").<br>**Inventor** micro-reactions: slow blink 17.90, one brow up 18.30.<br>**LAUGH STEP 1 ("titters"):** townsfolk at the fence behind.<br>- Hands over mouths, shoulders shake.<br>- Each person is different: baker snort, washerwoman giggle behind her basket, the kid copies pointing at the rod, the old man wheezes.<br>- Starts are staggered 19.40–19.55 (4–9 f before "laughs" 19.67).<br>- The inventor stays deadpan. | **Start:** truck-follow the priest, arrives **"over" @16.40**.<br>Push to MCU priest (rod top-right in frame), arrives **"bell" @18.35**.<br>**Crane pull-back + rise** to a WS that reveals the fence line of laughing townsfolk, arrives **"laughs" @19.75**. | Dissolve 6 f, midpoint 15.71. | Speaker-colour word pop for the priest's quote. |
| 7 | **storm1** | 20.52–25.21 | Campanile exterior, then **cutaway**. **storm-night**, rain, first storm. | **Exterior:**<br>- bells swinging hard ("ring" 21.90);<br>- barn + rod silhouetted on the far skyline, top-right, lit by every flash.<br>**Strike:** the bolt hits the belfry's iron cross / bell frame on "hits" 22.89.<br>**Cutaway:** the tower's front wall slices away (ant-farm section, 8 f) and shows the inside:<br>- blue-white glow travels from the bell, down the **wet rope**, through the ceiling hole, to the bellringer's hands, arriving at 24.90;<br>- the bellringer's eyes pop to rings at 24.60 (9 f before "rope").<br>Stone walls never glow. | **Start:** WS from the boiling clouds.<br>Crane down to the belfry, arrives **"ring" @21.95**.<br>Hold on the strike.<br>Crane down the tower as the wall cuts away, **following the glow** down the rope, arrives **"rope" @24.90**. | Dissolve **10 f** (time skip day → night), midpoint 20.62. | **FLASH** 2 f white at 22.85–22.92 (on the strike).<br>**SFX 4:** thunder CRACK at 23.25 (gap 23.21–23.38; 0.36 s after the flash means about 120 m, correct). |
| 8 | **louder** | 25.21–29.31 | Tower base interior, lantern swinging. Through the door: rain and the piazza. **interior-lantern** + storm-night. | **Bellringer:**<br>- airborne, then lands **flat on his back**, landing 26.10 (4 f before "flat");<br>- soot face, hair frizzed straight up, smoking, spiral → ring eyes, rope dangling;<br>- ALIVE, groans (comic, non-graphic).<br>**Priest** in the doorway, soaked:<br>- red flood rises chin up from 27.60;<br>- lip-sync **yell** "Ring louder!" 28.13–28.92, big mouth, head jitter;<br>- fist shake: anticipation 4 f, snap lands 28.00 ("Ring") and 28.27 ("louder").<br>**Townsman** grabs the dangling rope nervously; sweat drop pops 28.50.<br>Through the door, the far barn + rod is lit by a flicker. | **Start:** overhead top-down CU of the bellringer (pitch −90°), pulling up, arrives **"back" @26.85**.<br>Arc + tilt to the doorway.<br>Push to MCU priest, arrives **"louder" @28.45**. | **FLASH-CUT** 2 f white 25.21–25.27 (the strike reaches him). | Overhead: bellringer body at 30–55 %.<br>**SFX 5:** electric zap-thump at 25.34 (gap 25.31–25.44). |
| 9 | **storm2** | 29.31–33.21 | Piazza → rooftops → barn. **night-fire**, second storm. | **Steeple:**<br>- the bolt strikes the wooden spire roof (it has no rod);<br>- smoke at 30.20;<br>- flames burst at 30.95 (2 f before "fire");<br>- townsfolk silhouettes run with buckets.<br>**Barn:**<br>- the bolt hits the **rod tip** (flash 31.82);<br>- glow runs rod → wire → ground in 8 f;<br>- one ground glint, then it fades. No scorch.<br>**Inventor** sits in the open doorway in the rain with one palm flat on the wall and sips from a cup; the cow chews behind him. Shrug lands 32.52 (4 f before "warm"). Expression: content squint. | **Start:** low WS from the piazza.<br>Tilt up to the steeple, arrives **"steeple" @30.40**.<br>Push ×1.2, arrives **"fire" @31.10**.<br>**WHIP PAN** right and up across the rooftops: 6 f, with a chimney crossing the foreground (in-take move, not a cut), arrives **"barn" @31.90**.<br>Push to MS inventor, arrives **"warm" @32.70**. | **FLASH-CUT** 2 f white at 29.27 (the storm 2 strike sits in the gap before "Second"). | **SFX 6:** thunder CRACK at 29.05 (gap 28.92–29.31). The barn strike gets no SFX (keep the word "barn" clean). |
| 10 | **laugh2** | 33.21–36.46 | Piazza. **grey-morning**: the steeple burnt black and smoking, puddles. | **LAUGH STEP 2 ("belly laughs"):**<br>- heads thrown back, tears, knee slaps;<br>- the baker doubled over, the farmer slaps the kid's back, the washerwoman bangs her basket;<br>- staggered starts 33.50–33.62 (5–9 f before "laughs" 33.77);<br>- they point uphill at the barn + rod on the skyline, top-right.<br>**Priest** at the church's iron-bound cellar doors (stone steps going down):<br>- blink-mask to a smug side-eye at 35.60;<br>- taps the doors, lands 35.80 (4 f before "plan"). | **Start:** MS laughing group.<br>Arc left + pan to the priest at the cellar doors, arrives **"plan" @35.95**. | Dissolve **10 f** (time skip night → morning), midpoint 33.31. | n/a |
| 11 | **powder** | 36.46–41.64 | **Cutaway** section of the church: a stone vault basement under the nave, soil layers around it. **interior-lantern**. | **Priest** pats the thick vault wall, lands 37.50 (4 f before "safest").<br>**Time-lapse fill** (inside the take, while the camera creeps):<br>- powder carriers, the baker and the farmer carry kegs down the stairs in a line;<br>- the kegs are stencilled **POWDER** with a Lion-of-St-Mark stamp;<br>- the stack pops up keg by keg.<br>**LAUGH STEP 3 ("hysteria"):**<br>- a carrier laughs so hard he sits on a keg, tears streaming;<br>- another rolls on the floor holding his stomach;<br>- the priest at the top of the stairs cackles (`> <` eyes) and points out a small barred cellar window, through which the barn + rod shows on the hill;<br>- starts 38.70–38.90, peaks 40.3–41.4.<br>The last keg thumps down at 40.70. On the wall: a chalk tally and **"90 TONS"**. | **Start:** emerges from black into the section.<br>Crane down to the empty vault, arrives **"basement" @37.10**.<br>Locked creep during the fill.<br>Push into the stack, arrives **"gunpowder" @39.70**.<br>**Whip pull-back** to a wide of the vault packed to the ceiling, with "90 TONS" readable, arrives **"tons" @40.85**. | **HIDDEN CUT:** push into the dark cellar doorway until the frame is black (4 f), then the section reveal. Midpoint 36.56. | "90 TONS" at 30–40 %.<br>**SFX 7:** keg thump at 40.70 (gap 40.66–40.79). |
| 12 | **storm3** | 41.64–44.35 | View from the barn yard, down the street, to the church (about 750 m). **storm-night**, then an orange explosion. | **Inventor** foreground, screen-right, back to camera, hat in hand, rain.<br>**Strike:** the bolt hits the church spire, "storm" 41.90.<br>**Blast** (ignition delay 0.9 s):<br>- a fireball blooms from the church's base at 42.80 ("sixth");<br>- an orange relight hits the inventor's rim at the same instant;<br>- a dust shockwave ring expands outward;<br>- roofs in a wedge around the church fold in;<br>- a smoke column rises.<br>NO people in the blast zone; seen from a distance only.<br>**Inventor:** hat blown off at 43.85 (when the boom arrives); turns a pale, shocked profile, not gloating. | **Start:** long lens (FOV 30°), locked.<br>Slow pull back + **crane up** to a high angle over the city, showing a wedge of about 1/6 of the city as smoking rubble, arrives **"gone" @44.05**. | **FLASH-CUT** 2 f white 41.60–41.66. | Explosion centre at 35–45 %.<br>**SFX 8:** thunder CRACK at 41.62.<br>**SFX 9:** distant BOOM at 43.80 (gap 43.74–44.00). Sound arrives about 2 s after the light, which is correct for about 700 m. |
| 13 | **standing** | 44.35–48.94 | The rubble street, looking uphill. **dawn-smoke**. | **The street:**<br>- collapsed roofs, broken beams, a toppled cart, dust;<br>- no bodies;<br>- sooty townsfolk stand in the rubble, jaws dropped, pale ring eyes;<br>- heads turn uphill together, landing 47.45 (7 f before "barn").<br>**The barn** at the top of the street is intact; a sunbeam breaks through onto it.<br>**Inventor** beside the barn, quiet, hat in hand. | **Start:** crane down through the clearing smoke; the foreground smoke wipes off at **"clears" @44.95**.<br>Truck up the street over the rubble, arrives **"roof" @45.80** → **"street" @46.95**.<br>Push to the barn, arrives **"barn" @47.70**.<br>Tilt up to the rod and its glint star, arrives **"stick" @48.12**. | Dissolve **10 f** (time skip), with smoke as the foreground wipe. Midpoint 44.45. | Barn at 30–50 %. |
| 14 | **lazy** | 48.94–52.59 | **STAGED ANALOGY scene (part 1).** Barn roof edge and drainpipe. **rain-day**, cosy. | No characters. A fat raindrop rolls **lazily** down a roof-tile channel (slow wobble), arriving at 50.40. It drips into the wooden gutter, runs to the corner downpipe, down the pipe, and splashes out into the dirt at 52.25. | **Start:** macro ECU of the drop on the tile.<br>Follow it, arrives **"lazy" @50.40**.<br>Tilt down the drainpipe, arrives **"ground" @52.30** on the splash. | Dissolve 6 f, midpoint 49.04. | **SFX 10:** gurgle + splash at 52.00 (gap 51.93–52.23). |
| 15 | **rope** | 52.59–56.26 | **Mechanism cutaway (diagram look).** Tower section: bell, wet rope, bellringer. | A **0.5× slow-motion replay** of storm 1:<br>- the bolt hits the bell;<br>- the glow rides down the **wet rope**, which lights full length at "slide" 54.00;<br>- the glow passes into the bellringer's hands, body and legs, into the floor;<br>- a 2-frame cartoon X-ray skeleton flash at 54.90 ("through"), non-graphic.<br>The stone walls stay dark. | **Start:** CU of the bell + rope top.<br>Tilt down the rope; creep under 5 %/s at mid-rope, arrives **"rope" @53.20**.<br>Arrives at the bellringer's hands, **"holding" @55.55**. | **Graphic match dissolve 6 f.** The vertical drainpipe becomes the vertical rope at the same screen x. Midpoint 52.69. | Floor contact at ≤58 %; **CAPTION AT 72 %** from 55.0 s. |
| 16 | **rodslide** | 56.26–60.66 | **Mechanism cutaway (diagram).** Barn section with a ground cross-section: topsoil, clay, dark damp layer. | **Strike:** the bolt hits the rod tip on "rod" 56.39 (flash 2 f).<br>**The glow:**<br>- slides down the rod, then along the **wire outside the wall on its spacers**, never through the wood;<br>- goes into the ground and reaches the buried stake;<br>- spreads into the wet soil as fading root-like branches (0.5× slow-motion, 59.10–60.30).<br>**Inside the barn, untouched:** the cow chews, hay, the inventor reads by a candle that doesn't even flicker. | **Start:** ECU of the rod tip, arrives **"rod" @56.45**.<br>Tilt down to the wire mid-wall, arriving at 57.70.<br>**LOCKED creeping macro** on the wire at mid-wall from 57.6 to 59.0 (hold ≥2 s), arrives **"wire" @58.50**.<br>Tilt down below the soil line, arrives **"dirt" @59.15**.<br>Pull back to reveal the untouched barn interior, arrives **"everything" @60.05**. | **WHIP** 8 f (hidden cut, same diagram): truck right, with a cloud wisp crossing the foreground. Midpoint 56.36. | **CAPTION AT 72 %** 58.8–60.3 (buried stake at 52–58 %).<br>**SFX 11:** zap down the wire at 57.45 (gap 57.38–57.64). |
| 17 | **gutter** | 60.66–62.01 | **STAGED ANALOGY (part 2, payoff image).** Barn corner. **rain-day** + a soft glow. | The **drainpipe and the lightning wire run side by side** down the same corner. Water pours down the pipe while a soft blue glow runs down the wire, and both enter the dirt next to each other. | **Start:** MS of the corner.<br>Push to frame both, arrives **"gutter" @61.05**.<br>Creep. | **Graphic match dissolve 6 f.** The glowing wire becomes the same wire beside the pipe, at the same screen position. Midpoint 60.76. | Both entry points at ≤58 %. |
| 18 | **priest** | 62.01–65.31 | Barn door. **morning-gold**, clear sky, far smoke wisps. | **Priest:**<br>- soot-smudged, singed cassock hem, hat in hands;<br>- trudges up the lane (slumped walk), stops at the door at 62.20 (5 f before "priest");<br>- sheepish nervous grin; sweat drop pops 63.00;<br>- blink-mask to hopeful at 64.50;<br>- holds out his hands.<br>**Inventor** in the doorway, calm half-smile, hands him a new **iron rod**; the hand-off lands 64.60 (4 f before "rod"). | **Start:** WS lane + barn.<br>Arrives on the priest at **"priest" @62.35**.<br>Push to MS two-shot (priest LEFT, inventor RIGHT), arrives **"morning" @63.70**.<br>**Snap push** to an ECU of the hands passing the rod, arrives **"rod" @64.80**. | Dissolve **10 f** (time skip), midpoint 62.11. | n/a |
| 19 | **church** | 65.31–66.13 | Rebuilt steeple with scaffolding. **morning-gold**. | The **priest** kneels on top of the spire and **hammers the iron rod** onto it. The new wire runs down the tower's outside wall.<br>The composition **mirrors take 1** (kneeling figure left, rod centre-right, hammer up).<br>Hammer blow lands 65.50. | MS low, creep push ×1.05, arrives **"church" @65.70**. **Cut to black / loop at 66.13 (f1984).** | **HARD CUT** at 65.31 (f1959), the only hard cut in the film. | **SFX 12:** hammer clank at 65.55 (gap 65.51–65.67). It echoes SFX 1, so the loop sounds seamless. |

**Counts.**
- **Edits:** 19 takes, average 3.48 s, so 18 edits.
  - 11 dissolves (4 of them 10 f time skips, plus 3 graphic matches);
  - 3 whips or hidden cuts (fence post, cellar black, diagram whip), plus 1 in-take whip pan;
  - 3 flash-cuts on lightning strikes;
  - **1 hard cut** (65.31).
- **SFX:** 12 cues, about 11 per minute. Every transient sits in a word gap; tails are ducked ≥12 dB under the voice.
- **Music:**
  - drop out 41.55–41.64 before "Third storm";
  - the boom carries;
  - the bed returns under "When the smoke clears".

## 2. Rule check

| Rule | Where it is satisfied |
|---|---|
| Every noun gets its shot | See the noun list below. |
| Key object on screen at 0–1 s | The iron rod in frame at f0; ECU at 0.90. |
| Key object re-shown at every escalation | Mockery (6), storm 1 (7, skyline silhouette), "Ring louder" (8, through the door), storm 2 (9, strike on the rod), laugh 2 (10, skyline), powder (11, through the cellar window), storm 3 (12, foreground), standing (13), mechanism (15–17), ending (18–19). |
| Anatomy clear by ~8 s | Rod + wire down the wall into the dirt are readable in the 1.92 s WS. Bells + rope by 10 s; the full slice by 15 s. |
| Average take 3–5 s | 3.48 s. |
| About 1 hard cut | 65.31 "For the church." |
| Listeners react | Inventor micro-reactions (2, 6, 9); townsfolk turns (13); the kid copies (6); the nervous townsman (8). |
| Laugh escalation in 3 visibly different steps | Titters behind hands at the fence (6) → belly laughs with heads back in the piazza (10) → hysteria, rolling on the floor in the powder vault (11). Then silence (12–13). |
| Result before mechanism | Blast 42.8, standing barn 47.7, mechanism from 48.9. |
| One cutaway device inside the real object | The "ant-farm slice": a wall or ground section that cuts away (5, 7, 11, 15, 16). Always the same device. |
| One staged analogy scene | Rain drop → gutter → drainpipe → dirt (14), with its payoff of pipe + wire side by side (17). 5.0 s in total. |
| Final frame ≤0.15 s after the last word | 66.13 vs 66.03. |

**Nouns and the shot that shows each one:**

| Noun | Take | What is on screen |
|---|---|---|
| iron rod | 1 | ECU |
| barn | 1 | WS |
| priest / God | 2 | crucifix vs rod |
| storm | 3 | clouds |
| town | 3 | |
| church bells | 3–4 | |
| ringing | 4 | rope pull |
| lightning away | 4 | distant bolt |
| roof / wire / wall / dirt | 5 | |
| stick / church bell | 6 | wire flick / thumb at the campanile |
| tower / wet bell rope / bell-ringer | 7–8 | |
| steeple / fire | 9 | |
| warm | 9 | hand on the wall, cup |
| plan | 10 | cellar doors |
| basement / gunpowder / ninety tons | 11 | |
| a sixth of the city | 12 | wedge of rubble from above |
| smoke / roof / street / barn / stick | 13 | |
| easiest path / ground | 14 | |
| perfect slide / whoever's holding it | 15 | |
| wire / dirt / everything | 16 | |
| gutter | 17 | |
| morning / rod | 18 | |
| church | 19 | |

## 3. Where we beat Rick (from the "Where Rick is weak" sections)

1. **Mechanism energy (Story 1).** Rick runs a 16 s lecture after the climax.
   - The mechanism is already *shown* during the escalation: glow down the rope in 7, glow down the wire in 9, the Railroad way.
   - The late "You see" (48.9–62.0) is all moving pictures: a lazy drop, a glowing rope in 0.5× slow motion, a locked wire macro, the gutter match.
   - It ends on an image (the priest hammering the rod), not a lecture.
2. **Facts as props (Story 2).**
   - True event and numbers: Brescia/San Nazaro 1769, about 90 t, "a sixth of the city". No death count.
   - Checkable details in the world: the bell inscription **FULGURA FRANGO** ("I break the lightning", really cast on storm bells) and Lion-of-St-Mark stamps on the kegs (Brescia was Venetian).
   - The thunder and blast delays follow real sound speed.
3. **Hook frame shows the contradiction (Story 6) + purpose shot (Story 8).** f0 has the rod, the hammer and a storm on the horizon. The 1.92 s WS shows the whole device. At 4.05 the crucifix and the rod line up in one frame, so the conflict is visible.
4. **Seamless loop (Story 7).** Take 19 mirrors take 1's composition and the hammer clank, and the last line rhymes with the first ("rod… church" → "iron rod… barn").
5. **Caption never covers the object (Camera 1).** The wire-into-dirt, the bellringer's floor contact and the buried stake are framed above 58 %. The caption drops to 72 % in 5, 15 and 16.
6. **Punchline punctuated (Camera 3).** A frame-exact hard cut on "For the church."; the strikes get flash-cuts instead of mushy dissolves.
7. **Moves land on the word (Camera 4).** Every move has a named arrival word (column 6), −2 to +3 f.
8. **Whips that read (Camera 5).** Every whip has a readable foreground (fence post, chimney, cloud wisp) and is ≤8 f.
9. **Mechanism depth (Camera 7).**
   - Locked wire macro held ≥2 s (16).
   - Cross-sections of tower, barn and ground.
   - 0.5× slow-motion payoffs (15, 16). Rick never uses slow motion.
10. **No character ghosting (Characters 4).** Character-to-character changes use whips or flash-cuts. Every dissolve is set-to-set or time skip.
11. **Listeners alive (Characters 2) and varied laughs (Characters 5).** Each townsperson has their own laugh type and offset. The inventor blinks and raises a brow while being yelled at.
12. **Night readable (World 5).** Ultramarine night with warm lanterns; faces at L* ≥ 70; lightning flashes double as key light.
13. **Sound weaknesses 3/4/8.** 12 cues so every big visual event has a sound, none on a word. The last word is clean; the hammer button lands inside the 0.10 s tail.

## 4. Build list (for coverage checks)

**Sets**
1. Barn on the hill at the top of the street:
   - timber with a terracotta roof and an open door;
   - interior with a cow, hay, a candle and a stool;
   - gable corner with a wooden gutter + drainpipe;
   - fence + gate, muddy lane.
2. Street from the barn down to the piazza. It needs an intact version AND a rubble version (collapsed roofs, beams, toppled cart, dust; no bodies).
3. Piazza + church of San Nazaro:
   - stone campanile with belfry arches and bells;
   - wooden spire roof + iron cross, in three states: intact / burnt-smoking / rebuilt with scaffolding and a new rod + wire;
   - iron-banded cellar doors with stone steps.
4. Tower-base interior: stone walls, lantern, plank ceiling with a rope hole, door to the piazza.
5. Belfry: the bell with the **FULGURA FRANGO** inscription, bell frame, arches.
6. Powder vault under the nave: barrel vault, stairs, small barred window that looks at the barn.
7. Town wide view: Brescia-like hill town, terracotta roofs, distant hills. It also needs an aerial version with a smoking wedge of about 1/6.
8. **Cutaway "ant-farm slice" rig:** front-wall / ground section planes for the tower, barn, vault and ground, with soil layers (topsoil, clay, damp dark) and a buried iron stake.
9. Diagram look: the same sets desaturated 20 %, with the conductor path emissive.

**Props**
- Iron rod: 2 m, pointed, ×2 (barn + new rod for the priest).
- Iron wire with staples on wooden spacers.
- Buried iron stake.
- Hammer ×2.
- Spade.
- Crucifix on a chain.
- Bell rope: wet, dark, dripping.
- Lantern.
- Buckets.
- Teacup.
- Washing line.
- Pitchfork.
- Cane.
- Basket.
- Kegs stencilled POWDER with a lion stamp (stackable, about 40 instances).
- Chalk tally + "90 TONS" on the wall.
- Raindrop asset.

**FX**
- Storm clouds rolling (golden → slate).
- Rain (light and heavy).
- Wind on cloth.
- Lightning bolt with branching stepped leaders + return stroke.
- 2 f white flash.
- Blue-white conductor glow that travels along a path (rope, rod, wire, soil branches).
- Distant horizon flicker.
- Fire on the spire + smoke.
- Explosion seen from a distance: fireball, dust shockwave ring, roof-fold wedge, smoke column.
- Orange relight.
- Clearing smoke (foreground wipe).
- Sunbeam.
- Glint star.
- Cartoon X-ray skeleton (2 f).
- Ground spark glint.
- Water flowing down a gutter and pipe + splash.
- Soot, frizzed hair, smoke wisps on the bellringer.
- Time-lapse keg fill.

**Character actions**
- **inventor:** kneel-hammer, head turn, lean on spade + pat earth, sit in doorway with cup and palm on wall, shrug, stand in rain with hat (hat blown off), hand over rod.
- **priest:**
  - march walk, stop, wire flick, thumb jab, crucifix raise;
  - yell with fist shake + head jitter;
  - tap doors, pat wall, point through the window;
  - slumped walk, offer hands, kneel-hammer.
- **bellringer:** haul rope (2 pulls), shock pop, flung through the air → flat on his back with a groan.
- **townsfolk:**
  - titters (4 distinct), belly laughs (4 distinct), hysteria (sit on keg, roll on floor);
  - look up / point at the sky, carry kegs, run with buckets;
  - stand in rubble, synchronised head-turn uphill;
  - grab washing, cover ears, nervous rope grab.

**Expressions needed**
- **inventor:** content squint, deadpan, slow blink, one brow up, pale shock, calm half-smile.
- **priest:** ring-eye shock, V-brow indignant, yelling + red flood, smug side-eye, cackle `> <`, sheepish nervous grin + sweat, hopeful.
- **bellringer:** proud grin, ring eyes, spiral/dazed soot face.
- **townsfolk:** confident nod, titter, belly laugh with tears, cry-laugh, jaw-drop pale ring eyes, nervous sweat.

**Lip-sync tracks**
- priest 3.31–4.46 ("an insult to God");
- priest 16.92–18.75;
- priest 28.13–28.92 (yell).

The inventor never speaks.

## 5. Sound-off test

Muted, the film reads like this.
- A young man nails a tall iron rod to the top of his barn while a storm builds on the horizon. A priest at the gate points a crucifix at the rod, furious.
- Clouds roll over an Italian hill town. Its church bells swing, and a man yanks a wet rope while neighbours nod as if that keeps the storm off. Lightning flickers only far away.
- The camera follows the barn's rod down a wire along the wall into the earth, and the soil slices open to show it buried deep.
- The priest storms over, flicks the wire, jabs a thumb at the bell tower, and the neighbours snicker.
- Night storm one: lightning hits the bell tower, glows down the wet rope and blasts the ringer flat; the priest screams at them to keep ringing.
- Night storm two: the steeple burns while lightning hits the barn's rod, slides harmlessly into the ground, and the inventor sips his drink in the doorway.
- Next morning the town laughs even harder. The priest shows off the church cellar, which they pack with powder kegs until a chalk "90 TONS" fills the wall, everyone crying with laughter.
- Storm three, seen from the barn: lightning hits the church, and a whole wedge of the city vanishes in a fireball. The neighbours stand in rubble staring at the one intact barn.
- Then a raindrop runs down a gutter and pipe into the dirt. Lightning, in slow motion, rides the wet rope through the ringer but rides the barn's wire into the earth, past everyone. The pipe and the wire run side by side.
- The priest, singed and sheepish, collects a rod and hammers it onto his own steeple.

**Verdict.** A viewer can name the object (a rod with a wire into the ground) and the payoff (it guides lightning safely down; the bells and rope did the opposite). **PASS.**

## 6. Physical correctness notes (builders and FX must follow these)

**How the lightning travels**
- Lightning strikes the **highest pointed conductor**: the rod tip, the spire cross or the bell frame. It never hits a lower wall when a taller point is next to it.
- Its path is a continuous line downward.
  - **Barn:** cloud → rod tip → rod → **wire on its spacers, outside the wall** → buried stake → it spreads out in the damp soil.
  - **Church:** cloud → cross/bell frame → bell → **wet rope** → the ringer's hands → body → floor.
- The glow **never passes through stone, wood or the barn wall**, never goes through the barn's interior, and never jumps sideways across a room.
- The glow travels top → bottom only.
- Real lightning is effectively instant. Our travelling glow is a stylised 8–12 f slow-down, used in a replay or the diagram, and always in the right direction.

**What the bells really do**
- The bells do **not** repel lightning. "Scares lightning away" is the town's belief.
- Show it only as faith (nodding townsfolk) plus a bolt that happens to be far away. Never a bolt that bends away from the sound.

**Sound vs light**
- Thunder and the blast are heard **after** the flash: delay = distance / 343 m/s.
  - tower about 120 m → 0.35 s (take 7);
  - church about 700–750 m from the barn → about 2.1 s (take 12).
- In take 12, the shockwave dust ring visibly reaches the barn at the moment the boom is heard and the hat blows off.

**Fire and the blast**
- Fire starts on the **wooden** spire roof, not on stone. A wet rope conducts; a dry stone wall does not glow.
- The powder ignites only after the strike on the church. We don't show the inside path.
- The explosion is seen from a distance only: no people in the blast zone, no injuries on screen. The rubble street has no bodies.
- The bellringer survives with comic soot (non-graphic).

**The barn's device**
- The rod stands taller than anything on the barn and has a pointed tip.
- The wire is continuous, with no gaps, and never touches the timber (spacers).
- The buried end is about 1 m deep in damp soil.

**Period**
- 1760s Italy: the lightning rod existed from 1752, and Brescia's San Nazaro blast was on 18 Aug 1769.
- No modern objects. Costumes: tricorns, cassock and saturno, smocks.
- Powder kegs are wooden with iron hoops.
