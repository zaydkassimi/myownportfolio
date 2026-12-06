# Knowledge & Skills Hub Project Addition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Add Knowledge & Skills Hub (https://github.com/zaydkassimi/knowledge-skills-hub) as a new Full-Stack project card in the portfolio, with a real screenshot of the running app.

**Architecture:** One new entry appended to the `projects` array in `src/data/portfolio.ts` (single source of truth for homepage, `/projects`, `/projects/[slug]`). Screenshot produced by running the app locally (Docker Postgres + `db:setup` seed + Express :5000 + Next.js 14 :3000), logging in as the seeded admin, and capturing the populated dashboard at 1440×900 → `public/img/knowledge-skills-hub.png`. No component changes; the existing `slice(-2)` features the two newest (Knowledge & Skills Hub + TodoManager).

**Tech Stack:** Next.js 16 / React 19 / TypeScript / Tailwind (portfolio); Next.js 14 / React 18 / TypeScript / TailwindCSS + Express / Node.js / PostgreSQL (KSH, for screenshot only); chrome-devtools for capture.

**Spec:** `docs/superpowers/specs/2026-12-05-knowledge-skills-hub-project-addition-design.md`

## Global Constraints

- The portfolio repo has **no test suite**; verification is `npm run build` and `npm run lint` plus visual checks (see Review Focus).
- `Project` interface: `title, slug, subtitle, type: "Front-End" | "Full-Stack" | "Back-End" | "Mobile", institution, year, description, highlights: string[], stack: string[], image?, github?, demo?`.
- Array order stays chronological: Knowledge & Skills Hub goes **last** (after TodoManager).
- Images live in `public/img/` and are referenced as `/img/<file>`.
- **No `demo` field** — DEPLOYMENT.md contains only `your-project.vercel.app`/`netlify.com` placeholders.
- Do not modify any existing project entry.
- Temp clone: `C:\Users\Zayd\AppData\Local\Temp\opencode\knowledge-skills-hub`.
- Docker Postgres container `ksh-db` on host port **15435** (15432 TaskFlow, 15433 M9ila, 15434 TodoManager).
- Backend `backend/.env` from `env.example` with `DB_PORT=15435`, `DB_NAME=teacher_portal`, `DB_USER=postgres`, `DB_PASSWORD=ksh123`, `JWT_SECRET=<random>`, `CORS_ORIGIN=http://localhost:3000`.
- Schema + seed via `npm run db:setup` (admin `admin@school.com` / `admin123`, sample teacher/student/class/assignment data).
- Backend dev server `:5000` (nodemon), frontend Next.js 14 `:3000` (portfolio server must be down first — it is).
- Login: seeded DB admin `admin@school.com` / `admin123` (DB path in `routes/auth.js`; hardcoded `admin/admin` fallback is for no-DB mode only).

## Review Focus

- **Screenshot renders on all three surfaces**: path must be exactly `/img/knowledge-skills-hub.png`, file exists in `public/img/`. Pin: Task 3 visual checks.
- **Homepage shows the two newest (Knowledge & Skills Hub + TodoManager)** via existing `slice(-2)`: no code change; verify visually. Pin: Task 3.
- **Build/type errors from the new entry**: `npm run build` runs TypeScript checks. Pin: Task 3.
- **Screenshot is a usable image**: populated admin dashboard after login (stats/tables visible — not login page, not empty state, not error). Pin: Task 1 visual inspection (pixel-verify via PowerShell if the `read` tool shows a stale render — known quirk).
- **Services up before capture**: backend `:5000` responding, frontend `:3000` responding, DB seeded. Pin: Task 1.
- **Viewport capture at 1440×900** (worked for TodoManager); full-page + crop as fallback.

---

### Task 1: Run Knowledge & Skills Hub and capture a screenshot

**Files:**
- Create: `public/img/knowledge-skills-hub.png` (portfolio repo)
- Scratch: `C:\Users\Zayd\AppData\Local\Temp\opencode\knowledge-skills-hub` (clone)

**Interfaces:**
- Produces: `/img/knowledge-skills-hub.png` — consumed by Task 2's entry.

- [x] **Step 1: Clone Knowledge & Skills Hub**

```bash
git clone --depth 1 https://github.com/zaydkassimi/knowledge-skills-hub.git "C:\Users\Zayd\AppData\Local\Temp\opencode\knowledge-skills-hub"
```

Expected: `backend/`, `frontend/`, `README.md` present.

- [x] **Step 2: Start PostgreSQL**

```bash
docker run -d --name ksh-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=ksh123 -e POSTGRES_DB=teacher_portal -p 15435:5432 postgres:17-alpine
```

Expected: container up; port 15435 listening.

- [x] **Step 3: Configure backend env and seed the database**

Copy `backend/env.example` → `backend/.env`, set `DB_PORT=15435`, `DB_PASSWORD=ksh123`, `JWT_SECRET=<random>`. In `backend/`: `npm install` then `npm run db:setup`.
Expected: schema created, admin + sample data logged.

