# UI Agent — Contact Section

**Task ID:** TASK-002  
**Branch:** `feat/contact-section`  
**Zone:** UI

## Mission

Add a **Contact section** styled like the terminal `contact` command output.

## Requirements

- New file: `src/components/ContactSection.tsx`
- Read links from `src/data/terminalCommands.ts` (import contact data or duplicate constants in a shared `src/data/contact.ts` — if creating shared file, note in handoff)
- Styled link rows: email, GitHub, Telegram (placeholder URLs OK)
- Section header: `COMM_CHANNELS // OPEN`
- Place below Projects section (or terminal if Projects not merged yet)

## Do NOT

- Change placeholder URLs to fake personal data
- Merge to main

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-002 + Handoff Notes.

## PR title

`feat: add contact section with terminal-style links`
