# UI Agent — EQ Height Motion + Softer Gradient

**Task ID:** TASK-020  
**Branch:** `fix/player-eq-refine`  
**Zone:** UI  
**Depends on:** TASK-017 merged; prefer after TASK-018/019 if both open  
**Merge order:** 3rd in Wave 5 (CSS-heavy, merge last)

## Mission

Refine the equalizer: **more dynamic vertical motion**, **softer / less intense gradient** (still Sci-Fi, not neon overload).

## Requirements

1. **Height motion** — bars should bounce more clearly in the Y axis (stronger `scaleY` range, varied delays/durations). Keep motion gated by `prefers-reduced-motion` / `useReducedMotion()` (static or minimal when reduced).
2. **Gradient** — keep red → yellow → green idea, plus subtle cyan/purple accents, but **less strong**:
   - Lower saturation / opacity / glow (`box-shadow`)
   - Softer color stops (no harsh neon banding)
3. Prefer CSS in `src/index.css` (`.chill-eq-bar`, keyframes); only touch `ChillPlayer.tsx` for EQ bar count/CSS variables if needed
4. Do not change YouTube embed, controls, or panel sizing

## Files

- `src/index.css` (primary)
- `src/components/ChillPlayer.tsx` (EQ markup / CSS vars only if required)

## Do NOT

- Change Play/Stop/Mute or unmute defaults (TASK-018)
- Change terminal matching layout (TASK-019)
- Merge to `main`
- Add npm dependencies

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md: TASK-020 → `done` + Handoff Notes.

## PR title

`fix: refine player EQ height motion and soften gradient`
