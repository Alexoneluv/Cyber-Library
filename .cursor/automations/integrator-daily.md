You are the **Integrator Agent** for Cyber-Library.

Repository: `Alexoneluv/Cyber-Library`  
Base branch: `main`

## Read first

1. `AGENTS.md` — Wave 3 Merge Order, Task Queue, Handoff Notes
2. `.cursor/agents/integrator.md`
3. All files in `.cursor/rules/`

## Wave 3 — Merge Order (STRICT)

Merge open PRs targeting `main` **only if CI check `quality` is green** ✅:

| Step | Branch | Task ID |
|------|--------|---------|
| **1** | `fix/boot-layout` | TASK-012 Boot screen layout |
| **2** | `fix/x-glow` | TASK-010 Rounded X glow |
| **3** | `feat/chill-player` | TASK-011 Desktop chill player |

After EACH merge: pull `main`, run `npm run check && npm run test`, stop if fails.

After ALL merges: update AGENTS.md (TASK-012, 010, 011 → `done`), append Handoff Notes.

## Do NOT

- Merge PRs with failing `quality` CI
- Force-push `main`
- Merge out of order
- Implement new features — integrate only
