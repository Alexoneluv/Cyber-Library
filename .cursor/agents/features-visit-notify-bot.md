# Features / Ops — Visit Notify Bot (TASK-024 handoff)

**Task ID:** TASK-024  
**Owner:** server / bot on `x8dx.ru` (not this SPA)

## Handoff for TASK-025 (client)

- Client POSTs JSON to `VITE_VISIT_ENDPOINT` (production: `https://api.x8dx.ru/visit`).
- Optional shared secret header: `X-Visit-Secret` ↔ `VITE_VISIT_SECRET` (client) / server env — **same string as the bot**.
- **IP** is taken from the HTTP request on the server — do not expect `ip` in the JSON body.
- **Never** expose `BOT_TOKEN` to the Vite app.

## Expected JSON body (TASK-025)

```json
{
  "os": "Windows",
  "osVersion": "10",
  "device": "desktop",
  "ua": "Mozilla/5.0 ...",
  "language": "ru-RU",
  "screen": { "width": 1920, "height": 1080, "dpr": 1 },
  "path": "/Cyber-Library/",
  "referrer": "",
  "ts": "2026-07-27T12:00:00.000Z"
}
```

`device`: `phone` | `tablet` | `desktop` | `unknown`
