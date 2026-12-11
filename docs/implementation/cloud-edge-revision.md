# Cloud edge reference revision

2026-12-11. User supplied `materials_frombase/viền mây của web đối thủu.png` as the latest visual reference.

Observed in this still image: large pale side banks, a thick lower cloud border, smaller uneven lobes above the base, and a soft fade into the page. A still image cannot establish whether the source border persists after its entrance or its motion timing. Existing local-HTML timing evidence is unchanged.

Implemented choice: an independently written nine-lobe gradient bank persists at the bottom of the Ha Giang hero, blending into the existing cream surface. Lobes vary in width/height/offset, with taller corner banks and blurred edges. This joins the previously separate drifting clouds and ground fade into a fuller frame. It uses no screenshot texture or source image. The photo, navigation/logo, booking controls, side entrance timing and ambient motion are preserved.

`MiendaAmbientClouds` exposes optional `edgeMist` (default false); only `Hero` and the isolated `CloudLab` enable it. Combo and other consumers retain their current appearance. The new bank is static, decorative, absolute and `pointer-events:none`; reduced motion does not require running an animation to display it. Existing heights reserve layout space. CSS remains in `MiendaClouds.module.css`.

`npm.cmd run check` passed lint, TypeScript and production build. Production browser captures at1920/1440/390 were reviewed, including [desktop settled](../validation/cloud-edge/1440-home-5s.png) and [mobile settled](../validation/cloud-edge/390-home-5s.png). Scoped production checks passed at1440/390/768/1920: exact0/1/2/3.2/5s samples, stationary ambient drift, lab replay/pause, reduced motion, home booking tabs/CTA, mobile navigation and VI/EN rendering. No observed page/HTTP errors or overflow; sampled homeCLS0. [Results](../validation/cloud-edge/lab/results.json), [timeline gallery](../validation/cloud-edge/lab/comparison.html). Historical reference/previous cloud captures remain intact. Browser tooling is unchanged.

Preview: `http://localhost:3103/` and `/cloud-lab`. No deployment or commit. This adapts the still image's soft edge construction; it does not claim a pixel-identical competitor hero or verified source persistence. Physical-device/Safari/field performance remain untested.
