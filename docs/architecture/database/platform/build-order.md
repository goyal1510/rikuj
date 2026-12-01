# Platform v1 — dependency and future build order

Status: selected documentation design, 30 November 2026. No migration filenames, SQL or runnable database. This is the current successor to the first-slice M00–M80 and coverage W0–W8 planning snapshots.

[Specification home](README.md) · [Shared decisions](shared-contracts.md) · [Active implementation checklist](../../../product/implementation-checklist.md)

## What is complete and what is next

The G40–G50 shared structural choices and all 50 workstreams now have a physical v1 owner/field/relationship/constraint/index mapping. All 122 existing logical definitions and 285 initial candidates are reconciled, plus 17 explicit structural refinements found during review. The first 75-table JSON is preserved as a historical baseline; it is not the current complete contract.

**P1.6–P1.9 are documented** in the [execution contracts](../../execution/README.md) and [toolchain contract](../../toolchain/README.md). Next delivery stage is P2 local repository setup when authorised, then actual local replay/access/command/file proof. Do not create migrations merely because table chapters exist. Local query plans, concurrency, RLS/guard visibility, operational policy/configuration and the actual engine remain unproved. Source-dependent medical/licensing/payer/retention rules must not be invented as universal seed data.

## Object construction differs from feature activation

Every application table has real actor/audit and code/namespace relationships. References/owners, actor/bootstrap, evidence and financial effects include deliberate cycles. A domain numbering order is not an insert order. No unchecked UUIDs, null audit users, dummy patients or broad security bypasses may break those cycles.

| Design group | Future construction / review scope | Dependencies and enablement gate |
| --- | --- | --- |
| D00 | Pin actual local engine, Drizzle/driver/CLI versions and required constraint/extension behaviour; review the full manifest and least-privilege roles | P1.6–P1.9. One hosted project remains unchanged and unverified. No remote action. |
| D10 | Private schemas and all selected table/column definitions; static owner/kind/field/capability declarations and finite SYS numbering infrastructure | Exact selected manifests; do not insert business data or enable app traffic while FKs/guards are incomplete. Metadata constants are not runtime caller strings. |
| D20 | PK/unique/index/check endpoints across the complete declared graph | Exact columns/order/predicate and duplicate-index review. Do not create indexes solely because a field might be useful. Measure the later workload and revise the specification before dropping a selected integrity index. |
| D30 | All concrete FKs, pinned code family bindings, typed root/owner and source/subject/version relationships | Endpoints and exact unique keys exist. Named cycles can be deferred inside a reviewed operation; no general forever-deferred integrity. |
| D40 | Audit/numbering/current-revision, reference existence/kind/scope, sealed effects/approval, temporal/source/amount/unit and conservation guards | Static invoker-security implementation. Critical aggregate checks lock the relevant roots/balances; prove concurrent behaviour rather than rely on read-then-write counts. |
| D50 | FORCE RLS, restricted runtime/job/bootstrap privileges and invoker views; non-recursive policy-fact access | Test actual runtime role, denied counts/direct reads/files/exports, complete site grants and revocation. Do not “fix” guard visibility with owner/service-role bypass. |
| D60 | Empty local replay, upgrade/replay, negative/concurrency/rollback and workload verification | Must prove D10–D50 before ordinary writes. Static documentation validation is not this proof. |
| B01 | Separately attributable real initial-actor and reviewed metadata/bootstrap commissioning | Existing bounded bootstrap contract, no invented Auth UUID, no signup admin. Root/owner and initial scope graph created atomically with named deferral. Setup closes on success. |
| B02 | Isolated fictional local fixtures and configured feature activation | Only reviewed policy/options/capabilities for enabled scope. Schema presence does not enable a module or populate clinical/payer/legal rules. |

The exact file packaging is selected later; these labels are not instructions to generate migrations now. Future upgrades follow applied immutable history and reviewed forward changes, not reset/recreate of the shared project.

## Domain build sequence after the pending implementation contracts

1. Organisation/party/facility/service, local person/contacts, verified actors, complete scope and bootstrap. Customer agreement/source authority facts established before contracted work.
2. Patient intake/correction, session/resource/calendar/queue, actual consultation context. Shared files, domain tasks/conversations, workflow option presentation, durable operation and notification **boundaries** exist before consuming them.
3. Clinical note/attestation, finding/assessment/plan/changed intent, orders/prescriptions, actual work and exact-version review. Use dental and one non-dental transfer case.
4. Hospital and diagnostics/supply packages can proceed in parallel after their common care/resource contracts: admission/bed/nursing/discharge versus accepted tests/specimens/results/reports, pharmacy/stock/procurement/equipment. Attach complete cross-package endpoints before actual use.
5. Authority-scoped tariffs/charges/bills/responsibility/coverage/eligibility/auth/claims; collections/refunds/posting/bank/payables/receivables/close. India packet activation consumes the exact clinical/document and partner contracts; no live submission.
6. Independently accepted referral/transport/home service, workforce/support and patient/helper/partner/company/public channels. Applicable care/assets/payment dependencies remain mandatory; no new application just for a table or job title.
7. Authorised metrics/report snapshots/drill-down/export and reviewable automation consume proven source facts. All AI remains untested until task-level evaluation. Clinical specialty extensions enable only with their applicable source-safe contracts.
8. Reliability/accessibility/recovery/local end-to-end proof. Hosting/pilot last, separately authorised.

This orders engineering dependencies; it does not select a target customer or demand a particular specialty launch. The database design covers the whole platform now while runtime activation remains bounded and reviewable.

## Source-policy and activation gates that remain

- Actual licensed dataset availability, applicable local retention/consent/release rules, payer/plan/state/package versions and contractual responsibility values.
- Actual approvers and separation policy for configured sensitive actions, permitted source cutover/opening balances and signed customer agreements.
- Pinned engine/tool versions, managed file implementation and current runtime auth/session verification.
- Executed constraint/RLS/advisor/guard/concurrency/query-plan/restore tests and measured index/public-counter/storage budgets.

These are operating values and implementation evidence, not unspecified physical UUID endpoints. No staff interview is made a new prerequisite for continuing local design/contracts; unknown local policy stays explicit and affected live actions remain disabled.

[Foundation execution plan](../../../product/foundation-execution-plan.md) maps D00–D60/B01–B02 to P3 tasks, including the complete 438-table local construction and separate P3.9–P3.11 hosted handoff. No local or hosted migrations are created by that plan.
