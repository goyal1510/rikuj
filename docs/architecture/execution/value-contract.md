# Time, precision, options and presentation values

Status: selected P1.8 design, 30 November 2026. No formatting/date/policy library code exists yet. [Execution index](README.md) · [Database shared contract](../database/platform/shared-contracts.md).

## Public serialisation

| Value | Wire representation | Validation and display |
| --- | --- | --- |
| Civil date | Strict `YYYY-MM-DD` string | Calendar validity; no `new Date(dateOnly)` round trip, UTC midnight or automatic operator-zone shift. Preserve DOB/source/service date meaning. |
| Known instant | RFC3339 string with explicit offset; server canonical UTC response up to six fractional digits | Preserve original known source zone separately. No unzoned timestamp accepted as an instant. |
| Partial/unknown source time | Tagged exact-date/instant/interval/reported/unknown object with original source text/reason | Do not invent date, time, end or zone. Local activation needing an exact interval remains blocked until actual supported timing exists. |
| Effective period | Exact dates or instants, with explicit precision and half-open local `[from, until)` basis | Original inclusive “valid through” is retained with source basis. Convert to a local exclusive bound only when supported; null is unknown/open, not wildcard. |
| Money | Decimal string plus currency, e.g. `{ "amount": "4000.00", "currency_code": "INR" }` | No JSON number/float arithmetic. DB numeric precision and configured currency/document rounding; six storage decimals do not mean six displayed decimals. |
| Quantity/value | Exact decimal string, source unit/method/context; reported source text where needed | Product-specific rational conversion. Do not sum incompatible packs/units/currencies or coerce unknown value to zero. |
| Row/sequence/revision bigint | Decimal digit string or opaque ETag for concurrency | Never JS unsafe integer or number of leading-zero width. Internal row revision is not a caller-editable field. |
| Internal ID | Not a public DTO field | Branded public reference at the boundary; exact checked UUID FK inside the trusted command only. |
| Published code | Known code value plus pinned version public reference/family descriptor | Source payer/status/medical code retains issuer/release/unknown semantics. Display label or colour is not meaning or a transition. |

The staff UI's initial locale is `en-IN`: date display `dd/MM/yyyy`, date input accepts one explicit selected format or the controlled calendar, never ambiguous auto-detection. ISO is the transport/storage contract. Patient/helping-person language or business locale can select an authorised published presentation preference; it cannot reinterpret already stored dates. Source operating time zone is configured per relevant facility/site/service context, with `Asia/Kolkata` only when actually selected for that Indian context. Laptop zone never defines service/claim/financial day.

Date-fns/`@date-fns/tz` and native Intl are selected for formatting/zone utilities. They do not repair missing source precision or choose an ambiguous historical DST offset. An ambiguous/nonexistent source local time requires an explicit offset/source clarification; retain the original text if unresolved. Operators may view an instant in their preferred zone with a clear source/display zone label; a civil service date stays the same day.

## Governed choices and five independent work facts

Internal status, reason, outcome, owner queue and source-reported external status are independent fields. A reason can explain a hold; outcome records the last completed action's result; owner queue identifies next responsibility; external status is a dated assertion by its source. No universal status enum, clinic-versus-billing role ladder or imported workflow is introduced.

Published option/code versions own semantic value and applicability. Transition definitions plus typed command guards own allowed actions and required evidence. Business presentation versions own label/chip/colour/icon. Page configuration defaults and user/page preferences own rows/page, visible columns, sort/filter/group settings. A colour/label, saved filter or DB string cannot create a command, remove a blocker, widen a field projection or enable arbitrary SQL.

Option endpoints return only allowed published values for actual command/domain/scope and version. Keep old version display with historical records; changing the current label does not rewrite source evidence. Source codes that do not map to known internal meaning remain source values, not forced guesses. Unknown disabled option cannot be submitted merely because an old page cached it. Form submission validates code family/version and current applicability again.

Preference precedence is schema defaults → business/page defaults → current user's page preference, all bounded by the page contract and current server projection. Page size is 1..200 (default 50), not a global hardcoded user constant. Column/filter/group keys are registered field descriptors. Restoring a saved view with now-hidden fields drops/denies those fields explicitly; it cannot query them invisibly. Personal display state never changes clinic/customer grants.

## Precision and correction examples

- A reported age “about 60” does not become an exact DOB; no supplied age leaves age/source fields null as the dictionary permits.
- A coverage valid through a source civil date retains that wording. A reusable verified window also needs its own accepted scope, verifier/run and explicit local bounds; absence of scope is not “all services”.
- A known unit price/currency with unknown quantity/total remains valid source data; it does not imply a billed amount.
- A ₹1,000 refund request is not approved, instructed or confirmed until each relevant fact/evidence exists. “Processing” from a portal is not local completed or financially posted status.
- A changed future dental item, repeated rehab session, actual medicine administration and amended report are separate records/versions, not edits to an already signed historical fact.

## Required implementation proof later

Strict calendar parsing/leap days, India/source-zone versus operator-zone display, DST ambiguity/nonexistence, inclusive-source conversion only with basis, microsecond/bigint round trips, decimal allocation/rounding, unit conversion, published option/version expiry and preference/projection reduction. No UI library's locale or native Date constructor is accepted as proof of these contracts.

## Exact adapter handling

Use an isolated decimal.js context with precision 80 for intermediate calculations, not mutable global defaults. Round only at the explicitly selected document/currency/quantity rule; reject database precision overflow before posting, never truncate silently. Preserve rational unit basis and source rounding evidence. Currency display must not convert large decimal strings to JavaScript Number.

Drizzle date/timestamp mappings use lossless string mode with the tested postgres.js parser behaviour; numeric/bigint remain strings. Every protected transaction sets its local DB time zone to UTC. Serialize exact DB timestamp text to RFC3339 while preserving up to six fractional digits; do not pass persistence timestamps through JavaScript Date/date-fns and claim microseconds survived. date-fns/Intl may format a display value at their supported resolution while the original exact instant remains unchanged. Verify raw-driver/ORM round trips before implementation acceptance.

## Initial manual-flow published choices

The [structured manual contract](manual-flow-contract.json) selects 26 initial option families and their versioned values, labels, order and allowlisted presentation tokens. These are publication inputs, not seeded rows or client-authorised transitions. Database publication supplies presentation; server command preconditions control allowed state changes. User/page preferences do not extend capability or filter scope.

## Configurable Options And View State — DEC-026

[Server-view configuration](server-view-contract.md#6-database-configuration-and-options) adds explicit historical-choice versus new-selection behaviour, complete immutable applied state and separate personal/named-view storage. Options/labels/availability do not introduce executable clinical/workflow logic. [Physical additions remain proposed](../database/platform/server-view-gap-review.md); existing option/version provenance rules remain in force.
