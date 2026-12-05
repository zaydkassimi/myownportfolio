# TodoManager project addition — design (short)

**Date:** 2026-12-05
**Status:** Approved to proceed (user: "https://github.com/zaydkassimi/TodoManager now this one too")

## Intent

Add **TodoManager** (https://github.com/zaydkassimi/TodoManager) as a new project in the portfolio's projects section, with a real screenshot of the running app.

## Goals

- TodoManager appears on `/projects` (list) and `/projects/todomanager` (detail) with a GitHub link and **no demo** (the README documents no deployment).
- Entry added to `public/sitemap.xml`.
- Card shows a real screenshot (not the placeholder) — the tasks UI with a few seeded tasks so the shot isn't empty (lesson from the TaskFlow zero-state review note).
- Homepage "Featured Work" auto-features it (`slice(-2)` already in place — appending makes TodoManager + M9ila the featured pair).

## Non-goals / anti-goals

- No redesign of cards or detail page; no changes to other entries.
- No live-site capture — no deployment exists; local run is the only option (no approach ambiguity this round).

## Constraints

- Same as TaskFlow/M9ila: entry in `src/data/portfolio.ts` `projects` array satisfying the `Project` interface; image in `public/img/` referenced as `/img/<file>`; array stays chronological (append last); sitemap pattern is `<loc>` + `changefreq` + `priority`.

## Approaches (screenshot source)

1. **Run locally** — *chosen, only viable option*: Docker Postgres (port 15434) + Spring Boot backend (:8080, Java 17 = system default, no `JAVA_HOME` override needed this time) + Vite frontend (:5173). Register a demo user, create 3–4 tasks across priorities/due dates, capture the tasks page.

## Decisions (as agreed)

- **Entry:** TodoManager · slug `todomanager` · type `Full-Stack` · year `2026` · github link · **no demo**.
- **Content:** description/highlights/stack derived from the README — tagline "Where tasks become tales", JWT auth (24h expiry), task CRUD, smart filters (All/Active/Completed), priority badges (Low/Medium/High), due dates with overdue detection, clean minimal light UI, per-user isolation, responsive; React 18, Vite 5, Axios, React Router, Spring Boot 3.2, Spring Security, jjwt, Lombok, Hibernate, PostgreSQL. **Note:** the README advertises a "dark glassmorphism" theme, but the shipped app renders light (`--bg: #fafafa`, no dark scheme or toggle anywhere in `frontend/src`) — content must describe the light UI actually shown in the screenshot.
- **Screenshot:** headless Chrome full-page capture cropped to ~1440×900 (proven path from M9ila — viewport capture returned stale frames there), tasks page after seeding tasks; save as `public/img/todomanager.png`.
- **Sitemap:** add `https://zaydkassimi.me/projects/todomanager` matching the `changefreq`/`priority` pattern.
- **Placement:** append after M9ila; homepage features update automatically via existing `slice(-2)`.

## What's left to the builder

Execute: capture screenshot, add data entry + sitemap, verify with build/lint/visual checks, commit per task, fresh whole-branch review, push (user's standing preference).
