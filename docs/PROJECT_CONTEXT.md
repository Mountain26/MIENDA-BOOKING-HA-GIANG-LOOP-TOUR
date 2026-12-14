# Project context

Repository cleanup (2026-12-14): owner explicitly requested deletion of completed frontend references and unused files. materials_frombase, historical screenshots, generated out, obsolete temp artifacts, unused Modal/shadcn scaffold and seven legacy images removed. Six unused dependencies dropped; active UI uses shared custom React components, Tailwind/CSS modules and Lucide. Written research, JSON results and licenses/prompts remain; historical screenshot links refer to deleted captures. Browser tools/local Node24 and intentional design-only server contracts retained. Lint/typecheck/domain/build175 passed. [Inventory and verification](validation/repository-cleanup.json).

Latest mobile refinement (2026-12-13): initial ResizeObserver measurement below768px fits the whole map without resetting later user zoom. Mobile frame58svh/400–540px, bottom horizontal controls, native stop selector sharing recenter state; desktop framing/chips retained. ServiceDiscovery grid targets content inside data-card-item wrappers; ProductDetail related cards use two columns at768–1050px. No new dependencies/routes/schema. Lint/typecheck/domain/build175 pass;504 browser states plus96 repaired tablet states and map interaction checks. Supersedes older mobile64svh/Km0-cropped framing. Local evidence: validation/mobile-refinement/recheck.json.

Latest map editorial/navigation (2026-12-13): dedicated VI/EN map routes append server LoopMapStory with Loop-name explanation, sourced geological/cultural context and two captionedAIillustrations. New generated/loop-story-manifest.json records prompts/provenance; no documentary claim. HeaderDropdown now closes scoped siblings immediately on hover/open while preserving1150ms outside delay. [Checks](validation/loop-story/results.json). No route count/booking changes.

Latest map motion (2026-12-13): LoopMapVehicle renders two2-rider motorcycles:64s main circuit and72s side-branch circuit offset29s, covering all four drawn alternatives including NhoQuế out-and-back and LùngTám return. Separate short jolt/rotation clocks, per-route upright facing and two reduced-motion parked rigs; preserve offscreen pause/zoom/drag. [Checks](validation/two-map-bikes/results.json).

Latest map/navigation refinement (2026-12-13): shared-container1200px homepage Loop width, smaller heading, woodlandSVG stage background and translucent map region. New VI/EN /travel-guide/ban-do-check-in routes reuse locale-aware LoopMap with dedicatedh1 (175 build outputs); Guides desktop/mobile exposes page next to guide index. HeaderDropdown supports mouse hover and1150ms delayed leave with reentry cancellation, preserving keyboard/native mobile click. Mobile44px controls/links and compact insets. [Checks](validation/map-navigation/results.json).

Latest map interaction request (2026-12-13): retain illustrated route, add useLoopMapControls for +/−/fit, cursor-anchored wheel, mouse/touch drag, touch pinch and keyboard shortcuts.0.25–3× zoom resizes the same canvas; stage centers when smaller than viewport, directory restores readable zoom and recenters. Frame is slightly taller at clamp(420px,64svh,720px),640px desktop/540px phone in scoped checks. No tile provider/dependency or route/booking changes. [Validation](validation/map-zoom/results.json). Older compact56svh descriptions are superseded.

Latest height correction (2026-12-13): retain atlas width/geometry; its native viewport is now clamp(360px,56svh,620px) rather than displaying the entire tall canvas. Show pan hint and initially frame Km0 at all widths; directory recenter handles both axes. Section padding reduced. Build173 and scoped390/768/1440px checks pass. [Evidence](validation/compact-atlas/results.json). Older full-height descriptions below are historical.

Latest owner correction (2026-12-13): the simplified map is rejected. Implemented a larger reference-led atlas following the supplied whiteboard, with20 landmarks, smaller two-rider bike/pothole jolt and16 original bilingual internal destination guides. Corrected names: Phố cổ Đồng Văn, sông Nho Quế, dốc Chín Khoanh. Owner explicitly selected verified-before-display approximate stage distances; board prices/combos are excluded. Full-width map, phone/tablet pan and internal Cẩm nang navigation supersede the previous8-marker layout. No six-service scene/storage/provider or publication changes. [Current implementation/evidence](implementation/loop-atlas-revision.md).

