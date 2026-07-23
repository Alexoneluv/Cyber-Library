# UI Agent — Boot Screen Layout Fix

**Task ID:** TASK-012  
**Branch:** `fix/boot-layout`  
**Zone:** UI  
**Depends on:** Wave 2 merged

## Mission

Restore a full-viewport boot screen after visual-balance removed `min-h-screen` / `overflow-hidden` from the hero root.

## Requirements

- Boot screen must fill the viewport (`min-h-dvh`) and center logs + initialize CTA
- Do not re-add `overflow-hidden` on the hero root (breaks multi-section scroll)
- Fix `BootProgressBar`: percentage label must not sit inside `h-1 overflow-hidden`
- Mobile: content scrollable if needed; initialize button reachable (~44px)
- Lock body scroll while boot is active so Projects/Contact cannot peek underneath
- Respect `prefers-reduced-motion` on boot cursor / CTA entrance

## Files

- Primary: `src/components/HeroSection.tsx` (`BootScreen`)
- Related: `src/components/CyberEffects.tsx` (`BootProgressBar`)

## Do NOT

- Change boot/sessionStorage logic (Features zone)
- Merge to main

## Before PR

```bash
npm run check && npm run test
```

Update AGENTS.md TASK-012 + Handoff Notes.

## PR title

`fix: restore full-viewport boot screen layout`
