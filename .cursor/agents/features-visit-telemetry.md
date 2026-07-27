# Features Agent — Visit Telemetry (client)

**Task ID:** TASK-025  
**Branch:** `feat/visit-telemetry`  
**Zone:** Features (`src/hooks/**`, `src/data/**`, boot wiring in `HeroSection.tsx`)  
**Depends on:** TASK-024 visit notify endpoint on x8dx.ru

## Mission

After boot, fire-and-forget a **once-per-session** visit beacon to `VITE_VISIT_ENDPOINT` (production: x8dx.ru). IP is resolved server-side by the bot — never collect IP in the browser. Never ship `BOT_TOKEN` to the client.

## Requirements

1. Collect: OS + version hint, device/phone hint, UA, language, screen (w/h/dpr), path, referrer
2. `POST` JSON once per tab session (`sessionStorage` gate)
3. Optional header `X-Visit-Secret` from `VITE_VISIT_SECRET` only
4. Call after boot complete (including boot-skip); no UI / toast on failure
5. No-op when `VITE_VISIT_ENDPOINT` is unset
6. Update CSP `connect-src` for `https://x8dx.ru`
7. Smoke tests for payload + once-per-session

## Do NOT

- Put Telegram `BOT_TOKEN` or chat IDs in client code / `VITE_*`
- Block UI waiting on the network
- Merge to `main`

## Before PR

```bash
npm run check && npm run test
```

Update `AGENTS.md` TASK-025 + Handoff Notes.

## PR title

`feat: add once-per-session visit telemetry beacon`
