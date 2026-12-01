# Collection settlement

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="receipt-allocation-daily-collection-and-settlement"></a>

# Receipt allocation, daily collection and settlement

This closes the first self-pay tranche at the public-evidence level, following the accepted [inventory](README.md#candidate-inventory) and [refund-request trace](refund-form.md). The primary artifact is a **concrete hospital audit**, with no matched local collection-register blank verified.

<a id="bounded-search-and-primary-evidence"></a>

## Bounded search and primary evidence

CAG's **Goa Audit Report for the year ended 31 March 2019**, Chapter I **§1.8, Misappropriation of Hospital Receipts**, printed pp. 7–8/PDF pp. 9–10, describes Goa Medical College and Hospital's **non-Goan inpatient** billing/collection route. The records examined cover 1 January 2018–28 February 2019. It is historical evidence about that route, with no claim of present implementation or use at ACTREC, Motherhood or Jaipur. [CAG chapter, PDF pp. 9–10](https://cag.gov.in/webroot/uploads/download_audit_report/2020/04%20Chapter%20No.%2001%20of%20Audit%20Report%202018-19-0601793625c2511.34073872.pdf#page=9)

The audit connects ward demand, online billing, a receipt described as **GAR 5**, a Cash Collection Register, main-cashier acknowledgement and remittance. It reports missing receipt/register/remittance controls and recommends ward checking of bills against receipts. The described control, observed failure and recommendation retain their different meanings.

The focused search found this primary audit, with **no matched Goa GAR 5 receipt or Cash Collection Register specimen**. The audit's form name is retained as a named local record. Its columns cannot be reconstructed from an unrelated similarly numbered form. The artifact search stops here. Missing artifacts are the local receipt and bill, patient allocation history, register/closing statement, remittance/bank confirmation, refund approval/execution and clearance acknowledgement. Card/provider settlement rules and present posting permissions remain unverified.

<a id="records-and-roles-supported-by-the-source"></a>

## Records and roles supported by the source

| Record or action | Audit evidence | Field linkage and limit |
|---|---|---|
| **Ward demand and online bill** | Concerned ward raises a demand for the inpatient stay. Casualty Billing Counter (CBC) staff bill online. | Source for charges and patient context is named. Exact admission/bill identifiers, item fields and who may amend them are absent. |
| **Patient payment and receipt** | CBC receives payment and issues the receipt named GAR 5. | The audit does not reproduce payer, receipt-number/date/amount labels or payment-mode fields. Those are evidence to seek. |
| **Cash Collection Register** | CBC simultaneously records receipt details and hands daily collection to the main cashier. | Receipt-to-collection linkage is described. Exact columns, cutoff, cancelled receipts and electronic modes are unknown. |
| **Cashier acknowledgement and remittance** | Main cashier acknowledges the collection in that register, records it in the cash book and remits cash into Government Account. | Handover acknowledgement differs from patient payment and external credit. No completed acknowledgement, deposit reference or bank-credit artifact is reproduced. |
| **Verification and reconciliation** | The audit identifies absent reconciliation of ward demands, realised patient payments and remittances by the drawing/disbursing officer, identified in a footnote as the Assistant Accounts Officer. It recommends ward checking of bills/receipts before discharge. | Audit responsibility and recommendations give control candidates. Current execution, correction/delegation powers and signed reconciliation evidence remain open. |

Medical Records, Accounts and CBC are named as custodians of case papers, used receipt books and collection registers respectively. The source supplies no permissions matrix or patient-account correction procedure.

<a id="cash-cardbank-and-refund-evidence"></a>

### Cash, card/bank and refund evidence

| Evidence layer | What can establish it | What stays separate |
|---|---|---|
| **Patient balance** | Verified net bill and amounts correctly applied to the same admission. | A balance display leaves actual payment success and allocation to verify. |
| **Hospital cash collection** | Receipt, collection entry, physical handover and cashier acknowledgement in the audited cash route. | A collection total can agree despite a wrong-admission application. |
| **Card/provider or bank confirmation** | Actual successful transaction/settlement record or bank-credit evidence linked to the receipt/remittance. | The Goa audit describes cash remittance, with no card fees, batches, reversal rules or settlement-period fields. Motherhood's form separately names transaction and hospital-receipt references, and its policy refers to realisation. |
| **Refund execution** | Authorised decision linked to the claim, then payment evidence and recipient/settlement confirmation. | The [refund form](refund-form.md#form-in-displayed-visual-order) records a request. ACTREC's return memo changes the bill. Neither demonstrates an executed repayment in this research. |
| **Financial clearance** | Authorised financial position communicated and acknowledged by the intended ward/recipient. | Clinical discharge decision, paper receipt, departure and bed readiness retain their own records. No matched clearance artifact was located. |

The separate comparison sources are [Motherhood's form](https://www.motherhoodindia.com/refund-request-form/), [online-payment policy](https://www.motherhoodindia.com/online-payment-privacy-policy/) and [ACTREC financial instructions](https://actrec.gov.in/in-patient-procedure). Their fields and policies are not attributed to the historical Goa route.

<a id="fictional-account-and-checked-daily-contribution"></a>

## Fictional account and checked daily contribution

All amounts, dates, references and events below are invented. The planned admission illustrates the evidence chain. It gives no actual tariff, observed financial status or current Goa procedure. Totals refer only to this account's contribution, with other patients excluded from the illustration.

**FIC-STAY-A** has a verified final bill of **₹35,000**. On **23 November 2026**, an advance of **₹20,000** is received in cash under **FIC-R-A** and applied to this stay. On **24 November**, the final bill leaves **₹15,000** due. A further cash payment of **₹15,000**, receipt **FIC-R-B**, is correctly applied.

| Check | Fictional amount | Required source evidence |
|---|---|---|
| Net bill | ₹35,000 | Final checked bill and attributable charges/adjustments. |
| Applied receipts | ₹20,000 + ₹15,000 = ₹35,000 | Each original receipt plus its same-stay application. Receipt and allocation are distinct records. |
| Patient balance | ₹35,000 − ₹35,000 = ₹0 | Verified bill-to-receipt reconciliation. |
| Prior-day collection contribution | ₹20,000 | First receipt, prior-day register, cashier acknowledgement and corresponding remittance. |
| Current-day collection contribution | ₹15,000 | Second receipt, current-day register, cashier acknowledgement and corresponding remittance. |
| Cumulative receipt/remittance contribution | ₹20,000 + ₹15,000 = ₹35,000 | Both days' linked records. Today's ₹15,000 must be compared with today's records. |
| External confirmation | Assume ₹35,000 confirmed across the two remittances | Distinct bank/government-credit evidence, invented for this example. A register entry alone supplies no external confirmation. |
| Refund and clearance | No refund in this example. Clearance remains a separate verification. | Zero balance gives no evidence of a clearance message or actual departure. |

The audit documents CBC collection and the cashier handover/remittance chain. The fictional receipt references, allocation records and bank confirmations are assumptions to test that chain, with their local fields unverified.

<a id="mismatch--correct-collection-wrong-admission-allocation"></a>

### Mismatch — correct collection, wrong admission allocation

Keep the same verified receipts and remittances, but suppose **FIC-R-B's ₹15,000** is applied to **FIC-STAY-B**. FIC-STAY-A then shows **₹35,000 − ₹20,000 = ₹15,000** due, while FIC-STAY-B has an unrelated **₹15,000** credit application. Hospital collections and confirmed remittances still total **₹35,000**. Matching those totals does not settle admission allocation.

Evidence to resolve the mismatch would include the original receipt's intended patient/stay, final bill, original application and its author/time, authorised correction decision and linked replacement application. Who may decide or post that correction is not established by the audit. CBC, cashier and verifying officer are documented roles, with no authority inferred to move money between patient accounts.

If an authorised correction were supported, its arithmetic would remove the **₹15,000** application from B and apply it to A. A's balance would become **₹0**, with total collections/remittances unchanged. The actual outcome remains unresolved until corrected records and communication to affected staff are verified.

For an overpayment instead, a credit balance and claim would require the separate approval/execution evidence in the [earlier refund example](refund-form.md#one-fictional-account-from-estimate-to-refund-claim). A failed/reversed transaction has its [own alternative path](refund-form.md#failed-or-reversed-payment-is-a-different-alternative). Neither is assumed in this allocation mismatch.

<a id="ordinary-control-and-narrow-ai-reading-hypothesis"></a>

## Ordinary control and narrow AI reading hypothesis

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets).

An ordinary control would compare each ward demand/final bill with the receipts and their applications, then reconcile the day's receipts to collection handover and remittance evidence. Exception records would identify the unmatched reference, amount, owner and resolution. This follows the audit's comparison points, with a current local checklist and correction authority still to obtain.

One AI hypothesis is **source-linked reading of scanned receipts/register entries** into a reconciliation review draft. The audit specifically names those records, and the refund-form study distinguishes patient, receipt and transaction references. The draft would cite source page/entry and retain uncertain characters. A human would verify each proposed association against originals and authorised admission records.

Compare manual review with the same approved local checklist plus assisted reading on invented packets. Measure missed or wrongly matched receipts, wrong-admission attribution, amount/date errors, false confirmation of remittance/refund and total verification/correction time. Exact identifier matching and arithmetic remain ordinary checks. No source demonstrates AI performance or permits a draft to post corrections or approve clearance. [CAG audit](https://cag.gov.in/webroot/uploads/download_audit_report/2020/04%20Chapter%20No.%2001%20of%20Audit%20Report%202018-19-0601793625c2511.34073872.pdf#page=9), [ICMR healthcare AI ethics guidance](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR)

<a id="first-self-pay-tranche-closeout"></a>

## First self-pay tranche closeout

Covered are the [candidate inventory](README.md), Motherhood's actual refund-request form and linked policy, separate ACTREC/clinic processes, and a concrete historical hospital collection audit with fictional reconciliation. The tranche is closed at this public-evidence level.

Current tariffs, estimate/bill/receipt formats, patient allocation, collection/provider settlement, refund execution, sign-off/correction rights and clearance communication remain local gaps. Current ledger architecture, insurer claims, clinical decisions and full finance operations are beyond this tranche. [Staff validation register](../../../research/deferred-field-validation.md#receipt-allocation-and-daily-collection-settlement)

<a id="recommended-next-candidate-inventory"></a>

## Recommended next candidate inventory

Proceed to **private insurer/TPA cashless admission and reimbursement** as the next research area. Use one planned inpatient admission as the cashless branch, from policy/member identification and hospital helpdesk receipt through a documented preauthorisation, query, denial or pending state. Keep later enhancement, discharge authorisation, patient share, hospital claim payment and deposit refund as distinct candidate boundaries.

Compare one self-pay reimbursement branch from the discharged patient's bill/receipt/summary packet to claim submission and documented acknowledgement, missing-document request, decision or pending state. Separate policyholder, insured patient, hospital, insurer and any TPA. A TPA role must be verified for the selected route.

Representative starting candidates are **P. D. Hinduja Hospital, Mahim**, for the helpdesk and published checklist/undertaking process, and **Star Health's current claims page** for an insurer-side comparison. Pages were read on 17 November 2026. Before mapping, verify the selected hospital/network arrangement, product/UIN, operative policy/version, any appointed TPA, current blank preauthorisation and reimbursement forms, and applicable current regulatory instructions. No specific partnership, eligibility, response deadline or coverage conclusion is established here. [Hinduja Medical Insurance & TPA Services](https://www.hindujahospital.com/medical-insurance-tpa/), [Star Health claims and form links](https://www.starhealth.in/claims/)

The next deliverable should be a candidate inventory, preserving the [admission](../../hospital-care/admission/README.md#first-admission-tranche), [discharge](../../hospital-care/discharge/README.md#first-planned-discharge-tranche) and self-pay evidence distinctions. No insurance workflow is implemented or submitted in this study.

<a id="validation-notes"></a>

## Validation notes

CAG's §1.8 was downloaded from its official domain and visually inspected on 17 November 2026. Printed pp. 7–8 are PDF pp. 9–10. The legacy saiindia.gov.in download timed out locally, while the same path on cag.gov.in was retrievable. All seven cited source URLs responded successfully. Local links, tables and account/day/allocation arithmetic were checked. No matched local receipt/register blank or contemporary card/provider procedure was verified, and the bounded artifact search ended at those gaps. All case data are fictional.

<a id="bill-payment-and-payer-route-navigation"></a>

## Bill payment and payer-route navigation

[Bill](entities/bill.md) and [payment](entities/payment.md) homes link these collection/allocation distinctions to [private-insurer settlement](../private-insurance/reimbursement-trace.md#query-assessment-advice-and-payment), [KASP payment/credit/allocation](../public-schemes/claim-settlement.md#payment-initiation-remittance-bank-credit-and-allocation) and [employer direct credit](../employer-arrangements/form7a-trace.md#fictional-direct-credit-comparison). Each payer trace links back to these homes. They are comparative financial relationships across scoped sources, not actual interoperability or the same entitlement/posting rules.

<a id="receipt-allocation-and-refund-home"></a>

## Receipt allocation and refund home

[Receipt/allocation/refund evidence](entities/receipt-allocation-and-refund.md) synthesizes the historical receipt/register/cashier/remittance roles and current allocation gaps, linking back to this audit and fictional wrong-IPD-admission example. Model-specific [private claim](../private-insurance/entities/claim-and-settlement.md), [KASP settlement](../public-schemes/entities/authorisation-claim-and-settlement.md) and [employer credit](../employer-arrangements/entities/agreement-entitlement-and-credit.md) remain separately sourced.

<a id="saved-self-pay-collection-allocation-and-refund-navigation-check-18-november-2026"></a>

## Saved self pay collection allocation and refund navigation check 18 November 2026

Accepted at source-purpose/unit/period learning-navigation limits only, not actual account/custody/external credit/allocation/refund/close. Two routes checked through saved field/mapping/source owners only; no original reopening, current finance/legal/source verification, private account access or new case/amount. Earlier fictional allocation/refund histories remain fiction and are not extended. Goa/WB/ACC-10 and hospital-group instructions are not one patient account or executed daily close.

**Bill/charge/collection reference to receipt/custody/allocation boundary.** [Goa described records/roles](#records-and-roles-supported-by-the-source) → [cash/bank/refund evidence layers](#cash-cardbank-and-refund-evidence) → [WB selected control/findings](daily-cash-handover-audit-candidate.md#exact-named-objects-roles-and-evidence-distinctions) → [allocation home](entities/receipt-allocation-and-refund.md#allocation-and-reconciliation) and [source register](../../../research/sources.md#self-pay-billing-evidence). Goa CAG2018–19 §1.8 printed7–8/PDF9–10 describes Jan2018–Feb2019 non-Goan inpatient ward demand/CBC online bill/GAR5/register/cashier/remittance, no matched bill/receipt/register blank or actual bank artifact. Goa2004 cash-controls evidence remains another historical audit. WB G&SS2013–14 §2.5.6.1 printed91–92/PDF4–5 and §§2.5.10.5–.6 printed102/PDF15 provide selected stated-process/aggregate findings, not inspected layouts/executed cash count, accepted custody or close. Mentioned charge serial/patient/bill/summary contents do not establish common keys or source correction rights. Separate system-report comparison is not independent underlying money evidence. SRDCH ACC-10 Issue01,7May2022 PDF166 is weekly source procedure, not an inspected BRS/current daily patient close or common hospital/college/hostel account. Correct patient/stay/service/purpose/period, counted custody, external credit and original/corrected allocation/accepted close remain missing. Balanced totals, source receipt names or signatures do not bridge those joins; no universal cutoff/accounting basis or permissions inferred.

**Refund applicant/approval/recipient to execution/allocation/close boundary.** [Motherhood exact blank fields](refund-form.md#form-in-displayed-visual-order) → [policy versus institutional processes](refund-form.md#policy-applicability-and-separate-facility-processes) → [refund execution gap](entities/receipt-allocation-and-refund.md#refund-request-approval-and-execution) → [source register](../../../research/sources.md#self-pay-billing-evidence). Saved group form was visually inspected17November2026 unfilled/unsubmitted, no displayed effective version or selected unit. Patient/UHID-MRN/IP-OP, claimed bill/date, payment/transaction/MH receipt and payer/relation differ from proposed account-holder/mode/claimed refund. No bill-number/item table, repeated-receipt scope, staff approval, approved amount/recipient, actual payout/allocation or settled acknowledgement inspected. Its undated online policy is booking-cancellation context, not a universal inpatient refund duty/clock. ACTREC return memo/final-bill adjustment and Hinduja published settlement/refund instructions are separate asserted routes, no Motherhood/ACTREC combined execution. Actual original receipt/realisation, person/applicant/recipient authority, competent approval, successful correct-beneficiary repayment and original/corrected bill/receipt application/close remain unverified. A request, declaration, signature, digital-success message, receipt or bank amount alone establishes none of the full chain. No actual money/private payee values, new refund/reversal, responsible-patient balance or eligibility derived.

<a id="cmc-outpatient-advance-credit-versus-external-refund-comparator"></a>

## CMC outpatient advance credit versus external refund comparator

**21 November 2026 — source-described patient-facing process, not an observed ledger.** [CMC Vellore FAQ](https://www.cmcvellore.ac.in/faqs/), selected OPAD questions1–11, general questions36/60 and online-payment failure questions8–11. No controlled issue/effective date was established; current local adoption, fees and time conditions were not verified or adopted.

| Stated process, paraphrased | Relationship to distinguish | Missing record/evidence |
| --- | --- | --- |
| OPAD holds an advance for that patient's future outpatient payments; loading, use and balance refund are separately described | Advance balance is not a performed service or itemised bill; the FAQ restricts its described use to that patient's payments | No inspected account/transaction layout, multiple-receipt allocation, debit/reversal history or actual balance |
| A doctor signs/cancels for an uncompleted-test refund; an OPAD holder is described as receiving account credit | Cancelled requested work, refund decision and internal account credit differ from money leaving the hospital | No actual signed decision, approver matrix, original charge/refund reference, duplicate prevention or completed credit |
| Balance refunds route to cash counters or Finance according to the FAQ's conditions | Internal credit and external payout are different purposes | Numeric conditions are not current rules here; identity/destination verification, payout record and bank/recipient confirmation uninspected |
| Original slips are presented to CARE staff for a final total outpatient bill | Consolidated billing evidence differs from each payment slip and account statement | No bill layout, charge completeness check, duplicate-slip treatment, credit-note or reconciliation record |
| Online deduction without confirmed booking has a stated refund path | Payment success, confirmed service booking and returned money differ | No live payment, automatic refund execution or contemporary guarantee verified |

**What this adds:** “refund” can describe a requested correction, a credit to a continuing patient advance account, or a payout; a consolidated bill is another record purpose. These are analytical distinctions from one institution's public help, not a decided wallet/ledger architecture or universal refund policy. The source's patient-specific use statement is not verified access enforcement or a rule assigning ownership/legal entitlement. The described doctor signature is not a complete software permission model.

**Limits:** no final hospital-stay closure or general bank/accounting close is established; this is outpatient advance help. The existing Motherhood request fields, ACTREC bill-return instructions and historical Goa collection audit are separate contexts. Do not stitch them into one observed financial trail. Tax/fee treatment, older balance conditions, wrong-patient allocation, disputed services, payer splits and actual refund/settlement remain Open. No real patient/account, payment/refund action or clinical advice.

**Discovery/inspection ledger:** one query `hospital patient advance final bill refund adjustment procedure`, domains `aiims.edu`,`gov.in`,`ac.in`. Existing CMC sourcing/training references were found, but no OPAD/FAQ financial trace; this newly selected FAQ original was opened once, then keyword-located within that same page. Selected bodies read, not the complete432-line FAQ. Other results, portal links, patient credentials, figures/pricing and unrelated clinical/immigration/policy content were not followed or adopted. No retries/alternate-domain copy, blank-field invention, new research file, AI hypothesis/schema/implementation or Git. All37AI U, staff feedback after build. Independent selected-body review accepted the source limits; the balance-use wording was corrected to avoid an ownership inference.
