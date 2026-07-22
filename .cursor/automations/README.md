# Cursor Automations — Cyber-Library

Setup guide for autonomous multi-agent orchestration.

## Automation 1: Daily Roadmap Pickup

**Purpose:** Each morning, pick the next ready task and start a Cloud Agent.

### Create in Cursor

1. Open **Automations** in Cursor (Agents window)
2. **New Automation** → name: `Cyber-Library Daily Pickup`
3. **Trigger:** Schedule — `0 9 * * 1-5` (weekdays 9:00, your local timezone in editor)
4. **Tools:** enable Git / Cloud Agent (repo access)
5. **Instructions:** paste content from `daily-roadmap-pickup.md` below

### Git scope

- Repository: `Alexoneluv/Cyber-Library`
- Base branch: `main`

---

## Automation 2: Integrator (optional, weekdays evening)

**Trigger:** Schedule — `0 18 * * 1-5`  
**Instructions:** paste from `integrator-daily.md`

Or trigger on **CI success** if your Cursor plan supports it.

---

## Launch parallel agents manually (first run)

Open **4 Cloud Agents** simultaneously, each with prompt:

```
Read AGENTS.md and .cursor/agents/ui-projects.md
Follow all rules in .cursor/rules/
Execute the task. Open PR. Do not merge.
```

Repeat with: `ui-contact.md`, `features-boot-skip.md`, `quality-seo.md`

Then run Integrator using `integrator.md` when PRs are green.

---

## Branch protection (GitHub — one-time)

Settings → Branches → Add rule for `main`:

- [x] Require status checks: CI
- [x] Require pull request before merging
- [ ] Do not allow bypass (optional)

This prevents agents from pushing broken code to main.
