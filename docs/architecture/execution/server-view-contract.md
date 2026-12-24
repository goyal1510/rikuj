# Server Queries, Configurable Views And Opaque URLs

Status: selected design contract, 17 December 2026, under Jayant's instruction to document the recommended architecture before implementation. Owner: Codex for contracts and traceability. No migration, application change, dependency installation, hosted query or permission grant is authorised by this document. [DEC-026](../../decisions/026-server-views-and-configuration.md) · [API contract](api-contract.md) · [Database gap review](../database/platform/server-view-gap-review.md).

## 1. Responsibility And Current Reality

| Layer | Responsibility | Must not do |
| --- | --- | --- |
| Central code registries | Route/page identity, public field types, safe query/metric implementations, permission keys, supported operators and semantic palettes | Accept SQL, JavaScript, permission grants or new clinical behaviour from configuration |
| Database configuration | Choose/version enabled columns, filters, groups, cards, options, defaults and their allowed registered behaviours | Turn a display setting into authority or make an unsupported field/query executable |
| URL | Readable route plus opaque reference to a particular applied view | Contain raw search particulars, internal UUIDs, auth credentials or permission claims |
| Server query boundary | Resolve state/configuration, authorise, validate, filter/sort/group/aggregate/page and project | Return a full dataset for the browser to process or silently use another user's configuration |
| UI | Render shared controls/results, stage unapplied changes and navigate to canonical state URLs | Re-sort/filter only the returned page, compute whole-population counts from page rows or treat local storage as authority |

Current application tables use fake browser-local data and preferences. Increment229 connected35table-filter compositions, not server queries. Existing438-table documentation/Drizzle foundations do not establish that this new state/configuration contract is implemented. The physical delta remains proposed in the linked review; do not change generated specifications or claim additional tables applied.

## 2. URL And State Identity

Canonical table URL: `/patients?view=<opaque-reference>`. Existing readable routes and patient/business public IDs remain unchanged. Only the query/view state uses this new reference. No whole-URL encryption or encrypted clinical payload is needed in the URL.

Issue a CSPRNG-generated192-bit reference (32base64url characters), independent of the row UUIDv7 and its normal public_id. The reference is an identifier, not a credential. Store it as a unique reference; knowing it alone never authorises reading its state or results. No predictable sequence, encoded patient name or reversible JSON is used. A single `view` parameter is accepted; duplicate/oversized/malformed values are rejected. Other functional table query parameters are not mixed into this canonical form. Approved legacy query links are validated then explicitly converted, not interpreted as an unchecked override.

Snapshots are immutable after creation. Any applied change creates a new snapshot/reference; it never rewrites an earlier link. An expired/revoked/unauthorised/unknown reference returns the same generic unavailable-view result without revealing another person's search or existence. Do not silently replace that link with an unfiltered dataset. Offer an explicit Open Default View action.

## 3. What A Snapshot Preserves

The private versioned state envelope contains:

- Registered `page_key`, `query_key` and query-contract version.
- Exact business and selected facility/site scope; a site-set is a scope selection, never a grant. All-clinic and single-clinic selections are distinct.
- Typed search mode/text; typed filter predicates and pinned option references where applicable. V1 web filters are an AND of unique registered filter keys; multiselect uses the registered set operator within a key. Range endpoints are one typed range value, not duplicate independent predicates. Arbitrary nested boolean expression editing is outside this first contract. A card handler may use a registered compound predicate, not unchecked executable text.
- Ordered sort keys/directions/null policy, server tie-breaker contract, group keys and supported group order.
- Requested page size and server-owned paging/position context; a displayed ordinal is not authority for unlimited OFFSET.
- Permitted visible-column keys/order, density and pinned page-configuration version.
- Optional originating named saved-view revision. No row payloads, passwords, tokens, arbitrary SQL, business command state or cross-page bulk selection.

Use the existing API bounds:20predicates,100operands per `in`,256characters per scalar text,3sorts plus tie-breaker,2group dimensions, page size1..200. A smaller page/query limit wins. Whole persisted state is bounded to64KiB. JSON shape is a typed validated envelope, not a generic dumping ground.

