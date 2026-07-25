# UI Agent — Match Player Height to Terminal

**Task ID:** TASK-019  
**Branch:** `fix/player-match-terminal`  
**Zone:** UI  
**Depends on:** TASK-017 merged; prefer after TASK-018 if both open  
**Merge order:** 2nd in Wave 5

## Mission

Make the Cyberpunk Hacker Radio **panel the same size as the open terminal panel** on desktop (`lg+`) — same width and same height.

## Requirements

1. Width: both already `max-w-3xl` — keep aligned in the side-by-side row
2. Height: player `terminal-panel` must match the **visible open terminal** panel height (not just `min-h` approximation)
3. Implementation hints (pick the cleanest):
   - Shared stretch: both sections `lg:self-stretch` + panels `lg:h-full` / `flex-1` under parent `lg:items-stretch`
   - And/or measure terminal panel with `ResizeObserver` and set player panel height
   - Ensure video area (`chill-yt-cover`) fills remaining space; cover-fit, no letterbox
4. Edit `TerminalPrompt.tsx` layout classes if needed so both columns stretch equally (UI zone OK)
5. Desktop only; do not break mobile (player stays `hidden` below `lg`)

## Files

- `src/components/ChillPlayer.tsx`
- `src/components/TerminalPrompt.tsx` (layout/stretch only — no terminal logic rewrite)
- `src/index.css` only if needed for height/flex helpers
- Optional: tiny layout tweak in `HeroSection.tsx` row wrapper (layout only)

## Do NOT

- Change Play/Stop/Mute / unmute behavior (TASK-018)
- Restyle EQ gradient (TASK-020)
- Merge to `main`
- Add npm dependencies

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md: TASK-019 → `done` + Handoff Notes.

## PR title

`fix: match hacker radio panel size to terminal`
