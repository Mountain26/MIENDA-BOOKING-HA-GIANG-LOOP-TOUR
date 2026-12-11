# Independent UX / functionality / responsive review

Reviewer C. Baseline review: 2026-12-11. **No application files edited.** Used real Google Chrome controlled by local Playwright against frozen production `http://localhost:3101`, at 1440×1000,390×844 and representative768×1000. Compared each relevant route to its own retained public reference screenshots and `control-observations.json`, not only the homepage. Retained source screenshots are research-only; this review does not call for copying protected assets or business data.

## Immediate findings

1. **Identity/navigation inconsistency (high):** customer identity says Booking Ha Giang Loop instead of newly confirmed MIENDA. Homepage uses a dark grid mobile drawer and a transparent→scrolled header with direct category links. Service/support pages use a separate pale drawer/header and collapsed “Explore & book” menu. This reads like two products. I observed one header per page, not simultaneous duplicate headers; the implementation issue is two independent systems.
2. **Route specificity is too weak (high):** all seven services use almost the same keyword/area/date/quantity form, two generic image cards and the same three-step process block. Important selection and reassurance content is absent from listing context, even when some of it exists on detail pages.
3. **Mobile first-fold density is poor (high):** at390px, service search begins at **y644px** for combo/homestay/rental/driver/transfer. Search panels are310–322px tall. Only upper fields fit in844px firstfold. The eye traverses a large, nearly identical scene before reaching the practical control needed. See top captures below.
4. **Choices are not carried through (medium):** listing start/end date and group state are local React filter state. Card links carry only product paths; detail booking starts empty. This makes users repeat choices. Dates are honestly described as planning inputs and do not imply availability, but this does not make their loss good UX.
5. **Cards lack comparison information (high for bus/stays):** key category-specific differences are buried behind detail links, with large illustrations and repeated disclosure/highlight text occupying the card. Bus cards omit visible departure/arrival/class timeline rows; homestays have little room/amenity density; driver/transfer cards do not surface pickup/route/time tradeoffs.
6. **Missing supporting sections (high):** all service listings end in the same generic3steps and footer. No route-specific FAQ or practical pricing/conditions/help content. The source offers more than an illustrated hero and card index.

## Route-by-route matrix

All evidence below is under [evidence/reviewer-ux](evidence/reviewer-ux/). Reference paths are under `../research/animation-evidence/screenshots/`.

