# UI Agent — Desktop Chill Vibe Player

**Task ID:** TASK-011  
**Branch:** `feat/chill-player`  
**Zone:** UI (+ `src/data/` for video list)  
**Depends on:** Wave 2 merged on `main`

## Mission

On **desktop only**, add a Sci-Fi HUD **music/video player** next to (or beside) the terminal — **same visual footprint as the open terminal panel**.

## Context

- Terminal reference: `src/components/TerminalPrompt.tsx`
  - Outer: `max-w-3xl`, panel `rounded-lg border border-purple-500/25`, chrome dots header
  - Scroll area: `max-h-[min(420px,50vh)]`
- Player should **match terminal width + height** on `lg:` breakpoints and up
- Mobile / coarse pointer: **hide player entirely** (use existing `useIsCoarsePointer()` or `hidden lg:block`)

## Requirements

### Layout

1. Desktop (`lg+`): terminal + player in a **two-column row** (flex/grid), centered, max width ~ same as current terminal column × 2 + gap
2. Player panel mirrors terminal HUD style (corners, border glow, mono labels)
3. Do not break mobile single-column flow (terminal full width as today)

### YouTube embed (no new npm deps)

1. Create `src/data/chillVideos.ts` — curated list of **8–12** YouTube video IDs (lofi / chill coding / synthwave ambience)
   - Use real embeddable IDs (lofi girl streams, chillhop, coding ambience playlists)
   - Export type-safe array + helper `pickRandomVideo()` or shuffle index
2. Embed via `<iframe>` YouTube embed URL (`youtube-nocookie.com` preferred)
3. Controls in HUD chrome:
   - **Shuffle / next** random track from list
   - **Play/pause** hint label (iframe autoplay may be blocked — document in UI: user clicks to start)
   - Optional volume note: YouTube iframe controls handle volume
4. Lazy-load iframe (don't load until player visible or user clicks «Load stream»)

### Performance & a11y

- `loading="lazy"` on iframe; no autoplay with sound on mount
- `title` on iframe: e.g. «Chill coding ambience stream»
- `prefers-reduced-motion`: no animated equalizer loops (CSS only if added)
- Keep main bundle gzip **≤ 200 KB** — player is mostly iframe, minimal JS

### Integration

- New component: `src/components/ChillPlayer.tsx`
- Wire in `HeroSection.tsx` (terminal block) or `App.tsx` — prefer hero terminal zone
- Optional terminal command `radio` / `music` scroll-focus player (nice-to-have, not required)

## Do NOT

- Add react-youtube or heavy player libraries
- Show player on mobile (< `lg`)
- Merge to `main`

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md TASK-011 + Handoff Notes with bundle gzip size.

## PR title

`feat: desktop chill vibe YouTube player matching terminal size`
