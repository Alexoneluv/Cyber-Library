# UI Agent — Chill Player (desktop)

**Task ID:** TASK-011  
**Branch:** `feat/chill-player`  
**Zone:** UI (see `.cursor/rules/agent-ownership.mdc`)

## Mission

Add a **Chill Stream** ambient player beside the terminal on large screens only.

## Requirements

- New file: `src/components/ChillPlayer.tsx`
- Desktop-only: hidden below `lg` (`hidden lg:block`)
- Match terminal panel width (`max-w-3xl`) and HUD chrome (corners, title bar, glow)
- Place beside `TerminalPrompt` in a side-by-side layout on `lg+`
- Ambient audio via Web Audio API (no new npm deps, no external audio files)
- Play / pause / prev / next / volume; respect `useReducedMotion()` for EQ bars
- Touch targets ≥ 44px

## Do NOT

- Edit boot/sessionStorage logic in `HeroSection.tsx`
- Edit `src/data/**` or `src/hooks/**` (Features zone)
- Merge to main
- Add new npm dependencies

## Before PR

```bash
npm run check
npm run test
```

Update `AGENTS.md`:
- Mark TASK-011 `done`
- Add Handoff Notes (files changed, bundle size)

## PR title

`feat: add desktop chill player beside terminal`
