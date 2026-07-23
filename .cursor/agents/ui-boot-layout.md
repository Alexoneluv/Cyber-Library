# UI Agent — Boot Screen Layout Fix (Desktop)

**Task ID:** TASK-012  
**Branch:** `fix/boot-layout`  
**Zone:** UI (boot visuals in `HeroSection.tsx`)  
**Depends on:** Wave 2 merged on `main`

## Mission

Fix the **boot / loading screen** on desktop: logs stay visible, initialize button does not overlap text, full viewport coverage without breaking multi-section scroll.

## Requirements

1. Boot screen fills viewport (`min-h-dvh`); center logs + initialize CTA
2. Do **not** re-add `overflow-hidden` on hero root (breaks scroll to projects/contact)
3. Boot log lines grow downward; button below progress bar with clear spacing
4. Fix `BootProgressBar`: percentage label outside `h-1 overflow-hidden`
5. Lock body scroll while boot is active
6. Mobile **375px**: scrollable if needed; button min 44px touch target
7. Preserve boot exit animation and `prefers-reduced-motion`

## Files

- `src/components/HeroSection.tsx` — `BootScreen`
- `src/components/CyberEffects.tsx` — `BootProgressBar`

## Do NOT

- Change `bootSession` / sessionStorage logic
- Merge to `main`

## Before PR

```bash
npm run check && npm run test
```

Update AGENTS.md TASK-012 + Handoff Notes.

## PR title

`fix: restore full-viewport boot screen layout`
