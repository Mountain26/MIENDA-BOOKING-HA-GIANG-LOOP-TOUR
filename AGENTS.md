<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Booking Ha Giang Loop

Original bilingual (VI/EN) travel frontend for Ha Giang, Vietnam. The public launch brand
is **Booking Ha Giang Loop**; MIENDA is a future independent brand and must not be presented
as the current public identity.

## What this is

- A Next.js 16 App Router site with React 19, strict TypeScript, shadcn/ui primitives and
  Tailwind CSS v4.
- Six public services (tours are retired from public navigation), their listings and detail
  pages, a travel guide, support pages, saved-plan lookup and an isolated local demo admin.
- A design-review demo only: no online payments, no live provider integration, no staff
  delivery or reservation confirmation. Requests persist synthetic selections in this
  browser only. Never collect real customer names, phone numbers, emails or other personal
  data. Do not invent routes, fares, timetables or fleet facts for Thuận Thực or any other
  supplier.
- `materials_frombase/` contains local reference videos/HTML/screenshots used during design
  research. It is not runtime code, is excluded from the deployed site, and must not be
  imported by the app.

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build (standalone)
- `npm run build:pages` — static export for GitHub Pages
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript
- `npm test` — domain/demo validation
- `npm run check` — lint + typecheck + build

On Windows PowerShell, use `npm.cmd` if `npm` is blocked by the execution policy.

## Code style

- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utilities
- Tailwind utilities or scoped CSS modules; avoid inline styles unless a dynamic value needs them
- 2-space indentation, mobile-first responsive behavior
- Reuse existing shared components (`SiteShell`, `CardCollection`, service scenes, etc.)
  instead of duplicating layouts

## Project structure

```text
src/
  app/                     # App Router routes, metadata, loading/error/404
  components/
    sites/hagiang/         # Homepage, hero, journey, map and site-local data
    travel/                # Shared shell, scenes, catalogs, forms, reviews
    ui/                    # shadcn/ui primitives
  lib/
    travel/                # Typed bilingual catalog, routes, SEO, editorial data
    demo/                  # Versioned local demo repository and state machine
  types/
public/sites/hagiang/      # Images, generated art, manifests
docs/                      # Context, architecture, implementation and QA evidence
scripts/                   # Validation, capture and static-export helpers
```

Do not commit `materials_frombase/`, screenshot/video evidence, `temp/`, `.next/` or `out/`
unless the task explicitly asks for it.

## Persistent project context — read before working

- Start with [SESSION_HANDOFF](docs/SESSION_HANDOFF.md) and
  [PROJECT_CONTEXT](docs/PROJECT_CONTEXT.md), then read [PROGRESS](docs/PROGRESS.md),
  [ARCHITECTURE](docs/ARCHITECTURE.md) and [DECISIONS](docs/DECISIONS.md).
- Verify `git status --short` and the relevant code before editing. Much of the current
  implementation may be uncommitted or untracked; preserve it. Work inside `hagiang-booking`.
- For visual/motion work, read the existing
  [animation audit](docs/research/animation-audit.md) and the relevant implementation notes.
  Reuse captured evidence; do not present inferred behavior as observed.
- The 24-second hero/journey scene cycle and the six service scenes are original
  choreography, not audited source durations.
- Current user instructions take precedence over historical plans. Context files record
  evidence and scope; they do not authorize additional implementation or publication.

### Required session maintenance

After **each substantial implementation task**, update `docs/PROGRESS.md` and
`docs/SESSION_HANDOFF.md` before the final response. Update `docs/DECISIONS.md` whenever a
significant architectural/design decision changes. Keep `PROJECT_CONTEXT.md` and
`ARCHITECTURE.md` aligned when requirements or implemented structure change.

Record the date, completed work, unfinished work, actual tests/results, blockers and precise
next steps. Label confirmed requirements, implementation choices, assumptions and proposals
separately. Link evidence instead of duplicating it; never turn a proposal into a completed
feature or a passing mock test into a production-readiness claim. Do not record secrets,
private endpoints, customer data or personal information in these documents.
