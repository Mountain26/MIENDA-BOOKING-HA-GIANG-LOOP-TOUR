# Saved HTML: hero curtains and ambient clouds

Research/implementation date: 2026-12-11. User-supplied material: `materials_frombase/clone-taxuabooking.com.html`. Scope is exclusively entrance curtains and ambient clouds. No live site access, source hero photo, branding, booking content or stylesheet was added to the application.

## Evidence and relation to the earlier audit

[Rendered DOM/computed styles](local-clouds/rendered-dom.json) were collected at 1440 and 390px by [inspect-local-clouds.mjs](../../scripts/inspect-local-clouds.mjs). The saved document is rendered with JavaScript disabled and all network requests blocked. Browser evaluation extracts DOM/inline/computed properties; original scripts are never executed. Layout rectangles are collected during the initial animation and are not exact timeline samples. The later source cloud screenshots freeze animation `currentTime` explicitly.

This confirms sections 1 and 4 of [animation-audit.md](animation-audit.md). The new evidence resolves construction details that the audit did not specify: radial-gradient lobes, exact nesting and the mapping of individual delays. It does not establish behavior of a source controller, a new scroll effect or any bus narrative.

### Curtains: measured saved DOM/CSS

- One absolute, full-hero, `pointer-events:none`, `aria-hidden` parent contains three sibling `div` layers: `.tx-curtain-l`, `.tx-curtain-r`, `.tx-curtain-c`.
- Side wrappers: width 62%, height 130%, top −10%, left/right −12%. Each contains seven absolute rounded blurred lobes (`data-cb`, 14px blur). Inline percentages vary the lobe positions and sizes; these are overlapping ellipses, not an image or SVG cloud.
- Each lobe uses a radial ellipse at 50% 45%, white to cool pale cyan to transparent, stops at 34/58/72%. The center uses an ellipse 70% × 60% at the middle, with an opaque pale core and translucent edge. Full inline values are retained in the evidence JSON.
- Sides: 3200ms duration, 150ms delay, `cubic-bezier(.65,0,.35,1)`, fill both. Start at translation 0/scale 1.08, keep opacity 1 through 45%, end at translation ±96%/scale 1.2, opacity 0 and visibility hidden.
- Center: 1800ms, 50ms delay, same easing/fill, opacity 1→0 and visibility hidden. Thus 3.2s is still slightly before the side animation ends at 3.35s; 5s is fully clear.

### Ambient: measured saved DOM/CSS

Six `.tx-cloud-drift` absolute wrappers sit inside their own decorative overlay. Each contains one `.tx-cloud-bob` relative full-size wrapper with 5px blur and inline opacity. Each bob contains four absolute span lobes: a low wide base plus three overlapping humps. Radial `closest-side` gradients soften the white/cool blue lobes into transparency.

| Layer | Top | Width × height (px) | Horizontal duration / delay | Bob duration / delay | Opacity |
| --- | --- | --- | --- | --- | --- |
| 1 | 56% | 220 × 92.4 | 78s / −10s | 6s / 0s | .75 |
| 2 | 63% | 150 × 63 | 62s / −38s | 7.5s / −1.3s | .60 |
| 3 | 70% | 260 × 109.2 | 95s / −62s | 9s / −2.6s | .85 |
| 4 | 60% | 120 × 50.4 | 54s / −24s | 6s / −3.9s | .50 |
| 5 | 74% | 190 × 79.8 | 84s / −5s | 7.5s / −5.2s | .80 |
| 6 | 67% | 170 × 71.4 | 70s / −50s | 9s / −6.5s | .65 |

Horizontal animation is linear/infinite from −45vw to 115vw, matching the audit's −648→1656px at 1440px. Bob is ease-in-out/infinite, Y 0→−10→0px and scale 1→1.04→1. Negative delays start each layer at a different point in its cycle; they are not a delayed entrance. Separate nested transforms prevent the bob from overwriting the horizontal movement. The saved HTML retains all six wrappers at both measured widths. Reduced-motion CSS hides the curtains and removes drift/bob animations.

## Independent Ha Giang implementation

[MiendaCloudCurtain](../../src/components/sites/hagiang/MiendaCloudCurtain.tsx) and [MiendaAmbientClouds](../../src/components/sites/hagiang/MiendaAmbientClouds.tsx) share a new CSS module. Public branding/navigation are unchanged by this task; component names follow the user's requested MIENDA working names.

Implementation choices, distinct from source observations:

- Keep the measured curtain timing, easing and fade milestones. Construct two original five-lobe banks plus a center veil; use warm ivory/sage gradients, different positions/stops and broader wrappers (78%, mobile 110%). Desktop blur 12px, mobile 7px. No source geometry or whole stylesheet is transplanted.
- Use four original five-lobe cloud groups (three on phones), responsive widths, 58/81/69/93s drift cycles and 6.8/8.6/9.4/7.8s bobs. Each has an independent negative phase. Use a 9px/1.035 bob rather than the source's 10px/1.04.
- Drift across the containing frame using container units, from beyond its left edge to beyond its right. This also works in split lab panes, and loop resets happen outside the frame. The old SVG mist moved through a smaller alternating range; these clouds now cross the valley continuously.
- Keep the existing locally licensed Velvet Ha Giang panorama and its attribution. No image/network dependency was added. [Asset credits](../../public/sites/hagiang/credits.json).
- Absolute decorative layers reserve no new layout space and inherit no pointer interaction. Side/center endpoints become hidden. Hero content, navigation, booking geometry and the original 24s illustrated journey remain intact.
- Existing hero observer pauses the new ambient animation offscreen. Reduced motion hides curtains and positions unanimated clouds in view. No timers, animation package or runtime dependency was added.

## Lab and visual differences

`/cloud-lab` is an isolated noindex route. Replay, pause/resume, exact 0/1/2/3.2/5s samples and an effects/plain comparison are available. Comparison uses the same authorized photo and copy on both sides, stacking vertically on mobile. It does not embed the saved source HTML. Seeking pauses all cloud animations through Web Animations; replay resets them to mount time, preserving their individual CSS negative delays and button focus. Reduced-motion preferences continue to apply to every control.

[Evidence gallery](../validation/cloud-lab/comparison.html) includes desktop/mobile new samples, real-time stationary pairs, the homepage, reduced motion and side-by-side research-only saved-HTML cloud samples. Source clouds are isolated over the same Ha Giang photo without source branding. Research stages have different height/overlays from the lab; they are not pixel-aligned whole-hero comparisons.

Visual review: source clouds are cooler and more white; new clouds are warmer, wider and more diffuse. At 1s the new center/side overlap makes a broad luminous veil, while the isolated source has more distinct lobe gaps. By 2s the valley opens; at 3.2s only the near-ended side effect can remain, and at 5s all entrance layers are hidden. Settled new ambient clouds read as restrained valley mist rather than the old repeated SVG scallops. Mobile retains readable settled copy and the original overlapping booking panel. The lab's text is stationary so the cloud treatment is easier to inspect; production headline timing is preserved.

## Validation and limits

See [production browser results](../validation/cloud-lab/results.json) and [implementation report](../implementation/cloud-lab.md). Frozen screenshots are exact animation times, not claims about wall-clock loading speed. Stationary pairs use real elapsed time without scrolling. Chromium viewport checks do not establish Safari/physical-device performance, accessibility certification or field Web Vitals.
