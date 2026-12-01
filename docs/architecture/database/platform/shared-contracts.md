# Shared database architecture — selected v1 contracts

Status: selected documentation design, 30 November 2026. Resolves the technical design choices in G40–G50 for the platform specification. No SQL, migration, project connection, actual permissions, benchmark or clinical/legal certification. Business-specific activation rules remain sourced configuration, not fabricated universal rules.

Owner: Codex maintains the structural specification and test contract; Jayant retains material business policy decisions. [Platform specification](README.md) · [Original gap register](../platform-gaps.md)

## G40 — typed references without a growing target union

Select **a small shared reference root with the domain record itself as its typed owner**, rather than another nullable column for every record type or another association table per entity. For addressable domain records, add `record_reference_id UUID NOT NULL UNIQUE` and `reference_kind_key TEXT NOT NULL` fixed to the physical owner by a CHECK. The root carries `target_kind_key TEXT NOT NULL`, `data_space_id UUID NULL` for permitted global metadata only, and no target UUID/text pair. A composite FK binds `(record_reference_id, reference_kind_key)` to root `(id, target_kind_key)`; same-space is independently enforced for business roots/owners.

Each kind has exactly one **static, reviewed owner** in the specification. A deferred invoker-security constraint guard dispatches using an installed allowlist, not user-provided schema/table/function strings. It checks a root has exactly one live matching owner at commit; owner/root data-space agreement and kind cannot change. The owner's UNIQUE reference and fixed kind prevent two owners of the same kind; root kind prevents reuse by another kind. The reverse existence guard checks INSERT/UPDATE/DELETE on both sides. Concurrent changes take the root row lock; do not perform an unlocked count-and-then-write.

Here “live owner” means a physically retained owner row, not an operationally active episode; closed claims and historical versions remain addressable under their authority. Create root plus owner atomically. Reference root is not itself addressable, avoiding infinite recursion. Only the explicitly listed addressable owner set gets this contract; counter/namespace/kind/field/code infrastructure does not need a domain reference to itself. Existing technical IDs and public IDs remain distinct. Root public IDs do not replace the domain row's visible ID; APIs return the domain public ID and do not offer unrestricted root enumeration.

Shared tasks/operations attach to root IDs. Domain-to-domain factual relationships still use concrete table FKs. Resolving a shared reference always routes through its static domain projection and current complete authorisation; knowing a root UUID or kind never grants access. Outside-business references are represented through an authorised disclosure/source association with its recipient-local record; do not relax same-space FKs or grant global lookup.

This supersedes the first-slice 61-target union. No unchecked polymorphic target tuple, dynamic SQL dispatcher, table inheritance, fake unknown target or duplicated bridge entity is selected. Generated reference guards/views must remain static and invoker-security. A later engine-specific implementation must prove visibility of guard facts under RLS without broadening application reads; privileged bypass is not accepted as a fix.

## G41 — exact domain effects and approvals

IAM owns accountable request/decision/execution and scope evaluation. Domain facts own the proposed effect:

- IAM/setup keeps its existing sealed grant/effect revision.
- Finance owns `finance.effect_versions`: exact action, amount/currency, intended recipient, authoritative source period, original event/target revision and immutable effect digest.
- Clinical attestation targets the exact note/evidence/plan version, not a generic JSON patch. A revised note requires another attestation.
- Disclosure approval binds the exact request, permitted selected versions/portions, recipient, purpose and validity. Redaction has its own exact derived version.

`iam.domain_effect_bindings` links a request to one addressable domain effect/version and its expected revision/digest. An allowlisted kind/action binding prevents approving arbitrary targets. Revalidate current authority, conflict-of-interest policy, target revision and exact material at execution; a digest alone is not authority. One approved execution per request/effect/operation key. Changed recipient/amount/selection, revocation, expiry or cancelled source invalidates execution. No blanket requirement that every action needs a second approver; policy decides eligible actions and independence, with deny on an unresolved approval requirement.

## G42 — scope and identity

Keep business isolation, commercial account, legal/operating party, facility/site, patient issuing registry, person, account actor and purpose-specific representation separate. All new business-owned records require `data_space_id`; same-space FK pairs use `(data_space_id, target_id)` where both owners are business-owned. Global actor/catalogue roots use direct ID FKs plus finite scope guards. Managed Auth UUIDs are external verified subjects; never regenerated as v7.

A provisional/source-only clinical subject is valid without national ID, portal account, exact DOB or confirmed local patient association. A source-only subject retains meaningful source description plus issuer/evidence, not a fictional patient number. No global person merge; duplicate/correction cases are reviewed and local. Shared contact, family role, employment or file possession grants no disclosure/clinical/financial authority. Patient intake can establish authorised visibility before an appointment. Complete two-site resource access requires both sites within complete compatible grants; do not stitch unrelated permissions together.

