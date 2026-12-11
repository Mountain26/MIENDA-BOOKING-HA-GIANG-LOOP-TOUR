# Full-site implementation plan

Date: 2026-12-11. User-authorized expansion replaces the historical homepage-only scope. Launch identity: **Booking Ha Giang Loop**. MIENDA is a future independent brand, not public branding. No payments, deployment, commits or real customer data.

## Evidence and preservation

Read AGENTS and all five context/handoff documents, original Phase 1/revision reports, animation audit, retained observations/control evidence and current Next guides. Retain existing photo hero, cloud entrance and original 24s bus/passenger scene. Reference: `../research/animation-audit.md`; source complete narrative duration remains unknown. Service scenes will be original CSS/SVG derivatives of our own scenery, not copied reference graphics. Existing uncommitted/untracked work must survive.

## Architecture / route map

- `/` Vietnamese homepage; `/en` English homepage. All customer paths have `/en/...` equivalents, with shared bilingual typed content rather than machine translation or DOM rewriting.
- Services: `/tours`, `/bus-tickets`, `/homestays`, `/motorbike-rentals`, `/easy-riders`, `/transfers`, `/combos`; details at `/<service>/<slug>`.
- `/travel-guide` and `/travel-guide/<slug>`; `/about`, `/contact`, `/faq`, `/booking-lookup`, `/privacy`, `/terms`, `/booking-policy`.
- `/demo-admin`: isolated, explicitly local demo dashboard; synthetic requests only, no authentication claim. No real customer fields or staff notifications. No private API or inventory connection.
- Shared shell/navigation/footer, typed bilingual service/product/provider catalog, reusable cards/search/filter/sort, service landscapes, consistent detail/itinerary/gallery and booking request UI.
- Local demo repository via versioned browser storage, whitelisted non-sensitive fields, random references, validation and recoverable storage errors. Lookup/dashboard use the same service. Typed future server repository boundary; no fake live integration.
- SEO: per-route metadata/alternates, OG, sitemap/robots, conservative structured data without reviews or live availability. Demo remains noindex until a separate approved launch configuration.

## Batches / ownership checklist

- [x] Read existing context, code and retained evidence; establish plan.
- [x] A. Shared domain + bilingual data; shell/branding and design foundations.
- [x] B. Seven service listings/details, sample inventory filtering/sorting and original service scenes.
- [x] C. Validated safe demo requests, persisted non-sensitive references, lookup and demo status processing.
- [x] D. Guides/articles, about/contact/FAQ/policies; custom loading/error/404/empty states; metadata.
- [x] E. Homepage integration/localization, preserve motion and improve real route navigation.
- [x] F. Production checks and Playwright at 1440/390/768/1920: navigation, categories, dates/validation, filters/sort, booking/lookup/admin, locale and mobile menu, no overflow/errors; reduced motion, screenshots/axe and comparison with retained audit.
- [x] G. Update context/architecture/progress/handoff/decisions and production-readiness gaps.

Parallel independent ownership permitted by installed clone-website skill: catalog/data/components; demo booking/storage/admin; homepage integration. Lead owns route composition, shared shell, guide/static content, metadata, integration and final QA. No overlapping file ownership.

## Commercial launch prerequisites (not implemented by assumption)

Verified supplier contracts/prices/schedules/photos and Thuận Thực route/fleet/operating data; authenticated staff and authorization; durable server database and transactions, abuse controls, contact-data minimization/encryption/retention and privacy process; real notification delivery; manual availability/confirmation workflow; monitoring/backups; final legal content and business contact details; accessibility/device/security review and approved domain/hosting. No online payment integration.

Implementation-specific tradeoffs and actual test outcomes will be recorded as batches finish. Do not label planned items complete or synthetic requests received/confirmed by staff.

Execution complete: see [full-site report](full-site-report.md), [browser results](../validation/full-site/browser-results.json), [SEO checks](../validation/full-site/seo-results.json) and [visual comparisons](../validation/full-site/comparison.html). Production/demo distinction and remaining work are explicit in [PRODUCTION_READINESS](../PRODUCTION_READINESS.md).
