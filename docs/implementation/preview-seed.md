# Seeded owner preview and responsive card collections

Implemented locally, 2026-12-12. Latest authorized scope combines fictional preview data/mobile pagination with the preceding sun, Combo host and form-spacing requests.

## Confirmed requirements

The owner explicitly requested more invented inventory, star reviews and replies from the business to see the whole project. Mobile card groups should display one card at a time, swipable or automatically advancing; long lists should be paginated. The sky should rise once rather than replaying with each vehicle cycle. Combo's host should meet cabin guests, lead them inside and come back out. Combo/Cabin forms need more separation from their result headings.

## Implemented choices

- 48 public products,8 per service;2 retired Tour products remain in the domain catalog only to preserve historical synthetic-record validation. Existing IDs are retained. New deterministic variants share existing locally hosted imagery. Templates match their service class and schedule locations; none of these values is verified supplier inventory.
- 36 fictional review stories with varied3–5-star scores and36 branded owner replies, in Vietnamese/English. Homepage, service and product pages show review cards; product cards show derived service star summaries. A concise line identifies the fiction used for layout review. There are no verified-purchase badges, invented real customers, review posting endpoints or aggregate-rating/review SEO markup.
- `CardCollection.tsx` / `.module.css`:6 visible cards per desktop page; one full-width card per mobile viewport; native scroll snap and manual previous/next. Automatic advance is4.5s while visible, with pause/play. Interaction/focus stops automatic movement. Reduced motion disables automatic motion; offscreen/hidden-page guards prevent advancing unseen content. Offscreen cards are inert. Item/filter/view/breakpoint changes reset the selection.
- Shared rails wrap service listings, room views, related products, home experience/product/guide cards, journal cards, departures, reviews and supporting information groups. Relevant mobile comparison tables have a bounded scroll height.
- Combo/Stay category filters are deduplicated after adding inventory. Homepage direct-child styles were adapted to card wrappers. Existing search/filter/sort/detail/plan-save behaviors remain.
- `ComboArrivalStory.tsx` repeats a14s arrival/greeting/escort/return sequence. The host starts and ends at the cabin pickup, guests enter the lodge and the host comes back down. `HomeLodgeRig.animatedEntry` allows the Combo door to animate without changing homestay's independent light story.
- Shared sky rise is one finite10s CSS animation with its final raised state retained. Glow no longer cycles. Actor loops, birds and fireflies remain independent. Reduced motion shows a raised sky object statically.
- Measured form-to-result gaps:36px desktop,28px mobile, both languages on Combo and Cabin.

## Actual validation

[Preview browser results](../validation/preview-seed/results.json), `node scripts/check-preview-seed.mjs`, run against the Pages static export:

- 24 listing states:6 services ×2 languages ×1440/390px;8 choices per service, desktop6→2 pagination, one-card mobile geometry/inert state, manual scroll/next, owner replies and fiction label, no page overflow.
- Homepage36 review cards and all tested mobile card groups remain one viewport wide; no aggregate-rating structured data.
- Automatic advance, pause persistence and filter/reset behavior; form-gap measurements.
- Sky remains raised/visible after10s at18/28/42s. Combo host leads guests toward the lodge, disappears while inside and returns to the pickup point by13.8s.
- 130 sitemap URLs return200 and no retired Tour URL is enumerated. Zero observed page/HTTP errors in this pass.

[Hosting/menu checks](../validation/github-pages/results.json) pass130 URLs, eight representative routes, mobile navigation parity, image loading and client navigation/reload. ESLint, strict TypeScript and Pages export pass (141 outputs); domain tests pass for all50 archived/current products. The initial final seeded-plan check incorrectly assumed Combo always displayed an end-date field; the fixture now follows the fields actually presented. Final scoped data-refresh checks pass all six eight-choice services, every tested mobile card group, desktop page2 → seeded detail → save → lookup → reload, with zero errors; see finalDataFollowUp in the preview result.

All inserted records are fictional content for owner review. Nothing was sent to a customer/provider, no personal contact fields or backend/payment were added, and no commercial readiness is claimed. Changes remain local/uncommitted; GitHub Pages is still the earlier published revision. Next: owner review at http://localhost:3102/combos and the homepage.
