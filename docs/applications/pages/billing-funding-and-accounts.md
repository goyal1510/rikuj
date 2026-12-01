# Billing funding and accounts

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="billing-funding-and-accounts"></a>

### Billing funding and accounts

Staff surface across settings with appropriate patient/customer/partner context. Financial authority, cash custody and approvals are distinct; source-system balances must be distinguished from locally owned postings. Full finance/payer data dictionaries are not claimed complete.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `finance.estimates` — Estimates | `/billing/estimates` | S | Prepare/review expected service/item amounts | Revised estimate not additional bill |
| `finance.estimate` — Estimate detail | `/billing/estimates/{estimate}/detail` | R | Inspect basis/version and responsible parties | No promised entitlement or final amount inferred |
| `finance.charges` — Charges for review | `/billing/charges` | S | Review actual/billable service evidence and corrections | Clinical performance and charge approval distinct |
| `finance.bills` — Bills | `/billing/bills` | S | Find interim/final/consolidated bills in context | Issued bill distinct from receipt and collection |
| `finance.bill` — Bill detail | `/billing/bills/{bill}/detail` | R | Inspect items, versions, allocation and corrections | Posted changes require financial policy, not silent edits |
| `finance.funding` — Funding work | `/billing/funding` | S | Review insurance/scheme/employer/assistance requirements | Cashless/reimbursement are process views, not universal separate modules |
| `finance.fundingcase` — Funding case detail | `/billing/funding/{case}/detail` | R | Inspect arrangement, verification/preauthorisation/query evidence | Permission to request differs from record supplied outcome |
| `finance.claims` — Claims and payer queries | `/billing/claims` | S | Track scoped packet, submission/queries and decisions | No live payer integration selected; decision not actual payment |
| `finance.claim` — Claim detail | `/billing/claims/{claim}/detail` | R | Inspect packet/version, payer decision and follow-up | Hospital cashless receipt versus patient reimbursement kept distinct |
| `finance.collections` — Collections and advances | `/billing/collections` | S | Record actual collection/source and unallocated advance | Claimed payment not automatically confirmed realisation |
| `finance.collection` — Collection detail | `/billing/collections/{collection}/detail` | R | Inspect receipt, amount, payer and applied/unapplied parts | Reprinting receipt not new money |
| `finance.applications` — Allocation work | `/billing/allocations` | S | Resolve unmatched/partially applied collections | Correct bank total can coexist with wrong patient allocation |
| `finance.receivables` — Receivables | `/accounts/receivables` | S | Review patient/payer/employer/partner amounts by responsibility | Unpaid insurer does not automatically become patient debt |
| `finance.payables` — Supplier and partner obligations | `/accounts/payables` | S | Review accepted invoices/credits and remaining amounts | Accepted goods/service differs from invoice approval/payment |
| `finance.refunds` — Credits and refunds | `/billing/refunds` | S | Review request/approval/internal credit/actual payout | Distinguish reversed original payment and refund of retained overpayment |
| `finance.refund` — Refund detail | `/billing/refunds/{refund}/detail` | R | Inspect purpose, recipient authority, decision and execution | No generic right to refund or original-mode rule chosen |
| `finance.settlement` — Collection settlement | `/accounts/settlements` | S | Compare counter/cash/card/provider/bank totals | Custody handover, bank settlement and bill allocation distinct |
| `finance.reconciliation` — Reconciliation | `/accounts/reconciliation` | S | Explain opening/movement/closing differences and residuals | Nonzero valid balance does not imply failed close |
| `finance.period` — Period review | `/accounts/periods/{period}/detail` | R | Review scoped totals, unresolved items and close authority | Not automatic general-ledger/accounting-system replacement |
