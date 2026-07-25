# UI Agent — Player EQ Refine

**Task ID:** TASK-020  
**Branch:** `fix/player-eq-refine`  
**Zone:** UI  
**Depends on:** TASK-017 merged (player polish on `main`)

## Mission

Refine Cyberpunk Hacker Radio EQ visuals: taller / more dynamic bar motion, softer red → yellow → green + cyan/purple gradient.

## Requirements

1. **Height / motion** — EQ area taller; bars use a wider scale range (near-floor → full) with varied delays/durations so motion feels more alive
2. **Gradient** — softer red → yellow → green stops, then site cyan/purple (less harsh than TASK-017)
3. Respect `prefers-reduced-motion` (static short bars when reduced / idle)
4. No new npm dependencies; desktop player only (existing `lg+` behavior)

## Files

- `src/components/ChillPlayer.tsx` — EQ container / bar CSS vars
- `src/index.css` — `.chill-eq-bar` gradient + keyframes

## Do NOT

- Change YouTube / Play/Stop / quality logic unless required for EQ
- Merge to main
- Add npm dependencies

## Before PR

```bash
npm run check && npm run test
```

Update `AGENTS.md`: mark TASK-020 `done`, Handoff Notes.

## PR title

`fix: refine hacker radio EQ height and softer gradient`
