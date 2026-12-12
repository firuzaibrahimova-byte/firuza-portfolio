# Firuza Ibrahimova · Product Design Journal

Portfolio site built with **Next.js 15 (App Router) + TypeScript**, exported as a static site.
The design is a scrapbook journal: a lavender cover opens into spreads you turn with the page corners,
the bookmark tabs, the arrow keys, or the prev / next buttons on mobile.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # outputs a static site to /out
npm start          # serves /out locally to preview the production build
```

## Deploy

### Vercel (recommended)
1. Push this folder to a GitHub repository.
2. On vercel.com: **Add New → Project → Import** the repo. Vercel detects Next.js; keep the defaults and click **Deploy**.
3. Optional: in **Settings → Environment Variables** add `NEXT_PUBLIC_SITE_URL` with your final domain (for example `https://firuza.design`) so link previews on LinkedIn and X use the right URL. Redeploy after adding it.

### Netlify
- **With GitHub:** Add new site → Import from Git → pick the repo. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`out`).
- **Without GitHub:** run `npm run build` locally, then drag the `out` folder onto app.netlify.com/drop.

### Custom domain
Both Vercel and Netlify let you add a domain under the project's **Domains** settings and give you the DNS records to add at your registrar.

## Where to edit

| What | File |
|---|---|
| All page content (every spread, left and right page) | `content/spreads.tsx` |
| Page order and which tab each page belongs to | `views` and `tabOf` at the bottom of `content/spreads.tsx` |
| Header, cover, tabs, navigation logic | `components/Journal.tsx` |
| Cover artwork and the decorations around the book | `components/decor.tsx` |
| Styles, colours, mobile layout | `app/globals.css` |
| Title, description, social preview | `app/layout.tsx`, `public/og.jpg` |
| Images | `public/img/` |
| Email used by the "Copy email" button | `components/CopyEmail.tsx` |

Each page has its own link, for example `/#crm`, `/#about` or `/#community`, so you can send a recruiter straight to one case study.

## Notes

- Fonts (Instrument Serif, DM Sans, Caveat) are self-hosted through `@fontsource`, so the site makes no requests to Google.
- Dependency versions are pinned exactly in `package.json`.
- Screens in the case studies link to the Google Doc. Set that doc to **Anyone with the link → Viewer** so visitors can open it.
