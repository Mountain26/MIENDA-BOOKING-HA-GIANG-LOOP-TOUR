# Before commercial launch

The current website is a local demo of Booking Ha Giang Loop. It does not accept real booking requests, protect a live admin system, reserve inventory or notify staff. No online payment integration is planned by this task.

## Must be supplied and approved

- Legal trading identity, official domain, public contact channels and verified meeting points; do not publish invented contacts.
- Supplier contracts, product descriptions/photos, actual prices/inclusions/exclusions, operating schedules/capacity and ownership of partner versus directly operated services. The sample “direct” provider is an illustration of the future model, not a current operated product.
- Thuận Thực approved operating data and explicit permission for any future integration. The owner's family relationship provides no technical inventory access by itself.
- Service-specific cancellation/amendment/confirmation terms, privacy notice, staff responsibilities and lawful customer-data handling. Current policy pages are clearly marked demo drafts, not final commercial documents.

## Engineering work still required

1. Choose and implement durable server storage and authenticated staff access with role/record authorization. `/demo-admin` currently reads synthetic browser data only; it is public by design and must never receive real customers.
2. Implement reviewed server-side input validation, data minimization, protected contact storage, retention/deletion/export handling, audit trails, session/CSRF protections where applicable, rate/abuse controls and safe error reporting. There are no real contact fields in this demo.
3. Implement request delivery and receipt tracking, staff availability checks, supplier acknowledgement and explicit manual confirmation. A request must never imply a seat/room/vehicle hold. Add idempotency, concurrency control and durable status history; demo storage has neither cross-tab transactions nor server durability.
4. Select any provider adapters only after access/contract validation. The design-only ports in `src/lib/travel/server-contracts.ts` are **not implementations or endpoints**. Do not infer a real API from them.
5. Define locked quotations and change policies. The browser demo recalculates totals from the current sample catalog; it is unsuitable for commercial pricing records.
6. Add monitoring, backups/restores, access review, incident procedures, delivery retries and operational testing. No hosting/security/deployment configuration has been approved here.
7. Test real devices and Safari, assistive technology, consent/privacy flows, loading/connection failures, field performance and the complete staff workflow. Headless Chrome screenshots/axe do not certify accessibility or production safety.
8. Configure `NEXT_PUBLIC_SITE_URL` to the approved origin and review canonical/alternate/OG/sitemap output. The current local fallback is `http://localhost:3101`. Demo pages are noindex and robots blocks crawling; change that only with approved live content and safeguards. Exclude admin/lookup from public discovery.

## Current intentional demo limits

Versioned same-origin localStorage, maximum 100 synthetic requests; random references are convenience identifiers, not authentication secrets. Requests disappear on clear/private-session expiration and do not sync between devices. Status processing is a local simulation. Products and suppliers are read-only in the demo dashboard; no supplier/product CRUD or live inventory management is implemented. No real customer data, authentication, notifications, provider connectivity, payment or deployment.

English content and per-page metadata are server-rendered; the outer document's language starts Vietnamese and is synchronized by `LocaleSync` after hydration, with localized `lang` containers around page content. Before public indexing, use locale-aware server root layouts for an exact SSR `<html lang>` on every locale.
