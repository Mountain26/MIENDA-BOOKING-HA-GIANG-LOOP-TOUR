# Implemented architecture

Latest homepage reveal correction (2026-12-12): use only the existing Homepage RouteCloudReveal. Hero no longer mounts MiendaCloudCurtain; prior entries about adding that layer are superseded. Loading remains1000ms.

Latest timing (2026-12-12):1000ms minimum supersedes1500/2000ms below. Homepage mounts shared cloud curtains with zero delay, paused under loading and released immediately afterward. No local validation for this follow-up, as requested.

Latest loading timing (2026-12-12):1500ms minimum supersedes2000ms below; route animations pause while the loading wrapper is inert, so cloud curtains begin opening after the overlay closes. No local validation run, per explicit user instruction.

Loading refinement (2026-12-12): root JourneyTransition is a thin client wrapper around server-rendered children. It uses pathname-scoped2000ms timers and a fixed JourneyLoading overlay, with underlying content inert/aria-hidden and body scroll temporarily locked. Root loading.tsx reuses JourneyLoading while route content is pending. Artwork is self-contained SVG/CSS; reduced motion is static; no asset requests or new dependency.

Latest implemented preview (2026-12-12): publicCatalog48 products (8/service); catalog50 including archived tours;134 locale routes,130 sitemap URLs,141 export outputs. catalog.ts derives deterministic fictional variants from retained core products; review-seed.ts holds36 fictional reviews/replies. Reviews renders a concise fiction label and RatingSummary; no review structured data. CardCollection is shared across customer card groups:6 per desktop page, native one-card mobile snap rail, previous/next,4.5s auto/pause, inert offscreen items, viewport/reduced-motion/offscreen/visibility handling and reset on filtered item keys. ComboArrivalStory has a14s escort/return story and an independent lodge-door hook. The common sky rise is a finite10s animation with forwards fill, independent of actor loops. Form/result gaps are36/28px. [Implementation](implementation/preview-seed.md). Earlier counts below are historical.

Earlier follow-up (2026-12-12): six public services, twelve public products,62 locale route URLs,58 sitemap URLs and69 framework export outputs. Older68/64/75 counts below are historical. services/publicCatalog filter archived tours from public routes/components; catalog retains historical synthetic records for validation. HomestayFamilyStory owns the 14s family arrival/host/door/light sequence; HomeLodgeRig accepts optional arrivalLighting. ServiceMistScene gives each bird its own CSS flight clock/altitude and a behind-ridge moon-rise group. ServiceLandscape fixes the obsolete art offset and separates readable text from the scenery with a copy shade. On-page credit sections are removed, while root layout links the retained public credits manifest with rel=license. [Details](implementation/family-refinement.md).

2026-12-12 scene revision: ServiceMistScene is the common sky/ridge/firefly/bird backdrop for all seven service heroes. ServiceSceneStory composes vehicle-specific pickup/handover/arrival loops; SceneCharacter supplies foot-anchored articulated standing/seated people and handheld flags. ServiceMistScene.module.css uses a shared 14s story clock and explicit seated/standing visibility. Its observer pauses offscreen or on document visibility changes. Mobile art fills each hero; scenery crops independently of the scaled foreground. Homepage MountainScene uses a mirrored HomeBusRig for return and distinct normal-time directional keyframes, with a 14s cycle and remount on direction selection. Existing cloud entrance is preserved. Repeated preview badges were removed; local persistence/IDs/schema and noindex remain. [Implementation](implementation/scene-stories.md).

Verified 2026-12-11 against full-site source. This describes a navigable bilingual website and isolated browser demo, not a live booking platform. Validation status is in [PROGRESS](PROGRESS.md).

## GitHub Pages delivery (2026-12-12)

Mobile navigation correction (2026-12-12): SiteHeader shares service-link and Guides/About-group arrays across desktop and mobile instead of using full catalog labels for mobile. Native disclosures inside the mobile dialog use scoped SiteHeader.module.css styling. Path matching strips trailing slashes for Pages active/locale parity. Existing routes remain.

User authorized GitHub Pages publication. Default output remains standalone; `npm run build:pages` exports `out/` with trailing slashes, unoptimized images and a build-time base path. Workflow `.github/workflows/pages.yml` deploys master using Pages artifacts/OIDC. `SiteImage` and `withBasePath` handle media/metadata prefixes; Next Link handles navigation. Metadata handlers are explicitly static. The export script normalizes Windows segment filenames observed in Next 16.4; Linux already emits the requested dotted names. Demo persistence remains browser-only and noindex remains enabled.

## Stack

Next.js 16.4.6 App Router, React 19.3.1, strict TypeScript; Node 24+, npm lockfile and standalone output. Be Vietnam Pro/Lora served through next/font, next/image with local licensed photos/original SVGs, Lucide icons. Authored shared CSS and scoped CSS modules. Native forms/dialog/details, CSS animation, IntersectionObserver and queued passive-scroll frames; no GSAP dependency. No new runtime dependency was needed.

## Route and component structure

