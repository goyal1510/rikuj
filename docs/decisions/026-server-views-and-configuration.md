# DEC-026 — Server Views And Database-Controlled Configuration

Date:17December2026. Status: direction selected under Jayant's instruction to proceed with the final recommendation; detailed physical delta remains proposed for canonical specification review. Owner: Codex.

## Context

The current fake-data UI has shared table controls but browser-local execution/preferences. Jayant requires server-side filtering, search, sorting, grouping, paging, refresh/history restoration, and database-managed options/columns/cards/defaults. Sensitive healthcare search particulars must not be placed directly in URLs.

## Decision

Use readable routes plus opaque random references to immutable applied view-state records. Separate temporary state, deliberate personal defaults and named saved-view revisions. Database configuration selects supported registered behaviour; typed backend queries enforce current authority and execute it. Retain the existing cursor/keyset API contract rather than replacing it with unlimited numeric offset paging. Sharing requires explicit recipient grants plus the recipient's current data/field authority; copying a link alone grants nothing.

The [execution owner](../architecture/execution/server-view-contract.md) defines precedence, query bounds, lifecycle, cursor recovery, cards, errors, sharing, performance, package boundaries and SV01–SV20 acceptance cases. The [physical gap review](../architecture/database/platform/server-view-gap-review.md) maps existing owners and proposed fields/relationships/index dependencies. Do not copy those definitions here.

## Alternatives And Consequences

Raw query parameters are useful for ordinary public search but expose sensitive particulars. Whole encrypted URLs retain readability/debugging/expiry/revocation difficulties without replacing authorisation. A mutable per-user last-view row would make old/shared links change unexpectedly. The selected reference model adds state storage, expiry/cleanup, permission checks and history/error handling; it does not freeze live datasets or turn view metadata into credentials.

No new migration, runtime implementation, dependency, Supabase mutation or hosting is delivered by this decision. The existing438-table baseline remains intact. V1 must reconcile actual maintained definitions, review the proposed delta and register typed/public-ID owners before migration work. Actual capacity, access, expiry, history and query-plan proofs remain later gates.
