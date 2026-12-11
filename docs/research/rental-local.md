# Saved motorcycle rental page: study and adaptation

2026-12-11. User-supplied material: `materials_frombase/Thuê xe máy Tà Xùa giá từ 180.000đngày, xem xe còn trống.html`. Source `/thue-xe-may` maps to the existing `/motorbike-rentals` and `/en/motorbike-rentals`; existing detail URLs are retained.

## Observed source

[Inspection script](../../scripts/inspect-rental-local.mjs) renders the supplied HTML offline at1440×1000 and390×1000, with saved scripts disabled and all network requests blocked. Contact details are replaced and footer/contact links hidden in research evidence. These are audit alterations, not source styling. [DOM/control/timing observations](rental-local/observations.json), [desktop top](rental-local/1440-top.png), [mobile top](rental-local/390-top.png), [desktop full](rental-local/1440-full.png), [mobile full](rental-local/390-full.png).

- Dark blue/green illustrated mountain hero, glowing sun, mist, birds and small character. Breadcrumb and a large left-aligned heading precede supporting copy.
- A rounded white search panel overlaps the lower hero. Its first row has category pills (all/semi-automatic/manual/trail) and pickup/delivery segmented choices. Dates, bike minus/plus count and orange search action follow.
- The saved snapshot includes selected December dates, two source commercial bike listings and apparent availability counts. Those values are source snapshot content, not verified inventory or permission to reuse provider facts.
- Results show a count/date heading and featured/low-price sort. Vertical cards combine photo, type/promotion badges, model/provider, daily rate, quantity×days total, pickup note and booking action. On desktop two cards occupy a three-column grid. Mobile stacks the cards.
- Further content links to other services, gives rental guidance and five FAQ accordions. Public contact widgets are outside the local implementation scope.
- The saved mobile panel visibly compresses both date fields. The independent local implementation deliberately keeps them in two readable columns rather than reproducing the collapse.

Offline static DOM does not establish the source React state/controller, actual stock checks, source full-scene cycle or commercial pricing. CSS animations are observed separately from unverified live behavior. Earlier [animation audit](animation-audit.md) remains the broader reference.

## Implemented independent page

Owned files: `RentalPage.tsx`, `RentalScene.tsx`, `RentalPage.module.css`; integration into existing catalog routing is handled by the parent task. No shared navbar, logo, clouds, root layout, catalog data or booking repository was replaced.

- Original Ha Giang hero uses existing `RouteArtwork` with original mountain/bike/rider paths, warm cream/forest/clay styling and project fonts. Its existing23s bike cycle repeats; page observes offscreen state and disables all scene animation for reduced motion. No source hero image, proprietary SVG or stylesheet is imported.
- Dedicated overlapping form reproduces the source hierarchy with category pills, planned pickup/delivery, pickup/return dates and bike count. Dates must be today/future with return after pickup. Sample quantity is bounded by existing catalog capacity (currently2), matching the supported downstream demo form rather than inventing fleet counts.
- Existing two synthetic bike products replace source inventory. Type filtering, empty state/reset, price sorting, gallery previous/next and sample daily/totals work locally. No live stock count or operator is represented. Delivery displays an unverified planning explanation and maps to the supported `pickup=demo-hotel` demo preset at details.
- Dates, quantity and pickup mode carry into existing safe detail forms. No customer identity documents, real contact fields, staff submission or payment is added.
- Existing comparison capability is retained: check bikes, inspect the horizontal-scroll comparison table, clear comparison and follow model detail links. This is a useful local feature rather than a claim that source provides the same table.
- Generated-image gallery entries are explicitly badged “Ảnh minh họa AI” / “AI illustration”; other assets retain general illustration badges. Parent owns generated asset files and central catalog image mapping.
- Existing bilingual `ServiceSupport` supplies rental guidance, related-service links and FAQ. Source business names, prices, fleet quantities and contact details are not copied as Ha Giang operating facts.

## Validation

Scoped strict TypeScript and ESLint passed. [Focused development browser checks](rental-local/local-checks.json) passed at1440/390 after route integration: empty-date error, valid dates, quantity and upper bound, delivery mode, empty category/reset, price sort, gallery, two-bike comparison/clear, detail URL quantity/pickup propagation, VI page rendering and reduced motion with zero running hero animations. No observed page errors or horizontal overflow. [Desktop local](rental-local/1440-local-top.png), [mobile local](rental-local/390-local-top.png). Reproduction: `node scripts/check-rental-local.mjs` (PREVIEW_URL supported).

Parent task owns final integrated production build and cross-page validation. No physical-device/Safari/field-performance claim.
