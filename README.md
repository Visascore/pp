# Portfolio OS

A product design portfolio built to look and feel like a booted-up computer
from the early 90s — desktop icons, draggable windows, a boot sequence, a
CRT frame. No database, no accounts, no setup — content lives in one file
you edit directly and redeploy.

- **Frontend:** Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Content:** a single local data file (`lib/data.ts`) — no backend
- **Hosting:** Vercel

---

## Run it locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Portfolio OS"
gh repo create portfolio-os --source=. --public --push
# or: create a repo on github.com, then
# git remote add origin <your-repo-url>
# git push -u origin main
```

## Deploy to Vercel

1. [vercel.com/new](https://vercel.com/new) → import the GitHub repo.
2. Deploy. No environment variables needed, no build config — Next.js is
   auto-detected.

Every push to `main` redeploys automatically.

---

## How to add or edit case studies

Everything lives in **`lib/data.ts`**. Open it, copy one of the objects in
the `caseStudies` array, give it a unique `slug`, and fill in the fields.

```ts
{
  id: "my-project",           // unique, can match the slug
  slug: "my-project",         // used in the URL: /work/my-project
  title: "Project Name",
  subtitle: "One-line description",
  role: "Product Designer",
  year: "2026",
  tags: ["Fintech", "Mobile"],
  icon: "folder",              // folder | info | mail | star | disk | doc
  cover_image: "https://...",  // or null
  published: true,             // false = hidden from the live site
  order_index: 1,               // controls desktop icon order
  created_at: "",
  sections: [
    {
      id: "my-project-1",
      case_study_id: "my-project",
      type: "text",
      order_index: 0,
      created_at: "",
      content: { heading: "The problem", body: "..." },
    },
  ],
}
```

**Section types** — set `type` and shape `content` accordingly:

| type      | content shape                                      |
|-----------|-----------------------------------------------------|
| `text`    | `{ heading?, body }`                                 |
| `image`   | `{ url, caption? }`                                  |
| `gallery` | `{ urls: [{ url, caption? }] }`                      |
| `quote`   | `{ quote, attribution? }`                            |
| `stats`   | `{ stats: [{ label, value }] }`                      |

Images: host them anywhere (Imgur, Cloudinary, GitHub, your own CDN) and
paste the URL into `url` / `cover_image`. Save the file, commit, push —
Vercel redeploys with the new content in ~30 seconds.

## Where the fixed content lives

"About Me" and "Contact" aren't in the data file since they rarely change —
edit their copy directly in `components/desktop/Desktop.tsx`. The name shown
in the top menu bar is the `OWNER_NAME` constant in the same file.

## Project structure

```
app/
  page.tsx                    desktop (reads lib/data.ts)
  work/[slug]/page.tsx         shareable case study page (SEO/OG friendly)
components/
  desktop/                     window manager, boot screen, menu bar, icons
lib/
  data.ts                      ← all your content goes here
  types.ts                     shared TypeScript types
```

## Notes

- The boot sequence plays once per browser session (`sessionStorage`), not
  on every page view.
- This version has no admin panel or login — content changes go through
  `lib/data.ts` and a git push. If you'd rather manage content from a
  browser instead of code, the earlier Supabase-backed version (with a
  password-protected `/admin`, image uploads, and a real database) can be
  brought back — just say the word.
