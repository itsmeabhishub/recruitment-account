# EliteSearch Global

A world-class, enterprise-grade **Recruitment & Executive Search** platform, built pixel-faithfully from the provided Stitch design system. 13 fully-realized pages, production-optimized for performance, SEO, and accessibility.

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | **Next.js 15** (App Router, React Server Components) |
| Language | **TypeScript** (strict: `noUnusedLocals`/`noUnusedParameters`) |
| UI | **React 19** |
| Styling | **Tailwind CSS v3** with the full design-system token set transcribed from `DESIGN.md` |
| Components | Hand-written, token-styled primitives (ShadCN-style API) |
| Animation | **Framer Motion** (scroll reveals, count-ups, mega-menu transitions) |
| Forms | **React Hook Form** + **Zod** validation |
| Data layer | **TanStack Query** (job board) |
| Client state | **Zustand** (job-board filters) |
| Fonts | **Manrope** + **Inter**, self-hosted via `next/font/local` (variable woff2) |
| Icons | Material Symbols (Outlined) |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (generates 28 static pages)
npm run start      # serve the production build
npm run lint       # ESLint (next/core-web-vitals)
npm run type-check # tsc --noEmit
```

> **Node:** 18.18+ (developed on Node 22).

## Pages

`/` home · `/about` · `/services` · `/industries` · `/for-employers` · `/for-candidates` · `/jobs` (filterable board) · `/jobs/[slug]` (8 statically-generated detail pages) · `/leadership` · `/insights` · `/success-stories` · `/contact` · `/legal/[slug]` (privacy, terms, candidate-terms, cookies).

## Architecture

```
src/
  app/                 # App Router routes, layout, metadata, sitemap, robots, icons
  components/
    layout/            # Header (sticky glass mega-nav) + Footer
    sections/          # Composed page sections (job board, forms, CTA band)
    motion/            # Framer Motion reveal + count-up primitives
    seo/               # JSON-LD structured data (Organization, Breadcrumb, JobPosting)
    ui/                # Token-styled primitives (Button, Field, Icon, Container…)
  data/                # Typed content + jobs + design image map
  lib/                 # site config, fonts, utils (cn)
  store/               # Zustand stores
```

Design tokens (colors, type scale, radii, spacing, shadows) live in `tailwind.config.ts` and mirror `DESIGN.md` exactly — the design is the single source of truth.

## SEO & accessibility

- Per-page `metadata` with title template, Open Graph + Twitter cards, canonical URLs.
- Structured data: Organization, Breadcrumb, and per-role JobPosting JSON-LD.
- `sitemap.xml` (static routes + every job) and `robots.txt` generated at build time.
- Semantic landmarks, skip-link, `:focus-visible` rings, ARIA on forms/filters, `prefers-reduced-motion` honored, alt text on all imagery.

## Performance

- Fully static rendering (`○`/`●` SSG) for all 28 routes.
- Self-hosted variable fonts (no render-blocking Google Fonts request for text).
- `next/image` with AVIF/WebP, responsive `sizes`, remote pattern allow-list.
- Code splitting via App Router; `optimizePackageImports` for framer-motion + react-query.
- Shared First Load JS ~102 kB.

## Production notes

- **Forms are simulated.** `InquiryForm` and `NewsletterForm` validate with Zod and resolve a mock promise (`console.info`). Wire them to a Route Handler / CRM / email provider before launch — see `.env.example` for placeholder keys.
- **Job data is local.** `src/data/jobs.ts` is the source; the board fetches it through TanStack Query so swapping in a real API only touches `fetchJobs`.
- **Site URL** is set in `src/lib/site.ts` (and overridable via `NEXT_PUBLIC_SITE_URL`). Update before deploying so canonical/OG/sitemap URLs are correct.
- Optionally add `/public/og-image.png` (referenced by metadata) for richer social previews.

## Deploy

Deploys cleanly to any Node host or Vercel:

```bash
npm run build && npm run start
```

On Vercel, push the repo and accept defaults — the App Router build is detected automatically.
