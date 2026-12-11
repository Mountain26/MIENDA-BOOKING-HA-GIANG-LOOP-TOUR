# Booking Ha Giang Loop — full-site implementation

Date: 2026-12-11. Supersedes the historical homepage-only scope. Follow the [plan](full-site-plan.md), [architecture](../ARCHITECTURE.md) and [commercial launch checklist](../PRODUCTION_READINESS.md). This is a complete navigable demo website, not a live reservation system.

## Implemented customer experience

- Public launch branding **Booking Ha Giang Loop**; future MIENDA identity remains internal. Original mountain logo, forest/clay/cream system and local fonts retained. Homepage photo/mist/cloud-curtain and original 24s journey preserved; six booking modes plus a dedicated Easy Rider entry. Product/guide actions now open real detail/article routes. Review layout honestly awaits approved feedback; no invented ratings/testimonials.
- Seven bilingual service listings with category/search/location/group filters, sort, reset and empty states. Bus departure/arrival filters match the same sample route; rental comparison supports multiple vehicles. Dates are planning inputs, not live availability queries.
- Fourteen original sample products: 3D2N/4D3N Loop tours, buses, two stays, two motorcycles, two driver packages, private transfers and combos. Shared details include licensed/original illustrative galleries with native dialog/keyboard controls, itinerary accordions, inclusions/exclusions, amenities, room/vehicle/package choices, sample schedules, provider/ownership disclosure and booking forms.
- Shared service landscapes: original transparent bus/lodge/bike/rider/car/people artwork, layered limestone mountains/road/sun/mist; native pause, bounded desktop depth, offscreen suspension and static reduced motion. Service text starts from the measured 900ms reveal pattern. The 1.4s object entrance and 40/65s mist loops are original choices; no invented source timing/library claims.
- Three original bilingual guide articles with categories/search, table of contents and related links. About, contact planner, FAQ, lookup and draft privacy/terms/booking-policy pages. Unverified business contact details are withheld; the contact planner routes visitors to relevant sample services and explicitly sends no message.
- Two locale homes and all supporting routes: **68 URLs**, with Vietnamese unprefixed and English `/en`. Shared local content and typed translations; language switches preserve page identity. Custom bilingual static404, loading, error and empty states. SSR metadata includes canonical/language alternates, OG image, article/breadcrumb structured data and a 64-URL sitemap excluding admin/lookup. No reviews or live-availability schema. Demo remains noindex/robots blocked.

## Demo booking and administration

Bookings use a shared validated repository with versioned same-origin localStorage. Only synthetic traveller choice, catalog/option/schedule IDs, dates, quantities, preset pickup/drop locations, random reference and simulated statuses persist. **No personal information, staff/provider submission, real availability hold or payment.**

Supports room nights, rental days, vehicle/traveller quantities, transport return journeys, pickup modes and additive combo customization. Schedule changes update relevant pickup/drop presets. Invalid dates/capacity/options and unavailable storage produce clear failure states; malformed records are ignored with a warning. References survive refresh and can be looked up/cancelled on the same browser.

`/demo-admin` demonstrates request filtering/details and manual state processing: new → reviewing → accepted/declined, with cancellation where allowed. “Accepted” always says demo only. Product/supplier views have search/filter and detail links, and remain **read-only**. Storage cleanup requires an explicit checked acknowledgment. No authentication claim: this public demo never contains real customers.

Typed design-only server ports cover supplier/product ownership, route/vehicle class/schedule, inventory revisions, request/items/statuses, staff roles and manual confirmation. They are interfaces, not configured server integrations. The real partner relationship with Thuận Thực does not imply inventory access; sample schedules/fares are not its verified operations.

## Reference use and differences

Reuse [animation-audit.md](../research/animation-audit.md), retained screenshots, motion observations and service-control observations. No fresh domain sweep or private endpoint access. Reference route patterns map as follows:

| Audited reference | Original local destination (plus English equivalent) |
| --- | --- |
| `/` | `/` and `/en`, preserving original Ha Giang homepage motion |
| `/xe-cabin` | `/bus-tickets` |
| `/homestay` | `/homestays` |
| `/thue-xe-may` | `/motorbike-rentals` |
| `/xe-om` | `/easy-riders` |
| `/taxi` | `/transfers` |
| `/combo` | `/combos` |
| No equivalent claimed | `/tours`, new product details, guide/support pages and demo admin |

Original branding/art, faceted peaks and compact form/card system differ deliberately. Source branded contact characters, weather widget, audio and proprietary illustrations are omitted. Service scenes use a brief independent object entrance, not a reconstructed source character controller; the homepage retains its complete original bus/passenger loop. Illustrative photos are not verified property/fleet photos. Mobile reference captures do not establish identical narrative phase timings.

## Validation record

Production lint/strict TypeScript/build and `npm test` passed. Domain tests cover pricing/date/capacity/status transitions, safe persistence/sanitization, malformed/denied/quota storage and create/reload for all fourteen catalog products. Current production browser/SEO results and visual evidence are linked below; their saved `passed` fields are the source of truth.

Final production browser result: **PASS**, all four widths, **96 page states / 26 flow records**, no observed page errors, failed assets, external runtime requests or overflow. Initial homepage CLS 0 at every tested width. All 64 sitemap URLs return 200 and unknown paths 404. Six scoped axe states have zero violations; incomplete contrast/ARIA checks remain manual work. Separate SEO/alternate/structured-data/PNG OG validation passed. These results do not certify physical-device performance or full accessibility.

- [Full browser results](../validation/full-site/browser-results.json), [SEO results](../validation/full-site/seo-results.json), [visual capture log](../validation/full-site/visual-captures.json).
- [Reference / previous homepage / current comparison gallery](../validation/full-site/comparison.html). Individual screenshots include service headers/results, detail/gallery, guides, booking saved/lookup/admin, mobile navigation, empty states and reduced motion.
- Tests exercise 1440/390/768/1920px, both languages, navigation, tabs/keyboard, filters/sort/compare, dates/validation, safe requests, persistent lookup, cancellation and admin status processing; sitemap routes and404 checked. Scoped axe results retain incomplete/manual-review items. Screenshot processing delays mean settled captures are visual states, not timing measurements.
- Issues found and repaired during QA: insufficient muted text contrast; verbose select labels; soft404 streaming; a pathname-dependent404 hydration mismatch; mobile rental comparison controls overlapped by the next card; missing brand in the root page title. Real controls and layout were fixed; tests do not force pointer interactions past overlays.

## Remaining before launch

See [PRODUCTION_READINESS](../PRODUCTION_READINESS.md). Main gaps: approved operator/supplier/contact/legal content; authenticated staff and durable server request storage; protected real contact workflow, notifications and actual manual availability/confirmation; supplier inventory adapters only if authorized; concurrency/idempotency/monitoring/backups; catalog/supplier editing; physical-device/Safari/assistive-tech/field performance review. Browser demo totals recalculate from current sample data, maximum100 records, no cross-tab transactions or cross-device sync. Outer HTML language initially VI before client sync, although localized content/metadata is rendered per route; exact locale SSR root layouts remain a pre-indexing improvement.

No deployment or Git commit. All previous uncommitted/untracked project work preserved. No other project modified.
