# Browser capture coverage

Generated from retained browser evidence. Mobile means viewport width, not physical-device emulation. The customer-review section is masked. All API requests and sensitive destinations were blocked.

| Route / viewport | HTTP | Samples | First measured page height | Reached measured bottom | Notes |
| --- | --- | --- | --- | --- | --- |
| home-desktop | 200 | 56 | 5313 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| combo-desktop | 200 | 15 | 6599 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| cabin-desktop | 200 | 15 | 4674 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| homestay-desktop | 200 | 25 | 9456 px | no / height changed | Completed slow downward/reverse wheel traversal; no forms submitted. |
| motorbike-desktop | 200 | 20 | 2913 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| driver-desktop | 200 | 18 | 4426 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| taxi-desktop | 200 | 17 | 4316 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| home-mobile | 200 | 24 | 7946 px | yes | locator.click: Timeout 5000ms exceeded. |
| combo-mobile | 200 | 25 | 11384 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| cabin-mobile | 200 | 21 | 8209 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| homestay-mobile | 200 | 30 | 13525 px | no / height changed | Completed slow downward/reverse wheel traversal; no forms submitted. |
| motorbike-mobile | 200 | 23 | 4471 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| driver-mobile | 200 | 22 | 7261 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |
| taxi-mobile | 200 | 20 | 6125 px | yes | Completed slow downward/reverse wheel traversal; no forms submitted. |

## Screenshot index

Each filename is a capture state. Wait-duration labels are nominal waits; file encoding and DOM inspection add overhead. Exact CSS timing is in motion-index.json.

### home-desktop
Source: https://taxuabooking.com/

- [load-700ms](screenshots/home-desktop-load-700ms.png) — scroll Y=0, viewport 1440×1000
- [load-3s](screenshots/home-desktop-load-3s.png) — scroll Y=0, viewport 1440×1000
- [load-6s](screenshots/home-desktop-load-6s.png) — scroll Y=0, viewport 1440×1000
- [scroll-570](screenshots/home-desktop-scroll-570.png) — scroll Y=570, viewport 1440×1000
- [scroll-1520](screenshots/home-desktop-scroll-1520.png) — scroll Y=1520, viewport 1440×1000
- [scroll-2470](screenshots/home-desktop-scroll-2470.png) — scroll Y=2470, viewport 1440×1000
- [scroll-3420](screenshots/home-desktop-scroll-3420.png) — scroll Y=3420, viewport 1440×1000
- [scroll-4313](screenshots/home-desktop-scroll-4313.png) — scroll Y=4313, viewport 1440×1000
- [bottom](screenshots/home-desktop-bottom.png) — scroll Y=4313, viewport 1440×1000
- [reverse-section-3](screenshots/home-desktop-reverse-section-3.png) — scroll Y=3593, viewport 1440×1000
- [reverse-section-2](screenshots/home-desktop-reverse-section-2.png) — scroll Y=1833, viewport 1440×1000
- [reverse-section-1](screenshots/home-desktop-reverse-section-1.png) — scroll Y=863, viewport 1440×1000
- [reverse-section-0](screenshots/home-desktop-reverse-section-0.png) — scroll Y=0, viewport 1440×1000
- [returned-top](screenshots/home-desktop-returned-top.png) — scroll Y=0, viewport 1440×1000
- [hero-wheel-100ms](screenshots/home-desktop-hero-wheel-100ms.png) — scroll Y=250, viewport 1440×1000
- [hero-wheel-settled](screenshots/home-desktop-hero-wheel-settled.png) — scroll Y=250, viewport 1440×1000
- [nav-hover](screenshots/home-desktop-nav-hover.png) — scroll Y=0, viewport 1440×1000
- [nav-click-before](screenshots/home-desktop-nav-click-before.png) — scroll Y=0, viewport 1440×1000
- [nav-click-120ms](screenshots/home-desktop-nav-click-120ms.png) — scroll Y=0, viewport 1440×1000
- [nav-click-800ms](screenshots/home-desktop-nav-click-800ms.png) — scroll Y=0, viewport 1440×1000
- [booking-Combo-before](screenshots/home-desktop-booking-Combo-before.png) — scroll Y=542, viewport 1440×1000
- [booking-Combo-120ms](screenshots/home-desktop-booking-Combo-120ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Combo-800ms](screenshots/home-desktop-booking-Combo-800ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Xe-cabin-before](screenshots/home-desktop-booking-Xe-cabin-before.png) — scroll Y=542, viewport 1440×1000
- [booking-Xe-cabin-120ms](screenshots/home-desktop-booking-Xe-cabin-120ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Xe-cabin-800ms](screenshots/home-desktop-booking-Xe-cabin-800ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Homestay-before](screenshots/home-desktop-booking-Homestay-before.png) — scroll Y=542, viewport 1440×1000
- [booking-Homestay-120ms](screenshots/home-desktop-booking-Homestay-120ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Homestay-800ms](screenshots/home-desktop-booking-Homestay-800ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Thuê-xe-máy-before](screenshots/home-desktop-booking-Thuê-xe-máy-before.png) — scroll Y=542, viewport 1440×1000
- [booking-Thuê-xe-máy-120ms](screenshots/home-desktop-booking-Thuê-xe-máy-120ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Thuê-xe-máy-800ms](screenshots/home-desktop-booking-Thuê-xe-máy-800ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Xe-ôm-before](screenshots/home-desktop-booking-Xe-ôm-before.png) — scroll Y=542, viewport 1440×1000
- [booking-Xe-ôm-120ms](screenshots/home-desktop-booking-Xe-ôm-120ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Xe-ôm-800ms](screenshots/home-desktop-booking-Xe-ôm-800ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Taxi-before](screenshots/home-desktop-booking-Taxi-before.png) — scroll Y=542, viewport 1440×1000
- [booking-Taxi-120ms](screenshots/home-desktop-booking-Taxi-120ms.png) — scroll Y=542, viewport 1440×1000
- [booking-Taxi-800ms](screenshots/home-desktop-booking-Taxi-800ms.png) — scroll Y=542, viewport 1440×1000
- [journey-return-before](screenshots/home-desktop-journey-return-before.png) — scroll Y=1353, viewport 1440×1000
- [journey-return-120ms](screenshots/home-desktop-journey-return-120ms.png) — scroll Y=1353, viewport 1440×1000
- [journey-return-800ms](screenshots/home-desktop-journey-return-800ms.png) — scroll Y=1353, viewport 1440×1000
- [journey-outbound-before](screenshots/home-desktop-journey-outbound-before.png) — scroll Y=1353, viewport 1440×1000
- [journey-outbound-120ms](screenshots/home-desktop-journey-outbound-120ms.png) — scroll Y=1353, viewport 1440×1000
- [journey-outbound-800ms](screenshots/home-desktop-journey-outbound-800ms.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Thuê-xe-máy-before](screenshots/home-desktop-service-filter-Thuê-xe-máy-before.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Thuê-xe-máy-120ms](screenshots/home-desktop-service-filter-Thuê-xe-máy-120ms.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Thuê-xe-máy-800ms](screenshots/home-desktop-service-filter-Thuê-xe-máy-800ms.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Homestay-before](screenshots/home-desktop-service-filter-Homestay-before.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Homestay-120ms](screenshots/home-desktop-service-filter-Homestay-120ms.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Homestay-800ms](screenshots/home-desktop-service-filter-Homestay-800ms.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Tất-cả-before](screenshots/home-desktop-service-filter-Tất-cả-before.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Tất-cả-120ms](screenshots/home-desktop-service-filter-Tất-cả-120ms.png) — scroll Y=1353, viewport 1440×1000
- [service-filter-Tất-cả-800ms](screenshots/home-desktop-service-filter-Tất-cả-800ms.png) — scroll Y=1353, viewport 1440×1000
- [service-card-before-hover](screenshots/home-desktop-service-card-before-hover.png) — scroll Y=1914, viewport 1440×1000
- [service-card-hover-100ms](screenshots/home-desktop-service-card-hover-100ms.png) — scroll Y=1914, viewport 1440×1000
- [service-card-hover-600ms](screenshots/home-desktop-service-card-hover-600ms.png) — scroll Y=1914, viewport 1440×1000

