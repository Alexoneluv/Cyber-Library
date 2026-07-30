# AGENTS.md — Cyber-Library (XODX Portfolio)

Single source of truth for all autonomous agents.

## Project Summary

Sci-Fi portfolio SPA: boot screen → hero HUD → interactive terminal → projects → contact.

```bash
npm install
npm run dev          # http://localhost:5173
npm run check        # lint + typecheck + build
npm run test         # vitest smoke tests
```

Repo: `https://github.com/Alexoneluv/Cyber-Library`  
**Live (GitHub Pages):** `https://alexoneluv.github.io/Cyber-Library/`

### Deploy (GitHub Pages) — авто после merge в `main`

1. Repo **Public** ✅
2. **Settings → Pages → Source: Deploy from a branch** → branch **`gh-pages`** / root `/`
3. Workflow: `.github/workflows/deploy-pages.yml`  
   - триггер: **push to `main`** (в т.ч. после merge PR) и `workflow_dispatch`
   - build → publish в ветку `gh-pages`
4. Vite `base` = `/Cyber-Library/` via `VITE_BASE` in the deploy job
5. URL: https://alexoneluv.github.io/Cyber-Library/

> Не ставь Source = GitHub Actions — сейчас хостинг читает ветку `gh-pages`.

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

Последний коммит на GitHub `main`: Wave 4 complete (TASK-013, 014, 015 merged).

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

## Task Queue — Wave 2 (DONE ✅)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-007 | Visual balance (purple/cyan) | UI | `fix/visual-balance` | `done` ✅ PR #5 | Wave 1 |
| TASK-008 | Terminal nav → sections | Features | `feat/terminal-nav` | `done` ✅ PR #7 | Wave 1 |
| TASK-009 | Accessibility pass | Quality | `feat/a11y-pass` | `done` ✅ PR #8 | Wave 1 |
| TASK-005 | Vitest smoke tests | Quality | `test/smoke` | `done` ✅ PR #6 | Wave 1 |
| TASK-006 | Real contact links | — | — | `done` ✅ | user URLs |

**Status values:** `ready` → `in_progress` → `done` | `blocked`

### Wave 2 Merge Order (Integrator)

1. TASK-007 `fix/visual-balance` — CSS/layout, low conflict
2. TASK-008 `feat/terminal-nav` — data + hooks
3. TASK-009 `feat/a11y-pass` — scattered a11y fixes
4. TASK-005 `test/smoke` — last (CI + test deps)

---

## Task Queue — Wave 3 (DONE)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-012 | Boot screen layout (desktop) | UI | `fix/boot-layout` | `done` ✅ PR #10 | Wave 2 |
| TASK-010 | Rounded glow on letter X | UI | `fix/x-glow` | `done` PR #9 | Wave 2 |
| TASK-011 | Desktop chill YouTube player | UI | `feat/chill-player` | `done` PR #11 | Wave 2 |

---

## Task Queue — Wave 4 (DONE ✅)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-013 | Boot screen no scroll | UI | `fix/boot-no-scroll` | `done` ✅ PR #13 | Wave 3 |
| TASK-014 | Project card flip + holo back | UI | `feat/project-card-flip` | `done` ✅ PR #14 | Wave 3 |
| TASK-015 | Optimize + security pass | Quality | `chore/optimize-security` | `done` ✅ PR #15 | Wave 3 |

**Status values:** `ready` → `in_progress` → `done` | `blocked`

### Wave 4 Merge Order (Integrator) — DONE ✅

1. TASK-013 `fix/boot-no-scroll` — ✅ PR #13
2. TASK-014 `feat/project-card-flip` — ✅ PR #14
3. TASK-015 `chore/optimize-security` — ✅ PR #15

---

