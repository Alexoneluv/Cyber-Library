# UI Agent — Volume Slider + Always-Open Player

**Task ID:** TASK-021  
**Branch:** `feat/player-volume-always-open`  
**Zone:** UI  
**Depends on:** Wave 5 merged on `main` (TASK-016–020, especially TASK-018 unmute + TASK-019 terminal sizing)

## Mission

1. **Add a volume slider** back to Cyberpunk Hacker Radio (Play / Stop / Mute stay).
2. **Player always open on desktop** — visible at full size right after boot → main interface, **without** needing to click/focus the terminal first.

## Requirements

### 1. Volume slider

- Re-add a labeled range control (`Vol` or `Volume`) in the player toolbar, next to Mute
- Range: `0`–`1` (step `0.01`) or `0`–`100` mapped to YouTube `setVolume(0–100)`
- Sync state with the iframe:
  - Moving slider updates volume live
  - At `0` → mute; above `0` → unmute if was muted via slider
  - Mute button still toggles mute; unmuting restores last non-zero volume (or `CHILL_VIDEO.defaultVolume`)
- Default volume on first load: `CHILL_VIDEO.defaultVolume` (50) — keep TASK-018 unmute behavior
- Reuse existing `.chill-volume` styles in `src/index.css` if present; match Sci-Fi HUD look (cyan accent, ≥44px touch target on label row)
- a11y: `aria-label="Radio volume"`, keyboard accessible

### 2. Always-open player (lg+)

- On `lg+`, after boot completes, the hacker radio panel must appear **immediately** at the same visual size as the terminal — **no click on terminal required**
- Current bug/UX: height may depend on `[data-terminal-panel]` + `ResizeObserver`; ensure sizing works on **first paint** without terminal focus/click
- Preferred approach (pick cleanest):
  - **CSS-first:** parent row `lg:items-stretch`, both columns `lg:self-stretch`, both panels `lg:flex-1` + shared min-height (`min-h-[min(420px,50vh)]` aligned with terminal scroll area)
  - **ResizeObserver** may remain as enhancement, but player must never collapse/wait for terminal interaction
- Autoplay on mount (`lg+`) unchanged — must still work without terminal click
- Mobile: player stays `hidden` below `lg` (no change)
- Do not remove terminal; side-by-side layout preserved

## Files

- `src/components/ChillPlayer.tsx` (primary — volume state + toolbar + height logic)
- `src/index.css` — `.chill-volume` tweaks if needed
- `src/data/chillVideos.ts` — only if volume constants need adjustment
- Optional layout touch: `src/components/TerminalPrompt.tsx`, `src/components/HeroSection.tsx` (stretch/min-height only — no terminal command logic)

## Do NOT

- Remove Play / Stop / Mute or break TASK-018 unmute-on-Play fallback
- Change EQ gradient (TASK-020) or YouTube video id
- Add npm dependencies
- Merge to `main`

## Before PR

```bash
npm run check
npm run test
```

Manual check at **1280px+**: boot → main → player visible + sized without clicking terminal; slider changes volume; Mute still works.

Update `AGENTS.md`: TASK-021 → `done` + Handoff Notes (bundle gzip size).

## PR title

`feat: add volume slider and keep player always open on desktop`