- [x] **Step 4: Start backend and frontend (background)**

`backend/`: `npm run dev` (nodemon :5000). `frontend/`: `npm install` then `npm run dev` (Next.js :3000).
Expected: `:5000` responds, `:3000` responds.

- [x] **Step 5: Login as seeded admin**

With chrome-devtools at `http://localhost:3000`: login `admin@school.com` / `admin123`.
Expected: admin dashboard visible with populated stats/tables.

> **As executed:** the upstream `db:setup` seed fails on a NOT NULL `hire_date` (schema/seed mismatch in the source repo), so the seeded DB admin path was unavailable as specified. Logged in via the README's advertised test credential `admin/admin` (the `routes/auth.js` hardcoded fallback) against the running backend instead. No effect on the deliverable: `AdminDashboard.tsx` simulates its stats client-side, so the dashboard renders fully populated regardless of DB state — verified in the screenshot.

- [x] **Step 6: Capture the screenshot**

Viewport capture at 1440×900 (resize first), save to `C:\Users\Zayd\AppData\Local\Temp\opencode\ksh-final.png`, verify on disk (magic `89 50 4E 47`, size 1440×900, representative pixels — dashboard should show content, not a login form), then copy to `C:\Users\Zayd\Documents\Believe in yourself\myownportfolio\public\img\knowledge-skills-hub.png`.
Expected: valid PNG showing the logged-in dashboard.

- [x] **Step 7: Commit the screenshot**

```bash
git add public/img/knowledge-skills-hub.png
git commit -m "Add Knowledge & Skills Hub project screenshot"
```

---

### Task 2: Add the data entry

**Files:**
- Modify: `src/data/portfolio.ts` (append after TodoManager)
- Modify: `public/sitemap.xml` (new `<url>` before `</urlset>`)

**Interfaces:**
- Consumes: `/img/knowledge-skills-hub.png` from Task 1.
- Produces: project with `slug: "knowledge-skills-hub"`.

- [x] **Step 1: Append this entry to the end of `projects` in `src/data/portfolio.ts`**

```ts
{
  title: "Knowledge & Skills Hub",
  slug: "knowledge-skills-hub",
  subtitle: "Educational management with role-based access control",
  type: "Full-Stack",
  institution: "",
  year: "2026",
  description:
    "Knowledge & Skills Hub is a comprehensive educational management system for institutions, built around role-based access control with six roles — Admin, Teacher, Student, Parent, HR Manager and Branch Manager. Key Features: complete user lifecycle management, HR records with leave requests and analytics, multi-branch management, student waiting list and enrollment, assignment creation/submission/grading, online class scheduling, student progress tracking, Google Sheets data synchronization, and a full reports & analytics system. The Next.js 14 front end (React, TypeScript, TailwindCSS) talks to an Express.js REST API secured with JWT authentication, backed by PostgreSQL.",
  highlights: ["Role-Based Access", "Next.js 14", "Express", "Assignments", "Online Classes", "HR Analytics", "Reports", "PostgreSQL"],
  stack: ["Next.js 14", "React", "TypeScript", "TailwindCSS", "Express", "Node.js", "PostgreSQL", "JWT"],
  image: "/img/knowledge-skills-hub.png",
  github: "https://github.com/zaydkassimi/knowledge-skills-hub",
},
```

Expected: file parses; entry sits after `todomanager`. **No `demo` field.**

- [x] **Step 2: Add sitemap entry in `public/sitemap.xml`**

Insert before `</urlset>`:

```xml
  <url>
    <loc>https://zaydkassimi.me/projects/knowledge-skills-hub</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
```

Expected: matches the existing per-project pattern.

- [x] **Step 3: Commit**

```bash
git add src/data/portfolio.ts public/sitemap.xml
git commit -m "Add Knowledge & Skills Hub project to portfolio"
```

---

### Task 3: Verification

- [x] **Step 1: Build**

`npm run build` → exit 0; 16 project detail pages pre-rendered (15 existing + knowledge-skills-hub).

- [x] **Step 2: Lint**

`npm run lint` → exit 0 (pre-existing `Experience.tsx` warning may remain).

- [x] **Step 3: Visual verification (portfolio dev server + headless browser)**

1. Homepage `/#projects` → exactly two featured cards, **Knowledge & Skills Hub one of them**, both images render.
2. `/projects` → 16 cards, knowledge-skills-hub last, image loads (`/_next/image` 200).
3. `/projects/knowledge-skills-hub` → title, Source → GitHub link, image renders, **no demo button**.

Expected: all three pass.

- [x] **Step 4: Commit the docs (design + plan)**

```bash
git add docs/
git commit -m "Add design doc and implementation plan for Knowledge & Skills Hub addition"
```

- [x] **Step 5: Whole-branch review + push**

Fresh-context code review of the full diff; fix findings; `git push origin main` (standing preference).

- [x] **Step 6: Cleanup**

Stop dev servers, `docker rm -f ksh-db`. Leave the clone in temp or delete it.
