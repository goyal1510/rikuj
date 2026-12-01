# Execution contract verification and paper walkthroughs

Status: documentation review, not application/database/library execution. [Execution index](README.md) · [Acceptance registry](registry.json) · [Toolchain evidence](../toolchain/pins.json).

## Trace and verification levels

The structured registry links all 50 workstreams, existing candidate pages, 438 physical owners, explicit operations/queries, typed input profiles and internal/aggregate writer responsibilities. It is a selected design, not an implemented API or a mandate to scaffold every listed route. Technical metadata/counters/audit are private checked side effects, not generic browser CRUD. DTO field requiredness/projection is evaluated under its action mode, field policy, source conditions and server-derived values.

Current static checks must reject a missing physical endpoint/field, duplicate public method/path, unbound table writer, browser mutation without idempotency, transition with editable record attributes, source-data input that can set actual approver/audit identity, raw application UUID output, unregistered workstream/page/option mapping, floating money DTO, missing file-provider boundary and inconsistent exact pins. They do not execute a transaction, scan a file or prove a library install.

## Walkthrough 1 — registration before appointment

Fictional clinic/actor have actual assumed permitted intake scope. API request to `/api/v1/patients/actions/registration-create` carries a current opaque context and `Idempotency-Key`. Its draft input profile supplies `recorded_name: "Asha Rao"`, `date_of_birth: null`, optional supplied age/source fields, and a permitted `issuing_facility_ref`. It does not submit actor ID, internal patient UUID, row version, public counter, creation time or an appointment.

Server checks exact profile/source/field scope, fences current business/actor, acquires idempotency then creates actual typed patient/current revision and reference/intake binding graph atomically. Unknown DOB/age stays unknown. Response is `RVP-PAT-00000001` with permitted summary/ETag. No appointment is required to find it under intake scope. Same-key retry returns the same permitted registration, not PAT-2; wrong-site search/count/detail does not reveal it. Another person sharing the phone is not auto-merged.

The exact schema field/conditional checks remain authoritative. A source form's reference kind/age/identity details are not manufactured to make the example pass. No actual local user, patient or request was created here.

## Walkthrough 2 — note draft, signature and amended result

A doctor's note-draft command targets its actual contact/subject and accepts body/source facts through its profile; entered time/actual author/issuer come from trusted context. It cannot set `signed_at` or make a diagnosis final by changing a generic status. Sign targets the **existing exact note version**, not a nonexistent attestation result. It supplies target/expected material/reason/evidence only; server checks current clinical scope and records exact attestation digest/actor/time.

A later lab report version is separately received, then reviewed by a permitted clinician. Review links that exact evidence version. Addendum creates a new linked note version without rewriting signed text. A generated display PDF is a rendition of the source material, not an invented digital certificate signature or another performed procedure.

## Walkthrough 3 — file transfer, timeout, scan and disclosure

An allowed upload intent for a 2 MiB PDF receives a frozen type/size/policy/session/context. Browser sends bounded bytes to the application endpoint; it cannot choose a bucket/key or set clean status. If the provider accepts a chunk but its acknowledgement is lost, the broker records uncertainty and reconciles exact owned transport/object state before advancing progress or retrying. Finalisation row lock and unique selected-object/session guard produce one object and complete server SHA-256.

A failed/unknown scan remains quarantined; upload UI success does not release the report. An allowed retry records its new exact check and engine/policy revision. After all required checks pass, a separately authorised attach/release command links exact evidence/domain versions. Download requires current content projection, app ticket and server stream; revoked or wrong-context range request denies further bytes. Already downloaded data cannot be recalled by logout.

For onward sharing: request → proposed version/items (exists before approval) → seal exact recipient/fields/pages/expiry → eligible decision → actual approved selection/delivery. A changed recipient or source version invalidates old applicability. Parent message/report access does not grant every attached file or future version. No provider, scan, PDF or disclosure operation happened during this review.

## Walkthrough 4 — financial concurrency and uncertain send

Given a confirmed ₹5,000 advance, exact authorised ₹4,000 application leaves ₹1,000. A proposed ₹1,000 refund is separate from approval/instruction/confirmed money. Execute targets the existing sealed effect/decision, not a new payout row; amount/payee cannot be supplied again as execution attributes. Lock authority/collection/residual/effect, check current grant and exact material, and post once under source-event/operation uniqueness. Two competing refund allocations cannot both consume the same ₹1,000 residual.