## Task Queue — Wave 5 (DONE ✅)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-016 | YouTube Cyberpunk Hacker Radio | UI | `feat/youtube-chill-player` | `done` ✅ PR #19 | Wave 4 |
| TASK-017 | Player polish (EQ, HD, Play/Stop) | UI | `fix/player-polish` | `done` ✅ PR #20 | TASK-016 |
| TASK-018 | Play/Stop/Mute + default unmute | UI | `fix/player-unmute` | `done` ✅ PR #22 | TASK-017 |
| TASK-019 | Match player size to terminal | UI | `fix/player-match-terminal` | `done` ✅ PR #24 | TASK-017 |
| TASK-020 | EQ height motion + soft gradient | UI | `fix/player-eq-refine` | `done` ✅ PR #23 | TASK-017 |

---

## Task Queue — TASK-023 (DONE ✅)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-023 | Black + red theme recolor | UI | `feat/black-red-theme` | `done` ✅ PR #30/#31 | PR #25/#26 |

---

## Task Queue — Visit notify (TASK-024 / TASK-025)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-024 | Visit notify bot on x8dx.ru | Ops | — | `done` (endpoint) | — |
| TASK-025 | Client visit telemetry beacon | Features | `feat/visit-telemetry` | `done` ✅ PR #33 | TASK-024 |

### Launch — Features Agent (TASK-025)

```
Repository: Alexoneluv/Cyber-Library
Base: main → branch feat/visit-telemetry

Read AGENTS.md, .cursor/agents/features-visit-telemetry.md, .cursor/agents/features-visit-notify-bot.md (Handoff), all .cursor/rules/
Execute TASK-025. npm run check && npm run test. Open PR. Do not merge.
```

---

## Task Queue — TASK-022 (DONE ✅)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-022 | Site audit (perf / XP / security) | Quality | `chore/site-audit` | `done` ✅ PR #27 | PR #25/#26 |

### Launch — Quality Agent (TASK-022)

```
Repository: Alexoneluv/Cyber-Library
Base: main → branch chore/site-audit

Read AGENTS.md, .cursor/agents/quality-site-audit.md, all .cursor/rules/

Execute TASK-022:
1. git pull origin main — работать с актуальным кодом (после PR #25/#26)
2. Оптимизация: bundle ≤200KB gzip, dead code, CSS-first, lazy sections — без регрессии UX
3. Кроссплатформа: 375px + 1280px, touch 44px, reduced-motion, player hidden <lg
4. Security: npm audit, terminal XSS, headers, iframe, external links, secrets

npm audit --audit-level=moderate && npm run check && npm run test. Open PR. Do not merge.
```

---

## Task Queue — TASK-021 (DONE)

| ID | Task | Agent | Branch | Status | Depends |
|----|------|-------|--------|--------|---------|
| TASK-021 | Volume slider + always-open player | UI | `feat/player-volume-always-open` | `done` ✅ PR #25 | Wave 5 |

### Launch — UI Agent (TASK-021)

```
Repository: Alexoneluv/Cyber-Library
Base: main → branch feat/player-volume-always-open

Read AGENTS.md, .cursor/agents/ui-player-volume-always-open.md, all .cursor/rules/

Execute TASK-021:
1. git pull origin main — работать с актуальным кодом
2. Вернуть ползунок громкости (Vol) в ChillPlayer — синхрон с YouTube setVolume, Mute совместим
3. Плеер на lg+ всегда открыт и полного размера сразу после boot — без клика по терминалу
4. CSS-only фиксированная `lg:min-h` на панели плеера; **не трогать** `TerminalPrompt.tsx`

npm run check && npm run test. Open PR. Do not merge.
```

---

## Task Queue — Wave 5 archive (merge order)

1. TASK-018 `fix/player-unmute`
2. TASK-019 `fix/player-match-terminal`
3. TASK-020 `fix/player-eq-refine`

> Все три трогают ChillPlayer — лучше **последовательно** (или один агент за другим). Не запускать 018–020 параллельно на одном `main` без координации.

### Launch Wave 5 — 3 UI Agents (copy-paste)

**Agent 1 — TASK-018 (controls + unmute)**
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch fix/player-unmute

