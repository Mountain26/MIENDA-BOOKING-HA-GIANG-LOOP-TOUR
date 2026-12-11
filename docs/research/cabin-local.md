# Saved cabin HTML study and Ha Giang implementation

2026-12-11. User material: `materials_frombase/Xe cabin Hà Nội – Tà Xùa giá vé & chỗ trống.html`. Route map: source `/xe-cabin` → existing `/bus-tickets` and `/en/bus-tickets`; existing detail routes remain intact.

## Observed saved layout

[Inspection script](../../scripts/inspect-cabin-local.mjs) renders the saved DOM/CSS with scripts disabled and every external network request blocked. Contact phone/email text is omitted; footer/contact links are hidden in evidence. [Observations](cabin-local/observations.json), [desktop top](cabin-local/1440-top.png), [desktop full](cabin-local/1440-full.png), [mobile top](cabin-local/390-top.png), [mobile full](cabin-local/390-full.png). Captures freeze exposed CSS animations at6s. A saved document does not establish the original JavaScript search controller or real inventory behavior.

- Pale70px navbar, dark dusk sky, layered mountains, glowing yellow moon/sun, tiny birds/stars and a bus at a roadside pickup sign. Large left-aligned heading and explanation sit over the scene.
- Rounded white search panel overlaps the scene: roundtrip/oneway choices, pickup selector, departure/return dates, passenger counter and orange search action. Source pickup list contains many provinces, not verified Ha Giang operating routes.
- Results show a trip/date summary, eight source operator cards and an earliest-departure/lowest-price toggle. Desktop uses three columns. Cards have image, operator/route, departure/arrival, cabin configuration, a return badge and price/action panel.
- Comparison table lists outbound time/pickup, return time and roundtrip/oneway fares. Explanatory travel content, related services and FAQ follow.
- The saved narrow viewport shows compressed/overlapping date and counter fields. This is recorded as a source-state limitation; the local mobile layout deliberately gives fields enough room instead of copying that collision.

The earlier [animation audit](animation-audit.md) establishes independent time-driven service scenery and homepage cloud mechanisms. It does not establish that the entire cabin source narrative shares our original24s/22s controller. The local implementation reuses existing original artwork rather than importing the source drawing or bundling the stylesheet.

## Implemented choices and differences

- `CabinPage.tsx` / `CabinPage.module.css` export `CabinPage({locale})` for parent integration. No navbar, shared/global CSS, route resolver, inventory, detail forms or demo repository are edited by this section.
- Existing original `RouteArtwork` bus scenery provides a22s infinite arrival/dwell/departure cycle; its existing24s door animation remains independent. Local observer pauses scenery/ambient motion offscreen, and reduced motion disables scene animations. Original Ha Giang palette, typography and user-approved cool clouds are retained. No replay/pause UI is added.
- Search has roundtrip/oneway, from/to selectors, desktop swap direction, dates,1–12 travellers, error messages and local filtering. From/to choices are limited to sample catalog locations. No private endpoint or source availability request runs. Returning to one-way clears return-date propagation on the next search.
- Two existing synthetic bus/limousine products replace the reference's eight real operators; a full-width two-column desktop grid makes appropriate use of the small sample catalog. Morning/overnight descriptions, capacities, dates and all fares remain labeled illustrative.
- Card galleries, schedule/pickup choices, expandable notes and price/guest subtotal work locally. Displayed prices are always sample one-way fares. A roundtrip planning choice does not invent a combined fare or guarantee a matched return schedule. Existing details receive `start`, `end`, `quantity`, `mode`, `from` and `to` query choices and keep the safe synthetic request workflow.
- Images come from the shared catalog; the parent task supplies temporary generated photos. Cards explicitly label them AI illustrations, not a real operating vehicle. Actual source operator names, prices, fleet photos, pickup addresses and availability badges are not used as Ha Giang business data.
- Shared `ServiceSupport` supplies relevant explanatory content/FAQs and related service navigation. Comparison table uses only the three existing sample schedules and two products, not source operator facts.

## Validation

Scoped TypeScript and ESLint passed after final implementation. [Development browser smoke](cabin-local/browser-smoke.json) passed at1440/390/768 against port3102: empty date error, valid roundtrip, route filtering, traveller count/query, image change, notes expansion, one-way return-field removal, pickup/schedule change, detail navigation, English sort, reduced-motion0running scene animations and no observed page/HTTP errors or horizontal overflow. [Desktop local](cabin-local/1440-local-top.png), [mobile local](cabin-local/390-local-top.png) were reviewed; artwork framing was adjusted so the bus remains visible above the overlapping form. Development overlays are not part of product graphics. Final production checks/build remain owned by the parent task and must be read from its final report; this source study does not claim a production sweep.

Stable UI selectors for integration: `#cabin-title`, `#service-search`, `[data-cabin-product]` / `[data-product-id]`; VI buttons “Tìm vé mẫu”, “Một chiều”, “Khứ hồi”, “Giờ đi sớm”, “Giá thấp”; labels “Điểm đi”, “Điểm đến”, “Ngày đi”, “Ngày về”, “Số khách dự kiến”; card “Ảnh xe tiếp”, “Chọn chuyến mẫu”, “Xem & chọn vé mẫu”. English equivalents are rendered on `/en/bus-tickets`.
