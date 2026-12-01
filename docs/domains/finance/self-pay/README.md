# Self pay

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="self-pay-inpatient-bill-deposit-and-reconciliation-candidate-inventory"></a>

# Self-pay inpatient bill, deposit and reconciliation candidate inventory

<a id="charges-funding-payments-and-reconciliation-workflow-review"></a>

## Charges funding payments and reconciliation workflow review

**23 November 2026 — area5 common foundation, saved-research inventory.** This connects care/source context from areas1–4 to prices/estimates, billing, funding, collections, corrections and financial review. It does not certify amounts, rights, current tariffs/taxes, benefits or accounting policies. Exact source scope remains in existing owners; no new online research was needed.

Read the flow → [16 concept purposes](entities/receipt-allocation-and-refund.md#working-financial-concepts) → [84 grouped field concepts/10groups](refund-form.md#charges-funding-payments-and-reconciliation-working-field-inventory) → [20 logical mappings](entities/receipt-allocation-and-refund.md#working-financial-relationships). S/D/C distinguish observed fields, described processes and common candidate information. These are not mandatory screens, atomic columns, ledger accounts or schemas.

<a id="common-flow-and-parallel-funding-routes"></a>

### Common flow and parallel funding routes

Self-pay, insurance/TPA, a public scheme, employer credit, reimbursement and assistance have different source arrangements; relevant sources/parties/periods may repeat. Advance, request/approval and payment can occur before, during or after care. This is not a universal chronological or paid-before-care rule.

| Step | Maintaining functions | Records/information to explain | Main boundary |
| --- | --- | --- | --- |
| **1. Identify the financial subject and arrangement** | Patient/payer intake and financial functions | Patient/care/issuer context, who may fund/pay, agreement/source and uncertainty | Relationship or supplied policy number is not verified liability/benefit |
| **2. Relate price and proposed cost** | Pricing/estimating and relevant service functions | Listed/agreed rate/version/category, scope and estimate | Estimate/tariff row is not final bill or guaranteed package |
| **3. Request relevant funding/credit/assistance where applicable** | Submitting/reviewing/source functions | Relevant member/site/period/documents and source decision | No universal authorisation packet, current entitlement or payment guarantee |
| **4. Explain charges and supporting work** | Service/charge and financial review functions | Item/quantity/period/agreed basis and corrections | Order/advice is not automatically performed/billable work; detailed charge rules unchosen |
| **5. Prepare/review relevant bill documents** | Billing/checking function | Item/amount/issuer context, interim/final/amended/consolidated purpose | Bill Amount/Date on a refund request is not an inspected issued bill layout |
| **6. Submit/resolve third-party payment requests where used** | Financial/claim/arrangement functions | Claim/evidence version, received query/decision and revised scope | Request/approval/advice is not actual credit or automatic balance transfer |
| **7. Record collections/advances and separate references** | Payer/collector/financial function | Receipt/transaction/mode/date/amount and original purpose | Paid-by can differ from patient; collection and later custody/bank settlement differ |
| **8. Explain applications and remaining balances** | Financial checking/recording function | Which amounts apply to which bill/context, unapplied/partial/wrong allocation | Matching institution totals does not prove correct person/stay allocation |
| **9. Review adjustments and refunds** | Claimant and relevant review/execution functions | Original evidence, requested/approved amount, credit or external payout and confirmation | Request, decision, patient-account credit and bank refund are different; no approval threshold chosen |
| **10. Reconcile custody and external movement** | Collector/cashier/checking/finance functions | Cash handover, deposit/bank/settlement references and matched sources | A remittance is not a second patient payment; net/gross and timing differences remain explicit |
| **11. Carry outstanding/disputed work** | Responsible financial/coordination function | Basis/amount/party, queries/documents, recorded response and next work | No automatic patient liability, write-off, contact policy or universal deadline |
| **12. Review a supported period position** | Financial/checking function | Opening evidence, in-period detail, allocations, external confirmation and unresolved carry-forward | Not every balance must be zero; this is not a certified financial close or journal/lock design |

**Money direction:** a cashless/direct-credit route concerns the hospital/service party's claim to its funding source; reimbursement may concern a patient/employee who already paid. Receiving reimbursement as that claimant is not another hospital collection. General programme/grant funding and a patient-specific assistance decision also have different purposes. These explain source directions, not current entitlement or accounting recognition.

A small self-pay clinic may combine functions and use a simpler subset. A hospital or separately contracted service can involve several parties, bills, decisions, batches and reconciliations. Clinical care decisions, document sharing/release, departure and available capacity retain separate meanings.

<a id="common-exceptions-and-distinctions"></a>

### Common exceptions and distinctions

| Situation | Keep distinct |
| --- | --- |
| Deposit or outpatient advance paid before work | Advance, later charge, payment allocation and any refundable/account-credit context |
| Price/package changes or estimate differs from bill | Applicable source/version, agreed scope, actual relevant items and checked difference |
| Patient has more than one relevant funding arrangement | Separate member/payer/period/agreement evidence, without inventing payer ordering or combined benefits |
| Authorisation/claim partly approved, queried or declined | Source decision, still disputed/unresolved amount, actual payment and any separately established responsibility |
| Money deducted but booking or service not confirmed | Transaction evidence, booking/charge, failed action and actual reversal/refund; no assumed guaranteed repayment |
| Receipts total correctly but one applies to wrong patient/stay | Collection/bank total and original-versus-corrected allocation are different checks |
| Service cancelled, medicine returned or sample recollected | Clinical/service disposition, source-specific financial obligation, bill adjustment and actual repayment differ |
| Refund approved or patient advance credited | Approval, internal balance credit, external payout and recipient confirmation are separate |
| Deposit/settlement combines several receipts or differs from gross | Source batch/context, deductions/timing and unexplained remainder; no duplicate payment |
| Financial review has open balances or later corrections | Supported opening/current/carry-forward context, evidence, responsible review and meaningful changes |

**Evidence care:** selected Motherhood fields belong to a claimant's refund request; TMC rows are a tariff specimen; CMC describes outpatient-advance use; historical cash audit, bank procedure and public contractor models have different scopes. They are not one real financial chain, current price/benefit law or a shared policy. Repeat/recollection cost provisions cannot be unified across different sources.

**Review milestone:** common records/field purposes/parties/links/exceptions prepared, without current private balances or witnessed settlement as a gate. No ledger design, tax/rate/entitlement advice, approval matrix, automated collection, schema or implementation. All37AI hypotheses remain U; staff feedback later.

<a id="earlier-self-pay-source-inventory"></a>

## Earlier self-pay source inventory

[Service tariffs, packages and concession candidates](tariff-and-concession-candidates.md) - 18 November 2026, inventory approved; [first grid trace](tariff-grid-trace.md) accepted with applicability limits. ACTREC-published TMC editions and existing billing roles; applicable-price/approval/package gaps remain explicit.


[Measured uninsured admission burden](measured-financial-burden.md) — original financial evidence accepted with source-specific limits, 18 November 2026; source-specific periods, units and unresolved linkage retained.

Financial entity synthesis: [Receipt/allocation/refund](entities/receipt-allocation-and-refund.md), reusing the existing bill/payment homes. [Financial index](../../catalogue.md#financial-entity-group).

Research navigation: [Bill](entities/bill.md) and [payment](entities/payment.md) homes link charge, receipt/transaction, allocation and payer-route distinctions. [Entity index](../../catalogue.md) · [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md).

Follow one planned self-pay inpatient account, using **ACTREC, Tata Memorial Centre, Kharghar, Navi Mumbai, Maharashtra**, as the main documented hospital route. Begin with an estimate or deposit request and stop at reconciled final charges, payment/advance adjustment, balance due or refund and clearance communication, or a recorded pending state. A published estimate and the exact bill/receipt/clearance formats for this institution remain missing.

This learning sequence follows the accepted [planned-discharge tranche](../../hospital-care/discharge/README.md#first-planned-discharge-tranche). Money may arise before, during or after care; research ordering does not imply billing occurs only after discharge. Clinical services, charge entries, money receipt, stay/bill allocation and authority to communicate clearance need distinct evidence. The [lab](../../diagnostics/laboratory/README.md#first-laboratory-tranche) and [pharmacy](../../pharmacy/dispensing/README.md#first-dispensing-tranche) studies establish service-side record candidates. A requested test or prescribed item alone leaves a charge and payment to verify.

All monetary values in this document are fictional examples. Published tariff values and tax rates are not transcribed or validated. This inventory supports research into facility operations. Product selection, insurer claims and full accounting/ledger design remain outside the segment.

<a id="settings-forms-and-audit-evidence"></a>

## Settings, forms and audit evidence

| Source and setting | Evidence to retain | Scope and gaps |
|---|---|---|
| **ACTREC public cancer-centre inpatient instructions** | **Hospital Deposit for Admission**, **Medicines & Consumables**, **Interim Bills**, **Discharge Procedure**, **Refund of Medicines** and **Settlement of Account** describe an admission deposit based on treatment/room category, pharmacy memos charged to the account, consolidated charges, kiosk/Front Office visibility, deposit/refund adjustment at final bill, and Front Office settlement. A returned-medicine refund memo is adjusted in that bill. Unresolved bill queries go to the Medical Superintendent's office. [Instructions](https://actrec.gov.in/in-patient-procedure) | Main route. No actual estimate, itemised bill, deposit receipt, allocation entry or clearance notice was verified. The page names processes and offices, with exact posting/correction powers and current tariffs open. |
| **P. D. Hinduja Hospital, Mahim, Mumbai, private hospital** | **Discharge**, **Billing & Charges** and **Refunds** distinguish deposit receipts, accrued-bill information, final settlement and cashier-issued final/detailed bills. A holiday on-account provision allows later final billing. Refund handling is separate. [Inpatient instructions](https://www.hindujahospital.com/inpatient/) | Institutional comparison. Its interim-deposit treatment, timing and repayment conditions retain their own scope. No ACTREC adoption or matched local bill blank follows from it. |
| **Dr. Shikha Aesthetics, Dr. Shikha Bansal's clinic, Gurgaon, Haryana** | **Fees and Payments**, updated 3 November 2026, describes a consultation fee communicated at booking, payment at the visit or in advance for video consultation, and a receipt for each payment, at the clinic or by email/WhatsApp for online payments. It also distinguishes a written surgical quotation's inclusions/exclusions and validity. [Clinic instructions](https://drshikhabansal.com/fees-and-payments/) | Smaller-clinic comparison is bounded to consultation payment/receipt. No actual blank receipt or completed transaction was verified. The quotation example does not establish an inpatient hospital's package or pricing policy. |
| **Motherhood Hospitals India, published blank online form** | The earlier address now redirects to **Refund Request Form**, which exposes empty patient, UHID/MRN, IP/OP, bill, payment/transaction, hospital receipt, payer/relation and refund-request details with supporting-document and declaration fields. [Blank form](https://www.motherhoodindia.com/refund-request-form/) | Private hospital-group specimen, with location chosen on the form and no selected unit. It distinguishes payer and patient. A request/declaration establishes no approval, executed refund, receipt reconciliation or clearance. Nothing was entered or submitted. |
| **CAG, Goa Medical College and Hospital, historical audit** | **Audit Report (Civil), year ended 31 March 2004**, Chapter V §5.1.6, **Cash Controls**, printed pp. 65–66/PDF pp. 3–4, describes advance deposits and final bills for refund/recovery, then reports weaknesses in collection/remittance controls, receipt-book control and delayed final billing. [Audit chapter](https://cag.gov.in/uploads/old_reports/state/Goa/rep_2004/civil_Chapter%20V.pdf#page=3) | Historical findings, with no claim about present conduct or policies at any comparator. They reveal separate evidence needs for patient reconciliation, collected money and receipt control. A hospital account can require checks beyond its displayed patient balance. |

The institutions' policies remain separate. At **GMCH Chandigarh**, a page labelled Refund of Money links to an unrelated examination-results PDF. That download was rejected as financial-form evidence. Its contents are unused. [Labelled download page](https://www.gmch.gov.in/download/refund-of-money)

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-only self-pay checkpoint,18November2026 — accepted at source-purpose/unit/period learning-navigation limits.** Acceptance establishes no actual patient account, counted custody, external credit, correct allocation, executed refund or accepted close. This learning index preserves source purpose/issuer/site/category/unit/period and exact owning fields/mappings, not a mandatory financial-object/ledger/category model. Full field tables stay in their owners. No search/download/new family, current legal/tax/refund-eligibility/source check, actual money values, new account/reversal/refund case, advice or financial action. Existing fictional accounts remain fictional/unextended; dated audit findings are not today's local practice.

| Retained concept and plain meaning | Exact existing observation/mapping/source owner | Supported relationship and material missing join |
|---|---|---|
| Person/stay/service/source reference versus party responsible/payer/applicant/account holder/recipient | [Motherhood role/reference fields](refund-form.md#form-in-displayed-visual-order), [receipt/allocation/refund home](entities/receipt-allocation-and-refund.md), [patient-role home](../../patient-access/registration/entities/patient.md) | UHID/MRN, IP/OP, patient, paid-by/relation and proposed account-holder serve different source purposes. Contractual bill-to/debtor responsibility and action-specific applicant/recipient authority remain unverified. Shared account/policy/contact or a payment establishes no identity, clinical access or permission. |
| Estimate/quotation and provisional/interim/final/amended charges | [Institutional financial instructions](#settings-forms-and-audit-evidence), [bill owner](entities/bill.md#observed-fields-and-evidence-limits) | Clinic quotation, ACTREC interim/consolidated account and Hinduja detailed/final bill are different published contexts; actual matched estimate/itemised bill/versions absent. Requested/estimated amount is not performed service, earned income, accepted debt or money received. No universal bill lifecycle/format. |
| Dated tariff/category/package and concession assertion versus price actually applied | [Tariff editions](tariff-and-concession-candidates.md#primary-originals-editions-and-applicability), [exact grid relationships](tariff-grid-trace.md#observed-fields-to-record-and-authority-relationships), [units/dash limits](tariff-grid-trace.md#embedded-units-dash-blank-and-zero-meanings) | TMC/ACTREC linked editions, printed/meta/index dates and categories retain unresolved effective/site/currency/legend scope. Category grid cells are alternative prices, not quantities to sum. Description units, dashes/zeros and package inclusions cannot be harmonised. Actual operative rate/category, service-date/unit, approved discount/concession/waiver or correction remain missing. No price/tax/current eligibility advice. |
| Requested/performed/billed service and quantity/unit | [ACTREC memo/account assertions](#settings-forms-and-audit-evidence), [lab request/report boundary](../../diagnostics/laboratory/entities/lab-request.md), [pharmacy actual-supply limits](../../pharmacy/dispensing/entities/prescription-and-dispensing.md) | Prescribed/requested work, performed service, reported issue and billed entry differ. No matched ACTREC service→bill-line layout/code/unit/quantity or verified charge correction. K's medicine-issue Receipt No. is not a financial payment receipt. No service/catalogue/pack conversion or charge inferred from a request/output. |
| Deposit/advance request, receipt/application and remaining balance | [ACTREC/Hinduja published instructions](#settings-forms-and-audit-evidence), [bill/payment boundary](entities/payment.md), [allocation evidence](entities/receipt-allocation-and-refund.md#allocation-and-reconciliation) | Requested advance, received money, bill credit and excess/due balance have different meanings. A deposit is not automatically earned revenue or correctly applied payment. Current receipt/stay/bill association, allocation/reallocation/history and recipient communication are uninspected; no derived balance/cost/ROI or universal care gate. |
| Payment-mode/amount claim, transaction reference and hospital money receipt | [Motherhood exact labels](refund-form.md#form-in-displayed-visual-order), [payment source/version](entities/payment.md#observed-references-and-state-variations) | Payment Mode, Transaction Reference No., MH Receipt No., Date of Payment and Amount Paid are claimant-supplied refund prompts, not inspected issued receipts or settled transfers. Defaults, dates/reference/digital success or a bank amount alone prove no rightful source/beneficiary, successful credit or correct allocation. Aggregate versus per-transaction meaning remains open. |
| Cash collection, counted custody/handover, remittance and external credit | [Goa2018–19 roles](collection-settlement.md#records-and-roles-supported-by-the-source), [WB selected audit objects](daily-cash-handover-audit-candidate.md#exact-named-objects-roles-and-evidence-distinctions) | Historical Goa non-Goan inpatient CBC/GAR5/register/cashier/government-account route differs from WB2013–14 HMIS source process/aggregate findings and earlier Goa2004 audit. Receipt/register/report contents are mostly mentions, no matched blank/current executed close. Custody, remittance and external credit need their own attributed evidence; no individual shortage/blame/data or universal cutoff. |
| Collection comparison versus correct case allocation and accepted close | [Cash/card-bank/refund layers](collection-settlement.md#cash-cardbank-and-refund-evidence), [WB comparison limits](daily-cash-handover-audit-candidate.md#exceptions-correction-and-what-the-audit-does-not-measure), [ACC-10 scope](../accounting/bank-reconciliation-procedure-trace.md#source-and-scope) | Two system reports can agree without independently checked money/purpose/period or correct patient allocation. Weekly ACC-10 procedure is neither inspected BRS nor daily patient close, and college/hostel/hospital accounts are not one entity. No same-system total, signature or amount establishes independent bank proof, competent correction or accepted close. |
| Query/charge correction, discount/waiver, return credit and authorised amendment | [Tariff actor/approval gaps](tariff-grid-trace.md#documented-actors-ordinary-controls-and-later-questions), [ACTREC/refund comparisons](refund-form.md#policy-applicability-and-separate-facility-processes), [supplier boundary](../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md#supplier-invoice-payment-checking-and-completion) | ACTREC returned-medicine memo adjusts the bill; correction/concession/request/approved change is not new collection or cash repayment. Supplier invoice/credit/purchase acceptance differs from patient charges/refunds. No actual approval matrix, preserved original/replacement, posting mandate or refund/reversal execution. |
| Refund request/approval, applicant/authorised recipient and executed repayment | [Motherhood blank and missing staff fields](refund-form.md#form-in-displayed-visual-order), [policy-specific scope](refund-form.md#policy-applicability-and-separate-facility-processes), [refund execution home](entities/receipt-allocation-and-refund.md#refund-request-approval-and-execution) | Claimed amount/reason/mode/account/enclosures/declaration differ from accepted claim, approved amount/recipient and completed transfer. Undated booking-cancellation policy is not every inpatient overpayment rule. Blank has no approving role/payout/allocation/settled-receipt area. Actual original money/authority/correct payee/executed repayment/close remain unverified; no eligibility or timeline promise. |
| Communicated financial position versus insurer decision/patient responsibility/care/departure | [Financial layers](collection-settlement.md#cash-cardbank-and-refund-evidence), [separate payer-route owner](entities/payment.md#related-entities-and-cross-area-handoffs), [discharge boundary](../../hospital-care/discharge/entities/summary-departure-and-bed-readiness.md#paper-receipt-and-actual-departure) | Authorised account-position communication, insurer decision, payer credit, patient responsibility and actual clinical/paper/departure events differ. Denial does not automatically establish patient liability; a balanced total does not prove lawful/competent authority or correct allocation. No universal clinical financial gate or accepted clearance/closure record obtained. |

<a id="what-this-checkpoint-adds-and-remaining-relationships"></a>

### What this checkpoint adds and remaining relationships

The [two saved routes](collection-settlement.md#saved-self-pay-collection-allocation-and-refund-navigation-check-18-november-2026) link plain concepts to exact fields/procedure/audit/version owners without merging their transactions. ACTREC/Hinduja instructions, Motherhood actual blank, TMC grid, Goa/WB audit/control descriptions, ACC-10 source procedure and pharmacy/procurement boundaries are different evidence classes. A source calling collections revenue does not establish earned-versus-advance recognition. No amounts/populations/periods combined, balanced arithmetic treated as correct allocation, actual bank/payee/private-account access or present failure inferred.

Three relationships remain most material: **actual service/person/stay/source/tariff → attributable bill/charge and correctly applied receipt; counted/accepted cash custody and remittance → independently supported external credit for the right entity/purpose/period; and refund request/authority/recipient → successful repayment, original-bill/receipt allocation and accepted close.** Original/corrected history, competent review, current authority and actual received money remain missing. No mandatory periods/statuses/permissions/cardinalities/field types/keys/requiredness/ERD/schema/dictionary or ideal ledger/workflow.

A specific public allocation/refund-execution specimen could clarify intended evidence, but no online follow-up or query payload is proposed. Actual source/association/purpose/unit/period, attributable custody/external evidence and competent review require later specifically authorised local evidence; no contact/private records or live action initiated. These ordinary checks precede AI; all37 hypotheses remain untested, no forced idea or validated value.

**Earlier question — parked for later specifically authorised local attributable evidence:** what attributable evidence links a refund approval to the authorised recipient's successful repayment and the original bill/receipt allocation? Later local evidence question only, no new account/refund case, accounting/tax advice, payment instruction or source hunt. Stop for review.

<a id="two-fictional-account-paths"></a>

## Two fictional account paths

<a id="ordinary-planned-self-pay-admission"></a>

### Ordinary planned self-pay admission

Use **FIC-STAY-A** within the ACTREC route as an invented example. Assume an estimate of **₹30,000**, with its author, inclusions and status explicitly hypothetical. Two verified advance receipts of **₹20,000** and **₹10,000** are linked to that stay.

Suppose a final itemised bill shows **₹36,000** in charges with **₹1,000** supported by a medicine-return credit, leaving **₹35,000** net. Applying the two advances leaves **₹5,000** due. A verified final payment and its receipt for **₹5,000** make the illustrated balance zero. The applied advances are not a second collection.

Front Office settlement and pharmacy adjustment are ACTREC process evidence. The itemised fields, receipt references, allocation entries, checking signature and a ward clearance message are hypothetical. They would need local records and authorised staff verification. A zero computed balance leaves actual clearance communication and physical departure to verify.

<a id="overpayment-with-repayment-pending"></a>

### Overpayment with repayment pending

For **FIC-STAY-B**, assume verified receipts totalling **₹40,000** and a reconciled net bill of **₹35,000**. The **₹5,000** excess is a candidate refund. Suppose the attendant who paid asks for it to be returned to a different account.

A request would need the stay, original receipts/transactions, bill, amount and reason linked together, plus evidence of claimant/recipient authority. Motherhood's specimen supplies payer/relation and refund-destination candidates in its own setting. It supplies no ACTREC approval rule. The appropriate billing and approving roles must be identified locally.

The case ends with **₹5,000** repayment pending. A credit balance, completed request, approval or payment instruction alone leaves the actual repayment to verify. What transaction proves it succeeded, who confirms receipt, who corrects an erroneous allocation and what is told to the ward remain open. No money is moved in this research.

<a id="recommended-first-form-to-trace"></a>

## Recommended first form to trace

The [Motherhood refund-form trace](refund-form.md) now maps the actual desktop visual order, linked policy, fictional account arithmetic and the failed/reversed-payment alternative. The candidate inventory is accepted. Approval, execution and allocation remain at the stated evidence limits.

The [receipt allocation and daily collection study](collection-settlement.md) now follows this segment through a historical hospital audit and checked fictional mismatch. See [staff questions](../../../research/deferred-field-validation.md#self-pay-bill-deposit-and-reconciliation) and the [source register](../../../research/sources.md#self-pay-billing-evidence).

<a id="first-self-pay-tranche"></a>

## First self-pay tranche

The [refund-request trace](refund-form.md) is accepted with approval/payment unresolved. The [collection and settlement closeout](collection-settlement.md#first-self-pay-tranche-closeout) closes the first self-pay tranche at public evidence level. Local allocation, current posting/approval rights, actual collection/payment-processing/bank settlement, refund execution and clearance remain unverified.

**Historical ordering, not a new source task:** the recommended next candidate inventory was [private insurer/TPA cashless admission and reimbursement](collection-settlement.md#recommended-next-candidate-inventory).

<a id="validation-notes"></a>

## Validation notes

Research checked on 17 November 2026. Local links, inventory tables and fictional account arithmetic were checked. Accepted evidence consists of institutional instructions, a public unfilled online specimen and a dated audit. The CAG cash-control pages were visually inspected. The GMCH download mismatch was detected by inspecting its PDF and no financial fields were inferred from it. No matching ACTREC or small-clinic blank bill/receipt was verified. Posting/approval rights, current tariffs, actual allocations, executed refunds and clearance records remain local questions. No real patient transaction, account or payment was used.

<a id="daily-cash-handover-audit-candidate"></a>

## Daily cash handover audit candidate

[One West Bengal HMIS audit family](daily-cash-handover-audit-candidate.md) supplies selected historical day-end procedure and aggregate observations, not an inspected form/current executed close. Three queries, one audit at official/repository locations, no comparator; correct allocation, accepted custody, bank credit and correction/close remain unverified. W1 accepted at selected historical stated-procedure/aggregate-audit scope for rank5; no deeper cash trace, shortage-case detail or further audit hunt.

<a id="government-patient-assistance-beside-self-pay-and-other-payer-routes"></a>

## Government patient assistance beside self-pay and other payer routes

**19 November2026 — checklist18 bounded RAN/NIAF programme observation; PARTIAL.** This adjacent financial-assistance route is not another self-pay payment, commercial insurance, PMJAY, employer credit, HMDG or private/NGO charity. Those programmes/funders must retain separate evidence. No universal payer hierarchy or product target follows.

**Official hospital publication:** VMMC & Safdarjung Hospital's [May I Help You, NIAF (Financial Assistance for Poor Patients)](https://www.vmmc-sjh.mohfw.gov.in/may-i-help-you) calls NIAF now RAN. It describes Medical Superintendent grant release and hospital advance replenishment against utilisation reports. Its sanction list names BPL/ration and identity documents, doctor/HOD-signed prescription, application/contact/photo, departmental screening approval, approved rates and supplier undertaking. A separate HOD-countersigned bill-clearance list includes verified original invoice, supply order, delivery challan, receipt voucher/certificate, ledger entry, utilisation certificate, sanction order and discharge summary.

The section cites January1998 and a2June2008 substitution. Page update24April2026 and site update18November2026 do not date each instruction or establish current delegation. No issued order identifier, amendment chain, blank application/sanction/utilisation form or actual grant transaction was obtained. This is published procedure, not inspected operative national rules or proof of execution.

**What the documentary distinction helps us ask:**

| Stages to keep separate | Supported distinction and remaining join |
|---|---|
| Applicant/person/family assertion and hospital recommendation | Listed supporting documents and signed clinical support are not a verified household assessment, accepted application or sanction. No actual family income or clinical values examined; no invented social-worker role. |
| Screening/approval and grant release/receipt | Named approval and release responsibilities are not a completed sanction, recipient's money receipt or bill allocation. Hospital fund availability must not be substituted for the patient's received benefit. Exact payee, transaction and accepted allocation remain unverified. |
| Supplied service/item, bill clearance and use of grant | Source names separate supporting records. Merely naming a delivery/receipt/utilisation document does not establish accepted delivery, correct use, reconciled balance or independent financial evidence. No filled certificate, payment or remaining patient bill obtained. |
| Assistance versus other payer routes | Reuse [bill/payment/allocation evidence](entities/receipt-allocation-and-refund.md) alongside separate [insurance](../private-insurance/README.md), [KASP](../public-schemes/README.md) and [employer](../employer-arrangements/README.md) sources. No denial, partial grant or unspent amount establishes individual debt or which funder pays first. |

These are research distinctions, not an application checklist or advice about entitlement, admissibility, debt, grant size, processing time or current law. Actual requested/approved/received/used amounts and the remaining bill require separately authorised evidence; none accessed. Clinical lists/values, financial thresholds, populated identity/income/bank records and contact details were not copied. No patient lookup, application, contact or transaction. All37 hypotheses remain U.

**Exact approved/executed discovery ledger:** two queries once together, only `mohfw.gov.in`, no site tokens/new query/retry:

```json
[
  {"q":"Rashtriya Arogya Nidhi application form hospital sanction utilisation certificate","domains":["mohfw.gov.in"]},
  {"q":"Health Minister Discretionary Grant application form hospital financial assistance guidelines","domains":["mohfw.gov.in"]}
]
```

**Two primary candidate opens; one RAN/NIAF programme family retained.** The Ministry-hosted [combined RAN/HMDG PDF lead](https://www.mohfw.gov.in/sites/default/files/Rashtriya%20Arogya%20Nidhi%20%28RAN%29%20and%20Health%20Minister%E2%80%99s%20Discretionary%20Grants%20%28HMDG%29.pdf) returned404; no content or search-snippet provisions adopted. Safdarjung's programme section succeeded as HTML; complete relevant introduction/sanction/bill-clearance text and page/site-date labels read. HMDG search results were discovery only, not a second programme study or merged rules. No other candidate, form trail, alternate host, retry or deeper hunt. No PDF downloaded/rendered; no page/table visual inspection claimed. No private/populated examples, submission, financial action, schema, architecture, implementation or Git work. Temporary edit/check artifacts removed after navigation validation.

**Stop:** [checklist18](../../../research/coverage-review.md#online-18) now explicitly includes government patient assistance and remainsPARTIAL. The increment is a source-scoped application/approval/release/use distinction, not current scheme certification, a complete grant-receipt chain or generic charity-funding model. Return for review without another programme/source hunt.


Research navigation20November2026: [patient collections/custody/allocation/refund/review composition](../../../journeys/patient-collections-custody-allocation-refund-and-review-journey.md#patient-collections-custody-allocation-refund-and-review-journey) links exact existing field/source owners without new amounts, tariffs, transactions or a universal day-close process. Payer, patient, collector/custodian and authorised recipient remain distinct; corrected bills and approved refunds do not prove credited repayment.

<a id="consolidated-concept-navigation"></a>

## Consolidated concept navigation

**25 November 2026 — research consolidation.** Use the [shared candidate concept catalogue](../../concepts.md#consolidated-candidate-concept-catalogue) for working meanings and [overlapping-term decisions](../../concepts.md#overlapping-terms-and-consolidation-decisions). This area remains the owner of its detailed fields, source observations and logical mappings; the catalogue links rather than replaces them. Its recommended vocabulary does not rename historical source labels or approve tables, mandatory fields, permissions or implementation.

<a id="proposed-financial-authority-and-field-refinement"></a>

## Proposed financial authority and field refinement

**30 November 2026 — proposed design only.** [Field profiles and approvers](../../../platform/access/field-policy-profiles.md#field-policy-profiles) distinguish bill preparation, actual collection, allocation, request, independent sensitive-effect decision and actual payout. [G23–G26contracts](../../../platform/access/record-gap-contracts.md#record-gap-contracts-and-links) propose financial authority period, supported responsibility portion, source balance and movement evidence. They do not replace a complete financial ledger/funding/claims dictionary, select accounting/tax/debt rules or approve real transactions. Routine approved-basis issue/collection can be done by the same appropriately granted clinic worker; sensitive changed payee/posted effect does not acquire self-approval from an owner/admin title. Actual outside payment/refund can be preserved as source fact even when local approval is missing, without authorising another effect. The [field overlay](../../../platform/access/clinical-field-overlay.md#field-level-access-overlay-for-the-clinical-dictionary) adds policy classification only; existing amounts, requiredness, source/unknown rules and clinical/financial completion distinctions remain unchanged.