Read AGENTS.md, .cursor/agents/ui-player-unmute.md, all .cursor/rules/
Execute TASK-018. Buttons: Play, Stop, Mute only. Default unmuted (fallback muted autoplay → unmute on Play). npm run check && npm run test. Open PR. Do not merge.
```

**Agent 2 — TASK-019 (size = terminal)**
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch fix/player-match-terminal

Read AGENTS.md, .cursor/agents/ui-player-match-terminal.md, all .cursor/rules/
Execute TASK-019. Player panel same width/height as open terminal on lg+. npm run check && npm run test. Open PR. Do not merge.
```

**Agent 3 — TASK-020 (EQ refine)**
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch fix/player-eq-refine

Read AGENTS.md, .cursor/agents/ui-player-eq-refine.md, all .cursor/rules/
Execute TASK-020. More dynamic EQ height; softer red→yellow→green + cyan/purple gradient. npm run check && npm run test. Open PR. Do not merge.
```

---

## Launch Wave 4 — 3 Cloud Agents параллельно

**Общее для всех:** base branch = `main`, не merge в main.

### Agent A — UI (TASK-013) Boot no scroll
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch fix/boot-no-scroll

Read AGENTS.md, .cursor/agents/ui-boot-no-scroll.md, all .cursor/rules/
Execute TASK-013. npm run check && npm run test. Open PR. Do not merge.
```

### Agent B — UI (TASK-014) Card flip
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch feat/project-card-flip

Read AGENTS.md, .cursor/agents/ui-project-card-flip.md, all .cursor/rules/
Execute TASK-014. Flip cards: title front, details holo back. npm run check && npm run test. Open PR. Do not merge.
```

### Agent C — Quality (TASK-015) Optimize + security
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch chore/optimize-security

Read AGENTS.md, .cursor/agents/quality-optimize-security.md, all .cursor/rules/
Execute TASK-015. npm audit, npm run check && npm run test. Open PR. Do not merge.
```

### Integrator — Wave 4 (когда PR зелёные ✅)

**Cursor → New Cloud Agent → Repository: Alexoneluv/Cyber-Library → Branch: main**

```
You are the Integrator Agent for Cyber-Library.

Repository: Alexoneluv/Cyber-Library
Base branch: main

Read AGENTS.md, .cursor/agents/integrator.md, all .cursor/rules/

Merge open PRs targeting main ONLY if CI check "quality" is green.

Merge in this EXACT order (do not reorder):

1. fix/boot-no-scroll        (TASK-013 — boot no scroll)
2. feat/project-card-flip    (TASK-014 — flip cards)
3. chore/optimize-security   (TASK-015 — optimize + security)

After EACH merge:
- pull main
- run npm run check && npm run test
- stop if check fails

After ALL merges:
- update AGENTS.md: mark TASK-013, 014, 015 as done
- append Handoff Notes with PR numbers and bundle size

Do NOT merge if quality CI is red.
Do NOT force-push main.
Do NOT implement new features — integrate only.
```

---

## Launch Wave 3 — 3 Cloud Agents параллельно

**Общее для всех:** base branch = `main`, не merge в main.

### Agent A — UI (TASK-012) Boot layout
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch fix/boot-layout

Read AGENTS.md, .cursor/agents/ui-boot-layout.md, all .cursor/rules/
Execute TASK-012. npm run check && npm run test. Open PR. Do not merge.
```

### Agent B — UI (TASK-010) X glow
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch fix/x-glow

Read AGENTS.md, .cursor/agents/ui-x-glow.md, all .cursor/rules/
Execute TASK-010. npm run check. Open PR. Do not merge.
```

### Agent C — UI (TASK-011) Chill player
```
Repository: Alexoneluv/Cyber-Library
Base: main → branch feat/chill-player

Read AGENTS.md, .cursor/agents/ui-chill-player.md, all .cursor/rules/
Execute TASK-011. Player desktop-only (lg+). Match terminal panel size. npm run check && npm run test. Open PR. Do not merge.
```

### Integrator — Wave 3 (когда PR зелёные ✅)

**Cursor → New Cloud Agent → Repository: Alexoneluv/Cyber-Library → Branch: main**