## G43 — version, precision and source uncertainty

Use UUIDv7 for internal application keys, all six user-required common columns, permanent issuer/kind public numbering and actual writer audit. These are retained contracts, not optional high-volume shortcuts. Versioned documents/decisions are append-only after issue/sign/release; updates to draft/current projections use `row_version` compare-and-swap. Links to prior/replaced/reversed records are explicit, same-space, non-self and non-circular. Replacing future intent does not copy completed work.

Civil dates are `date`; known instants `timestamptz(6)`; partial source timing stays text plus a precision/basis field. No invented midnight, birthdate, clinician, device serial or zero amount. Effective periods use half-open `[from, until)` semantics, with nullable end only for genuinely open/unknown end; source interval uncertainty is preserved and cannot silently activate an exact local reservation/posting window. Received, reviewed, signed, entered, source event and financial posting dates are distinct.

R = NOT NULL; C = nullable with the named conditional/commit guard; O = genuinely optional. Nonempty means trimmed nonblank when supplied. Outside/source entries can keep uncertain fields null with exact provenance; locally executed actions require their actual actor/time/material under the named action guard. No requiredness rule makes clinical care contingent on a national identifier or payment.

## G44 — amount, authority and conservation

Money is `numeric(24,6)`, quantities `numeric(24,8)`, dimensionless measured values `numeric(30,10)` plus original text/unit/method as applicable; no binary floating money. ISO-style currency labels are versioned configuration; allowed fractional precision/rounding is a currency-and-document rule, not blindly six displayed decimals. Currency conversion needs explicit source/rate/date evidence; no implicit cross-currency sums. Preserve original unit, product-specific rational conversion and price unit. Unit price can be known with its currency while total/quantity remains unknown.

A financial authority period is a local effective date range for one canonical `(data space, agreement service, authority scope reference, event family, currency)` tuple. The tuple is immutable and unique as a scope; overlapping active periods for that tuple are prohibited by an exclusion/serialized guard. Different parties cannot evade overlap by spelling scope text differently. Period activation requires reconciled opening/source basis and an approved cutover; follow-up-only uses authoritative source balance snapshots, not parallel postings. Date conversion uses the configured legal operating time zone, not the user's laptop time zone.

Patient/insurer/employer/guarantor responsibilities are evidenced portions. Payer rejection alone creates no patient debt. Planned/claimed/assessed/approved/settled/confirmed amounts are separate. Actual postings are balanced journal entries with same-currency side totals or explicit evidenced functional-currency treatment; no direct edit of a posted line. Reversals refer to original entries/allocations and cannot exceed their remaining reversible amount. Lock source financial event and affected balances in stable order before aggregate conservation checks. One source effect key under one authority period can post once. Bank matching is allocation of external money evidence, not another receipt.

Bills/collections, supplier payables and company SaaS invoices have separate legal purpose and concrete allocation endpoints. Cross-document parent/item checks and same-currency conservation apply to every partial allocation, responsibility, settlement, refund and bank match. A close can retain documented unresolved receivables; it does not require every balance zero or imply clinical departure permission.

## G45 — durable operation and delivery

Select one logical operation per canonical `(data space/global context, actual actor, command key, idempotency key)`, with input contract version/digest and stable result reference. Reusing a key with different material fails. Local mutation plus outbox intent commit together. A leased attempt has owner/token/expiry, attempt number and request/response evidence. Claims/notifications/tools reference the exact attempt and payload digest; request text/secrets never become routine logs.

Inbox uniqueness is `(connection, external message identity)` where supplied, otherwise a reviewed source-specific replay key; a payload digest alone is not universal identity. A receiver may send legitimate equal-content events. Deduplication basis is explicit. Timeout with possible remote acceptance becomes uncertain/reconcile, not blindly failed/retried. External retries require idempotent partner semantics or reconciliation evidence. Source mapping/intake identity is versioned; manual downtime re-entry compares source identity/control totals and cannot re-post an already recorded effect. No distributed exactly-once promise.

## G46 — configuration versus terminology/product/price

Keep `reference.code_sets/versions/values` for governed options, states/reasons/outcomes and presentation. Every selected code binds a specific family/version, including domain/source distinctions. Source-reported payer/status codes stay source-scoped; they are not forced into the internal lifecycle enum. No database string introduces executable SQL or a new privileged capability.

Terminology releases/concepts/designations/relations represent external classifications and licensed source context. Product/formulation/presentation and physical lot/unit are separate. Tariff/package/item versions represent effective price/contract terms, not medical concept identity. Plan/route requirement versions retain issuer/state/jurisdiction/effective scope and exact source deadlines without claiming universal clinical/payer rules. Legal dataset entitlement and configured local applicability are operational gates, not fabricated seed values.

