# Service scene and owner-preview revision

Implemented locally on 2026-12-12. This is the latest owner-authorized visual/copy revision, following the mobile-navbar correction.

## Confirmed requirements

- Left-align Combo hero text and reuse its background for the service pages.
- Homepage return bus faces left and enters from the opposite side, with boarding in normal chronological order.
- Clear 10–15s repeating vehicle/character interactions: rental handover, two Easy Rider pickups, private-car boarding, walking/greeting and occasional handheld Ha Giang signs.
- Remove the floating cabin flag and make birds travel in flocks from left to right.
- Remove repeated demo/sample/AI presentation labels; provisional content is acceptable for the owner's overall review.

## Implemented choices

`ServiceMistScene.tsx` now supplies the same sky colors, ridges, sun/glow and fireflies for all seven service pages. Service-specific grading overlays were removed. Mobile canvases fill the complete hero; foreground groups scale independently so the bus, lodge and two-bike pickup remain visible. Homestay's foreground sits lower to clear its longer heading/description.

New `ServiceSceneStory.tsx` composes the foreground stories. New `SceneCharacter.tsx` anchors figures at their feet, with separate legs, arms and seated/standing poses. The shared clock is **14 seconds**, original choreography rather than a measured reference-site duration:

| Story | Sequence |
| --- | --- |
| Combo / Homestay | Bus arrives, door opens, two guests walk toward the lodge, greet the host, then enter; the bus continues. One guest carries a pole/flag attached to their hand. |
| Cabin | Bus arrives at a grounded Ha Giang stop sign; waiting guests walk to the door and board before departure. Detached flag removed. |
| Motorcycle rental | Staff arrives on a bike, dismounts, greets the waiting guest and offers a key. The guest approaches the saddle, changes to a helmeted seated pose, and rides away; staff steps back and waves. |
| Easy Rider | Two helmeted drivers arrive on two bikes with rear XE ÔM signs. Two waiting guests approach, mount the pillion seats, and leave with the drivers. |
| Private transfer | Car arrives, door opens, guest approaches/boards and becomes visible inside; the door closes before departure. |
| Homepage return | Switching direction remounts the scene, mirrors the bus rig while keeping its lettering readable, drives right-to-left using forward-time keyframes and walks passengers from lodge to the correct mirrored door. Outbound retains left-to-right travel. |

Joint movement, body bob, greeting and mounted-pose visibility are coordinated with the story clock. Birds use a translating flock wrapper and separate wingbeats. Offscreen and hidden-page pausing and static reduced-motion compositions remain. Homepage cloud entrance is unchanged.

Presentation cleanup removes image badges, repeated notices and the old demo vocabulary in VI/EN listings, detail labels, homepage content, FAQs and plan/lookup/admin copy. Existing catalog values and images are **provisional owner-review assumptions**, not verified supplier inventory. Provenance remains in the generated-image manifest and credits. Browser-only save/lookup still explains the actual operation at the action; no contact-data fields, staff delivery, reservations or payments were added. IDs and storage schema are unchanged.

A flow check also found an existing conditional raw anchor after saving a plan that omitted the GitHub Pages repository prefix. It now uses Next Link, matching the rest of the navigation.

## Validation

- ESLint, TypeScript, domain tests and Pages static export (75 outputs).
- [Static hosting/navigation checks](../validation/github-pages/results.json): all 64 sitemap URLs, eight representative routes, mobile/desktop navigation parity, image loading and client navigation/reload.
- [Scene checks and actual results](../validation/scene-stories/results.json), run with `node scripts/check-scene-stories.mjs` after exporting: 56 states (seven services × VI/EN × 1440/390/768/1920px); 30 timed scene frames; direction/facing checks at desktop/mobile; seated/standing transitions; no floating cabin flag; shared sky; left-aligned Combo copy; flock direction; offscreen pausing; reduced motion; local-only plan save, prefixed lookup link and reload persistence.
- [Review gallery](../validation/scene-stories/comparison.html). Frames are deterministic CSS timeline samples, not claims about physical-device frame rate or real-world character motion.
- Final follow-up: rebuilt after status-label cleanup and car-window passenger paint-order refinement; scoped transfer/mobile and save/lookup/reload checks pass with zero errors, recorded under `finalScopedFollowUp` in the scene results.
- Mechanical Impeccable detector reported no findings on the scoped scene/Combo/home UI targets at its review pass. Subsequent mobile crop and reduced-motion refinements were browser-checked.

An initial scene-test server rejected the export root; the harness guard was fixed. The newly exercised save-success link exposed the real Pages-prefix bug described above and was corrected before final verification.

## Delivery and remaining work

Changes are local and uncommitted. Preview: http://localhost:3102/combos and the homepage journey direction switch. GitHub Pages remains on the previous published mobile-menu revision. Next: owner review of the new scenes and overall presentation. Supplier routes, stock, fares, approved real photos and commercial operations remain unverified; this task does not make them ready for bookings.
