@AGENTS.md

# BLOOM – Website Project Instructions

## Communication

- The owner communicates in **Danish**. Reply in Danish.
- Write all code, comments, commit messages and file names in **English**.

## About BLOOM

BLOOM is a creative universe about unfolding life from the inside.
It explores presence, pleasure, movement, connection, vulnerability,
embodiment, personal growth, nourishment and living life more consciously.
BLOOM is more than a podcast: it is a brand, a community and an experience.

## Purpose of the website

The digital home for BLOOM and the central platform for:
- Selling retreats and programs
- Presenting the philosophy and universe
- Promoting the podcast
- Sharing inspiration and editorial content
- Building relationships with the community
- Growing the business

## Products

- **BLOOMING** – Immersive program combining retreats, movement,
  nourishment, reflection and community.
- **BLOOM RETREATS** – Physical retreats focused on presence, movement,
  wellbeing and connection.
- **BLOOM PODCAST** – Weekly podcast about unfolding life from the inside.

## Visual identity

Editorial, artistic, organic, sensual, warm, sophisticated, natural, timeless.
Avoid generic wellness templates. Strong visual storytelling, beautiful
photography, expressive typography, thoughtful whitespace. It should feel
like entering a universe, not visiting a webshop.

Design principles: beautiful typography, large cinematic images, organic
compositions, subtle animations, thoughtful transitions, minimal but
expressive layouts, strong visual hierarchy, excellent mobile experience.

## Technical architecture

- **Next.js** (App Router, TypeScript, `src/` directory) – frontend
- **Tailwind CSS** – styling
- **Supabase** – database, auth and backend
- **Vercel** – hosting and automatic deployment from GitHub
  (project under the "Bloom Podcasten" team, live at https://bloom-website-t3s4.vercel.app;
  Hobby plan for now — Pro is required before commercial launch)
- **GitHub** – version control: `bloompodcasten-cmd/bloom-website`, branch `main`

## Development rules

Before making changes:
1. Understand the task.
2. Review existing files.
3. Explain the proposed approach (in Danish).
4. Avoid unnecessary complexity.

Always:
- Write clean, reusable, typed code.
- Design mobile-first and check desktop.
- Prioritize accessibility (semantic HTML, alt text, contrast,
  keyboard navigation, respect `prefers-reduced-motion`).
- Optimize performance (`next/image`, `next/font`, server components by default).
- Never overwrite existing work without checking.

## Secrets and security

- Never commit secrets. Keys live in `.env.local` (git-ignored) and in
  Vercel's environment variables.
- Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may be
  exposed to the browser. The Supabase service-role key is server-only.
- Enable Row Level Security on every Supabase table.
- Database schema lives in `supabase/migrations/` (run in the Supabase SQL editor).
  Required env vars are listed in `.env.example`.

## Workflow

- Do not push to GitHub without the owner's go-ahead.
- Commands: `npm run dev` (local server), `npm run build`, `npm run lint`.
