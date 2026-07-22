# AGENTS.md — XODX Portfolio

Instructions for AI agents continuing development autonomously.

## Project Summary

Sci-Fi portfolio site for **XODX** — React SPA with boot screen, hero HUD, and interactive terminal.

**Run locally:**
```bash
npm install
npm run dev
```

**Verify before finishing:**
```bash
npm run check
```

## Roadmap

### Done
- [x] Boot screen with typewriter logs + initialize button
- [x] Hero section with glitch title, grid, particles
- [x] Interactive terminal with commands (`help`, `about`, `skills`, etc.)
- [x] CyberEffects components (Scanline, HudFrame, Ticker, WarpFlash, BootProgress)
- [x] ESLint + CI + Cursor rules

### In Progress / Next Up
- [x] **Wire CyberEffects into HeroSection** — scanlines, HUD corners, system ticker, warp flash on init, boot progress bar
- [x] **Terminal animations** — processing indicator, staggered output, animated stat bars, shake on error
- [x] **Integrate `useReducedMotion` / `useIsCoarsePointer`** — reduce particles/effects on mobile & reduced-motion
- [ ] **Projects section** — visual cards below terminal (lazy-loaded)
- [ ] **Contact section** — styled links matching terminal `contact` command data
- [ ] **sessionStorage boot skip** — return visitors skip boot screen
- [ ] **SEO meta** — og:title, description, favicon
- [ ] **Vitest smoke tests** — terminal command resolver, boot state
- [ ] **Real contact links** — replace placeholder URLs in `src/data/terminalCommands.ts`

### Future Ideas
- PWA (vite-plugin-pwa) for offline/install
- i18n RU/EN toggle via terminal command `lang`
- Sound effects (opt-in, muted by default)
- Cloud Agent scheduled lint/fix passes

## Key Files

| File | Purpose |
|------|---------|
| `src/components/HeroSection.tsx` | Boot + main hero UI |
| `src/components/TerminalPrompt.tsx` | Interactive terminal |
| `src/components/CyberEffects.tsx` | Reusable visual effects |
| `src/data/terminalCommands.ts` | Terminal content — edit copy here |
| `src/hooks/useReducedMotion.ts` | A11y + performance hooks |
| `src/index.css` | Tailwind + keyframe animations |
| `.cursor/rules/` | Agent coding standards |

## Content to Replace (needs user input eventually)

In `src/data/terminalCommands.ts`:
- `hello@xodx.dev` — real email
- `https://github.com/xodx` — real GitHub
- `https://t.me/xodx` — real Telegram

Use placeholders until user provides real values; do not invent personal data.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on push/PR to `main`:
1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`
4. Bundle size check (JS gzip ≤ 200 KB)

## Agent Notes

- Prefer CSS animations for ambient effects; Framer for transitions
- Keep Russian UI copy consistent with cyber-terminal tone
- Don't add dependencies without strong justification
- Update this file when completing roadmap items
