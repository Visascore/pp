# Portfolio OS

A product design portfolio built to look and feel like a booted-up computer
from the early 90s — desktop icons, draggable windows, a boot sequence, a CRT
frame. Everything on screen (case studies, images, sections) is editable from
a password-protected `/admin` panel, so you never touch code to publish new
work.

- **Frontend:** Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Backend:** Supabase (Postgres database, Auth, Storage for images)
- **Hosting:** Vercel

---

## 1. Create the Supabase project

1. Go to [supabase.com](https://supabase.com) → New project. Pick any name/region.
2. Once it's ready, open **SQL Editor → New query**, paste in the contents of
   [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates:
   - `case_studies` and `sections` tables
   - Row Level Security policies (public can read published work, only
     signed-in users can write)
   - A public `media` storage bucket for images
   - One seeded "Welcome.app" case study so the desktop isn't empty
3. Go to **Authentication → Users → Add user** and create yourself an admin
   account (email + password). This is the login you'll use at `/admin`.
   You don't need public sign-ups — this app only ever checks "is someone
   logged in," so one user is enough.
4. Go to **Project Settings → API** and copy:
   - `Project URL`
   - `anon public` key

## 2. Run it locally

```bash
cp .env.example .env.local
# paste your Project URL and anon key into .env.local

npm install
npm run dev
```

Visit `http://localhost:3000` for the desktop, and
`http://localhost:3000/admin` to log in and manage content.

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Portfolio OS"
gh repo create portfolio-os --source=. --public --push
# or: create a repo on github.com, then
# git remote add origin <your-repo-url>
# git push -u origin main
```

## 4. Deploy to Vercel

1. [vercel.com/new](https://vercel.com/new) → import the GitHub repo.
2. Add the two environment variables (same values as `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy. That's it — no build step config needed, Next.js is auto-detected.
4. In Supabase → **Authentication → URL Configuration**, add your Vercel
   domain to the Redirect URLs / Site URL so auth cookies behave correctly in
   production.

Every time you push to `main`, Vercel redeploys automatically.

---

## How the content model works

- **Case study** — a window on the desktop. Has a title, subtitle, role,
  year, tags, an icon, a cover image, and a `published` toggle. Unpublished
  case studies are drafts — only visible in `/admin`.
- **Section** — a block inside a case study, added and reordered from the
  edit screen. Five types:
  - `text` — heading + body copy
  - `image` — one image with a caption
  - `gallery` — a grid of images with captions
  - `quote` — a pull quote with attribution
  - `stats` — a row of number/label pairs
- Every case study also gets a clean, shareable page at `/work/<slug>` (good
  for sending a direct link or posting on socials) in addition to its window
  on the desktop.

## Where to edit the fixed content

Two things aren't in the database on purpose, since they rarely change:
"About Me" and "Contact" windows. Edit their copy directly in
`components/desktop/Desktop.tsx`. The owner name shown in the top menu bar
lives in the same file (`OWNER_NAME`).

## Project structure

```
app/
  page.tsx                  desktop (server component, fetches published work)
  work/[slug]/page.tsx       shareable case study page (SEO/OG friendly)
  admin/
    login/page.tsx           sign in
    page.tsx                 list case studies, add/delete
    case-studies/[id]/page.tsx   edit details + sections
    actions.ts                server actions (all writes go through here)
components/
  desktop/                   window manager, boot screen, menu bar, icons
  admin/                     section editors, image uploader
lib/
  supabase/                  browser/server/middleware clients
  types.ts                   shared TypeScript types
supabase/
  schema.sql                 run once in the Supabase SQL editor
```

## Notes

- Images upload straight from the browser to Supabase Storage — no server
  upload route needed.
- `middleware.ts` protects everything under `/admin` and bounces signed-out
  visitors to `/admin/login`.
- The boot sequence plays once per browser session (stored in
  `sessionStorage`), not on every page view.
