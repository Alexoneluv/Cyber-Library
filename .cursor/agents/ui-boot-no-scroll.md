# UI Agent — Boot Screen No Scroll

**Task ID:** TASK-013  
**Branch:** `fix/boot-no-scroll`  
**Zone:** UI (boot visuals in `HeroSection.tsx`)  
**Depends on:** TASK-012 merged on `main`

## Mission

Eliminate **all scrolling during the boot sequence** — fixed viewport lock, no rubber-band / overflow scroll on desktop or mobile.

## Requirements

1. Boot screen uses fixed viewport height (`h-dvh max-h-dvh`), **not** `min-h-dvh` + `overflow-y-auto`
2. Boot container: `overflow-hidden` — no internal scroll
3. Lock scroll on both `html` and `body` while boot is active; restore on complete
4. Set `overscroll-behavior: none` during boot to block bounce
5. Content (logs + progress + initialize CTA) must fit within one viewport at **375px** without scrolling — tighten spacing if needed
6. Do **not** put `overflow-hidden` on the hero root after boot (keeps projects/contact scroll)
7. Preserve boot exit animation and `prefers-reduced-motion`
8. Initialize button remains ≥ 44px touch target

## Files

- `src/components/HeroSection.tsx` — `BootScreen` + body/html scroll lock
- Optional: `src/index.css` only if a boot-specific utility is needed

## Do NOT

- Change `bootSession` / sessionStorage logic
- Break post-boot page scroll
- Merge to `main`
- Add npm dependencies

## Before PR

```bash
npm run check && npm run test
```

Update `AGENTS.md`: mark TASK-013 `done`, Handoff Notes.

## PR title

`fix: lock viewport — no scroll during boot`
