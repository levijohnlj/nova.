# NOVA — Digital Product Engineering & Cinematic Media

Independent creative and engineering agency portfolio built with **React 19**, **Vite**, and **React Router**.

> **Current Mode:** Local demo mode (`localStorage` / `sessionStorage`). Supabase environment variables are scaffolded in `.env.example`, but live Supabase Auth, Database, and Storage integration have not been connected yet.

## Features

- **Home page** — Hero, Philosophy, Selected Work, Manifesto, Process, Services Accordion, Media showcase, Team, Metrics Strip, Testimonials, and CTA banner.
- **Dedicated routes** — `/projects` (dynamic category filtering & case study modal), `/services`, `/media` (lightbox preview with video support when `videoUrl` is provided), `/about`, `/contact` (client inquiry form), `/admin` (demo CMS for creating/editing/deleting projects and reviewing inquiries), and a 404 fallback.
- **Responsive layout** — Desktop navbar, mobile slide-out drawer, live London/Tokyo studio clocks, and SPA rewrites via `vercel.json`.

## Tech Stack

- React 19 + React DOM
- React Router DOM 7
- Vite 8
- Lucide React icons
- Oxlint

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint checks |

## Environment Variables

Copy `.env.example` to `.env` if preparing for Supabase integration:

```env
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_public_key_here
```

## Demo Admin Access

In local demo mode, `/admin` uses hardcoded credentials (`admin@novastudio.agency` / `nova2024`) stored only on the client. Replace with Supabase Auth and Row-Level Security policies before using the admin portal in production.

## Remaining Roadmap

- Connect `@supabase/supabase-js` for Auth, Database (projects, inquiries, content), and Storage uploads
- Add real studio copy, media video URLs, and brand/social links
- Add automated tests and CI checks
