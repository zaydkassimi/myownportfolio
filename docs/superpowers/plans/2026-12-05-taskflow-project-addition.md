# TaskFlow Project Addition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add TaskFlow (https://github.com/zaydkassimi/TaskFlow) as a new Full-Stack project card in the portfolio, with a real screenshot of the running app, and make the homepage feature the two newest projects.

**Architecture:** One new entry appended to the `projects` array in `src/data/portfolio.ts` (the single source of truth consumed by the homepage, `/projects` list, and `/projects/[slug]` detail page). The screenshot is produced by cloning TaskFlow, running it locally (Docker Postgres + Spring Boot + Next.js), capturing it with headless Chrome, and saving it to `public/img/taskflow.png`. A one-line change in `src/components/Projects.tsx` switches the homepage from the two oldest to the two newest entries.

**Tech Stack:** Next.js 16 / React 19 / TypeScript / Tailwind (portfolio); Java 21 + Spring Boot 4.1 + Next.js 16 + PostgreSQL 17 (TaskFlow, for screenshot only); chrome-devtools headless browser for capture.

**Spec:** `docs/superpowers/specs/2026-12-05-taskflow-project-addition-design.md`

## Global Constraints

- The portfolio repo has **no test suite**; verification is `npm run build` and `npm run lint` plus visual checks (see Review Focus).
- `Project` interface (in `src/data/portfolio.ts`): `title, slug, subtitle, type: "Front-End" | "Full-Stack" | "Back-End" | "Mobile", institution, year, description, highlights: string[], stack: string[], image?, github?, demo?`.
- Array order stays chronological (oldest → newest): TaskFlow goes **last**.
- Images live in `public/img/` and are referenced as `/img/<file>`.
- No `demo` field for TaskFlow — there is no deployed URL.
- Do not modify any existing project entry.
- TaskFlow dev accounts (seeded, local only): `admin@taskflow.local` / `Admin123!` (also manager/member variants — see TaskFlow README).
- Temp working dir for the TaskFlow clone: `C:\Users\Zayd\AppData\Local\Temp\opencode\TaskFlow` (already-approved temp location).

## Review Focus

- **Screenshot renders on all three surfaces** (homepage card, `/projects` card, detail page): the image path must be exactly `/img/taskflow.png` and the file must exist in `public/img/` — a typo silently falls back to the placeholder icon. Pin: Task 2 verification opens all three pages.
- **Homepage shows the two newest (TaskFlow + Sage X3), not the two oldest:** `slice(0, 2)` → `slice(-2)` in `src/components/Projects.tsx`. Pin: Task 3 visual check of homepage.
- **Build/type errors from the new entry** (e.g. `type` value outside the union, missing required field): `npm run build` runs TypeScript checks. Pin: Task 3.
- **Screenshot is a usable image** (not an error page, login wall, or blank canvas): capture must show the logged-in TaskFlow dashboard. Pin: Task 1 verification (visual inspection of the captured PNG).
- **TaskFlow services actually up before capture** (backend compiles slowly on first run): wait on `http://localhost:8080/actuator/health` returning 200 and `http://localhost:3000` responding before screenshotting. Pin: Task 1.

---

### Task 1: Run TaskFlow and capture a screenshot

**Files:**
- Create: `public/img/taskflow.png` (in the portfolio repo)
- Scratch (outside repo): `C:\Users\Zayd\AppData\Local\Temp\opencode\TaskFlow` (clone)

**Interfaces:**
- Produces: `/img/taskflow.png` — referenced by Task 2's data entry (`image: "/img/taskflow.png"`).

- [ ] **Step 1: Clone TaskFlow**

```bash
git clone --depth 1 https://github.com/zaydkassimi/TaskFlow.git "C:\Users\Zayd\AppData\Local\Temp\opencode\TaskFlow"
```

Expected: clone succeeds; `backend/`, `frontend/`, `docker-compose.yml` present.

- [ ] **Step 2: Start PostgreSQL**

Run in the clone root: `docker compose up -d db`
Expected: container running; port 15432 listening (check: `docker compose ps` shows `db` running).

- [ ] **Step 3: Start the Spring Boot backend (background)**

Run in `backend/`: `.\mvnw.cmd spring-boot:run` (background; first run downloads dependencies — allow several minutes).
Expected: poll `http://localhost:8080/actuator/health` until it returns HTTP 200 (`{"status":"UP"}`).

- [ ] **Step 4: Start the Next.js frontend (background)**

Run in `frontend/`: `npm install` then `npm run dev` (background).
Expected: `http://localhost:3000` responds (any status; the app is up).

- [ ] **Step 5: Log in and capture the dashboard screenshot**

