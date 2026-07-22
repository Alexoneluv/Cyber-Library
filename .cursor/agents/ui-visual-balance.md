# UI Agent — Visual Balance & Layout Polish

**Task ID:** TASK-007  
**Branch:** `fix/visual-balance`  
**Zone:** UI  
**Depends on:** TASK-001–004 merged on `main`

## Mission

Balance the Sci-Fi palette after section merges — reduce purple overload, keep hero effects in viewport only.

## Requirements

- Hero effects (grid, particles, scanlines, HUD) scoped to **first viewport only**
- Terminal / Projects / Contact on clean `bg-slate-950` with cyan accents
- Contact uses `comm-panel` (not duplicate `terminal-panel` scanlines)
- Projects cards: slate/cyan borders, subtle glow
- Title glow: cyan-primary, purple secondary
- Verify at 375px and 1280px widths

## Reference

Local fix may already exist in working tree — verify and complete if gaps remain.

## Do NOT

- Remove Sci-Fi identity entirely
- Merge to main

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-007 + Handoff Notes.

## PR title

`fix: balance purple/cyan visuals after section merges`
