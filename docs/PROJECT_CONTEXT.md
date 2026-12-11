# Project context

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
