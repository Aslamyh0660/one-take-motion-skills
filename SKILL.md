---
name: one-take-portal-motion
description: Direct and build a "one-take" launch-film motion graphic over a narration track. The camera never cuts: every scene is entered through a detail of the previous one (a ball, a dial, a dot, a tile, a letter), and that detail becomes the next world with its own colour. Use it for Hossein's Persian YouTube voice-overs whenever he wants a bold, creative, rule-breaking motion graphic. Built with Remotion + React; shapes carry the story, text only labels it.
---

# One-Take Portal Motion

> **The camera never cuts. Every world is born inside a detail of the last one.**
> A red ball becomes a field of cubes. A clock face becomes a night sky. One gold dot becomes a gold planet.

This is a *style DNA plus an open playground*, not a template. It gives you a grammar (portals, worlds, a travelling character, a colour script) and a toolbox of techniques. Each film should feel invented for its narration. If two videos made with this skill look the same, you used it wrong.

Reference film: `examples/OneTake.tsx` (Japan × AI, 61.7 s, 9 worlds). Watch its contact sheet in `docs/` before starting.

---

## A · The style DNA (this is the only fixed thing)

Before you design anything, you should be able to describe this style in one breath:

> *A single continuous camera journey through flat, bold colour worlds; each world is a tactile toy-like diorama (cubes, pills, coins, dials, particles) that physically acts out one sentence of the narration; a small hero object travels through all of them; transitions are dives into details; real brand logos appear as objects in the world; text is tiny; sound is crisp and physical.*

Signature traits:
- **Toy-like materiality**: soft shadows, rounded corners, chunky shapes, glass, paper, metal coins. Things feel touchable.
- **Flat colour worlds, not gradients-on-black**: a whole screen of one confident colour, with one or two accent colours.
- **Physical metaphors**: share → cubes rise; money → coins fly; competition → chip wall; failure → greyscale; acquisition → a slice carried away.
- **Scale play**: tiny → huge, huge → tiny. The camera loves extreme zooms.
- **Precision timing**: events hit the word, not near it.
- **Wit**: at least one visual joke or surprise per film (the dial reading "1.30s", the AI dots fleeing the red ball).

Visual references: the six clips in `references/` (see its README) are mood examples only: watch them to feel the energy, then invent. Reference films it descends from (study, never copy): Opal app launch (glowing outlined pills, score brackets), Gemini 3 (particle numbers, prompt bar, analyzing glow), Raycast iOS (chip walls, dark-red mood), Gojek (big colour swipes, light stage), Claude "MOTION" (cube fields, red ball, bento grid), Apple-style feature promos (chat bubbles, morphing words).


## B · Creativity is open

Everything after this section is **inspiration, not instruction**. The DNA above is the only fixed thing; how you express it is your call. Invent worlds, portals, characters and tricks that are not in this file. The lists below show the *range* of what is possible; treat them as sparks. A film that only recombines items from the lists is a weak film.

## C · Never repeat a move

Variety of motion is part of the DNA. Inside one film:
- **No transition type twice in a row, and no single type more than twice in the film.** Use at least five different kinds of hand-off in a 60 s piece (dive-in, pull-out, shape match, colour flood, fold, shatter, swallow, rotate, match-move, text window, screen-in-screen… or new ones).
- **Vary every axis of motion between neighbouring worlds:** direction (in / out / left / right / up / down / roll), speed (snap vs. glide), easing (spring overshoot, linear drift, expo snap, bounce), scale (micro → macro, macro → micro), dimension (flat 2D, iso 3D, perspective 3D), material (paper, glass, metal, particles, liquid).
- **Entrances vary too:** pop, drop with gravity, draw-on stroke, grow from a point, slide with blur, assemble from particles, unfold, roll in, be thrown in. Never enter three groups in a row the same way.
- **Keep a variety ledger** while building: one line per world listing its transition-in, entrance style, camera move and material. Read it before each new world and pick something not yet used.
- Across films: never reuse the previous film's signature invention or its hero object.

