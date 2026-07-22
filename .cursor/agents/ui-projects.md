# UI Agent — Projects Section

**Task ID:** TASK-001  
**Branch:** `feat/projects-section`  
**Zone:** UI (see `.cursor/rules/agent-ownership.mdc`)

## Mission

Add a **Projects section** below the terminal with Sci-Fi HUD cards. Lazy-load the component.

## Requirements

- New file: `src/components/ProjectsSection.tsx`
- Import lazily in `src/App.tsx` or below terminal in layout
- 3 project cards matching data from `src/data/terminalCommands.ts` → `projects` command
- Style: `bg-slate-950`, purple/cyan accents, `font-mono`, HUD corners
- Responsive: 1 col mobile, 2–3 cols desktop
- Respect `useReducedMotion()` — skip heavy animations if reduced

## Do NOT

- Edit `HeroSection.tsx` boot logic
- Edit `terminalCommands.ts` (Features zone)
- Merge to main
- Add new npm dependencies

## Before PR

```bash
npm run check
```

Update `AGENTS.md`:
- Mark TASK-001 `done`
- Add Handoff Notes (files changed, bundle size delta)

## PR title

`feat: add projects section with lazy-loaded HUD cards`
