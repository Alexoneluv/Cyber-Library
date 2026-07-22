# AGENTS.md — Cyber-Library (XODX Portfolio)

Single source of truth for all autonomous agents.

## Project Summary

Sci-Fi portfolio SPA: boot screen → hero HUD → interactive terminal → projects → contact.

```bash
npm install
npm run dev          # http://localhost:5173
npm run check        # lint + typecheck + build
```

Repo: `https://github.com/Alexoneluv/Cyber-Library`

---

## Что такое Merge (для человека)

```
feat/projects-section  ──PR #1──┐
feat/boot-skip         ──PR #2──┤
feat/seo-meta          ──PR #3──┼──►  main  (главная ветка = рабочий сайт)
feat/contact-section   ──PR #4──┘
```

- **PR (Pull Request)** — предложение «влить мои изменения в main»
- **Merge** — GitHub принимает PR, код попадает в `main`
- **После merge** — все видят одну общую версию на `main`

### Статус merge (2026-07-22): ✅ ВЫПОЛНЕН

| PR | Ветка | Задача | В main? |
|----|-------|--------|---------|
| #3 | `feat/seo-meta` | TASK-004 SEO | ✅ |
| #2 | `feat/boot-skip` | TASK-003 Boot skip | ✅ |
| #1 | `feat/projects-section` | TASK-001 Projects | ✅ |
| #4 | `feat/contact-section` | TASK-002 Contact | ✅ |

Последний коммит на GitHub `main`: `eb82094` — integrator handoff.

**Локально:** есть незакоммиченный fix visual balance (TASK-007) — нужен commit + push.

---

## Multi-Agent System

| Role | Prompt file | Zone |
|------|-------------|------|
| UI Agent | `.cursor/agents/ui-*.md` | components, CSS, layout |
| Features Agent | `.cursor/agents/features-*.md` | data, hooks, boot logic |
| Quality Agent | `.cursor/agents/quality-*.md` | SEO, tests, a11y, CI |
| Integrator | `.cursor/agents/integrator.md` | merge PRs, AGENTS.md |

**Rules:** `.cursor/rules/` (always apply)  
**Automations:** `.cursor/automations/README.md`

---

## Task Queue — Wave 1 (DONE)

| ID | Task | Status |
|----|------|--------|
| TASK-001 | Projects section | `done` ✅ merged PR #1 |
| TASK-002 | Contact section | `done` ✅ merged PR #4 |
| TASK-003 | Boot skip | `done` ✅ merged PR #2 |
| TASK-004 | SEO meta | `done` ✅ merged PR #3 |

---

## Task Queue — Wave 2 (ACTIVE — запускайте агентов)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-007 | Visual balance (purple/cyan) | UI | `fix/visual-balance` | `ready` | Wave 1 |
| TASK-008 | Terminal nav → sections | Features | `feat/terminal-nav` | `ready` | Wave 1 |
| TASK-005 | Vitest smoke tests | Quality | `test/smoke` | `ready` | Wave 1 |
| TASK-009 | Accessibility pass | Quality | `feat/a11y-pass` | `done` | Wave 1 |
| TASK-006 | Real contact links | — | — | `blocked` | user URLs |

**Status values:** `ready` → `in_progress` → `done` | `blocked`

### Wave 2 Merge Order (Integrator)

1. TASK-007 `fix/visual-balance` — CSS/layout, low conflict
2. TASK-008 `feat/terminal-nav` — data + hooks
3. TASK-009 `feat/a11y-pass` — scattered a11y fixes
4. TASK-005 `test/smoke` — last (CI + test deps)

---

## Launch Wave 2 — 4 Cloud Agents параллельно

**Общее для всех:** base branch = `main`, не merge в main.

### Agent A — UI (TASK-007)
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch fix/visual-balance

Read AGENTS.md, .cursor/agents/ui-visual-balance.md, all .cursor/rules/
Execute TASK-007. npm run check. Open PR. Do not merge.
```

### Agent B — Features (TASK-008)
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch feat/terminal-nav

Read AGENTS.md, .cursor/agents/features-terminal-nav.md, all .cursor/rules/
Execute TASK-008. Add id anchors to sections if needed. npm run check. Open PR. Do not merge.
```

### Agent C — Quality (TASK-005)
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch test/smoke

Read AGENTS.md, .cursor/agents/quality-vitest.md, all .cursor/rules/
Execute TASK-005. Add npm run test to CI. npm run check && npm run test. Open PR. Do not merge.
```

### Agent D — Quality (TASK-009)
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch feat/a11y-pass

Read AGENTS.md, .cursor/agents/quality-a11y-audit.md, all .cursor/rules/
Execute TASK-009. npm run check. Open PR. Do not merge.
```

### Integrator (когда PR зелёные)
```
Read AGENTS.md and .cursor/agents/integrator.md
Merge Wave 2 PRs in Merge Order: visual-balance → terminal-nav → a11y-pass → smoke.
npm run check after each. Update Handoff Notes.
```

---

## Handoff Notes

### Handoff: feat/a11y-pass — 2026-07-22
- **Done:** Skip-to-terminal link, global focus-visible rings, 44px touch targets on terminal quick buttons/links, aria-labelledby on hero/terminal/projects/contact, terminal log aria-live, reduced-motion guards on terminal animations, contrast bumps on muted purple/slate text.
- **Files:** `src/index.css`, `src/App.tsx`, `src/components/TerminalPrompt.tsx`, `src/components/HeroSection.tsx`, `src/components/ProjectsSection.tsx`, `src/components/ContactSection.tsx`
- **CI:** pass, bundle 112.19 KB gzip
- **Next:** TASK-005 smoke tests can cover skip link and terminal keyboard

### Integrator merge — 2026-07-22 (Wave 1)
- **Merged:** PR #3 seo → PR #2 boot → PR #1 projects → PR #4 contact
- **CI:** pass, bundle ~112 KB gzip
- **Next:** Wave 2 (TASK-005, 007, 008, 009)

### Handoff: feat/projects-section — 2026-07-22
- Lazy ProjectsSection, 3 HUD cards, 111.29 KB gzip main

### Handoff: feat/contact-section — 2026-07-22
- ContactSection from terminalCommands data

### Handoff: feat/boot-skip — 2026-07-22
- sessionStorage `xodx_boot_complete`, `reboot` command

### Handoff: feat/seo-meta — 2026-07-22
- OG tags + favicon.svg

---

## Blocked

| ID | Reason | User action |
|----|--------|-------------|
| TASK-006 | Real contact URLs | Provide email, GitHub, Telegram |

---

## CI

`.github/workflows/ci.yml` on push/PR to `main`: lint → typecheck → build → bundle ≤ 200 KB gzip

---

## Agent Notes

- Sci-Fi tone, `font-mono`, purple-500 / cyan-400 (balanced — not all purple)
- `npm run check` before every PR
- One branch = one task = one PR
- Update this file when completing tasks