| Local route / reference | Baseline layout, hierarchy and missing useful content | Interaction / responsive observation | Screenshots |
| --- | --- | --- | --- |
| `/` / source homepage | Hero and overlap panel are strongest existing pieces. Homepage header/card/footer patterns differ from service shell. Branding too long and wrong. Empty honest review section is preferable to invented testimonials. | Six categories work, keyboard/menu Escape focus return sampled. Easy Rider exists as separate entry rather than main tab. Homepage form selections still lead to detail re-entry. | `1440-home-top.png`, `390-home-top.png`, `390-home-menu.png`; source `home-desktop-load-6s.png`, `home-mobile-load-6s.png` |
| `/combos` / `/combo` | Same generic card grid vs source's specific room+bus composition, per-person cost breakdown and selected room/bus controls. Missing arrival/check-in journey summary, morning/night choice, budget and room/bed/amenity comparison. | Detail add-ons exist but the listing has no coherent combination builder. No source-like trip-mode toggle or derived date summary. Search at y644 on mobile; selected cards visible much later. | `1440-combos-top.png`, `1440-combos-results.png`, `1440-combos-lower.png`, `390-combos-top.png`; source `controls-combo-before.png`, `combo-desktop-scroll-2470.png` |
| `/bus-tickets` / `/xe-cabin` | Two generic illustrated cards leave a third column empty, with no in-card trip times/timeline; sample schedules only become clear after detail click. Source exposes provider/class/route/cabin pricing structure much earlier. | From+to filter works and incompatible route gives explicit empty state (sampled). Missing listing one-way/round-trip mode, return field and earliest-departure sort. Round-trip exists only on detail. | `1440-bus-tickets-results.png`, `1440-bus-empty.png`, `390-bus-tickets-top.png`; source `controls-cabin-before.png`, `cabin-desktop-scroll-570.png` |
| `/homestays` / `/homestay` | No property-vs-room view, amenities/bed/budget filter set or room-level compact cards. Source has a substantial sidebar, amenity badges and gallery counts. Demo appropriately avoids false property photos, but using one similar lodge illustration on both cards reduces choice meaning. | Date pair and area filter exist; optional input dates do not change availability. Detail room variants are useful but disconnected from listing selection. Form starts y644 mobile. | `1440-homestays-top.png`, `1440-homestays-results.png`, `1440-homestays-lower.png`, `390-homestays-top.png`; source `controls-homestay-before.png`, `homestay-desktop-scroll-1520.png` |
| `/motorbike-rentals` / `/thue-xe-may` | Two generic cards; meaningful comparison table exists after checkbox selection. Need directly scannable engine/class/gear/pickup information and rental preparation conditions near list. | Pickup office/delivery switch present only in detail, whereas source exposes it beside list filters. Search generic area choice adds little when there is one location. Form starts y644 mobile. | `1440-motorbike-rentals-top.png`, `1440-motorbike-rentals-results.png`, `390-motorbike-rentals-top.png`; source `controls-motorbike-before.png` |
| `/easy-riders` / `/xe-om` | Source makes local trip categories/day hire/one-way route selection explicit; local page offers two generic duration packages and large decorative rider. Need clear passenger capacity, included stops, route type and pricing-unit explanation. | No pickup/drop selection or dayhire/one-way mode on listing; pickup presets exist only later in booking. Form starts y644 mobile despite long headline. | `1440-easy-riders-top.png`, `1440-easy-riders-results.png`, `390-easy-riders-top.png`; source `controls-driver-before.png` |
| `/transfers` / `/taxi` | Source gives explicit vehicle/route type hierarchy. Local private transfers share the driver/rental generic list and do not show a pickup→drop story, time/class comparison or vehicle occupancy near price. | Round-trip and pickup presets are buried in detail; source listing exposes dayhire/one-way and endpoints. Generic keyword field is less useful than endpoints. Mobile form y644. | `1440-transfers-top.png`, `1440-transfers-results.png`, `390-transfers-top.png`; source `controls-taxi-before.png` |
| `/tours` / additional MIENDA route | No exact source counterpart claimed. 3D2N/4D3N filters and detail itineraries are sensible. Listing needs a route overview, duration comparison and inclusions teaser; it currently looks like every other service. | Dates optional and unavailable for real inventory; safe disclosure clear. Missing continuity of dates/group between list/detail. | `1440-tours-top.png`, `1440-tours-results.png`, `390-tours-top.png` |
| `/tours/loop-3-ngay` / all product-detail pattern | Details contain useful inclusions/itinerary/options and honest gallery disclaimer. The dense sidebar is functional, but desktop sidebar can be tall and mobile puts a long booking form before the overview; users must scroll past many synthetic controls before understanding itinerary. | Native gallery opens/Escape tested previously and retained; demo intent is clear. Do not replace tested safe domain behavior to improve visuals. Needs clear “view itinerary / request” mobile prioritization and context handoff. | `1440-tours-loop-3-ngay-top.png`, `390-tours-loop-3-ngay-top.png`, `768-tours-loop-3-ngay-top.png` |
| `/travel-guide` / additional page | Three useful editorial cards but largely plain white/pale shell compared with distinctive travel art. Could use editorial category structure, featured story hierarchy and stronger article thumbnails. No invented source equivalence. | Search/category affordances are sensible; three articles is limited content, not functional completeness. | `1440-travel-guide-top.png`, `390-travel-guide-top.png` |
| `/about` / additional page | Honest business explanation and provider relationship; long textual composition and oldbrand repeated. No actual contact/brand story imagery. Avoid inventing operating facts. | Content readable; policy/static pages need one shared navigation appearance. | `1440-about-top.png`, `390-about-top.png` |
| `/contact` / additional page | Explicitly unconfigured contact channels; right decision not to invent contacts. Planner only routes to another page and does not contact staff. This is a commercial readiness gap, not a broken email form. | No personal data collection; maintain limitation disclosure. Form should not imply a message was sent. | `1440-contact-top.png`, `390-contact-top.png` |
| `/booking-lookup`, `/demo-admin` / demo support | Coherent safe local reference lookup/status flow. Public synthetic admin is plainly identified and must remain mock. Visual business identity still wrong. | No real customer fields. Do not expose private data while consolidating layout. Admin is local and products/suppliers read-only. | `1440-booking-lookup-top.png`, `1440-demo-admin-top.png`, mobile equivalents |

