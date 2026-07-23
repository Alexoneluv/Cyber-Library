# UI Agent — X Brand Glow

**Task ID:** TASK-010  
**Branch:** `fix/x-glow`  
**Zone:** UI  
**Depends on:** Wave 2 complete

## Mission

Make the letter **X** in the hero brand title `XODX` the primary glow signal — brand-first, not a flat whole-word haze.

## Requirements

- Wrap each `X` in `GlitchTitle` with class `x-glow`
- Keep `OD` quieter (`text-slate-100`, no breathe animation)
- Soften ambient `.title-glow` on the full word; strong cyan-primary / purple-secondary bloom on `.x-glow`
- Respect `prefers-reduced-motion` — disable `x-glow-breathe`
- Files: `src/components/HeroSection.tsx`, `src/index.css`

## Do NOT

- Change boot / session logic
- Add dependencies
- Merge to main

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-010 + Handoff Notes.

## PR title

`fix: brand-first X glow on hero title`
