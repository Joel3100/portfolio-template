# Broadcast Portfolio — Next.js Designer Portfolio Template

A dark, editorial portfolio template for graphic designers, motion designers,
and video editors. Built with Next.js (App Router), TypeScript, and Tailwind
CSS v4. No CMS, no database — content lives in one plain data file.

## Features

- Filterable project grid across 4 categories (Graphic Design, Infographic,
  Motion Graphics, Video Editing)
- Project modal with image/video gallery, keyboard navigation (Esc, ←, →)
- Homepage shows your 3 best projects; a dedicated `/work` page holds the
  full archive — keeps the homepage clean no matter how many projects you add
- Optional "Watch Intro" video card in the About section
- Contact form wired for Formspree (no backend needed)
- Fully responsive, dark theme with a single accent color you can change
  in one place

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customizing — start here

**`data/site.ts`** is the only file you need to touch to make this yours:

- `site` object — your name, role, location, contact info, social links
- `projects` array — one entry per project. Set `featured: true` on exactly
  3 projects to control what shows on the homepage; everything shows on
  `/work`. Set `isRealClient: true` to display a "Client Work" badge.
- `services`, `skillGroups`, `tools` — edit to match what you actually offer

**Your photo and project images** go in `public/`:
- `public/profile/avatar-placeholder.jpg` → replace with your own photo
  (keep the filename, or update `profilePhoto` in `data/site.ts`)
- `public/work/project-one/`, `project-two/`, etc. → replace `cover.jpg`
  in each folder with your own project image, and add more images/videos
  to a project's `gallery` array in `data/site.ts` as needed

**Optional intro video** — leave `introVideo: ""` in `data/site.ts` to hide
the video card entirely, or set it to a video path (e.g. `/profile/intro.mp4`)
and add a matching `public/profile/intro-poster.jpg` thumbnail.

## Colors & fonts

Design tokens live in `app/globals.css`:

```css
:root {
  --ink: #0b0c0e;    /* background */
  --paper: #f5f3ee;  /* text */
  --signal: #ff4b2b; /* accent — change this one value to re-theme everything */
}
```

Fonts are set in the same file under `@theme inline` using system font
stacks (no external font loading, so it builds anywhere with zero
dependencies). Swap in `next/font/google` there if you want a specific
typeface — see the Next.js font docs.

## Contact form

The form in `components/Contact.tsx` posts to Formspree. Sign up free at
formspree.io, grab your form ID, and replace `YOUR_FORM_ID` in that file.

## Deploying

Works out of the box on Vercel (recommended — built by the Next.js team)
or Netlify. Push to GitHub, import the repo, done. If your repo root
contains this project directly (not nested in a subfolder), no extra
configuration is needed.

## Project structure

```
app/
  page.tsx           → homepage
  work/page.tsx      → full project archive page
  layout.tsx         → fonts, metadata
components/
  Hero, About, Skills, Services, Work, WorkGrid,
  ProjectCard, ProjectModal, Contact, Footer, Nav
data/
  site.ts            → all editable content lives here
public/
  profile/           → your photo + optional intro video
  work/               → project images/videos, one folder per project
```
