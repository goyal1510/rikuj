# Rikuj documentation

## Current UI Status — Accepted16December2026

[Current completion and deferrals](product/staff-ui-status.md):**30completed/0partial/0pending—100%of this fake-data staff-UI acceptance phase**. All161staffdestinations have owners;29other audiences remain deferred. [216evidence](engineering/evidence/ui-rebuild/connected-regression-216/README.md) and [final receipt](engineering/evidence/ui-rebuild/connected-regression-216/acceptance-final.json) record752tests, complete optimized build, connected workflow/state/access checks and preserved local recovery.

The16December direct-main delivery checkpoint includes209–220UI refinements, tests and evidence; see the current status owner and Git history for the saved revision. Database/API integration, real auth/grants, operational policy/engines, external systems/AI, other apps/native, QA/work rounds and hosting remain deferred. This is not whole-platform or production completion. Historical notes below do not override the current owner.

**Direct-Main Save — 8 December 2026:** Jayant requested saving all current local work directly to `main`. This includes Team Work and the in-progress follow-up handover slice: proposal, named receiver acceptance/decline, lead withdrawal, stale-revision protection and My Work links. The later [handover browser review](engineering/evidence/ui-rebuild/handover-183/README.md) verifies acceptance/decline and fixes narrow header crowding; broader allocation/temporary-cover behaviour remains pending. This save does not certify those workflows as finished. Database/API integration and further hosting work remain deferred.

The full fictional staff-web goal is active again after the direct-main save. [Team Work](engineering/evidence/ui-rebuild/team-work-182/README.md) now has a connected lead workload view, scoped filters and same-record My Work/source actions with final unit/build/browser proof. Allocation/cover behaviour remains open. The23-row audit is a bounded earlier milestone, not complete platform certification. Database/API integration, real authentication, migrations, hosting and pushing remain deferred.

## Earlier Saved State — 7 December 2026

The fake-data staff web UI is implemented through expansion 176 with the later connected review dataset. Audit 177 has resumed locally: 23/23 bounded executable checks have dated evidence; wider coverage review is paused at Jayant’s request. See the [implemented scope, remaining audit checks and finish line](engineering/evidence/ui-rebuild/audit-177/README.md). Real authentication, database/API integration and hosting remain deferred. Earlier phase descriptions below retain their historical scope.

