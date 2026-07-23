# Quality Agent — Optimize & Security

**Task ID:** TASK-015  
**Branch:** `chore/optimize-security`  
**Zone:** Quality  
**Depends on:** Wave 3 complete

## Mission

Harden dependency and delivery security: keep `npm audit` clean, gate CI on audits, add baseline browser security headers.

## Requirements

1. Run `npm audit` — fix or document any findings (prefer non-breaking updates)
2. Add CI step: `npm audit --audit-level=moderate` (fail on moderate+)
3. Add `package.json` script `"audit": "npm audit --audit-level=moderate"`
4. Dependabot: `.github/dependabot.yml` for npm + github-actions (weekly)
5. Baseline headers via Vite `server` / `preview`:
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `X-Frame-Options: DENY`
   - `Permissions-Policy: camera=(), geolocation=(), payment=()`
6. `index.html`: matching referrer meta
7. Apply safe patch updates within existing semver ranges when available

## Do NOT

- Major version bumps that break the build (Vite 8, Vitest 4, etc.)
- Merge to main
- Invent secrets or credentials

## Before PR

```bash
npm audit
npm run check && npm run test
```

Update AGENTS.md TASK-015 + Handoff Notes.

## PR title

`chore: add npm audit CI and security hardening`
