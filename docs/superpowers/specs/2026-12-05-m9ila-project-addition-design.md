# M9ila project addition — design (short)

**Date:** 2026-12-05
**Status:** Approved to proceed (user: "now the same thing for this project")

## Intent

Add **M9ila** (https://github.com/zaydkassimi/M9ILA) as a new project in the portfolio's projects section, with a real screenshot of the running site.

## Goals

- M9ila appears on `/projects` (list) and `/projects/m9ila` (detail) with `demo` link to the live site.
- Entry added to `public/sitemap.xml`.
- Card shows a real screenshot (not the placeholder).
- Homepage "Featured Work" auto-features it (the `slice(-2)` change from the TaskFlow work is already in place — appending at the end makes M9ila + TaskFlow the featured pair).

## Non-goals / anti-goals

- No redesign of cards or detail page; no changes to other entries.
- No local stack setup (see approach decision).

## Constraints

- Same as TaskFlow: entry in `src/data/portfolio.ts` `projects` array satisfying the `Project` interface; image in `public/img/` referenced as `/img/<file>`; array stays chronological (append last); sitemap pattern is `<loc>` + `changefreq` + `priority` (the actual pattern — prior spec text about image/lastmod was wrong).

## Approaches (screenshot source)

1. **Capture the live production site (m9ila.vercel.app)** — *chosen*. Zero setup, production data/photos, the same quality a visitor sees. Cost: depends on site being up; admin dashboard requires live credentials I don't have, so the shot is of the public site.
2. **Clone + run locally** (Docker Postgres, `.env` with `NEXTAUTH_SECRET`, `db:push`, `db:seed`, `npm run dev`) — parity with the TaskFlow process and enables an admin-dashboard shot from the seeded console password, but meaningfully heavier and the public landing page (the actual showcase) looks the same either way.

## Decisions (as agreed)

- **Entry:** M9ila · slug `m9ila` · type `Full-Stack` · year `2026` · github link · **demo: https://m9ila.vercel.app** (first project with a demo since UCL/Hsabi/DrawCalc/AutoLoc).
- **Content:** description, highlights, stack derived from the README (bilingual FR/AR + RTL, AI chatbot via OpenRouter, online ordering, admin dashboard, Next.js 14, TypeScript strict, Tailwind + shadcn/ui, Framer Motion, PostgreSQL/Prisma, NextAuth.js, Zod, Nodemailer, security hardening).
- **Screenshot:** headless Chrome, viewport 1440×900 (exactly 16:10, matches the card aspect), capture the public landing page of https://m9ila.vercel.app; save as `public/img/m9ila.png`.
- **Sitemap:** add `https://zaydkassimi.me/projects/m9ila` matching the existing `changefreq`/`priority` pattern.
- **Placement:** append after TaskFlow; homepage features update automatically via existing `slice(-2)`.

## Amendments (2026-12-05, during execution)

Two decisions above were superseded during execution; this section is the authoritative record:

- **Screenshot source:** approach 1 (capture the live `m9ila.vercel.app`) was *chosen at design time*, but that deployment returns HTTP 404 — verified twice on 2026-12-05 before any work started. **Approach 2 was executed instead:** cloned the repo, ran it locally (Docker Postgres on port 15433 + seeded Next.js dev server), captured the public landing page with headless Chrome as a full-page shot cropped to 1425×900 (the tool's viewport capture returned stale frames, so the full-page path was used; 1425×900 is within 1% of the 16:10 card aspect).
- **Demo link:** `demo: https://m9ila.vercel.app` above is **not shipped** — the entry has no `demo` field, because a dead demo link is worse than none (recorded in the plan's Global Constraints). If the deployment is restored, re-adding it is a one-line change: `demo: "https://m9ila.vercel.app"` in `src/data/portfolio.ts`.

## What's left to the builder

Execute: capture screenshot, add data entry + sitemap, verify with build/lint/visual checks, commit per task, fresh whole-branch review, push (user's standing preference from the TaskFlow round).