### combo-desktop
Source: https://taxuabooking.com/combo

- [load-700ms](screenshots/combo-desktop-load-700ms.png) — scroll Y=0, viewport 1440×1000
- [load-3s](screenshots/combo-desktop-load-3s.png) — scroll Y=0, viewport 1440×1000
- [load-6s](screenshots/combo-desktop-load-6s.png) — scroll Y=0, viewport 1440×1000
- [scroll-570](screenshots/combo-desktop-scroll-570.png) — scroll Y=570, viewport 1440×1000
- [scroll-1520](screenshots/combo-desktop-scroll-1520.png) — scroll Y=1520, viewport 1440×1000
- [scroll-2470](screenshots/combo-desktop-scroll-2470.png) — scroll Y=2470, viewport 1440×1000
- [scroll-3420](screenshots/combo-desktop-scroll-3420.png) — scroll Y=3420, viewport 1440×1000
- [scroll-4370](screenshots/combo-desktop-scroll-4370.png) — scroll Y=4370, viewport 1440×1000
- [scroll-5320](screenshots/combo-desktop-scroll-5320.png) — scroll Y=5320, viewport 1440×1000
- [bottom](screenshots/combo-desktop-bottom.png) — scroll Y=6059, viewport 1440×1000
- [reverse-section-0](screenshots/combo-desktop-reverse-section-0.png) — scroll Y=216, viewport 1440×1000
- [returned-top](screenshots/combo-desktop-returned-top.png) — scroll Y=0, viewport 1440×1000
- [accordion-before](screenshots/combo-desktop-accordion-before.png) — scroll Y=5114, viewport 1440×1000
- [accordion-120ms](screenshots/combo-desktop-accordion-120ms.png) — scroll Y=5114, viewport 1440×1000
- [accordion-800ms](screenshots/combo-desktop-accordion-800ms.png) — scroll Y=5114, viewport 1440×1000

### cabin-desktop
Source: https://taxuabooking.com/xe-cabin

- [load-700ms](screenshots/cabin-desktop-load-700ms.png) — scroll Y=0, viewport 1440×1000
- [load-3s](screenshots/cabin-desktop-load-3s.png) — scroll Y=0, viewport 1440×1000
- [load-6s](screenshots/cabin-desktop-load-6s.png) — scroll Y=0, viewport 1440×1000
- [scroll-570](screenshots/cabin-desktop-scroll-570.png) — scroll Y=570, viewport 1440×1000
- [scroll-1520](screenshots/cabin-desktop-scroll-1520.png) — scroll Y=1520, viewport 1440×1000
- [scroll-2470](screenshots/cabin-desktop-scroll-2470.png) — scroll Y=2470, viewport 1440×1000
- [scroll-3420](screenshots/cabin-desktop-scroll-3420.png) — scroll Y=3420, viewport 1440×1000
- [bottom](screenshots/cabin-desktop-bottom.png) — scroll Y=3674, viewport 1440×1000
- [reverse-section-2](screenshots/cabin-desktop-reverse-section-2.png) — scroll Y=3224, viewport 1440×1000
- [reverse-section-1](screenshots/cabin-desktop-reverse-section-1.png) — scroll Y=2642, viewport 1440×1000
- [reverse-section-0](screenshots/cabin-desktop-reverse-section-0.png) — scroll Y=0, viewport 1440×1000
- [returned-top](screenshots/cabin-desktop-returned-top.png) — scroll Y=0, viewport 1440×1000
- [accordion-before](screenshots/cabin-desktop-accordion-before.png) — scroll Y=3126, viewport 1440×1000
- [accordion-120ms](screenshots/cabin-desktop-accordion-120ms.png) — scroll Y=3126, viewport 1440×1000
- [accordion-800ms](screenshots/cabin-desktop-accordion-800ms.png) — scroll Y=3126, viewport 1440×1000

### homestay-desktop
Source: https://taxuabooking.com/homestay

- [load-700ms](screenshots/homestay-desktop-load-700ms.png) — scroll Y=0, viewport 1440×1000
- [load-3s](screenshots/homestay-desktop-load-3s.png) — scroll Y=0, viewport 1440×1000
- [load-6s](screenshots/homestay-desktop-load-6s.png) — scroll Y=0, viewport 1440×1000
- [scroll-570](screenshots/homestay-desktop-scroll-570.png) — scroll Y=570, viewport 1440×1000
- [scroll-1520](screenshots/homestay-desktop-scroll-1520.png) — scroll Y=1520, viewport 1440×1000
- [scroll-2470](screenshots/homestay-desktop-scroll-2470.png) — scroll Y=2470, viewport 1440×1000
- [scroll-3420](screenshots/homestay-desktop-scroll-3420.png) — scroll Y=3420, viewport 1440×1000
- [scroll-4370](screenshots/homestay-desktop-scroll-4370.png) — scroll Y=4370, viewport 1440×1000
- [scroll-5320](screenshots/homestay-desktop-scroll-5320.png) — scroll Y=5320, viewport 1440×1000
- [scroll-6270](screenshots/homestay-desktop-scroll-6270.png) — scroll Y=6270, viewport 1440×1000
- [scroll-7220](screenshots/homestay-desktop-scroll-7220.png) — scroll Y=7220, viewport 1440×1000
- [scroll-8170](screenshots/homestay-desktop-scroll-8170.png) — scroll Y=8170, viewport 1440×1000
- [bottom](screenshots/homestay-desktop-bottom.png) — scroll Y=8550, viewport 1440×1000
- [reverse-section-2](screenshots/homestay-desktop-reverse-section-2.png) — scroll Y=7939, viewport 1440×1000
- [reverse-section-1](screenshots/homestay-desktop-reverse-section-1.png) — scroll Y=5918, viewport 1440×1000
- [reverse-section-0](screenshots/homestay-desktop-reverse-section-0.png) — scroll Y=0, viewport 1440×1000
- [returned-top](screenshots/homestay-desktop-returned-top.png) — scroll Y=0, viewport 1440×1000
- [control-0-before](screenshots/homestay-desktop-control-0-before.png) — scroll Y=693, viewport 1440×1000
- [control-0-120ms](screenshots/homestay-desktop-control-0-120ms.png) — scroll Y=693, viewport 1440×1000
- [control-0-800ms](screenshots/homestay-desktop-control-0-800ms.png) — scroll Y=693, viewport 1440×1000
- [accordion-before](screenshots/homestay-desktop-accordion-before.png) — scroll Y=12372, viewport 1440×1000
- [accordion-120ms](screenshots/homestay-desktop-accordion-120ms.png) — scroll Y=12372, viewport 1440×1000
- [accordion-800ms](screenshots/homestay-desktop-accordion-800ms.png) — scroll Y=12372, viewport 1440×1000
- [card-before-hover](screenshots/homestay-desktop-card-before-hover.png) — scroll Y=789, viewport 1440×1000
- [card-hover-300ms](screenshots/homestay-desktop-card-hover-300ms.png) — scroll Y=789, viewport 1440×1000