Using the chrome-devtools headless browser tools (locate via `search` in Code Mode):
1. Navigate to `http://localhost:3000`.
2. Log in with `admin@taskflow.local` / `Admin123!` (register if seeding didn't run).
3. Wait for the dashboard to render (project/task summary visible).
4. Set viewport to ~1440×900 and take a full-viewport screenshot.

Expected: PNG bytes of the **logged-in dashboard** (not the login page, not an error page).

- [ ] **Step 6: Save screenshot as `public/img/taskflow.png`**

Write the captured PNG (decode base64 if the tool returns it) to `C:\Users\Zayd\Documents\Believe in yourself\myownportfolio\public\img\taskflow.png`.
Expected: file exists, is a valid PNG (starts with `89 50 4E 47`), visually shows the TaskFlow dashboard — open/inspect it.

- [ ] **Step 7: Commit the screenshot**

```bash
git add public/img/taskflow.png
git commit -m "Add TaskFlow project screenshot"
```

---

### Task 2: Add the TaskFlow data entry

**Files:**
- Modify: `src/data/portfolio.ts` (append to `projects` array, after the Sage X3 entry)
- Modify: `public/sitemap.xml` (new `<url>` before `</urlset>`)

**Interfaces:**
- Consumes: `/img/taskflow.png` from Task 1.
- Produces: project with `slug: "taskflow"` — picked up automatically by `Projects.tsx`, `/projects/page.tsx`, and `/projects/[slug]/page.tsx`.

- [ ] **Step 1: Append this entry to the end of `projects` in `src/data/portfolio.ts`**

```ts
{
  title: "TaskFlow",
  slug: "taskflow",
  subtitle: "Collaborative project management platform",
  type: "Full-Stack",
  institution: "",
  year: "2026",
  description:
    "TaskFlow is a full-stack project management platform that helps teams organise projects, assign tasks, track progress across a Kanban board, and stay in sync through comments and an activity feed. It pairs a Spring Boot REST API with a modern Next.js front end and is designed around role-based access control. Key Features: JWT authentication with a rotating httpOnly refresh token and BCrypt password hashing, three-role access control (Admin, Manager, Member) enforced at controller and service layers, projects with lifecycle status and member lists, tasks moving through a four-stage workflow (TODO, IN_PROGRESS, IN_REVIEW, DONE) with priority, due dates, assignees and status/priority/assignee filtering, task comments, a per-project activity feed recording key events, a personal dashboard summarising projects and task counts, and a responsive Next.js 16 UI with authentication flows, project views, a Kanban board and admin pages. The schema is versioned with Flyway, and the backend is tested with JUnit 5, Mockito, MockMvc and Testcontainers.",
  highlights: ["Spring Boot", "Java 21", "Next.js 16", "TypeScript", "PostgreSQL", "JWT Auth", "Role-Based Access Control", "Kanban Board", "Full Stack"],
  stack: ["Java 21", "Spring Boot 4.1", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "PostgreSQL 17", "JWT", "Docker"],
  image: "/img/taskflow.png",
  github: "https://github.com/zaydkassimi/TaskFlow",
},
```

Expected: file still parses; entry sits after `sage-x3-intervention-manager`.

- [ ] **Step 2: Add sitemap entry in `public/sitemap.xml`**

Insert before `</urlset>`:

```xml
  <url>
    <loc>https://zaydkassimi.me/projects/taskflow</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
```

Expected: matches the existing per-project pattern exactly.

- [ ] **Step 3: Commit**

```bash
git add src/data/portfolio.ts public/sitemap.xml
git commit -m "Add TaskFlow project to portfolio"
```

---

### Task 3: Homepage newest-two + verification

**Files:**
- Modify: `src/components/Projects.tsx` (line with `projects.slice(0, 2)`)

**Interfaces:**
- Consumes: TaskFlow entry from Task 2.

- [ ] **Step 1: Change homepage featured slice**

In `src/components/Projects.tsx`, change:

```tsx
{projects.slice(0, 2).map((project, i) => (
```

to:

```tsx
{projects.slice(-2).map((project, i) => (
```

Expected: homepage featured cards become Sage X3 Intervention Manager + TaskFlow (the two newest).

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: exit 0, no TypeScript errors.

- [ ] **Step 3: Lint**

Run: `npm run lint`
Expected: exit 0 (no new warnings/errors from touched files).

- [ ] **Step 4: Visual verification (dev server + headless browser)**

Run `npm run dev`, then with chrome-devtools check:
1. Homepage `/#projects` → exactly two featured cards, **TaskFlow is one of them**, screenshot image renders (not the placeholder icon).
2. `/projects` → 12 cards, TaskFlow last, image renders.
3. `/projects/taskflow` → title "TaskFlow", GitHub link present, screenshot renders, no `demo` button.

Expected: all three pass.

- [ ] **Step 5: Commit**

```bash
git add src/components/Projects.tsx
git commit -m "Feature two newest projects on homepage"
```

- [ ] **Step 6: Cleanup (optional, after verification)**

Stop the TaskFlow dev servers and `docker compose down` in the temp clone. Leave the clone in temp (harmless) or delete it.
