# Transaction, permission, retry and cache contract

Status: selected design, 30 November 2026. No SQL/query/worker implementation. [API contract](api-contract.md) · [Shared database decisions](../database/platform/shared-contracts.md).

## Protected command ordering

1. Enforce transport/body/CSRF budget, verify signature/user/session and resolve actual local actor/audience. Reject user-editable role claims and client-supplied audit/scope/approver fields.
2. Resolve current permitted operating context and contract action/projection. Resolve public references through static typed owners without leaking hidden identity. Source/external identities retain issuer context; do not substitute them for local public references.
3. Validate exact allowlisted input and expected versions. Pure shape/value checks may occur before opening a database transaction; all mutable permission, relationship, source material, approval and balance checks occur again inside it.
4. Begin a restricted `rikuj_runtime` or reviewed job-role transaction. Apply actor/context/source operation using transaction-local settings only, from verified typed server context. No generic SQL/context-setting endpoint. Set LOCAL statement timeout 5 seconds and lock timeout 2 seconds for interactive commands; longer jobs use explicit worker budget. Rollback/commit clears context before pool reuse.
5. Acquire **authorisation fences** in one global order: relevant data-space anchors (sorted IDs), actual actor anchors, then resource roots, then domain/effect/balance rows. Ordinary protected writes take shared fence locks; grant/restriction/revocation/context changes take exclusive locks on affected anchors. Global metadata uses its explicit SYS/actor authority anchors. New restrictions cannot bypass the fence by inserting a previously absent row. Published role/policy/projection versions are immutable; activating new policy or assignment takes the appropriate same fences. This is an implementation requirement to prove under the real runtime/RLS path, not a generic claim that a transaction immediately revokes anything.
6. Acquire the canonical idempotency guard before allocating operation/public numbers. Verify input contract revision/digest, exact expected revisions and current allowed effect. If an operation already exists, do not run the effect again; resolve the result through current permission and projection.
7. Lock target/financial/stock/limit rows in stable key order; re-evaluate state/blockers, same-space/site completeness, current authority, temporal/source applicability, exact approval material and aggregate conservation. Never rely on a pre-transaction count/read. Do not combine capability from one unrelated grant with scope from another.
8. Perform the domain mutation, history/attestation/decision references, current projection update, owned reference/scope graph, safe audit and durable outbox intent in the same transaction. Explicitly defer only named FK/reverse-owner constraints needed for a real atomic creation graph. Do not disable all constraints/RLS or create placeholders.
9. Before commit, material/child-version sealing and all deferred ownership/subject/scope/current-revision/conservation guards must hold. Commit, then return freshly projected minimal DTO/ETag and scoped invalidation descriptors. No provider network call inside the database transaction.

For new registration/record creation, allocate real UUIDs under the trusted generator, create reference+scope bindings+actual row/revision within the named deferred graph and verify at commit. No temporary creator read bypass and no orphan committed reference. Actual audit writer differs from source author/clinician/initiator when applicable. Trusted first commissioning uses the existing bounded initial-actor exception only; ordinary runtime has no setup fallback.

## Isolation, races and preconditions

Default writes use READ COMMITTED plus the explicit fences/row locks and CAS/unique/check guards. Financial/stock/authorisation aggregate validation locks the authoritative source/balance/limit and applicable child set; a row-only check is insufficient for sum conservation. Use SERIALIZABLE for a reviewed command only when its predicate cannot be protected by explicit roots; retry its serialization failure under the same operation identity. No universal SERIALIZABLE switch that hides missing lock order.

An ordinary mutable aggregate command requires strong If-Match for its material; multi-root commands supply a bounded `expected_versions` map keyed by permitted public references. A child-set edit binds its parent's sealed `material_revision`, not just the parent row timestamp. An immutable issued version cannot be patched; amendment creates a new version linked to the original. Approval and execution compare exact effect/recipient/amount/currency/item/version/digest/expiry under current policy. Old signature/decision history is never overwritten.

