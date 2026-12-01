# Implementation checklist

Owner: Codex for implementation and evidence; Jayant for product intent and material business decisions. Updated: 1 December 2026. This is the single active delivery queue. Earlier research next-step paragraphs are historical, not parallel queues.

**Current task:** UI-first preview with fake users/data, matching the saved approved images before real first-actor/bootstrap commissioning and positive business/facility/field access, following local/common guard proof and verified hosted rollout. [DEC-025](../decisions/025-drizzle-migration-ownership.md) selects Drizzle generation/application as the sole active application history. Local replay and the explicitly authorised hosted structural apply now pass; positive business writes remain gated and application hosting/pilot remains deferred. Existing records/history are preserved.

**Current state:** documentation transfer/organisation and P1.1–P1.5 design contracts are complete. Monorepo implementation has started; the local structural database is now implemented, while common/business guards and hosted access remain pending. **P1.W1–P1.W2 are now documented:** the [current whole-platform physical v1](../architecture/database/platform/README.md) resolves G40–G50 structurally and maps every workstream. **P1.6–P1.9 are now documented** at [execution contracts](../architecture/execution/README.md) and [toolchain](../architecture/toolchain/README.md). The later SSO requirement adds the provider/client/session design gate below before multi-client auth activation. P2.1 is now implemented and the remaining P2 foundation is in progress under confirmed authorisation; P3 local stack preflight has started. Historical design increments remain docs-only evidence. The original 75-table specification is a historical bounded input; no runtime completion is claimed. Application hosting/pilot is deferred, with P8 retained for a later explicit instruction; one hosted Supabase project for development and production is the user-selected arrangement, not a verified provisioned resource. No arbitrary completion percentage is inferred from file/table/research counts.

## Operating contract

Plan the whole platform from the reviewed India healthcare foundation before database setup, then implement complete locally proven domain slices. Keep future hospital, specialty and independently operated lab/pharmacy/home-care needs visible without scaffolding every module. The customer/market target remains open; first-slice order is an engineering dependency decision.

Use actual canonical definitions rather than another research cycle or copying reference-project implementations. Routine reversible choices may be made within authorised work and documented. Material business choices without an evidence-based answer remain explicit. Staff interviews/feedback are deferred until a usable product exists; unresolved local practice is not replaced with a fabricated rule.

No phase is complete from code presence, a screenshot, an imported proposal or a successful request alone. Link the acceptance proof below. Use synthetic local records. No live patient data, live filing, payments, public deployment or hosted database mutation is authorised by this documentation increment.

## Phase sequence

| Phase | Outcome | Dependency | State | Evidence / exit gate |
| --- | --- | --- | --- | --- |
| 0 | Organised knowledge and one execution queue | Reviewed existing research | Complete | [Transfer/validation report](../research/transfer-report.md), docs home and decision register |
| 1 | Whole-platform coverage, physical domain specifications and implementation contracts | P0 | In progress: first-slice P1.1–P1.5 and coverage P1.W1 documented; P1.W2 and P1.6–P1.9 selected design documented; actual P2–P7 proof unstarted | Shared architecture gates, reviewed physical domain packages and action/access/proof contracts; no candidate inventory treated as finished SQL design |
| 2 | Runnable monorepo foundation | P1 | In progress | Clean local setup, real client/shared packages, pinned toolchain and passing boundary/build checks |
| 3 | Complete local 438-table/28-schema database and access foundation; separately authorised hosted handoff | P1 data/access decisions + P2 | Preflight in progress | Full SQL/Drizzle parity, replay, actual runtime-role/guard/concurrency proof; hosted proof reported separately |
| 4 | Working protected commands and documents | P3 + P1 contracts | Not started | Typed projections, retries/concurrency and upload/download failures proved locally |
| 5 | First complete operational UI flow | P2–P4 | Not started | Real local UI walk from setup to consultation; no disconnected mock-only forms |
| 6 | Broader clinical, hospital, financial and connected-business slices | P5; per-slice domain review | Not started | Each slice's data/actions/access and end-to-end invariants verified, with scoped reports |
| 7 | Local reliability and product readiness | Incremental from P2; final gate after selected P6 scope | Not started | Recovery, isolation, accessibility, performance, reconciliation and build proof |
| 8 | Application hosting and bounded pilot | Explicit later instruction plus local readiness | Deferred — outside current execution scope | Not scheduled; no automatic transition after P7. Locally usable feedback remains possible |

## Phase 0 — documentation and handoff

- [x] P0.1 Inventory source material and preserve its evidence/proposed-design distinctions. Owner: Codex. Proof: [transfer manifest](../research/transfer-manifest.json).
- [x] P0.2 Establish domain/application/platform/journey ownership and reader paths. Owner: Codex. Proof: [docs home](../README.md), [ownership contract](../handbook/documentation.md).
- [x] P0.3 Separate clinical dictionary chapters and foundation/access contracts from oversized research pages; rewrite links to canonical owners. Owner: Codex. Proof: [domain index](../domains/README.md), [platform index](../platform/README.md).
- [x] P0.4 Preserve open choices in one decision register and create this task queue. Owner: Codex. Proof: [decisions](../decisions/README.md).
- [x] P0.5 Validate local links/anchors, source-section destinations, dictionary counts/inheritance and unchanged source inputs. Owner: Codex. Proof: [validation report](../research/transfer-report.md). Re-run the documented check after later documentation changes.

## Phase 1 — whole-platform specifications and implementation contracts

Do these in order. Codex prepares proposals/records justified technical decisions; Jayant resolves material business ambiguities only where needed. No new application or SQL is required to finish the specification.