```
You are the Integrator Agent for Cyber-Library.

Repository: Alexoneluv/Cyber-Library
Base branch: main

Read AGENTS.md, .cursor/agents/integrator.md, all .cursor/rules/

Merge open PRs targeting main ONLY if CI check "quality" is green.

Merge in this EXACT order (do not reorder):

1. fix/boot-layout       (TASK-012 — boot screen layout)
2. fix/x-glow            (TASK-010 — rounded X glow)
3. feat/chill-player     (TASK-011 — desktop YouTube player)

After EACH merge:
- pull main
- run npm run check && npm run test
- stop if check fails

After ALL merges:
- update AGENTS.md: mark TASK-012, 010, 011 as done
- append Handoff Notes with PR numbers and bundle size

Do NOT merge if quality CI is red.
Do NOT force-push main.
Do NOT implement new features — integrate only.
```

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

### Handoff: chore/auto-deploy-gh-pages — 2026-07-30
- **Done:** Auto-deploy after merge to `main` — workflow publishes `dist` to branch `gh-pages` (matches current Pages Source). Replaces broken `actions/deploy-pages` path.
- **Files:** `.github/workflows/deploy-pages.yml`, `AGENTS.md`
- **Verify:** Settings → Pages → branch `gh-pages` / root; after merge Actions → Deploy GitHub Pages should be green
- **URL:** https://alexoneluv.github.io/Cyber-Library/

