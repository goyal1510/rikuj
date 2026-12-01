# Whole-platform specification and build order — coverage checkpoint

**Current successor:** [platform v1 build order](platform/build-order.md). W0–W8 below records the completed design-expansion sequence; P1.W2 is now documented as selected structural v1, not runtime proof. No migration is authorised.

Status: revised design plan, 30 November 2026. Owner: Codex for reconciliation/specification/proof; Jayant for material business intent. No migrations, SQL, runtime or hosted commands. Hosting remains the final delivery phase.

[Coverage matrix](coverage/README.md) · [Architecture gates](platform-gaps.md) · [Active checklist](../../product/implementation-checklist.md)

## Two orders, not one giant migration

The **whole platform is planned now**. The 75-table first-slice physical baseline is retained; its M00–M80 labels describe a bounded future execution sequence, not the entire database. The remaining records below must be physically specified in dependency-aware increments. Do not generate hundreds of tables from the candidate inventory or quietly treat the later domains as completed.

Specification completion and runtime activation are separate gates. Global ownership/relationships and shared contracts are settled before initial setup. A bounded local implementation may later consume approved physical packages; that does not require enabling every rare specialty or external integration at once. No implementation is authorised by this documentation increment.

## Dependency-aware waves

| Wave | Specification scope and coverage IDs | Depends on | Owner and acceptance / proof to attach |
| --- | --- | --- | --- |
| W0 | Reconcile all coverage; resolve typed references/effects, scope, temporal/version semantics, high-volume/numbering/index budgets and finance-source authority principles. G40–G50 | Existing research/dictionaries/baseline | Codex. One agreed cross-domain link/effect contract, canonical owner for every fact, explicit current-vs-source uncertainty, counter/index workload plan and exact unresolved policy list. Update baseline metadata/chapters together only after the replacement design is reviewed. |
| W1 | Shared foundation expansion: C01–C04, C08, C28, C42–C46, C48 | W0 | Codex. Commercial scope, registration/evidence, representation/disclosure, files, domain task/workflow, terminology, financial authority and durable operation **definitions**. Define circular-reference attachment/creation rules before any writes. Notification delivery remains disabled. |
| W2 | Patient access and clinical core: C05–C07, C09–C11 | W1 | Codex. Physical dictionaries for booking/resources/queues, notes/history, findings/assessment/plans/actual work/review, prescription/order items. Prove unknown data, correction, signed version, partial fulfilment and amended-result relationships on paper. Finalise their command/access/query contracts. |
| W3 | Specialty transfer and hospital scope: C12–C18 | W1, W2 | Codex. Distinguish anatomy/course/material extensions, admission/allocation/occupancy, nursing/medicine events, emergency/day care, OT, discharge/bed readiness, maternity/death. Specialty transfer register reviewed; no universal clinical protocol or compulsory hospital module for a clinic. Sterile-set actual activation needs W4 assets/processing too. |
| W4 | Diagnostics, pharmacy, procurement/stock/equipment: C19–C26 | W1, W2 | Codex. Exact order/material/run/result/report and product/lot/unit/custody grains; partial supply, recalls, acceptance, quality evidence and report amendment. Blood/OT actual use additionally references the relevant W3 care context. Can be specified in parallel with W3 after shared edges are declared. |
| W5 | Pricing, funding and complete financial chain: C27, C29–C36 | W1, W2 | Codex. Bill/charge/responsibility, coverage/eligibility/auth/claim/query/appeal, actual money, ledger/bank/payable/receivable/close. Hospital packet activation also needs W3; pharmacy/supplier physical links need W4. Finish declarations and attach cross-wave FKs before activating those paths. Prove all totals/reversals/approval and patient-liability boundaries. |
| W6 | Independent receiving businesses, referral/transport and home care: C37–C38 | W1, W2 | Codex. Accepted work, disclosure selections, receiver-local registration, actual arrival/review, home task/session and rentals. W4 physical stock/equipment and W5 actual charge/settlement links are needed for the applicable operational paths. Sender acceptance is not recipient authority. |
| W7 | Remaining workforce/support, company commercial billing and app channels: C39–C41, C47; C02 company invoice/payment activation | W1, W2 | Codex. Roster/attendance/pay-input/exit; utilities/cleaning/linen/meal/waste; incidents/grievances; patient/helper/partner/company/public contexts. W3 stay-specific support, W4 assets/stock and W5 actual pay/company payments activate only after their dependencies. No new app per department or role. |
| W8 | Management/report execution, safe automation and evaluated AI: C49–C50 | W1, W2 | Codex. Metric definitions/event requirements are planned in W1; this wave physically specifies snapshots, aggregation, authorised drill-down, export, knowledge/run/input/evaluation/review. Each activated metric/automation depends on its own proven W3–W7 domain inputs; no claim that W2 alone enables all analytics. All AI starts untested. |

