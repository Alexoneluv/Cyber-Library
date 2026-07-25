# UI Agent — Player Polish

**Task ID:** TASK-017  
**Branch:** `fix/player-polish`  
**Zone:** UI  
**Depends on:** TASK-016 merged (YouTube ChillPlayer on `main`)

## Mission

Polish Cyberpunk Hacker Radio: hotter EQ, max YouTube quality, match terminal panel size, Play/Stop only, reliable autoplay after boot (lg+).

## Requirements

1. **EQ** — more dynamic; gradient red → yellow → green + site cyan/purple
2. **Quality** — request `hd1080` / `highres` via IFrame API (`setPlaybackQuality` / `setPlaybackQualityRange`)
3. **Size** — player window matches open terminal (`max-w-3xl`, same panel height via stretch)
4. **Autoplay** — on main interface after boot, desktop `lg+` (muted if browser requires)
5. **Controls** — **Play** and **Stop** only (no Pause)
6. Cover-fit video (no letterbox); desktop only; a11y + `prefers-reduced-motion`

## Files

- `src/components/ChillPlayer.tsx`
- `src/data/chillVideos.ts` (if needed)
- `src/index.css`

## Do NOT

- Add npm dependencies
- Merge to main
- Change boot/session logic beyond player autoplay

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md TASK-017 + Handoff Notes.

## PR title

`fix: polish hacker radio eq, quality, and controls`
