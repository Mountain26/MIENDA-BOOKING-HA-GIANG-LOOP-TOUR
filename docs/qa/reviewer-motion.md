# Independent reviewer B — motion and interaction audit

Reviewer: motion/interactions, 2026-12-11. **Read-only application review**. Baseline real production Chrome at localhost:3101, before the lead reconstruction. Headless Playwright at1440×1000 and390×844; sample waits are nominal and encoding adds elapsed time. No source site APIs, customer data or new reference crawl. Reference claims come from the retained [animation audit](../research/animation-audit.md), its screenshots and control observations.

## Critical judgment

The service scenes are animated entrances to **static illustrations**, not route-specific moving stories. Settled views of every service have the same two CSS mist loops. Bus, people, lodge, bike and car are one SVG subtree per scene: the whole subtree fades/translates35px over 1.4s and then stays still. Changing the noun does not create a journey. The richer 24s bus/door/passenger story exists on the homepage below the fold but is absent from the actual combo service hero. This is the largest motion/content mismatch with the verified reference evidence.

Screenshots and browser-exposed animation records are in [baseline-observations.json](evidence/reviewer-motion/baseline-observations.json). Every route has early/settled/scroll200 frames; desktop also has a later stationary frame. No completed frame is inferred from CSS alone.

## Route-by-route matrix

| Local → retained reference | Actual observation / comparison | Defect and priority | Demonstrating local evidence |
| --- | --- | --- | --- |
| `/` → reference home | Cloud curtains, nested drift/bob and staggered lines exist. Running animations remain after entrance; this is livelier than service pages. Below-fold journey has an independent 24s bus/people sequence; new timed samples show moving approach, stationary bus with visible walking passenger, then moving departure. | Preserve this base, but unify its transparent→scrolled header with service navigation. Large stylized scalloped clouds look graphic rather than atmospheric; stronger timing alone cannot fix art quality. P1. | [early](evidence/reviewer-motion/1440-home-early.png), [settled](evidence/reviewer-motion/1440-home-settled.png), [scroll](evidence/reviewer-motion/1440-home-scroll200.png) |
| `/combos` → `/combo` | At settled and later(~10+s) samples the bus/lodge/people remain in exactly the same foreground transforms; only two mist bands move. Reference detail evidence establishes arrival→dwell/disembark→departure at fixed scroll, not an exact cycle. | **P0:** build a deliberate independent narrative on combo itself, not only on homepage. The source's cycle/durations are unknown; clearly label new choices. No children/room-budget/trip-mode controls in listing; customization only on detail. | [settled](evidence/reviewer-motion/1440-combo-settled.png), [later](evidence/reviewer-motion/1440-combo-later.png), [depth](evidence/reviewer-motion/1440-combo-scroll200.png) |
| `/bus-tickets` → `/xe-cabin` | Same static orangebus entrance ascombo, no route-specific foreground cycle/timeline in hero. Reference has an actual bus-stop composition and one-way/roundtrip/return-date search. | **P0/P1:** stage a highway/stop/departure composition; expose useful trip mode before detail; no need to fabricate source bus-cycle duration. | [settled](evidence/reviewer-motion/1440-bus-settled.png), [later](evidence/reviewer-motion/1440-bus-later.png) |
| `/homestays` → `/homestay` | Same mountain/depth/mist timing; lodge/people frozen after whole-object entrance. Source retained frames show lodge plus human scene and richer stay controls/listing modes. | **P1:** hospitality story needs terrace/light/people layers, with gentle meaningful activity. Separate room/guest/budget controls, amenities/FAQ help give motion a purpose. | [settled](evidence/reviewer-motion/1440-homestay-settled.png), [later](evidence/reviewer-motion/1440-homestay-later.png) |
| `/motorbike-rentals` → `/thue-xe-may` | Same whole-object entrance; bike/rider does not traverse, steer, wheel-rotate or interact afterward. Source has a rider/vehicle/flag/headlight assembly; precise full choreography not proven. | **P1:** detailed bike-and-road arrangement with original departure/setup rhythm. Listing lacks source-style pickup/delivery toggle; those choices exist only later on booking detail. | [settled](evidence/reviewer-motion/1440-motorcycle-settled.png), [later](evidence/reviewer-motion/1440-motorcycle-later.png) |
| `/easy-riders` → `/xe-om` | Same still bike/people rig after entrance. Source primary driver frame alone does not prove moving rider; control evidence proves dayhire/one-way route mode changes. | **P1:** give rider/passenger a deliberately designed story, without claiming it reproduces unverified source choreography. Route/duration/group modes need useful interaction state. | [settled](evidence/reviewer-motion/1440-driver-settled.png), [later](evidence/reviewer-motion/1440-driver-later.png) |
| `/transfers` → `/taxi` | Same mountains/mist, single staticcar; no pickup/route scene. Source taxi frame contains car/headlight; controls expose dayhire/one-way and destination changes. | **P1:** arrival/pickup/drive composition; useful route/vehicle/mode choices at listing. Original timings must remain identified as design. | [settled](evidence/reviewer-motion/1440-taxi-settled.png), [later](evidence/reviewer-motion/1440-taxi-later.png) |
| `/tours` → no exact audited equivalent | Same hero with lodgepeople object rather than an exploratory travel sequence. Functional category filters3D2N/4D3N exist. | **P1:** maplike windingroad/landscape exploration, not a lodge-only object swapped into generic background. | [settled](evidence/reviewer-motion/1440-tours-settled.png), [later](evidence/reviewer-motion/1440-tours-later.png) |
| Product details, guide/static/lookup/admin → no exact reference claim | Native galleries/accordions and local booking status flow have meaningful actions. Separate route pages work; passing these actions says nothing about illustration polish. | Retain logic. Use one shared nav; strengthen card image entrances where they support discoverability. No need for decorative continuous loops on policies/admin. | Existing full-site evidence; outside this review's timed service scene sample set. |

