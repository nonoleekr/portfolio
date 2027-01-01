# Ronald Lee — Portfolio

A personal portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion. Statically exported and deployed to GitHub Pages.

Live: https://nonoleekr.github.io/portfolio/

## Tech stack

- **Next.js 15** (App Router, static export via `output: "export"`)
- **TypeScript**, **Tailwind CSS**, custom shadcn/ui-style primitives
- **Framer Motion** for scroll reveals and micro-interactions
- **MDX** blog (`next-mdx-remote`) with syntax highlighting, TOC, reading time, RSS
- **GitHub Pages** for static hosting, with direct email and professional-profile links

## Getting started

```bash
npm ci
npm run dev       # http://localhost:3000
```

```bash
npm run build      # static export to ./out
npm run typecheck
npm run lint
```

## Project structure

```
app/                 Routes (App Router): home, /projects, /blog, /blog/[slug], /resume
components/
  layout/             Navbar, footer, theme toggle, command palette, scroll UI
  sections/           Homepage sections (hero, services, skills, projects, ...)
  cards/              Reusable cards (project, certification, repo, timeline)
  ui/                 Design-system primitives (button, card, dialog, ...)
  blog/               MDX rendering, TOC, post cards, blog search
  animations/         Framer Motion reveal wrapper
content/blog/         MDX blog posts (frontmatter: title, date, excerpt, category, tags)
data/                 Site content: personal info, skills, projects, experience, certifications
lib/                  Utilities: MDX parsing, GitHub API, SEO metadata, animations
types/                Shared TypeScript types
public/                Static assets (images, resume.pdf, manifest, favicon)
```

## Editing content

Everything content-related lives in `data/*.ts` and `content/blog/*.mdx` — no component edits needed for routine updates:

- **Personal info, internship availability, social links, resume path** — `data/personal.ts`
- **Skills** — `data/skills.ts` (each `icon` names an SVG in `public/images/skills/`)
- **Projects** — `data/projects.ts` (add an entry, drop a preview image in `public/images/projects/`)
- **Experience & education** — `data/experience.ts`
- **Certifications & awards** — `data/certifications.ts`
- **Blog posts** — add an `.mdx` file to `content/blog/` with frontmatter (`title`, `date`, `excerpt`, `category`, `tags`)
- **Resume PDF** — update `public/resume.pdf` when the public CV changes

The homepage prioritizes what Ronald can do for a visitor (`data/services.ts`), selected projects, technical skills, relevant experience and direct contact. The full resume page retains education, employment history, certifications and awards.

## Deployment (GitHub Pages)

This repo is configured to deploy automatically via GitHub Actions on every push to `main` (see `.github/workflows/deploy.yml`).

One-time setup in the GitHub repo:

1. **Settings → Pages → Source → GitHub Actions.**
2. Push to `main` — the workflow builds the static export and publishes it.

The portfolio validation workflow checks pull requests (type-checking, linting and static build) without deploying them.

The site is served at `https://<username>.github.io/portfolio/`, so `next.config.mjs` sets `basePath`/`assetPrefix` to `/portfolio` automatically whenever the build runs inside GitHub Actions (detected via the `GITHUB_ACTIONS` env var). Local `npm run dev`/`npm run build` runs at the root path, so nothing needs to change for local development.

If you rename the repo, fork it, or move to a `<username>.github.io` root repo or a custom domain, update:

- `repoName` in `next.config.mjs` (or set `NEXT_PUBLIC_BASE_PATH` to override, `""` for a root/custom domain)
- `siteConfig.url` and `goatcounterUrl` in `lib/seo.ts`
- `demo` URL for the "Portfolio Website" entry in `data/projects.ts`

### Manual export

```bash
GITHUB_ACTIONS=true npm run build   # produces ./out with the /portfolio basePath baked in
```

## Notes & known trade-offs

- **Contact** uses a direct email link rather than implying that a static form delivers messages. Recruiters can also copy the displayed address or use LinkedIn.
- **OG/Twitter preview image** is a 1200×630 PNG of the homepage hero (`public/images/og-image.png`), because LinkedIn and X don't reliably render SVG previews. Re-export it when the hero, photo or internship dates change.
- **Favicon** is an SVG (`app/icon.svg`).
- **Visits** are counted with [GoatCounter](https://www.goatcounter.com) (no cookies) at https://nonoleekr.goatcounter.com. Localhost isn't counted. To leave out your own visits, open `https://nonoleekr.github.io/portfolio/#toggle-goatcounter` once in each browser you use.
- **AI crawlers**: `app/robots.ts` refuses bots that collect content for AI training and allows search engines, AI search and assistants. Crawlers only read `robots.txt` at the root of a domain, so the same file must also be published from the `nonoleekr.github.io` repository. The rules are a request, not a lock.
- **PWA**: a web manifest is included (`public/manifest.webmanifest`) so the site is installable, but there's no service worker/offline caching.
- `npm audit` flags 3 high-severity advisories in `postcss`/`sharp`, both bundled *inside* Next 15's own build tooling (not your app code) — they're only reachable via Next's image optimizer, which this project disables (`images.unoptimized: true` for static export). Fixing them requires Next 16, which is out of scope for a Next 15 build; revisit on your next major upgrade.

## License

Personal project — feel free to fork for your own portfolio, but please swap out the content in `data/` first.
