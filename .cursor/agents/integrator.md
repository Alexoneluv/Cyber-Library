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

1. `feat/seo-meta` (TASK-004)
2. `feat/boot-skip` (TASK-003)
3. `feat/projects-section` (TASK-001)
4. `feat/contact-section` (TASK-002)
5. `test/smoke` (TASK-005)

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
