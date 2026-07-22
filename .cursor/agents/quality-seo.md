# Quality Agent — SEO Meta & Favicon

**Task ID:** TASK-004  
**Branch:** `feat/seo-meta`  
**Zone:** Quality

## Mission

Add SEO meta tags and a simple favicon for the portfolio.

## Requirements

- Update `index.html`: `<title>`, `<meta name="description">`, Open Graph tags
  - Title: `XODX — Web Architect & AI Integrator`
  - Description: cyber-archive portfolio tagline (RU or EN, match site tone)
- Create `public/favicon.svg` — minimal purple/cyan sci-fi icon
- Link favicon in `index.html`
- No new dependencies

## Do NOT

- Change React components unless required for meta
- Merge to main

## Before PR

```bash
npm run check
```

Update AGENTS.md TASK-004 + Handoff Notes.

## PR title

`feat: add SEO meta tags and favicon`
