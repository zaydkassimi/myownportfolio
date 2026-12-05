# TodoManager Project Addition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Add TodoManager (https://github.com/zaydkassimi/TodoManager) as a new Full-Stack project card in the portfolio, with a real screenshot of the running app.

**Architecture:** One new entry appended to the `projects` array in `src/data/portfolio.ts` (single source of truth for homepage, `/projects`, `/projects/[slug]`). Screenshot produced by running TodoManager locally (Docker Postgres + Spring Boot + Vite), registering a user, seeding a few tasks, and capturing the tasks page with headless Chrome → `public/img/todomanager.png`. No component changes; the existing `slice(-2)` features the two newest (TodoManager + M9ila).

**Tech Stack:** Next.js 16 / React 19 / TypeScript / Tailwind (portfolio); React 18 / Vite 5 + Spring Boot 3.2 / Java 17 / PostgreSQL (TodoManager, for screenshot only); chrome-devtools for capture.

**Spec:** `docs/superpowers/specs/2026-12-05-todomanager-project-addition-design.md`

## Global Constraints

- The portfolio repo has **no test suite**; verification is `npm run build` and `npm run lint` plus visual checks (see Review Focus).
- `Project` interface: `title, slug, subtitle, type: "Front-End" | "Full-Stack" | "Back-End" | "Mobile", institution, year, description, highlights: string[], stack: string[], image?, github?, demo?`.
- Array order stays chronological: TodoManager goes **last** (after M9ila).
- Images live in `public/img/` and are referenced as `/img/<file>`.
- **No `demo` field** — README documents no deployment.
- Do not modify any existing project entry.
- Temp clone: `C:\Users\Zayd\AppData\Local\Temp\opencode\TodoManager`.
- Docker Postgres container `todomanager-db` on host port **15434** (15432 TaskFlow, 15433 M9ila).
- Backend runs with the system default JDK (17 — matches README; no `JAVA_HOME` override, unlike TaskFlow's Java 21).
- Backend env vars (PowerShell `$env:`): `DB_URL=jdbc:postgresql://localhost:15434/todomanager`, `DB_USERNAME=todomanager`, `DB_PASSWORD=todomanager`, `DB_DRIVER=org.postgresql.Driver`, `DB_PLATFORM=org.hibernate.dialect.PostgreSQLDialect`, `JWT_SECRET=<random>`. Schema is created by `ddl-auto=update` — no migration step.
- Frontend dev server: `:5173` (CORS already allows it).

## Review Focus

- **Screenshot renders on all three surfaces**: path must be exactly `/img/todomanager.png`, file exists in `public/img/`. Pin: Task 3 visual checks.
- **Homepage shows the two newest (TodoManager + M9ila)** via existing `slice(-2)`: no code change; verify visually. Pin: Task 3.
- **Build/type errors from the new entry**: `npm run build` runs TypeScript checks. Pin: Task 3.
- **Screenshot is a usable image**: tasks UI with seeded tasks visible (not login page, not empty state, not error). Pin: Task 1 visual inspection (pixel-verify via PowerShell if the read tool shows a stale render — known quirk).
- **Services up before capture**: backend health on `:8080` responding, frontend `:5173` responding. Pin: Task 1.
- **Viewport-capture stale-frame quirk**: prefer full-page capture + crop to 1440×900 (proven on M9ila).

---

### Task 1: Run TodoManager and capture a screenshot

**Files:**
- Create: `public/img/todomanager.png` (portfolio repo)
- Scratch: `C:\Users\Zayd\AppData\Local\Temp\opencode\TodoManager` (clone)

**Interfaces:**
- Produces: `/img/todomanager.png` — consumed by Task 2's entry.

- [x] **Step 1: Clone TodoManager**

```bash
git clone --depth 1 https://github.com/zaydkassimi/TodoManager.git "C:\Users\Zayd\AppData\Local\Temp\opencode\TodoManager"
```

Expected: `backend/`, `frontend/`, `README.md` present.

- [x] **Step 2: Start PostgreSQL**

```bash
docker run -d --name todomanager-db -e POSTGRES_USER=todomanager -e POSTGRES_PASSWORD=todomanager -e POSTGRES_DB=todomanager -p 15434:5432 postgres:17-alpine
```

Expected: container up; port 15434 listening.

- [x] **Step 3: Start the Spring Boot backend (background)**

In `backend/`: set the six env vars (see Global Constraints) then `.\mvnw.cmd spring-boot:run` (background; first run downloads dependencies).
Expected: `http://localhost:8080` responds (CORS preflight or any route).

- [x] **Step 4: Install and start the Vite frontend (background)**

In `frontend/`: `npm install` then `npm run dev`.
Expected: `http://localhost:5173` responds.

- [x] **Step 5: Register a user and seed tasks**

With chrome-devtools: register (or login) a demo account, then create 3–4 tasks covering different priorities (Low/Medium/High) and due dates so the dashboard shows filters, badges and due-date UI.
Expected: tasks list visible with priority badges.

- [x] **Step 6: Capture the screenshot**

Full-page capture (avoids the stale viewport-frame quirk), crop to 1440×900 top region with PowerShell `System.Drawing`, save to `C:\Users\Zayd\Documents\Believe in yourself\myownportfolio\public\img\todomanager.png`.
Expected: valid PNG (magic `89 50 4E 47`), shows the tasks UI with seeded tasks — pixel-verify if `read` renders stale.

- [x] **Step 7: Commit the screenshot**

```bash
git add public/img/todomanager.png
git commit -m "Add TodoManager project screenshot"
```

---

### Task 2: Add the TodoManager data entry

**Files:**
- Modify: `src/data/portfolio.ts` (append after the M9ila entry)
- Modify: `public/sitemap.xml` (new `<url>` before `</urlset>`)

**Interfaces:**
- Consumes: `/img/todomanager.png` from Task 1.
- Produces: project with `slug: "todomanager"`.

- [x] **Step 1: Append this entry to the end of `projects` in `src/data/portfolio.ts`**

```ts
{
  title: "TodoManager",
  slug: "todomanager",
  subtitle: "Task management with JWT auth and priority tracking",
  type: "Full-Stack",
  institution: "",
  year: "2026",
  description:
    "TodoManager is a full-stack task management app — \"Where tasks become tales\" — with a clean, minimal light UI. Key Features: JWT authentication with register/login and 24-hour token expiry, task CRUD, smart filters (All / Active / Completed), a priority system with Low/Medium/High colour badges, due dates with overdue detection and visual warnings, per-user data isolation, and a responsive layout for desktop, tablet and mobile. The React 18 front end (Vite 5, Axios, React Router) talks to a Spring Boot 3.2 REST API secured with Spring Security and JWT, backed by PostgreSQL via Hibernate ORM with BCrypt password hashing.",
  highlights: ["React 18", "Spring Boot", "JWT Auth", "PostgreSQL", "Vite", "Smart Filters", "Priority Tracking", "Full Stack"],
  stack: ["React 18", "Vite 5", "Spring Boot 3.2", "Spring Security", "JWT", "PostgreSQL", "Hibernate", "Axios", "Lombok"],
  image: "/img/todomanager.png",
  github: "https://github.com/zaydkassimi/TodoManager",
},
```

Expected: file parses; entry sits after `m9ila`. **No `demo` field.**

- [x] **Step 2: Add sitemap entry in `public/sitemap.xml`**

Insert before `</urlset>`:

```xml
  <url>
    <loc>https://zaydkassimi.me/projects/todomanager</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
```

Expected: matches the existing per-project pattern.

- [x] **Step 3: Commit**

```bash
git add src/data/portfolio.ts public/sitemap.xml
git commit -m "Add TodoManager project to portfolio"
```

---

### Task 3: Verification

- [x] **Step 1: Build**

`npm run build` → exit 0; 15 project detail pages pre-rendered (14 existing + todomanager).

- [x] **Step 2: Lint**

`npm run lint` → exit 0 (pre-existing `Experience.tsx` warning may remain).

- [x] **Step 3: Visual verification (portfolio dev server + headless browser)**

1. Homepage `/#projects` → exactly two featured cards, **TodoManager one of them**, both images render.
2. `/projects` → 15 cards, TodoManager last, image loads (`/_next/image` 200).
3. `/projects/todomanager` → title, Source → GitHub link, image renders, **no demo button**.

Expected: all three pass.

- [x] **Step 4: Commit the docs (design + plan)**

```bash
git add docs/
git commit -m "Add design doc and implementation plan for TodoManager addition"
```

- [x] **Step 5: Whole-branch review + push**

Fresh-context code review of the full diff; fix findings; `git push origin main` (standing preference).

- [x] **Step 6: Cleanup**

Stop dev servers, `docker rm -f todomanager-db`. Leave the clone in temp or delete it.