Latest user-authorized visual scope (2026-12-13): dedicated bilingual homepage Loop map with two riders/flag and check-in stories, six-service bird/moon/mobile refinement,3s hold-to-wait mobile slides, compact Previous/Next, concrete catalog titles, refreshed review styling and three illustrative generated service photos. This is implemented within the incumbent cream/forest/clay design. Fictional reviews and browser-only synthetic saves remain; no operational verification or publication was added. [Implementation and evidence](implementation/map-service-polish.md).

Latest homepage reveal correction (2026-12-12): use only the existing Homepage RouteCloudReveal. Hero no longer mounts MiendaCloudCurtain; prior entries about adding that layer are superseded. Loading remains1000ms.

Latest timing (2026-12-12):1000ms minimum supersedes1500/2000ms below. Homepage mounts shared cloud curtains with zero delay, paused under loading and released immediately afterward. No local validation for this follow-up, as requested.

Latest loading timing (2026-12-12):1500ms minimum supersedes2000ms below; route animations pause while the loading wrapper is inert, so cloud curtains begin opening after the overlay closes. No local validation run, per explicit user instruction.

Latest explicit authorization (2026-12-12): redesign loading, hold the visible scene for at least2000ms and push the entire current owner-preview site to GitHub Pages. This supersedes the prior local-only status of the accumulated scene/family/seed/pagination work. Fictional review disclosure and synthetic device-only storage remain; no live booking operations are authorized.

Latest confirmed owner-preview scope (2026-12-12): add fictional inventory and fictional star reviews/owner replies for visual review, desktop card pagination and mobile one-card swipe/autoplay. This explicitly supersedes the old no-invented-review restriction for the **labeled local preview only**; nothing is represented as a verified customer feed and no review SEO markup is added. Current public catalog48 products across6 services,36 stories/replies; prices/providers remain unverified assumptions. Sun rises once per route mount, actor stories repeat; Combo host escorts guests and returns to the cabin pickup. [Details](implementation/preview-seed.md).

Latest confirmed follow-up (2026-12-12): public customer services are now six, excluding Tour Ha Giang and its two detail products in both locales. Homestay uses a three-person family/host/lights narrative; birds fly separately at varied heights and the moon rises behind ridges. Faces stay plain. On-page credits/source UI is removed; provenance/licenses remain in asset metadata/manifests. This supersedes the earlier public Tour/credit-panel scope. [Implementation](implementation/family-refinement.md).

Latest explicit owner-preview request (2026-12-12): share Combo's landscape across service heroes, refine per-service 14s pickup/handover stories and correct homepage return direction. Remove repeated public demo/sample/AI labels so the overall site can be reviewed, using provisional content where needed. This supersedes historical repeated-label rules; it does not confirm operating data or authorize collecting real personal data. Save/lookup remains browser-only with a concise device-save explanation. Asset provenance remains in manifests/credits. See [current implementation](implementation/scene-stories.md).

Updated 2026-12-11 for the full-site user request. The historical homepage-only scope has been explicitly expanded. Current user instructions override old plans.

## Confirmed business and product requirements

