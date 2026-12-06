# Knowledge & Skills Hub project addition — design (short)

**Date:** 2026-12-05
**Status:** Approved to proceed (user: "now this one https://github.com/zaydkassimi/knowledge-skills-hub")

## Intent

Add **Knowledge & Skills Hub** (https://github.com/zaydkassimi/knowledge-skills-hub) as a new project in the portfolio's projects section, with a real screenshot of the running app.

## Goals

- Appears on `/projects` (list) and `/projects/knowledge-skills-hub` (detail) with a GitHub link and **no demo** (DEPLOYMENT.md only contains template placeholders — no live URL exists).
- Entry added to `public/sitemap.xml`.
- Card shows a real screenshot (not the placeholder) — a populated admin dashboard, not a login page or empty state.
- Homepage "Featured Work" auto-features it (`slice(-2)` already in place — appending makes Knowledge & Skills Hub + TodoManager the featured pair).

## Non-goals / anti-goals

- No redesign of cards or detail page; no changes to other entries.
- No live-site capture — no deployment exists; local run only.

## Constraints

- Same as TaskFlow/M9ila/TodoManager: entry in `src/data/portfolio.ts` `projects` array satisfying the `Project` interface; image in `public/img/` referenced as `/img/<file>`; array stays chronological (append last); sitemap pattern is `<loc>` + `changefreq` + `priority`.

## Approaches (screenshot source)

1. **Run locally with seeded Postgres** — *chosen*: Docker Postgres (port **15435**) + `npm run db:setup` (creates schema, admin `admin@school.com`/`admin123`, and sample teacher/student/class/assignment data) + Express backend (`:5000`) + Next.js 14 frontend (`:3000`, free — portfolio server is down). Login as the seeded admin, capture the populated dashboard. The no-DB "hardcoded users" fallback exists but would leave data tables empty — real DB gives a far better shot.

## Decisions (as agreed)

- **Entry:** Knowledge & Skills Hub · slug `knowledge-skills-hub` · type `Full-Stack` · year `2026` · github link · **no demo**.
- **Content:** description/highlights/stack derived from the README — RBAC with six roles (Admin, Teacher, Student, Parent, HR Manager, Branch Manager), user lifecycle management, HR records/leave/analytics, branch management, waiting list, Google Sheets sync, assignment create/submit/grade, online classes, progress tracking, reports & analytics, JWT auth, TailwindCSS; Next.js 14, React, TypeScript, Express, Node.js, PostgreSQL, JWT.
- **Screenshot:** headless Chrome capture of the admin dashboard after login → `public/img/knowledge-skills-hub.png`, 1440×900 (16:10, viewport capture — it worked for TodoManager).
- **Sitemap:** add `https://zaydkassimi.me/projects/knowledge-skills-hub` matching the `changefreq`/`priority` pattern.
- **Placement:** append after TodoManager; homepage features update automatically via existing `slice(-2)`.

## What's left to the builder

Execute: capture screenshot, add data entry + sitemap, verify with build/lint/visual checks, commit per task, fresh whole-branch review, push (user's standing preference).
