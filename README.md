# Goodluck — Portfolio

A single-page portfolio site built with React, Vite and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static site to the `dist/` folder, ready to deploy anywhere
(Vercel, Netlify, GitHub Pages, S3 + CloudFront, etc).

## Before you publish

Open `src/Portfolio.jsx` and update:

- **Email** — search for `your.email@example.com` (appears twice)
- **Social links** — the GitHub / LinkedIn / Upwork icons near the bottom
  currently link to `#`
- **Résumé link** — no download button yet; add one if you want it
- **Photo** — the hero currently uses a "GL" monogram instead of a headshot

## Deploying

The fastest path is Vercel or Netlify:

1. Push this folder to a GitHub repo
2. Import it on vercel.com or netlify.com
3. Build command: `npm run build`, output directory: `dist`
