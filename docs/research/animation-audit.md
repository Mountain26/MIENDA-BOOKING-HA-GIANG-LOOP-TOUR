# Public frontend animation audit — Tà Xùa Booking

Research date: 11 December 2026. Reference: [taxuabooking.com](https://taxuabooking.com/). Purpose: inform an **original Ha Giang experience**, with comparable craft, independently created branding, and original or appropriately licensed media. This is a research deliverable, not an implemented frontend.

## Method and evidence standard

Used a real, headless Google Chrome browser controlled by locally installed Playwright. Primary viewports: **1440 × 1000 desktop** and **390 × 844 mobile width**. The mobile pass is a narrow Chromium viewport, not a physical phone or a touch-device performance test.

Each route is sampled after initial load, after settling, during slow downward wheel scrolling, after reverse scrolling, and around safe interactions. Wheel traversal uses approximately 190 px steps with 260 ms pauses; screenshots are taken at multiple positions. Reverse traversal uses smaller repeated wheel inputs rather than jumping straight to every destination. Measurements include `getComputedStyle()`, element geometry, `document.getAnimations()`, animation timing/keyframes, media elements and visible controls. Some effects continue while screenshots are encoded; screenshot names such as `load-700ms`, `load-6s` and `120ms` identify requested wait intervals, **not precise elapsed time since navigation**. Timing values below come from browser animation/style measurements unless explicitly labeled estimated.

Evidence labels:

- **Observed:** change visible in browser states/screenshots or measured state over time/scroll.
- **Measured:** browser-exposed CSS animation/transition, geometry or asset type. This can establish the mechanism without guessing from appearance.
- **Inferred:** plausible implementation technique for the future Ha Giang site, or an unverified explanation. It is not a claim about the source implementation.
- **Unverified:** behavior not established by this audit. No invented timeline, animation library, shader or scroll mapping is supplied to fill a gap.

No booking/search form was submitted. All `/api` requests, account, order-lookup, feedback and administration destinations were blocked in the audit browser. Review sections containing customer content are masked in the new screenshots. The masking preserves the section's occupied space; it is an audit alteration, not the source's visual design. Availability or other API-dependent states may consequently be incomplete. Background audio was not a research target; its DOM state is reported where relevant.

The earlier, broader navigation sweep encountered Cloudflare 1015 denials. Those failures are recorded in [the public page inventory](taxua/public-page-inventory.md); they are not evidence of page design. This focused audit uses deliberate pauses and stops if rate-limited. It does not bypass protection. The earlier discovery count of 1,298 sitemap URLs is **not** a claim that every page was inspected.

## Coverage and files

The requested route set is the homepage and the six service links in the source navigation:

| Source route | Page purpose | Main inspection targets |
| --- | --- | --- |
| `/` | Homepage | Cinematic entrance, photo/cloud layers, navigation, booking tabs, cabin journey, filtered service cards, guide cards, footer |
| `/combo` | Bus + accommodation package | Illustrated arrival scene, changing trip mode, counters, search panel, results, accordion |
| `/xe-cabin` | Sleeper-bus tickets | Search panel, bus comparison, schedules, explanatory sections and FAQ |
| `/homestay` | Accommodation listing | Search/filter layout, listing cards, photo reveals, hover, responsive grid and lower sections |
| `/thue-xe-may` | Motorcycle rental | Rental form, service cards, vehicle information and FAQ |
| `/xe-om` | Local motorcycle drivers | Route-price presentation, request panel, explanatory sections and FAQ |
| `/taxi` | Private car service | Vehicle/request panel, pricing information and FAQ |

Exact route/viewport completion, sample counts, page heights and limitations are recorded in [coverage.md](animation-evidence/coverage.md). Raw measured states: [observations.json](animation-evidence/observations.json). Deduplicated timings: [motion-index.json](animation-evidence/motion-index.json). The generated [effect catalog](animation-evidence/effect-catalog.md) lists individually detected CSS effects with their timing and sample references. The [detail pass](animation-evidence/detail-observations.json) records scene layers, same-position time samples and stylesheet evidence.

Final retained evidence: **14 primary route/viewport combinations, all HTTP 200; 331 primary screenshots + 33 detail states + 44 adaptive listing states + 42 service-control states = 450 screenshots**. All six focused service-control passes completed without locator errors. The server restart interrupted the last control pass; completed routes were preserved and skipped on resume, while the incomplete driver pass and outstanding taxi pass were finished. No public navigation sweep was repeated.

Reproduction scripts: [main browser audit](../../scripts/animation-audit.mjs), [scene detail audit](../../scripts/animation-detail-audit.mjs), [evidence summarizer](../../scripts/summarize-animation-evidence.mjs). These are inspection tools; they do not implement the product.

## Visual structure that makes the motion work

The homepage uses a real scenic photograph, dark gradients for text contrast, a pale cloud-to-page fade and a large, heavy sans-serif headline. The body font reports **Be Vietnam Pro**. Forest green, orange, warm yellow, white and very pale green/blue surfaces repeat across controls and cards. Desktop content is centered around a roughly 1160–1240 px envelope, with a compact 70 px navigation bar. The first hero is about 920 px tall in the desktop sample. The small semantic H1 is the uppercase location line; the much larger animated display lines are spans, so inspecting H1 alone would misidentify the display typography.

The search panel overlaps the lower hero. Booking category buttons sit above a horizontal field row on desktop; narrow layouts change available space, scrolling and field wrapping. The cabin section uses a dark forest panel with cream price information and an orange promotional block. Featured services use rounded white cards, photographic covers, small pill badges and prominent green prices; four columns are visible in the desktop homepage sample. Guide stories follow later. A fixed contact stack overlaps the right edge on desktop; mobile has a materially different footprint. Do not reproduce desktop overlays by merely shrinking them.

The service pages use illustrated landscapes rather than the homepage photo: layered mountain silhouettes, mist, a glowing sun, small birds/stars and service-specific foreground objects. Combo combines a bus, people and wooden house; cabin shows a bus/stop; homestay emphasizes a house/people; motorcycle rental shows a rider; taxi shows a car with headlight. The driver page's sampled frame has the landscape without a visible foreground rider, so that frame does not establish its full character choreography. Booking panels form the visual foreground. Shared scenery does not prove identical timing on every route.

## Effects and interaction patterns

### 1. Cloud-curtain entrance

**Trigger:** page load/mount; **not scroll**. **Observed:** pale, blurred side curtains initially cover much of the hero, then move outward to expose the photograph and headline. A central veil clears earlier. Returning to the top after scrolling does not by itself demonstrate a fresh entrance replay.

**Measured:** `CSSAnimation` effects `tx-curtain-l` / `tx-curtain-r`: approximately **3200 ms**, **150 ms delay**, `cubic-bezier(.65,0,.35,1)`. Side layers translate outward roughly ±96%, scale from approximately 1.08 to 1.2, and fade to zero; opacity stays at 1 through the early/middle portion. Central `tx-curtain-c`: **1800 ms**, **50 ms delay**, same easing family, opacity 1 → 0 ending with `visibility: hidden`.

**Layers/assets:** source hero `<img>`, gradient/veil layers, oversized absolutely positioned curtains, text above or between relevant layers. **Source technique:** measured CSS keyframes on DOM elements. **Ha Giang plan:** independently create restrained mist layers around a licensed Ha Giang image. Preserve readable content without animation and provide reduced-motion behavior. Do not copy the source curtain graphics or composition literally.

Evidence: [early desktop](animation-evidence/screenshots/home-desktop-load-700ms.png), [settled desktop](animation-evidence/screenshots/home-desktop-load-6s.png).

### 2. Staggered headline and supporting-copy reveal

**Trigger:** load, staggered behind the curtain opening. **Observed:** display lines rise into their visible positions; supporting copy and chips fade upward later. **Measured:** `tx-hero-line` **1200 ms**, delays approximately **1450 / 1590 ms**, `cubic-bezier(.2,.8,.2,1)`, transform `translateY(110%) rotate(3deg)` → none. Supporting `tx-hero-in` lasts **1000 ms**, with sampled delays **1300 / 1800 / 2000 ms**, Y displacement approximately **12–16 px**, opacity 0 → 1, `ease` in keyframes.

**Layers/assets:** text wrappers and clipping containers; no video required. **Technique:** measured CSS keyframes. **Plan:** separate reusable display-line and supporting-copy motion, using original Ha Giang copy. Delay only decorative storytelling; keep the booking controls promptly usable.

### 3. Search-panel entrance and booking tabs

**Trigger:** panel entrance on load; category changes on click. **Observed:** a floating, rounded search panel settles across the hero boundary. Clicking each category changes the fields, not just the selected-button color. Combo has outbound/return dates and guest count; cabin has outbound/return dates; homestay adds a name selector and check-in/out dates; motorcycle rental exposes collection/return and vehicle count; driver/taxi forms expose different day/guest or vehicle choices.

**Measured:** `homeIn` is **1000 ms**, approximately **2200 ms delay**, `ease`, starting at opacity 0 / translateY(20px). Category replacements are already visible in the first post-click capture; **a specific crossfade or sliding-panel duration was not established**. Do not invent one from the changing form height.

**Technique:** CSS entrance is established; client-side state/rendering for field changes is strongly indicated by unchanged route and replacement controls. Naming React state or a particular state machine is an implementation recommendation, not source proof. **Plan:** accessible tabs with arrow-key support and labeled fields, explicit mock search state, stable panel geometry where practical.

Evidence: [combo before](animation-evidence/screenshots/home-desktop-booking-Combo-before.png), [homestay after](animation-evidence/screenshots/home-desktop-booking-Homestay-800ms.png), [motorcycle after](animation-evidence/screenshots/home-desktop-booking-Thuê-xe-máy-800ms.png).

### 4. Continuous cloud drift and bobbing

**Trigger:** time after mount; independent of user scrolling. **Observed:** cloud positions differ while the viewport stays still. **Measured:** six `tx-cloud-drift` layers have approximately **54 / 62 / 70 / 78 / 84 / 95 second**, linear, infinite cycles with negative delays. At desktop the exposed translation range is approximately **−648 to 1656 px**. Nested `tx-cloud-bob` effects use **6 / 7.5 / 9 seconds**, `ease-in-out`, Y 0 → −10 px → 0 and scale 1 → 1.04 → 1. Blur is measured at **5 px** on sampled cloud wrappers.

**Technique:** CSS keyframes on nested DOM elements are proven for these layers. Other background objects can have changing inline transforms and must not automatically be called CSS animations. **Plan:** two or three original cloud layers are enough to create depth; desktop counts and pixel ranges should not be copied as constants across mobile widths.

### 5. Scroll-related depth, header transition and progress

**Trigger:** scroll. **Observed/measured:** the homepage header stays fixed at viewport Y=0 and changes from transparent white-on-photo to a pale surface with dark text further down. Its declared transition covers background, box shadow and color over **300 ms**, `cubic-bezier(.4,0,.2,1)`. Service-page headers report sticky positioning. A thin orange progress-like rule is visible beneath the header at scrolled positions.

**Confirmed combo parallax, separate from the homepage photo:** the detail pass measured two mountain wrappers at Y=0 when scrollY=0, then Y=36 and Y=20 at scrollY=200. They stay at those values in a second stationary sample and return to 0 after reversing to the top. The bus/lodge foreground samples add Y=−24 at that same 200 px scroll. These local deltas correspond to approximately **+.18, +.10 and −.12 px per scrolled pixel near the top**, respectively. They do not establish clamping or the mapping at every viewport/scroll depth. The source updates inline transform styles; this is evidence of a client-side scroll controller. A `requestAnimationFrame` loop is a plausible technique, not verified source code.

**Depth caution:** ambient time motion continues during scrolling. A changed cloud position between two scroll screenshots alone does not establish a parallax coefficient. A specific pin duration, scrubbed full-page timeline, continuous homepage-photo zoom or scroll-linked photo scale has **not** been established. There is no basis here for inventing a large pinned storytelling scene. No elapsed-time easing/duration applies to the observed position mapping; the scroll position is its driver.

**Likely technique:** scroll-driven class/style changes plus CSS transitions for the header; a scroll progress ratio is a plausible future implementation of the rule. **Plan:** implement the header first; use the measured scene depth relationships as a starting point for independently drawn Ha Giang scenery, with bounded transforms and no scroll hijacking.

Evidence: [scrolled header](animation-evidence/screenshots/home-desktop-scroll-570.png), [returned top](animation-evidence/screenshots/home-desktop-returned-top.png), [wheel state](animation-evidence/screenshots/home-desktop-hero-wheel-settled.png).

### 6. Service-card entrance and image wipe

**Trigger:** scrolling cards into the viewport. **Observed:** cards fade/rise and cover images reveal as their section enters. **Measured:** opacity 0 → 1 and `translateY(40px)` → none over **900 ms**; transform easing `cubic-bezier(.2,.7,.2,1)`. Sampled staggering is **0 / 80 / 160 / 240 ms**. Image `clip-path` transitions last **1100 ms**, `cubic-bezier(.7,0,.2,1)`, with corresponding delays. The `is-in` class is present on revealed elements.

**Technique:** browser reports CSS transitions; **IntersectionObserver is an inference**, not confirmed source code. An observer/class toggle is appropriate for the new site. Reveal replay policy must follow the reverse-pass evidence; do not assume reset-on-exit from a single entry capture. **Plan:** reusable reveal wrapper, visible fallback, avoid making content inaccessible if JavaScript fails.

Evidence: [entering cards](animation-evidence/screenshots/home-desktop-scroll-1520.png), [settled cards](animation-evidence/screenshots/home-desktop-service-card-before-hover.png).

### 7. Card hover, filtering and list changes

**Trigger:** hover on pointer devices; click on category filters. **Observed:** card images enlarge within clipped covers and card presentation changes subtly. Clicking Homestay / rental / all filters replaces the visible card set. **Measured:** image transform/individual scale transition is **700 ms**, `cubic-bezier(.2,.7,.2,1)`. A precise card-lift distance or filter crossfade has not been established by this primary sampler. Do not mistake hover image scaling for scroll parallax.

**Technique:** CSS hover transforms are measured; filtering uses on-page client state, with no page navigation for those controls. **Plan:** original images and inventory; card link plus keyboard-visible focus state; filtering announced to assistive technology. Hover is enhancement only, never the sole way to expose booking actions.

Evidence: [before hover](animation-evidence/screenshots/home-desktop-service-card-before-hover.png), [hover 100 ms wait](animation-evidence/screenshots/home-desktop-service-card-hover-100ms.png), [hover later](animation-evidence/screenshots/home-desktop-service-card-hover-600ms.png).

### 8. Cabin route timeline and direction switch

**Trigger:** time for the small bus/road illustration; click for outbound/return switch. **Observed:** the dark cabin panel combines stops, times, route text and a small moving vehicle. Clicking return changes stop order/times/content. **Measured:** sampled stop indicators transition background and shadow over **400 ms**, `cubic-bezier(.4,0,.2,1)`. Exact bus-loop duration and any relationship to scroll are not established by the primary capture; see detailed scene samples rather than assigning an invented speed.

**Technique:** indicators use CSS transitions. The small vehicle's renderer and driver should be established from DOM/detail samples; appearance alone does not prove SVG or a JS animation library. **Plan:** original bus illustration, semantic ordered stops, independent direction state and restrained time-driven movement. No actual vehicle tracking.

Evidence: [return before](animation-evidence/screenshots/home-desktop-journey-return-before.png), [return after](animation-evidence/screenshots/home-desktop-journey-return-800ms.png), [outbound restored](animation-evidence/screenshots/home-desktop-journey-outbound-800ms.png).

### 9. Combo landscape, arrival story and trip-mode state

**Trigger:** scene progression after mount/time; trip mode changes by click. **Observed:** a layered illustrated landscape contains an orange bus, wooden house, small figures, mountain silhouettes, mist and a sun. The bus moves between early and settled samples; people appear around the bus/house. This is a different effect from the homepage curtain. The primary before/after images establish arrival, **not the complete cycle/repeat policy**.

**Measured:** combo lead text uses opacity and `translateY(22px)` transitions over **900 ms**, delays approximately **100 / 200 / 300 ms**, transform easing `cubic-bezier(.2,.7,.2,1)`. A small flag uses `tx-flag-wave`, **1100 ms**, `ease-in-out`, skew 0 → −5° and scaleX 1 → .93 → 1. Star `twinkle` effects use approximately **2–4.8 seconds**, staggered/negative delays and `ease-in-out`.

**Additional measured scene evidence:** the orange vehicle is a **150×58 px HTML div assembly** in the desktop sample; the lodge is a separate **150×112 px div assembly**, and people are nested divs/spans. The bus transforms from approximately X=203 to X=653 while scrollY remains 0, pauses at X=653, then is offscreen around X=1700 in the later nominal 10-second capture. Person transforms/opacity change from hidden near the bus to visible, then toward the house and hidden. These samples establish **arrival → dwell/disembark → departure** during the observed window, not an exact cycle length, return loop or easing. The window is about ten-plus seconds including screenshot overhead; precise phase durations are unverified. Wheel/limb parts and headlight layers are independently styled elements, not evidence of a pre-rendered movie.

The glowing sun is a radial-gradient DOM element whose Y/scale changes at a fixed scroll position; birds are translated DOM wrappers with two rotating span wings. Stars in this scene also receive changing inline opacity, so the homepage's CSS `twinkle` timing must **not** be assigned to every combo star. Three 200%-wide mist bands have distinct changing X/Y transforms. The foreground mist, distant mountain silhouettes and people/vehicle form separate depth layers. Scene movement occurs with `animation: none` on the relevant moving wrappers and changing inline styles: a JavaScript controller is strongly supported, while its scheduling API and library are unknown. Exact solar/bird/mist periods and easing were not measured.

Evidence: [bus approaching](animation-evidence/screenshots/detail-combo-after-1s.png), [arrival state](animation-evidence/screenshots/detail-combo-after-3s.png), [after departure](animation-evidence/screenshots/detail-combo-after-10s.png), [scroll depth](animation-evidence/screenshots/detail-combo-scroll-200.png), [same scroll after waiting](animation-evidence/screenshots/detail-combo-scroll-200-stationary.png), [reverse to top](animation-evidence/screenshots/detail-combo-reverse-top.png).

**Plan:** create a new Ha Giang limestone/river/road illustration with independently drawn vehicle, people and lodge. Use a compact, inspectable scene controller for the observed arrival/dwell/departure pattern; use CSS for small independent ambient loops. Exact phase lengths, looping policy, character choreography and easing remain **future design choices**, not copied source measurements.

Evidence: [early combo](animation-evidence/screenshots/combo-desktop-load-700ms.png), [settled combo](animation-evidence/screenshots/combo-desktop-load-6s.png).

### 10. Result cards and accordions on service pages

**Trigger:** result cards mount/load or enter rendered content; accordion toggles by click. **Measured:** an observed combo result card uses `fade-up` **350 ms**, `ease`, translateY 16 → 0 and opacity 0 → 1. This does **not** prove scroll is its trigger: it can be a mount animation. Accordion before / early / settled states are captured on service pages. Do not assign a measured height animation if the screenshot only shows open/closed content.

**Plan:** native details/summary or an accessible disclosure component. Animate only if measurement supports the effect and content remains reachable under reduced motion. API-dependent result refresh is outside this audit; the future prototype should use explicit mock data.

### 11. Guide-card image reveal

**Trigger:** scroll entry. **Observed/measured:** lower guide covers expose `clip-path` transitions lasting **1100 ms**, `cubic-bezier(.7,0,.2,1)`, with sampled **100 / 200 ms** offsets. They share the reveal language of service covers rather than requiring a new cinematic engine. **Technique:** CSS transitions measured; observer trigger inferred. **Plan:** reuse the same image-reveal primitive with original editorial content.

### 12. Navigation dropdowns and mobile menu

**Trigger:** explicit menu click; hover sampled independently. **Observed:** dropdown state is tested separately before hover, after hover and after click, so hover is not assumed equivalent to opening. The first mobile interaction loop had a locator timeout after opening the menu; a separate detail pass **successfully opened and closed** it and exercised all six booking tabs. The phone-width menu is a full-height dark-green panel with a two-column service tile grid, expandable guide/about groups, language options, and a bottom utility bar. It is not the desktop dropdown resized. Exact menu-slide displacement or transition duration was not established by the detail node whitelist, so no number is invented.

**Plan:** semantic buttons with `aria-expanded`, Escape dismissal, focus return and sensible focus order. Use original information architecture covering tours, buses, homestays, motorcycles, transfers and combos. Exclude the source's account/lookup/partner workflows unless separately scoped.

Evidence: [desktop hover](animation-evidence/screenshots/home-desktop-nav-hover.png), [desktop click](animation-evidence/screenshots/home-desktop-nav-click-800ms.png).

Mobile evidence: [before opening](animation-evidence/screenshots/detail-home-mobile-menu-before.png), [open](animation-evidence/screenshots/detail-home-mobile-menu-open-settled.png), [closed](animation-evidence/screenshots/detail-home-mobile-menu-closed.png), [homestay tab](animation-evidence/screenshots/detail-home-mobile-tab-Homestay.png), [taxi tab](animation-evidence/screenshots/detail-home-mobile-tab-Taxi.png).

### 13. Weather badge and hint

**Trigger:** mount and continuous time; hint appears after delay. **Measured CSS:** `wx-in` **700 ms**, ~100 ms delay, `cubic-bezier(.2,.8,.2,1)`; rays `wx-spin` **16 s linear**; sun `wx-bob` **2.6 s ease-in-out**; ornaments `wx-swing` **1.8 s** with phase offsets; eyes `wx-blink` **4.2 s**; cloud `wx-drift` **6 s**; ring `wx-ring` **2.2 s ease-out**; hint `wx-hint` **450 ms**, then `wx-nudge` **1.6 s** with ~600 ms delay.

**Layers:** an inline SVG is present and its weather parts have CSS classes. **Technique:** CSS animating SVG/DOM elements is proven. No weather-data endpoint was accessed. **Plan:** optional, low-priority original weather/season illustration; never present mock weather as a real forecast.

### 14. Fixed contact characters, tooltips and halos

**Trigger:** entrance on mount; continuous time for pose/face/hand/body loops; hover scale; periodic tooltip/pose changes. **Observed:** small character illustrations accompany desktop contact buttons; speech bubbles change, body parts move and a ring pulses. **Measured CSS families:** `chPop` **350 ms** with 0/60/120 ms entrance staggering and overshooting `cubic-bezier(.3,1.5,.5,1)`; `chBubble` **300 ms ease**; body `chFloat` **4 s**; `chSway` **1.4–1.8 s**; `chLegs` **1.2 s**; `chTalk` **.5 s**; `chHalo` **1.8 s ease-out**, scale 1 → 1.55 and opacity .5 → 0; hearts rise/fade over **1.2–1.4 s**. Other individually measured pose effects are indexed in the effect catalog.

**Technique:** layered DOM/CSS animation is established for sampled character spans. Pose/message scheduling may be JavaScript; its interval is not proven by a few screenshots. **Plan:** do not copy these branded characters, their clothing artwork, speech or contact destinations. If needed, independently commission a Ha Giang motif and reduce competing loops. Persistent controls must not cover the booking form on mobile.

### 15. Sound control

**Trigger:** a first user interaction can change audio state in the observed session. **Measured:** an `<audio>` element is paused before the desktop navigation click and playing after it; `autoplay` is false in the DOM. The corner equalizer uses `txbEq` **900 ms**, staggered ~0/100/200/400 ms, scaleY .25 → 1, `ease-in-out`. This does not establish the complete audio-consent policy across clean sessions.

**Plan:** omit ambient audio initially. If introduced later, use an explicit user-operated sound control and licensed audio. No source soundtrack is to be copied.

### 16. Service-specific search modes, steppers and sorting

A focused, read-only control pass captures each action at an early and a settled state. [control-observations.json](animation-evidence/control-observations.json) retains field configurations, button styles and screenshots. In its screenshot names, `action-0`, `action-1`, etc. refer to the sequences below.

| Route | Click sequence tested | Observed result / evidence boundary |
| --- | --- | --- |
| Combo | Morning trip; increase adults; decrease adults | Trip mode becomes selected (`aria-pressed=true`); adult field changes 2 → 3 → 2. Dates remain unchanged in the sample. The form's receipt-day summary is visual UI, not proof of availability. |
| Cabin | One way; return; lowest-price sort | One way removes the return-date field; return restores it. Sort state is captured. No seat request is submitted and backend sorting is not certified. |
| Homestay | Lowest-price sort; highest-price sort | Selected sort/card presentation is captured. No upload, camera permission, map lookup or real room availability was requested. |
| Motorcycle rental | Delivery; collection at shop; manual-clutch category; all | Mode/category selection and card/result state are captured. No customer address is entered. Selected category changes can produce an empty list under the public sample inventory. |
| Local driver | One-way segment; whole day; sightseeing category | Destination prompt changes from optional to choose a destination for the one-way mode, then back for whole-day mode. Category state changes in place. |
| Taxi | One-way segment; whole day; sightseeing category | Same optional/required-destination presentation pattern; selection state captured without sending a trip request. |

**Trigger:** click. **Measured:** representative buttons declare **150 ms**, `cubic-bezier(.4,0,.2,1)` transitions, including color/background/border. This declaration is not evidence that every listed property actually changes. Form-field inclusion, counts and filtered content update as client state; no measured panel-height animation, spring or shared-layout morph is claimed. **Layers/assets:** ordinary form controls and result cards, with the illustrated hero behind the form. **Likely implementation:** state changes plus CSS selected-state transitions; no animation library is needed for this pattern.

Evidence examples: [one-way bus fields](animation-evidence/screenshots/controls-cabin-action-0-700ms.png), [return restored](animation-evidence/screenshots/controls-cabin-action-1-700ms.png), [adult increment](animation-evidence/screenshots/controls-combo-action-1-700ms.png), [rental delivery mode](animation-evidence/screenshots/controls-motorbike-action-0-700ms.png), [taxi one-way mode](animation-evidence/screenshots/controls-taxi-action-0-700ms.png).

## Renderer and library findings

| Technique | Evidence and confidence |
| --- | --- |
| CSS keyframes | **Confirmed:** browser reports `CSSAnimation`, names, keyframes, delays and durations for curtains, headline, clouds, stars, weather and character parts. |
| CSS transitions | **Confirmed:** `CSSTransition` and computed declarations for reveal opacity/transform/clip-path, hover scale, header and timeline dots. |
| JavaScript state | **Observed/inferred:** form fields/filter content and route times change in place after click. A particular framework implementation is not established by state replacement alone. |
| JavaScript continuous animation | **Strongly supported for the combo scene:** same-position inline transforms/opacity change on bus, people, sun, birds and mist while their CSS animation is none. Exact scheduler/library is not identified. Scroll-linked mountain/foreground values are measured separately. |
| SVG | **Confirmed present:** weather parts are inline SVG; decorative/list icons are also SVG. **The sampled combo vehicle/lodge/people are HTML div/span assemblies**, not one exported SVG, video or Lottie composition. |
| Raster image | **Confirmed:** homepage hero is an ordinary `<img>` with cover sizing and object-position around 50% 60%, not a background video. Original URL is retained only as research evidence; it is not licensed for reuse by this audit. |
| Video | No hero/video element in the sampled public page states; customer-review media are intentionally excluded. This is not a claim that the entire domain contains no video. |
| Canvas | No canvas detected in the primary sampled states. A canvas/shader recreation is unjustified by this evidence. |
| Lottie | No Lottie custom element/class marker detected in sampled states. Bundled/renamed use cannot be categorically ruled out. No positive evidence warrants choosing Lottie. |
| Lenis / GSAP / ScrollTrigger / Framer | No exposed Lenis/GSAP/ScrollTrigger globals or named script URLs detected in primary samples. Bundling can hide library names; this is **absence of evidence**, not proof that none is present. No Framer-specific implementation is claimed. |

## Ha Giang implementation plan — prioritized by visual impact

This is a plan only. The starter application is restored; the earlier partial draft is parked under ignored `temp/prototype-draft/`. No frontend implementation is active as part of this audit.

| Priority | Planned component/effect | Impact and implementation approach | Acceptance condition |
| --- | --- | --- | --- |
| P0 | Original art direction and asset manifest | Independently branded Ha Giang identity; licensed landscape photography; original limestone/river/road/lodge artwork. Record author, license, source and edits per file. | No source logos, photographs, characters, artwork, soundtrack or proprietary bundles shipped; attribution/license obligations met. |
| P0 | Hero composition and entrance | Layered image/gradient/mist; CSS curtain and staggered text primitives, responsive typography/crop. Preserve the observed distinction between load reveal and ambient loops. | Compare fresh/settled desktop and mobile; no text permanently hidden; controls remain usable. |
| P0 | Booking panel and six service modes | Accessible tabs and field configurations for tours, buses, stays, motorcycle rental, transfers and combos. Mock data/search only. | Every visible control works locally; state survives tab changes as intentionally designed; no private API or real booking/payment call. |
| P1 | Original illustrated journey | Small independent Ha Giang scene, separating ambient CSS loops from any timed vehicle/people sequence. Do not invent source pinning or scroll narrative. | Known initial/active/settled/reduced-motion states; no overflow; below-fold CPU cost constrained. |
| P1 | Reveal and card primitives | Shared 900 ms fade/rise and 1.1 s cover wipe as research starting points; 80–100 ms stagger; 700 ms hover image scale. Tune original design rather than copying source selectors/code. | Real wheel down/up and keyboard navigation verified; content visible if motion is disabled or observer fails. |
| P1 | Header and journey direction state | Scroll-dependent header colors and lightweight progress cue; independent outbound/return data. | Same visual state on scroll down/up; no layout jump; semantic route stop list. |
| P1 | Responsive behavior and accessibility | Reflow search, cards, scene and navigation at narrow widths; native form semantics; focus, Escape, touch targets, contrast, screen-reader state. | Test 360/390/768/1440/1920 widths, keyboard-only and reduced motion; no horizontal page overflow. |
| P2 | Detail pages, guide reveals and disclosures | Reuse shared card/reveal/disclosure language; original mock inventory and Ha Giang guides. | Detail links, FAQ and mock confirmation work; status unmistakably says no real reservation. |
| P3 | Seasonal badge and optional helper illustration | Independent, quieter motif; original assets; no fake real-time forecast or copied contact stack. | Does not obscure content, distract from forms or misrepresent live data. |
| Deferred | Online payment, real inventory, accounts, private integrations | Outside this phase. | No implementation or external submission. |

Future implementation should expose small design/motion tokens, keep effect ownership in reusable components, and use transforms/opacity for continuous motion. Test clip-path and blur on actual mobile hardware before choosing counts or blur sizes. Pause offscreen loops, cancel frame callbacks on unmount and respect `prefers-reduced-motion`. These are proposed engineering safeguards, not claims about the reference site's implementation.

## Limitations and remaining verification

- Coverage is the explicit route/viewport set, not every locale, every homestay, every article or the entire public domain.
- API blocking intentionally limits live availability, geolocation suggestions and any remote results. No customer/order/authentication flow was inspected.
- Customer-review content and media were deliberately masked; their animation behavior is outside scope.
- The first homestay traversal was shortened by lazy-loaded image height growth. A separate adaptive-height pass records the actual bottom at desktop/mobile widths; see [adaptive-scroll.json](animation-evidence/adaptive-scroll.json). The primary table preserves the original shortfall rather than silently calling it complete.
- In the tested reduced-motion homepage states, cloud drift changes to a zero-duration/no-transform computed animation, and curtain effects are suppressed. This confirms specific handling for those CSS effects, not complete compliance of all JavaScript scenes or decorative widgets. Restoring `no-preference` can restart CSS entrance animations during a media-query change; that is not evidence of scroll replay.
- Nominal screenshot delays are not laboratory stopwatch measurements. Exact CSS durations/easing are stronger evidence than screenshot-name timing.
- Headless Chromium at a mobile width does not establish touch gesture behavior, iOS Safari compatibility, a smooth 60 fps on a phone, or reduced-motion support outside the tested states.
- An observer implementation, library name, scene cycle length, parallax speed, spring or shader remains unverified unless documented by retained measurements. Visual resemblance alone is insufficient.
- Source screenshots and DOM-derived measurements are research evidence. They are not an asset license and will not be embedded in the Ha Giang frontend.
