# Matchme. — Landing Page

The marketing/waitlist landing page for **Matchme.**, a career-upskilling concept:
pick a path (Tech, Business, or Finance), get an AI-generated or curated course, learn by
building projects with mentorship, and get matched to jobs. This repo currently contains
only the front-end landing page in `frontend/` — there is no backend, account system, or
course platform behind it yet, and the waitlist form does not submit anywhere.

## Overview

A single-page React + TypeScript app (Vite, React Router, Tailwind CSS) with one real
route: the homepage, composed of a hero, a services grid, a "how it works" process
section, and a waitlist call-to-action, wrapped in a navbar/footer layout. Unknown paths
render a NotFound page. All copy, imagery, and numbers on the page are hard-coded in the
components — including the hero's waitlist/company counts, which are marketing copy in
the source, not live figures.

## What's on the page (verified in code)

- **Navbar** — brand, links, and a mobile menu toggle; a waitlist banner component
  (`WaitlistBanner`) exists in the tree
- **Hero** — "Stop Applying, Start Upskilling then get hired!" headline, Get Started /
  Learn More buttons (no handlers/routes attached), hero imagery from `frontend/public/`
- **Services** — four cards: AI-Powered Learning, Real Mentorship, Hands-on Projects,
  Job Matching
- **How It Works** — five-step process: Sign Up & Join → Pick a Career Path → AI Creates
  Your Course → Put in the Work → Get Hired
- **Join Waitlist** — email input + submit button; the form has no submit handler, so
  entering an email currently does nothing
- **Footer** and a catch-all **NotFound** page

## How it fits together

```mermaid
flowchart TD
    Main["frontend/src/main.tsx"] --> App["App.tsx - createBrowserRouter"]
    App --> Layout["AppLayout - Navbar + Outlet + Footer"]
    Layout --> Home["Homepage"]
    Layout --> NF["* NotFound"]
    Home --> Hero["Hero"]
    Home --> Services["Services"]
    Home --> How["HowItWorks"]
    Home --> Waitlist["JoinWaitlist - form, no backend"]
    Public["frontend/public - hero/stat images"] --> Hero
```

## Tech stack

- React 19 + TypeScript, Vite (rolldown-vite) via `frontend/package.json`
- React Router 7 (data router: `createBrowserRouter` / `RouterProvider`)
- Tailwind CSS 4 (via `@tailwindcss/vite`), Lucide React icons
- ESLint 9 with TypeScript ESLint

## Project structure

```text
frontend/
  index.html               Vite entry page
  public/                  Hero and illustration images
  src/
    main.tsx               Entry point
    App.tsx                Router definition
    pages/Homepage.tsx     Section composition
    components/
      AppLayout.tsx        Navbar/outlet/footer shell
      Navbar.tsx, Footer.tsx, NotFound.tsx
      homepageComponents/  Hero, Services, HowItWorks, JoinWaitlist
      asideComponents/     WaitlistBanner
    index.css, App.css     Tailwind entry and app styles
```

Note: the app lives entirely under `frontend/`; there is no root `package.json`.

## Running it

```bash
cd frontend
npm install
npm run dev       # Vite dev server
npm run build     # tsc -b && vite build
npm run preview   # preview the production build
npm run lint      # ESLint
```

No environment variables are needed — the page makes no API calls.

## What I practised

- Composing a landing page from small, single-purpose section components
- TypeScript + React Router data-router setup in a Vite project
- Tailwind theming with custom colour tokens (e.g. `midnight`, `indigo`, `light`)

## Limitations

- **Landing page only** — no auth, courses, AI generation, mentorship, or job matching
  exists in this repo; those sections describe the intended product
- The waitlist form captures nothing (no handler, no endpoint), and hero buttons are
  inert
- Hero statistics are hard-coded copy, not measured data
- No tests; a stock Vite template README still lives at `frontend/README.md`
