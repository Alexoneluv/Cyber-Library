# Quality Agent — Optimize, Cross-Platform & Security Pass

**Task ID:** TASK-015  
**Branch:** `chore/optimize-security`  
**Zone:** Quality  
**Depends on:** Wave 3 merged on `main`

## Mission

Harden dependency and delivery security; verify performance budget and cross-platform UX.

## Security

1. Run `npm audit` — fix or document findings
2. CI step: `npm audit --audit-level=moderate`
3. `package.json` script `"audit": "npm audit --audit-level=moderate"`
4. Dependabot: `.github/dependabot.yml` for npm + github-actions
5. Vite security headers + `index.html` referrer meta
6. External links: `rel="noopener noreferrer"`; no secrets in repo

## Performance & cross-platform

1. Bundle gzip ≤ 200 KB (CI)
2. Lazy sections intact; reduced-motion / coarse pointer guards
3. Touch targets ≥ 44px; no hover-only critical UX
4. Spot-check 375px and 1280px

## Do NOT

- Major breaking version bumps
- Merge to `main`

## Before PR

```bash
npm audit
npm run check && npm run test
```

Update AGENTS.md TASK-015 + Handoff Notes.

## PR title

`chore: add npm audit CI and security hardening`
