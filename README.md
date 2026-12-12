# Maria Meads Art · portfolio

A one-page site: paintings, soul portraits, wearable art, prints and a commission form.
Built with Next.js and exported as plain files, so any web host can serve it.

- `content/site.ts` holds all the text, works and links
- `public/art/` holds the pictures (JPG, about 1280 px wide)
- `app/page.tsx` is the page, `components/` its parts
- The canvas at the top that visitors paint is `components/paint-scene.tsx`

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