Local development now defaults to Webpack with a portable bounded-heap launcher after a short route/rebuild comparison; [measurements and limitations](engineering/evidence/ui-rebuild/audit-177/resume-2026-12-07/README.md#local-development-compiler-comparison--expansion181) retain the earlier high-memory observation. Production builds and database/API deferrals are unchanged. The implementation goal is paused; the requested direct-main save preserves the unfinished Team Work table preparation without claiming a Team Work page.


**Working stage, 1 December 2026:** researched knowledge is organised; P1.1–P1.5 contracts are documented, including the first-slice table-by-table database specification. The [whole-platform physical v1](architecture/database/platform/README.md) now documents 438 table definitions and the resolved shared architecture contracts. P1.W2 and P1.6–P1.9 are documented: [whole-platform execution contracts](architecture/execution/README.md) and [toolchain pins](architecture/toolchain/README.md). P2 implementation has started under confirmed authorisation: a runnable workspace now installs/builds and P3 local Supabase preflight is running. See [local engineering](engineering/README.md) for witnessed proof and remaining gaps. The structural baseline now replays through Drizzle locally; the same structural baseline now replays on hosted Rikuj with forced RLS/default-deny access; the common ID/audit layer now has local behaviour proof and hosted parity, while real bootstrap, domain protections and positive access remain pending. See the [hosted receipt](architecture/database/platform/hosted-structure-verification.json). See the [platform coverage matrix](architecture/database/coverage/README.md) and [revised build order](architecture/database/platform-build-order.md). The active work queue is the [implementation checklist](product/implementation-checklist.md). Source-specific examples, candidate pages and logical dictionaries remain evidence/proposals, not finished software or a complete physical hospital database.

**Current UI execution, 2 December 2026:** the U2–U6foundation milestone is delivered; continuous remaining staff-web UI expansion is now active. The new regular app has a resizable/collapsible nested sidebar, organisation/clinic context, scoped patient directory and registration/detail/edit. See the [active checklist](product/implementation-checklist.md) and [witnessed local proof](engineering/evidence/ui-rebuild/README.md#autonomous-local-ui-goal--2-december-2026). The same-patient clinic and bounded hospital journeys now have local browser proof, with full catalogue coverage/integration mapping. Real authentication, database/API integration and hosting remain deferred.

## Read by purpose

| Your question | Start here | Then follow |
| --- | --- | --- |
| What are we building, and what happens next? | [Direction](product/direction.md) | [Checklist](product/implementation-checklist.md), [decisions](decisions/README.md) |
| How does a clinic or hospital actually operate? | [Journey index](journeys/README.md) | [Small clinic and hospital review](journeys/practical-review-one-small-clinic-and-one-hospital.md) |
| What entities, fields and relationships do we understand? | [Domain index](domains/README.md) | Domain workflow/model, [clinical dictionary](domains/clinical-care/dictionary/README.md), foundation dictionaries |
| Which applications/pages/actions might we need? | [Application index](applications/README.md) | [Business comparison](applications/business-comparison.md), [web design/state checklist](applications/web-design-coverage.md), page catalogue, action mappings |
| Who may see, change, approve or share? | [Platform index](platform/README.md) | [Hybrid access](platform/access/hybrid-access-model.md), field profiles and approver contracts |
| How should code and database work fit together? | [Architecture index](architecture/README.md) | Repository proposal, foundation contracts and pending decisions |
| What backs a statement, and what is uncertain? | [Research index](research/README.md) | Source register, exact domain trace and source limitations |
| How do we maintain these docs? | [Documentation contract](handbook/documentation.md) | [Patient-registration trace example](handbook/patient-registration-trace.md) |

## Current knowledge and its limits

The six common areas cover organisation/setup; registration/appointments; OPD care; hospital stay/discharge; funding/payments; and support/management. Specialist and independently operated lab, pharmacy and home-care branches remain visible. This is sufficient to begin a bounded implementation slice, not proof of every specialty, local policy or facility variant.

The logical clinical dictionary contains 68 definitions; the additional foundation dictionaries contain 54 definitions. Those are proposed record/association definitions, **not 122 approved physical tables**. A field dictionary does not settle tenancy, constraints, indexes, real delegates, API contracts or migration behaviour. AI research remains untested task hypotheses; it is not a prerequisite for the basic product.

## Navigation and source ownership

[Domains](domains/README.md) own healthcare facts. [Applications](applications/README.md) own page/action presentation. [Platform](platform/README.md) owns shared mechanisms. [Journeys](journeys/README.md) connect their handoffs. Indexes provide different reading paths over the same content; they do not create duplicate definitions.

The imported material includes earlier research instructions and chronological findings. Their observation dates remain meaningful; their next-step instructions are historical. The checklist and decision register take precedence for new work. Staff feedback remains later, after a usable local product exists; unavailable online facts stay open rather than invented.

[Transfer and validation](research/transfer-report.md) documents the relocation method and checks. Nothing was removed from the source checkout. No Git push, project provisioning or hosted database operation is part of this increment.

## Selected first-slice contracts

- [Initial application and login boundaries](applications/initial-application-boundaries.md).
- [Operating organisation, patient registration and record scope](domains/organisation/operating-context-and-scope.md).
- [Initial duties, access evaluation and bootstrap](platform/access/initial-enforcement-contract.md).
- [One hosted Supabase project for development and production](architecture/environment-policy.md).

These are design contracts, not a running application, created project or implemented security controls.

## Public identifier baseline

[Finalised readable public IDs](platform/data/public-identifiers.md), such as `RVP-PAT-00000001`, use an immutable issuer/type namespace and an expandable sequence. This is the visible Rikuj reference; no second universal business identifier is added. The [UUIDv7 generator](platform/data/uuid-generation-contract.md), [audit writes](platform/data/audit-write-contract.md) and [bootstrap](platform/access/initial-bootstrap-contract.md) now complete P1.4 as design; actual installation/DDL/enforcement and tests remain future phases.

## Current whole-platform physical specification

[Platform v1](architecture/database/platform/README.md) · [Shared contracts](architecture/database/platform/shared-contracts.md) · [50-workstream promotion](architecture/database/platform/coverage-status.md) · [Current build order](architecture/database/platform/build-order.md). Exact typed fields/conditionality, concrete FKs, named guards/constraints and ordered indexes are documented. Static checks are not actual database or clinical/legal proof.

## Historical first physical database specification

[Specification home](architecture/database/README.md) provides the selected 75 tables in nine private schemas for the first integration slice, plus their logical mapping, fields, constraints/guards, indexes and [planned migration groups](architecture/database/migration-order.md). This is not the entire hospital database or an applied migration. [Structural proof](architecture/database/validation.json) is static documentation validation only.

## Current execution and toolchain contracts

[Command/API and transaction contracts](architecture/execution/README.md) · [File lifecycle/broker](architecture/execution/file-contract.md) · [Value/time/options](architecture/execution/value-contract.md) · [Exact toolchain evidence](architecture/toolchain/README.md) · [Repository/ports/tasks](architecture/toolchain/repository-and-tasks.md) · [Verification plan](architecture/execution/verification.md). Documentation checks pass independently of future install/runtime tests.

## Current first-flow refinement

[Manual-flow contracts](architecture/execution/manual-flow-contract.md) resolve nine design gaps behind the saved web direction; optional AI remains deferred. The [active checklist](product/implementation-checklist.md) distinguishes these static contracts from pending visual review, implementation and runtime proof.

[Monorepo and database execution plan](product/foundation-execution-plan.md) expands the active checklist with concrete file paths, local full-schema construction, Drizzle/migration ownership, permissions, CI and hosted handoff. Corrected screen images do not block the monorepo/database foundation; they gate the corresponding UI.


Current connected-flow evidence: [consultation source](engineering/evidence/ui-rebuild/consultation-source-189/README.md), [attachments](engineering/evidence/ui-rebuild/consultation-documents-190/README.md) and [financial drafts/optimized validation](engineering/evidence/ui-rebuild/financial-drafts-191/README.md). Latest full suite:691tests; the explicit Webpack build and bounded optimized smoke pass. Continue the final coverage/evidence reconciliation locally.


[Current requirement audit](engineering/evidence/ui-rebuild/catalogue-review-187/audit-192.md): 692 tests, 82-owner reload/replay preservation, current 660-pattern trace and readable hospital financial source pass. Next connecting gap: exact native laboratory report receipt into clinical investigation review. Goal active; integration/hosting deferred.


[Laboratory clinical receipt](engineering/evidence/ui-rebuild/laboratory-clinical-193/README.md) now has exact source snapshots, separate doctor review, preserved amendments,696passing tests and browser flow proof. Final breadcrumb/picker visual validation remains open because the production build yielded to office-priority work. No guard bypass or further push.


[Imaging/clinical receipt validation](engineering/evidence/ui-rebuild/imaging-clinical-194/README.md): 701 tests, typed source adapters, final lint/boundary checks and complete optimized Webpack builds pass. Browser witnesses exact original/replacement receipts and separate doctor reviews; the resumed laboratory amendment and390px shared-picker checks also pass. Broader goal remains active; no database/API integration, hosting or further push.


[Latest scoped pharmacy/hospital review](engineering/evidence/ui-rebuild/core-regression-195/autoqa-report.md):11PASS/12selected checks; final optimized rebuild interrupted by machine memory pressure. Fixed optional empty source-author label and verified both absent/known author states on the bounded local dev app. No new clinical/financial records or DB/API work; goal remains active.


[Stay Care Notes](engineering/evidence/ui-rebuild/stay-care-notes-196/README.md) fills a concrete ward-page gap: source-attributed notes, preserved corrections and readable exact history links. Local nurse/doctor/administrator and390px proof recorded. Full705tests and final targeted/type/lint checks pass; latest optimized build interrupted by system memory pressure, so production gate remains open. No database/API/hosting work or push.


[Current completed validation —197](engineering/evidence/ui-rebuild/core-regression-195/report-refresh-197.md):708tests and complete serial optimized Webpack build pass; built financial/care-source smoke also passes. Ward notes no longer falsely invalidate financial snapshots. This supersedes the current-source build-pending statements in dated195/196entries while preserving their actual interrupted results. Full staff UI goal remains active; backend/API/hosting and further pushes deferred.
