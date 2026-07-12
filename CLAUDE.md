# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server with Turbopack at localhost:3000
npm run build    # Production build
npm run lint     # ESLint check
```

No test suite. Deploy is automatic — push to GitHub → Vercel auto-deploys to abhirajc.com.

## Stack

Next.js 15 (App Router), React 19, TypeScript strict, Tailwind CSS v4, Framer Motion, react-icons, lucide-react. No backend — all data is static. Contact form posts to Formspree (`https://formspree.io/f/mnnzllra`).

## Architecture

```
app/
  page.tsx              # Home — chat interface (all prompt logic lives here)
  layout.tsx            # Root layout with decorative gradient blobs
  components/
    Sidebar.tsx         # Left nav + firefly easter egg
    Resume.tsx          # Inline resume component (used in chat response)
    TechStack.tsx       # Filterable tech grid (used in chat response)
    projects/
      ChatProjectPicker.tsx   # Category picker used in chat response
      ProjectCard.tsx         # Individual project card
      CategorySection.tsx     # Groups cards by category
    about/
      AboutHero.tsx     # Mouse-tracking hero + honeycomb badges + books/games
      AboutGallery.tsx  # Photo gallery

data/
  projects.ts           # Project database (Project[] + projectsByCategory)
  responses.ts          # profileData, techStackData, contactData, resumeData
  about.ts              # Gallery items

types/
  project.ts            # Project type definition
```

## How the chat interface works

`app/page.tsx` is a client component. The `promptResponses` object (defined inside the component) maps prompt strings → `{ lead: string, body?: JSX.Element }`. When a user clicks a prompt button, `sendPrompt()` adds a user message, fakes 800ms latency, then appends an `<AssistantReply>` that runs a `<Typewriter>` animation on `lead`, then reveals `body` when typing finishes. Prompt buttons are disabled during typing.

**To add a new prompt:** add an entry to `promptResponses` in `app/page.tsx`. The key is the button label and the lookup key.

## Adding / editing projects

Edit `data/projects.ts`. Each project needs a `slug`, `title`, `oneLiner`, `skills[]`, `video` path, `category`, and optionally `poster`, `repo`, `live`, `content`. The `projectsByCategory` export is derived automatically.

Video files go in `public/videos/`. The `video` field accepts a path like `/videos/myproject.mp4`; `poster` is the thumbnail.

## Content data

All profile content (name, location, headline, bio bullets, fun facts) lives in `data/responses.ts` → `profileData`. Update location there — it currently reads `"Tempe, Arizona"` and needs to be `"Springfield, Illinois"`.

Tech stack categories are in `techStackData`. Social links are in `contactData.links`.

## SEO

All SEO lives in `app/layout.tsx`:
- **Schema.org JSON-LD** — `@graph` with `Person` + `WebSite` types. Inject via `<script type="application/ld+json">` in `<head>`. Update when job title, employer, or skills change.
- **OpenGraph + Twitter card** — meta tags for rich link previews. OG image is `/public/preview.jpg` (1200×630).
- **Sitemap** — `app/sitemap.ts` → auto-generates `/sitemap.xml`
- **Robots** — `app/robots.ts` → auto-generates `/robots.txt`

Note: the site is client-rendered so Google sees little body text. The JSON-LD in `<head>` is the primary signal for name-based search ("Abhiraj Chaudhary").

## Known issues (as of 2026-07-11)

- 6 console errors on `/projects` page (source not yet diagnosed)
- No Download Resume CTA on the landing page — resume download only accessible via "What's your resume?" prompt
- `data/responses.ts` → `projectsData` is legacy/unused (superseded by `data/projects.ts`)
- `data/about.ts` gallery items all point to `/images/abhiraj.jpg` — placeholders not updated

## Sidebar easter egg

`Sidebar.tsx` spawns a firefly element at random intervals (5–12s delay, visible 6–9s, next spawn 20–40s after disappear). Clicking it navigates to `/hidden`. Don't remove or break this.

## Deployment

Vercel project connected to GitHub. Push main → auto-deploy. No env vars required (no backend). Domain: abhirajc.com via Cloudflare → Vercel.