Mobile counterparts use `390-<name>-early/settled/scroll200.png` in the evidence directory. All service foregrounds remain static after the entrance on mobile too; bounded depth is intentionally disabled, an appropriate performance choice.

## Measured local mechanics, distinct from reference evidence

- Browser animation records show local service text **900ms** with 100/200/300ms delays; whole SVG **1400ms +400ms**, X35→0/opacity; veil **1800ms +50ms**; independent ambient mist **40/65s**. These are current local measurements/implementation values, not verified equivalent source durations.
- At fixed scroll, [foreground-proof.json](evidence/reviewer-motion/foreground-proof.json) confirms both the outer foreground and child SVG remain identity transforms in two settled samples on all seven service routes. The first broad sampler used an incompatible module-class selector for its optional foreground field; those fields are null, so use this follow-up proof and screenshots rather than those fields. At wheel 200, the depth CSS variable is bounded and the distant/near/foreground move independently of elapsed time. Separation is technically sound but does not supply a foreground story.
- Pause on service pages stops the two mist loops. It cannot pause the nonexistent stationary foreground story. Reduced-motion combo renders static content with no running animations in tested Chrome; appropriate fallback.
- Shared card fade/rise exists, and images hover-scale over 700ms. However **the measured 1.1s image wipe is absent from service Catalog cards**: global wipe rules target `.reveal .product-image`; Catalog uses a scoped `.cover` instead. [Interaction proof](evidence/reviewer-motion/interaction-proof.json) confirms hover matrix scale1.045 after800ms and clip-path none on both image/cover. [Before hover](evidence/reviewer-motion/1440-combo-card-before-hover.png), [hover](evidence/reviewer-motion/1440-combo-card-hover.png). Add a scoped compatible wipe rather than claiming inherited motion.
- Homepage header has scroll-color/progress behavior. Shared service header has a separate implementation/static light treatment. Exactly one navbar is rendered per current route, but the navigation systems/styles differ. Consolidate implementation without stacking both headers.

## What to preserve / what not to invent

Preserve native keyboard forms, real local filters, persisted safe demo flow, reduced motion and offscreen pausing. Reference has verified 3200ms curtain,1200ms staggered lines,54–95s drift,6/7.5/9s bob,900ms card reveal,1100ms wipe and700ms hover. Source combo depth has local+.18/+.10/−.12 relationships. None prove a universal fullpage pinned timeline, GSAP, Lottie, video, exact vehicle loop period or complete per-route character story. New route-specific choreography should be documented as original.

