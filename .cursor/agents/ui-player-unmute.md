# UI Agent — Player Controls + Default Unmute

**Task ID:** TASK-018  
**Branch:** `fix/player-unmute`  
**Zone:** UI  
**Depends on:** TASK-017 merged (`fix/player-polish` on `main`)  
**Merge order:** 1st in Wave 5 (before size / EQ agents)

## Mission

Simplify Cyberpunk Hacker Radio controls to **Play / Stop / Mute** only, and start playback **unmuted by default**.

## Requirements

1. Toolbar buttons only: **Play**, **Stop**, **Mute** (label toggles Mute ↔ Unmute)
2. Remove volume slider (`Vol` range) if present
3. Default audio: **unmuted**
   - On autoplay (`lg+`, after boot): call `unMute()` and set a sensible default volume (e.g. 45–60)
   - If browser blocks unmuted autoplay: fall back to muted autoplay, then **unmute on first user Play click**; document this in a short code comment
4. Keep desktop-only (`lg+`), a11y (`aria-*`, ≥44px targets), no new npm deps

## Files

- `src/components/ChillPlayer.tsx` (primary)
- Touch `src/data/chillVideos.ts` only if adding a default volume constant

## Do NOT

- Change EQ styles (TASK-020)
- Change panel sizing vs terminal (TASK-019)
- Merge to `main`
- Add npm dependencies

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md: TASK-018 → `done` + Handoff Notes.

## PR title

`fix: default unmute and simplify player to Play Stop Mute`