Network lost after local commit is recovered with the same key/operation. Timeout after possible external payout/submission acceptance is uncertain and requires reconciliation before another non-idempotent attempt. Bank matching is not another collection. Outside insurer/TPA decision is source evidence and does not automatically create patient liability or local financial authority. The arithmetic is a paper invariant, not an executed payment test.

## Walkthrough 5 — queue, context and audience

A lead with permitted assignment scope allocates task A without altering task B. A collector's My Work query uses current queue/actor/context/field projection; queue membership is eligibility, not a capability grant. Opening the linked patient/claim/stock context independently checks its full resource scope. A complete two-site record requires complete compatible access; a one-site grant cannot be combined with an unrelated action from another grant.

Changing business/site cancels old browser reads and clears their data; a late response with an old context revision is discarded. A cached role/sidebar chip is not permission. Patient/helper, partner, company and public adapters have their own selected projections/auth boundaries; a staff role toggle cannot impersonate those audiences or grant a whole chart from a helper phone.

## Required local execution matrix later

| ID | Layer / case | Must witness before enabling affected scope |
| --- | --- | --- |
| EX01 | Install/peer graph | Pinned Node/pnpm, deterministic single lockfile, strict peers/provenance/licence/advisory result, no force overrides. |
| EX02 | Imports/build | Public contracts/browser bundle contain no DB/provider secrets or server module; Next build/type/lint boundaries pass. |
| EX03 | Session/context | Expiry/logout/revocation/wrong audience/context token/PKCE return and CSRF/origin failures; no session-cookie caching leak. |
| EX04 | Runtime DB role | Actual restricted role, no owner bypass, pooled transaction-context isolation on success/rollback/concurrent users. |
| EX05 | Revision/child sealing | Stale ETag/changed child material/replaced intent/concurrent signature/publication rejected without history loss. |
| EX06 | Idempotency | Same material once, changed material conflict, network-after-commit recovery and another actor takeover without duplicate business event. |
| EX07 | Revocation fence | Both orderings of command versus revocation, new restriction insertion, metadata policy activation, background dispatch recheck. |
| EX08 | Scoped tables | Pagination/count/filter/sort/group/projection/cursor-context, null ordering, page trails/bounded offsets, bulk selection current permissions. |
| EX09 | Source/value | Unknown DOB/age, partial date/time, zone/DST, exact decimals/bigints/units, published source/code version and preference reduction. |
| EX10 | Domain operations | Each activated workstream's allowed/denied/blocked/cleared and source/actual/revision cases from physical acceptance; no blanket CRUD mocks. |
| EX11 | Financial/stock limits | Competing allocations/refunds/journal/source authority, actual stock/units/custody and approved authorisation residuals. |
| EX12 | Durable network | Real local stub request/attempt/inbox/outbox/lease expiry/signature/replay and uncertain acceptance reconciliation; no live filing/payment. |
| EX13 | File lifecycle | Unicode/complex-script fonts and multipage rendition without dropped data; Unicode/complex-script fonts and multipage rendition without dropped data; oversize/type mismatch/encrypted or malicious/timeout/abandoned/duplicate/range/cancel/orphan/hold and exact recipient/attachment permissions. |
| EX14 | Broker/scanner | Ordinary web has no S3 key; authenticated narrow broker cannot take arbitrary path/URL; scanner sandbox fails closed and exact artifact identity survives retries. |
| EX15 | Reports/automation | Scoped denominators/watermarks/missingness/drill-down/export; model/source/input authority and manual fallback, no self-approval. |
| EX16 | Browser | Real shadcn controls, form errors, nested sidebar/context changes, manual server table controls, keyboard/mobile/loading/forbidden/conflict recovery. |
| EX17 | Replay/recovery | Actual local engine tuple, clean schema replay, upgrade/source/Drizzle parity, restore/downtime re-entry reconciliation. |
| EX18 | Volume | Selected representative dataset and bounded pool/index/lock/public-counter budgets; no unsupported free-tier capacity claim. |

Each executed proof records actual version/commit, fixture scope, runtime role, request and observed result, limitations and safe artifacts. Documentation checks are the only current evidence. Do not change an EX row to passed from a screenshot, static registry, metadata peer range or a successful privileged request.
