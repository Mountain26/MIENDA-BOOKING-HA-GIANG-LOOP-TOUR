# New HTML materials completion and temporary images

Date: 2026-12-11. Confirmed user request: finish the additional local HTML references and generate temporary images for later replacement. Scope is the three newly supplied service listings and their existing detail links; retained homepage/navigation/logo/cloud motion and safe local demo boundary remain.

## Source-to-local map

| Supplied saved HTML | Existing local destinations | Main owned implementation |
| --- | --- | --- |
| Homestay Tà Xùa đặt phòng46nhà… | `/homestays`, `/en/homestays` | `StayPage.tsx`, `StayPage.module.css` |
| Xe cabin Hà Nội – Tà Xùa… | `/bus-tickets`, `/en/bus-tickets` | `CabinPage.tsx`, `CabinPage.module.css` |
| Thuê xe máy Tà Xùa… | `/motorbike-rentals`, `/en/motorbike-rentals` | `RentalPage.tsx`, `RentalScene.tsx`, `RentalPage.module.css` |

`Catalog.tsx` dispatches these services to dedicated pages, retaining ComboPage and the generic fallback for the other services. No new commercial route or API is introduced. Existing detail URLs, bilingual routing and domain catalog persist.

Source observations, offline screenshots and deliberate differences: [Homestay](../research/stay-local.md), [Cabin](../research/cabin-local.md), [Rental](../research/rental-local.md). Saved scripts/network were blocked, source contacts omitted. Source proprietary media/branding/provider facts and live stock counts are not imported. The existing two synthetic products per service replace commercial reference inventory.

## Completed behavior

- Homestay: numbered overlapping query/dates/guest/budget form; property/room views (two properties/four initial room choices), capacity/area/type/amenity filters, sort/reset, gallery and schematic area selector, comparison/support sections. Option/nights-aware illustrative totals. Selected room option IDs are whitelisted when hydrating the existing detail request form; unsupported IDs fall back to its default.
- Cabin: illustrated looping hero, roundtrip/oneway, route swap/from/to/date/guest controls, validation, sorted cards, chosen sample schedule, galleries/notes/comparison and detail-plan propagation. No real transport timetable or Thuận Thực fleet asserted.
- Rentals: illustrated looping hero, category and office/delivery planning, dates/quantity validation, sorting, illustrative quantity×days totals, gallery, empty/reset, comparison/clear and detail links preserving quantity/pickup. No new fleet counts or live availability claims.
- Existing native FAQ/support links, reduced motion/offscreen pausing and VI/EN copy are preserved. Contrast findings on muted text/buttons were corrected in the three scoped stylesheets.

## Six generated placeholder assets

Built-in **image_gen** was used, with no CLI/API fallback. These are fictional AI illustrations rather than verified property/vehicle photographs. Final workspace files are below; original generated PNGs are preserved outside the repository. WebP conversion uses sharp,1440×960,quality84; combined final payload about1.8MB before Next image sizing.

| Final asset | Current use |
| --- | --- |
| [stay-preview.webp](../../public/sites/hagiang/generated/stay-preview.webp) | Nếp Núi stay cover, stay gallery, combo/home cards |
| [room-preview.webp](../../public/sites/hagiang/generated/room-preview.webp) | Hiên Mây room cover, stay gallery, combo/home cards |
| [cabin-preview.webp](../../public/sites/hagiang/generated/cabin-preview.webp) | Overnight cabin listing/detail/home |
| [limousine-preview.webp](../../public/sites/hagiang/generated/limousine-preview.webp) | Daytime minibus listing/detail/home |
| [motorcycle-preview.webp](../../public/sites/hagiang/generated/motorcycle-preview.webp) | Semi-automatic sample bike listing/detail/home |
| [trail-bike-preview.webp](../../public/sites/hagiang/generated/trail-bike-preview.webp) | Manual sample bike listing/detail/home |

Exact final prompt set, provenance and filenames: [generated/manifest.json](../../public/sites/hagiang/generated/manifest.json). Existing [credits.json](../../public/sites/hagiang/credits.json) links provenance; applicable existing Wikimedia/font credits remain intact. Generated entries receive AI badges/alt/captions in listings and appropriate detail/home disclosures. They do not establish an exact manufacturer/model/property likeness.

To replace later: replace an individual file at the same path (prefer the same aspect ratio), then update manifest/credits and the AI label when it becomes an approved real photo. Central mappings live in `src/lib/travel/catalog.ts` and `src/components/sites/hagiang/data.ts`; galleries inherit central product media. Licensed landscape hero photos and original animation artwork were retained.

## Actual checks and review

`npm.cmd run check` passed lint, strict TypeScript and optimized build (75 generated outputs). `npm.cmd test` passed existing safe demo validation/pricing/persistence/status/malformed/denied/quota coverage and all14 catalog products.

Fresh standalone production preview at `http://localhost:3103`. [Integrated results](../validation/materials-completion/results.json) cover1440/390/768/1920, all three pages in both languages (24 page states), generated-media loading, no overflow/page/HTTP errors, valid/unknown room-option query handling and homepage logo/cloud/tab smoke. All64 sitemap URLs and six generated files returnHTTP200. After contrast fixes, six scoped axe page states report zero violations; contrast incomplete items still need manual review. This is not a manual accessibility certification.

Separate production interaction checks: [Stay](../validation/materials-completion/stay/local-results.json) at1440/390; [Cabin](../validation/materials-completion/cabin/browser-smoke.json) at1440/390/768; [Rental](../validation/materials-completion/rental/local-checks.json) at1440/390. These cover date errors/valid selections, counters, filters/reset, views, gallery, comparison, route/schedule/mode/detail links and reduced motion. [Source/local visual gallery](../validation/materials-completion/comparison.html) includes desktop/mobile top/results/full pages.

No known implementation blocker remains. Next: owner visual/content review and replacing AI illustrations with approved real assets. No deployment/commit/payment/live supplier integration or real customer submission. Physical-device/Safari/field-performance and real business data remain outside this validation.

Reproduction: Node24+, `npm.cmd run dev -- --port 3102`; standalone3103 is running with current copied assets. `node scripts/check-materials-completion.mjs`; individual `check-{stay,cabin,rental}-local.mjs` accept `PREVIEW_URL` and `QA_OUTPUT` to preserve source evidence. Tooling remains in ignored `temp/browser`.

## 2026-12-12 image follow-up

At the user's request, two more provisional images were created with built-in **image_gen**, converted to 1440×960 WebP and added to the same local manifest/credits:

| Final asset | Use |
| --- | --- |
| [easy-rider-preview.webp](../../public/sites/hagiang/generated/easy-rider-preview.webp) | Both Easy Rider sample products, directory image and detail gallery. The final image depicts exactly two helmeted adults on one motorcycle; no third passenger. |
| [private-transfer-preview.webp](../../public/sites/hagiang/generated/private-transfer-preview.webp) | Both private transfer sample products, directory image and detail gallery. |

The remaining SVG-backed Easy Rider and private-transfer product covers now use these images; homepage transfer cards and the homestay guide image also use the matching generated assets. Cabin, stay, rental and combo service-directory records reuse existing generated media. Tours continue using the two licensed landscape assets. Catalog badges and detail-page alt/disclosure copy identify generated media as temporary illustrations. The hand-authored animated route scenes are preserved. No tests/build were run for this follow-up; original PNG sources remain outside the repository. Replace these files with approved imagery later and update the manifest/credits and AI labels as described above.