### motorbike-desktop
Source: https://taxuabooking.com/thue-xe-may

- [load-700ms](screenshots/motorbike-desktop-load-700ms.png) — scroll Y=0, viewport 1440×1000
- [load-3s](screenshots/motorbike-desktop-load-3s.png) — scroll Y=0, viewport 1440×1000
- [load-6s](screenshots/motorbike-desktop-load-6s.png) — scroll Y=0, viewport 1440×1000
- [scroll-570](screenshots/motorbike-desktop-scroll-570.png) — scroll Y=570, viewport 1440×1000
- [scroll-1520](screenshots/motorbike-desktop-scroll-1520.png) — scroll Y=1520, viewport 1440×1000
- [bottom](screenshots/motorbike-desktop-bottom.png) — scroll Y=1913, viewport 1440×1000
- [reverse-section-1](screenshots/motorbike-desktop-reverse-section-1.png) — scroll Y=1519, viewport 1440×1000
- [reverse-section-0](screenshots/motorbike-desktop-reverse-section-0.png) — scroll Y=0, viewport 1440×1000
- [returned-top](screenshots/motorbike-desktop-returned-top.png) — scroll Y=0, viewport 1440×1000
- [control-0-before](screenshots/motorbike-desktop-control-0-before.png) — scroll Y=0, viewport 1440×1000
- [control-0-120ms](screenshots/motorbike-desktop-control-0-120ms.png) — scroll Y=0, viewport 1440×1000
- [control-0-800ms](screenshots/motorbike-desktop-control-0-800ms.png) — scroll Y=0, viewport 1440×1000
- [control-1-before](screenshots/motorbike-desktop-control-1-before.png) — scroll Y=0, viewport 1440×1000
- [control-1-120ms](screenshots/motorbike-desktop-control-1-120ms.png) — scroll Y=0, viewport 1440×1000
- [control-1-800ms](screenshots/motorbike-desktop-control-1-800ms.png) — scroll Y=0, viewport 1440×1000
- [accordion-before](screenshots/motorbike-desktop-accordion-before.png) — scroll Y=1422, viewport 1440×1000
- [accordion-120ms](screenshots/motorbike-desktop-accordion-120ms.png) — scroll Y=1422, viewport 1440×1000
- [accordion-800ms](screenshots/motorbike-desktop-accordion-800ms.png) — scroll Y=1422, viewport 1440×1000
- [card-before-hover](screenshots/motorbike-desktop-card-before-hover.png) — scroll Y=679, viewport 1440×1000
- [card-hover-300ms](screenshots/motorbike-desktop-card-hover-300ms.png) — scroll Y=679, viewport 1440×1000

### driver-desktop
Source: https://taxuabooking.com/xe-om

- [load-700ms](screenshots/driver-desktop-load-700ms.png) — scroll Y=0, viewport 1440×1000
- [load-3s](screenshots/driver-desktop-load-3s.png) — scroll Y=0, viewport 1440×1000
- [load-6s](screenshots/driver-desktop-load-6s.png) — scroll Y=0, viewport 1440×1000
- [scroll-570](screenshots/driver-desktop-scroll-570.png) — scroll Y=570, viewport 1440×1000
- [scroll-1520](screenshots/driver-desktop-scroll-1520.png) — scroll Y=1520, viewport 1440×1000
- [scroll-2470](screenshots/driver-desktop-scroll-2470.png) — scroll Y=2470, viewport 1440×1000
- [scroll-3420](screenshots/driver-desktop-scroll-3420.png) — scroll Y=3420, viewport 1440×1000
- [bottom](screenshots/driver-desktop-bottom.png) — scroll Y=3426, viewport 1440×1000
- [reverse-section-2](screenshots/driver-desktop-reverse-section-2.png) — scroll Y=3033, viewport 1440×1000
- [reverse-section-1](screenshots/driver-desktop-reverse-section-1.png) — scroll Y=1766, viewport 1440×1000
- [reverse-section-0](screenshots/driver-desktop-reverse-section-0.png) — scroll Y=0, viewport 1440×1000
- [returned-top](screenshots/driver-desktop-returned-top.png) — scroll Y=0, viewport 1440×1000
- [control-0-before](screenshots/driver-desktop-control-0-before.png) — scroll Y=0, viewport 1440×1000
- [control-0-120ms](screenshots/driver-desktop-control-0-120ms.png) — scroll Y=0, viewport 1440×1000
- [control-0-800ms](screenshots/driver-desktop-control-0-800ms.png) — scroll Y=0, viewport 1440×1000
- [accordion-before](screenshots/driver-desktop-accordion-before.png) — scroll Y=2935, viewport 1440×1000
- [accordion-120ms](screenshots/driver-desktop-accordion-120ms.png) — scroll Y=2935, viewport 1440×1000
- [accordion-800ms](screenshots/driver-desktop-accordion-800ms.png) — scroll Y=2935, viewport 1440×1000

### taxi-desktop
Source: https://taxuabooking.com/taxi

