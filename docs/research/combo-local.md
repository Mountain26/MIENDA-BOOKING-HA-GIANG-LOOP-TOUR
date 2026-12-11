# Local combo HTML study and implementation

Date: 2026-12-11. Material supplied by user: `materials_frombase/Combo Tà Xùa xe cabin khứ hồi + homestay trọn gói.html`. Source-to-local mapping: saved `/combo` reference → existing `/combos` and `/en/combos`. Existing combo detail URLs are retained.

## Observed reference

[Inspection script](../../scripts/inspect-combo-local.mjs) renders the saved document at 1440 × 1000 and 390 × 1000 with original scripts disabled and all network requests blocked. [DOM/text/animation observations](combo-local/observations.json), [desktop](combo-local/1440-top.png), [mobile](combo-local/390-top.png), [desktop full](combo-local/1440-full.png), [mobile full](combo-local/390-full.png).

Research captures omit source contact details and hide the footer/contact links; this is an audit alteration, not the source layout. Integrated production results and current review gallery are in [the parent report](../implementation/navbar-combo-revision.md).

- White 70px desktop header with direct service links, dark green brand/action text and orange highlights. Shared navbar is handled by the parent task.
- Illustrated sky, hills, drifting mist, cabin bus and stilt lodge span the full hero. The saved state presents a dark sky and low clouds. On mobile the bus remains prominent while the lodge is outside the crop.
- Three numbered search groups overlap the scene: journey (pickup, outbound/return dates and night/morning choice), group (adult minus/plus counter and child selector), price budget per guest.
- Under these fields, a compact departure → check-in → return summary and night count lead to the orange search action. Night mode describes next-day check-in; morning describes same-day check-in.
- Results use a narrow left filter panel and wide horizontal cards: image/gallery, property/room and transport selections, a pale pricing column and action. Sorting/other view tools sit above cards. Mobile stacks fields, sidebar and cards.
- Explanatory content, related service links and native-looking question/answer sections follow results.

The offline snapshot contains original DOM and CSS, not executable state-controller evidence. It records selected dates and a 21-card state, but offline button clicks cannot establish live search behavior, inventory availability or pricing. Some source hero copy remains hidden by saved controller/reveal state despite being present in the DOM; the implementation deliberately shows readable copy. The source whole page includes commercial property/provider data, customer contact widgets and private submission flows; none is imported as Ha Giang business data.

## Independently implemented choices

Files owned: `src/components/travel/ComboPage.tsx`, `ComboScene.tsx`, `ComboPage.module.css`; `Catalog.tsx` now delegates only `service === "combos"` to the dedicated page. All other catalogs retain the prior implementation. No shared nav/CSS, root routing, catalog data, booking repository or request form was rewritten.

- Recreated the form/overlap/results hierarchy with independent CSS and responsive layouts. Cream/sage/forest/clay colors, original Ha Giang copy and project fonts are preserved.
- New scene uses original limestone paths plus existing original BusRig/LodgeRig/PersonRig; ambient gradients reuse MiendaAmbientClouds. Source bus/lodge graphics, hero image, branding and stylesheet are not copied. The new sky is pale daytime green rather than the saved source's blue night sky.
- Original 24s bus approach → stop/door/passenger departure → offscreen departure repeats infinitely. Negative ambient phases remain independent; scene pauses offscreen. Reduced motion removes scene animation and keeps parked bus/passengers visible. No pause/replay buttons are introduced on combo.
- Two existing synthetic Ha Giang combo products replace the source's 21 commercial listings. Search validates dates and at least one planned stay night; evening check-in shifts by one day, morning remains same-day. Adults/children counters, budget, destination/package filters, sorting and reset work locally.
- Pickup is a planning selection only, not a claim of a real route or collection service. Date/night planning does not reprice the existing sample package. A visible disclosure keeps this distinction explicit.
- Cards support previous/next illustrative image, expandable itinerary and links to existing detail/customization forms; selected valid dates and group quantity carry to those forms. Existing detail page remains responsible for safe synthetic saving. No real customer details, provider lookup, staff delivery, real availability or payment is added.
- Card room/operator dropdowns, live maps, image search, copy/share tools and real provider prices from the source are not reproduced. Existing detail forms provide the supported sample package customization instead; cards make that action explicit.
- Existing bilingual ServiceSupport supplies relevant FAQs and related service links. No source phone numbers, property names or endorsements are copied.

## Validation

Scoped `npm.cmd run typecheck` and ESLint on the three components/inspection script passed. Development Chromium screenshots at 1440 and 390 showed no horizontal overflow; [desktop local](combo-local/1440-local-top.png), [mobile local](combo-local/390-local-top.png). An English mobile dev smoke passed empty-date error, valid-date search, adult counter, price budget reducing two cards to one, image gallery change, quantity in detail URL, no browser errors/overflow and reduced-motion static bus. Seeking bus animation to 5s then 29s produced the same transform with iteration 1 and infinite iterations. The imported BusRig door reports `door-open`, duration 24000ms, infinite iterations. Production build and integrated motion/navigation/interaction evidence belong to the parent task's final validation, not this initial visual pass. Source/local top captures differ deliberately in copy visibility, sky palette, original illustration and real-vs-synthetic inventory.
