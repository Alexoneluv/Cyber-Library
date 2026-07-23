# Quality Agent — Optimize, Cross-Platform & Security Pass

**Task ID:** TASK-015  
**Branch:** `chore/optimize-security`  
**Zone:** Quality  
**Depends on:** Wave 3 merged on `main`

## Mission

Performance optimization, cross-platform verification, and a **security hygiene pass** — without breaking Sci-Fi UX or CI.

## Performance

1. **Bundle budget:** main JS gzip must stay **≤ 200 KB** (CI enforces)
2. Report before/after gzip size in Handoff Notes
3. Quick wins only (no rewrites):
   - Confirm lazy sections still lazy (`ProjectsSection`, etc.)
   - Reduce always-on Framer loops where `useReducedMotion` / `useIsCoarsePointer` applies
   - Avoid new dependencies
4. Optional: tighten Vite `build.rollupOptions` only if measurable gain

## Cross-platform

1. Mental / devtools check at **375px** and **1280px**
2. Touch targets ≥ **44px** on interactive elements
3. No hover-only critical UX (flip cards from TASK-014 may merge after — document if conflicts)
4. `prefers-reduced-motion` respected site-wide spot-check

## Security checklist

Document findings in Handoff Notes; fix **actionable low-risk** issues in this PR:

| Area | Check |
|------|--------|
| Secrets | No `.env`, tokens, or credentials in repo |
| External links | `rel="noopener noreferrer"` on `target="_blank"` (ContactSection, terminal links) |
| YouTube iframe | Sensible `allow` list; consider `referrerpolicy` if applicable |
| XSS | Terminal output — ensure user input is escaped/text-only, no `dangerouslySetInnerHTML` |
| CSP | Review `index.html` — add minimal CSP meta or document why deferred |
| Dependencies | Run `npm audit` — fix high/critical if fix is semver-safe; note rest |
| Boot/session | `sessionStorage` keys — no sensitive data |

## Do NOT

- Add heavy security libraries
- Break terminal command UX
- Merge to `main`

## Before PR

```bash
npm audit
npm run check && npm run test
```

Update AGENTS.md TASK-015 + Handoff Notes (bundle KB, audit summary, fixes applied).

## PR title

`chore: optimize performance and security pass`
