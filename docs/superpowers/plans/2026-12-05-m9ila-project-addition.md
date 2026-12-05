# M9ila Project Addition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Add M9ila (https://github.com/zaydkassimi/M9ILA) as a new Full-Stack project card in the portfolio, with a real screenshot of the running site.

**Architecture:** One new entry appended to the `projects` array in `src/data/portfolio.ts` (the single source of truth consumed by the homepage, `/projects` list, and `/projects/[slug]` detail page). The screenshot is produced by cloning M9ila, running it locally (Docker Postgres + seeded Next.js app), capturing the public landing page with headless Chrome, and saving it to `public/img/m9ila.png`. No homepage change is needed — the `slice(-2)` switch from the TaskFlow work already features the two newest entries, so appending M9ila makes M9ila + TaskFlow the featured pair.

**Tech Stack:** Next.js 16 / React 19 / TypeScript / Tailwind (portfolio); Next.js 14 / TypeScript / Prisma / PostgreSQL / NextAuth (M9ila, for screenshot only); chrome-devtools headless browser for capture.

**Spec:** `docs/superpowers/specs/2026-12-05-m9ila-project-addition-design.md`

## Global Constraints

- The portfolio repo has **no test suite**; verification is `npm run build` and `npm run lint` plus visual checks (see Review Focus).
- `Project` interface (in `src/data/portfolio.ts`): `title, slug, subtitle, type: "Front-End" | "Full-Stack" | "Back-End" | "Mobile", institution, year, description, highlights: string[], stack: string[], image?, github?, demo?`.
- Array order stays chronological (oldest → newest): M9ila goes **last** (after TaskFlow).
- Images live in `public/img/` and are referenced as `/img/<file>`.
- **No `demo` field** — the design doc planned `https://m9ila.vercel.app`, but that deployment returns 404 (verified). A dead demo link is worse than none; deviation recorded in the spec's Amendments section (`docs/superpowers/specs/2026-12-05-m9ila-project-addition-design.md`).
- Do not modify any existing project entry.
- M9ila local admin (seeded): `admin@m9ila.com` / `M9ilaAdmin123!`.
- Temp working dir for the M9ila clone: `C:\Users\Zayd\AppData\Local\Temp\opencode\M9ILA` (already-approved temp location).
- Docker Postgres container `m9ila-db` on host port **15433** (TaskFlow used 15432).

## Review Focus

- **Screenshot renders on all three surfaces** (homepage card, `/projects` card, detail page): the image path must be exactly `/img/m9ila.png` and the file must exist in `public/img/` — a typo silently falls back to the placeholder icon. Pin: Task 3 verification opens all three pages.
- **Homepage shows the two newest (M9ila + TaskFlow)** via existing `slice(-2)`: no code change, but verify visually. Pin: Task 3.
- **Build/type errors from the new entry** (e.g. `type` value outside the union, missing required field): `npm run build` runs TypeScript checks. Pin: Task 3.
- **Screenshot is a usable image** (not an error page, login wall, or blank canvas): capture must show the M9ila public landing page with branding/menu visible. Pin: Task 1 verification (visual inspection of the captured PNG).
- **Services actually up before capture**: wait on `http://localhost:3000` responding before screenshotting (seed must have completed — settings/products in DB). Pin: Task 1.

---

### Task 1: Run M9ila and capture a screenshot

**Files:**
- Create: `public/img/m9ila.png` (in the portfolio repo)
- Scratch (outside repo): `C:\Users\Zayd\AppData\Local\Temp\opencode\M9ILA` (clone)

**Interfaces:**
- Produces: `/img/m9ila.png` — referenced by Task 2's data entry (`image: "/img/m9ila.png"`).

- [x] **Step 1: Clone M9ila**

```bash
git clone --depth 1 https://github.com/zaydkassimi/M9ILA.git "C:\Users\Zayd\AppData\Local\Temp\opencode\M9ILA"
```

Expected: clone succeeds; `prisma/`, `src/`, `public/` present.

- [x] **Step 2: Start PostgreSQL**

```bash
docker run -d --name m9ila-db -e POSTGRES_USER=m9ila -e POSTGRES_PASSWORD=m9ila -e POSTGRES_DB=m9ila -p 15433:5432 postgres:17-alpine
```

Expected: container `m9ila-db` running; port 15433 listening.

- [x] **Step 3: Install dependencies**

Run in the clone root: `npm install` (background; Prisma postinstall generates the client).
Expected: exit 0; `node_modules/@prisma/client` generated.

- [x] **Step 4: Configure `.env` and set up the database**

Create `.env` from `.env.example` with: `DATABASE_URL` pointing at `localhost:15433/m9ila`, a generated `NEXTAUTH_SECRET`, `NEXTAUTH_URL=http://localhost:3000`, and `SEED_ADMIN_PASSWORD=M9ilaAdmin123!` (known password for login). Then:

