# TaskFlow project addition — design (short)

**Date:** 2026-12-05
**Status:** Approved to proceed (user instructed: clone, run, screenshot)

## Intent

Add **TaskFlow** (https://github.com/zaydkassimi/TaskFlow) as a new project in the portfolio's projects section, with a real screenshot of the running app.

## Goals

- TaskFlow appears on `/projects` (list) and `/projects/taskflow` (detail).
- Entry added to `public/sitemap.xml`.
- Card shows a real screenshot of the running app (not the placeholder).
- Homepage "Featured Work" shows the two **newest** projects (currently shows the two oldest).

## Non-goals / anti-goals

- No redesign of the projects UI, cards, or detail page.
- No demo link — TaskFlow runs locally only, there is no deployed URL.
- No changes to other projects' data.

## Constraints

- Data lives in `src/data/portfolio.ts` in the `projects: Project[]` array; must satisfy the existing `Project` interface (title, slug, subtitle, type, institution, year, description, highlights, stack, optional image/github/demo).
- Screenshots live in `public/img/` and are referenced as `/img/<file>`.
- Array order is chronological (oldest → newest); new entry goes at the end.
- Homepage featured cards come from `Projects.tsx` via `projects.slice(0, 2)`.

## Approaches (placement)

1. **Append at end only** — keeps chronology; TaskFlow never shows on the homepage (the two oldest stay featured). Rejected: new work stays invisible on the front page.
2. **Put TaskFlow first** — featured immediately, but breaks chronological ordering everywhere and shifts older projects down permanently. Rejected: ordering convention violated.
3. **Append at end + change homepage slice to the two newest (`projects.slice(-2)`)** — *chosen*. Full list stays chronological, homepage always features latest work, future additions are automatically featured. Cost: one-line change in `Projects.tsx`.

## Decisions (as agreed)

- **Entry:** TaskFlow · slug `taskflow` · type `Full-Stack` · year `2026` · github link set · no demo.
- **Content:** description, highlights, and stack derived from the TaskFlow README (Spring Boot 4.1, Java 21, Next.js 16, TypeScript, PostgreSQL 17, Tailwind CSS v4, JWT, Docker; features: Kanban workflow, RBAC, activity feed, comments, dashboard).
- **Screenshot:** clone the TaskFlow repo, run it (Docker Postgres + Spring Boot backend + Next.js frontend), capture a screenshot of the running app with headless Chrome, save as `public/img/taskflow.png`, reference as `image: "/img/taskflow.png"`.
- **Sitemap:** add `<loc>https://zaydkassimi.me/projects/taskflow</loc>` with a matching sitemap entry pattern (image + lastmod per existing entries).
- **Homepage:** change `Projects.tsx` `projects.slice(0, 2)` → `projects.slice(-2)`.

## What's left to the builder

Execute the plan: clone/run TaskFlow, capture screenshot, add data entry, update homepage slice, update sitemap, verify with build.
