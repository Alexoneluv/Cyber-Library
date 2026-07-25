# UI Agent — YouTube Cyberpunk Hacker Radio

**Task ID:** TASK-016  
**Branch:** `feat/youtube-chill-player`  
**Zone:** UI (see `.cursor/rules/agent-ownership.mdc`)  
**Depends on:** Wave 4 complete (ChillPlayer already on `main`)

## Mission

Upgrade **Cyberpunk Hacker Radio** (`ChillPlayer`) from Web Audio ambient tracks to a **single YouTube iframe** stream — desktop only — with cover-fit video, Play/Pause/Stop, autoplay on main interface, and a more dynamic equalizer.

## Ownership / files

Edit only:

| Path | Role |
|------|------|
| `src/components/ChillPlayer.tsx` | Player UI, iframe, controls, EQ |
| `src/data/chillVideos.ts` | **Create if missing** — single video constant |
| `src/index.css` | Cover-fit iframe styles + EQ gradient animation |

## Video (fixed — do not invent others)

- URL: `https://www.youtube.com/watch?v=sjSnCKudqj0`
- Video ID: `sjSnCKudqj0`
- **One video only** — remove multi-track Web Audio playlist / prev-next track UI

## Requirements

1. YouTube `<iframe>` / IFrame API — no new npm deps; bundle ≤ 200 KB gzip
2. Autoplay on main interface (lg+), muted if required; Play / Pause / Stop (stop = pause + seek 0)
3. Cover-fit video (no letterbox bars)
4. Dynamic EQ: red → yellow → green + cyan/purple; respect `prefers-reduced-motion`
5. Desktop only (`hidden lg:block`); preserve a11y (aria, 44px targets, focus rings)

## Do NOT

- Add npm dependencies
- Multiple YouTube videos / playlist UI
- Merge to `main`

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md TASK-016 + Handoff Notes.

## PR title

`feat: youtube embed for cyberpunk hacker radio`