- [load-700ms](screenshots/taxi-desktop-load-700ms.png) — scroll Y=0, viewport 1440×1000
- [load-3s](screenshots/taxi-desktop-load-3s.png) — scroll Y=0, viewport 1440×1000
- [load-6s](screenshots/taxi-desktop-load-6s.png) — scroll Y=0, viewport 1440×1000
- [scroll-570](screenshots/taxi-desktop-scroll-570.png) — scroll Y=570, viewport 1440×1000
- [scroll-1520](screenshots/taxi-desktop-scroll-1520.png) — scroll Y=1520, viewport 1440×1000
- [scroll-2470](screenshots/taxi-desktop-scroll-2470.png) — scroll Y=2470, viewport 1440×1000
- [scroll-3316](screenshots/taxi-desktop-scroll-3316.png) — scroll Y=3316, viewport 1440×1000
- [bottom](screenshots/taxi-desktop-bottom.png) — scroll Y=3316, viewport 1440×1000
- [reverse-section-1](screenshots/taxi-desktop-reverse-section-1.png) — scroll Y=2898, viewport 1440×1000
- [reverse-section-0](screenshots/taxi-desktop-reverse-section-0.png) — scroll Y=0, viewport 1440×1000
- [returned-top](screenshots/taxi-desktop-returned-top.png) — scroll Y=0, viewport 1440×1000
- [control-0-before](screenshots/taxi-desktop-control-0-before.png) — scroll Y=0, viewport 1440×1000
- [control-0-120ms](screenshots/taxi-desktop-control-0-120ms.png) — scroll Y=0, viewport 1440×1000
- [control-0-800ms](screenshots/taxi-desktop-control-0-800ms.png) — scroll Y=0, viewport 1440×1000
- [accordion-before](screenshots/taxi-desktop-accordion-before.png) — scroll Y=2800, viewport 1440×1000
- [accordion-120ms](screenshots/taxi-desktop-accordion-120ms.png) — scroll Y=2800, viewport 1440×1000
- [accordion-800ms](screenshots/taxi-desktop-accordion-800ms.png) — scroll Y=2800, viewport 1440×1000

### home-mobile
Source: https://taxuabooking.com/

- [load-700ms](screenshots/home-mobile-load-700ms.png) — scroll Y=0, viewport 390×844
- [load-3s](screenshots/home-mobile-load-3s.png) — scroll Y=0, viewport 390×844
- [load-6s](screenshots/home-mobile-load-6s.png) — scroll Y=0, viewport 390×844
- [scroll-570](screenshots/home-mobile-scroll-570.png) — scroll Y=570, viewport 390×844
- [scroll-1330](screenshots/home-mobile-scroll-1330.png) — scroll Y=1330, viewport 390×844
- [scroll-2090](screenshots/home-mobile-scroll-2090.png) — scroll Y=2090, viewport 390×844
- [scroll-2850](screenshots/home-mobile-scroll-2850.png) — scroll Y=2850, viewport 390×844
- [scroll-3610](screenshots/home-mobile-scroll-3610.png) — scroll Y=3610, viewport 390×844
- [scroll-4370](screenshots/home-mobile-scroll-4370.png) — scroll Y=4370, viewport 390×844
- [scroll-5130](screenshots/home-mobile-scroll-5130.png) — scroll Y=5130, viewport 390×844
- [scroll-5890](screenshots/home-mobile-scroll-5890.png) — scroll Y=5890, viewport 390×844
- [scroll-6650](screenshots/home-mobile-scroll-6650.png) — scroll Y=6650, viewport 390×844
- [bottom](screenshots/home-mobile-bottom.png) — scroll Y=7102, viewport 390×844
- [reverse-section-3](screenshots/home-mobile-reverse-section-3.png) — scroll Y=4439, viewport 390×844
- [reverse-section-2](screenshots/home-mobile-reverse-section-2.png) — scroll Y=2913, viewport 390×844
- [reverse-section-1](screenshots/home-mobile-reverse-section-1.png) — scroll Y=1029, viewport 390×844
- [reverse-section-0](screenshots/home-mobile-reverse-section-0.png) — scroll Y=0, viewport 390×844
- [returned-top](screenshots/home-mobile-returned-top.png) — scroll Y=0, viewport 390×844
- [hero-wheel-100ms](screenshots/home-mobile-hero-wheel-100ms.png) — scroll Y=250, viewport 390×844
- [hero-wheel-settled](screenshots/home-mobile-hero-wheel-settled.png) — scroll Y=250, viewport 390×844
- [mobile-menu-open-before](screenshots/home-mobile-mobile-menu-open-before.png) — scroll Y=0, viewport 390×844
- [mobile-menu-open-120ms](screenshots/home-mobile-mobile-menu-open-120ms.png) — scroll Y=0, viewport 390×844
- [mobile-menu-open-800ms](screenshots/home-mobile-mobile-menu-open-800ms.png) — scroll Y=0, viewport 390×844
- [mobile-menu-close-before](screenshots/home-mobile-mobile-menu-close-before.png) — scroll Y=0, viewport 390×844

### combo-mobile
Source: https://taxuabooking.com/combo

- [load-700ms](screenshots/combo-mobile-load-700ms.png) — scroll Y=0, viewport 390×844
- [load-3s](screenshots/combo-mobile-load-3s.png) — scroll Y=0, viewport 390×844
- [load-6s](screenshots/combo-mobile-load-6s.png) — scroll Y=0, viewport 390×844
- [scroll-570](screenshots/combo-mobile-scroll-570.png) — scroll Y=570, viewport 390×844
- [scroll-1330](screenshots/combo-mobile-scroll-1330.png) — scroll Y=1330, viewport 390×844
- [scroll-2090](screenshots/combo-mobile-scroll-2090.png) — scroll Y=2090, viewport 390×844
- [scroll-2850](screenshots/combo-mobile-scroll-2850.png) — scroll Y=2850, viewport 390×844
- [scroll-3610](screenshots/combo-mobile-scroll-3610.png) — scroll Y=3610, viewport 390×844
- [scroll-4370](screenshots/combo-mobile-scroll-4370.png) — scroll Y=4370, viewport 390×844
- [scroll-5130](screenshots/combo-mobile-scroll-5130.png) — scroll Y=5130, viewport 390×844
- [scroll-5890](screenshots/combo-mobile-scroll-5890.png) — scroll Y=5890, viewport 390×844
- [scroll-6650](screenshots/combo-mobile-scroll-6650.png) — scroll Y=6650, viewport 390×844
- [scroll-7410](screenshots/combo-mobile-scroll-7410.png) — scroll Y=7410, viewport 390×844
- [scroll-8170](screenshots/combo-mobile-scroll-8170.png) — scroll Y=8170, viewport 390×844
- [scroll-8930](screenshots/combo-mobile-scroll-8930.png) — scroll Y=8930, viewport 390×844
- [scroll-9690](screenshots/combo-mobile-scroll-9690.png) — scroll Y=9690, viewport 390×844
- [scroll-10450](screenshots/combo-mobile-scroll-10450.png) — scroll Y=10450, viewport 390×844
- [scroll-11210](screenshots/combo-mobile-scroll-11210.png) — scroll Y=11210, viewport 390×844
- [scroll-11970](screenshots/combo-mobile-scroll-11970.png) — scroll Y=11970, viewport 390×844
- [bottom](screenshots/combo-mobile-bottom.png) — scroll Y=12399, viewport 390×844
- [reverse-section-0](screenshots/combo-mobile-reverse-section-0.png) — scroll Y=0, viewport 390×844
- [returned-top](screenshots/combo-mobile-returned-top.png) — scroll Y=0, viewport 390×844
- [accordion-before](screenshots/combo-mobile-accordion-before.png) — scroll Y=10557, viewport 390×844
- [accordion-120ms](screenshots/combo-mobile-accordion-120ms.png) — scroll Y=10557, viewport 390×844
- [accordion-800ms](screenshots/combo-mobile-accordion-800ms.png) — scroll Y=10557, viewport 390×844

