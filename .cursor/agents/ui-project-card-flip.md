# UI Agent — Project Card Flip + Holographic Back

**Task ID:** TASK-014  
**Branch:** `feat/project-card-flip`  
**Zone:** UI  
**Depends on:** Wave 3 merged on `main`

## Mission

Flip project cards: **title on the front**, **details on a holographic back**.

## Requirements

- Front: module id + project title (centered); hint to flip
- Back: holographic panel with description + stack tags
- Flip via click/tap and keyboard (Enter/Space) — not hover-only
- CSS 3D `rotateY` with `perspective`; reduced-motion → opacity crossfade (no 3D)
- Keep Sci-Fi HUD corners, cyan/purple accents, `font-mono`
- Touch target: full card ≥ 44px

## Files

- Primary: `src/components/ProjectsSection.tsx`
- Styles: `src/index.css` (flip + holo sheen)

## Do NOT

- Edit `src/data/**` or boot/session logic
- Add npm dependencies
- Merge to `main`

## Before PR

```bash
npm run check && npm run test
```

Update AGENTS.md TASK-014 + Handoff Notes.

## PR title

`feat: flip project cards with holographic detail backs`
