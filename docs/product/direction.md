# Product direction and scope

Owner: Jayant for product intent; Codex for maintaining the documented proposal and implementation evidence. Updated: 30 November 2026.

## Confirmed direction

- Build in Rikuj for India, using the researched clinic, hospital and connected-business foundation.
- Understand and support records across the care and business lifecycle, including organisation/setup, patient access, clinical and hospital work, diagnostics, pharmacy, finance and support. This is a scope map, not a commitment to deliver every area in the first increment.
- Keep the eventual customer and specialty target open. A small-clinic flow is the first integration proof, not a permanent restriction on the product or business.
- Use the existing entities, fields, relationships and exception analysis as reviewed proposals. Resolve implementation choices rather than starting another unlimited source-search cycle.
- Use the six common columns in future tables. The [readable public-ID contract](../platform/data/public-identifiers.md) is now selected: permanent issuer code, record kind and an expandable sequence with eight-digit minimum padding; it is the visible Rikuj reference, not a second generic business-number layer.
- Supabase Free, Drizzle and multiple owned schemas are the stated platform direction; exact versions, schema placement, access, capacity and migration decisions remain to be made.
- Keep application hosting for the end phase. Use one hosted Supabase project for development and production for now; local disposable validation remains available. Project creation/existence is unverified. Follow the [environment policy](../architecture/environment-policy.md); no hosted reset/apply is authorised by this documentation task.
- Use fictional records; no live filing, payments or external clinical data exchange during foundation work.
- Staff feedback comes after a usable product; online gaps are recorded rather than made an interview prerequisite.

## First end-to-end implementation proof

Set up an operating organisation/facility/site/service; establish authorised staff access; find/register a local patient with uncertain particulars allowed; book or record a walk-in; record arrival; let an authorised doctor start the same patient's consultation. Reuse the same records and scope throughout. Include a second site and a second independent business in the access test fixtures so isolation is proved early.

This proof does not require an insurance claims product, a native mobile app, a standalone management app or AI. The selected first-client baseline is one responsive staff web app at `apps/care/web`, with login inside it. Management is an authorised workspace, not a separate app. Future patient/helper, partner and company-support authority remain distinct. See the [initial application contract](../applications/initial-application-boundaries.md), [organisation/scope contract](../domains/organisation/operating-context-and-scope.md) and [initial access contract](../platform/access/initial-enforcement-contract.md). These are documented choices, not implemented services or actual grants.

## Do not mistake these for settled decisions

Future-client names/count, concrete protected database transport, exact dependency versions/future-domain schema extensions, clinical amendment implementation, deletion/retention policies, app route conventions, price/tax/accounting rules and live external integrations remain open at the appropriate checklist gate. Source observations are not nationwide legal rules. No source code or migration history from another product is an implementation baseline.

[Decisions](../decisions/README.md) · [Implementation queue](implementation-checklist.md) · [Business/application comparison](../applications/business-comparison.md)

## Selected common-column and bootstrap baseline

Use server-side UUIDv7 from the maintained `uuid` package behind one trusted boundary; protect the six common fields through a database-enforced technical row guard and transaction-scoped verified actor attribution. Bootstrap the first real actor through a separately commissioned one-time procedure, with a constrained self-reference and bounded setup event. These choices complete P1.4 design; no package, trigger, actor, schema or grant is implemented. [Contracts](../platform/data/common-columns.md).

## Selected physical foundation

The [P1.5 database specification](../architecture/database/README.md) maps the first slice to concrete private schemas, table columns/types/conditions, relational endpoints, constraints/guards and indexes. All source logical records outside this slice remain explicitly deferred. The nine chosen owners are not a permanent schema-count limit or a promise of implemented hospital functionality. No migrations are generated yet.
