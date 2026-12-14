# Booking Ha Giang Loop

A bilingual (Vietnamese / English) travel website for Ha Giang, Vietnam — built as an
original Next.js frontend with hand-authored illustrations, motion and a safe local demo
booking flow.

[Live demo](https://mountain26.github.io/MIENDA-BOOKING-HA-GIANG-LOOP-TOUR/) ·
[Project context](docs/PROJECT_CONTEXT.md) · [Architecture](docs/ARCHITECTURE.md)

> **Demo status:** this site uses synthetic catalog, price and review data for design
> review. It does not process payments, send requests to staff, check real availability or
> confirm reservations. Booking requests are saved only in the current browser. Do not enter
> real personal data.

## Services

The public catalog covers six services in both languages:

- Bus tickets (strategic partner: Thuận Thực)
- Homestays
- Motorbike rentals
- Easy Riders / local drivers
- Private transfers
- Combos

Each service has a listing page with filters, sorting and galleries, plus product detail
pages. The site also includes a travel guide, about/contact/FAQ/policy pages, a saved-plan
lookup, and an isolated local demo admin for reviewing synthetic requests and suppliers.

## Highlights

- Bilingual routes: Vietnamese at `/`, English at `/en`
- Original cinematic hero, mist scenes, cloud reveal and a 24-second journey animation
- Responsive layouts from 390px to 1920px, with reduced-motion alternatives
- Shared card collection with desktop pagination and mobile swipe/autoplay
- Booking request + lookup flow backed by versioned local browser storage
- SEO metadata, sitemap, robots, Open Graph image and custom error/loading/404 states
- Static export and automatic GitHub Pages deployment

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, strict TypeScript |
| UI | Shared custom React components, Tailwind CSS v4, Lucide React |
| Styling | Tailwind utilities, scoped CSS modules, oklch design tokens |
| Data | Typed local catalog and demo repository (no live backend) |
| Deployment | GitHub Pages static export via GitHub Actions |

## Getting started

Requires **Node.js 24+**.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. On Windows PowerShell, use `npm.cmd` if `npm` is blocked by
the execution policy.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (standalone output) |
| `npm run build:pages` | Static export for GitHub Pages |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Domain/demo validation tests |
| `npm run check` | Lint + typecheck + production build |

## Project structure

```text
src/
  app/                     # App Router pages, metadata, loading/error/404
  components/
    sites/hagiang/         # Homepage, hero, journey, map and site-local data
    travel/                # Shared site shell, service scenes, catalogs, forms
  lib/
    travel/                # Typed bilingual catalog, routes, SEO and editorial data
    demo/                  # Versioned local demo repository and state machine
public/sites/hagiang/      # Site images, generated art and asset manifests
docs/                      # Context, architecture, implementation and QA evidence
scripts/                   # Validation, capture and static-export helpers
```

Completed frontend reference materials, historical screenshots and temporary artifacts
were removed at the owner's request on 2026-12-14. Written research, JSON validation
records and asset provenance/licenses remain. Historical screenshot links may refer to
deleted captures; see [cleanup record](docs/validation/repository-cleanup.json).

## Documentation

- [Session handoff](docs/SESSION_HANDOFF.md) — latest completed work and next steps
- [Project context](docs/PROJECT_CONTEXT.md) — confirmed requirements vs. assumptions
- [Progress](docs/PROGRESS.md) · [Decisions](docs/DECISIONS.md)
- [Architecture](docs/ARCHITECTURE.md) · [Production readiness](docs/PRODUCTION_READINESS.md)

## Deployment

Pushes to `master` run `.github/workflows/pages.yml`, which validates, exports the static
site with the repository base path, and deploys it to GitHub Pages. `next.config.ts` keeps
standalone output as the default for other hosts and switches to static export when
`GITHUB_PAGES=true`.

## License

MIT. See [LICENSE](LICENSE).