### cabin-mobile
Source: https://taxuabooking.com/xe-cabin

- [load-700ms](screenshots/cabin-mobile-load-700ms.png) — scroll Y=0, viewport 390×844
- [load-3s](screenshots/cabin-mobile-load-3s.png) — scroll Y=0, viewport 390×844
- [load-6s](screenshots/cabin-mobile-load-6s.png) — scroll Y=0, viewport 390×844
- [scroll-570](screenshots/cabin-mobile-scroll-570.png) — scroll Y=570, viewport 390×844
- [scroll-1330](screenshots/cabin-mobile-scroll-1330.png) — scroll Y=1330, viewport 390×844
- [scroll-2090](screenshots/cabin-mobile-scroll-2090.png) — scroll Y=2090, viewport 390×844
- [scroll-2850](screenshots/cabin-mobile-scroll-2850.png) — scroll Y=2850, viewport 390×844
- [scroll-3610](screenshots/cabin-mobile-scroll-3610.png) — scroll Y=3610, viewport 390×844
- [scroll-4370](screenshots/cabin-mobile-scroll-4370.png) — scroll Y=4370, viewport 390×844
- [scroll-5130](screenshots/cabin-mobile-scroll-5130.png) — scroll Y=5130, viewport 390×844
- [scroll-5890](screenshots/cabin-mobile-scroll-5890.png) — scroll Y=5890, viewport 390×844
- [scroll-6650](screenshots/cabin-mobile-scroll-6650.png) — scroll Y=6650, viewport 390×844
- [scroll-7365](screenshots/cabin-mobile-scroll-7365.png) — scroll Y=7365, viewport 390×844
- [bottom](screenshots/cabin-mobile-bottom.png) — scroll Y=7365, viewport 390×844
- [reverse-section-2](screenshots/cabin-mobile-reverse-section-2.png) — scroll Y=5269, viewport 390×844
- [reverse-section-1](screenshots/cabin-mobile-reverse-section-1.png) — scroll Y=4533, viewport 390×844
- [reverse-section-0](screenshots/cabin-mobile-reverse-section-0.png) — scroll Y=0, viewport 390×844
- [returned-top](screenshots/cabin-mobile-returned-top.png) — scroll Y=0, viewport 390×844
- [accordion-before](screenshots/cabin-mobile-accordion-before.png) — scroll Y=5772, viewport 390×844
- [accordion-120ms](screenshots/cabin-mobile-accordion-120ms.png) — scroll Y=5772, viewport 390×844
- [accordion-800ms](screenshots/cabin-mobile-accordion-800ms.png) — scroll Y=5772, viewport 390×844

### homestay-mobile
Source: https://taxuabooking.com/homestay

- [load-700ms](screenshots/homestay-mobile-load-700ms.png) — scroll Y=0, viewport 390×844
- [load-3s](screenshots/homestay-mobile-load-3s.png) — scroll Y=0, viewport 390×844
- [load-6s](screenshots/homestay-mobile-load-6s.png) — scroll Y=0, viewport 390×844
- [scroll-570](screenshots/homestay-mobile-scroll-570.png) — scroll Y=570, viewport 390×844
- [scroll-1330](screenshots/homestay-mobile-scroll-1330.png) — scroll Y=1330, viewport 390×844
- [scroll-2090](screenshots/homestay-mobile-scroll-2090.png) — scroll Y=2090, viewport 390×844
- [scroll-2850](screenshots/homestay-mobile-scroll-2850.png) — scroll Y=2850, viewport 390×844
- [scroll-3610](screenshots/homestay-mobile-scroll-3610.png) — scroll Y=3610, viewport 390×844
- [scroll-4370](screenshots/homestay-mobile-scroll-4370.png) — scroll Y=4370, viewport 390×844
- [scroll-5130](screenshots/homestay-mobile-scroll-5130.png) — scroll Y=5130, viewport 390×844
- [scroll-5890](screenshots/homestay-mobile-scroll-5890.png) — scroll Y=5890, viewport 390×844
- [scroll-6650](screenshots/homestay-mobile-scroll-6650.png) — scroll Y=6650, viewport 390×844
- [scroll-7410](screenshots/homestay-mobile-scroll-7410.png) — scroll Y=7410, viewport 390×844
- [scroll-8170](screenshots/homestay-mobile-scroll-8170.png) — scroll Y=8170, viewport 390×844
- [scroll-8930](screenshots/homestay-mobile-scroll-8930.png) — scroll Y=8930, viewport 390×844
- [scroll-9690](screenshots/homestay-mobile-scroll-9690.png) — scroll Y=9690, viewport 390×844
- [scroll-10450](screenshots/homestay-mobile-scroll-10450.png) — scroll Y=10450, viewport 390×844
- [scroll-11210](screenshots/homestay-mobile-scroll-11210.png) — scroll Y=11210, viewport 390×844
- [scroll-11970](screenshots/homestay-mobile-scroll-11970.png) — scroll Y=11970, viewport 390×844
- [scroll-12730](screenshots/homestay-mobile-scroll-12730.png) — scroll Y=12730, viewport 390×844
- [bottom](screenshots/homestay-mobile-bottom.png) — scroll Y=12730, viewport 390×844
- [reverse-section-2](screenshots/homestay-mobile-reverse-section-2.png) — scroll Y=10538, viewport 390×844
- [reverse-section-1](screenshots/homestay-mobile-reverse-section-1.png) — scroll Y=6681, viewport 390×844
- [reverse-section-0](screenshots/homestay-mobile-reverse-section-0.png) — scroll Y=0, viewport 390×844
- [returned-top](screenshots/homestay-mobile-returned-top.png) — scroll Y=0, viewport 390×844
- [accordion-before](screenshots/homestay-mobile-accordion-before.png) — scroll Y=15837, viewport 390×844
- [accordion-120ms](screenshots/homestay-mobile-accordion-120ms.png) — scroll Y=15837, viewport 390×844
- [accordion-800ms](screenshots/homestay-mobile-accordion-800ms.png) — scroll Y=15837, viewport 390×844
- [card-before-hover](screenshots/homestay-mobile-card-before-hover.png) — scroll Y=1108, viewport 390×844
- [card-hover-300ms](screenshots/homestay-mobile-card-hover-300ms.png) — scroll Y=1108, viewport 390×844

