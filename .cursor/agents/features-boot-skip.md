# Features Agent — Boot Screen Skip

**Task ID:** TASK-003  
**Branch:** `feat/boot-skip`  
**Zone:** Features

## Mission

Return visitors skip the boot screen via `sessionStorage`.

## Requirements

- Key: `xodx_boot_complete` (or similar namespaced key)
- On successful initialize click → set sessionStorage
- On mount: if key present → skip boot, show main interface directly
- Clear key if user wants replay: optional terminal command `reboot` (nice-to-have)
- Respect privacy: sessionStorage only, no cookies

## Files

- Primary: `src/components/HeroSection.tsx`
- Optional: `src/data/terminalCommands.ts` for `reboot` command

## Do NOT

- Change visual effects / CSS (UI zone)
- Merge to main

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-003 + Handoff Notes.

## PR title

`feat: skip boot screen for return visitors via sessionStorage`
