# UI Agent — Boot Screen Layout Fix (Desktop)

**Task ID:** TASK-012  
**Branch:** `fix/boot-layout`  
**Zone:** UI (boot visuals in `HeroSection.tsx`)  
**Depends on:** Wave 2 merged on `main`

## Mission

Fix the **boot / loading screen** on desktop so boot log lines **stay visible** on screen and the **[ INITIALIZE SYSTEM ACCESS ]** button **does not overlap** the typed lines.

## Problem (reported)

- During boot, typewriter lines appear to **scroll / flow upward off the page**
- When the initialize button appears, it **covers** the boot log text

## Context

- `BootScreen` in `src/components/HeroSection.tsx`
- `useTypewriter(BOOT_LOGS)` — 3 lines + progress bar + button in one column
- Container: `flex flex-col items-center justify-center` on full viewport

## Requirements

1. **Reserve vertical space** for all boot lines from the start (min-height for log block = 3 lines + header)
2. Boot log area: use layout that **grows downward**, not upward off-screen
   - Avoid `justify-center` collapsing when content grows — consider `justify-center` on outer + inner `flex flex-col justify-end` or fixed min-height log panel
3. **Progress bar** stays between logs and button
4. **Initialize button** appears **below** logs with consistent `mt-*` gap — never absolute-positioned over text
5. Desktop **1280×720** and **1920×1080**: all 3 log lines + bar + button visible without scroll
6. Mobile **375px**: still readable, button min 44px touch target (a11y)
7. Do **not** change boot copy text or typewriter timing unless needed for layout
8. Preserve boot exit animation (warp / blur) and `prefers-reduced-motion` behavior

## Files (expected)

- `src/components/HeroSection.tsx` — `BootScreen`, possibly `InitializeButton` wrapper
- Optional: `src/index.css` — boot panel utility class

## Do NOT

- Change `bootSession` / sessionStorage logic (`src/data/bootSession.ts`)
- Merge to `main`

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md TASK-012 + Handoff Notes.

## PR title

`fix: boot screen log layout — keep lines visible, button below text`
