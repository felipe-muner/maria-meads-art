# Maria Meads Art: notes for AI assistants

This is Maria Meads' portfolio, live at https://mariameadsart.com. Maria makes changes through
ChatGPT (Codex). **Every merge to `main` goes live on the real site in about a minute** (Vercel).
Maria is an artist, not a developer: keep changes small and explain them in plain words.

## Where things are

- **All the words and the list of works:** `content/site.ts`. The comments in it explain each part.
  Prefer changing content there over editing components.
- **Pictures:** `public/art/` (paintings), `public/art/soul/` (soul portraits), `public/art/wear/`
  (wearable art). Logo: `public/brand/`, `app/icon.png`, `app/apple-icon.png`.
- **Home page layout:** `app/page.tsx`, with pieces in `components/`.
- **Soul portrait question pages:** `/your-soul-portrait`, `/your-soul-portrait/gift`,
  `/your-soul-portrait/couple`. Their questions are `SOUL_QUESTIONS`, `GIFT_QUESTIONS` and
  `COUPLE_QUESTIONS` in `content/site.ts`.

## Rules

- **Logo:** never change, recolour or replace the logo files unless Maria asks for exactly that.
- **Her words:** when Maria gives text, use it exactly as written (spelling, punctuation, emoji).
- **The question pages stay hidden:** keep them `noindex`, out of `app/sitemap.ts` and unlinked
  from the home page. Maria sends the links to customers herself on WhatsApp.
- **WhatsApp links** use `https://api.whatsapp.com/send?phone=…&text=…`, never `wa.me` (it breaks
  emoji). The number is `ARTIST.whatsapp`.
- **Adding a work:** copy a block inside `WORKS` and change `slug` (unique, no spaces), `title`,
  `series`, `medium`, `image`, `statement` and `aspect` (picture width ÷ height). Optional:
  `etsy` (listing link), `size`, `year`, `status`, and `photos` (extra photos shown when the work
  is opened). Works marked `// Working title` have a placeholder name: when Maria gives the real
  name, change `title` and delete that comment.
- **Adding a picture:** save it as a JPEG with the longest side at most 1600 px and under about
  600 KB. Never commit phone originals of several MB.
- **No server code:** the site is a static export (`output: "export"`, unoptimized images). No API
  routes, no environment variables, no secrets.
- **TypeScript:** no `any`, no `as` casts.
- **No new dependencies** unless Maria asks for something that truly needs one.
- **Before committing, run `npm run build` and make sure it passes.** If the build fails, fix it
  or leave the change out: do not commit a broken site.
- One request, one focused change. In the pull request, say in plain words what changed on the site.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
