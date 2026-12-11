# Phase 1 — Miền Đá homepage

Implemented in the existing `hagiang-booking` Next.js project. Preview: **http://localhost:3101** while the local production server is running. Only the homepage was implemented; the six service pages remain out of scope.

This is a complete frontend experience with **local mock inventory and mock confirmations**. It does not make real reservations, hold inventory, contact providers, collect contact details or process payments.

## What was built

- Original **Miền Đá** identity, mountain/sun logo, favicon, Vietnamese copy, forest/clay/cream palette and editorial typography. Be Vietnam Pro and Lora are served locally through `next/font`.
- Scenic Ha Giang hero with licensed photography, independently drawn contour lines, two mist layers, a CSS curtain entrance and staggered text. The hero image loads eagerly at high priority; its responsive source size accounts for the tall portrait crop.
- Responsive fixed navigation, scroll progress cue and a native modal mobile menu. Homepage links target real sections; service links select a booking mode without navigating to unbuilt pages.
- Six accessible booking tabs: tours, cabin buses, homestays, motorcycles, transfers and combos. Arrow keys, Home and End work in the tablist. Fields adapt to the chosen service; dates, guest/vehicle count and end-date requirements are validated.
- Local search results, location/origin filtering, a deliberate empty state for an unsupported bus origin, service previews and clearly labeled mock confirmations. Accommodation totals account for two guests per room and selected nights; motorcycle totals use vehicle count × days; transfer totals use a per-trip price and the smaller vehicle's capacity.
- Original, layered limestone/river/road scenery, a small bus/lodge sequence and a direction-selectable, semantic sample schedule. No source artwork or branded characters were reused.
- Reusable service cards, six category filters, three original guide previews, a short editorial statement, keyboard-operable FAQ disclosures, an explanatory about dialog and a footer with attribution.
- Explicit reduced-motion fallbacks, once-only scroll reveals with a visible no-observer fallback, offscreen animation pausing and bounded desktop-only scenery parallax. There is no scroll hijacking, pinned story or ambient audio.

## Stages and ownership

1. **Hero + booking:** implemented and checked with lint/TypeScript and [Stage 1 browser results](../validation/phase1/stage1/results.json). The browser exercised stay filtering, date range entry, mock confirmation and mobile navigation. A dialog issue exposed by development Strict Mode was corrected before continuing.
2. **Rest of homepage:** added the independently owned scenery component, reusable cards, filters, guide previews, FAQ, footer and asset notices. Larger phone text, an actual Vietnamese serif font and a separate original private-transfer illustration were refined after visual inspection.
3. **Production validation:** ran the production bundle through desktop/mobile browser flows, screenshots, reduced motion, asset/error checks, layout-shift observation and axe checks. Removed the template favicon and checked the final icon and eager hero loading separately.

Main code:

| File | Responsibility |
| --- | --- |
| [page.tsx](../../src/app/page.tsx) | The single homepage route |
| [Homepage.tsx](../../src/components/sites/hagiang/Homepage.tsx) | Local search/results state and preview orchestration |
| [Hero.tsx](../../src/components/sites/hagiang/Hero.tsx), [Header.tsx](../../src/components/sites/hagiang/Header.tsx) | Hero composition, offscreen pausing, navigation and progress |
| [BookingWidget.tsx](../../src/components/sites/hagiang/BookingWidget.tsx) | Keyboard tabs, adaptive form and validation |
| [Modal.tsx](../../src/components/sites/hagiang/Modal.tsx) | Native dialog behavior, service preview, totals and mock confirmation |
| [MountainScene.tsx](../../src/components/sites/hagiang/MountainScene.tsx) and its CSS module | Original illustration, bounded parallax, vehicle sequence and sample schedule |
| [HomepageSections.tsx](../../src/components/sites/hagiang/HomepageSections.tsx) | Category tiles, filters, guides, FAQ and footer |
| [ProductCard.tsx](../../src/components/sites/hagiang/ProductCard.tsx), [primitives.tsx](../../src/components/sites/hagiang/primitives.tsx) | Cards, brand, icons, reveal and date helpers |
| [data.ts](../../src/components/sites/hagiang/data.ts) | Twelve mock products and three original guide articles |
| [globals.css](../../src/app/globals.css), [homepage-sections.css](../../src/app/homepage-sections.css) | Shared responsive design and motion rules |

