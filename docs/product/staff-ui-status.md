# Staff UI Completion And Remaining Work

Current shared-presentation refinements: [217](../engineering/evidence/ui-rebuild/top-bar-217/README.md) centralises headings/actions; [218](../engineering/evidence/ui-rebuild/sidebar-search-218/README.md) adds whole-card selection, sidebar keyboard search and one detail Actions menu; [219](../engineering/evidence/ui-rebuild/sidebar-labels-219/README.md) adds concise single-line sidebar labels. [220](../engineering/evidence/ui-rebuild/sidebar-convention-220/README.md) standardises all sidebar conjunctions to &. [221](../engineering/evidence/ui-rebuild/action-menus-221/README.md) standardises action icons and direct reference copying. [222](../engineering/evidence/ui-rebuild/cursors-222/README.md) standardises interactive cursors. Later refinements supersede corresponding earlier screenshots. API/database/authentication/hosting remain deferred.



Owner: Codex. Reconciled16December2026 against current local source, the original190-destination catalogue and saved command/browser evidence. This is the single current status owner; older dated execution notes are historical.

## Scope And Percentage

**30 completed / 0 partial / 0 pending acceptance packages: 100% of the current fake-data staff-UI acceptance phase.** These are the original30equal local staff-UI acceptance packages; this is not a whole-platform or production-readiness percentage. No partial credit or page-count weighting.

All161staff/conditional catalogue destinations are accounted for;29patient/helper/partner/company/public destinations remain deferred. [Current catalogue proof](../engineering/evidence/ui-rebuild/connected-regression-216/catalogue-final.json) verifies190unique original concepts,666central/mounted patterns and0missing concepts/mounts. The666patterns include detail/history/legacy routes and are not666independent workflows. Original broad Partial catalogue labels also include future policy/integration; they are not a UI completion denominator.

