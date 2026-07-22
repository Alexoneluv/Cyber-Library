# Quality Agent — Accessibility Pass

**Task ID:** TASK-009  
**Branch:** `feat/a11y-pass`  
**Zone:** Quality / shared fixes in components  
**Depends on:** TASK-001–004 merged

## Mission

Quick accessibility audit and fixes without redesign.

## Checklist

- [ ] All interactive elements min ~44px touch target (mobile)
- [ ] `aria-label` / `aria-labelledby` on sections and terminal
- [ ] Keyboard: terminal Enter/Up/Down; focus visible on links/buttons
- [ ] `prefers-reduced-motion` respected site-wide (grep `useReducedMotion`)
- [ ] Color contrast: cyan/purple text on slate-950 readable
- [ ] Skip link optional: "Skip to terminal" (nice-to-have)

## Scope

Fix only clear issues found — no large refactors.

## Do NOT

- Add new dependencies
- Merge to main

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-009 + Handoff Notes.

## PR title

`feat: accessibility pass for terminal and sections`
