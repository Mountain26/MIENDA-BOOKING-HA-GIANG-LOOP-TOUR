# Family homestay and service follow-up

Implemented locally, 2026-12-12, following the [scene revision](scene-stories.md).

Confirmed requirements: correct Easy Rider's bottom green gap and Easy Rider/transfer copy contrast; homestay shows a family of three with a child arriving before the parents, meeting a host, entering, lights coming on, then the host returning outside. Remove Tour Ha Giang pages and on-page source/credit UI. Six service pages have separated high/low birds. Latest user steering preserves plain faces and adds a moon rising from behind the mountains.

Implementation choices:

- Override the obsolete -14px Easy Rider art translation, keeping the canvas flush with its hero. A foreground text shade and dark story-label surface improve contrast without replacing the shared landscape.
- New `HomestayFamilyStory.tsx` uses a 14s timeline: child arrives first, parents join, host greets and leads the family up the stairs, family disappears into the door, windows/lanterns turn on, host comes back down. Walking/running joints stop during the greeting. The mobile vignette and shorter lower fade keep the family clear of the copy/form.
- `HomeLodgeRig` has optional animated window/lantern/door hooks used only for the homestay arrival; home/Combo keep their prior lighting.
- Seven birds use independent CSS durations, delays, altitudes and vertical drift rather than moving as a common cluster. The moon and its glow share a rising wrapper drawn behind the ridge paths. It fades at the reset instead of visibly jumping back below the hills. Offscreen/document-hidden and reduced-motion paths remain.
- `SceneCharacter` omits eye dots, per the user's steering.
- Public `services` and `publicCatalog` omit archived Tour data. VI/EN listing and two detail routes are absent; navigation, directories, card recommendations and CTAs point to remaining services. Homepage featured selection uses categories rather than numeric indices. Archived data remains for old synthetic-record/domain validation; it is not available as a public tour route.
- Source/credit panels and links are absent from customer/footer/about/terms/lab presentation. Existing licenses and provenance files remain; root head links `/sites/hagiang/credits.json` with `rel=license`. No customer/persistence/server feature was added.

Actual final checks passed: ESLint, TypeScript, npm test (all14 archived/current domain products), Pages export69 outputs, and 48 bilingual service/viewport states with10 family phases. Moon rise, plain faces, independent birds, reduced motion, hero alignment, absent credit UI, all58 sitemap URLs and six retired Tour URLs were verified with zero observed page/HTTP errors. Hosting/menu/image/navigation checks also pass. No known implementation blocker.

Validation is in [browser results](../validation/family-refinement/results.json). Script: `node scripts/check-family-refinement.mjs` after `npm run build:pages` with the repository prefix. It covers six services × VI/EN × four widths; canvas alignment and copy-label surfaces; family phases and light changes; independent bird direction/altitude; rising moon/plain faces; reduced motion; absent credit UI; all58 sitemap URLs and six retired tour URLs returning404. [Hosting/navigation checks](../validation/github-pages/results.json) cover mobile menu parity, images and client navigation/reload.

Build output is69 framework entries. The original full-domain test still covers all14 archived/current products; public catalog now has12. The initial export caught old homepage featured-card array indexes after Tour retirement; these were replaced with category-based selection before successful export. Detector's `child-bounce` advisory refers to intentional running gait displacement with linear timing, not elastic UI easing.

Current work is local/uncommitted, including the preceding scene changes. Review http://localhost:3102/homestays and /easy-riders. No publication, physical-device performance or commercial booking readiness is claimed.