### motorbike-mobile
Source: https://taxuabooking.com/thue-xe-may

- [load-700ms](screenshots/motorbike-mobile-load-700ms.png) — scroll Y=0, viewport 390×844
- [load-3s](screenshots/motorbike-mobile-load-3s.png) — scroll Y=0, viewport 390×844
- [load-6s](screenshots/motorbike-mobile-load-6s.png) — scroll Y=0, viewport 390×844
- [scroll-570](screenshots/motorbike-mobile-scroll-570.png) — scroll Y=570, viewport 390×844
- [scroll-1330](screenshots/motorbike-mobile-scroll-1330.png) — scroll Y=1330, viewport 390×844
- [scroll-2090](screenshots/motorbike-mobile-scroll-2090.png) — scroll Y=2090, viewport 390×844
- [scroll-2850](screenshots/motorbike-mobile-scroll-2850.png) — scroll Y=2850, viewport 390×844
- [scroll-3610](screenshots/motorbike-mobile-scroll-3610.png) — scroll Y=3610, viewport 390×844
- [bottom](screenshots/motorbike-mobile-bottom.png) — scroll Y=3627, viewport 390×844
- [reverse-section-1](screenshots/motorbike-mobile-reverse-section-1.png) — scroll Y=1580, viewport 390×844
- [reverse-section-0](screenshots/motorbike-mobile-reverse-section-0.png) — scroll Y=0, viewport 390×844
- [returned-top](screenshots/motorbike-mobile-returned-top.png) — scroll Y=0, viewport 390×844
- [control-0-before](screenshots/motorbike-mobile-control-0-before.png) — scroll Y=0, viewport 390×844
- [control-0-120ms](screenshots/motorbike-mobile-control-0-120ms.png) — scroll Y=0, viewport 390×844
- [control-0-800ms](screenshots/motorbike-mobile-control-0-800ms.png) — scroll Y=0, viewport 390×844
- [control-1-before](screenshots/motorbike-mobile-control-1-before.png) — scroll Y=0, viewport 390×844
- [control-1-120ms](screenshots/motorbike-mobile-control-1-120ms.png) — scroll Y=0, viewport 390×844
- [control-1-800ms](screenshots/motorbike-mobile-control-1-800ms.png) — scroll Y=0, viewport 390×844
- [accordion-before](screenshots/motorbike-mobile-accordion-before.png) — scroll Y=2035, viewport 390×844
- [accordion-120ms](screenshots/motorbike-mobile-accordion-120ms.png) — scroll Y=2035, viewport 390×844
- [accordion-800ms](screenshots/motorbike-mobile-accordion-800ms.png) — scroll Y=2035, viewport 390×844
- [card-before-hover](screenshots/motorbike-mobile-card-before-hover.png) — scroll Y=800, viewport 390×844
- [card-hover-300ms](screenshots/motorbike-mobile-card-hover-300ms.png) — scroll Y=800, viewport 390×844

### driver-mobile
Source: https://taxuabooking.com/xe-om

- [load-700ms](screenshots/driver-mobile-load-700ms.png) — scroll Y=0, viewport 390×844
- [load-3s](screenshots/driver-mobile-load-3s.png) — scroll Y=0, viewport 390×844
- [load-6s](screenshots/driver-mobile-load-6s.png) — scroll Y=0, viewport 390×844
- [scroll-570](screenshots/driver-mobile-scroll-570.png) — scroll Y=570, viewport 390×844
- [scroll-1330](screenshots/driver-mobile-scroll-1330.png) — scroll Y=1330, viewport 390×844
- [scroll-2090](screenshots/driver-mobile-scroll-2090.png) — scroll Y=2090, viewport 390×844
- [scroll-2850](screenshots/driver-mobile-scroll-2850.png) — scroll Y=2850, viewport 390×844
- [scroll-3610](screenshots/driver-mobile-scroll-3610.png) — scroll Y=3610, viewport 390×844
- [scroll-4370](screenshots/driver-mobile-scroll-4370.png) — scroll Y=4370, viewport 390×844
- [scroll-5130](screenshots/driver-mobile-scroll-5130.png) — scroll Y=5130, viewport 390×844
- [scroll-5890](screenshots/driver-mobile-scroll-5890.png) — scroll Y=5890, viewport 390×844
- [bottom](screenshots/driver-mobile-bottom.png) — scroll Y=6417, viewport 390×844
- [reverse-section-2](screenshots/driver-mobile-reverse-section-2.png) — scroll Y=4371, viewport 390×844
- [reverse-section-1](screenshots/driver-mobile-reverse-section-1.png) — scroll Y=2407, viewport 390×844
- [reverse-section-0](screenshots/driver-mobile-reverse-section-0.png) — scroll Y=0, viewport 390×844
- [returned-top](screenshots/driver-mobile-returned-top.png) — scroll Y=0, viewport 390×844
- [control-0-before](screenshots/driver-mobile-control-0-before.png) — scroll Y=0, viewport 390×844
- [control-0-120ms](screenshots/driver-mobile-control-0-120ms.png) — scroll Y=0, viewport 390×844
- [control-0-800ms](screenshots/driver-mobile-control-0-800ms.png) — scroll Y=0, viewport 390×844
- [accordion-before](screenshots/driver-mobile-accordion-before.png) — scroll Y=4825, viewport 390×844
- [accordion-120ms](screenshots/driver-mobile-accordion-120ms.png) — scroll Y=4825, viewport 390×844
- [accordion-800ms](screenshots/driver-mobile-accordion-800ms.png) — scroll Y=4825, viewport 390×844

### taxi-mobile
Source: https://taxuabooking.com/taxi

- [load-700ms](screenshots/taxi-mobile-load-700ms.png) — scroll Y=0, viewport 390×844
- [load-3s](screenshots/taxi-mobile-load-3s.png) — scroll Y=0, viewport 390×844
- [load-6s](screenshots/taxi-mobile-load-6s.png) — scroll Y=0, viewport 390×844
- [scroll-570](screenshots/taxi-mobile-scroll-570.png) — scroll Y=570, viewport 390×844
- [scroll-1330](screenshots/taxi-mobile-scroll-1330.png) — scroll Y=1330, viewport 390×844
- [scroll-2090](screenshots/taxi-mobile-scroll-2090.png) — scroll Y=2090, viewport 390×844
- [scroll-2850](screenshots/taxi-mobile-scroll-2850.png) — scroll Y=2850, viewport 390×844
- [scroll-3610](screenshots/taxi-mobile-scroll-3610.png) — scroll Y=3610, viewport 390×844
- [scroll-4370](screenshots/taxi-mobile-scroll-4370.png) — scroll Y=4370, viewport 390×844
- [scroll-5130](screenshots/taxi-mobile-scroll-5130.png) — scroll Y=5130, viewport 390×844
- [bottom](screenshots/taxi-mobile-bottom.png) — scroll Y=5281, viewport 390×844
- [reverse-section-1](screenshots/taxi-mobile-reverse-section-1.png) — scroll Y=3210, viewport 390×844
- [reverse-section-0](screenshots/taxi-mobile-reverse-section-0.png) — scroll Y=0, viewport 390×844
- [returned-top](screenshots/taxi-mobile-returned-top.png) — scroll Y=0, viewport 390×844
- [control-0-before](screenshots/taxi-mobile-control-0-before.png) — scroll Y=0, viewport 390×844
- [control-0-120ms](screenshots/taxi-mobile-control-0-120ms.png) — scroll Y=0, viewport 390×844
- [control-0-800ms](screenshots/taxi-mobile-control-0-800ms.png) — scroll Y=0, viewport 390×844
- [accordion-before](screenshots/taxi-mobile-accordion-before.png) — scroll Y=3688, viewport 390×844
- [accordion-120ms](screenshots/taxi-mobile-accordion-120ms.png) — scroll Y=3688, viewport 390×844
- [accordion-800ms](screenshots/taxi-mobile-accordion-800ms.png) — scroll Y=3688, viewport 390×844