## G47 — files, delivery, retention and disposal

Use application-owned object descriptors with a managed storage bucket/key/version identity, checksum, media type and byte length. Do not create application DDL in managed `storage`. Upload session is bounded to actor/context/intended type/size/expiry; checks are for the exact immutable object. Only a clean, authorised object can back released evidence. Text/source evidence needs no fabricated file. A generated PDF/image derivative links to source version and generator; it does not replace source truth.

Disclosures select exact permitted field/page/version portions and recipient/purpose. Metadata, raw content, derived/redacted rendition, message attachment and report export each have current access checks. Delivery/acknowledgement is not comprehension or clinical review. Retention rules carry source/jurisdiction/timing basis; hold takes precedence. Disposition is proposed, approved and executed with result evidence, not cascading clinical history deletion. Physical deletion is forbidden without the scoped applicable policy and independent referential/hold checks.

## G48 — bounded workload and indexes

Select **unpartitioned v1 application tables**, with bounded artifacts for waveforms/images rather than one six-column entity per raw sample/frame. Do not weaken the six-column rule. Partitioning requires a later design revision proving PK/unique/FK and retention semantics on the actual engine. Per-issuer/kind allocation remains atomic; allocate after the idempotency guard, never reuse or reset numbers. Rollback gaps are allowed. Native finite SYS metadata numbering retains the bootstrap exception; no block allocation that makes numbers non-sequential by allocation order is introduced.

Each index in the physical specification has its exact column order, optional predicate and served workload. Required unique public/namespace/source business keys are not optional. Reuse leading-prefix indexes before adding another FK index. Audit actors and immutable catalogue parents can have a documented no-index-on-child decision; all other FK traversal/deletion costs are reviewed. No automatic GIN on every text/JSON field or status-only index.

Selected validation budget, **not a proven hosted capacity**: 100,000 local patient records, 1,000,000 findings/events, 100,000 financial lines, 30 scoped readers/5 writers and a 1,000-operation same-issuer retry burst. Plan p95 DB page retrieval below 400 ms for 50 rows and stable cursor, API response below 1 s excluding external work; max interactive page size 200. Test list/count separately, capped exports/jobs and queue/history/source reconciliation. Measure actual index bytes/write cost/lock waits before enabling a workload. The chosen free hosted tier is an initial resource choice, not a guarantee it can support this fixture. Do not size or buy hosting here.

## G49 — domain workflows and independent tasks

Retain status, reason, outcome, owner queue and external status as independent facts. Domain state transitions use published versioned rules plus typed command guards. Work item assignment does not mutate clinical/funding/financial truth. Closing/reassigning one item leaves siblings intact. Active blockers state exact clearing evidence and accountable next action. Conversations need message-level audiences and independent attachment authority. No mandatory global case/Junction or deferred QA/work-round design is reinstated.

Allowed page/filter/sort/group/column keys come from registered metadata, never SQL fragments. Per-user/per-page preferences are bounded presentation values; changing rows/page, chip colour or saved filters cannot widen permission. Search/count/detail/action/file/export apply the same current scope; a sidebar is a view of authority, not its enforcement.

## G50 — metrics, snapshots and automation

Metric definition versions carry event grain, population, numerator/denominator, aging/date/time-zone basis, exclusions, currency/unit, source watermark and freshness. Report runs capture parameters, authorised scope/projection and source completeness. Missing is not zero; many-to-many joins must not multiply facts. Every displayed aggregate has authorised reconcilable detail; exports retain exact population/version/recipient/expiry and delivery basis.

Knowledge is versioned source-supported content, not an all-access data lake. AI/tool runs store exact permitted input selection, model/prompt/tool versions, outcome/cost, uncertainty, human review and fallback. Proposed actions use the same exact domain effects and current authority as humans. AI cannot independently attest care, infer disclosure authority, post money or approve itself. All 37 hypotheses remain untested; record evaluations versus manual baseline before any efficacy claim. Platform structure can be specified without enabling AI.

## Official technical evidence and limits

Checked 30 November 2026: [Postgres constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) supports the distinction between row checks, unique/FK constraints and cross-row mechanisms; [partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) informs the explicit deferred partitioning choice. These are product design choices based on those mechanisms, not recommendations for clinical/financial policy.

[Supabase RLS guidance](https://supabase.com/docs/guides/database/postgres/row-level-security) supports separate table privileges, row enforcement and careful view/function execution. [Supabase changelog](https://supabase.com/changelog.md) was checked: no implementation is attempted; exact hosted engine, CLI/driver versions and available extensions remain unverified. No current-document engine version is assumed to be the actual hosted version. No generic source quote is used as proof that a proposed guard or RLS query works.