If a revocation obtains the fence first, a later command must deny. An already fenced authorised local command can commit before a waiting revocation; the system does not retroactively erase it. Dispatch, new ranges/downloads and later commands revalidate current authority. An old decision is historical evidence; whether a pending action needs reapproval after an approver's departure follows the current applicable policy, not silent deletion or automatic forever-validity.

Never hold a database lock across user interaction, file scan, PDF generation, notification send or payer response. The operation records pending/outbox state and later completes through a checked worker command. The owner transaction is local atomicity, not distributed exactly-once delivery.

## Idempotency and recovery

Every protected mutation requires a client-generated opaque `Idempotency-Key` (16..128 safe characters) scoped by actual actor, current data space/global scope and exact command key. The trusted canonical payload hash includes contract revision, normalised exact DTO, expected material and relevant recipient/purpose; it excludes correlation noise. Decimal/date/code/reference values are canonicalised without changing meaning. Optional omitted versus null is preserved where meaningful. Allocate public counters only after the existing operation guard.

| Situation | Required result |
| --- | --- |
| Same key, same material, completed operation | No second effect; current authorised result projection/ETag or current denial. Never replay a stored PHI response after revocation. |
| Same key, changed payload/expected effect | 409 `IDEMPOTENCY_MISMATCH`; preserve original operation. |
| Existing running/uncertain operation | 202 with same permitted operation reference and retry/status instructions; do not create a replacement operation. |
| Deadlock/serialization/temporary lock failure before commit | Maximum 3 bounded attempts with jitter (roughly 100/300/900 ms), same identity/material; then safe retryable failure. Each attempt resets transaction-local context. |
| Stale version/changed source/denied authority | No automatic force or blind retry. Return 412/403/404 as permitted and refetch/review. |
| Network lost after local commit | Caller queries scoped operation status or retries the same key. Server looks up original outcome; no new charge/refund/registration. |
| Remote timeout after possible acceptance | Mark uncertain; reconcile source/partner reference before any non-idempotent retry. Do not label “failed” merely from timeout. |
| Another actor takes over | Authorised recovery references the original operation/effect. A fresh actor-scoped key alone is not cross-actor deduplication; exact domain source-event keys and unique posting/limit guards still prevent duplicate business effects. |

No raw response/clinical document is an idempotency cache. Operation record stores stable identities, material digests and safe outcome. Actual result visibility is re-evaluated; a denied later replay does not undo a committed effect.

## Outbox, inbox, worker and provider contracts

Outbox intent commits with the owning domain change. A worker is a real service actor with current capability and exact purpose/scope; it cannot impersonate the initiating human or use owner/bypass DB credentials. Verify both worker authority and the continuing user/decision/contract basis required for the pending effect. Lease claim includes owner, random token and expiry; attempt number is unique per logical operation. Completion requires the current unexpired token and exact request material; a stale worker cannot publish after a new lease owner takes over.

No long transaction during HTTP/scan. Before dispatch, verify current recipient/connection/secret reference, exact payload digest, expiry/revocation and any partner idempotency promise. Store a request/response artifact only in restricted evidence, safe digests/references in operational metadata. Credentials remain secret references, never payload/log fields.

Provider callbacks verify expected endpoint/connection, signature over exact bytes, bounded clock tolerance and source replay identity before any accepted processing. A valid signature identifies the sender; it does not resolve an arbitrary patient or authorise an unknown financial posting. Inbox replay identity is source-specific `(connection, message identity)` or an explicitly reviewed source key; identical payload bytes can be two real events. Record rejection/unknown mapping without inventing claim/patient matches. External intake implementation and live provider calls remain later.

Logical completion may be pending, locally committed, delivered, acknowledged, failed-before-effect, uncertain or reconciled according to its domain contract. These are operation facts, not universal clinical statuses. A 2xx provider receipt does not prove care delivered, claim accepted, money realised or a human read the document.

## Domain locking and cross-domain ownership