## Reference-visible density inventory

Verified from retained `control-observations.json` and screenshots, **not fabricated live behavior**:

- Combo: pickup, outbound/return, morning/night mode, adults/children, budget, derived trip/check-in strip; results contain room/bus choices and per-person cost comparison.
- Cabin: one-way/round-trip, pickup/date(s), guests, earliest/price sort; provider cards with route markers/class/price conditions.
- Homestay: search, dates, adults/children/budget, map link, property/room view switch; type/bed/property/region/amenity filters and gallery badges.
- Rental: vehicle categories, office/delivery switch, pickup/return dates, count and sort.
- Driver/taxi: route categories, dayhire/one-way switch, pickup/drop, date and sort.

Implement analogous useful **sample** capabilities and relevant sections. Do not copy source customer counts, fares, discount claims, providers or private map/availability behavior. Map/photo search can remain a disclosed omission if there is no useful mock implementation.

## Suggested focused acceptance checks

- One shared header/nav implementation, exactly one visible instance, consistent mobile dialog and transparent/light/scrolled variants.
- MIENDA everywhere public; bookinghagiangloop.com only as domain. Keep storage keys stable to preserve current synthetic requests.
- Mobile service art height should not uniformly push booking beyond the first screen. Scene silhouette/foreground/content composition should differ by route, not only a swapped vehicle.
- Add category-specific filters/modes with visible local state and useful result metadata; don't add inert controls merely to match density.
- Service FAQs and pricing/conditions should explicitly use sample data/manual confirmation boundaries. Date/group choices should survive selected-product navigation or be clearly presented as browse-only.
- Preserve accessible keyboard tabs/dialog Escape, safe local reference persistence, dates/capacity checks and no real payment.

## Scope and limitations

This independent review used local production and retained original route evidence. It did not submit to live APIs or access private/customer resources. Screenshot waits are settling windows, not source timing measurements. Motion mechanism evaluation is assigned to reviewerB. This is a critique of hierarchy/usefulness, not a claim that no further issues exist. Final after-review will be appended following changed-route inspection.

### Baseline measurement summary

Saved [observations.json](evidence/reviewer-ux/observations.json) contains32 route/width states; [form-review.json](evidence/reviewer-ux/form-review.json) records narrow form geometry/control names. No document-level horizontal overflow or runtime page errors were observed in this sample. At390px, all seven service search panels begin at y644px; homepage booking begins y572px. Mobile menu Escape returned focus in the sampled homepage state. Generic `header` tag counts on guide/about/contact include an editorial page heading; they are **not duplicate navigation bars**. Count actual navigation systems/visible instances when checking the final shared-header gate.

These functional positives do not compensate for the missing route-specific density and art direction above. Baseline screenshots demonstrate working but visually repetitive pages.

## Independent AFTER review — iteration 2

Real Chrome against `http://localhost:3100`, 2026-12-11. Application remains read-only for this reviewer. [After evidence](evidence/reviewer-ux/after-2/) retains each changed route at1440/390, representative768, and [targeted control results](evidence/reviewer-ux/after-2/controls.json). Dev screenshots include the development indicator; final production captures should omit it.

### Defects materially improved