Only local tool/draft files under `temp/` were excluded from ESLint/TypeScript. App code remains checked. `next dev` automatically changed the generated heading level in the existing `AGENTS.md` block; its instructions remain intact. No root dependencies were added and no other project was edited.

## How the audit informed motion

The [animation audit](../research/animation-audit.md) is evidence, not a specification to copy verbatim. All timings below describe **this implementation**, not newly discovered source behavior.

| Pattern | Implemented behavior | Evidence relationship |
| --- | --- | --- |
| Hero curtain | Two CSS mist curtains clear over 2.4 s | Inspired by the measured 3.2 s load-driven side curtains; shorter independent timing, no copied curtain asset or central-veil artwork |
| Headline | 1.2 s clipped line reveals, staggered around .55/.72 s | Uses the observed line-rise principle, with original copy/type and a different entrance schedule |
| Supporting content | 1 s copy/CTA fades; booking panel .8 s with a 1.1 s delay | Load-driven, not falsely labeled a scroll effect |
| Ambient hero mist | 62/78 s alternating CSS drift | Two subtle, independently made layers rather than six copied source layers; paused offscreen |
| Card entrance | 900 ms opacity/rise, 30 px travel, 80 ms desktop staggering | Adaptation of the observed 900 ms / 40 px reveal. IntersectionObserver is our chosen implementation, not proven source internals |
| Image wipe / hover | 1.1 s clip reveal; 700 ms hover scale | Reuses the observed duration/easing language with original assets; keyboard focus remains visible |
| Scene depth | Bounded local scroll offset, multipliers .18/.10/−.12 | Inspired by measured combo-scene depth relationships. Applied to an original homepage section, not claimed as the source's full scroll mapping |
| Vehicle story | CSS arrival → dwell → departure, 24 s desktop / 28 s narrow loop | Entire cycle/easing/repeat policy is an original interpretation; the source audit did not establish a complete exact cycle |
| Header | 300 ms color/background change; progress updates on scroll | Inspired by the observed fixed header, implemented with passive scroll listeners and one queued frame |
| Reduced motion | Immediate readable hero, static scene, no running decorative animations or smooth scrolling | Verified in Chromium; does not claim that the reference handles every effect the same way |

JavaScript frame work runs in response to scrolling, not as a continuous animation ticker. Scenery parallax is disabled on narrow screens; one mist band is removed there. Continuous scene and hero loops pause outside the viewport. Observers, media listeners and queued frame callbacks are cleaned up on unmount. **GSAP/ScrollTrigger was unnecessary** for these bounded effects and was not added.

## Route scope

| Audited source pattern | Local destination |
| --- | --- |
| Homepage hero, booking panel and featured services | `/`, with `#booking`, `#experiences`, `#featured` |
| Combo-page illustrated scene | Adapted as the original `#journey` / `#hanh-trinh` homepage section |
| Six public service search patterns | Six local booking modes and in-page result/preview dialogs |
| Travel guide / explanatory content | `#guides`, article dialogs and `#faq` |

No `/tour`, `/combo`, `/xe-cabin`, `/homestay`, `/thue-xe-may` or `/dua-don` page was created. The build exposes `/`, `/icon.svg` and Next's not-found handling.

## Validation evidence

- **`npm run check` passed:** ESLint, strict TypeScript and optimized production build.
- [Full browser results](../validation/phase1/browser-results.json): 360×800, 390×844, 768×1024, 1440×1000 and 1920×1080. No horizontal overflow, failed assets, page errors or external runtime requests were observed.
- Initial **CLS was 0 in all five local Chromium samples**. This is a local measurement, not a field-performance guarantee.
- All six search modes, required date/end-date behavior, origin/location filtering, unsupported-origin empty state, card filtering, mock room/night arithmetic and confirmation were exercised.
- Mobile menu selection/Escape/focus return, tablist Home/End, guide modal focus return, FAQ pointer/keyboard operation and the journey direction selector were checked.
- Scene transforms changed with scroll; the bus resumed from its intentional dwell at a fixed scroll position; offscreen pausing was observed. Reduced motion reported **zero running animations** and a readable hero.
- [Final build smoke and accessibility](../validation/phase1/final-smoke.json): original icon with no template favicon, eager/high-priority decoded hero, desktop/mobile homepage, open service previews and open mobile navigation. **No axe violations were reported in those tested states.** Automated checks do not establish complete WCAG conformance.
- A transient Windows `EBUSY` build failure occurred while the standalone preview held the output directory open. Stopping that preview resolved it; the final build passed. No manual output deletion or changes outside the project were needed.