- [x] **P1.1 First-client and trust-boundary contract.** Compare responsive staff web, patient/helper access, partner access and company support. Choose what is implemented first versus deferred; name who owns records for each business. Decide whether authentication is shared package/UI or a separate app. Acceptance: explain a small clinic and hospital configuration without inventing a separate app per role/department. Record DEC-007 and a component/context view. Inputs: [app comparison](../applications/business-comparison.md), [architecture proposal](../architecture/repository-structure.md).
- [x] P1.2 Operating context and scope. Depends: P1.1. Define operating party, facility, site, issuer-local patient and record-authority context; account/customer separation; optional multi-site/shared-team cases. Acceptance: one business/two sites and another independent business fixture have unambiguous ownership; a shared phone/doctor/building does not imply shared chart access. Record DEC-009.
- [x] P1.3 Protected access and bootstrap. Depends: P1.2. Select capability vocabulary, scoped roles, attribute/relationship checks, field projections, approval exceptions, revocation and initial verified actor creation. Choose policy-enforcement boundaries/library. Acceptance: complete allow/deny examples for search/detail/edit/sign/share; no self-elevation or combining capability from one grant with unrelated scope from another. Record DEC-010. Inputs: [access model](../platform/access/hybrid-access-model.md), [bootstrap](../architecture/foundation-contracts.md#proposed-bootstrap-sequence-without-inventing-users).
- [x] P1.4 Keys, common columns and references. Depends: P1.2–P1.3. Finalise UUID generation/version; public-ID format, uniqueness/allocation scope and concurrent retries; audit actor/self-bootstrap rules; external/local references. Acceptance: every chosen entity/association accounts for all six columns; human/service attribution is real; route use of public IDs never widens access. Record DEC-002/011.
- [x] P1.5 First-slice logical-to-physical brief. Depends: P1.2–P1.4. Select necessary records, owned schemas, boundaries/FKs, optional/conditional fields, code vocabularies, revisions and conflict/deletion rules. Acceptance: each table/column maps to one logical definition or documented refinement; unknown DOB/age/source subject/performer is representable honestly; there is no automatic conversion of every candidate to a table. Record DEC-012.
- [x] **P1.W1 Whole-platform coverage reconciliation.** Owner: Codex. Proof: [matrix](../architecture/database/coverage/README.md), [structured inventory](../architecture/database/coverage/inventory.json), [gap register](../architecture/database/platform-gaps.md), [specialty transfer](../architecture/database/coverage/specialty-transfer.md). All 75 baseline tables and 61 deferred logical definitions have one primary owner; proposed new records include field/relationship gaps. Static planning only.
- [x] **P1.W2 Resolve shared architecture and expand exact domain physical specifications.** Owner: Codex; Jayant resolves material policy. Depends: P1.W1. Follow W0–W8 in the [platform build order](../architecture/database/platform-build-order.md): typed domain references/effects, scope, evidence, code/price/units, source financial authority, durable operations and workload budget first; then domain fields/types/conditionality/FKs/constraints/indexes/access and fixtures. Proof: [selected shared contracts](../architecture/database/platform/shared-contracts.md), [438-table v1](../architecture/database/platform/README.md), [all 50 workstream mappings](../architecture/database/platform/coverage-status.md), [validation](../architecture/database/platform/validation.json). Optional specialist content and local policy remain activation-gated. Structural documentation completion does not prove SQL/guard/RLS/concurrency/performance or authorise migrations.
- [x] P1.6 Query/command and response contract. Depends: P1.3–P1.5 and relevant P1.W2 shared/domain gates. Specify search/register/correct/book/reschedule/arrive/start-consultation actions; paging/filter/sort/count/projection; typed errors; expected revision/idempotency; scoped cache/invalidation; audit output. Acceptance: every mutation has exact allowed inputs and a stable retry/conflict outcome; forbidden joins/metadata/counts cannot disclose another scope. Selected [execution contract/catalogue](../architecture/execution/README.md); DEC-013/020. Static bindings only; no API executed. Inputs: [foundation contracts](../architecture/foundation-contracts.md#backend-query-and-command-contracts).
- [x] P1.7 Platform file and evidence execution contract. Depends: P1.3/P1.6. Define upload ownership, metadata/content access, validation/quarantine, versions, failed/orphaned uploads and permitted download/recipient. Acceptance: UI upload success is not clinical review; wrong-scope or unapproved files cannot be fetched through a raw pointer. Keep future sharing/delivery facts separate. Proof: [file contract](../architecture/execution/file-contract.md), [typed persistence clarification](../architecture/execution/persistence-addendum.json); actual broker/scanner/providers remain unimplemented.
- [x] P1.8 Time, numbers and state contracts. Depends: P1.5. Distinguish date-only, uncertain dates, real instants, zone/source/event vs audit time; money/currency and quantity/unit precision; database-governed display/configuration vs transition rules. Acceptance: date-only values do not shift with operator timezone, decimals do not use float money, and changing a label/colour cannot change authority. No old workflow status list is silently reinstated. Proof: [value contract](../architecture/execution/value-contract.md); actual decimal/zone/driver/format round trips remain future tests.
- [x] P1.9 Pin compatible stack and verification design. Depends: P1.1/P1.6. Verify current official docs and select runtime/pnpm/Turbo/Next/React/TS/UI/table/form/auth/database/test families and exact versions. Pick server/client ownership and test tools. Acceptance: a compatibility matrix, one lockfile/task graph and first-slice acceptance matrix exist; Supabase/custom-schema exposure/grants/policy and connection paths are explicitly covered. Selected [exact pins/evidence](../architecture/toolchain/README.md), [ports/task/history contract](../architecture/toolchain/repository-and-tasks.md) and [EX01–EX18](../architecture/execution/verification.md); DEC-008/014/022. One future lockfile/task graph is specified, not created. Actual engine image/scanner/installation/build proof remains gated P2–P4.

**P1 exit:** Whole-platform ownership and shared architecture are resolved, physical domain packages have explicit coverage/access/constraint/proof status, and optional specialist subtypes are deliberately gated; each decision is accepted within actual authorisation or deliberately deferred outside enabled scope; no unresolved choice is hidden behind an empty package or fake required field. Add exact implementation file ownership and fixture assertions before P2/P3.

## Phase 2 — establish the runnable repository

Owner: Codex. Depends: P1. Product/app/package names below remain governed by P1 decisions.

- [x] P2.1 Configure the selected package manager/runtime, root manifests, compatible pinned dependencies and lockfile. Acceptance: clean deterministic installation and documented commands; no copied unrelated overrides. Proof: pinned Node/pnpm verified, strict install and frozen-lockfile repeat passed on 1 December; [engineering evidence](../engineering/README.md).
- [ ] P2.2 Create the first real web client and only consumed domain/platform/database/UI/config packages. Acceptance: explicit exports/dependency direction; no app imports another app; no browser dependency on a privileged adapter; no empty speculative mobile/apps.
- [ ] P2.3 Establish lint/type/build/test/architecture/document checks and task/cache inputs. Acceptance: a clean checkout runs the checks; sensitive or scope-dependent results are not shared through unsafe caches.
- [ ] P2.4 Set up local environment contracts and auth/database adapter boundaries without committing values. Acceptance: meaningful missing-config failures, server-only secrets, clear local target and no implicit remote mutation.
- [ ] P2.5 Prove the reusable component set on one form and one table: shadcn controls/sidebar/sheet, searchable select, validated conditional form and TanStack server-paged table. Acceptance: loading/empty/error/forbidden states, keyboard use and usable narrow-screen flow; no new bespoke replacement for existing primitives.
- [ ] P2.6 Implement the central page/navigation metadata contract. Acceptance: title/breadcrumb/path builder/action display requirements share one owner; customer/facility/clinic scope controls stay in the sidebar as applicable; changing scope clears stale record UI. Show only built functions; unfinished agreed destinations are clearly unfinished.

## Phase 3 — local database and access foundation

Owner: Codex. Depends: P1.3–P1.9 and the P2 database boundary. First prove the complete selected 438-table graph locally in D00–D60/B01–B02 order, including all domain schemas and protections. Schema construction is distinct from feature activation; P3.2–P3.5 identify first operational fixtures, not a 75-table construction limit. The [execution plan](foundation-execution-plan.md) details all domains and proof. P3.9–P3.11 add separately authorised hosted inspection/apply/verification; the later explicit hosted-apply instruction authorises the structural set while keeping positive writes disabled.

- [ ] P3.1 Establish the selected single Drizzle application migration history and maintained schema and explicit local target configuration. Verify selected Supabase CLI/tool behaviour from current docs. Acceptance: fresh local database can replay and reset using documented commands; no source-project migrations copied.
- [ ] P3.2 Implement the mapped organisation/facility/site/service/person/engagement/assignment slice. Acceptance: distinguish legal/operating party, department, room, service and professional credential; optional branch detail does not become compulsory clinic data.
- [ ] P3.3 Implement actor/auth binding/scoped authority/bootstrap required by the first flow. Acceptance: verified identity and current authority are separate; authentic bootstrap closes; expired/removed grants cannot execute future protected actions.
- [ ] P3.4 Implement local patient registration/particulars/contact/related-person and issuer-reference contracts. Acceptance: no forced national ID, exact DOB, global person merge or portal account; external/reference labels retain source scope.
- [ ] P3.5 Implement service sessions/appointment requests/appointments/attendance/clinical start context. Acceptance: first/returning and booked/walk-in are independent; request/confirmation/arrival/queue/service timing remain distinguishable.
- [ ] P3.6 Implement actual constraints/indexes/revision/audit/idempotency and controlled vocabulary/configuration selected in P1. Acceptance: duplicate/retry/concurrent command results match contracts; cross-scope links fail; `updated_at/by` do not replace clinical correction history.
- [ ] P3.7 Verify grants/RLS/API exposure and server boundaries for each chosen schema/path. Acceptance: test unauthenticated, allowed, wrong business/site, revoked and restricted-field cases through the real intended runtime path, not only a privileged connection. Schema separation alone is insufficient.
- [ ] P3.8 Seed isolated fictional fixtures with real local test actors. Acceptance: reproducible setup; no invented hosted Auth UUIDs; replay does not create extra registrations/assignments.

- [ ] P3.9 Verify the intended single hosted project read-only when authorised. Acceptance: project identity/engine/tier/network, existing data/history and exposure are recorded without secrets; local work is not blocked by pending hosted access.
- [x] P3.10 Apply only the reviewed locally proven migration set when separately authorised, using the controlled remote-apply skill. Acceptance: exact target/history/checksums and recovery plan; no reset, unrelated migration or CI auto-apply.
- [ ] P3.11 Verify actual hosted catalogue/history/grants/advisors. Only run bounded fictional write smoke tests if separately authorised. Acceptance: distinguish structural parity from runtime/access proof; preserve existing records.

## Phase 4 — protected backend commands and evidence

Owner: Codex. Depends: P3; command/file contracts from P1.

- [ ] P4.1 Implement find/register/read/correct patient commands and permitted DTOs. Acceptance: search/count/detail/write are consistently scoped; conflict/retry/unknown particulars tests pass.
- [ ] P4.2 Implement request/confirm/reschedule/cancel appointment and arrive/walk-in commands. Acceptance: preserve requested vs agreed context; reprint is not new attendance; cancelled/no-show/unconfirmed/left-before-service are not conflated.
- [ ] P4.3 Implement start consultation with actual contributor and source context. Acceptance: requested doctor is not automatically the actual clinician; start requires current authority without fabricating prior clinical actions.
- [ ] P4.4 Implement upload/evidence version/download paths selected for this slice. Acceptance: failure/retry/wrong type/wrong scope/abandoned upload tests; file receipt remains distinct from review/signature.
- [ ] P4.5 Implement scoped pagination/filter/sort/count and response/cache contracts. Acceptance: stable ordering, bounded queries and explicit invalidation on mutation; no stale cross-user/site data or N+1 queue hydration.
- [ ] P4.6 Add structured operational/audit evidence with safe errors and correlation. Acceptance: prove which actor performed which action without putting clinical text, tokens or raw sensitive records into logs.

- [ ] P4.7 Implement server-only sign-in/recovery/TOTP/current-context and live session verification. Acceptance: actual callback/cookie/refresh/session/revoke/current-role and no-permitted-context tests; no unsupported recovery codes or claimed multi-client SSO.
- [ ] P4.8 Implement exact note draft/sign/addendum contracts. Acceptance: stale/concurrent/exact-version tests; server-resolved author, original signed material intact, no release or billing side effect. Optional AI remains deferred.

## Phase 5 — first usable operational flow

Owner: Codex. Depends: P2–P4. Use the real local backend and records, not disconnected visual fixtures.

- [ ] P5.1 Connect login, current scope and permission-aware nested navigation to current authority. Acceptance: direct page/action access is checked independently; restricted users cannot elevate via URL or client payload.
- [ ] P5.2 Build patient search/new/detail/edit and purpose-specific contacts/documents using canonical fields. Acceptance: unknown/conditional values, conflict handling and accessible inputs work; no duplicate definitions.
- [ ] P5.3 Build appointment/session and reception arrival/waiting work. Acceptance: four new/returning × booked/walk-in combinations use the same local registration correctly; cancellation/reschedule and meaningful no-show handling are traceable.
- [ ] P5.4 Build the doctor's authorised work list and consultation start on that same attendance. Acceptance: assigned/eligible work, actual contributor and correct patient/site context survive the handoff.
- [ ] P5.5 Complete the small-clinic browser walkthrough plus multi-site/independent-business denial cases. Acceptance: register/find → appointment or walk-in → check-in → doctor starts consultation; retry, revoked access, wrong site and failed upload are visible recoverable outcomes. Keep test labels out of normal product copy while using isolated fictional records.

- [ ] P5.6 Complete the same-flow manual note editor, saved-version sign review, signed detail and addendum. Acceptance: current actor/version/authority, unsaved/conflict/retry states, no AI dependency, no editable signer or combined Sign and release. P6.1 then extends clinical capture rather than postponing basic note signing.

**P5 exit:** Link witnessed browser evidence, meaningful automated checks, database assertions and known limitations. Do not claim the whole hospital/finance product is complete from this first flow.

## Phase 6 — expand by complete domain slices

Owner: Codex; Jayant resolves new material product policies. Depends: P5 and each slice's finalised scope/data/access contracts. This is the remaining product map, not permission to enable every integration at once. Sequence within a slice is model/contract → local migration → command → UI → exceptions/reconciliation → proof.

- [ ] P6.1 OPD documentation, observations/allergy/current medicines, assessment, signed note/addendum, plan/item/version, actual work and result review. Prove the worked dental case and one eye/rehabilitation/specimen transfer case; optional specialty structure must not become a compulsory generic form.
- [ ] P6.2 Investigation request/item, specimen collection/receipt/custody/derivation, laboratory processing/report versions and independent lab handoff. Prove issued vs performed and released vs received/reviewed, including amended results.
- [ ] P6.3 Imaging/procedure/device use and external report evidence. Prove unknown physical device/source subject preservation without fake unit/serial; actual work and report versions stay separate.
- [ ] P6.4 Prescription/dispensing/partial supply/returns plus necessary stock/batch/expiry/unit support. Prove order vs supply vs administration and supplier stock receipt vs payment.
- [ ] P6.5 Hospital admission/allocation/occupancy/nursing assignment/handover/movement and continuing care. Prove a move need not create another stay and an empty medication cell is not an inferred missed dose. Add OT/ICU/day-care/maternity branches only with their own contracts and acceptance cases.
- [ ] P6.6 Discharge decision/summary versions/physical departure, pending work and bed readiness. Prove late/amended report review and accepted onward responsibility without rewriting an original summary.
- [ ] P6.7 Tariffs/estimates/applied charges/bills, funding responsibility, self-pay collection/allocation/advances and refunds/reconciliation. Prove partial/split payment, wrong allocation, unapplied credit, failed/reversed payment and confirmed refund as different facts; use exact decimals/currency.
- [ ] P6.8 Private insurer/TPA, public scheme, employer and reimbursement paths. Finalise route-specific documents/deadlines/authority from applicable current sources before enabling; preauthorisation/claim decision is not actual receipt or automatic patient liability. Keep local partner stubs until live action is separately authorised.
- [ ] P6.9 Referrals/accepted transfer/home-care requests, carried records, ongoing responsibility and authorised patient/helper/partner access. Prove independent record ownership, exact shared versions/recipient/purpose and no shared-phone or file-possession authority shortcut.
- [ ] P6.10 Workforce/credentials/service assignments and support operations: procurement, equipment/readiness, cleaning, dietary, linen, waste, incidents/grievances. Pick relevant complete workflows without making every small clinic run every hospital department.
- [ ] P6.11 Scoped dashboards/reports/insights and administration. Implement selected metrics with definition/version/window/denominator/freshness and authorised drill-down. Prove missing data is not zero; aggregates/exports do not leak restricted populations. Table preferences and allowed presentation settings do not change access/transition semantics.
- [ ] P6.12 Optional public website, native/mobile/offline task channels and AI. Start only from a validated need and explicit data/authority contracts. For AI: compare manual baseline, permitted input, human review, error/correction cost and fallback before any efficacy claim.

## Phase 7 — local reliability and readiness

Owner: Codex. Run relevant checks incrementally; complete the full selected-scope matrix before hosting.

- [ ] P7.1 Run current access/field/approval/representation/support-session tests through all protected paths, including files, counts, search, direct detail and exports.
- [ ] P7.2 Prove concurrent edits, duplicate retries, uncertain external attempts and correction/reversal history for implemented workflows. No double work/payment from re-entry/replay.
- [ ] P7.3 Run date-only/timezone, precision/unit/currency, long-list pagination/filtering and agreed performance-budget checks using representative fictional volume.
- [ ] P7.4 Verify keyboard/mobile/accessibility, empty/error/loading/forbidden/conflict recovery and scoped navigation state. A visible title or coming-soon page is not workflow completion.
- [ ] P7.5 Test local backup/export/restore, downtime capture/re-entry/source comparison and pending-work recovery with documented limits. Review retention/hold/disposal contracts before implementing destructive actions.
- [ ] P7.6 Run a clean migration replay, production build, full relevant checks and end-to-end browser walkthrough. Record exact commit/tool versions, commands, results and unresolved issues. No deployment implied by a successful build.

## Phase 8 — application hosting and pilot: deferred

**Deferred by Jayant on 1 December 2026; outside the current execution scope.** The items below are retained future reference, not active tasks. No hosting preparation/provisioning/deployment starts automatically after P7. Resume only on Jayant’s explicit later instruction. P2–P7 can be completed without P8.

Future owner: Jayant for rollout authorisation/business policy; Codex for implementation and evidence. Future dependencies: local readiness and selected pilot scope.

- [ ] P8.1 Confirm hosting, actual environments/regions, vendor/workforce access, privacy/security duties, service capacity and Free-tier upgrade triggers from current terms. Do not assume a Free tier proves production suitability.
- [ ] P8.2 Configure protected environments, secrets, migration release/rollback, observability, incident response and tested actual restore/export procedures.
- [ ] P8.3 Enable only approved and tested integrations/routes; keep credentials/customer onboarding and live financial/clinical actions explicitly controlled.
- [ ] P8.4 Prepare pilot onboarding, training, support and issue/feedback capture. Review with real users once the application is usable; prioritise observed problems rather than asserting national workflow uniformity.
- [ ] P8.5 Conduct rollout smoke checks and scoped pilot acceptance; document known limitations, recovery/contact owners and expansion conditions.

## Verification matrix for the first slice

| Proof ID | What must hold | Verification when implemented | Current evidence |
| --- | --- | --- | --- |
| V01 | Fresh repo setup/migration is repeatable | Clean install/build + empty local database replay | Planned; no runtime exists |
| V02 | Correct scope on read/write/count/file | Actor/business/site/field allow-deny integration tests | [Paper access contracts](../platform/access/field-access-review.md) only |
| V03 | Unknown identity/age/reference preserved | Command + stored-record assertions | [Dictionary/validation](../domains/clinical-care/dictionary/validation.md) only |
| V04 | One registration/arrival per intended retry | Concurrent retry/integration assertions | Contract only |
| V05 | Scheduling dimensions and event times stay distinct | Four access routes + changes/reprint assertions | Research/paper examples only |
| V06 | Same patient flows to actual doctor start | Browser walkthrough + database IDs/associations checked internally | Not built |
| V07 | Corrections/revisions preserve earlier facts | Stale-write and amendment/version assertions | Proposed model only |
| V08 | File failure does not grant content/review | Upload retry/quarantine/scope/version tests | Proposed file/disclosure contracts only |
| V09 | Navigation/session/scope do not leak prior work | Browser context switch + direct-link tests | Candidate page metadata only |
| V10 | Useful bounded performance and accessibility | Agreed budgets, query counts and keyboard/narrow-screen checks | Thresholds to be selected in P1 |

## Evidence and stop rules

For each task record: ID/status; owner; affected files/decisions; actual command or witnessed action; result; limitations; next dependency. Do not replace a failed check with a weaker assertion while keeping the original task marked done. Pause a dependent change when it requires an unresolved material business rule, destructive data loss or a live external action outside scope; continue independent authorised work.

Current next delivery stage is **P2: establish the real local monorepo from the selected toolchain/ports/contracts**, only when that work is authorised. The current task completes documentation P1.6–P1.9 and does not authorise dependency installation, runtime files, migrations or hosted operations. Actual install/engine/file/access/concurrency/browser proof remains absent. P1.1–P1.5 are documented baseline choices; their static/paper checks are not runtime pass claims. This checklist does not require new broad research, a new repo, a target-customer commitment or hosting to make progress.

## P1.1–P1.3 evidence checkpoint — 30 November 2026

| Task | Owner / decision | Artifact and acceptance evidence | Limits |
| --- | --- | --- | --- |
| P1.1 | Codex / DEC-007 | [Application contract](../applications/initial-application-boundaries.md): app/auth choice, trust-boundary flow, alternatives and APP-01–06 paper checks | No app/login/session mechanism built; future client deployment boundaries deferred |
| P1.2 | Codex / DEC-009 | [Operating context](../domains/organisation/operating-context-and-scope.md): canonical concepts, North/South/independent-lab fixture, pre-appointment registration visibility and SCOPE-01–10 paper checks | No physical key/constraint/schema or actual record grants selected/applied |
| P1.3 | Codex / DEC-010 | [Access contract](../platform/access/initial-enforcement-contract.md): typed evaluator choice, action/duty boundaries, no scope stitching, restriction/revocation/bootstrap and ACCESS-01–16 paper checks | No policy dependency installed, actual delegate commissioned or runtime test run; physical enforcement and concurrency still pending |
| Environment direction | Jayant / DEC-003 | [Environment policy](../architecture/environment-policy.md): one shared hosted project for now, local validation and real-data preservation | Creation/existence/identity not verified; no connection or remote write |

Validation command: `python3 scripts/docs/check_docs.py`; actual result is recorded in [validation.json](../research/validation.json). No migrations, dependencies, runtime apps or hosted operations were added by this checkpoint. This records the latest documentation check, not a substitute for P2–P7 verification.

## P1.4 partial checkpoint — UUIDv7 reference inspection

[UUIDv7 review](../platform/data/uuid-generation-review.md) identifies the actual Drizzle SQL-default helper in the reference repository, its limited regex check, Auth-reference exception and Rikuj recommendation. The reference was read only; no database command was run. UUIDv7 is preferred; the actual engine/generator path and audit/bootstrap rules are not yet finalised. The later public-ID checkpoint below resolves readable format/scope/allocation behaviour. At this earlier checkpoint P1.4 remained open; the later completion checkpoint below is the current status.

## P1.4 public-ID design checkpoint — 30 November 2026

DEC-015 finalises the [readable public-ID contract](../platform/data/public-identifiers.md) following the explicit request for further research and finalisation. Selected behaviour: permanent unique issuer code; registered record kind; minimum-eight-digit expandable sequence; separate issuer/type allocation; no annual reset/reuse of issued references; atomic protected allocation and operation idempotency; immutable source/rename/history context; bounded SYS numbering bootstrap; no extra universal business ID. Financial/external document numbers remain separate only when their actual requirements demand it.

PID-01–20 are documentary acceptance cases, not database/concurrency tests. The supporting source comparison distinguishes vendor observations from Rikuj-specific choices and records the financial-source fetch limitations. The default formatter width is a selected design detail within Jayant's eight/ten-digit suggestion, not a requirement inferred from a vendor.

At this earlier public-ID-only checkpoint, generator/audit/bootstrap choices were still open. They are resolved by the completion checkpoint below. Runtime public-ID allocator/registry, physical counters/constraints and verification belong to P1.5/P3. No application code, sequence/counter table, project connection or migration was created. Documentation checks: `python3 scripts/docs/check_docs.py`; latest output in [validation.json](../research/validation.json).

## P1.4 completion checkpoint — UUID, audit and bootstrap contracts

Date: 30 November 2026. Owner: Codex under Jayant's instruction to complete this work. State: **design complete; implementation not started**.

| Decision | Selected behaviour / proof artifact | Still not implemented |
| --- | --- | --- |
| DEC-011 | [UUIDv7 contract](../platform/data/uuid-generation-contract.md): trusted server `uuid` package `v7()`, no caller options or hidden v4 fallback; UUID-01–08 documentary cases | Compatible version/lockfile, helper, physical validation and generator/load tests |
| DEC-002/016 | [Six columns](../platform/data/common-columns.md) and [audit writes](../platform/data/audit-write-contract.md): mandatory actual writer/time, immutable creation/identity fields, database technical row guard, transaction-local verified actor and no-op handling; AUD-01–12 cases | Guard SQL/role/context/RLS/constraint mapping, migrations and insert/update/pool tests |
| DEC-017 | [Initial bootstrap](../platform/access/initial-bootstrap-contract.md): actual commissioned identity, one atomic serialized setup, bounded first-actor self-reference, setup-only effect allowlist, 30-minute maximum, close on success; BOOT-01–12 cases | Any project connection, operator verification, actor/Auth user/authority provisioning or retry tests |
| DEC-015 | Existing [readable public IDs](../platform/data/public-identifiers.md) unchanged | Actual allocation/registry/constraints/concurrency tests |

The 32 new UUID/audit/bootstrap cases are documentary acceptance requirements, not runtime passes. Choosing a server UUIDv7 implementation avoids an unresolved dependency on the hosted engine's native generator; engine compatibility and concrete DDL are still verified during physical/toolchain setup. Real project/operator identity is supplied only during a later authorised operation, not fabricated for this contract.

Checks for this increment: `python3 scripts/docs/check_docs.py`, contract-reference/status consistency review and `git diff --check`. Latest documentation result: [validation.json](../research/validation.json). No package manifest, lockfile, application, SQL file, hosted action or migration was added. At this earlier checkpoint P1.5 was next; the subsequent completion checkpoint below is the current status.

## P1.5 completion checkpoint — first-slice database specification

Date: 30 November 2026. Owner: Codex under Jayant's explicit instruction. State: **physical design brief complete; no migrations or runtime database objects**.

- [Specification home and table index](../architecture/database/README.md): 75 tables, nine private schemas, exact types/nullability/defaults and all six common fields; selection maps 61 existing logical definitions plus 14 explicit supporting structures. Other logical domains stay deferred.
- [Common/physical rules](../architecture/database/common-and-types.md), [relationships](../architecture/database/relationships.md) and [access/guard contract](../architecture/database/access-and-guards.md): concrete FKs/unique keys, scope and code-family guards, typed target union, sealed material revisions, source uncertainty, registration history, non-recursive policy boundary and scoped pre-target creation order.
- [Refinements](../architecture/database/refinements-and-coverage.md): no hidden global patient master, arbitrary type/id link, generic clinical/financial JSON or fake managed object. Every selected source field is retained or explicitly mapped.
- [Migration groups](../architecture/database/migration-order.md): object graph, cyclic constraints, guard/RLS enablement and real attributable bootstrap order; labels are design groups, not generated migration files.
- [DB-01–30](../architecture/database/acceptance.md): fictional registration-to-consultation walkthrough and required negative/concurrency/scope cases. They are not database/browser results.

Verification: `python3 scripts/docs/check_database_spec.py` checks expanded fields, source fingerprints, FKs/types/unique endpoints, indexes, code companions and table chapters; output in [database validation](../architecture/database/validation.json). `python3 scripts/docs/check_docs.py` checks local documentation navigation; latest output in [validation.json](../research/validation.json). `git diff --check` covers tracked whitespace. No database connection/query, code installation, SQL, seed, Auth user, managed-schema change or hosted action was performed.

At this earlier first-slice checkpoint P1.6–P1.9 were next. The later whole-platform scope now puts P1.W2 architecture/domain physical expansion first; command/file/time/options/toolchain gates remain outstanding before migrations. Physical design selection is not rollout approval or a whole-hospital completion percentage.

P1.5 validator self-check: `python3 scripts/docs/check_database_spec.py --self-test`; [negative metadata cases](../architecture/database/checker-negative-cases.json) all rejected. This verifies the documentation checker, not executable PostgreSQL constraints.

## P1.W1 completion checkpoint — whole-platform coverage

The [coverage matrix](../architecture/database/coverage/README.md) covers 50 workstreams in ten chapters: 75 physical baseline tables, 61 logical-only definitions and 285 proposed missing records with named domain fields and concrete relationship endpoints. The last count is a review inventory, not a final table target. [Specialty transfer](../architecture/database/coverage/specialty-transfer.md) includes all 36 research families and explicit remaining subtype gaps. [G40–G50](../architecture/database/platform-gaps.md) identify shared and existing-table changes; [W0–W8](../architecture/database/platform-build-order.md) govern the revised order.

Proof: `python3 scripts/docs/check_platform_coverage.py`, `python3 scripts/docs/check_database_spec.py`, `python3 scripts/docs/check_docs.py`; [coverage validation](../architecture/database/coverage/validation.json). Static reconciliation does not prove field completeness, SQL, authorisation, scale, clinical/legal policy or a working product. No migration/SQL, managed schema, application, dependencies, connection, user or hosted action. This earlier coverage checkpoint led to P1.W2; its selected-design completion is recorded below. Database creation remains unstarted.

## P1.W2 completion checkpoint — selected platform physical v1

G40–G50 have selected structural contracts at [shared architecture](../architecture/database/platform/shared-contracts.md). [438 selected table definitions](../architecture/database/platform/README.md) across 28 private schemas map all 122 logical records and 285 initial candidates plus 17 explicit refinements. Each table expands all six common columns and has exact types/R-C-O, concrete relationships, named checks/transactional guards and query-led indexes. The old baseline is preserved and reconciled, not silently overwritten.

Proof: `python3 scripts/docs/check_platform_spec.py --self-test`, [static validation](../architecture/database/platform/validation.json), [six rejected damaged metadata cases](../architecture/database/platform/checker-negative-cases.json); baseline/coverage/doc validators also required. These are static/paper results, not executable Postgres, clinical/legal, RLS, concurrency or capacity proof. No SQL/migrations, package/dependency installation, app/hosted operation or live data. Next is P1.6–P1.9.

## P1.6–P1.9 documentation completion — 30 November 2026

[Execution contracts](../architecture/execution/README.md) cover all 50 workstreams: 352 semantic domain operations, 100 scoped query definitions, 16 cross-cutting/audience adapters and input/writer bindings for all 438 physical owners. Read/source/proposal/transition/decision/execution are separate; no arbitrary table CRUD or mass-assigned audit/actor/state. [File lifecycle](../architecture/execution/file-contract.md) selects the explicit server storage-broker boundary and clarifies 17 metadata fields on existing tables for policy/progress/reconciliation; no new table or SQL. [Value contract](../architecture/execution/value-contract.md) defines lossless time/decimal/options/preferences.

[Toolchain](../architecture/toolchain/README.md) records 54 exact direct package pins, Node 26.13.1 LTS and official engine/peer/integrity evidence; no package was installed and no lockfile or compatibility build exists. [Ports/tasks](../architecture/toolchain/repository-and-tasks.md) select one future Supabase application SQL history, server-only Drizzle mappings and dependency direction. Actual local CLI/engine image and scanner digests remain explicit preflight/activation evidence, not invented selections. [EX01–EX18](../architecture/execution/verification.md) is the unexecuted local acceptance matrix.

Validation: `python3 scripts/docs/check_execution_contracts.py --self-test`, [six damaged metadata rejections](../architecture/execution/checker-negative-cases.json), physical/baseline/coverage checks and docs links. [Current static result](../architecture/execution/validation.json). No app/server/worker, package/lockfile, migration, bucket/key, real actor/record or hosted/live submission/payment. Next is P2 only under a subsequent implementation instruction; hosting remains phase 8.


## Cross-application sign-in checkpoint — 30 November 2026

- [x] Review personal reference source and official OAuth/native/cookie guidance; document central entry versus parent-domain shared cookie, per-app sessions, current access, browser/native API reuse and logout meanings. [SSO contract](../architecture/execution/sso-and-client-sessions.md), DEC-023. Read-only reference review; no claim of deployed reference behaviour.
- [ ] Before multi-client authentication implementation, prove provider feature/plan support and exact client/issuer/claims/return contracts; specify app-session custody/refresh/revocation, transient authorization storage and suite logout correlation; update affected physical owners if persistence is needed. The existing 438-table count is not evidence that these new requirements are already covered.
- [ ] Before activating SSO, execute SSO-01–10 locally, including denied audiences/scopes, replay/returns, logout, concurrent refresh and cutover. Native SSO-09 applies only when a native client is enabled. No dependency, runtime file, SQL, Auth client registration or hosted operation was added by this checkpoint.

Initial staff auth implementation must satisfy the existing session-verification gate; multi-client work additionally depends on these refinements. One hosted development/production project remains unchanged. Hosting stays last.

Checkpoint verification: `python3 scripts/docs/check_docs.py` passed 386 Markdown files and 14,131 local links; `python3 scripts/docs/check_execution_contracts.py --self-test` passed with six invalid-metadata cases rejected; `git diff --check` passed. These are static checks, not SSO runtime tests.


## Staff web visual coverage checkpoint — 30 November 2026

- [x] Save four 16-page boards and three full-size manual/AI/document concepts in the application docs. Record visual alignment without adopting image fields/statuses as rules.
- [x] Map all 190 existing page keys to their record/action/authority owners in one [design/state checklist](../applications/web-design-coverage.md). Seventeen destinations have representative visuals; all state packets remain open.
- [x] Specify common states, image corrections, conditional/deferred areas and ordered W1–W8 design packets.
- [ ] Next: W1 full-size shell/login/context/setup and failure/recovery/restriction states under the existing auth/bootstrap contracts.
- [ ] Then W2 patient lookup/registration/detail/edit/contact/document flow, followed by the linked waves. Close design rows independently of runtime implementation/testing.

Documentation and image preservation only; no implementation, migration or hosting. Mobile deferred; non-staff audiences separately bounded.

Checkpoint verification: catalogue reconciliation passed 190 unique keys against the existing page and record mappings; 17 representative visual links and seven PNG assets verified. `python3 scripts/docs/check_docs.py` passed 387 Markdown files and 14,373 local links; `git diff --check` passed. Static checks only; no browser or runtime verification.


## Remaining staff-web concept pass — 30 November 2026

- [x] Generate and preserve representative concepts for all 144 remaining staff/conditional catalogue destinations; reconcile every key to its existing page/record/authority mapping.
- [x] Add eight shared-state frames and one entry/setup refinement, preserving the warm manual-first design. Save 39 new boards and link the [gallery](../applications/web-design-gallery.md) and [coverage owner](../applications/web-design-coverage.md).
- [x] Keep 29 separate-audience destinations and mobile deferred. No implicit activation of conditional specialist services.
- [x] Record generated-image defects and preserve the distinction between visual coverage and full design readiness. Current totals: 161 pictured catalogue destinations, 29 deferred, zero fully design-ready or implemented pages.
- [ ] Next refinement: full-size W1 normal/recovery/access/setup states, then W2/W3 connected patient/reception flow; reconcile exact fields, actions and all applicable state profiles before UI implementation.

These concepts do not create routes, records, runtime dependencies, migrations, hosted changes or live clinical/financial actions. No visual row is closed merely from image generation.

Continuation verification: exact coverage/checksum reconciliation passed (190 keys, 161 pictured, 29 deferred, 144 unique new catalogue concepts, 38 completed generation jobs plus entry refinement, 46 PNG assets). `python3 scripts/docs/check_docs.py` passed 388 Markdown files and 14,568 local links; `git diff --check` passed. This is static documentation/artifact validation, not full-size design sign-off or runtime proof.


## Saved design direction — 1 December 2026

- [x] Save Jayant's finalised shared design direction as DEC-024 and the [canonical design direction](../applications/web-design-coverage.md#finalised-direction-1-december-2026), with gallery, page/authority links and pending corrections retained.
- [x] Preserve all 46 web-design PNG assets and their existing generation/page mapping. Mobile and separate audience surfaces remain deferred; all full page/state review and runtime gates remain open.

Saved in the local Rikuj repository. This request does not add implementation, migrations or hosted operations, and no Git commit or push is performed.


## First connected UI flow specification — 1 December 2026

- [x] Specify login/context, patient lookup/registration/summary, appointments and walk-ins, attendance/routing, clinical work/manual note/signing and signed-record/addendum behaviour. [Specification](../applications/first-flow-ui-specification.md).
- [x] Bind 15 existing page keys to current query/operation/record owners, copy 20 exact field-profile references with source hashes and record R/C/O meaning. [Binding snapshot](../applications/first-flow-ui-bindings.json).
- [x] Document semantic transitions, manual-first optional AI, current authority, exceptions and 22 planned connected-flow cases. No universal reviewed/submitted visit status or automatic billing handoff.
- [x] Identify ten exact contract gaps, including patient contact/address writer ownership, calendar/reception/clinical projections, author/signature binding, options and action vocabulary. Preserve source registry and physical specification unchanged.
- [x] Reconcile G01–G08 and G10 in the [manual execution contract](../architecture/execution/manual-flow-contract.md), registry and access/value owners. G09 remains deferred; optional AI is not needed for the manual path.
- [ ] Review the 15 pages full-size with applicable state packets, then execute local acceptance only after actual implementation authorisation.

Specification and manual contract bindings reconciled for review; not a claim of runtime-ready provider/policy configuration, completed visual accessibility/state review, deployed clinical authority or runtime tests. No implementation, SQL, migrations, dependency installation, hosted operation or new image generation in this increment.

First-flow static verification: 15 exact existing page bindings, 20 field profiles against registry/physical columns, unchanged registry/physical hashes, ten gap rows and 22 planned cases passed. Documentation navigation passed 389 Markdown files / 14,593 local links. These checks do not execute the flow or resolve the stated gaps.

## Manual contract reconciliation — 1 December 2026

Nine manual design gaps resolved; optional AI G09 deferred. Current registry: 355 domain operations, 107 queries, 25 cross-cutting adapters; physical specification unchanged at 438 tables / 28 schemas. Typed views, patient-targeted contact/address writers, atomic appointment material/history/reservations, attendance versus queue identity, exact note signing, published options and finite capability mappings are selected. Full-size visual review, configured operating policy, implementation and all runtime/session/concurrency/query-plan proof remain open.

Static proof: [manual validation](../architecture/execution/manual-flow-validation.json) and [execution validation](../architecture/execution/validation.json). No implementation, SQL, migrations, hosting or live provider actions.

Reconciliation verification: manual-contract validator passed 15 shapes, 15 query bindings, 13 operation contracts, 10 Auth transports, 26 option families and 12 rejected negative fixtures. Execution validator passed 355 operations / 107 queries / 25 adapters and six negative fixtures. Physical specification, historical database baseline and coverage validators passed; navigation checked 390 Markdown files / 14,620 local links with no errors. Refreshed 15 page bindings resolve registered operations/queries and the current registry hash. These are static checks only.

## First-flow saved-image/state review — 1 December 2026

- [x] Inspect eight existing saved images at native resolution against the current manual-flow contract. [Review owner](../applications/first-flow-ui-specification.md#saved-image-and-page-state-review-1-december-2026).
- [x] Record 16 concrete findings and selected corrections, including unsupported MFA recovery, registration requiredness, calendar/session identity, routing recovery, authorship and sign-versus-release semantics.
- [x] Specify seven normal/empty/validation/failure/concurrency/access/keyboard dimensions for each of 15 existing pages (105 requirements). Preserve all original assets and page keys. Record exact asset hashes and per-page evidence in the binding snapshot.
- [ ] Produce and inspect corrected full-size individual normal and exception images in W1–W4 order. Multi-panel concepts and shared-state boards do not close this gate.
- [ ] After actual implementation, execute the 22 planned FLOW cases plus keyboard/contrast/zoom/current-scope/session and race/retry proofs. No runtime result is claimed here.

Document review is complete for this bounded slice; all 15 design-ready catalogue boxes remain open. No new image generation, implementation, package installation, SQL, migration, hosted action, commit or push was performed.

## Monorepo and database execution planning — 1 December 2026

- [x] Prepare the [execution plan](foundation-execution-plan.md) with concrete file/package ownership, P2–P8 dependencies, local full-database construction, separate hosted handoff, command/CI responsibilities, EP01–EP13 proof and explicit stop conditions.
- [x] Compare Jayantgoyal workspace/manifests/tooling/database-script organisation read-only. This planning checkpoint originally selected Supabase SQL history; DEC-025 subsequently supersedes it with Drizzle ownership at Jayant's instruction. No reference schema, credentials or overrides are copied.
- [x] Remove the false dependency that all screen images must finish before monorepo/database setup. Corresponding corrected visual packets remain a UI gate.
- [ ] Execute P2.1 after implementation is authorised. No package installation, workspace/app files, SQL, local services, hosted project access or migrations were performed while creating this plan.

This section records planning completion only. P2–P8 implementation boxes remain open; no arbitrary percentage or completion date is asserted.

Execution-plan static verification: all referenced P2–P8 task IDs resolve in this queue; EP01–EP13 are present; current specification remains 438 tables across 28 schemas. Manual and execution contract validators passed; documentation checked 391 Markdown files / 14,638 local links with zero errors, and `git diff --check` passed. No root runtime manifests, lockfile or application migration directory were created. These results verify plan consistency only.

## Runtime foundation checkpoint — 1 December 2026

Standing authorisation confirmed privately without printing credential values. Application hosting/pilot remains deferred; existing records must be preserved. No hosted connection or mutation performed.

- P2.1 complete: exact Node 26.13.1 / pnpm 12.23.0, strict peers/engines, one lockfile; initial and frozen installs passed. Explicit pinned Vite peer added rather than weakening checks.
- P2.2/P2.3 in progress: first app plus contracts/values and consumed TS/ESLint packages exist. Local boundary/type/lint/unit/build and HTTP liveness checks passed; CI is defined but not run remotely. More adapters and their boundaries remain.
- P2.4–P2.6 open: actual server configuration/adapters, component-library form/table proof and navigation/access integration are not complete.
- P3.1 preflight in progress: pinned CLI config and isolated local stack started; actual PostgreSQL 17.12/image digest recorded. No application SQL, mappings, restricted-role/guard/RLS/replay proof or hosted apply yet.
- Three initial unit tests passed, four forbidden architecture examples rejected, production dependency audit reports zero vulnerabilities. These are bounded foundation results, not patient-flow or whole-platform readiness.

[Local commands, actual versions and proof limitations](../engineering/README.md) own repeatable engineering details. Next: complete local-target/configuration and database adapter foundations, then D10–D60 whole-schema migrations and native access/invariant tests. Do not mark P3 complete from container startup.

## Shared ownership and reuse checkpoint — 1 December 2026

Jayant confirmed reusable files/components/contracts should have one shared package owner. Implemented the [extraction and enforcement contract](../architecture/toolchain/repository-and-tasks.md#shared-ownership-and-extraction-rule-1-december-2026), consumed shared shadcn Button/Card/tokens, focused public contract/value exports, central consumed pnpm catalogue and AST-based import/export/cycle/client-graph checks with adversarial filesystem fixtures. Local database tooling now consumes one server-only adapter and a tested canonical local-target validator.

P2.2/P2.3 advance with these actual boundaries; P2.4/P3.1 advance only as the actual local inspection result is verified. P2.5 form/table proof and P2.6 operational sidebar are still open. No new application tables or hosted migrations are claimed. Hosting/pilot remains deferred.

Shared-checkpoint proof: seven workspaces / 22 modules, 24 catalogue entries, ten unit tests, type/lint/build/contracts/docs checks passed. `pnpm db:inspect-local` verified disposable-local PostgreSQL 17.12 in a read-only transaction through the shared Drizzle/postgres.js adapter. No application SQL migration or hosted operation occurred. Next database task: canonical D10–D60 construction/mapping and native protections, not feature activation from a successful connection.

## Drizzle migration ownership and structural proof — 1 December 2026

Jayant explicitly selected the Drizzle approach used by the personal reference. [DEC-025](../decisions/025-drizzle-migration-ownership.md) supersedes the earlier Supabase SQL-history decision. One active Drizzle journal/ledger now generates/applies application changes; original local SQL/history is frozen provenance, not another queue.

- [x] P3 structural increment D10–D30: 438 tables / 28 schemas / 12,189 columns / 4,601 indexes / 4,934 concrete FKs / 7,170 native checks / 438 PKs, with matching maintained Drizzle definitions. No positive application policy enabled.
- [x] Preserve and adopt existing local structure without rebuilding data; verify exact legacy history/catalogue first. Apply the next custom migration through Drizzle; a second apply is a no-op.
- [x] Fresh local Drizzle replay matches the full structural catalogue fingerprint; actual assumed-role denial, invalid value/FK and rollback-only RLS tests pass. [Proof](../architecture/database/platform/local-structure-verification.json).
- [ ] Complete D40/D50 common and business protections, attributable real actor bootstrap, public numbering and positive clinic/grant tests. The pending declaration report includes repeated shared patterns; it is not a count of independent working features.
- [ ] Only after the remaining proofs: actual hosted inspection/apply/verification under the same Drizzle history. No hosted project was connected or changed during cutover.

P3 as a whole remains in progress; structural counts do not complete all acceptance tasks. No live records, submissions, payments or deployment.

Drizzle cutover final verification: 15 unit tests, catalogue/boundary/type/lint/build/document/contract checks, offline maintained-schema checkpoint and immutable-file checks passed. Local history has two Drizzle entries with zero pending; repeated apply changed nothing. Fresh Drizzle replay and physical rejection/RLS probes passed with the same full structural fingerprint. Actual read-only exact-value round trips passed. Production dependency audit reported zero known vulnerabilities. This completes migration ownership/structural verification, not common/business guards, bootstrap, positive access or hosted readiness.

## Hosted structural apply checkpoint — 1 December 2026

Jayant explicitly requested hosted apply. Project `gdmihoalijembbbngkux` / Rikuj was verified through the saved direct connection and the authenticated CLI account. The connector account does not list this project and was not used for mutations. The empty target had no Rikuj schemas/roles/history, Auth users or stored objects. The first transactional attempt hit SQLSTATE `53200` and rolled back completely; rollback was verified before recovery. Only `max_locks_per_transaction` changed from 64 to 256, preserving other overrides, with the empty project restarted and the live value verified. No plan upgrade/reset occurred.

The same reviewed `0000_platform_baseline.sql` and `0001_operator_role_test_memberships.sql` then applied through the shared Drizzle runner from an isolated hash-verified copy. History changed from 0 applied / 2 pending to 2 applied / 0 pending. The hosted structural fingerprint equals the fresh local replay: 438 tables, 28 schemas, 12,189 columns, 4,601 non-PK indexes, 4,934 FKs, 7,170 native checks and 438 PKs. All application tables have ENABLE/FORCE RLS and restricted owners; no application write grants or policies were enabled. Three actual assumed-role reads were denied. Provider-object metadata and zero Auth-user/storage-object counts were preserved.

Proof: [hosted structure/history](../architecture/database/platform/hosted-structure-verification.json), [configuration operation](../architecture/database/platform/hosted-config-operation.json), [advisor check](../architecture/database/platform/hosted-advisors-verification.json), [operator controls](../decisions/025-drizzle-migration-ownership.md#hosted-operator-controls). P3.9/P3.11 remain open for the remaining tier/API-exposure and runtime/access review; this checkpoint is structural/default-deny proof, not positive access, real actor setup or production readiness. Continue common audit/public-number allocation, bootstrap and scoped positive access locally before enabling writes. Application hosting remains deferred.

Hosted security advisors completed successfully: zero warning/error findings; 438 informational `rls_enabled_no_policy` entries match the deliberately disabled application tables. These do not justify adding permissive policies before scoped access is implemented.

## Common ID and audit increment — 1 December 2026

- [x] Shared trusted UUIDv7 generation, no caller time/random/options or UUIDv4 fallback.
- [x] Native audit stamps, immutable ID/creation/numbering/revision inputs, no-op handling, non-decreasing time and attributable operation context across all 438 tables.
- [x] Atomic registered public numbering, exact large integers/width growth/exhaustion, stable allocation order, counter creation race, rollback, namespace freeze/retirement.
- [x] Shared durable idempotent local-effect primitive and duplicate/changed-input/failure-retry proof.
- [x] 30 local DB cases, 19 unit tests, complete Drizzle replay and structural/native mechanism parity.
- [ ] Real first-actor/verified Auth commissioning, remaining finite bootstrap numbering and exact setup effects. No fake hosted administrator was created.
- [ ] Positive business/facility/field policies, append-only domain rules, typed root/code-family/effect/financial guards, actual patient commands and workload proof.

The counter NULL refinement fixes global SYS numbering without inventing a business root. Internal API bindings were reviewed: counter scope is derived server-side, with no new browser field or relaxed business requiredness. Current implementation/proof belongs to the [audit runtime checkpoint](../platform/data/audit-write-contract.md#runtime-checkpoint-1-december-2026); this does not mark all of P3 complete. Hosting remains deferred.

Hosted common-layer rollout completed on 1 December: migrations `0002_global_identifier_counters`, `0003_common_record_guards`, `0004_deferred_operation_context` and `0005_allocated_public_number_guard` applied through the locked Drizzle history. All six migrations are recorded with zero pending. [Hosted proof](../architecture/database/platform/hosted-structure-verification.json) matches both local structural and native-mechanism hashes, with 1,752 guard triggers, six invoker functions, forced RLS, no unexpected role/table access and three actual assumed-role denials. Provider/Auth/storage state was preserved. No actual actor, first administrator, business seed or operational write access was created. Application hosting stays deferred.

## Local UI shell checkpoint — 1 December 2026

P2.6 metadata/presentation is implemented: 39 centrally registered workspace routes, nested sidebar, organisation/facility selectors, catalogue capability display requirements and thin organised pages. My Day is an illustrative local view; 38 destinations are Coming soon. The earlier generic dashboard was replaced with the saved board’s summary/timeline/utility composition. [Engineering proof and limits](../engineering/README.md#local-staff-shell-and-approved-my-day--1-december-2026), [visual comparison](../../design-qa.md). P2.6 remains open for actual authenticated scope integration; client visibility is not permission enforcement. P2.5 form/table, real administrator bootstrap, field access and protected business flows remain open. No hosting or database changes in this UI increment.

### UI-first scope correction — 1 December 2026

Jayant requested fake login and fake data to settle the UI first. Local demo profile selection/logout/session retention now work; this supersedes the earlier noninteractive login gate. No true Auth/RBAC/ABAC/server capability is enabled. All three display profiles currently have the same preview navigation; real role differences remain pending. My Day remains the first visual-review surface; other agreed destinations remain Coming soon. [Current demo instructions and browser evidence](../engineering/README.md#ui-first-demo-login--1-december-2026).

### One-screen-at-a-time visual correction — login

Current login now follows the gallery’s final refined entry image rather than the invented split composition. [Comparison evidence](../engineering/evidence/shell/login-comparison.png), [visual review](../../design-qa.md). Fake sign-in retained with reserved-domain fixture credentials. This increment stops at login for Jayant’s side-by-side review; MFA, recovery, context and other module screens are not marked implemented.

### Next entry screen implemented — working context

`/context` now follows login with the final refined organisation/site composition and a working local selection handoff to My Day. Selection is shared with sidebar controls and retained on refresh; changed organisation cannot carry the previous organisation’s site. [Side-by-side image](../engineering/evidence/shell/context-comparison.png), [engineering proof](../engineering/README.md#working-context-ui--1-december-2026). Local UI fixtures only; real access and grants remain pending. Current sequence advances one screen at a time with built/source comparison; no new operational module is claimed.

### Default login context selected and implemented locally

Jayant selected a per-user primary organisation/clinic instead of mandatory choice on every login. Local login now opens My Day using that primary. Temporary sidebar switches remain separate; explicit account-menu action saves the default. Existing context page is retained only for unavailable/unresolved defaults and direct access, not part of the routine entry sequence. [Implementation/evidence](../engineering/README.md#primary-clinic-login--1-december-2026). Real database preferences/current grants remain future work; no migrations or hosted writes.

### Sidebar account placement and simpler primary context

User requested the account control in the left sidebar, using personal `jayantgoyal` as reference, and deferred default-clinic menu/preferences. Shared sidebar footer menu implemented; top-right account removed; assigned primary login retained. [Current proof](../engineering/README.md#sidebar-user-menu-and-deferred-default-controls--1-december-2026). This supersedes editable default preference behaviour in the previous checkpoint.

## Saved stopping point — 1 December 2026

Jayant requested committing and pushing all current Rikuj work directly to personal `main`, then stopping until a later continuation. No PR or application hosting.

Current UI: accepted centred login with fake credentials; login opens assigned primary clinic directly. User-editable defaults are deferred and removed. User menu is in the bottom-left sidebar, opens upward, has no repeated role line and fits within sidebar bounds. Opening the user menu from collapsed desktop mode expands the sidebar. Latest evidence: [fitted menu](../engineering/evidence/shell/sidebar-user-menu-fitted.jpg), [login comparison](../engineering/evidence/shell/login-comparison.png). Normal UI contains no demo/test/fake badges.

The organisation/site context page remains a fallback, not a mandatory login step. My Day is illustrative; operational module pages mostly remain Coming soon. Do not claim fake login or sidebar visibility is real Auth/permissions. Real bootstrap/access/business commands and database-backed preferences remain pending. Hosting is deferred.

Database checkpoint: existing 438-table / 28-schema structural foundation and common ID/audit migrations/proofs are retained. This save operation does not apply migrations or change hosted services. Continue from the latest user-selected UI screen and saved images when Jayant returns; do not restart an autonomous research or implementation loop while paused. Private credentials, local environment files, dependencies and build output are excluded from Git.
