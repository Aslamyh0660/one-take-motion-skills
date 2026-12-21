---
name: thumbnail
description: Design the YouTube thumbnail for a Hossein Trexu video in the "Sticker Collage" style: a bright, per-video background with a fine dot pattern, the story told by 3–6 rotated die-cut stickers (real logos, objects, one number), and a two-line Changa ExtraBold title on the right with a coloured pill under line 2. Use whenever a video needs a thumbnail or thumbnail options.
---

# Thumbnail Skill · Sticker Collage

Read `../../CHANNEL.md` first. Titles and thumbnails are the channel's main lever (Browse traffic, CTR), so this step deserves real care.

Examples in `examples/thumbnails/` exist **only to remove ambiguity about the style** (what a sticker, the pill, the dot pattern look like). Never copy their ideas, objects or layouts; every video gets its own invention.

---

## 1 · Style DNA (the only fixed thing)

> *A bright, flat, single-colour board with a subtle dot grid; the story is told by a handful of tactile die-cut stickers (thick white border, soft drop shadow, slightly rotated) that are real things — real brand logos, simple objects, one big number; on the right, a two-line Persian title in Changa ExtraBold: a black line, then a punchline on a solid coloured pill tilted a few degrees.*

Signature traits:
- **Light and playful, never dark.** The board is a confident, bright colour. No black backgrounds, no neon-on-dark, no gradients.
- **No fixed colour theme for the channel.** Each video picks its own board colour from its topic (and, when there is one, from its motion-graphics colour script). Consecutive videos should not share a board colour.
- **Stickers, not illustrations.** Everything on the left is a sticker: white 10 px border (at 1920 px), 40 px corner radius (or the object's own shape), shadow `0 18px 0 rgba(0,0,0,.16), 0 30px 60px rgba(0,0,0,.25)`, rotation between −12° and +12°, never two neighbours at the same angle.
- **Real things only.** Companies, products, apps and AI models appear as their **real logos** on white rounded-square chips. Objects (a chip, a checkbox, a flag, a robot, a chart arrow) are drawn simply and recognisably, toy-like, flat with soft depth.
- **One number, if the story has one** ($64.6B, 15,000, $6M), as its own sticker in Inter Black with Latin digits.
- **The title is the punchline, not the topic.**

---

## 2 · Canvas & layout

- Build at **1920×1080**, export **1280×720 JPG < 2 MB** (target ~100–150 KB at quality 90+).
- **Left ~55 %: the collage.** 3–6 stickers. One clear hero sticker (largest), the rest smaller. Overlaps are welcome between stickers, never over the title.
- **Right ~45 %: the title**, right-aligned, vertically centred slightly above middle (top ≈ 270–330 px).
- Keep the **bottom-right corner (~280×120 px at 1280 width) empty**: YouTube's duration badge sits there.
- Safe margin: 60–90 px from every edge for anything important.
- Test at **320 px wide** (phone feed): the title must read, the hero sticker must be recognisable, the logo must be identifiable.

---

## 3 · Background

- One flat colour + a dot grid: dots 3 px radius, 36 px spacing, dot colour = board colour ~8–10 % darker.
  ```css
  background: #FFD84D;
  background-image: radial-gradient(#F2C230 3px, transparent 3px);
  background-size: 36px 36px;
  ```
- Pick a **light-to-mid** value (luminance high enough that black text reads). Good family: sunflower, coral, sky, mint, lilac, peach, lime, bubblegum. Avoid muddy and dark tones.
- The colour should mean something for the topic (Japan → coral/red, Google/CAPTCHA → sky blue, a Chinese lab → mint or red, money → yellow), but the choice is yours each time.

---

## 4 · Stickers

- **Hero sticker**: the one image that is the story. 450–600 px on its long side.
- **Logo chips**: white rounded squares, 190–300 px, logo at 64 % of the chip. Use the brand colour of the logo (or black for monochrome marks like OpenAI).
- **Number sticker**: solid colour pill, Inter 900, 90–120 px, letter-spacing −0.04em, `direction: ltr`.
- **Prop stickers**: small supporting objects (a heart, an arrow, an ✕, a checkbox, a grid). Max two.
- Material: flat fills, rounded geometry, soft shadow under each sticker; no outlines other than the white border (a thin black stroke is allowed only on small hand-drawn props).
- Each sticker gets its own rotation; the composition should feel hand-placed, not gridded.
- Never more than 6 stickers. If it feels busy, remove one.

---

## 5 · Real logos (mandatory)

Same rule as the motion graphics (`/SKILL.md`):
1. **Simple Icons**: `curl -A 'Mozilla/5.0' https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg` (verified: `openai`, `google`, `googlegemini`, `claude`, `anthropic`, `deepseek`, `qwen`, `toyota`, `sony`).
2. The brand's own press kit, then Wikimedia Commons SVG, then `lobehub/lobe-icons` for AI labs.
- Save to `public/logos/<slug>.svg`, log name + URL + date in `public/logos/SOURCES.md`, open the file to verify it is the right, current logo.
- Recolour monochrome SVGs with a CSS mask so the official brand colour is used:
  ```tsx
  <div style={{width: s*0.64, height: s*0.64, background: '#4D6BFE',
    WebkitMaskImage: `url(${staticFile('logos/deepseek.svg')})`, WebkitMaskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
  ```
- Never redraw, stretch or fake a logo. If no trustworthy logo exists, use a name sticker instead.

---

## 6 · Title

- **Font: Changa ExtraBold 800** (thumbnails only; text inside videos is Vazirmatn).
- **Line 1**: 100–120 px, near-black `#141414`, the setup (2–4 words).
- **Line 2**: 140–170 px, on a **solid coloured pill** (radius 30, padding `0 44px 16px`, rotated −3°). The pill colour contrasts with the board (black on yellow, cobalt on sky, blue on mint…); text colour on the pill is white or the board colour.
- Line 2 is the punchline: 1–3 words, often ending in `!` or `؟`.
- Total ≤ ~6 words. Latin names inside the title only when they are the point (e.g. ChatGPT).
- **Title ≠ thumbnail text**: the YouTube title is the clear question; the thumbnail is the punchline. Never repeat it word for word.
- RTL: set `direction: rtl` on Persian; numbers and Latin in their own `ltr` box.

---

## 7 · Workflow

1. Read the script and the YouTube title. Write the punchline (line 2) first, then the setup (line 1).
2. List the real things in the story (companies, products, one number). Fetch their logos.
3. Invent the hero sticker: the single object that makes someone curious. Write one sentence on why it makes them click.
4. Pick the board colour (check it differs from the last video's).
5. Build in Remotion (one `Composition`, 1 frame, 1920×1080) or any vector tool; render, downscale with Lanczos to 1280×720.
6. Run the checklist; make **2 variants** (different hero or different line 2) for a CTR test.

---

## 8 · Quality checklist

- [ ] Bright board + dot grid; not dark; colour differs from the previous video.
- [ ] 3–6 stickers, one clear hero, white borders, varied rotations, soft shadows.
- [ ] Every brand is its **real logo**, sourced and logged.
- [ ] Changa 800; line 1 black; line 2 on a contrasting tilted pill.
- [ ] Title reads at 320 px; nothing overlaps the title.
- [ ] Bottom-right corner free for the duration badge.
- [ ] Thumbnail text differs from the YouTube title.
- [ ] No channel logo (no T), no borders/frames around the whole image, no small text, no clutter.
- [ ] Ideas are new for this video (not copied from `examples/thumbnails/`).

---

## 9 · Common mistakes

- Stickers placed on a grid at the same angle → looks like an app screenshot, not a collage.
- Pill too wide and colliding with a sticker → shorten line 2 or move the sticker.
- Logo chip without real logo / a look-alike icon.
- Two numbers competing; keep one.
- Board colour too dark or too saturated for black text.

---

## 10 · Hand-off

- JPG + source → `upload-publishing`.
- The alternate variant → `analytics-review` for the CTR test after the first 48 hours.