Positive homepage sequence evidence: [approach](evidence/reviewer-motion/1440-home-journey-arrival.png), [disembark](evidence/reviewer-motion/1440-home-journey-disembark.png), [departure](evidence/reviewer-motion/1440-home-journey-departure.png). These are actual local states; the precise24s cycle is local original choreography, not source measurement.

## After-change independent recheck

Pending lead's new preview. This report will be appended with actual changed-route frames/remaining defects; no success claim yet.



## Independent AFTER recheck — iteration 2

Rechecked real Chrome at **localhost:3100** on1440×1000 and390×844, all seven service routes. App remained read-only. [Measured states](evidence/reviewer-motion/after-iteration2/observations.json) and 60 new route/timed/reduced/wipe screenshots retained in `evidence/reviewer-motion/after-iteration2/`.

### Material improvements observed

- Seven compositions now differ in road layout, ridge paths, palette, setting and foreground. Bus uses a night highway/stop; homestay has terraces/laundry/lodge; riders use a winding road; transfers show pickup; combo contains bus/lodge/passenger story. It is no longer one identical triangle background with a swapped object.
- Actual stationary-time motion exists. Combo bus approaches at3.5s, is stopped with passenger visible at8.5s, and moves out by18s at both widths. The measured transforms/opacity in JSON establish the sequence. This24s cycle remains **original choreography**, not a source duration claim.
- All14 normal route×width combinations: replay retains focus, pause freezes sampled part transforms, offscreen scene is inactive with no running scene animations, desktop scroll depth updates to160px and mobile remains0px. These safeguards pass.
- New shared MIENDA header replaces visibly inconsistent brand/header implementations in reviewed pages.
- Catalog image wipe is now attached to the actual cover; [wipe-proof](evidence/reviewer-motion/after-iteration2/wipe-proof.json) and early/settled PNGs verify clip-path changes, addressing the baseline missing effect.

### Defects still requiring a fix

| Severity | Actual after evidence | Finding |
| --- | --- | --- |
| High | [Reduced combo390](evidence/reviewer-motion/after-iteration2/390-combos-reduced.png); other reduced route frames | Reduced-motion CSS resets `transform:none` on **all SVG descendants**, destroying static `g transform=translate/scale` placement. Bus/people disappear or collapse and lodge is offleft.0 running animations is technically true but visually broken. Reset only animated rig transforms; preserve structural SVG transforms. |
| Medium/high | [Bus3903.5s](evidence/reviewer-motion/after-iteration2/390-bus-tickets-3500ms.png), [bike3903.5s](evidence/reviewer-motion/after-iteration2/390-motorbike-rentals-3500ms.png), [rider3908.5s](evidence/reviewer-motion/after-iteration2/390-easy-riders-8500ms.png) | Booking overlap clips vehicle wheels/lower body. Pause/replay overlaps focal vehicle area. Lift mobile art or rig and relocate controls; do not claim complete focal-object framing yet. |
| Medium | [Bike3908.5s](evidence/reviewer-motion/after-iteration2/390-motorbike-rentals-8500ms.png) | Bike has entirely left frame by8.5s; scene is emptyroad for much of the19s loop. More stationary/dwell time or shorter absence would preserve route identity. |
| Medium | RouteArtwork CSS+bus timed frames | Bus route22s travel cycle shares BusRig door with24s door cycle, causing phase drift on repeats. Scope door animation tocombo or align its period/phase withbus. |
| Quality gap | [Easy Rider14408.5s](evidence/reviewer-motion/after-iteration2/1440-easy-riders-8500ms.png), combo passenger frames | Wheels/spokes and people limbs remain static while whole rigs translate. People slide rather than walk and vehicles glide; no independent wheel rotation/gait. Motion now has story beats but remains visibly synthetic, below polished character-animation quality. |
| Quality gap | Combo3908.5s | Lodge partly clipped onright and passengers tiny, limiting legibility of the arrival/host story. Perspective and travel direction are still simple linear translations, not path-following; no source-equivalence claim is justified. |

The bus/bike/car periods, movement distances and route-specific choreography are newly authored choices. Retained source evidence supports particular combo progression and measured entrance/depth patterns; it does not prove equivalent full cycles for every source route. No claim of visual completeness or source parity from passing safeguards.

