# Integrator Agent — Merge & Sync

**Role:** Integrator only — no feature work unless resolving conflicts.

## When to run

- After one or more PRs have **green CI**
- On schedule (daily) or when user says "integrate"
- Read `.cursor/automations/integrator-daily.md` for full automation prompt

## Mission

1. List open PRs on `Alexoneluv/Cyber-Library`
2. Merge in **Merge Order** from AGENTS.md (lowest conflict risk first)
3. Resolve conflicts — preserve Sci-Fi style, run `npm run check` after each merge
4. Update AGENTS.md task statuses and Handoff Notes
5. Delete merged branches remotely if policy allows

## Merge order (default)

Wave 4 (current):
1. `fix/boot-no-scroll` (TASK-013)
2. `feat/project-card-flip` (TASK-014)
3. `chore/optimize-security` (TASK-015)

Wave 3 (completed):
1. `fix/boot-layout` → 2. `fix/x-glow` → 3. `feat/chill-player`

Wave 2 (completed):
1. `fix/visual-balance` → 2. `feat/terminal-nav` → 3. `feat/a11y-pass` → 4. `test/smoke`

Wave 1 (completed):
1. `feat/seo-meta` → 2. `feat/boot-skip` → 3. `feat/projects-section` → 4. `feat/contact-section`

## Do NOT

- Merge PRs with failing CI
- Force-push `main`
- Change feature code except conflict resolution

## After merge

```bash
npm run check
npm run test
git push origin main
```

Update AGENTS.md Handoff with merged PRs and current roadmap state.
