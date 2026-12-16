# Holy Dream Academy — School Website

Website for **Holy Dream Academy** (হলি ড্রিম একাডেমি), Chhengarchar Bazar, Matlab Uttar, Chandpur —
[facebook.com/TheHolyDreamAcademy](https://www.facebook.com/TheHolyDreamAcademy).

The design is a faithful recreation of the [mahaadschool.com](https://mahaadschool.com/) template, built with
**Next.js 16 (App Router, Cache Components)**, **TypeScript**, **Tailwind CSS 3**,
**Neon PostgreSQL** and **Drizzle ORM**, plus a secure admin dashboard.

All text, images and documents are stored in this repository so you can replace them
with your own school's content.

---

## Quick start

```bash
npm install
cp .env.example .env.local        # then fill in the values (see below)
npm run db:migrate                # create the tables in Neon
npm run db:seed                   # admin account + notices + gallery + popup
npm run dev                       # http://localhost:3000
```

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon connection string (pooled). |
| `AUTH_SECRET` | Random string (32+ chars) used to sign admin sessions. |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First admin account, created by `npm run db:seed`. |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site (canonical URLs, sitemap, robots). |

**Admin dashboard:** open `/login` (or the **Staff Login** button in the top bar) and sign in with
`ADMIN_EMAIL` / `ADMIN_PASSWORD`. Change the password afterwards under **My Profile**.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Develop, build and run in production. |
| `npm run lint`, `npm run typecheck` | ESLint and TypeScript checks. |
| `npm run db:generate` | Create a SQL migration after editing `src/db/schema.ts`. |
| `npm run db:migrate` | Apply migrations in `/drizzle` to the database. |
| `npm run db:seed` | Insert the initial admin, notices, gallery photos and announcement (safe to re-run). |
| `npm run db:studio` | Browse the database with Drizzle Studio. |

---

## What's included

**Public website** (every page of the reference site)

- Home: hero slider (autoplay, swipe, keyboard), quick links, welcome, latest notices,
  programmes, values, approach, facilities, gallery preview, call-to-action, lazy Google map
- About, CEO's message, Principal's message
- Facilities (index + 6 detail pages)
- Admission: overview, PG–KG, Class I–V, Class VI–X, information, rules (printable), transfer
  procedure, prospectus (printable), **online admission form**
- Campus: book list (printable), list of holidays and academic calendar — both with A4 print views
  and downloadable PDFs; day counts, totals and working days are calculated automatically
- Administration: overview + 6 staff lists
- Photo gallery with category filter, "show more" and lightbox
- **Notice board** (search, category filter, pagination) and notice detail pages with PDF preview/download
- Contact page with **contact form** and map
- Terms, Privacy, Cookie and Refund policies
- Header with dropdown menus, sticky nav, mobile drawer, scrolling notice ticker,
  announcement popup, visitor counter, SEO metadata, JSON-LD, sitemap, robots, web manifest

**Admin dashboard** (`/dashboard`, protected)

- **Notices** — create, edit, delete, publish/unpublish (drafts), pin to top, category, date,
  cover image and **PDF attachment** (paths to files in `/public`)
- **Announcements** — the popup shown to visitors (schedule, frequency, home/all pages, buttons)
- **Photo gallery** — add/edit/hide/delete photos and categories
- **Admission applications** and **contact messages** submitted from the website
- Website traffic counters, profile & password change, light/dark theme

Security: bcrypt password hashes, signed HTTP-only session cookie, server-side session check in
every dashboard page and server action (plus an optimistic check in `src/proxy.ts`), arithmetic
captcha and rate limiting on sign-in, honeypot + rate limiting + Zod validation on public forms.

---

## Replacing the content with your school's

Almost everything visitors see is in **`src/content/`** — plain TypeScript objects you can edit:

| File | Controls |
| --- | --- |
| `site.ts` | School name, tagline, logo path, phone, email, address, calling time, Google Map, social links, app-store links, SEO keywords, current session year |
| `navigation.ts` | Header menu, dropdowns, footer link columns, legal links |
| `images.ts` | Banner image of every inner page, CTA background |
| `home.ts` | Hero slides, quick links, welcome text, values, approach cards, section headings |
| `about.ts` | About page text, mission/vision/values, CEO/Chairman and Principal messages + photos |
| `facilities.ts` | Facility pages (text, highlights, image, icon) |
| `admission.ts` | Levels, age guidelines, subjects, admission steps, documents, rules, transfer, prospectus |
| `campus.ts` | Book lists, holidays, academic calendar events, downloadable PDFs |
| `staff.ts` | Board, management, teachers and support staff (name, designation, photo) |
| `legal.ts` | Terms, privacy, cookie and refund policies |

**Database-driven content** (edit in the dashboard): notices, gallery photos, announcement popup.

### Images, PDFs and other files

There is **no upload feature** by design — files live in `/public` and the database stores their paths.

```
public/
├── logos/                 # logo + app icons (also replace src/app/favicon.ico, icon.png, apple-icon.png)
├── images/
│   ├── hero/              # home slider
│   ├── school/            # general school photos (banners, cards, gallery)
│   └── facilities/        # facility photos
└── documents/
    ├── notices/           # PDF attachments for notices
    ├── holidays-2027.pdf
    └── academic-calendar-2027.pdf
```

To add a notice PDF: copy the file into `public/documents/notices/`, then in the dashboard enter its
path (e.g. `/documents/notices/exam-routine.pdf`) — the field suggests every file it finds.
The same applies to images (`/images/...`).

> **Deploying:** files in `/public` are part of the build. After adding new images or PDFs,
> commit them and redeploy so they are available on the live site.

### Still to replace (not available on the Facebook page)

School details, logo, contacts, branches, classes and the Session 2027 admission dates come from the
school's Facebook page. These items are **still template content** and should be replaced:

- **Photos** — every photo in `public/images/hero`, `public/images/school` and `public/images/facilities`
  (and the gallery entries in the database) shows the *template school's* students. Replace them with
  Holy Dream photos (keep the same file names, or update the paths).
- **Chairman / Principal** — names, photos and messages in `src/content/about.ts` are placeholders.
- **Staff lists** — empty in `src/content/staff.ts` (pages show "This list is being updated").
- **Office hours** (`callingTime` in `src/content/site.ts`), facilities, rules, book lists, holiday
  list / academic calendar events, and the sample notices — check and adjust for your school.

---

## Project structure

```
src/
├── app/
│   ├── (site)/        # public website (header, ticker, footer, popup)
│   ├── (print)/       # A4 print views (holidays, academic calendar)
│   ├── (admin)/       # /login and /dashboard
│   ├── actions/       # server actions (public forms, auth, admin CRUD)
│   ├── api/           # announcements feed, visitor counter
│   └── sitemap.ts, robots.ts, manifest.ts, layout.tsx, not-found.tsx
├── components/        # layout, ui primitives, forms, admin UI
├── content/           # ← editable school content
├── db/                # Drizzle schema, client, seed data
├── lib/               # data access (cached), auth, validation, calendar maths, utils
└── proxy.ts           # optimistic dashboard auth check
drizzle/               # SQL migrations
scripts/seed.ts        # database seeding
```

Public pages are prerendered and cached; notice/gallery/announcement queries are tagged and
refreshed instantly when you save in the dashboard (`updateTag`).

## Troubleshooting

- **Dev page keeps reloading ("HMR hash mismatch")** — stop the dev server, delete `.next/dev`, start again.
- **"DATABASE_URL is not set"** — create `.env.local` from `.env.example`.
- **Can't sign in after many attempts** — sign-in is rate limited (8 attempts / 15 minutes per IP).