The [original-key/package reconciliation](../engineering/evidence/ui-rebuild/catalogue-review-187/reconciliation-2026-12-09.json) and [page catalogue](../applications/web-design-coverage.md#actual-coverage) preserve exact owners. No second runtime registry or renamed denominator was introduced.

## Completed Local Foundations And Workflows

Completed means meaningful fictional browser-local interaction with explicit limits and source/history preservation. It does not mean a certified clinical, legal, financial or server-security engine.

| ID | Completed scope | Current source | Saved evidence |
| --- | --- | --- | --- |
| C01 | **Shared monorepo and UI ownership.** Explicit shared exports, dependency boundaries, shadcn primitives and reusable page/form/table owners. | [Owner](../../packages/web/ui/src/components/data-table.tsx) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C02 | **Application shell and sidebar.** Resizable/collapsible sidebar, bottom-left account menu, customer/clinic context, desktop/narrow shell. | [Owner](../../apps/care/web/src/features/workspace/workspace-shell.tsx) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C03 | **Central navigation and record context.** Typed page routes/titles, contextual record navigation, readable links, legacy routing and page search. | [Owner](../../tests/unit/staff-catalogue-coverage.test.ts) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C04 | **Fake entry and connected review dataset.** Fake profiles, primary context entry, non-destructive local dataset and scoped read presentation. | [Owner](../../apps/care/web/src/features/review-data) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C05 | **Shared list/form interactions.** Search/filter sheet, sort/group/columns, personal views, paging/density and dirty/error/conflict patterns; exceptions audited under R01/G03. | [Owner](../../packages/web/ui/src/components/data-table.tsx) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C06 | **Reference directories.** Facility/professional/service/test/product/payer/partner/classification list, contextual detail, capture/edit and history. | [Owner](../../apps/care/web/src/features/directories) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C07 | **Facility, sessions and tariff drafts.** Offerings, effective sessions/capacity, close/reopen and immutable supplied-price draft versions. No operational price publication. | [Owner](../../apps/care/web/src/features/setup) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C08 | **Patient registration and contextual record.** Search/register/edit, people/contact purpose, issuer-scoped references, funding source and same-patient context pages. | [Owner](../../apps/care/web/src/features/patients) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C09 | **Appointments, walk-ins and arrival.** Request versus confirmed arrangement; book/reschedule/cancel; independent arrival and routing; same-patient clinical handoff. | [Owner](../../apps/care/web/src/features/scheduling) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C10 | **Clinical notes and signing.** Assigned-doctor draft, local save/reload, explicit review/sign and separate reasoned addendum with retained history. | [Owner](../../apps/care/web/src/features/clinical/consultation-editor.tsx) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C11 | **Structured clinical history.** Manual observation/assessment versions, allergy/medicine statements, fixed source-review snapshots, exact historical links and patient/stay history. | [Owner](../../apps/care/web/src/features/clinical/assessment-editor.tsx) | [Proof and limits](../engineering/evidence/ui-rebuild/clinical-assessments-206/README.md) |
| C12 | **Plans, actual work and prescriptions.** Immutable plan revisions and named replacement, separately captured performed/partial/nonperformed work and manually issued instruction versions. | [Owner](../../apps/care/web/src/features/clinical) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C13 | **Documents and participant conversations.** Local upload/integrity-checked download, patient-context document views, attached requests, replies, closure/reopening and source links. | [Owner](../../apps/care/web/src/features/documents) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C14 | **Laboratory/imaging source chain and clinical handoff.** Intake/items/specimens, source work/report versions and separate source verification/issue; exact native report receipt and later clinical review. No analytical or PACS engine. | [Owner](../../apps/care/web/src/features/laboratory) | [Proof and limits](../engineering/evidence/ui-rebuild/laboratory-clinical-193/README.md) |
| C15 | **Pharmacy, stock and purchasing source chain.** Issued-prescription preparation/handover, independent returns, stock source movements/counts/holds and exact order/delivery/acceptance versions. No dispensing entitlement or stock posting policy. | [Owner](../../apps/care/web/src/features/pharmacy) | [Proof and limits](../engineering/evidence/ui-rebuild/audit-177/resume-2026-12-07/README.md) |
| C16 | **Hospital stay source chain.** Recommendation/admission, allocation versus occupancy/movement, nursing receipt/care, medicines, versioned summary versus departure and bed-turnover source accounts. No shift-assignment engine. | [Owner](../../apps/care/web/src/features/hospital) | [Proof and limits](../engineering/evidence/ui-rebuild/stay-clinical-207/README.md) |
| C17 | **Finance draft and source-record foundation.** Estimate/charge/bill-review snapshots, funding/claim reports, receipt/refund/payable/settlement/period evidence and separate supplied balances. No invoice issue or ledger execution. | [Owner](../../apps/care/web/src/features/finance) | [Proof and limits](../engineering/evidence/ui-rebuild/financial-drafts-191/README.md) |
| C18 | **People and support source records.** Person/engagement/responsibility/attendance/pay-input distinctions; facilities, equipment, linen/waste/sterile/dietary records and restricted incidents/grievances. No payroll or safety certification. | [Owner](../../apps/care/web/src/features/support) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |
| C19 | **Home-service source chain.** Intake/accepted scope/arrangement/allocation, own field work, named handover acceptance and equipment custody/source history. No offline/location/commercial engine. | [Owner](../../apps/care/web/src/features/home-services) | [Proof and limits](../engineering/evidence/ui-rebuild/home-work-185/README.md) |
| C20 | **Administrative configuration presentation.** Template/option definitions, connection metadata/exceptions, scoped fictional access view, recorded changes and stewardship source requests. No actual grant/credential/provider action. | [Owner](../../apps/care/web/src/features/configuration) | [Proof and limits](../engineering/evidence/ui-rebuild/README.md) |

<a id="partial--finish-these-existing-ui-workflows"></a>
<a id="pending--final-phase-gates"></a>

## Final Acceptance Packages

| ID | Status | Scope and evidence |
| --- | --- | --- |
| R01 | Completed | [Exact decimal receipt sorting/current unknowns/footer](../engineering/evidence/ui-rebuild/finance-table-209/README.md). |
| R02 | Completed | [Sharing/correction selection, scoped readable document choices and current source boundaries](../engineering/evidence/ui-rebuild/document-choices-210/README.md). Actual disclosure remains deferred. |
| R03 | Completed | [Lead→named receiver→My Work→same source, independent work families](../engineering/evidence/ui-rebuild/team-work-review-211/README.md). General allocation/cover policy remains deferred. |
| R04 | Completed | [Defined dashboard/report source populations, snapshots, freshness, dates, cohort links and saved views](../engineering/evidence/ui-rebuild/report-review-212/README.md). Unsupported metrics/exports remain deferred. |
| R05 | Completed | [All seven conditional source families and verified narrow layouts](../engineering/evidence/ui-rebuild/specialist-review-213/README.md). No clinical/legal certification inferred. |
| R06 | Completed | [Shared-family state reconciliation](../engineering/evidence/ui-rebuild/connected-regression-216/README.md#r06-shared-family-state-reconciliation), [stale editing/exact source versions](../engineering/evidence/ui-rebuild/cross-module-states-215/README.md), repaired vacancy labels and current shared save/error feedback. |
| G01 | Completed | [Final752tests/141files, type contracts, shared/app lint/types, architecture, pins and complete optimized build](../engineering/evidence/ui-rebuild/connected-regression-216/final-validation-2026-12-16.log); actual final built singular/plural/footer and feedback checks in216. |
| G02 | Completed | [Connected clinic/hospital, role/site, documents/bytes, receipt/review/My Work, finance-source, home-service and restricted-support regression](../engineering/evidence/ui-rebuild/connected-regression-216/README.md). [83-owner reload/retry proof](../engineering/evidence/ui-rebuild/connected-regression-216/reload-final.json) is explicitly isolated command/storage evidence, not a browser/server concurrency claim. |
| G03 | Completed | [Practical shared keyboard/focus/narrow review](../engineering/evidence/ui-rebuild/cross-module-states-215/README.md#shared-keyboard-focus-and-narrow-review--g03), retained unchanged-family proofs and final216screenshots. Not formal accessibility certification. |
| G04 | Completed | [Final acceptance/recovery receipt](../engineering/evidence/ui-rebuild/connected-regression-216/acceptance-final.json), documented source/build limits, source/database preservation and local recovery refs; no push/hosting. |

<a id="time-left-and-execution-order"></a>

## Remaining Work In This Phase

**No acceptance work remains in this UI phase.** All30original packages are accepted, with dated proof. A new witnessed regression reopens its owning package. The deferred product phases below need their own execution scope and estimates; they are not silently started by this handoff.

<a id="outside-this-ui-estimate--still-needed-for-a-real-product"></a>

## Deferred Product Work

| Later phase | Actual remaining scope |
| --- | --- |
| Database/API integration | Existing Drizzle/Supabase structural foundations do not connect this browser-local UI to durable domain APIs, transactions, server pagination/concurrency or durable file storage. Hosted state was not inspected or changed in this phase. |
| Real authentication, SSO and RBAC/ABAC | Replace fake entry/visibility with actual sessions, grants, field/action enforcement, account bootstrap and server audit. Fake profile switching is not security certification. |
| Operational clinical/financial policy | Ward/shift duty/cover, clinical/signatory/dispensing authority, actual invoice/tax/numbering, ledger posting/refund/close and specialist rules need their own decisions and proofs. Source accounts are not automatic authority or performance. |
| External systems, automation and AI | Real lab/PACS/instrument/payer/bank/partner connections, transcription/extraction and automated actions remain deferred. |
| Other applications/audiences |29patient/helper/partner/company/public catalogue destinations and native iOS/Android remain deferred. |
| QA/work rounds and hosting | QA/work-round design remains deferred. Production hosting/security, monitoring, backups/restores and release operations require their own later scope. |

There is no defensible whole-platform completion percentage or launch date from this UI acceptance score. These later phases are not hidden inside the UI estimate or represented as completed.

## Current Git And Verification State

The221–229action-menu/icon/cursor, [application-wide filter indicators](../engineering/evidence/ui-rebuild/all-filter-indicators-229/README.md), [unified active card filters](../engineering/evidence/ui-rebuild/active-card-filters-228/README.md), [shared control sizing and sidebar Search](../engineering/evidence/ui-rebuild/control-sizing-227/README.md), [pinned filter-sheet actions and label hierarchy](../engineering/evidence/ui-rebuild/sheet-actions-226/README.md), [compact table options and distinct filter sections](../engineering/evidence/ui-rebuild/table-options-225/README.md), [shared table control](../engineering/evidence/ui-rebuild/table-controls-224/README.md) and [nested patient navigation](../engineering/evidence/ui-rebuild/nested-record-navigation-223/README.md) refinements are included in the next direct-main checkpoint after2ae1c28, as explicitly requested on16December. Historical local/unpushed statements in individual evidence owners describe their pre-save observation state. The latest224validation passed756tests/141files, lint, architecture boundaries and the complete optimized build/TypeScript; browser checks cover filtering, explicit routes, legacy clinical links, keyboard and narrow/collapsed sidebars. Later225–229changes have dated current-source browser, wiring/reset-baseline, formatting, documentation and architecture receipts; no new full suite or optimized build is claimed after224. Earlier dated proof remains linked above.

The16December direct-main delivery checkpoint includes209–220source changes, tests, screenshots and verification receipts. [Main commit history](https://github.com/goyal1510/rikuj/commits/main) identifies the saved revision; a10c0cc was the prior baseline. Captured UI Markdown/terminal logs have trailing whitespace and redundant final blank lines normalised for version control; binary fixtures, downloaded-text fixture bytes and JSON receipts are unchanged. Validation boundaries remain explicit:753tests/141files passed at219; the final220conjunction change passed44targeted tests/3files and a complete optimized build. Documentation/link and source-fingerprint checks pass. Earlier interruptions remain recorded and are superseded only by their witnessed successful reruns.

The [216evidence owner](../engineering/evidence/ui-rebuild/connected-regression-216/README.md) and217–220receipts remain dated proof. Local refs `refs/checkpoints/staff-ui-acceptance-2026-12-16` and `refs/checkpoints/staff-ui-complete-2026-12-16` preserve the earlier216acceptance; they do not include later refinements. The prior no-push/no-main-mutation statements describe those earlier increments. Jayant subsequently explicitly requested committing and pushing all local work directly to main, without a PR. No database/API, migration or hosting operation is included in this delivery.

Local review: http://127.0.0.1:3191/my-day . Fake context and filters remain user-controlled; temporary verification viewport overrides were restored. Existing pending example work is retained for review; software acceptance does not complete those clinical/operating records.

## Next Foundation Contract — 17 December 2026

[Server queries, database-controlled configuration and opaque URL state](../architecture/execution/server-view-contract.md) are now documented under DEC-026 with a [proposed physical delta](../architecture/database/platform/server-view-gap-review.md). This does not change the accepted fake-data UI score or imply durable backend completion. Application/Drizzle/database files were not changed by this documentation task; actual integration and SV01–SV20 execution remain pending.

## Continuation Handoff — 24 December 2026

See [continuation-handoff-2026-12-24.md](continuation-handoff-2026-12-24.md) for the consolidated resume snapshot: completed fake-data UI baseline, 4 fake logins/roles/data flows, open 21 December question, `DEC-026` roadmap, and deferred product work.
