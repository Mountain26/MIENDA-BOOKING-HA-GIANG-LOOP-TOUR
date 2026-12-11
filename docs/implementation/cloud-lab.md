# Scoped cloud implementation

Date: 2026-12-11. Confirmed user scope: research the supplied local HTML's curtains/clouds, independently implement reusable components, integrate only these effects into the current homepage and add an isolated test route. No redesign of other sections, booking logic, navigation, branding or business integrations.

Completed: `MiendaCloudCurtain`, `MiendaAmbientClouds`, shared scoped gradients/motion, hero integration and `/cloud-lab` with replay, pause, frozen samples and same-photo effects/plain comparison. VI and EN share the hero. Licensed existing Ha Giang photo retained. Original journey animation untouched. No root dependencies added.

Research, exact source mechanism, independent choices and visual differences: [local HTML cloud study](../research/local-clouds.md). Original [audit](../research/animation-audit.md) remains intact.

Validation:

- `npm.cmd run check` passed: lint, strict TypeScript, production build with 75 generated outputs including `/cloud-lab`.
- `npm.cmd test` passed the existing demo domain suite and all 14 catalog products.
- [check-cloud-lab.mjs](../../scripts/check-cloud-lab.mjs) runs against a fresh standalone production preview. Widths 1440/390/768/1920: exact paused animation-time assertions at 0/1/2/3.2/5s, clear/hidden entrance endpoints, replay focus, pause/resume, effects/plain comparison, real-time drift/bob at fixed scroll, no overflow or browser/HTTP errors, unchanged VI/EN hero rendering, booking click/keyboard tabs during the entrance, real CTA click and navigation.
- Reduced-motion checks on lab and home: curtains hidden, no ambient animations; replay does not override the preference.
- Initial home CLS measured by browser observer: 0 in the tested widths. This is a local sample, not field-performance evidence.
- [Screenshots/gallery](../validation/cloud-lab/comparison.html), [measurements](../validation/cloud-lab/results.json), [saved HTML DOM](../research/local-clouds/rendered-dom.json). Screenshots at the five requested times plus stationary A/B, comparison, homepage and reduced motion at desktop/mobile.

No known implementation blocker remains. Owner visual review is next. Physical devices, Safari, manual assistive-technology review and real performance profiling remain untested. The rest of the website retains its pre-existing demo/production limitations. No deployment, commit or live data submission.

Preview: `http://localhost:3103/cloud-lab` (standalone). Dev: `http://localhost:3102/cloud-lab`. To reproduce captures use `PREVIEW_URL=http://localhost:3103` with `node scripts/check-cloud-lab.mjs`; browser tooling remains in ignored `temp/browser`. To regenerate local research run `node scripts/inspect-local-clouds.mjs` (network blocked inside the browser).
