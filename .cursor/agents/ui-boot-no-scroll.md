# UI Agent — Boot Screen No Scroll

**Task ID:** TASK-013  
**Branch:** `fix/boot-no-scroll`  
**Zone:** UI (boot visuals in `HeroSection.tsx`)  
**Depends on:** Wave 3 merged on `main`

## Mission

Remove **all scrolling** from the boot / loading screen. The boot sequence must feel like a fixed full-screen overlay — no scrollbars, no scroll gestures, no content drifting off-screen.

## Problem (current)

- `BootScreen` uses `overflow-y-auto` on the boot container (`HeroSection.tsx` ~line 170)
- On some viewports boot content can scroll; user wants **zero scroll** during boot

## Requirements

1. Boot container: **no vertical scroll** — use `overflow-hidden` (not `overflow-y-auto`)
2. Keep boot content **fully visible** without scrolling at 1280×720, 1920×1080, and 375×667
   - If needed: slightly reduce padding, font size, or spacing — do **not** re-enable scroll
3. **Body scroll lock** during boot — verify existing `document.body.style.overflow = "hidden"` in `HeroSection` works; fix gaps (e.g. `html` overflow, iOS touch scroll)
4. Optional: `overscroll-behavior: none` on boot layer
5. After boot completes, restore normal page scroll (existing cleanup must remain)
6. Do **not** change boot copy, typewriter timing, or `bootSession` logic
7. `prefers-reduced-motion`: layout-only fix, no new animations

## Files (expected)

- `src/components/HeroSection.tsx` — `BootScreen`, body lock effect
- Optional: `src/index.css` — boot utility class

## Do NOT

- Touch `src/data/bootSession.ts`
- Re-add hero root `overflow-hidden` (breaks section scroll after boot)
- Merge to `main`

## Before PR

```bash
npm run check && npm run test
```

Update AGENTS.md TASK-013 + Handoff Notes.

## PR title

`fix: disable scroll on boot loading screen`
