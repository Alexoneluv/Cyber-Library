# UI Agent — Rounded Glow on Letter «X»

**Task ID:** TASK-010  
**Branch:** `fix/x-glow`  
**Zone:** UI  
**Depends on:** Wave 2 merged on `main`

## Mission

Make the glow around the **first letter «X»** in the hero title `XODX` softer and **more rounded** (radial / pill-shaped halo), not a flat rectangular text-shadow bleed.

## Context

- Title: `GlitchTitle()` in `src/components/HeroSection.tsx`
- Current glow: `.title-glow` in `src/index.css` — uniform `text-shadow` on whole word
- Palette: cyan-primary, purple-secondary (keep Wave 2 balance)

## Requirements

1. **Split styling** so only the first character `X` gets the enhanced rounded glow; `ODX` keeps subtler glow or inherits lighter shadow
2. **Rounded halo techniques** (pick one or combine — CSS only, no new deps):
   - `span` wrapper on `X` with `::before` pseudo radial-gradient + `blur` + low opacity
   - or `filter: drop-shadow` with layered radial feel
   - optional subtle `border-radius` on glow layer for pill/ orb effect
3. **Glitch hover** layers must still align — don't break hover glitch on full word
4. **`prefers-reduced-motion`:** static glow, no pulse if reduced motion (match `.title-glow` behavior)
5. Verify at **1280px** desktop and **375px** mobile — glow must not clip or overflow layout

## Files (expected)

- `src/components/HeroSection.tsx` — markup for `X` vs `ODX`
- `src/index.css` — new classes (e.g. `.title-x-glow`, `.title-rest`)

## Do NOT

- Change title text content or font size scale
- Reintroduce purple overload on sections below hero
- Merge to `main`

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-010 + Handoff Notes.

## PR title

`fix: rounded radial glow on hero letter X`
