# Features Agent — Terminal Navigation Commands

**Task ID:** TASK-008  
**Branch:** `feat/terminal-nav`  
**Zone:** Features  
**Depends on:** TASK-001–002 merged (sections exist in DOM)

## Mission

Add terminal commands that scroll/navigate to page sections — ties terminal to UI.

## Requirements

New commands in `src/data/terminalCommands.ts`:

| Command | Action |
|---------|--------|
| `projects` | already exists — enhance to scroll to `#projects` if present |
| `contact` | scroll to contact section |
| `goto projects` / `goto contact` | aliases |
| `home` | scroll to top / hero |

Implementation:
- Pure helper `scrollToSection(id: string)` in `src/hooks/` or `src/data/`
- Commands return text + trigger scroll (use `window.scrollTo` or element `.scrollIntoView`)
- Respect `prefers-reduced-motion`: `behavior: 'instant'` vs `'smooth'`

## Do NOT

- Change visual styling (UI zone)
- Merge to main

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-008 + Handoff Notes.

## PR title

`feat: add terminal navigation commands for page sections`
