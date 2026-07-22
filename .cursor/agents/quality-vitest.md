# Quality Agent — Vitest Smoke Tests

**Task ID:** TASK-005  
**Branch:** `test/smoke`  
**Zone:** Quality  
**Depends on:** TASK-003 merged (boot skip stable) — check AGENTS.md before starting

## Mission

Add Vitest with smoke tests for core logic.

## Requirements

- Add `vitest` + `@testing-library/react` + `jsdom` as devDependencies
- Create `vitest.config.ts` (Vite-compatible)
- Add `"test": "vitest run"` and `"test:watch": "vitest"` to package.json
- Tests:
  1. `resolveCommand()` in `src/data/terminalCommands.ts` — help, unknown command
  2. Boot skip sessionStorage logic (extract pure helper if needed for testability)
- Update CI: add `npm run test` step in `.github/workflows/ci.yml`

## Do NOT

- Rewrite components for testability beyond minimal pure helpers
- Merge to main

## Before PR

```bash
npm run check
npm run test
```

Update AGENTS.md TASK-005 + Handoff Notes.

## PR title

`test: add vitest smoke tests for terminal and boot logic`
