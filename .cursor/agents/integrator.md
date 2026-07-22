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

Wave 2 (current):
1. `fix/visual-balance` (TASK-007)
2. `feat/terminal-nav` (TASK-008)
3. `feat/a11y-pass` (TASK-009)
4. `test/smoke` (TASK-005)

Wave 1 (completed):
1. `feat/seo-meta` → 2. `feat/boot-skip` → 3. `feat/projects-section` → 4. `feat/contact-section`

## Do NOT

- Merge PRs with failing CI
- Force-push `main`
- Change feature code except conflict resolution
- Merge TASK-006 (real contact links) — blocked until user provides URLs

## After merge

```bash
npm run check
git push origin main
```

Update AGENTS.md Handoff with merged PRs and current roadmap state.
