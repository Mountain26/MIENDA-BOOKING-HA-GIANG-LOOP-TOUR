# Hero and illustrated journey revision

Implemented 2026-12-11. Scope: homepage hero, its booking panel presentation and illustrated journey only. Miền Đá identity, six business categories, mock search logic, other homepage sections and routes remain as before. No backend, payments or real reservations.

## Evidence and design choices

Used the existing [animation audit](../research/animation-audit.md) and its retained desktop **1440×1000** / mobile **390×844** screenshots. No fresh reference crawl or private endpoints were needed. Audit screenshots are research evidence only, never application assets.

| Area | Previous local implementation | Current implementation |
| --- | --- | --- |
| Hero entrance | 2.4s curtain; two ambient mist bands | Original SVG cloud banks, side curtains **3.2s + .15s delay**, `cubic-bezier(.65,0,.35,1)`; center veil **1.8s + .05s**. Timings start from measured reference values. |
| Hero depth | Restrained photo/gradient | Four desktop mist layers (three mobile), separate **54/62/78/95s** lateral loops and nested **6/7.5/9s** bob/scale. Mobile removes blur and the highest layer. Licensed local photo retained. |
| Typography | Two understated headline lines | Larger headline with three staggered spans: **1.2s**, delays **.9/1.05/1.2s**; copy **1s + 1.4s**; CTA **.8s + 1.7s**. Delays deliberately shorter than the audited 1.45/1.59s text starts. |
| Booking prominence | Smaller labels; delayed panel entrance | Panel visible from first paint, no entrance opacity/transform; warm top edge, stronger shadow, green category pills, larger fields and submit. Existing keyboard tabs, validation and six search modes preserved. |
| First-fold geometry | Hero 850px desktop / 755px mobile; widget begins at 792 / 720px | Hero **770 / 650px**; widget begins at **664 / 572px**. Less empty space; no new text/control collision in reviewed captures. |
| Journey | Small bus, simple mountain silhouettes, no passenger sequence | Independently drawn faceted limestone layers, terraces, river, winding elevated road, sun/birds, two mist bands, detailed lodge/stairs, **210px desktop / 142px mobile bus**, door and three walking passengers. More compact intro and schedule. |

### Deliberate journey choreography

**Original implementation choices**, not measured source durations: a **24s repeating CSS timeline**, eased arrival/departure `cubic-bezier(.3,0,.2,1)`; bus approach .72–4.8s, stationary 4.8–15.6s, departure 15.6–21.12s, offscreen until repeat. Door opens 5.52–6.48s, stays open through 13.68s, closes by 14.4s. First passenger appears at 7.2s, walks toward the lodge through 12.96s, fades into it by 13.92s; other passengers follow at .7s offsets. Limb steps use a separate .5s alternating animation.

The audit supports **arrival → dwell/disembark → departure**, but does not establish the source's exact complete cycle, loop policy or easing. No claim that these timings reproduce its controller.

Ambient mist uses separate 28/36s CSS loops. Scroll depth uses separate wrappers, a passive listener and queued `requestAnimationFrame`; bounded desktop depth multipliers +.18/+.10/−.12 start from measured local reference deltas. No pinning/scrubbed bus story, GSAP, video, canvas or Lottie was needed. The original bird/sun artwork is static; their full source motion is not reproduced.

Native **pause/resume** freezes choreography and ambient loops; **replay** resets the illustration while preserving button focus and pause state. The scene pauses offscreen. Mobile disables parallax. Reduced motion shows readable copy and a parked bus with visible passengers, hides entrance curtains/replay controls and runs no scene animations. Reserved scene/photo heights avoid geometry changes during animation.

## Validation and comparison

- `npm.cmd run check` passed: ESLint, strict TypeScript and optimized Next production build under local Node 24. No new package dependencies.
- Production Chrome/Playwright checked 1440/390px, with 360px overflow/geometry sanity coverage: no page errors, failed assets or horizontal overflow; measured initial local CLS **0**.
- Six local booking modes tested at desktop/mobile with relative future dates; expected mock results pass. Booking tab can be selected while the hero entrance runs. Stationary-scroll samples verify bus approach, stop, visible walking passenger and later departure. Pause, replay focus, direction switch and mobile parallax suppression pass.
- Reduced-motion desktop/mobile captures and tested scene have no running animations. Scoped axe results and frame sampling are in [browser-results.json](../validation/motion-revision/browser-results.json). Browser accessibility sampling is not a full manual accessibility certification; headless frame intervals are not physical-device performance evidence.
- Before and after real local captures: [before](../validation/motion-revision/before/captures.json), [after](../validation/motion-revision/after/captures.json). Each includes scroll offsets/timestamps. Hero entry/early/settled, full booking form, journey entry/arrival/disembark/departure recorded at both widths. Labels identify requested waits; screenshot/font processing adds elapsed time.
- [Reference / before / after gallery](../validation/motion-revision/comparison.html), [desktop hero](../validation/motion-revision/comparison-1440-hero-settled.png), [mobile hero](../validation/motion-revision/comparison-390-hero-settled.png), [desktop journey](../validation/motion-revision/comparison-1440-journey-stop.png), [mobile journey](../validation/motion-revision/comparison-390-journey-stop.png). Reviewed at actual viewport widths. The mobile audit's settled combo image is reused where it has no phase-matched screenshot; this does not prove identical narrative timing.

## Remaining differences / limits

Miền Đá keeps its forest/cream palette, serif accent, Ha Giang photo and separate journey/schedule composition. Reference branding, commercial illustrations, contact characters and weather widgets are absent by design. Original cloud banks are stylized SVGs rather than source artwork. The journey has deliberately taller limestone peaks and a more prominent vehicle/lodge; it is pattern-inspired, not a pixel replica. Source sun/bird/flag/headlight choreography is not reconstructed. The bus direction toggle changes mock schedule content, not the decorative story's travel direction.

No physical phone, Safari, assistive-technology session or field LCP/INP profiling was performed. Browser tooling still lives in ignored `temp/browser`; the new scripts follow the existing local setup. All mock booking features remain non-transactional and unsuitable for live availability/reservations.