- **One coherent navigation/brand:** MIENDA is now visible on home/service/support header; homepage and service menus use the same cream drawer and links. At390px, full menu fits viewport and native Escape focus return remains available. This repairs the disjoint dark/pale drawer design, rather than merely hiding a duplicate navbar.
- **Distinct service hierarchy:** bus highway/night scene, homestay lodge/terraces, winding driver route and combo arrival scene now differ in composition. The same giant pointed mountain template is no longer the whole identity. This is a substantial improvement, although final visual quality remains stylized and requires art-direction judgment.
- **Functional density:** service-specific discovery controls are real stateful controls. Bus round-trip reveals return date and journey summary; stays offer property/room view, budget and amenity choices; rental pickup is surfaced before detail; driver/transfer mode/destination choices and combo morning/night summary appear in context. Route support sections/FAQs and bus schedule comparison add useful depth below cards.
- **Search continuity:** tested bus round-trip start/end dates and quantity2 survive card navigation into detail. Rental hotel-delivery choice also survives. This directly addresses the baseline re-entry defect. No personal information or live booking submission was used.
- **Form/control checks:** at1440 and390, room view displays sample room variants; lower budget reduced visible property cards from2 to1; combo morning pressed state changes. Targeted script completed successfully with actual pointer controls and saved screenshots. No forced clicks through overlays.

### Concrete remaining gaps sent to lead

| Priority | Remaining observation | Evidence / implication |
| --- | --- | --- |
| Medium | Two sample products still occupy a3-column card grid at1440, leaving an empty third column. | `after-2/1440-homestays-results.png`. Dead area remains; better2-item layout or a useful comparison rail would make the page denser. |
| Medium | Room-budget filter uses the property's base “from” price, while room view still displays a950k family variant under800k budget. | `after-2/1440-stay-refinements.png`, controls.json. Either filter room variants or explicitly label filter as property “from price”. |
| Medium | Bus return date text is squeezed in the six-field1440 grid; year can visually clip around the calendar icon. | `after-2/1440-bus-controls.png`. Reflow fields or give native dates a minimum column width. |
| Medium | Day-hire / combo morning-night are planning concepts; only round-trip/rental pickup transfer into the actual demo request fields. | Disclose planning-only behavior or persist a whitelisted non-sensitive planning mode; do not claim every narrative control becomes operational booking data. |
| Low / future polish | Combo summary gives “same day / next morning” rather than a computed check-in date. | `after-2/1440-combo-morning.png`. A date preview would remove mental calculation; exact schedules remain mocked. |
| Visual tradeoff | Mobile form begins about594–608px instead of644, a modest improvement. Discovery controls/timeline add height; practical dates remain below the first844px screen. | `after-2/390-combos-top.png`, `390-homestays-top.png`, `390-easy-riders-top.png`. Useful density improved, but hero/form balance is not yet compact. |
| Visual tradeoff | Some large scene objects are cropped on mobile, notably the combo lodge; timed rider may be offscreen in settledsample. | After top screenshots. Cropping may be intentional; do not equate no document overflow with all story objects being visible. Motion reviewer should judge phase visibility. |

### Independent assessment

The changes are a **meaningful repair** of wrong identity, fragmented navigation and generic functionality. They are not evidence of a finished commercial design system just because routes build. Route-specific illustration and context are appreciably better, but list-card identity, narrow first-fold booking access and some filter semantics remain rough. Keep final report candid about those gaps and retain all synthetic-data/manual-confirmation boundaries.

After2 full traversal finished:32 route/width states, zero observed document overflow and zero captured runtime page errors. Shared mobile menu Escape focus return passed. Measured mobile search starts: combo607, bus577, homestay592, rental597, driver597, transfer577 and tours597px (baseline all644px). Desktop has one visible primary nav; narrow widths intentionally hide desktop nav and expose one menu button/dialog. See [after observations](evidence/reviewer-ux/after-2/observations.json). This supports responsive functionality, not a claim of fully polished art or physical-device performance.