New-view resolution precedence: valid explicit snapshot; otherwise an explicitly chosen named saved-view revision; otherwise current user's page/scope preferences; otherwise applicable organisation/facility page defaults; otherwise code fallback. A snapshot is a complete resolved choice set: later preference changes must not alter it. Current authorisation always constrains every layer. No hidden merge of two different snapshot/filter sources. Code fallback supplies safe missing presentation defaults within a valid published configuration; it does not fabricate a configuration FK or activate an unconfigured query. A page with no applicable published configuration returns an explicit unconfigured state until commissioning publishes one.

## 4. Browser Transitions, Refresh And History

1. Initial bare route resolves defaults or an explicitly selected saved revision; authenticated server creates a canonical snapshot and replaces the bare URL. Do not mutate state from a prerender/prefetch GET; use a protected POST bootstrap or explicit client transition after entry.
2. Search input is local while typing. Debounce400ms, cancel obsolete reads, persist only a committed normalised change, and replace the current history entry for continued typing. Enter may commit immediately. Do not write on every keystroke.
3. Applied card/filter/group/sort/page changes use history push. Equivalent same-owner/page/scope/config payloads may reuse an unexpired snapshot after server validation; retries use a client request key. Do not deduplicate across actors or silently reuse an expired/revoked state.
4. Staged sheets update local draft only. Apply commits one snapshot; closing discards the draft. Immediate controls commit their own changes. The active indicator reflects applied values, never un-applied drafts.
5. Filter/search/sort/group/scope/page-size changes reset appropriate root/child paging and row selections. Column visibility/density preserve row position if ordering/projection remain valid. Group expansion/child paging uses separate group context rather than changing the whole page's identity accidentally.
6. Update URL only after protected snapshot creation succeeds. Failure preserves the old applied URL/results and exposes retry; do not display a false persisted state. Rapid responses are sequence-checked so an old response cannot replace a newer choice. Failed row reads keep the canonical selected URL and show retry, not previous results labelled as current.
7. Refresh/Back/Forward resolve the referenced state on the server. They re-fetch current authorised records; this is not a historical data snapshot. Exact report/financial snapshots remain their existing distinct owners.
8. Reset creates a new resolved default snapshot using current allowed personal/page defaults; it does not delete named saved views or rewrite the previous link. Cards and sheet filters use one predicate representation. No duplicate chip row.

## 5. Server Query, Pagination And Grouping