---

## 0 · The six laws (part of the DNA)

1. **Portal, not cut.** A world ends by diving into one of its own elements. The portal's colour is the next world's background, so the hand-off is invisible. A hard cut is allowed at most once per film, as a deliberate shock.
2. **Every world owns a colour.** Change the entire background per idea. Light and dark alternate freely. Colours carry meaning (country flags, brand colours, money = gold, danger = red, AI = cobalt/black, nature = green). Never two neighbouring worlds in similar colours.
3. **One travelling character.** A single object crosses the film (a ball, a coin, a cursor, a paper plane, a pixel). It is pushed, thrown, shrunk, recoloured, multiplied. The audience follows it; it stitches the worlds together emotionally.
4. **Shapes tell, text labels.** If a word can be an object, it is an object (a dial, a cube, a coin, a bag, a wall of chips). Allowed text: numbers, names, and labels of ≤ 6 words. No sentences on screen.
5. **Best technique per beat.** No house style. Every world may use a different technique from the toolbox (or a new one). Pick whatever makes that sentence hit hardest.
6. **Always alive, never busy.** Something moves in every frame (drift, scroll, pulse, grain), but only ONE thing asks for attention at a time.

---

## 1 · Directing workflow (do it in this order)

### Step 1 · Beat map from the voice
- Get word timestamps (`words.jsonl`: `{start, end, text, words:[{w, s, e}]}`) from Whisper or similar.
- Mark **stress words**: numbers, names, contrasts ("but", "instead"), questions, verbs of change (buy, build, fall, grow).
- Group sentences into **ideas** of 4–10 s. One idea = one world. A 60 s voice usually gives 7–10 worlds.

### Step 2 · World sheet (fill this table before writing code)

| # | Time | Idea (one line) | Colour | Technique | Character does… | Stress events (word → visual) | Portal out |
|---|---|---|---|---|---|---|---|
| 1 | 0.0–4.45 | Japan makes 38% of robots | cream | iso cube field | rolls, raises red cubes | «38%» → counter = risen cubes | the ball |
| 2 | 4.45–8.65 | Toyota, Sony, trains | red | white pills + dial | (rests) | each name → its pill | dial face (black) |
| … | | | | | | | |

Rules for the sheet:
- Colour column: write the actual hex. Read the column top to bottom — it must feel like a palette journey, not random.
- Portal column: the element must exist in the world and be on screen ≥ 0.5 s before the dive.
- Put the biggest visual idea on the biggest number or the twist of the script.

