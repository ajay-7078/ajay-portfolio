# Ajay Kumar — Portfolio

A React + Vite portfolio built from Ajay Kumar's resume, in the same warm
cream/gold, serif+sans editorial design as the reference site.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy

Works out of the box on Vercel or Netlify:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Edit your content

All resume/portfolio content lives in one file: `src/data.js`
(name, tagline, skills, projects, experience, education, socials).

## Notes / things to fill in

- `projects` in `src/data.js` — the **Visualytics** live URL is a placeholder (`#`).
  Add the real deployed link when you have it.
- `profile.socials` only has GitHub right now. Add a LinkedIn link if you have one.
- Project cards use a styled placeholder panel instead of real screenshots.
  Drop screenshots into `src/assets/` and swap them in `Projects.jsx` for a
  more polished look.
- The "Resume" button in the navbar links to `/Ajay-Kumar-Resume.pdf`
  (your uploaded resume, copied into `public/`).
