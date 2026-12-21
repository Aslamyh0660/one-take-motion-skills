---
name: thumbnail
description: Design the YouTube thumbnail for a Hossein Trexu video: hero shape on the left, two-line Changa ExtraBold text on the right (white line + big accent line), dark accent-tinted background with a warm halo and subtle indirect neon symbols. Use when a video needs a thumbnail or thumbnail options.
---

# Thumbnail Skill

Read `../../CHANNEL.md`. Titles and thumbnails are the channel's main lever (Browse traffic, CTR), so this step deserves real care.

## 1 · Spec
- Build at **1920×1080**, export **1280×720 JPG < 2 MB**. Check readability at ~320 px wide (phone feed size).
- **One accent colour per video.** It also becomes the video's accent / through-line colour in the motion graphics.
- Keep the established style, but **never copy an older thumbnail's concept**.

## 2 · Layout
```
┌────────────────────────────────────────────┐
│  ◌ symbols (faint, blurred)                │
│  ┌──────┐          line 1 (white, ~140 px) │
│  │ HERO │          LINE 2 (accent, ~215 px)│
│  └──────┘                                  │
│▁▁▁▁▁▁▁▁ warm halo rising from bottom ▁▁▁▁▁▁│
└────────────────────────────────────────────┘
```
- **Hero shape on the left**: one bold, rim-lit vector object or squircle icon with a monoline glyph, plus one story badge (check, X, receipt, number). It may be the video's through-line object (the thing the portals pass through), which ties thumbnail and video together.
- **Text on the right**, RTL, two lines.
- Leave the bottom-right corner free of key content (YouTube's duration stamp).

## 3 · Text
- Font: **Changa ExtraBold 800** (thumbnails only; text inside videos is Vazirmatn).
- **Line 1 white** (~140 px). **Line 2 much bigger in the accent colour** (~215 px) with a soft glow.
- One punchy sentence split over two lines, ≤ 4 words, ends with ! or ?.
- Short and literal, little metaphor. Latin digits for numbers.
- **Title ≠ thumbnail text**: the title is the clear question; the thumbnail is the punchline. Never repeat it.

Examples: «مجانی» / «کار کردی!» (CAPTCHA, cobalt) · «یک روز کامل» / «فکر می‌کنه!» (24-hour reasoning).
Rejected style: «جلوی خودش باخت!» (too metaphorical, weak).

## 4 · Background and depth
- **Dark background**: a very dark tint of the accent (dark violet, dark teal, maroon-black…), **never pure black**. The thumbnail is monochrome in the accent.
- Soft accent glow behind the hero; **warm halo rising from the bottom edge**; faint dot grid; light grain.
- Depth via blur on small decorative pieces; at most one glass chip.

## 5 · Subtle indirect symbols
- 1–3 **indirect topic symbols** as neon line-art that fades and blurs with distance. The owner credits these small details for clicks.
- Indirect means a hint, not a label: rising-sun disc + torii + blurred sakura for Japan; a 3×3 grid for CAPTCHA; a faint zeta line for Riemann.
- Keep them quiet: they must not compete with the text at 320 px.

## 6 · Accent colour guide
| Topic feel | Accent | Background tint |
|---|---|---|
| Japan / danger / urgency | crimson | maroon-black |
| AI labs, security, web | cobalt / neon blue | deep navy |
| Internet lock, control | neon violet | dark violet |
| Growth, benchmarks | neon green | deep green-black |
| Models, data | teal / cyan | dark teal |
| Money | gold | deep brown-black |
Red only for danger or a downtrend when it isn't the accent.

## 7 · Never
- No channel logo (no T), no watermark.
- No photos or screenshots, no faces.
- No more than two lines of text; no thin fonts.
- No copy of a previous concept.

## 8 · Process
1. Read the script's thumbnail-text options and the beat sheet (through-line object, accent).
2. Sketch 3 concepts (hero + symbol idea + text), pick one.
3. Build (SVG / Figma / HTML-canvas, any tool that keeps text editable).
4. Export JPG, then view at full size and at 320 px.
5. Deliver **1 main version** (alternatives on request) plus the **editable source** so text can be changed.

## Quality gate
- [ ] 1280×720, JPG, < 2 MB.
- [ ] Text readable at 320 px; line 2 clearly the biggest thing.
- [ ] Changa ExtraBold 800; line 1 white, line 2 accent.
- [ ] Background is a dark accent tint, not black; warm bottom halo present.
- [ ] Hero on the left, at least one subtle indirect symbol.
- [ ] Text differs from the title; no logo; nothing in the duration corner.

## Hand-off
- Accent colour + hero object → the motion graphics (One-Take Portal Motion, `/SKILL.md`): the accent is the through-line colour and should return in the climax and ending worlds.
- JPG + source → `upload-publishing`; keep an alternate ready for a CTR test (`analytics-review`).