### Step 3 · Colour script
Lay the world colours as a strip and check: contrast between neighbours, a light/dark rhythm, one "hero colour" that returns (the character's colour), and a final world that feels like an arrival.

Example strip used in the reference: `#F1ECE2 → #E5484D → #050608 → #2B4BFF → #B5120E → #ECE8DF → #111116 → #F2C14E → #E5484D`.

### Step 4 · Build worlds in isolation
One component per world: `WorldN({t})`, 1920×1080, its own coordinates, absolute times in seconds (`lin(t, 48.95, 50.3)`). A world should look finished as a still at its key frame.

### Step 5 · Chain with portals
Wrap worlds with the `Zoom` / `Cam` hand-offs (section 4). Sync every dive to end exactly on the next idea's first word.

### Step 6 · Sound pass, QA pass, render (sections 7–9).

---

## 2 · Portal grammar — examples, invent more

Pick (or invent) the portal that matches the meaning of the transition. See section C: no type twice in a row, at least five kinds per 60 s.

| Portal | What happens | Meaning it carries | Build notes |
|---|---|---|---|
| **Dive-in** | camera zooms into an element until its colour floods the screen | "go deeper", "inside this" | `k = 70^e`, focus slides to the element; inner world scales 0.25 → 1 |
| **Pull-out (tile)** | the current world shrinks into a tile of a bigger grid | "zoom out, the big picture" | render the old world *inside* the new world's tile; `k` from `W / tile.w` to 1 |
| **Shape match** | a circle in world A becomes a circle in world B (sun → coin → planet) | continuity, transformation | keep position and size equal at the cut frame; swap colour/texture in 2–3 frames |
| **Colour flood** | a drop / ink / liquid spreads from a point and becomes the next background | contagion, influence, spread | growing circle with noisy edge (SVG `feTurbulence` displacement) |
| **Text window** | the camera flies through a letter or digit (the hole of the "0", the dot of "%") | "this number is a world" | huge glyph, zoom into its counter shape |
| **Screen-in-screen (Droste)** | a phone/monitor in the world shows the next world, camera flies in | media, apps, internet | render the next world inside the device screen, then dive |
| **Rotate the world** | camera rolls 90°, gravity changes, floor becomes a wall | change of perspective, "flip the story" | rotate the root, re-drop objects with new gravity |
| **Fold / unfold** | the world folds like paper (3D `rotateY` halves) revealing the next | "behind the scenes", secrets | two half-width panes with `perspective` |
| **Shatter / pixelate** | the world breaks into tiles/pixels that rearrange into the next | disruption, collapse, rebuild | grid of tiles sampling both worlds via `background-position` or clip-path |
| **Swallow** | the travelling character opens up and swallows the camera | ownership, acquisition | character scales up past the screen with the portal colour |
| **Time rewind** | everything plays backwards fast, lands in the past | history, "back in 1990…" | reverse-map `t` over a short window + VHS-free motion blur |
| **Match-move** | a moving object exits frame, the next world catches it from the opposite edge | journey, cause → effect | keep velocity continuous across the boundary |

Timing: dives 0.45–0.7 s, accelerating in (ease-in), new world settles with ease-out. Sound: a soft airy swell on ordinary dives; a real whoosh only on section dives and the climax (see section 7).

---

## 3 · World techniques — sparks, not recipes

These are examples of the range. Mix them, twist them, or ignore them for something new. Each entry: *when* → *how*.

**Data as objects**
- **Isometric cube field** — share of a whole (38 %, 1 in 3) → SVG polygons with `iso(i,j,z)`; the character rolls a path; cubes nearest the path rise and recolour; the counter counts risen cubes (exact sync, no fake numbers).
- **Buildings / bars city** — rankings, growth → bars as 3D buildings on an iso plane; the tallest gets a light on its roof.
- **Coin stacks / money rain** — money → stacks grow per word; coins follow arcs with a trail.
- **Pie as object** — share → a slice is physically cut out and carried away (a pizza, an orb, a planet).
- **Odometer number** — any big figure → digits roll on vertical strips with motion blur, overshoot on landing.
- **Particle typography** — a word or number that should feel computed (AI, $64.6B, ?) → sample a glyph from a canvas (`useDots`), dots fly from random to the glyph, a shimmer wave sweeps, dots repel around the character.
- **Dot-matrix globe / map** — countries, users, "the world" → land dots, highlight a region, arcs between points.

**Lists and comparisons**
- **Glass pills** — 2–4 named things → translucent pills with glowing outline, pop on each name, a bracket draws to a group label.
- **Endless chip wall** — "there are many" → 6–8 rows scrolling in alternate directions; hero chip in the centre; a beat jolts the rows with a shockwave.
- **Bento grid** — summaries → tiles fill one per stress word; one tile stays empty with a marching-ants dashed border = "missing".
- **Versus as physics** — A vs B → two objects on a seesaw; the heavier side drops when the narrator names the winner.

**Story and UI**
- **UI theatre** — a question, a search, an AI answer → a prompt bar slides up, RTL typing, cursor clicks send, the bar morphs into a glowing "analyzing" pill, it bursts into the answer.
- **Notification storm** — hype, attention economy → toasts pile up and push each other.
- **Chat bubbles** — dialogue, quotes → bubbles pop in a phone-less void.
- **Build & collapse** — "instead of building…" → blocks stack with springs, a strike line draws, blocks fall with random spin.
- **Seconds dial** — precision, time → black dial, 60 ticks light up as the hand sweeps, live readout `1.30s`.
- **Blueprint line-draw** — engineering, "how it works" → cyan lines draw on a blue grid, then fill with colour.
- **X-ray / scan** — hidden truth → a scanning bar reveals the inside layer of an object.
- **Scale reveal** — "it's bigger than you think" → start on a tiny detail, pull out 10–100× to reveal it is part of something huge.
- **Paper cut-out parallax** — history, culture → 4–5 flat layers with paper shadow, slow parallax.
- **Light table** — evidence, documents → cards slide onto a glowing table, one gets a stamp.

**The travelling character's moves**
roll · bounce · be thrown on an arc · squash on landing · get pushed by particles · shrink and grey out (loss) · split into copies (scale) · be carried by others (acquisition) · swallow (ownership) · glow (victory) · leave a trail (history).

---

## 4 · Code kit (Remotion)

```tsx
const FPS = 30, W = 1920, H = 1080, CX = 960, CY = 540;
const ease = Easing.bezier(0.16, 1, 0.3, 1);      // entrances / moves
const inout = Easing.bezier(0.65, 0, 0.35, 1);    // on-screen travel
const cl = (x: number) => Math.max(0, Math.min(1, x));
const lin = (t: number, a: number, b: number, e = ease) => e(cl((t - a) / (b - a)));
const sp = (t: number, at: number, damping = 13, stiffness = 150) =>
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 0.8}});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// Camera: bring world point (fx,fy) to screen centre at zoom k
const Cam = ({k, fx, fy, bg, children}) => (
  <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', width: W, height: H, transformOrigin: '0 0',
      transform: `translate(${CX - fx * k}px, ${CY - fy * k}px) scale(${k})`}}>{children}</div>
  </AbsoluteFill>
);

// Dive-in portal ending exactly at `at`
const Zoom = ({t, at, dur = 0.55, portal, outer, outerBg, inner, innerBg}) => {
  const e = lin(t, at - dur, at, Easing.bezier(0.55, 0, 0.9, 0.4));
  const k = Math.pow(70, e);
  const fx = mix(CX, portal.x, Math.min(1, e * 1.6)), fy = mix(CY, portal.y, Math.min(1, e * 1.6));
  const e2 = lin(t, at - dur * 0.45, at, ease);   // inner finishes AT the boundary (no jump)
  return (<AbsoluteFill>
    <Cam k={k} fx={fx} fy={fy} bg={outerBg}>{outer}</Cam>
    {e > 0.55 && <AbsoluteFill style={{opacity: cl((e - 0.55) / 0.25)}}>
      <Cam k={mix(0.25, 1, e2)} fx={CX} fy={CY} bg={innerBg}>{inner}</Cam></AbsoluteFill>}
  </AbsoluteFill>);
};

// Pull-out portal: previous world lives inside tile TA of the next world
// <Cam k={mix(W / TA.w, 1, e)} fx={mix(TA.x + TA.w/2, CX, e)} fy={mix(TA.y + TA.h/2, CY, e)} bg={...}>
//   <WorldNext t={t} />   // which renders <WorldPrev t={t}/> scaled by TA.w / W inside TA
// </Cam>

// Dot-matrix text (particles) sampled from a canvas
function useDots(text: string, font: string, w: number, h: number, step: number) {
  const [pts, setPts] = useState<[number, number][] | null>(null);
  const [handle] = useState(() => delayRender('dots ' + text));
  useEffect(() => {
    document.fonts.load(font, text).then(() => document.fonts.ready).then(() => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.font = font;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(text, w / 2, h / 2);
      const d = g.getImageData(0, 0, w, h).data; const out: [number, number][] = [];
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step)
        if (d[(y * w + x) * 4 + 3] > 140) out.push([x - w / 2, y - h / 2]);
      setPts(out); continueRender(handle);
    });
  }, []);
  return pts;
}

// Isometric projection
const iso = (i: number, j: number, z = 0) => ({x: ISO_CX + (i - j) * TW / 2, y: ISO_CY + (i + j) * TH / 2 - z});

// Deterministic randomness only: random(`seed-${i}`) from 'remotion' (never Math.random)
```

Physics without a library: gravity `y = y0 + v0*τ + 0.5*g*τ²`, bounce by mirroring after impact with damping 0.45, spin `r = ω*τ`. Arcs: quadratic/cubic Bézier evaluated by hand; trails = the same curve sampled at `u − i·0.045`.

Animated grain overlay (adds film texture to flat colours):
```tsx
<AbsoluteFill style={{opacity: 0.05, mixBlendMode: 'overlay', backgroundImage:
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' seed='${frame % 7}'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")`}} />
```

---

## 5 · Narration sync rules

- Every stress word gets a visual event within ±0.1 s of its start (`s`).
- Numbers start counting on the number word and land when it ends; if the number can be derived from the visual (risen cubes, filled ticks), derive it.
- World boundaries sit on sentence starts; the dive ends exactly on the first word of the new idea.
- A question in the script = a pause in motion (0.3–0.5 s of stillness, then release).
- The twist / payoff of the script gets the biggest portal of the film.
- Write absolute times in code; retiming is just editing numbers.

---

## 6 · Motion feel

- Objects enter with springs (damping 9–14, stiffness 150–200); overshoot is welcome.
- Camera moves use `inout`; dives accelerate in, worlds decelerate out.
- Stagger groups by 0.03–0.08 s with a spatial order (diagonal, from the character outward).
- Something always alive: drifting rings, speed lines, scrolling rows, pulsing character, grain.
- Exits are rare: the portal is the exit.
- Use squash & stretch on the character (landing scale 1.25 → 1 in 0.4 s).

---

## 7 · Sound design

| Event | Sound | Vol |
|---|---|---|
| ordinary dive / pull-out | soft airy swell | 0.12 |
| section dive, climax | whoosh / swoosh | 0.22 |
| object appears | pop, pop-high | 0.2 |
| dial, counter ticks | tick | 0.15 |
| reveal, particles form | sparkle | 0.22 |
| surprise, collapse | impact | 0.25–0.3 |
| money | coin | 0.3 |
| typing | typing | 0.2 |
| final number | ding / chime | 0.2 |

- Local CC0 pack: `public/reelcn/sfx/*.mp3`. Check every file exists before rendering (a 404 kills the render).
- Sparse: in long videos, no repetitive whooshes; sound only on moments that matter. The music-sfx skill wins on conflicts.
- Music bed −22 dB under the voice, calm, no pounding beat (≈ volume 0.04 when the voice averages −18 dBFS).

---

## 8 · Type, language, brand

- Persian labels: Vazirmatn 500–900, `direction: rtl`. Latin names and numbers: Inter 700–900, `direction: ltr`, letter-spacing −0.035em. Digits in Latin.
- Put every counter or Latin word in an `ltr` box, or `$`, `%` and digits flip.
- Labels ≤ 6 words; big numbers 200–300 px.
- No channel logo anywhere (no T), no letterbox bars.
- Companies, products and AI models appear with their **real logos** (see section 12), never with made-up stand-ins.

---

## 9 · QA and render

1. Stills at ~30 timestamps (each world's key frame + mid-dive frames): `npx remotion still Comp out.png --frame=N --scale=0.3`.
2. Contact-sheet them (PIL) and check: one focus per frame, no overlaps, no flipped digits, portal visible before each dive, no empty frames, colours of neighbours contrast.
3. Check the dive frames: the portal must fully cover the screen before the inner world appears.
4. Render with `--concurrency` ≤ CPU cores, to `/tmp`, then re-encode `libx264 -crf 22 -pix_fmt yuv420p -movflags +faststart`.

---

## 10 · Anti-patterns

- A dark stage with cards fading in and out (that is the old style; not here).
- Kinetic typography doing the storytelling.
- The same transition twice in a row, or any motion pattern repeated (see section C).
- Two things animating for attention at once.
- Decorative motion unrelated to the narration.
- Fake data: if you show a number, it is the narrator's number.

---

## 11 · Idea bank (steal, remix, invent)

- The narrator says a year → the world becomes a calendar page that tears off.
- "Everyone uses it" → the character duplicates into thousands of dots forming a crowd.
- A company buys another → the character opens like a mouth (swallow portal).
- "Hidden" → an X-ray scan bar passes, revealing a second layer.
- A ranking → bars as skyscrapers, camera flies between them, the winner's roof lights up.
- Speed → the world stretches with motion blur, then snaps.
- "Inside the model" → dive into a neuron dot, its edges become roads of a city.
- A law or rule → a stamp slams down and the impact shakes the world.
- Money flowing → a river of coins along a Bézier, the character surfs it.
- Failure → the world loses colour (saturation 1 → 0) except the character.
- A question → the screen becomes a search bar; the answer is typed by the world itself.

Add every new trick that works to this bank.

---

## 12 · Real logos (always the real thing)

Whenever the narration names a company, product or AI model (ChatGPT, OpenAI, Gemini, Claude, DeepSeek, Qwen, SoftBank, Toyota, Sony…), show its **official logo**, found on the internet, not an invented shape.

**Where to get them, in this order**
1. **Simple Icons** — clean single-path SVGs; the brand hex is in the npm package's `data/simple-icons.json`. Fetch with `curl -A 'Mozilla/5.0' https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg` (the simpleicons.org CDN may block scripts). Verified slugs (Dec 2026): `openai`, `googlegemini`, `claude`, `anthropic`, `deepseek`, `qwen`, `toyota`, `sony`. Not there: `softbank` → use step 2 or 3.
2. **The brand's own press / media kit** (search "<brand> press kit logo svg"). Best quality, correct versions.
3. **Wikimedia Commons** SVG (`commons.wikimedia.org`, search "<brand> logo svg"), check the file history is the current logo.
4. **lobehub icons** for AI models and labs (`https://github.com/lobehub/lobe-icons`, npm `@lobehub/icons-static-svg`) — covers Chinese labs (Qwen, Kimi/Moonshot, Zhipu GLM, Doubao, MiniMax, Hunyuan, ERNIE, Baichuan, Yi…).

**How to use them**
- Download into `public/logos/<slug>.svg` with `curl`, open the file and verify it is an SVG of the right, current logo (not a 404 page, not an old version).
- Keep a `public/logos/SOURCES.md` line per logo: name, URL, date fetched.
- Render with `<Img src={staticFile('logos/openai.svg')} />` or inline the SVG so you can animate its paths (stroke-draw the mark, then fill).
- Respect the logo: original proportions, official colours (or pure white/black on a strong background), clear space around it, never stretched, never redrawn, never recoloured into a different brand colour.
- Logos may live *inside* the system: on a glass pill, on a chip in the wall, on a card being thrown, as the portal itself (dive into the OpenAI knot, come out in the next world).
- If no trustworthy logo is found, use the name in its brand typeface style (Inter bold) on a neutral chip, and note it in SOURCES.md. Never fake a logo.

---

---

## 13 · One signature invention per film (mandatory)

Every film must contain **one idea nobody has seen in the previous films**. Before building, write a short pitch:

```
FILM CONCEPT
Hero object: (what travels, and why it fits this story)
Colour script: (8–10 hex values)
Signature invention: (the one new trick of this film)
Biggest moment: (which word, which portal, why)
Joke / surprise: (one)
```

Ways to find the invention:
- Turn the topic's own object into the camera (a CAPTCHA grid becomes the world's floor; a GPU chip's circuit becomes roads).
- Let the hero object change material at the twist (red ball → gold coin → glass).
- Break the frame once (an object knocks the "screen" and it cracks; the world tilts).
- Make the data physical in a new way (water level, stacked books, queue of people dots).
- Use the narrator's rhythm: a list of three becomes three bounces.

Log each film's invention in the idea bank (section 11) so the next film does something else.
