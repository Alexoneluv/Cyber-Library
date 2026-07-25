# UI Agent — Black + Red Theme

**Task ID:** TASK-023  
**Branch:** `feat/black-red-theme`  
**Zone:** UI (`src/components/**`, `src/index.css`, `src/App.tsx` layout/visual)  
**Depends on:** PR #25 / #26 merged on `main` (pull latest first)

## Mission

Recolor the Cyber-Library portfolio to a **black + red** Sci-Fi palette (multiple red shades). Remove purple/cyan as primary accents.

## Requirements

1. `git pull origin main` — start from current main
2. Recolor backgrounds, accents, glow, EQ, panels to black + red variants
3. Drop purple/cyan as main accents; keep Sci-Fi HUD + `font-mono`
4. **Visual only** — do not change boot/terminal/player/projects/contact logic
5. Cross-platform: 375px + 1280px, focus rings, 44px targets, `prefers-reduced-motion`
6. No new npm dependencies

## Files (typical)

- `src/index.css`
- `src/components/*.tsx` (className / glow colors)
- `src/App.tsx` if layout colors only
- Optional: `public/favicon.svg` to match theme

## Do NOT

- Change boot/sessionStorage, command resolvers, YouTube API wiring, or section structure
- Merge to main

## Before PR

```bash
npm run check && npm run test
```

Update `AGENTS.md`: TASK-023 `done` + Handoff Notes.

## PR title

`feat: recolor site to black and red theme`