| Work | Root/rows protected and required result |
| --- | --- |
| Registration correction | Patient/current revision plus scoped correction/evidence; CAS and exact current-revision ownership preserved. No source-history rewrite. |
| Calendar/bed/stock reservation | Resource/bed/lot-location roots and overlapping active portions; distinguish administrative allocation and actual occupancy. Unknown source timing is not a local reservation. |
| Note/order/report version | Exact parent/material revision and child set; issued version immutable; actual contributor/signature/receipt/review separate. |
| Payment/refund/journal | Canonical financial authority scope/period, original event/collection/allocation and balance roots; currency/remaining-portion/journal balance and exact effect checked together. |
| Authorisation utilisation | Exact outcome/limit/applicable item/payer/date scope and prior use/reversal; one shared number may cover several supported items. |
| Claim/notification/file send | Exact packet/template/evidence/recipient/version; commit intent, dispatch later. Uncertain remote state reconciles without a new filing/payment. |
| Task assignment | Exact work item/queue and active assignee projection; preserve assignment history and siblings. Membership alone is not access. |
| Disclosure/export | Sealed proposal/selection/projection/recipient/expiry and current source restrictions; permission on a parent message/report does not grant every attachment/version. |

One command owns the transaction and obtains narrowly typed cross-domain ports from the same unit of work. Domain packages do not call each other's HTTP routes or create nested independent transactions. The database adapter implements ports and may import domain port types; domain packages never import concrete Drizzle/provider/UI/Next objects. Audit/counter/reference/outbox writes are declared technical effects, not caller-editable generic CRUD.

## Cache and permission freshness

Select **no shared persistent cache for protected records in v1**. Server render/request deduplication is request-local, keyed by actual actor/session/audience/context/projection and query material; authority facts are refreshed within each protected transaction. Next request/render caching does not become a process-wide map or cross-user fetch cache. Use explicit no-store/private headers, and verify framework caching behaviour against the selected Next version.

A client may keep transient in-memory table/form state keyed by actor/audience/context revision/projection/query/cursor, never tokens or whole charts in localStorage/IndexedDB/service-worker caches. Scope change, sign-out, session loss, access revocation or projection change cancels in-flight work, clears record data and rejects late responses from the previous context. Abort does not mean a server mutation rolled back; reconcile the operation.

Mutation responses name typed affected resource/query tags plus context revision; invalidate relevant list/detail/count/facet/dashboard views. Re-query protected data before displaying current authority-sensitive actions. No permanent grant cache or UI-only “disabled button” enforcement. Catalogue/terminology/presentation caching is allowed only for immutable published versions with explicit business/licence/field scope in the key; labels never confer authority.

## Step-up and sensitive payment input

If applicable policy requires recent authentication/MFA or independent approval, evaluate verified provider/session evidence and exact policy before the sensitive action. A client `mfa=true`, editable profile field or sidebar role cannot satisfy it. Unsupported required proof fails closed. Payment initiation consumes an approved effect and permitted provider token/reference; no generic API accepts PAN, CVV, login passwords or raw provider secrets as financial metadata. Source correspondence may remain restricted evidence under its actual applicable controls; it is not copied into logs or unrestricted form fields.

## Freshness boundary and canonical retry material

The application authority-fence guarantee applies to changes using the governed database protocol. Provider-managed logout/session changes are observed at the actual live verification point; there is no cross-service atomic guarantee with an already admitted in-flight transaction. Later requests/dispatch/ranges reverify. Do not label a cached signed JWT as immediate global revocation.

Idempotency canonical material includes stable resolved business/target/source/effect meaning, not expiring context-token bytes, CSRF tokens, request IDs or cursor noise. Token refresh alone must not create a new payment/registration intent; current access is still rechecked before replay. Deliberately changing expected material/version is a new reviewed intent, not a silent same-key retry.

## Manual-flow transaction refinements

Apply the [manual contract](manual-flow-contract.md): booking material, history and reservation effects are atomic under shared calendar locks; reschedule locks old/new roots in stable order. Patient creation and optional contacts/addresses are separate recoverable commands, as are attendance and routing. Signing attests an exact saved note version with server-resolved authorship; it does not release or close the visit.
