# AGENTS.md — Cyber-Library (XODX Portfolio)

Single source of truth for all autonomous agents.

## Project Summary

Sci-Fi portfolio SPA: boot screen → hero HUD → interactive terminal.

```bash
npm install
npm run dev          # http://localhost:5173
npm run check        # lint + typecheck + build
```

Repo: `https://github.com/Alexoneluv/Cyber-Library`

---

## Multi-Agent System

| Role | Prompt file | Zone |
|------|-------------|------|
| UI Agent | `.cursor/agents/ui-*.md` | components, CSS, layout |
| Features Agent | `.cursor/agents/features-*.md` | data, hooks, boot logic |
| Quality Agent | `.cursor/agents/quality-*.md` | SEO, tests, CI |
| Integrator | `.cursor/agents/integrator.md` | merge PRs, AGENTS.md |

**Rules:** `.cursor/rules/` (always apply)  
**Automations:** `.cursor/automations/README.md`

### Launch parallel Cloud Agents (copy-paste)

Agent 1:
```
Read AGENTS.md and .cursor/agents/ui-projects.md and all .cursor/rules/
Execute TASK-001 on branch feat/projects-section. npm run check. Open PR. Do not merge.
```

Agent 2:
```
Read AGENTS.md and .cursor/agents/ui-contact.md and all .cursor/rules/
Execute TASK-002 on branch feat/contact-section. npm run check. Open PR. Do not merge.
```

Agent 3:
```
Read AGENTS.md and .cursor/agents/features-boot-skip.md and all .cursor/rules/
Execute TASK-003 on branch feat/boot-skip. npm run check. Open PR. Do not merge.
```

Agent 4:
```
Read AGENTS.md and .cursor/agents/quality-seo.md and all .cursor/rules/
Execute TASK-004 on branch feat/seo-meta. npm run check. Open PR. Do not merge.
```

Integrator (after CI green):
```
Read AGENTS.md and .cursor/agents/integrator.md
Merge open PRs in Merge Order. npm run check after each. Update Handoff Notes.
```

---

## Task Queue

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-001 | Projects section | UI | `feat/projects-section` | `ready` | — |
| TASK-002 | Contact section | UI | `feat/contact-section` | `done` | — |
| TASK-003 | sessionStorage boot skip | Features | `feat/boot-skip` | `ready` | — |
| TASK-004 | SEO meta + favicon | Quality | `feat/seo-meta` | `ready` | — |
| TASK-005 | Vitest smoke tests | Quality | `test/smoke` | `ready` | TASK-003 |
| TASK-006 | Real contact links | — | — | `blocked` | user URLs |

**Status values:** `ready` → `in_progress` → `done` | `blocked`

---

## Merge Order

Integrator merges PRs in this order (lowest conflict risk first):

1. TASK-004 `feat/seo-meta`
2. TASK-003 `feat/boot-skip`
3. TASK-001 `feat/projects-section`
4. TASK-002 `feat/contact-section`
5. TASK-005 `test/smoke`

---

## Handoff Notes

<!-- Agents append here after each PR -->

### Handoff: feat/contact-section — 2026-07-22
- **Done:** Contact section with terminal-style link rows (email, GitHub, Telegram) sourced from `terminalCommands.ts`; header `COMM_CHANNELS // OPEN`; placed in `App.tsx` below `HeroSection` (terminal).
- **Files:** `src/components/ContactSection.tsx`, `src/App.tsx`
- **CI:** pass, bundle 111.04 KB gzip JS
- **Next:** Integrator merge after TASK-001 if projects section lands; TASK-006 for real URLs when user provides them

### Initial setup — 2026-07-22
- GitHub repo live: `Alexoneluv/Cyber-Library`
- CI workflow: `.github/workflows/ci.yml`
- Multi-agent prompts: `.cursor/agents/`
- Automations guide: `.cursor/automations/README.md`
- **Next:** Launch 4 parallel Cloud Agents (TASK-001–004)

---

## Blocked

| ID | Reason | User action needed |
|----|--------|-------------------|
| TASK-006 | Real contact URLs | Provide email, GitHub, Telegram in chat |

Placeholder URLs in `src/data/terminalCommands.ts` until then.

---

## Roadmap (history)

### Done
- [x] Boot screen, hero, terminal, CyberEffects
- [x] ESLint + CI + Cursor rules
- [x] Terminal animations, reduced-motion hooks
- [x] GitHub push + multi-agent infrastructure

### Next (via Task Queue above)
- [ ] TASK-001 Projects section
- [x] TASK-002 Contact section
- [ ] TASK-003 Boot skip
- [ ] TASK-004 SEO meta
- [ ] TASK-005 Vitest
- [ ] TASK-006 Real links (blocked)

### Future
- PWA, i18n, sound effects (opt-in)

---

## CI

`.github/workflows/ci.yml` on push/PR to `main`:
1. lint 2. typecheck 3. build 4. bundle size ≤ 200 KB gzip

---

## Agent Notes

- Sci-Fi tone, `font-mono`, purple-500 / cyan-400
- Prefer CSS animations; Framer for transitions
- `npm run check` before every PR
- Update this file when completing tasks
