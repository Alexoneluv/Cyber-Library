# Quality Agent — Full Site Audit (Perf + Cross-Platform + Security)

**Task ID:** TASK-022  
**Branch:** `chore/site-audit`  
**Zone:** Quality (+ shared security/perf fixes)  
**Depends on:** PR #25 / #26 on `main` (player volume + CSS-only size)

## Mission

Post–Wave 5 site audit: keep bundle ≤ 200 KB gzip, verify cross-platform UX, harden security. No UX regression.

## Checklist

### Optimization
- [ ] Bundle JS gzip ≤ 200 KB (CI)
- [ ] Lazy sections (`ProjectsSection`, `ContactSection`)
- [ ] No YouTube IFrame API / player boot below `lg`
- [ ] Prefer CSS / existing motion guards; no new deps

### Cross-platform
- [ ] Spot-check 375px and 1280px mentally / layout classes
- [ ] Touch targets ≥ 44px on interactive controls
- [ ] `useReducedMotion` respected
- [ ] Player `hidden` below `lg` (and no YT load on mobile)

### Security
- [ ] `npm audit --audit-level=moderate` clean
- [ ] Terminal XSS: React text nodes only (no `dangerouslySetInnerHTML`)
- [ ] Safe link protocols (`https:` / `mailto:`); `noopener noreferrer` on `_blank`
- [ ] Vite + HTML security headers / referrer / CSP for YT embeds
- [ ] No secrets in repo
- [ ] youtube-nocookie embed host

## Do NOT

- Add npm dependencies
- Major redesign / merge to `main`
- Break always-open player on `lg+` after boot

## Before PR

```bash
npm audit --audit-level=moderate
npm run check
npm run test
```

Update AGENTS.md: TASK-022 → `done` + Handoff Notes.

## PR title

`chore: site audit — perf, cross-platform, and security`
