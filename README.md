# Maria Meads Art · portfolio

A one-page site: paintings, soul portraits, wearable art, prints and a commission form.
Built with Next.js and exported as plain files, so any web host can serve it.

- `content/site.ts` holds all the text, works and links
- `public/art/` holds the pictures (JPG, about 1280 px wide)
- `app/page.tsx` is the page, `components/` its parts
- The canvas at the top that visitors paint is `components/paint-scene.tsx`
- Maria's logo is `public/brand/logo-original.jpg`. The site uses `public/brand/logo-light.png`, a light
  version for the dark page, and `app/icon.png` / `app/apple-icon.png` for browser tabs and phone home screens

## Put it online

Connect the GitHub repository to Netlify (it reads `netlify.toml`) or import it in Vercel (it
detects Next.js). Both build by themselves, and this site needs no environment variables.
To build by hand: `npm install`, then `npm run build`, then upload the `out` folder.
To see it on your computer while you edit: `npm run dev`.

## Add a painting

1. Put the picture in `public/art/`, for example `new-moon.jpg`.
2. In `content/site.ts`, copy one block inside `WORKS`, and change `slug`, `title`, `image`,
   `statement` and `aspect` (width divided by height of the picture).

The commission form has no server. It opens a WhatsApp chat with Maria (`ARTIST.whatsapp`) with
the visitor's message already typed. If `ARTIST.whatsapp` is empty it opens an email when
`ARTIST.email` is filled in, and otherwise copies the message and opens an Instagram chat.

## Soul portrait questions

The page `/your-soul-portrait` is hidden: nothing on the site links to it, search engines are asked
not to list it, and it is not in the sitemap. Maria sends the link on WhatsApp to people who ask
about a soul portrait (the "Ask about a soul portrait" buttons open that WhatsApp question).

- Add `?for=` and a first name to greet them: `mariameadsart.com/your-soul-portrait?for=Anna`
- The questions, and the words and colours people can tap, are `SOUL_QUESTIONS` in `content/site.ts`
- Answers are saved in the visitor's own browser as they go, and nowhere else
- At the end, WhatsApp opens with all the answers in one message to Maria; they press send

WhatsApp links use `api.whatsapp.com/send`, not `wa.me`: the `wa.me` redirect garbles emoji.