- **Booking Ha Giang Loop** is the production launch brand of a real Ha Giang, Vietnam travel business. **MIENDA** (from Miền Đá Nở Hoa) is a future independent brand; do not publicly launch it now.
- Initial model: intermediary bookings for partner tours, stays, motorcycles and transport, eventually expanding to directly operated products. Keep provider and operator ownership explicit.
- **Thuận Thực** is the strategic bus partner operated by the owner's brother. This confirms the relationship, not any route, fare, timetable, fleet, external inventory access or API.
- Vietnamese and English customers; maintain bilingual content and navigation.
- No online payment. Intended real workflow: customers request, staff check availability and confirm manually. This implementation uses isolated mocks, never a live send/confirmation.
- Authorized scope: homepage, seven service categories (Loop tours, bus tickets, homestays, motorcycle rental, Easy Rider/local drivers, private transfers, combos), listings/details, booking requests, guides/articles, about/contact/FAQ/lookup/privacy/terms/booking policy; custom error/loading/empty/404; demo admin for requests/products/suppliers; basic SEO.
- Responsive cinematic hero and original layered illustrations, accessible controls/reduced motion and mobile performance; retain working homepage choreography. Use the [existing audit](research/animation-audit.md) as evidence, not permission to copy branding or artwork.
- Local demo persistence may hold only non-sensitive synthetic choices and random references. Do not collect names, phone numbers, emails or real customer data in an insecure demo. Admin is a synthetic local simulation, not an authenticated production staff system.
- No private endpoint access, real customer submission or edits outside this project. User authorized Git commit/push previously and GitHub Pages configuration/publication on 2026-12-12; this publishes the existing synthetic demo, without authorizing real booking operations.

## Implemented choices vs assumptions

2026-12-11/12 user-authorized completion of local HTML materials and temporary images: Homestay, Cabin, Motorcycle Rentals, Easy Rider and private transfer now have generated images where used. Eight fictional AI images are labeled and mapped in a [replacement/prompt manifest](../public/sites/hagiang/generated/manifest.json). This authorizes placeholders, not claims of verified property/fleet photos or live source inventory. Existing synthetic safe demo boundaries remain. [Implementation](implementation/materials-completion.md).

Latest explicit navbar-only identity request (2026-12-11): display “miền đá.” / “HÀ GIANG, VIỆT NAM” with mountain/sun mark from the user's image. This overrides the previous navbar lockup only, without authorizing a broader rebrand.

2026-12-11 user follow-up: light shared navbar, source-inspired dedicated bilingual combo page, automatically repeating journey/scene, removal of homepage pause/replay controls and slightly denser cloud decoration are implemented. Existing working-code branding and local synthetic-data boundaries remain. [Current report](implementation/navbar-combo-revision.md). Source real-provider details and proprietary artwork are not imported.

2026-12-11 scoped cloud request: reusable components named `MiendaCloudCurtain` / `MiendaAmbientClouds` now supply independently authored radial-gradient clouds in the existing hero; these internal names caused no branding change. `/cloud-lab` is an isolated noindex test route. [Research](research/local-clouds.md), [implementation/validation](implementation/cloud-lab.md). Other website areas and business/demo requirements are unchanged.

Implementation choices: forest/clay/cream palette, Be Vietnam Pro and Lora, CSS/observer/queued-frame motion, original SVG mountain/vehicle art and licensed local photos. Vietnamese routes are unprefixed; English uses `/en`. See [ARCHITECTURE](ARCHITECTURE.md) for verified structure and [PROGRESS](PROGRESS.md) for actual completion/testing.

Sample provider names, products, schedules, price amounts, capacity and rooms are illustrative, not approved contracts or real availability. Sample “direct” ownership demonstrates the future model; it must not be presented as a currently operated real product. The 24-second bus/passenger loop is our original choreography, not a measured complete source cycle.

## Still required before commercial operation

| Area | Unconfirmed / missing |
| --- | --- |
| Business identity/contact | Legal entity, approved public telephone/email, meeting point/office, official domain and hosting |
| Thuận Thực operations | Approved routes, stops, direction times, capacity/class/fleet, fare source, baggage/child/cancellation terms, integration permissions |
| Suppliers | Contracts, product ownership, current inclusions/exclusions/prices, approved property/vehicle photos and content rights |
| Workflow | Staff roles, request delivery and response process, availability checks, manual confirmation/change/cancellation rules and offline settlement details |
| Production platform | Authenticated server/data store, authorization, contact-data minimization/security/retention, notification delivery, abuse prevention, backups/monitoring and legal/privacy review |

No seat map, dispatch system, bank transfer, payment gateway or provider API is implied. Do not borrow operator facts from the reference website. The public frontend/demo is reviewable; secure commercial operations remain separate work.