2026-12-11/12 materials completion: `CatalogPage` now dispatches homestays → `StayPage`, bus-tickets → `CabinPage`, motorbike-rentals → `RentalPage` (with `RentalScene`), each with a dedicated CSS module and unchanged VI/EN route resolution. ComboPage and generic fallback remain. `BookingRequest` accepts only existing product option IDs from `?option=` when entering details. Eight temporary AI WebP assets under `public/sites/hagiang/generated/` are centrally mapped in travel catalog and homepage data; manifest records exact prompts/replacement names. Product galleries and AI captions follow those mappings. [Report](implementation/materials-completion.md).

| Area | Actual files / behavior |
| --- | --- |
| Vietnamese home | `src/app/page.tsx` → existing `sites/hagiang/Homepage.tsx` |
| Other/localized routes | `src/app/[...path]/page.tsx`; static params from typed catalog/editorial data; Vietnamese unprefixed, English `/en`; unknown params return404 |
| Route/content resolution | `src/lib/travel/{routes,metadata,editorial,i18n,types,catalog}.ts` |
| Shared shell | `src/components/travel/SiteShell.tsx`, `src/app/travel.css`; navigation, mobile dialog, language switch, footer |
| Services | `Catalog.tsx`, `ProductDetail.tsx`, `ServiceLandscape.tsx` and scoped CSS; seven service listings, fourteen products, native gallery, filters/sort, detail sections/options/schedules |
| Booking demo | `BookingRequest.tsx`, `BookingLookup.tsx`, `DemoAdmin.tsx`, `Booking.module.css` |
| Local repository | `src/lib/demo/{repository,use-demo,copy}.ts` |
| Editorial/support | `Editorial.tsx` and module CSS; three bilingual articles, guide filters, about/contact/FAQ and draft policies |
| Homepage | `sites/hagiang/` retains original hero/mist/24s journey, six search tabs and cards; `homepage-copy.tsx` supplies locale context and route/product translation mapping; detail/article links replace old confirmation modals |
| Metadata/states | root layout/page metadata, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`; `not-found.tsx`, `loading.tsx`, `error.tsx` |
| Assets/evidence | `public/sites/hagiang`, credits/licenses; `docs/research` retained audit, `docs/validation/full-site` current evidence; earlier phase evidence historical |

68 enumerated locale routes: two homes; seven listings + fourteen details + guide index + three articles + eight support/admin pages per language. Sitemap excludes demo admin/lookup (64 URLs). SEO has canonical/locale alternates, OG image and article/breadcrumb structured data. No invented reviews/ratings/availability markup. Demo remains noindex and robots disallows crawling. Approved origin can be set with `NEXT_PUBLIC_SITE_URL`; fallback localhost:3101.

`LocaleSync` sets document language after hydration; localized main/shell containers have lang attributes. The root HTML initially declares Vietnamese, a known SSR language limitation before commercial indexing. See [production checklist](PRODUCTION_READINESS.md).

## Domain and data flow

Scoped cloud revision (2026-12-11): `sites/hagiang/MiendaCloudCurtain.tsx`, `MiendaAmbientClouds.tsx` and `MiendaClouds.module.css` now replace the hero's SVG clouds/curtains with independent gradient lobes. Existing hero observer controls ambient offscreen pause; reduced motion hides entrances and disables ambient animation. `CloudLab.tsx` / `CloudLab.module.css` power static noindex `/cloud-lab`, replay/pause, Web Animations timeline sampling and same-photo effects/plain comparison. This adds one isolated route beyond the 68 locale URLs above; lab is excluded from sitemap. [Research/choices](research/local-clouds.md), [report](implementation/cloud-lab.md).

`catalog.ts` contains bilingual service definitions, synthetic providers, ownership (`partner` / future `direct`) and fourteen explicitly sample products. Product options represent rooms/vehicle classes/packages; routes have sample departure/arrival/class data. Dates filter planning choices but do not query live availability. Actual Thuận Thực schedules/inventory are not represented.

Listing controls → local React filtering/sorting → actual detail URL → shared `BookingRequest`. Requests select catalog/option/schedule IDs, dates, quantity, synthetic traveller preset, pickup mode/location presets and optional combo components. They never ask for names, contact data or personal free text. Date/end-date/quantity/capacity/preset validation and illustrative totals run in UI/domain logic.

`browserRepository()` implements the synchronous `BookingRepository` over versioned same-origin localStorage key `booking-ha-giang-loop.demo.v1`. Random `DEMO-` references; max100 requests. Read/create whitelist and validate fields; unknown/malformed records are ignored with a warning, totals recomputed from catalog. Denied/quota storage gets explicit failure UX. Same-tab events and storage events refresh UI; no cross-tab transaction lock.

Lookup and demo admin read the same browser repository. State machine: submitted → reviewing → accepted/declined, with cancellation on eligible states. Every status is explicitly simulated; nothing is sent to staff/providers, held or truly confirmed. Dashboard processes request states; products/suppliers have read-only search/filter/detail views. Reload persists valid synthetic requests on the same origin/browser; there is no cross-device account/storage.

`server-contracts.ts` contains **design-only asynchronous ports and records**, including staff roles, ownership/source, route/vehicle class/schedule, inventory revision, booking items/request and manual confirmation. These are not endpoints or server implementations. A future authenticated durable adapter requires separate reviewed work. The demo deliberately excludes protected contact records.

## Motion / responsive boundaries

Cloud edge still-reference update (2026-12-11): `MiendaAmbientClouds.edgeMist` is an optional static decorative sibling bank above the hero shade, with nine original radial lobes and paper fade. Home and lab enable it; combo/default consumers do not. It changes no layout height or interaction and adds no animation/dependency. [Report](implementation/cloud-edge-revision.md).

Latest follow-up (2026-12-11): `SiteHeader.module.css` now owns pale70px direct-service navigation and native dropdown styling shared across home/service routes; mobile dialog below1100px. `CatalogPage` delegates combos to new `ComboPage.tsx` / `ComboScene.tsx` / `ComboPage.module.css`; generic catalogs and existing details/repository remain. Combo has local planning/filter state and a24s infinite original SVG bus/door/passenger cycle. Homepage's journey control UI/state was removed while its existing24s infinite sequence remains; offscreen/reduced handling persists. Cloud curtains now have12lobes/side and slightly denser gradients. [Current implementation/evidence](implementation/navbar-combo-revision.md). Historical pause/replay descriptions below apply to the earlier homepage revision; lab controls remain available.

Homepage curtain timings and depth start from the retained audit. Its 24s bus/door/three-passenger story is original choreography, separate from ambient mist and bounded desktop scroll parallax. Pause/replay preserves focus; offscreen/reduced-motion behavior retained. Shared service scenery uses newly drawn mountains/service objects, 900ms text entrances, an original 1.4s object entrance and ambient 40/65s mist; it does not claim the source has the same narrative. Mobile disables parallax/expensive blur; reduced motion is static. Native page scrolling is preserved.

Mist-scene revision (2026-12-12, reference video): `ServiceMistScene`/`.module.css` now powers combos, cabin, homestay, motorbike, easy riders and transfers with a darker road-less dusk scene (large moon, fireflies rising from the ground, flapping/drifting birds, soft layered ridges and mist) and a small vehicle/object/flag vignette with at most two walking guests. `ComboScene` uses it (old road art removed); `ServiceLandscape` swaps to it for easy riders/transfers (controls hidden) and keeps the road scene for tours. `RouteCloudReveal` + `.route-cloud` render a fixed white cloud on the **homepage only** that covers the hero and parts from the centre (reduced motion hides it); the six service pages have no route cloud. [Sample frames](validation/sample-video-full/contact-sheet.png), [production](validation/hero-choreography/production/results.json), [homepage cloud](validation/cloud-reveal/production/).

Hero choreography revision (2026-12-11, user-selected direction): shared `RouteArtwork` scenes now use combo's 24s arrive-from-offscreen → dwell → person steps out/walks in → depart rhythm. Vehicles follow the drawn road with CSS `offset-path`/`offset-distance` (per-service `--dwell`, `offset-rotate: auto`, edge fades) so wheels stay on the curve; cabin bus opens its door with two passengers, motorbike has a guest, homestay adds an arriving guest beside the host, tours has a hiker, easy riders/transfers are retimed. A jagged karst ridge layer and a left-only 7% art widening enlarge the backdrop without cropping right-side objects. The combo scene and page-in text entrance are unchanged; reduced motion shows a static dwell scene. [Desktop frames](validation/hero-choreography/production/results.json), [mobile](validation/hero-choreography/mobile/).

Route-entrance revision (2026-12-11): `.page-in`/`page-in-1…6` in `src/app/travel.css` provide a shared 900ms fade/rise with 100–600ms stagger on mount. They are applied to hero breadcrumb/kicker/title/lead, search panels and result headings across the four dedicated listings, generic catalogs, product detail, editorial/static pages and demo lookup/admin; `.travel-page-heading > *` receives the same stagger for editorial headers. Each hero keeps its existing scene loop. Remount keys in `src/app/[...path]/page.tsx` replay the CSS transition on same-type route changes; `prefers-reduced-motion` sets the entrance to none. Homepage/navbar/cloud choreography is unchanged. [Evidence](validation/page-entrance/production/results.json).

## Tooling / limits

- `npm run check`: ESLint + strict TS + optimized build. `npm test`: meaningful demo-domain tests using the actual sample catalog, malformed/denied storage and transitions.
- `scripts/check-full-site.mjs`: local Playwright flow/screenshots/axe at1440/390/768/1920. Browser tools still import ignored `temp/browser/node_modules`; Chrome is required. A clean checkout needs tooling recreated. Legacy Phase1 scripts retain stale January2027 dates and should not be used as current full-site tests.
- Stop only this project's standalone preview before rebuilding on Windows to avoid output locks. Copy public and .next/static contents into standalone output before starting its server.
- No route handlers/server actions, customer database, staff authentication, live suppliers, delivery/notifications, real reservations, payment or deployment. Draft policies/contacts and security requirements are explicit in [PRODUCTION_READINESS](PRODUCTION_READINESS.md).