Waves are **design dependency groups**, not migrations and not a statement that every table of W1 must be insertable before W2 exists. For example C28 financial-authority structure is designed early, while its bill/coverage references are attached after their definitions. C08 coordination and domain bindings also have declared cycles. Declare empty structures first, attach concrete constraints after endpoints exist, and enable only a complete guarded dependency closure. Never use an unchecked UUID or fabricated record to break these cycles.

## Workstream promotion checklist

For each of the 50 matrix rows, Codex must prepare the following in the canonical domain/physical owners. A row is not done because its candidate names appear in the matrix.

1. **Grain and scope:** one sentence per record, business/source/issuer/patient/site and optional outside-history context; identify which facts are shared rather than duplicated. Decide proposed namespace/table names after normalisation.
2. **Field dictionary:** exact snake_case field names, types/precision, required/conditional/optional rules, six common columns, code/source units, source/event/effective/audit times, unknown handling and actual actor references. No fake zero/date/doctor/public ID to satisfy requiredness.
3. **Relationships:** every concrete FK and same-space rule, selected-authority cross-business links, version/item parentage, multiplicity/ownership, deletion/retention/hold and cyclic insertion rules. No dangling future UUID targets.
4. **Constraints:** named uniqueness/exclusion/checks; immutable versions/signatures, source reference uniqueness only in its real issuer scope, integer/rational/decimal unit conversion, amount conservation, reversal/lineage and active-period rules. No unverified universal clinical/coverage rule.
5. **Access/actions:** RBAC+ABAC+relationship evaluation, field projection, direct/API/file/search/count/export consistency, actual approver and exact effect where needed. Staff job title does not alone imply clinical or financial authority.
6. **Query/index contract:** actual queue/detail/history/report filters/sorts/grouping and stable pagination; justify each index by a bounded scoped workload and write/storage cost. Add derived aggregates only with owner, freshness and reconciliation rules.
7. **Dependency/fixture proof:** exact schema group/endpoint prerequisites; positive, denial, replay, concurrency, wrong item/version, reversal, uncertain transmission and source-unknown cases. Mark static design versus later executed proof separately.
8. **Promotion:** update physical JSON, chapters, source-field map, coverage evidence status and checks together. Reuse a canonical dictionary rather than creating a second editable field list. Keep the original baseline state visible until replacements pass checks.

## Required whole-platform walkthroughs before database setup

| Proof family | Required design chain |
| --- | --- |
| Small clinic | Operator/service/staff → registration/booked or walk-in → note/order/prescription → external report review → bill/payment/refund → follow-up and scoped report. No compulsory IPD or kitchen. |
| Multisite hospital | Complete two-site authority → recommendation/admission → allocation/occupancy/nursing/medicine → diagnostic/procedure → summary/departure/bed readiness → late report review and separate financial close. |
| Independent laboratory | External request and uncertain source identity → specimen/container/accession → accepted/rejected portions/derived material → run/result/report version → recipient receipt/review → payer/customer invoice responsibility. |
| Independent pharmacy | Source prescription → product/pack/lot quantity → partial/substitute supply → bill/payment/return → recall/expiry traceability; order/supply/admin are not one event. |
| Home care / transfer | Request → accepted business responsibility → exact selected shared records → field scheduling/actual partial service/equipment custody → remaining care and financial owner. |
| India funding | Cashless insurer/TPA, applicable state-scheme package, employer credit and patient-paid reimbursement; separate eligibility windows, outside or in-house auth outcome, claimed/decided/settled/realised money. |
| Operations and management | Procurement accepted vs rejected units; repair vs restoration/readiness; actual duty vs pay credited; task/message audience; scoped dashboard source/freshness/export; automation failure/manual fallback without duplicate effects. |

Each proof needs exact records/versions, who owns each action, missing information/blocker and its clearing evidence, who owes whom, and the invariants that remain after replay/correction. The existing small clinic/hospital and dental examples provide inputs; they do not substitute for missing physical contracts.

## Revised active execution queue

- **P1.W1 — complete:** whole-platform coverage matrix and explicit missing-record/field/relationship register; all existing physical and deferred logical records reconciled. This is planning evidence only.
- **P1.W2 — next:** resolve W0 architecture gates, then expand exact domain specifications through W1–W8. Link a reviewed physical package and proof contract for each workstream. Full platform physical design is still open.
- **P1.6–P1.9 — outstanding:** typed commands/projections/concurrency; managed-file execution; time/options/transition binding; verified compatible toolchain/verification plan. Finalise these against the expanded contracts, not just registration. Domain-specific command packages can progress after their relevant physical design, but no unresolved shared mechanism can be hidden in implementation.
- **P2–P7 — not started:** runnable monorepo, local migrations/access, commands, UI, full domain flows and reliability. The active checklist remains their single delivery owner.
- **P8 — deferred:** application hosting/pilot. No remote apply, real external messages, submissions or payments are implied by any row here.