Preserve the existing [API query contract](api-contract.md#queries-tables-and-dashboards): server filtering/sorting/grouping/pagination, keyset/cursor paging, explicit null ordering and a unique tie-breaker. Browser manual mode receives already-processed results and current counts/capabilities. Query keys/field keys map to registered Drizzle/query implementations, never interpolated user SQL.

Existing cursor expiry is15minutes. Longer-lived view state is not an indefinitely reusable cursor. Store an authorised semantic anchor/position context separately from transport cursors; on refresh fully re-authorise/revalidate the query and rebuild a fresh cursor where the registered query supports safe restoration. Changed membership may change rows. If scope/config/sort changed or the anchor cannot be safely restored, return `VIEW_POSITION_CHANGED` with a newly canonicalised first-page state and a visible notice. Never bypass cursor expiry or invent the old page contents.

Pagination capabilities are returned explicitly. Previous/Next/First are available when supported. Last/arbitrary jumps/page totals render only when the endpoint supports them; a cursor trail is not unrestricted random access. Existing offset exception remains bounded to10,000skipped rows; beyond that use a supported seek/report/export path. A stale ordinal does not justify a slow full-table OFFSET.

Grouping v1: root pagination counts group headers; each expanded group has separately bounded row pagination, query-bound group reference and current access checks. Group totals are whole authorised matching populations, not aggregates over the fetched page. Expanding one group must not fetch all its rows. Unknown groups/source nulls are explicit labels, not invented option values. Group counts and record counts are different response fields.

Return permitted rows or group headers plus `view_ref`, query/config/projection versions, page size, cursor/navigation capabilities, count mode, per-section `as_of`, active-filter keys/count and selected-card keys. Exact counts are explicitly requested; estimates/unavailable counts are labelled. Consistent page/count/card responses use one read-only repeatable-read transaction; separate reads report separate timestamps. The API's common envelope/errors still apply.

## 6. Database Configuration And Options

Published page configuration pins child column/filter/group/card definitions atomically. A draft cannot be partly active. Override resolution is deterministic: facility override where applicable, then business default, then platform default, always intersected with registered capability and current field projection. Reject overlapping active versions at the same scope/page; do not choose an arbitrary first row.

Field options use governed code sets and versions. Code/identity is stable; labels/order/availability are configurable. Gender identity, source-reported gender text and recorded sex remain distinct meanings, not automatically merged. Preserve an original reported value when normalising to a controlled option.

Inactivation removes a value from new-selection choices, not from historical facts or historical search options. Existing unchanged values can be retained on an unrelated edit; a newly submitted inactive choice is rejected with a refreshed option list. Unknown/retired mappings are visible, never coerced to the first active value. Republishing a family uses stable code identity and explicit predecessor/successor mappings; no match by display label. Neither option inactivation nor colour change implements a new workflow transition.

Column definitions choose order/default visibility/hiding, permitted search/sort/group flags and registered renderers. They cannot expose a field the actor cannot read. Filter definitions choose typed operators and an option-source registry key. Group definitions select approved aggregate/order policies. Card definitions reference approved metric and click-predicate contracts, never executable expressions.

Named saved views are deliberate durable objects, with immutable revisions. Temporary URL state and personal defaults remain separate. Editing a named saved view creates a revision; a URL pinned to an older revision does not silently follow the latest one. Presentation/config changes can be revalidated into a successor snapshot, with explanation and new reference; hard-invalid semantics fail closed instead of silently dropping a filter and widening results.

## 7. Summary Cards And Active Indicators

Each card declares its metric key, scope/date/population basis, configurable label/order/semantic colour and typed click predicate. Clicking applies that predicate to the same query used by the sheet. Total cards clear only their declared dimensions; unrelated dimensions remain unless the explicit card contract says Reset All. Do not turn descriptive cards into filters merely because they have counts.

For alternative status cards, v1 retains all authorised scope/search/other filters while excluding only the status dimension that those cards replace. Thus Registered and Needs Review remain useful alternatives while a gender/date filter is retained. Overall totals declare whether they are base-scope totals or filtered totals. No card count is calculated from the current row page. Multiple overlapping cards are not summed as if mutually exclusive.

The shared active count is the number of distinct applied filter keys differing from the resolved reset baseline, plus grouping dimensions. A card and sheet using the same status predicate count once. Search text is directly visible and not added to this indicator; density/columns/page size are options, not filter counts. Queue defaults such as Pending Work can be baseline constraints even when the count is0. Server returns the interpretation; UI must not invent a second predicate/count implementation.

## 8. Access, Sharing, Privacy And Lifecycle

Resolve real actor/session on every create/read/search/share/revoke. Enforce data-space, actual site grants, module/service agreement, field/search/filter/group/aggregate access and current revocation state before returning metadata or counts. Re-read permission context for every query; no cached role or opaque reference overrides it. Hidden fields must not become inference channels through search/group totals. All-clinic access is re-evaluated; it is not persisted as an authority list.

Temporary states are private to their creator by default. Copying a private URL does not share it. An explicit approved share creates a concrete recipient grant for an immutable state or named revision, with expiry/revocation; both grant and recipient's current data/field access are required. Sharing filters/search may itself disclose particulars, so preview the selected state and require the existing applicable disclosure/purpose decision; do not auto-share on copy. An unauthorised recipient sees no search text or results. Do not project away a hidden predicate and accidentally widen their dataset: reject an incompatible shared state.

Initial engineering defaults: temporary state lifetime24hours, share expiry no later than its parent, explicit revocation, hard state-size/rate/storage quotas and bounded expiry cleanup. These are configurable retention limits requiring operational sizing before activation, not a promise of unlimited history on a free tier. Quota exhaustion returns a visible retry/limit response; do not evict unexpired links silently. Named revisions are not subject to temporary-state TTL; archiving/revoking availability and authorised retention/disposal remain separate.

Cleanup first revokes/expires access, then removes sensitive payloads only under the established retention/hold policy; preserve minimal required audit without retaining raw search text indefinitely. Cascades must not bypass a hold. No per-read timestamp write or sliding indefinite lifetime. Private state/results responses use no-store. Logs/analytics/error reports redact predicates, search text, paging tuples and full state URLs. State creation is CSRF-protected and idempotent. The URL reference is not an authentication session token.

## 9. Query Performance And Configuration Publication

- Index according to actual authorised scope joins, normal filters, sort/tie-breaker and expiry/grant lookups; verify execution plans before adding wide or redundant indexes. Runtime configuration is not permission to create arbitrary indexes.
- Use one scoped query plan for results/counts/cards; pre-aggregate safely where the declared metric permits it. Cache configuration separately from protected record data. Any result/aggregate cache includes business, scope, actor/projection/authority revision, query/config versions and canonical predicates; never share private patient-query results across actors just because the text is identical.
- Published configuration/option changes invalidate affected metadata caches. Writes/events invalidate relevant aggregate caches. No stale cache may preserve revoked authority; reject on revision mismatch. Freshness is explicit, not an unlabelled old count.
- Query timeouts/cancellation, bounded group expansion, option-search paging and limits are part of each registered query. Return unavailable counts if an allowed estimate/exact calculation cannot finish; do not fabricate zero.

## 10. Endpoint And Package Boundary

Proposed adapters, not implemented endpoints:

| Operation | Boundary |
| --- | --- |
| Resolve page configuration/options | Registered authenticated metadata query; return permitted configuration only |
| Create temporary applied state | `POST /api/v1/applications/view-states/actions/create` with trusted context + typed body, no actor/audit fields |
| Resolve a state | `GET /api/v1/applications/view-states/{view_ref}`; private/no-store and current access revalidation |
| Read results | Existing registered domain `POST /search` accepts `view_ref`; resolves/authorises again, not caller-provided SQL/UUIDs |
| Save a named revision | Explicit saved-view command with expected revision/idempotency; not an automatic side effect of typing |
| Share/revoke | Explicit protected grant command; separate from changing filters or copying a URL |

Return the canonical relative URL from the registered page builder; never accept an arbitrary redirect. First-party server pages invoke the same query service directly rather than fetching their own HTTP endpoint. Future mobile uses the same typed query/state API; it need not parse a web URL or get a second business API.

Shared public state/query DTOs belong in `packages/contracts/care`; controlled manual-table rendering remains in `packages/web/ui`; route/config composition and URL navigation stay in the staff app; query/persistence/scope/metric execution remain server/domain owners. Do not put patient queries inside the UI package or create a new runnable app just for view state.

## Worked Patient Directory Example

Illustrative design, not executed API/DB proof. Existing fake actor Anjali selects North Clinic. A published configuration allows registration status, reported gender and name ordering; the gender filter reads governed options, not a hardcoded array.

| Action | What is persisted / executed | URL / UI result |
| --- | --- | --- |
| Open Patients | Resolve permitted published config and explicit user/default scope; protected bootstrap creates immutable state A | `/patients?view=<A>`; current defaults, no raw search text |
| Select Registered card | State B has the same typed registration-status predicate as its sheet filter, fresh first-page context | URL pushes B; selected card and one active dimension, no duplicate chip row |
| Choose Female and Apply | State C adds one gender-option reference to B | URL pushes C; two distinct filter keys, one server result query and declared alternative-card counts |
| Search for fake Asha | After debounce create state D with protected search text; superseded requests cancelled | URL replaces current entry with D; name never appears in URL/logs |
| Go Next | State E uses supported next-page anchor/cursor context | URL pushes E; server returns next authorised page, not browser slicing |
| Refresh after cursor expiry | Resolve E, authorise again and restore its safe semantic position with a fresh transport cursor | Same choices; current rows; explicit first-page successor/notice only if position cannot be safely restored |
| Another administrator disables that gender option | Publish a scoped availability version | Historical option still displayed/filterable; a new patient submission with that inactive value is rejected |
| Copy E to another person | No grant is created by copying | Recipient cannot read private state; explicit permitted share and recipient's own data access are both required |
| Reset | Resolve current user/page defaults into state F | URL pushes F; A–E are unchanged until expiry/revocation; named views are not overwritten |

Neither this example nor stored view state supplies a new gender fact on a patient. Patient particulars need their own governed-value relationship/provenance, identified in the physical gap review.

## 11. Implementation Order And Proof Gates

| Phase | Deliverable | Required proof before following phase |
| --- | --- | --- |
| V0 — this change | Contract, physical gap review and named decisions | Cross-owner links and review of fields/semantics; no new database objects |
| V1 — physical specification | Reconcile proposed delta into canonical manifest/chapters; confirm existing structural baseline | Table/field/FK/index/retention/access review; no count inflation or migration generated from this gap ledger |
| V2 — isolated local substrate | Real context, typed configuration/query registry, state persistence and protected access | Unknown/tampered/cross-user/cross-business/revoked reference failures; idempotency, expiry/quota/cleanup and option-version behaviour |
| V3 — Patient Directory pilot | One real server query, metadata, cards, view state and manual table | Refresh/history/Apply/cancel/Reset, scoped counts, server grouping/cursors, historical inactive choices and query-plan/performance proof |
| V4 — all current owners | Roll the same contract over the35compositions audited in229 | Per-owner predicate/default mapping, staged/forwarded contracts, count/card consistency, no local-page-only processing; module release checklist |

No new migrations before V1 review. Local substrate/application work and any hosted apply require their applicable explicit execution scope; this documentation request starts neither. Hosting, real submissions and QA/work rounds remain deferred. Live data queries and dummy hosted provisioning are not documentary checks.

## 12. Acceptance Cases To Carry Into Implementation

SV01 refresh and Back restore one immutable choice set; SV02 old/shared link stays unchanged after later edits; SV03 un-applied draft creates no state/count; SV04 failed create/obsolete response cannot overwrite current state; SV05 copied private link grants no access; SV06 revoked site/field/grant prevents state and count leakage; SV07 unknown/expired reference fails visibly; SV08 inactive old option remains readable/searchable but cannot be newly assigned; SV09 hidden predicate cannot be silently removed; SV10 cards and filters share predicates/self-exclusion; SV11 group totals and child pagination precede row paging correctly; SV12 stable tie-break/null/cursor expiry/position recovery; SV13 expired-state cleanup respects holds and quotas; SV14 Reset follows resolved defaults without changing old links; SV15 cache publication/revocation invalidation; SV16 search/URL/log privacy; SV17 explicit saved revision and named share/revoke; SV18 bounded query plans/count freshness and cancellation; SV19 metadata cannot create a new capability/SQL query; SV20 all existing owner mappings and personal/scope separation.

## Sources And Limits

Reviewed16–17December2026: [TanStack server-side processing](https://tanstack.com/table/latest/docs/guide/client-side-vs-server-side), [Next.js search/URL navigation](https://nextjs.org/learn/dashboard-app/adding-search-and-pagination), [OWASP query-string exposure](https://community.owasp.org/vulnerabilities/Information_exposure_through_query_strings_in_url), [OWASP random/meaningless identifiers](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [PostgreSQL enum constraints](https://www.postgresql.org/docs/19/datatype-enum.html), [PostgreSQL row security](https://www.postgresql.org/docs/17/ddl-rowsecurity.html). The OWASP identifier guidance is an analogy for unpredictability, not a claim that view references are sessions. PostgreSQL19enum documentation is explanatory, not evidence that the project engine is19. Supabase Postgres guidance on indexes/paging informed the design; library/source guidance does not prove implementation, performance, legal compliance or capacity.
