# GitHub Wrapped

Your year on GitHub, told like a Spotify Wrapped story — animated slides covering top languages, stars, coding habits, and a "coding spirit animal" personality card.

Built with **Next.js 16 (App Router) + Tailwind v4 + Framer Motion + TypeScript**.

## Setup

```bash
npm install
cp .env.local.example .env.local
# open .env.local and paste a GitHub Personal Access Token
npm run dev
```

Open http://localhost:3000

## Why the token?

GitHub allows **60 unauthenticated API requests/hour**, which gets eaten instantly. With a Personal Access Token (classic, **no scopes** needed for public data), you get **5,000/hour** — plenty for a portfolio demo.

Create one here: https://github.com/settings/tokens — no scopes required for public profile data.

The token is read **only on the server** (Next.js server components / API route) and never sent to the browser.

## Deploy

```bash
# push to GitHub, then import on vercel.com
# add GITHUB_TOKEN as an environment variable in the Vercel dashboard
```

## Project structure

```
app/
  page.tsx                       — landing page (username input)
  wrapped/[username]/page.tsx    — server component, fetches stats
  wrapped/[username]/WrappedStory.tsx — animated story slides
  api/wrapped/[username]/route.ts — JSON endpoint (for embedding/future API use)
lib/
  github.ts                      — GitHub API client + stats aggregation
```