```bash
npm run db:push
npm run db:seed
```

Expected: schema in sync; seed prints `DEFAULT ADMIN PASSWORD: M9ilaAdmin123!` and `Seed completed successfully` (6 categories, 22 products, settings seeded).

- [x] **Step 5: Start the Next.js dev server (background)**

Run in the clone root: `npm run dev` (background).
Expected: `http://localhost:3000` responds (any status; the app is up).

- [x] **Step 6: Capture the landing page screenshot**

Using the chrome-devtools headless browser tools:
1. Navigate to `http://localhost:3000`.
2. Wait for the landing page to render (hero, menu, branding visible).
3. Set viewport to ~1440×900 (exactly 16:10, matches card aspect) and take a full-viewport screenshot.

Expected: PNG bytes of the **public landing page** (not a login page, not an error page).

- [x] **Step 7: Save screenshot as `public/img/m9ila.png`**

Write the captured PNG to `C:\Users\Zayd\Documents\Believe in yourself\myownportfolio\public\img\m9ila.png`.
Expected: file exists, is a valid PNG (starts with `89 50 4E 47`), visually shows the M9ila site — open/inspect it.

- [x] **Step 8: Commit the screenshot**

```bash
git add public/img/m9ila.png
git commit -m "Add M9ila project screenshot"
```

---

### Task 2: Add the M9ila data entry

**Files:**
- Modify: `src/data/portfolio.ts` (append to `projects` array, after the TaskFlow entry)
- Modify: `public/sitemap.xml` (new `<url>` before `</urlset>`)

**Interfaces:**
- Consumes: `/img/m9ila.png` from Task 1.
- Produces: project with `slug: "m9ila"` — picked up automatically by `Projects.tsx`, `/projects/page.tsx`, and `/projects/[slug]/page.tsx`.

- [x] **Step 1: Append this entry to the end of `projects` in `src/data/portfolio.ts`**

```ts
{
  title: "M9ila",
  slug: "m9ila",
  subtitle: "Bilingual restaurant website & admin dashboard",
  type: "Full-Stack",
  institution: "",
  year: "2026",
  description:
    "M9ila is a bilingual (French/Arabic) restaurant website and admin dashboard for a fast food restaurant in Casablanca, Morocco. The public site features a responsive landing page with hero, menu, about, delivery, gallery, testimonials and contact sections, full RTL layout support, an AI-powered chatbot for customer questions, online ordering with cart and checkout, and SEO optimization. The admin dashboard manages products, categories, orders, contacts, settings and admin users, backed by security hardening with rate limiting, brute-force lockout, CSP and HSTS headers, and CSRF protection.",
  highlights: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth", "Bilingual FR/AR", "RTL", "AI Chatbot", "Admin Dashboard"],
  stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Prisma", "PostgreSQL", "NextAuth.js", "Zod", "Nodemailer"],
  image: "/img/m9ila.png",
  github: "https://github.com/zaydkassimi/M9ILA",
},
```

Expected: file still parses; entry sits after `taskflow`. **No `demo` field** (deployment is dead — see Global Constraints).

- [x] **Step 2: Add sitemap entry in `public/sitemap.xml`**

Insert before `</urlset>`:

```xml
  <url>
    <loc>https://zaydkassimi.me/projects/m9ila</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
```

Expected: matches the existing per-project pattern exactly.

- [x] **Step 3: Commit**

```bash
git add src/data/portfolio.ts public/sitemap.xml
git commit -m "Add M9ila project to portfolio"
```

---

### Task 3: Verification

**Files:** none modified (verification only).

**Interfaces:**
- Consumes: M9ila entry from Task 2.

- [x] **Step 1: Build**

Run: `npm run build`
Expected: exit 0, no TypeScript errors; 14 project detail pages pre-rendered (13 existing + m9ila).

- [x] **Step 2: Lint**

Run: `npm run lint`
Expected: exit 0 (no new warnings/errors from touched files; the pre-existing `Experience.tsx` warning may remain).

- [x] **Step 3: Visual verification (dev server + headless browser)**

With chrome-devtools check:
1. Homepage `/#projects` → exactly two featured cards, **M9ila is one of them**, screenshot image renders (not the placeholder icon).
2. `/projects` → 14 cards, M9ila last, image renders.
3. `/projects/m9ila` → title "M9ila", GitHub link present, screenshot renders, **no `demo` button** (dead deployment).

Expected: all three pass.

- [x] **Step 4: Commit the docs (design + plan)**

```bash
git add docs/
git commit -m "Add design doc and implementation plan for M9ila addition"
```

- [x] **Step 5: Whole-branch review + push**

Fresh-context code review of the full diff; then `git push origin main` (user's standing preference from the TaskFlow round).

- [x] **Step 6: Cleanup (after verification)**

Stop the M9ila dev server, `docker rm -f m9ila-db`. Leave the clone in temp (harmless) or delete it.
