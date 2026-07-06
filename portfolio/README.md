# Medini Budhalakoti — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize

- **Content** — `data/projects.ts` and `data/timeline.ts` hold all project and timeline copy.
- **Profile photo** — drop an image at `public/images/profile.jpg`.
- **Project demos** — drop `demo.mp4` files at the paths referenced in `data/projects.ts`
  (`public/videos/cleanslate-demo.mp4`, `public/videos/freshness-demo.mp4`). Until a real file
  exists, each card shows a placeholder automatically.
- **Architecture diagrams** — drop images at `public/images/<project-id>-architecture.png`.
- **Resume** — add `public/resume.pdf`.
- **Social links** — update the URLs in `components/Contact.tsx` and `components/Footer.tsx`.
- **Colors / type** — all design tokens live in `tailwind.config.ts` and `app/globals.css`.

## Build

```bash
npm run build
npm run start
```