Representative captures:

| State | Desktop | Mobile |
| --- | --- | --- |
| Hero | [1440×1000](../validation/phase1/1440-hero.png) | [390×844](../validation/phase1/390-hero.png) |
| Booking widget | [Desktop](../validation/phase1/1440-widget.png) | [Mobile](../validation/phase1/390-widget.png) |
| Illustrated journey | [Desktop](../validation/phase1/1440-journey.png) | [Mobile](../validation/phase1/390-journey.png) |
| Service cards | [Desktop](../validation/phase1/1440-services.png) | [Mobile](../validation/phase1/390-services.png) |
| Full page | [Desktop](../validation/phase1/1440-fullpage.png) | [Mobile](../validation/phase1/390-fullpage.png) |

Also: [mobile menu](../validation/phase1/390-menu.png), [mock confirmation](../validation/phase1/desktop-mock-confirmation.png), [reduced motion](../validation/phase1/390-reduced-motion.png), [standalone comparison gallery](../validation/phase1/comparison.html) and [comparison screenshot](../validation/phase1/comparison.png).

## Visual differences and deliberate omissions

This is an original Ha Giang homepage, **not a pixel-identical clone**. The scenic hero, staged reveal, overlapping form, layered landscape and card interaction hierarchy follow the audited patterns. The image, brand, copy, contour artwork, illustrations, editorial serif, cream surfaces and calmer clay accent are different.

The reference's desktop featured area has four columns; this homepage uses three, two at intermediate widths and one on phones. The booking panel uses squared-off soft corners and a different stagger. The combo illustration is moved into the homepage and redrawn as limestone/river scenery; the source's people, flag, mascots, weather graphic and vehicle assets are not copied. There are no testimonials presented as real customer feedback, no weather forecast, contact mascots, ambient soundtrack, chat service, map search, camera upload or account/order lookup.

The mock inventory does not change availability by date. Dates and quantities constrain and describe local sample searches; no external inventory is queried. No data is persisted across refresh. Dedicated service/detail routes, a provider-confirmation workflow, real cancellation rules, customer accounts and online payments remain unimplemented.

Physical Android/iOS performance, Safari rendering, assistive-technology testing and field LCP/INP remain unverified. The browser checks establish rendered behavior and sampled motion, not a guaranteed frame rate on every phone.

## Assets and notices

[credits.json](../../public/sites/hagiang/credits.json) records image author/source/license and original vector ownership. The footer exposes visible attribution and license links. The Ha Giang valley image is Velvet's CC BY-SA 4.0 work, with its image license retained; the road photograph is Quangpraha's CC0 work. These are independent Wikimedia assets, not reference-site downloads. CSS crops/overlays are disclosed. Local [Be Vietnam Pro](../../public/sites/hagiang/licenses/BeVietnamPro-OFL.txt) and [Lora](../../public/sites/hagiang/licenses/Lora-OFL.txt) license notices are included. No captured reference screenshot or proprietary bundle is shipped as a frontend asset.

## Run locally

From the `hagiang-booking` project folder, use Node.js 24+. This computer already has the project-local runtime installed:

```powershell
$env:Path = "$PWD\temp\node-runtime\node-v24.24.0-win-x64;$env:Path"
npm.cmd run dev -- --port 3100
```

Checks: `npm.cmd run check`. Browser checks: `node scripts/check-homepage.mjs` against the production preview on port 3101, plus `node scripts/check-homepage-final.mjs`. Playwright/axe are installed in the project's ignored `temp/browser` tooling folder.

The template uses standalone output. To run a newly built standalone bundle, first stop an existing standalone process (important on Windows), build, copy `public/` and `.next/static/` **contents** into `.next/standalone/public/` and `.next/standalone/.next/static/`, then start `.next/standalone/server.js` with `PORT=3101`. The current local preview already has those assets copied.