## Supplemental evidence

[Detailed scene and mobile interaction states](detail-observations.json) resolve the mobile menu locator issue. [Adaptive homestay scroll](adaptive-scroll.json) revisits both listing widths after lazy image height changes. [Service-control states](control-observations.json) record harmless control changes without form submissions.

## Traversal caveats

The scripts use bounded step safety caps. The table reports actual captured geometry, not an assumption that a loop always reaches the end. Deliberate customer-content masking is the only section omitted from visual analysis. A locator failure after scrolling does not erase retained scroll evidence.

## Detailed scene / mobile states


### combo

- [initial](screenshots/detail-combo-initial.png) — scroll Y=0
- [after-1s](screenshots/detail-combo-after-1s.png) — scroll Y=0
- [after-3s](screenshots/detail-combo-after-3s.png) — scroll Y=0
- [after-6s](screenshots/detail-combo-after-6s.png) — scroll Y=0
- [after-10s](screenshots/detail-combo-after-10s.png) — scroll Y=0
- [scroll-200](screenshots/detail-combo-scroll-200.png) — scroll Y=200
- [scroll-200-stationary](screenshots/detail-combo-scroll-200-stationary.png) — scroll Y=200
- [reverse-top](screenshots/detail-combo-reverse-top.png) — scroll Y=0
- [trip-mode-before](screenshots/detail-combo-trip-mode-before.png) — scroll Y=0
- [trip-mode-200ms](screenshots/detail-combo-trip-mode-200ms.png) — scroll Y=0
- [trip-mode-settled](screenshots/detail-combo-trip-mode-settled.png) — scroll Y=0

### home

- [initial](screenshots/detail-home-initial.png) — scroll Y=0
- [after-1s](screenshots/detail-home-after-1s.png) — scroll Y=0
- [after-3s](screenshots/detail-home-after-3s.png) — scroll Y=0
- [after-6s](screenshots/detail-home-after-6s.png) — scroll Y=0
- [after-10s](screenshots/detail-home-after-10s.png) — scroll Y=0
- [scroll-200](screenshots/detail-home-scroll-200.png) — scroll Y=200
- [scroll-200-stationary](screenshots/detail-home-scroll-200-stationary.png) — scroll Y=200
- [reverse-top](screenshots/detail-home-reverse-top.png) — scroll Y=0
- [cabin-section](screenshots/detail-home-cabin-section.png) — scroll Y=1200
- [cabin-stationary](screenshots/detail-home-cabin-stationary.png) — scroll Y=1200
- [reduced-motion](screenshots/detail-home-reduced-motion.png) — scroll Y=1200
- [mobile-reduced-motion](screenshots/detail-home-mobile-reduced-motion.png) — scroll Y=0
- [mobile-menu-before](screenshots/detail-home-mobile-menu-before.png) — scroll Y=0
- [mobile-menu-open-120ms](screenshots/detail-home-mobile-menu-open-120ms.png) — scroll Y=0
- [mobile-menu-open-settled](screenshots/detail-home-mobile-menu-open-settled.png) — scroll Y=0
- [mobile-menu-closed](screenshots/detail-home-mobile-menu-closed.png) — scroll Y=0
- [mobile-tab-Combo](screenshots/detail-home-mobile-tab-Combo.png) — scroll Y=481
- [mobile-tab-Xe-cabin](screenshots/detail-home-mobile-tab-Xe-cabin.png) — scroll Y=481
- [mobile-tab-Homestay](screenshots/detail-home-mobile-tab-Homestay.png) — scroll Y=481
- [mobile-tab-Thuê-xe-máy](screenshots/detail-home-mobile-tab-Thuê-xe-máy.png) — scroll Y=481
- [mobile-tab-Xe-ôm](screenshots/detail-home-mobile-tab-Xe-ôm.png) — scroll Y=481
- [mobile-tab-Taxi](screenshots/detail-home-mobile-tab-Taxi.png) — scroll Y=481

## Adaptive homestay traversal


### desktop

- [top](screenshots/homestay-adaptive-desktop-top.png) — scroll Y=0
- [y-660](screenshots/homestay-adaptive-desktop-y-660.png) — scroll Y=660
- [y-1760](screenshots/homestay-adaptive-desktop-y-1760.png) — scroll Y=1760
- [y-2860](screenshots/homestay-adaptive-desktop-y-2860.png) — scroll Y=2860
- [y-3960](screenshots/homestay-adaptive-desktop-y-3960.png) — scroll Y=3960
- [y-5060](screenshots/homestay-adaptive-desktop-y-5060.png) — scroll Y=5060
- [y-6160](screenshots/homestay-adaptive-desktop-y-6160.png) — scroll Y=6160
- [y-7260](screenshots/homestay-adaptive-desktop-y-7260.png) — scroll Y=7260
- [y-8360](screenshots/homestay-adaptive-desktop-y-8360.png) — scroll Y=8360
- [y-9460](screenshots/homestay-adaptive-desktop-y-9460.png) — scroll Y=9460
- [y-10560](screenshots/homestay-adaptive-desktop-y-10560.png) — scroll Y=10560
- [y-11660](screenshots/homestay-adaptive-desktop-y-11660.png) — scroll Y=11660
- [y-12760](screenshots/homestay-adaptive-desktop-y-12760.png) — scroll Y=12760
- [bottom](screenshots/homestay-adaptive-desktop-bottom.png) — scroll Y=13204
- [reverse-0](screenshots/homestay-adaptive-desktop-reverse-0.png) — scroll Y=13204
- [reverse-1](screenshots/homestay-adaptive-desktop-reverse-1.png) — scroll Y=13204
- [reverse-2](screenshots/homestay-adaptive-desktop-reverse-2.png) — scroll Y=13204
- [reverse-3](screenshots/homestay-adaptive-desktop-reverse-3.png) — scroll Y=13204

### mobile

