# UI Agent — Project Card Flip + Holographic Back

**Task ID:** TASK-014  
**Branch:** `feat/project-card-flip`  
**Zone:** UI  
**Depends on:** Wave 3 merged on `main`

## Mission

Redesign project cards in `ProjectsSection` as **flip cards**: title on the **front**, full details on the **back** with a subtle **holographic** inner design.

## Context

Current cards (`src/components/ProjectsSection.tsx`) show everything on one face:
- Titles: `COGNITIVE_ARCHIVE`, `NEURAL_DASHBOARD`, `EDGE_RUNTIME_UI`
- Also: MOD badge, Active status, description, stack tags

## Requirements

### Front face (visible by default)

- **Title only** as hero element: `COGNITIVE_ARCHIVE`, `NEURAL_DASHBOARD`, `EDGE_RUNTIME_UI`
- Keep MOD_01/02/03 badge and Active status indicator
- Minimal HUD corners (reuse `HudCorners`)
- Clean slate/cyan border — Sci-Fi OS aesthetic

### Back face (on flip)

- Move **description** + **stack tags** to back
- **Holographic inner design** (CSS only — no new npm deps):
  - Subtle scanline or grid overlay
  - Iridescent gradient border / shimmer (`background-clip`, low-opacity cyan/purple)
  - Optional faint `backdrop-blur` + inner glow
- Readable contrast (a11y): text remains legible

### Flip interaction

- **Desktop:** flip on `:hover` or click (pick one consistent pattern; hover + focus for keyboard)
- **Mobile / touch:** tap to flip; second tap to flip back (`useIsCoarsePointer` or `@media (hover: none)`)
- **CSS 3D transform** preferred (`transform-style: preserve-3d`, `backface-visibility: hidden`)
- Framer Motion optional for enter animation only — flip via CSS to keep bundle light
- **`prefers-reduced-motion`:** no 3D flip — show expand/collapse or static back toggle instead

### Layout

- Fixed card height so grid stays aligned (e.g. `min-h-[220px]` or aspect ratio)
- Grid unchanged: 1 col mobile, 2 sm, 3 lg
- Verify **375px** and **1280px**

## Files (expected)

- `src/components/ProjectsSection.tsx` — `ProjectCard` refactor
- `src/index.css` — flip + hologram utilities (e.g. `.card-flip`, `.holo-panel`)

## Do NOT

- Change project data content (names/descriptions/stacks)
- Add heavy 3D libraries
- Merge to `main`

## Before PR

```bash
npm run check && npm run test
```

Update AGENTS.md TASK-014 + Handoff Notes with bundle gzip size.

## PR title

`feat: flip project cards with holographic back face`
