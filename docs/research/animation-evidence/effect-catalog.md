# Measured effect catalog

These effects were exposed by the browser animation API. A declared/pending/active effect is not by itself proof of a scroll trigger; use the audit narrative and before/after captures. Source CSS names are evidence identifiers, not code to copy. Durations/delays are milliseconds. Easing is taken from keyframes for CSS animations and computed transition declarations for transitions.

| Effect | Renderer | Durations | Delays | Properties / easing | Example |
| --- | --- | --- | --- | --- | --- |
| tx-cloud-drift | CSSAnimation | 54000, 62000, 70000, 78000, 84000, 95000 | -62000, -50000, -38000, -24000, -10000, -5000 | transform; linear | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| tx-cloud-bob | CSSAnimation | 6000, 7500, 9000 | -6500, -5200, -3900, -2600, -1300, 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| tx-hero-in | CSSAnimation | 1000 | 1300, 1800, 2000 | transform, opacity; ease | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| tx-hero-line | CSSAnimation | 1200 | 1450, 1590 | transform; cubic-bezier(0.2, 0.8, 0.2, 1) | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| tx-curtain-l | CSSAnimation | 3200 | 150 | transform, opacity; cubic-bezier(0.65, 0, 0.35, 1) | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| tx-curtain-r | CSSAnimation | 3200 | 150 | transform, opacity; cubic-bezier(0.65, 0, 0.35, 1) | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| tx-curtain-c | CSSAnimation | 1800 | 50 | opacity; cubic-bezier(0.65, 0, 0.35, 1) | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-in | CSSAnimation | 700 | 100 | transform, opacity; cubic-bezier(0.2, 0.8, 0.2, 1) | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-ring | CSSAnimation | 2200 | 1000 | transform, opacity; ease-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-spin | CSSAnimation | 16000 | 0 | transform; linear | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-bob | CSSAnimation | 2600 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-swing | CSSAnimation | 1800 | -900, 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-blink | CSSAnimation | 4200 | 0 | transform; ease | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-drift | CSSAnimation | 6000 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| homeIn | CSSAnimation | 1000 | 2200 | transform, opacity; ease | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| twinkle | CSSAnimation | 2000, 2700, 3400, 4100, 4800 | -8510…0 (24 phases) | opacity; ease-in-out | [home-desktop/scroll-570](screenshots/home-desktop-scroll-570.png) |
| chPop | CSSAnimation | 350 | 0, 60, 120 | transform, opacity; cubic-bezier(0.3, 1.5, 0.5, 1) | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chFloat | CSSAnimation | 4000 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chSway | CSSAnimation | 1400, 1800 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chLegs | CSSAnimation | 1200 | 0, 600 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chTalk | CSSAnimation | 500 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chBubble | CSSAnimation | 300 | 0 | transform, opacity; ease | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chHalo | CSSAnimation | 1800 | 0 | transform, opacity; ease-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chHop | CSSAnimation | 700 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chWave | CSSAnimation | 700 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chFlap | CSSAnimation | 350 | 0 | transform; ease-in-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| chHeart | CSSAnimation | 1200, 1400 | 0, 700 | transform, opacity; ease-out | [home-desktop/load-700ms](screenshots/home-desktop-load-700ms.png) |
| wx-hint | CSSAnimation | 450 | 0 | transform, opacity; cubic-bezier(0.2, 0.8, 0.2, 1) | [home-desktop/load-3s](screenshots/home-desktop-load-3s.png) |
| wx-nudge | CSSAnimation | 1600 | 600 | wx-nudge; ease-in-out | [home-desktop/load-3s](screenshots/home-desktop-load-3s.png) |
| chPose | CSSAnimation | 1000 | 0 | transform; ease-in-out | [home-desktop/load-3s](screenshots/home-desktop-load-3s.png) |
| chBlink | CSSAnimation | 3400, 3800 | 0 | transform; ease | [home-desktop/load-3s](screenshots/home-desktop-load-3s.png) |
| chTwinkle | CSSAnimation | 1000 | 0 | transform, opacity; ease-in-out | [home-desktop/load-3s](screenshots/home-desktop-load-3s.png) |
| chSnap | CSSAnimation | 1000 | 0 | transform; ease | [home-desktop/load-3s](screenshots/home-desktop-load-3s.png) |
| chFlash | CSSAnimation | 1000 | 0 | transform, opacity; ease | [home-desktop/load-3s](screenshots/home-desktop-load-3s.png) |
| opacity — group flex snap-center is-in | CSSTransition | 900 | 0, 80, 160, 240 | opacity; opacity 0.9s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) | [home-desktop/scroll-1520](screenshots/home-desktop-scroll-1520.png) |
| transform — group flex snap-center is-in | CSSTransition | 900 | 0, 80, 160, 240 | transform; opacity 0.9s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) | [home-desktop/scroll-1520](screenshots/home-desktop-scroll-1520.png) |
| clip-path — relative aspect-[4/3] overflow-hidden bg-forest-50 is-in | CSSTransition | 1100 | 0, 80, 160, 240 | clip-path; clip-path 1.1s cubic-bezier(0.7, 0, 0.2, 1) | [home-desktop/scroll-1520](screenshots/home-desktop-scroll-1520.png) |
| clip-path — relative aspect-[16/10] overflow-hidden rounded-[18px] bg-forest-50 is-in | CSSTransition | 1100 | 100, 200 | clip-path; clip-path 1.1s cubic-bezier(0.7, 0, 0.2, 1) 0.1s | [home-desktop/scroll-3420](screenshots/home-desktop-scroll-3420.png) |
| transform — (unclassed element) | CSSTransition | 250, 400 | 0 | transform; transform 0.4s | [home-desktop/reverse-section-2](screenshots/home-desktop-reverse-section-2.png) |
| bottom — (unclassed element) | CSSTransition | 250 | 0 | bottom; transform 0.25s, bottom 0.25s | [home-desktop/reverse-section-2](screenshots/home-desktop-reverse-section-2.png) |
| txbEq | CSSAnimation | 900 | 0, 100, 200, 400 | transform; ease-in-out | [home-desktop/nav-click-120ms](screenshots/home-desktop-nav-click-120ms.png) |
| background-color — h-3 w-3 flex-none rounded-full border-2 transition-all duration-400 | CSSTransition | 400 | 0 | background-color; 0.4s cubic-bezier(0.4, 0, 0.2, 1) | [home-desktop/journey-return-120ms](screenshots/home-desktop-journey-return-120ms.png) |
| box-shadow — h-3 w-3 flex-none rounded-full border-2 transition-all duration-400 | CSSTransition | 400 | 0 | box-shadow; 0.4s cubic-bezier(0.4, 0, 0.2, 1) | [home-desktop/journey-return-120ms](screenshots/home-desktop-journey-return-120ms.png) |
| scale — object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover | CSSTransition | 700 | 0 | scale; transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1), translate 0.7s cubic-bezier(0.2, 0.7, 0.2, 1), scale 0.7s cubic-bezier(0.2, 0.7, 0.2, 1), rotate 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) | [home-desktop/service-card-hover-100ms](screenshots/home-desktop-service-card-hover-100ms.png) |
| opacity — mt-4 text-[13px] font-bold uppercase tracking-[0.14em] opacity-0 | CSSTransition | 900 | 100 | opacity; opacity 0.9s 0.1s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.1s | [combo-desktop/load-700ms](screenshots/combo-desktop-load-700ms.png) |
| transform — mt-4 text-[13px] font-bold uppercase tracking-[0.14em] opacity-0 | CSSTransition | 900 | 100 | transform; opacity 0.9s 0.1s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.1s | [combo-desktop/load-700ms](screenshots/combo-desktop-load-700ms.png) |
| opacity — mt-3.5 max-w-[760px] text-[clamp(32px,6vw,60px)] font-extrabold leading-[1.02] tracking-[- | CSSTransition | 900 | 200 | opacity; opacity 0.9s 0.2s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s | [combo-desktop/load-700ms](screenshots/combo-desktop-load-700ms.png) |
| transform — mt-3.5 max-w-[760px] text-[clamp(32px,6vw,60px)] font-extrabold leading-[1.02] tracking-[- | CSSTransition | 900 | 200 | transform; opacity 0.9s 0.2s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s | [combo-desktop/load-700ms](screenshots/combo-desktop-load-700ms.png) |
| opacity — mt-3.5 max-w-[520px] text-[clamp(15px,1.7vw,18px)] leading-[1.5] opacity-0 | CSSTransition | 900 | 300 | opacity; opacity 0.9s 0.3s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.3s | [combo-desktop/load-700ms](screenshots/combo-desktop-load-700ms.png) |
| transform — mt-3.5 max-w-[520px] text-[clamp(15px,1.7vw,18px)] leading-[1.5] opacity-0 | CSSTransition | 900 | 300 | transform; opacity 0.9s 0.3s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.3s | [combo-desktop/load-700ms](screenshots/combo-desktop-load-700ms.png) |
| tx-flag-wave | CSSAnimation | 1100 | 0 | transform; ease-in-out | [combo-desktop/load-700ms](screenshots/combo-desktop-load-700ms.png) |
| fade-up | CSSAnimation | 350 | 0 | transform, opacity; ease | [combo-desktop/scroll-570](screenshots/combo-desktop-scroll-570.png) |
| opacity — group flex flex-col overflow-hidden rounded-[22px] border border-[oklch(0.92_0.01_200)] bg | CSSTransition | 600 | 0, 80, 160 | opacity; opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.6s cubic-bezier(0.4, 0, 0.2, 1) | [cabin-desktop/scroll-570](screenshots/cabin-desktop-scroll-570.png) |
| transform — group flex flex-col overflow-hidden rounded-[22px] border border-[oklch(0.92_0.01_200)] bg | CSSTransition | 600 | 0, 80, 160 | transform; opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.6s cubic-bezier(0.4, 0, 0.2, 1) | [cabin-desktop/scroll-570](screenshots/cabin-desktop-scroll-570.png) |
| opacity — container-page relative z-[4] -mt-[70px] opacity-0 | CSSTransition | 900 | 400 | opacity; opacity 0.9s 0.4s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.4s | [homestay-desktop/load-700ms](screenshots/homestay-desktop-load-700ms.png) |
| transform — container-page relative z-[4] -mt-[70px] opacity-0 | CSSTransition | 900 | 400 | transform; opacity 0.9s 0.4s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.4s | [homestay-desktop/load-700ms](screenshots/homestay-desktop-load-700ms.png) |
| box-shadow — group flex flex-col overflow-hidden rounded-[22px] border border-[oklch(0.92_0.01_200)] bg | CSSTransition | 600 | 0 | box-shadow; opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.6s cubic-bezier(0.4, 0, 0.2, 1) | [motorbike-desktop/card-hover-300ms](screenshots/motorbike-desktop-card-hover-300ms.png) |
| bounce | CSSAnimation | 1000 | 0 | transform; cubic-bezier(0.8, 0, 1, 1); cubic-bezier(0, 0, 0.2, 1) | [home-mobile/load-700ms](screenshots/home-mobile-load-700ms.png) |
| background-color — z-40 transition-[background,box-shadow,color] duration-300 fixed inset-x-0 top-0 bg-[oklch | CSSTransition | 300 | 0 | background-color; background 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1) | [home-mobile/scroll-570](screenshots/home-mobile-scroll-570.png) |
| box-shadow — z-40 transition-[background,box-shadow,color] duration-300 fixed inset-x-0 top-0 bg-[oklch | CSSTransition | 300 | 0 | box-shadow; background 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1) | [home-mobile/scroll-570](screenshots/home-mobile-scroll-570.png) |
| color — z-40 transition-[background,box-shadow,color] duration-300 fixed inset-x-0 top-0 bg-[oklch | CSSTransition | 300 | 0 | color; background 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1) | [home-mobile/scroll-570](screenshots/home-mobile-scroll-570.png) |
| transform — fixed inset-x-3 z-[45] grid grid-cols-[auto_auto_minmax(0,1fr)] gap-1.5 rounded-full p-1.5 | CSSTransition | 500 | 0 | transform; transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), translate 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), scale 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), rotate 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) | [home-mobile/scroll-570](screenshots/home-mobile-scroll-570.png) |
| opacity — absolute inset-0 backdrop-blur-[3px] transition-opacity duration-500 opacity-100 | CSSTransition | 500 | 0 | opacity; opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1) | [home-mobile/mobile-menu-open-120ms](screenshots/home-mobile-mobile-menu-open-120ms.png) |
| translate — absolute bottom-0 right-0 top-0 flex w-[min(420px,100vw)] flex-col transition-transform du | CSSTransition | 600 | 0 | translate; transform 0.6s cubic-bezier(0.22, 0.9, 0.24, 1), translate 0.6s cubic-bezier(0.22, 0.9, 0.24, 1), scale 0.6s cubic-bezier(0.22, 0.9, 0.24, 1), rotate 0.6s cubic-bezier(0.22, 0.9, 0.24, 1) | [home-mobile/mobile-menu-open-120ms](screenshots/home-mobile-mobile-menu-open-120ms.png) |
| opacity — flex flex-col gap-0.5 rounded-2xl border px-3.5 py-[13px] text-white transition-[opacity,t | CSSTransition | 500 | 120, 160, 200, 240, 280, 320 | opacity; opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.12s, transform 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.12s, background 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.12s | [home-mobile/mobile-menu-open-120ms](screenshots/home-mobile-mobile-menu-open-120ms.png) |
| opacity — flex flex-col gap-1 transition-[opacity,transform] duration-700 translate-y-0 opacity-100 | CSSTransition | 700 | 450, 500 | opacity; opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.45s, transform 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.45s | [home-mobile/mobile-menu-open-120ms](screenshots/home-mobile-mobile-menu-open-120ms.png) |
| opacity — flex flex-col gap-2.5 transition-opacity duration-500 opacity-100 | CSSTransition | 500 | 550 | opacity; opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.55s | [home-mobile/mobile-menu-open-120ms](screenshots/home-mobile-mobile-menu-open-120ms.png) |

## Interpreting the catalog

Transform, opacity and filter keyframes are retained in motion-index.json. Some properties, such as clip-path or individual scale, are detected as transition names but were not included in the primary keyframe value whitelist; do not invent their numeric endpoints. The detail pass retains additional stylesheet evidence. Unclassed elements in the contact characters can be separate body parts; their individual browser records remain in observations.json.