- [top](screenshots/homestay-adaptive-mobile-top.png) — scroll Y=0
- [y-660](screenshots/homestay-adaptive-mobile-y-660.png) — scroll Y=660
- [y-1540](screenshots/homestay-adaptive-mobile-y-1540.png) — scroll Y=1540
- [y-2420](screenshots/homestay-adaptive-mobile-y-2420.png) — scroll Y=2420
- [y-3300](screenshots/homestay-adaptive-mobile-y-3300.png) — scroll Y=3300
- [y-4180](screenshots/homestay-adaptive-mobile-y-4180.png) — scroll Y=4180
- [y-5060](screenshots/homestay-adaptive-mobile-y-5060.png) — scroll Y=5060
- [y-5940](screenshots/homestay-adaptive-mobile-y-5940.png) — scroll Y=5940
- [y-6820](screenshots/homestay-adaptive-mobile-y-6820.png) — scroll Y=6820
- [y-7700](screenshots/homestay-adaptive-mobile-y-7700.png) — scroll Y=7700
- [y-8580](screenshots/homestay-adaptive-mobile-y-8580.png) — scroll Y=8580
- [y-9460](screenshots/homestay-adaptive-mobile-y-9460.png) — scroll Y=9460
- [y-10340](screenshots/homestay-adaptive-mobile-y-10340.png) — scroll Y=10340
- [y-11220](screenshots/homestay-adaptive-mobile-y-11220.png) — scroll Y=11220
- [y-12100](screenshots/homestay-adaptive-mobile-y-12100.png) — scroll Y=12100
- [y-12980](screenshots/homestay-adaptive-mobile-y-12980.png) — scroll Y=12980
- [y-13860](screenshots/homestay-adaptive-mobile-y-13860.png) — scroll Y=13860
- [y-14740](screenshots/homestay-adaptive-mobile-y-14740.png) — scroll Y=14740
- [y-15620](screenshots/homestay-adaptive-mobile-y-15620.png) — scroll Y=15620
- [y-16500](screenshots/homestay-adaptive-mobile-y-16500.png) — scroll Y=16500
- [y-17380](screenshots/homestay-adaptive-mobile-y-17380.png) — scroll Y=17380
- [bottom](screenshots/homestay-adaptive-mobile-bottom.png) — scroll Y=17477
- [reverse-0](screenshots/homestay-adaptive-mobile-reverse-0.png) — scroll Y=17477
- [reverse-1](screenshots/homestay-adaptive-mobile-reverse-1.png) — scroll Y=17477
- [reverse-2](screenshots/homestay-adaptive-mobile-reverse-2.png) — scroll Y=16997
- [reverse-3](screenshots/homestay-adaptive-mobile-reverse-3.png) — scroll Y=16757

## Service-specific control states


### combo

- [before](screenshots/controls-combo-before.png) — scroll Y=0
- [action-0-150ms](screenshots/controls-combo-action-0-150ms.png) — scroll Y=0
- [action-0-700ms](screenshots/controls-combo-action-0-700ms.png) — scroll Y=0
- [action-1-150ms](screenshots/controls-combo-action-1-150ms.png) — scroll Y=0
- [action-1-700ms](screenshots/controls-combo-action-1-700ms.png) — scroll Y=0
- [action-2-150ms](screenshots/controls-combo-action-2-150ms.png) — scroll Y=0
- [action-2-700ms](screenshots/controls-combo-action-2-700ms.png) — scroll Y=0

### cabin

- [before](screenshots/controls-cabin-before.png) — scroll Y=0
- [action-0-150ms](screenshots/controls-cabin-action-0-150ms.png) — scroll Y=0
- [action-0-700ms](screenshots/controls-cabin-action-0-700ms.png) — scroll Y=0
- [action-1-150ms](screenshots/controls-cabin-action-1-150ms.png) — scroll Y=0
- [action-1-700ms](screenshots/controls-cabin-action-1-700ms.png) — scroll Y=0
- [action-2-150ms](screenshots/controls-cabin-action-2-150ms.png) — scroll Y=0
- [action-2-700ms](screenshots/controls-cabin-action-2-700ms.png) — scroll Y=0

### homestay

- [before](screenshots/controls-homestay-before.png) — scroll Y=0
- [action-0-150ms](screenshots/controls-homestay-action-0-150ms.png) — scroll Y=0
- [action-0-700ms](screenshots/controls-homestay-action-0-700ms.png) — scroll Y=0
- [action-1-150ms](screenshots/controls-homestay-action-1-150ms.png) — scroll Y=0
- [action-1-700ms](screenshots/controls-homestay-action-1-700ms.png) — scroll Y=0

### motorbike

- [before](screenshots/controls-motorbike-before.png) — scroll Y=0
- [action-0-150ms](screenshots/controls-motorbike-action-0-150ms.png) — scroll Y=0
- [action-0-700ms](screenshots/controls-motorbike-action-0-700ms.png) — scroll Y=0
- [action-1-150ms](screenshots/controls-motorbike-action-1-150ms.png) — scroll Y=0
- [action-1-700ms](screenshots/controls-motorbike-action-1-700ms.png) — scroll Y=0
- [action-2-150ms](screenshots/controls-motorbike-action-2-150ms.png) — scroll Y=0
- [action-2-700ms](screenshots/controls-motorbike-action-2-700ms.png) — scroll Y=0
- [action-3-150ms](screenshots/controls-motorbike-action-3-150ms.png) — scroll Y=0
- [action-3-700ms](screenshots/controls-motorbike-action-3-700ms.png) — scroll Y=0

### driver

- [before](screenshots/controls-driver-before.png) — scroll Y=0
- [action-0-150ms](screenshots/controls-driver-action-0-150ms.png) — scroll Y=0
- [action-0-700ms](screenshots/controls-driver-action-0-700ms.png) — scroll Y=0
- [action-1-150ms](screenshots/controls-driver-action-1-150ms.png) — scroll Y=0
- [action-1-700ms](screenshots/controls-driver-action-1-700ms.png) — scroll Y=0
- [action-2-150ms](screenshots/controls-driver-action-2-150ms.png) — scroll Y=0
- [action-2-700ms](screenshots/controls-driver-action-2-700ms.png) — scroll Y=0

### taxi

- [before](screenshots/controls-taxi-before.png) — scroll Y=0
- [action-0-150ms](screenshots/controls-taxi-action-0-150ms.png) — scroll Y=0
- [action-0-700ms](screenshots/controls-taxi-action-0-700ms.png) — scroll Y=0
- [action-1-150ms](screenshots/controls-taxi-action-1-150ms.png) — scroll Y=0
- [action-1-700ms](screenshots/controls-taxi-action-1-700ms.png) — scroll Y=0
- [action-2-150ms](screenshots/controls-taxi-action-2-150ms.png) — scroll Y=0
- [action-2-700ms](screenshots/controls-taxi-action-2-700ms.png) — scroll Y=0
