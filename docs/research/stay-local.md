# Saved homestay HTML: research and adapted listing

2026-12-11. Source: `materials_frombase/Homestay Tà Xùa đặt phòng 46 nhà, giá từ 200.000đđêm.html`. Saved `/homestay` reference maps to existing `/homestays` and `/en/homestays`; detail URLs remain intact.

## Observed saved page

[Inspection script](../../scripts/inspect-stay-local.mjs) renders saved HTML at1440/390 with scripts disabled and network blocked; phone/email details are replaced and footer/contact links hidden before collecting evidence. These are deliberate research alterations. [DOM/text/controls](stay-local/observations.json), [desktop top](stay-local/1440-top.png), [mobile top](stay-local/390-top.png), [desktop full](stay-local/1440-full.png), [mobile full](stay-local/390-full.png).

- Illustrated landscape hero with dark blue/green sky, sun, mountains, mist, lodge and small figures. Wide left-aligned heading/body, breadcrumb and yellow uppercase service label. Saved mobile crop omits the lodge.
- Numbered white overlapping search panel: stay query/check-in/check-out, adults/children, nightly budget. A short date explanation precedes the orange search action. Mobile stacks numbered groups and keeps check-in/out side by side.
- Results heading and map action; left filter rail for type, beds, property, area and amenities. Sorting is paired with property/room view tabs and counts. Source snapshot has24 filtered property cards and87 room states; the page also refers to46 full properties.
- Wide horizontal image/gallery + description/amenities/price cards. Property cards show room-type count, capacity, live-availability claims, comparison/discount pricing and detail link. Mobile stacks image and content.
- A property comparison table and explanatory/FAQ sections follow results.

Offline controls reveal structure and saved selected states, not a working source search controller, inventory, API or live-price calculation. Source property/provider facts and inventory counts are not imported into Ha Giang data. Source image-search, contact widgets and exact map behavior were not implemented or claimed as observed.

## Implementation choices

`StayPage.tsx` / `StayPage.module.css` supply a dedicated client listing. Parent authorized a narrow `Catalog.tsx` dispatch integration for StayPage, CabinPage and RentalPage; generic catalogs and ComboPage remain. No route, shared navbar/cloud, domain catalog or safe storage implementation is changed by this listing work.

- Original project `RouteArtwork` (homestay) and `MiendaAmbientClouds` provide independently authored scenery, with observer-driven offscreen pause and reduced motion. Existing cream/sage/forest/clay style remains. Original artwork differs from the source; lodge is larger in the new composition and remains visible in the mobile crop. No source illustration or stylesheet is transplanted.
- Numbered search hierarchy/overlap and responsive form layout follow the saved page. Local date validation, dates, adults/children and nightly budget filter the existing two synthetic properties. Displayed totals are option price × selected nights, explicitly illustrative. No real availability is checked or announced.
- Property/room toggles expose2 properties/4 initial sample room types, rather than fabricated source inventory. Capacity replaces beds because the local catalog provides actual sample capacities, not bed-count facts. Property prices use the lowest option matching the active guest/capacity/budget constraints.
- Sidebar property type/area/amenity filters, sort/reset, gallery paging and mobile filter disclosure work. Area overview is an explicitly labeled schematic selector for Đồng Văn/Du Già, not a pretend map of real property coordinates. Unsupported camera/image-search is omitted.
- Cards consume catalog media. Generated assets are marked “Ảnh minh họa AI · sẽ thay ảnh thật” when a `/generated/` image is shown; original licensed fallback imagery is labeled temporary illustration. Root supplies generated images/catalog mapping.
- Detail links carry selected dates, room quantity1 and option IDs for room view. Root adds whitelisted option-query hydration in BookingRequest; details retain the synthetic request workflow. Guest selection narrows matching sample room capacity and does not collect actual identities/contact information.
- A comparison table uses the existing sample catalog. Existing bilingual ServiceSupport provides FAQ/related links. No real discounts, availability badges, reviews, property coordinates or service guarantees are invented.

## Actual scoped validation

Scoped TypeScript and ESLint passed after integration. [Local browser script](../../scripts/check-stay-local.mjs) passed dev1440/390 with date error/valid planning, four-room view, capacity filtering, reset, Du Già filter, schematic area selection, gallery, English and reduced motion. No observed page errors or horizontal overflow. [Results](stay-local/local-results.json), [desktop local](stay-local/1440-local-top.png), [mobile local](stay-local/390-local-top.png). Screenshots use existing/new temporary catalog imagery as available when captured.

Parent owns production build and integrated four-width comparison after all three services and generated assets are wired. Local checks are not evidence of production room availability, physical-device performance, manual accessibility conformance or real supplier connectivity.