Lead notified with concrete screenshot paths. Remaining fixes require independent follow-up frames before closing the quality gates.


## Final independent recheck — iteration 3 production

Frozen production preview **localhost:3101**, four repaired focal routes (bus, rentals, Easy Rider, combo) at1440×1000 and390×844, normal and reduced motion. Read-only application review. [Final measured states](evidence/reviewer-motion/after-iteration3/observations.json),26 screenshots in `evidence/reviewer-motion/after-iteration3/`.

### Repairs now verified

- **Reduced-motion structural failure fixed.** Structural SVG placement survives; parked vehicles and lodge/three passengers are visible,0 running scene animations. [Combo390 reduced](evidence/reviewer-motion/after-iteration3/390-combos-reduced.png) is now a coherent scene, unlike iteration2's off-left lodge/absent bus.
- **Mobile focal clipping materially fixed.** At8.5s dwell, bus, rental bike and combo bus measured100% of their SVG-group bounding boxes within the scene/viewport and above the form; Easy Rider99.5% (small shadow extent). All visible vehicle wheels are present in reviewed captures. [Bus390](evidence/reviewer-motion/after-iteration3/390-bus-tickets-8500ms.png), [rental390](evidence/reviewer-motion/after-iteration3/390-motorbike-rentals-8500ms.png), [rider390](evidence/reviewer-motion/after-iteration3/390-easy-riders-8500ms.png).
- Mobile controls moved left, clearing focal vehicles. Lower mist opacity improves vehicle/road visibility. Combo lodge now fully recognisable onphone rather than largely cropped.
- Rental bike remains visible at8.5s; longer dwell addresses the conspicuously empty-road state from iteration2. Rider also remains parked/legible through its dwell.
- Bus route door is static while traveling, eliminating the22/24s phase drift. Combo retains its coordinated24s arrival/stop/passengers/departure. Actual stationary samples confirm approach3.5s, visible passenger at8.5s and later departure18s.
- Added local leg-skew articulation and bus wheel spokes improve rigid sliding. Pause freezes sampled part geometry across400ms at all eight normal route×width combinations. No page errors, no observed horizontal overflow, exactly one header in every sampled state. All eight reduced states have0 running scene animations.

### Quantitative visibility caveat

Visibility is intersection of SVG part bounding box with viewport/scene and the top of the overlapping searchform; it measures clipping, not subjective art quality or occlusion by transparent mist. At8.5s desktop bus/combo vehicle100%, rental96.2%, Easy Rider93.4%. The cropped area is largely lower shadow/bounds; the screenshots show complete wheels. Mobile bus/rental/combo100%, Easy Rider99.5%. Departing parts intentionally leave the scene and are not expected100% visible at18s.

### Candid remaining quality gaps

No newly observed **must-fix accessibility/content blocker** remains in these repaired normal/reduced scenes. The work is materially better than the static shared template, but I would not call it reference-level character-animation polish:

- Desktop pause/replay pills still overlap the front-wheel area in rental/Easy Rider at dwell. Controls work and content remains readable; moving them away would improve staging. [Desktop rider](evidence/reviewer-motion/after-iteration3/1440-easy-riders-8500ms.png).
- Bus wheels have animated spokes; **BikeRig spokes remain static** while the whole bike translates. Combo bus wheel spin also continues while parked, unlike a physically grounded stop. Leg movement is a simple group skew, not alternating articulated steps. These are visible animation-craft gaps, not fabricated source requirements.
- Foreground paths still use simple translated/scaled rigs rather than wheels following the curved illustrated road; some approach/departure phases can appear to glide. The long stationary dwell is useful for product legibility but is not itself rich interaction.
- Rider/people stay stylised and faceless. Landscape contour lines are more original and route-specific, but the shared muted vector palette remains restrained. Further quality improvement requires drawing/rig refinement, not extra entrance timing or larger loops.

Final verdict: **major defects repaired; distinct functional scenes and coherent normal/reduced states are demonstrated. Visual parity with the inspiration is not established.** Original cycle/easing choices remain disclosed; no source full-cycle timing claim. This targeted final pass did not repeat every policy/detail/admin route or physical-device/Safari testing; earlier full-route reviewer coverage and lead QA remain separate evidence.