### Handoff: feat/visit-telemetry — 2026-07-27
- **Done:** TASK-025 once-per-session visit beacon after boot; payload OS/device/UA/lang/screen/path/referrer/ts; POST to `VITE_VISIT_ENDPOINT` with optional `X-Visit-Secret`; no BOT_TOKEN; silent failures; CSP `connect-src` allows x8dx.ru; deploy Pages build sets endpoint
- **Files:** `src/lib/visitTelemetry.ts`, `src/components/HeroSection.tsx`, `src/vite-env.d.ts`, `vite.config.ts`, `.env.example`, `.github/workflows/deploy-pages.yml`, `tests/visitTelemetry.test.ts`, `.cursor/agents/features-visit-telemetry.md`, `.cursor/agents/features-visit-notify-bot.md`, `AGENTS.md`
- **CI:** pass (`npm run check` + `npm run test` 16/16), bundle ~115.89 KB gzip JS
- **Next:** Merging to `main` (PR #33)

### Handoff: fix/favicon-black-red — 2026-07-27
- **Done:** Favicon redesigned for black+red theme — brand **X** with white→red-deep gradient, HUD corners, crimson bloom (matches hero `x-glow`)
- **Files:** `public/favicon.svg`, `index.html` (apple-touch-icon)
- **CI:** check + test pass; bundle ~115.02 KB gzip
- **Next:** Integrator merge

### Handoff: feat/black-red-theme — 2026-07-25
- **Done:** Site recolor to black + red shades (red-600/red-400/rose-400); removed purple/cyan accents; EQ deep-crimson→rose gradient; panels/glow/focus/favicon updated; logic untouched
- **Files:** `src/index.css`, `src/components/*.tsx`, `src/App.tsx`, `src/data/terminalCommands.ts` (theme line only), `public/favicon.svg`, `.cursor/rules/project-core.mdc`, `.cursor/agents/ui-black-red-theme.md`, `AGENTS.md`
- **CI:** pass (check + test), bundle ~114.92 KB gzip JS; tests 10/10
- **Next:** Integrator merge TASK-023

### Handoff: chore/github-pages — 2026-07-25
- **Done:** GitHub Pages deploy workflow merged PR #28 → `main` (`da2af36`). Build job OK; deploy failed until Pages enabled.
- **Files:** `.github/workflows/deploy-pages.yml`, `vite.config.ts`, `package.json`, `AGENTS.md`
- **User action (обязательно):**
  1. Репозиторий **Public** (на Free) или GitHub Pro для private Pages
  2. https://github.com/Alexoneluv/Cyber-Library/settings/pages → Source: **GitHub Actions**
  3. Actions → **Deploy GitHub Pages** → Re-run failed jobs / Run workflow
- **URL после успеха:** https://alexoneluv.github.io/Cyber-Library/

### Integrator merge — 2026-07-25 (TASK-022)
- **Merged:** PR #27 `chore/site-audit` → `main` (`3f97947`)
- **CI:** quality green; local `npm run check` + `npm run test` 10/10; audit 0; bundle **114.97 KB gzip**
- **Next:** Dependabot PRs #16/#17 (actions) optional; #18 (dev deps) still red

### Handoff: chore/site-audit — 2026-07-25
- **Done:** TASK-022 full site audit after PR #25/#26 — lazy `ContactSection`; defer YouTube IFrame API/player boot until `lg+`; `safeHref` for terminal/contact links; CSP + COOP headers; removed stale `data-terminal-panel`; verified XSS (React text), touch 44px, reduced-motion, player `hidden` <lg, no secrets
- **Files:** `src/App.tsx`, `src/components/ChillPlayer.tsx`, `src/components/TerminalPrompt.tsx`, `src/components/ContactSection.tsx`, `src/lib/safeHref.ts`, `tests/safeHref.test.ts`, `vite.config.ts`, `index.html`, `.cursor/agents/quality-site-audit.md`, `AGENTS.md`
- **CI:** `npm audit --audit-level=moderate` 0 vulns; `npm run check` pass; `npm run test` 10/10; main JS **114.97 KB gzip** (+ ContactSection lazy 1.23 KB, ProjectsSection 2.20 KB)
- **Merged:** PR #27 → `main`

### Handoff: feat/player-volume-always-open — 2026-07-25
- **Done:** Volume slider (Vol) synced with YouTube `setVolume`; Mute restores last non-zero volume. Player panel uses fixed CSS `lg:min-h` (terminal scroll max + chrome) with no terminal DOM reads or ResizeObserver; terminal untouched.
- **Files:** `src/components/ChillPlayer.tsx`, `src/index.css`, `AGENTS.md`
- **CI:** pass (check + test), bundle ~115.31 KB gzip JS
- **Next:** Integrator merge PR

### Handoff: fix/player-eq-refine — 2026-07-25
- **Done:** Taller EQ (`h-24` / `sm:h-32`); wider bar scale range + staggered delays/durations; softer red→yellow→green→cyan→purple gradient and glow
- **Files:** `src/components/ChillPlayer.tsx`, `src/index.css`, `.cursor/agents/ui-player-eq-refine.md`, `AGENTS.md`
- **CI:** pass (check + test), bundle ~115.04 KB gzip JS
- **Merged:** PR #23 → `main` (`b37519b`)

### Integrator merge — 2026-07-25 (Wave 5 complete)
- **Merged (in order):** PR #21 wave5-prompts → PR #22 player-unmute → PR #24 player-match-terminal → PR #23 player-eq-refine
- **CI:** `npm run check` + `npm run test` pass after each merge
- **Bundle:** ~115.04 KB gzip JS
- **Next:** TASK-021 volume slider + always-open player

### Handoff: fix/player-match-terminal — 2026-07-25
- **Done:** Hacker radio panel matches terminal width/height on `lg+` via `ResizeObserver` on `[data-terminal-panel]`
- **Merged:** PR #24 → `main` (`f1c6939`)

### Handoff: fix/player-unmute — 2026-07-25
- **Done:** Play / Stop / Mute only; default unmuted at volume 50; muted autoplay fallback → unmute on Play
- **Merged:** PR #22 → `main` (`cf307b2`)

### Handoff: fix/player-polish — 2026-07-25
- **Done:** Hotter EQ (24 bars, dual pulse, red→yellow→green+cyan/purple); HD via `setPlaybackQuality`/`Range` (highres/hd1080); panel stretches to match terminal (`max-w-3xl` + `lg:self-stretch`); Play/Stop only; muted autoplay lg+ after boot; cover-fit.
- **Files:** `src/components/ChillPlayer.tsx`, `src/data/chillVideos.ts`, `src/index.css`, `.cursor/agents/ui-player-polish.md`
- **CI:** pass, bundle 114.86 KB gzip JS; `npm run test` 7/7; audit 0
- **Merged:** PR #20 → `main` (`f24e16b`)
- **Next:** —

### Handoff: feat/youtube-chill-player — 2026-07-25
- **Done:** ChillPlayer → single YouTube iframe (`sjSnCKudqj0`); muted autoplay on lg+ when main mounts; Play/Pause/Stop (stop = pause + seek 0); cover-fit scale crop; EQ red→yellow→green + cyan/purple; reduced-motion static bars.
- **Files:** `src/components/ChillPlayer.tsx`, `src/data/chillVideos.ts`, `src/index.css`, `.cursor/agents/ui-youtube-player.md`
- **CI:** pass, bundle 114.66 KB gzip JS; `npm run test` 7/7
- **Merged:** PR #19 → `main` (`6be2b58`); also `npm audit fix` for brace-expansion
- **Next:** —

### Integrator merge — 2026-07-23 (Wave 4)
- **Merged (in order):** PR #13 boot-no-scroll → PR #14 project-card-flip → PR #15 optimize-security
- **CI:** `npm run check` + `npm run test` pass; `npm audit` 0 vulns
- **Bundle:** ~114.30 KB gzip JS
- **Next:** Wave 5 planning (TBD)

### Handoff: chore/optimize-security — 2026-07-23
- **Done:** CI npm audit, Dependabot, Vite security headers, referrer meta
- **Merged:** PR #15

### Handoff: fix/boot-no-scroll — 2026-07-23
- **Done:** Boot viewport lock, no scroll during boot
- **Merged:** PR #13

### Handoff: feat/project-card-flip — 2026-07-23
- **Done:** Flip cards with holographic back; tap/keyboard flip
- **Merged:** PR #14

### Integrator merge — 2026-07-23 (Wave 3)
- **Merged (in order):** PR #10 boot-layout → PR #9 x-glow → PR #11 chill-player
- **CI:** pass, bundle ~114.17 KB gzip JS

### Handoff: feat/chill-player — 2026-07-23
- **Merged:** PR #11

### Handoff: fix/x-glow — 2026-07-23
- **Merged:** PR #9

### Handoff: fix/boot-layout — 2026-07-23
- **Merged:** PR #10

### Integrator merge — 2026-07-22 (Wave 2)
- **Merged (in order):** PR #5 visual-balance → PR #7 terminal-nav → PR #8 a11y → PR #6 smoke
- **CI:** `npm run check` + `npm run test` pass locally after each merge
- **Bundle:** ~112.55 KB gzip JS
- **Next:** TASK-006 blocked (user contact URLs)

### Handoff: fix/visual-balance — 2026-07-22
- **Done:** Hero effects scoped to first viewport; terminal/projects/contact on clean `bg-slate-950`; cyan accents
- **Merged:** PR #5

### Handoff: feat/terminal-nav — 2026-07-22
- **Done:** Terminal scroll commands; section ids `#hero`, `#projects`, `#contact`
- **Merged:** PR #7

### Handoff: feat/a11y-pass — 2026-07-22
- **Done:** Skip link, focus rings, 44px targets, aria-labelledby, aria-live, reduced-motion guards
- **Merged:** PR #8 (conflict resolved: keep cyan visual balance palette)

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

### Handoff: test/smoke — 2026-07-22
- **Done:** Vitest smoke tests; CI `npm run test` step
- **Merged:** PR #6

### Handoff: TASK-006 contact links — 2026-07-23
- **Done:** Email `xuaxelios@gmail.com`, GitHub [Alexoneluv](https://github.com/Alexoneluv)
- **Files:** `src/data/terminalCommands.ts` (ContactSection reads from there)
- **Note:** Telegram — placeholder `@xodx` (как раньше)

### Handoff: feat/seo-meta — 2026-07-22
- OG tags + favicon.svg

---

## Blocked

_(none — TASK-006 resolved 2026-07-23: email + GitHub)_

---

## CI

`.github/workflows/ci.yml` on push/PR to `main`: audit → lint → typecheck → test → build → bundle ≤ 200 KB gzip

---

## Agent Notes

- Sci-Fi tone, `font-mono`, black / white / red gradient
- `npm run check` before every PR
- One branch = one task = one PR
- Update this file when completing tasks
