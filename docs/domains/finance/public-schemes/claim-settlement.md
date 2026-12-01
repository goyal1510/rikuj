# Claim settlement

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="kasp-discharge-evidence-claim-review-and-hospital-receipt"></a>

# KASP discharge evidence, claim review and hospital receipt

Accepted at published-document research evidence level, 17 November 2026. The [registration/request-start trace](registration-trace.md) is accepted with identity, eligibility and configuration gaps retained. This closes the first scheme tranche **at published-document research evidence level**, not operational certification. Hospital context remains Government T.D. Medical College Hospital, Vandanam, Alappuzha. No portal, patient account, bank account or claim was accessed.

<a id="sources-and-page-convention"></a>

## Sources and page convention

All accessed 17 November 2026; PDF pages are used below.

- [SHA training index](https://sha.kerala.gov.in/?page_id=1115) links the **47-page provider baseline** ([manual](https://sha.kerala.gov.in/wp-content/uploads/2024/02/PMJAY2.0-TMS-Provider-Usermanual_v10.pdf)): revision list v10, 6 September 2023; release-details table says 9.0. Discharge pp. 23–27; claim §2.5 pp. 28–30. Printed/PDF numbering agrees.
- **Newer provider v12**, 10 January 2025, **43 pages** ([government-hosted NHA-authored manual](https://cdnbbsr.s3waas.gov.in/s3169779d3852b32ce8b1a1724dbf5217d/uploads/2025/02/202502241901320024.pdf)): discharge pp. 24–25, claim §2.5 pp. 26–27. It is a comparison, not verified Kerala adoption.
- **Payer v6**, 6 September 2023, **54 pages** ([SHA-linked manual](https://sha.kerala.gov.in/wp-content/uploads/2024/02/TMS-Payer.pdf)). Its printed page number is one less than PDF: CEX PDF 19–21/printed 18–20, CPD PDF 22–26, ACO PDF 30–34, SHA PDF 38–41. The mapping below identifies exact selected artifacts rather than implying every optional stage is used locally.
- [Kerala G.O.(Ms)No.19/2026/H&FWD, 15 January 2026](https://sha.kerala.gov.in/wp-content/uploads/2026/02/GO_MS_19_2026_15.01.2026-kasp-revised-guidelines.pdf), p. 2, **i(a–e) Accounting for claims; ii(a–b) Accurate accounting**. This current-year published government-hospital accounting order is not a package master, bank statement or case-level payment proof. No later replacement affecting these clauses was verified in the bounded check.

Relevant screens and the order's p. 2 were rendered and visually inspected. Sample patient names, IDs, procedures, rates and bank values are not reproduced. The [inventory's version/package/specialty boundaries](README.md#scheme-relationship-and-dated-evidence) and [authentication/consent conflicts](registration-trace.md#newer-guidance-and-unresolved-conflicts) remain open. No real package code or new monetary rate is introduced.

<a id="discharge-evidence-to-submitted-claim"></a>

## Discharge evidence to submitted claim

These are observed fields/actions, not a current mandatory-field or permission specification. Asterisks are qualified to the illustrated path. Clinical discharge decision, summary issuance, paper handover, actual departure and bed readiness remain distinct under the accepted [discharge study](../../hospital-care/discharge/summary-trace.md).

| Source position | Actual labels / documented sequence | Evidence boundary |
|---|---|---|
| Baseline pp. 23–25 | `READY FOR DISCHARGE`; `Discharge Type`; normal example `Discharge Stage`, `Surgery Date`, `Discharge Date`, `Post Surgery Photo with Doctor/PMAM`, `Discharge Summary`, `Feedback Form`, medicine-provision yes/no question and `Upload Medical Slip`; `SAVE`, `EDIT`, `DISCHARGE`. | The normal/after-surgery example shows asterisks on these entries. It does not establish that every medical admission requires surgery fields or that every current Kerala path has these requirements. Clinician-authored summary and scheme upload are different records. |
| Baseline p. 25; newer p. 24 | `DOWNLOAD MANGALKAMNA PATRA` and `Feedback Form`. Prose describes the beneficiary-signed satisfaction/feedback form returned to PMAM/Medco and uploaded during discharge. | Does not prove the form was signed, patient received clinical papers, all care was delivered, or a claim was paid. The actual downloaded blank/current local version was not verified. |
| Baseline p. 26; newer p. 25 | `Verify Patient`, `Select the Authentication Type`; baseline exception `Proceed without Aadhar Authentication`, `Discharge Consent`, `Consent Form`. Newer picture shows `Medical Superintendent Declaration Form (During Discharge)` and `Captcha`; its prose still calls for a discharge consent form. Success message describes patient discharged. | Preserve the document-label/prose difference. Underlying consent/declaration, signatory and exception permission remain unverified. The success message is a TMS event, not independently witnessed physical departure. |
| Baseline p. 27; newer p. 25 | Case appears under `Claims to be Submitted`; `Program ID`, `Registration ID`, `Registration Date` on case card. | Existing registration/person references carry forward; their equivalence to facility UHID/IP or a distinct claim/preauthorization ID is not established. No universal identifier crosswalk is inferred. |
| Baseline p. 29, `Claim Initiation Form` | `Amount and Incentive Details`; `Amount Claimed(as per the hospital bill)`; proposed/approved/requested quantity and package-cost columns; `Supporting Documents`: `Hospital Bill Number`, `Date`, `Hospital Bill`, `Any other document`; `SAVE`. | Billed, claimed and package-calculated amounts can differ. Sample finance rows do not demonstrate payment or correct clinical eligibility. Asterisks on bill/support fields describe this specimen, not today's universal document rules. |
| Baseline pp. 29–30 | `Post Operative Investigation`, `ADD`; document rows `Name`, `Upload`; options include investigation reports, detailed discharge summary, detailed ICPs and treatment details. `PREVIEW & CLAIM`, preview, `SUBMIT CLAIM`, `EDIT`, confirmation and successful-submission alert. | An uploaded file may be wrong, incomplete or superseded. A successful submission is not payer receipt, assessed payable, instruction or hospital bank credit. Current receipt/reference artifact remains missing. |

The provider claim screen still displays `Registration Number` and a `File Claim` breadcrumb tied to the case (baseline p. 29). Payer `CPD worklist` (PDF p. 21) displays `Case ID`, `Hospital Name`, `Submission Date` and `Treatment Plan`. These are observed labels, not proof that a registration ID, preauthorization reference and claim reference are separate or identical keys in today's implementation. Their exact crosswalk and a distinct current claim acknowledgement must be verified.

<a id="material-newer-provider-differences"></a>

### Material newer-provider differences

Version 12 p. 24 uses **`After Surgery/Treatment`**, **`Surgery/Treatment Date`**, and a discharge time entry alongside `Discharge Date`. The baseline p. 25 says `After Surgery`/`Surgery Date`. Its normal-discharge picture no longer shows baseline `Upload Medical Slip`, although medicine-provision and feedback requirements remain pictured. Absence from a screenshot does not prove abolition of a requirement.

Version 12 p. 26 labels the finance entry **`Amount claimed by hospital (As per bill)`**. Page 27 separates **`Hospital Bill Details`**, including **`Hospital Bill Amount`**, from that claimed amount. `Hospital Bill Number`, `Date` and `Hospital Bill` show asterisks; `Any other document` does not show the baseline asterisk in this picture. Its post-operative evidence table includes an `Action` column. Thus final bill amount is an explicitly visible field in the newer specimen; it must not be silently treated as identical to claimed/assessed amount. The newer p. 24 timeline also labels a `Payment Received` milestone; that UI label is not independent bank/claim-allocation proof. Neither version supplies current Vandanam field validation or a definitive local claim-query-response screen.

<a id="payer-review-query-and-approval-fields"></a>

## Payer review, query and approval fields

| Exact citation | Observed labels / responsibility | What it does not prove |
|---|---|---|
| Payer §2.3, PDF 19–21 | `CEX Worklist`; `Documents`, `Adjudication`; `Verification Status`, `Documents Checklist`, `CORRECT`, `INCORRECT`. Comparison includes `Verification Parameter`, `Date entered by Hospital`, `Date as per Document`, `Status` for admission, discharge and bill dates; CEX observations/LOS; `Action` (`Forward` illustrated), `Remarks`, `SUBMIT`. | CEX nontechnical/document review is not clinician attestation or cash settlement. Scroll-to-enable buttons in the manual do not demonstrate genuine review. Example “Correct (With few documents missing)” observations are counterevidence to treating a green mark/forward as a complete packet. |
| §2.4, PDF 22–26, especially **23–24** | CPD medical/document review; `Static details about procedure(s)`, `Actionable details`; `Approved Quantity`, `Deductions`, `Deducted Amount`, `Amount Approved`, `Action`, `Reason`, `Remarks`, `Document Status`. Deduction popup: `Deduction Type`, `Amount`, `Reason`, `SAVE`/`CANCEL`. Summary includes `Amount claimed by hospital (as per bill)` and `Claim amount approved (After technical evaluation)`. | Visible administrative controls are not authority for unqualified staff/AI to judge treatment. A query, deduction, technical approval and final payable are distinct. No sample deduction or medical criterion is applied to the fictional case. |
| §2.6.1, PDF **33–34** | ACO review; observations include `Bank Account Details as per HEM records`, `TDS details as per HEM records`, duplicate-bill check and `Recovery amount adjusted`; `Action`, `Remarks`, `SUBMIT`/`CANCEL`. | Master-bank validation is not a transfer instruction or beneficiary/hospital credit. No real account/IFSC value is copied. ACO permission and tax/recovery rules are not verified for this hospital. |
| §2.7.1, PDF **39–41** | SHA considers previous recommendations, package actions and amounts. Totals distinguish `Claim amount approved (After technical evaluation)`, `TAT penalty (Calculated)`, `Recovery Amount Adjusted`, `Amount Payable (After adjustment)`, `Net Payable Amount`, `TDS Deduction`; final `Action`, `SUBMIT`/`CANCEL`. Text lists `Approve`, `Query to CPD`, `Query to ACO`; pictured dropdown also includes `Reject`. | Text/picture differences remain visible. Technical approval is not necessarily final net payable. Optional committee/configured paths and state authority are not inferred from the generic manual. A dropdown value is not a signed/current decision or payment artifact. |

For a hospital evidence query, seek the actual query reference/text, requested source, route/recipient, responsible custodian, reviewed response and payer acknowledgement. The manuals establish query actions but do not fully specify today's Kerala hospital response fields or turnaround rules. A query to CPD/ACO is an internal review route, not automatically the same as a request to the hospital. Do not invent a mandatory reason field or a deadline where the current artifact is missing.

<a id="payment-initiation-remittance-bank-credit-and-allocation"></a>

## Payment initiation, remittance, bank credit and allocation

An actual **case-level payment-related specimen** is visible in payer §2.6.2, **PDF p. 34/printed p. 33**, `Green Channel Log`. It displays `Case Id`, `Status`, `Green Channel Amount`, `Transaction Id`, `Payment Send Date`, `Paid Date`, with log columns `Sr. No.`, `Date`, `Payment Status`, `Remarks`, `Transaction Amount`. The sample status is payment **initiated**, and its paid date is not applicable. These are real screen labels from the manual, not invented bank/remittance fields.

This is a **Green Channel** illustration. Its applicability, percentage, timing and actual operation in Kerala/Vandanam were not verified; it is not adopted as the ordinary fictional payment route. Initiation or a transaction reference does not prove hospital receipt, even in that specimen.

Payer §2.6.3 **PDF p. 36/printed p. 35** and §2.7.2 **PDF p. 42/printed p. 41** describe operational dashboards with counts/amounts for claims paid, claims sent for payment and funds received/available/required/requested. These aggregates and public scheme payout totals are **not patient/case-level settlement evidence**. A hospital's empanelment listing is also not payment proof.

| Separate evidence | What must be established; specimen status |
|---|---|
| Final assessment/approval | Correct case, amounts, adjustments, decision authority and communicated outcome. Dated payer fields exist; actual current hospital decision/advice format remains unverified. |
| Payment instruction | Authorized direction to send a stated amount to a verified hospital account against the claim/batch. No current normal-route instruction blank was verified. Green Channel initiation is only the bounded illustration above. |
| Remittance/allocation advice | Which claims and amounts a transfer covers, including deductions/withholding/adjustments where applicable. No current Kerala/Vandanam blank verified; do not invent its field names. |
| Hospital bank credit | Independent evidence that money reached the intended hospital account, with a usable transfer link. No actual bank record accessed. A payer “sent” or “paid” flag alone is not that evidence. |
| Claim-level hospital allocation | Accounts links confirmed credit/remittance to the correct claim and preserves unresolved amounts and correction history. No local allocation/register specimen or edit permissions verified. A bank credit without a reliable crosswalk does not close this case. |

<a id="current-year-kerala-accounting-responsibility"></a>

### Current-year Kerala accounting responsibility

[Order 19/2026, p. 2](https://sha.kerala.gov.in/wp-content/uploads/2026/02/GO_MS_19_2026_15.01.2026-kasp-revised-guidelines.pdf#page=2), **i(a–e)**, makes the superintendent responsible for uploading claims and ensuring receipt, defect/rejection follow-up and monitoring with a designated nodal officer. Eligible amounts, full/partial approvals, rejected amounts and amounts received must be separately recorded. Unjustified rejection is pursued through district/state grievance channels specified there. **ii(a–b)** requires audited receipts in a separate account operated by Superintendent/RMO with Lay Secretary or another administrative officer, rather than the HMC/HDC/HDS account.

This is the accountability evidence for follow-up, not proof that the selected hospital has reconciled any particular claim. The format of its register, bank mandate, responsible staff delegation, reconciliation approval and unallocated-credit procedure remain staff questions.

<a id="conditioned-fictional-50000-case-and-query"></a>

## Conditioned fictional ₹50,000 case and query

Continue the inventory's **FIC-KASP-IP-01**, not a new rate or real package. Retain its assumptions: correct verified beneficiary/member and stay, sufficient entitlement, approved hospital specialty, one fully covered hypothetical **₹50,000 bundle**, required consent/clinical evidence, no beneficiary contribution or outside-bundle service. For this calculation additionally assume **no incentive, tax withholding, penalty, recovery or other deduction**. These are illustrative assumptions, not established Kerala rules or an actual tariff.

Keep separate fictional references for the facility UHID/IP stay, TMS registration, preauthorization, claim, query/response and transfers; no real-looking identity/bank numbers are generated. Their actual system crosswalk remains open. In this example only:

- final hospital bill = **₹50,000**;
- hospital claim submitted = **₹50,000**;
- assumed technical assessment = **₹50,000**;
- assumed final amount/net payable after zero adjustments = **₹50,000**.

Their equality is an assumption, **not an equivalence rule for these fields**. Preauthorization was a different earlier decision, not a second payment or guarantee that the final claim will be admitted.

**Missing discharge-evidence query:** after the clinical team issues the discharge summary, the scheme discharge/claim packet contains a truncated scan that omits a page of that existing summary. The clinician/records custodian verifies the original and correct version; the coordinator supplies the missing page against the documented hospital-facing query and retains response receipt. Do not change the diagnosis/date to clear the query, fabricate a signature or create a duplicate claim. If clinical content actually needs amendment, use the authorized amendment process and preserve both versions; this research does not invent that local process.

PMAM/Medco coordinates the administrative response; clinical source authors/custodian verify their evidence. The superintendent/designated nodal officer monitors unresolved claims under the 2026 order and follows up with the responsible scheme team. The exact current routing, permissions, query form and response deadline remain unverified. Query receipt is neither final rejection nor beneficiary debt.

After the response, assume a distinct recorded final assessment/advice admits ₹50,000. Two hypothetical authorized transfers of **₹30,000** and **₹20,000** follow. Each needs instruction/remittance and actual bank credit, then correct claim allocation. They are **staged receipts on a fully admitted claim**, not a ₹20,000 deduction or a new instalment rule.

| Checkpoint | Financial evidence and hospital position | Beneficiary |
|---|---|---|
| Claim submitted, discharge scan queried | Billed/claimed ₹50,000; final payable not yet established; received/allocated ₹0. Track requested amount, not a proven bank receivable from submission alone. | ₹0 under retained covered-case assumptions. |
| Assumed final approval, before instruction/credit | Payable ₹50,000; received ₹0; **₹50,000 pending**. Approval record is not money. | ₹0. |
| First instruction/remittance for ₹30,000, before credit | Sent/instructed ₹30,000; bank credit ₹0; allocated ₹0; **₹50,000 not yet received**. | ₹0; the scheme amount does not become patient debt. |
| First bank credit confirmed, allocation not yet posted | Bank has ₹30,000; **₹20,000 cash still expected**. Case allocation remains ₹0, so a case ledger could still show ₹50,000 until corrected/reconciled. The ₹30,000 unallocated difference must be explained, not paid or claimed twice. | ₹0. |
| First credit linked/allocated | Cumulative received/allocated ₹30,000; **₹50,000 − ₹30,000 = ₹20,000 pending**. | ₹0. |
| Second ₹20,000 credit confirmed and allocated | Cumulative **₹30,000 + ₹20,000 = ₹50,000**; payable less allocated receipts **₹0**. Closure needs both credits and their correct case allocation, not only “approved/paid” status. | Paid/owed ₹0; refund due ₹0. |

If only ₹30,000 arrives, leave ₹20,000 unresolved for scheme/hospital follow-up. If an advice instead admitted only ₹30,000, that would be a **partial assessment** requiring its own reason and review, not the staged-receipt scenario above. Neither establishes patient liability by itself. Actual applicable contribution/exhaustion rules remain scoped as in the [inventory](README.md#beneficiary-payment-boundary).

<a id="narrow-ai-assessment"></a>

## Narrow AI assessment

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets).

A possible administrative use is a **source-linked packet/query summary**: list the requested discharge page, identify which version/page is attached, preserve query/response references and point a reviewer to the exact supporting source. It must leave absent evidence absent, distinguish queried/approved/instructed/credited/allocated states and label ambiguity rather than declare compliance or payment.

Compare against a staff checklist, deterministic page-count/reference/amount reconciliation and direct transfer of verified claim/bank-allocation data. Those simpler tools can detect a missing page or compute ₹50,000 − ₹30,000 without AI. Test fictional packets for truncated or wrong-stay summary, superseded scan, repeated query, unsupported “paid” status, one remittance covering several cases and bank credit allocated to the wrong case. Measure missed defects, false completeness/payment claims and reviewer correction time. Authorized staff verify originals and final summaries; AI must not amend clinical content, approve deductions, change bank details, submit, close a claim or shift unpaid money to the patient. No local benefit is established; the existing [ICMR AI ethics reference](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR) supplies research context, not operational approval.

<a id="first-scheme-tranche-closeout"></a>

## First scheme tranche closeout

Closed **at published-document research evidence level** on 17 November 2026. This trace and closeout are accepted at this evidence level; live operational validation is not complete.

| Covered | Material evidence still missing |
|---|---|
| One state relationship and named public hospital; dated BIS/provider/payer artifacts and newer provider comparison. | Current hospital build, actual source eligibility/identity crosswalk, active roles and consent/authentication-exception forms. |
| Search/registration and bounded preauthorization start; clinical discharge evidence to claim/query/assessment; visible deduction, accounts/SHA and payment-log labels. | Current package master, specialty permission and evidence rules; actual query routing, valid full packet, current decision/advice and normal-route payment instruction. |
| 2026 government-hospital accounting responsibility; conditioned staged-receipt arithmetic separating approval, credit and allocation. | Bank/remittance/claim-allocation blanks, local register/reconciliation approval, withholding/adjustment rules and evidence of any real case closure. Public counts/lists do not fill these gaps. |
| Administrative AI hypotheses compared with checklist/rules/direct transfer. | Measured accuracy, false-match/completeness risk, approved data access and staff permissions. |

Counterevidence is retained: “correct” observations despite missing documents, newer/older upload-label differences, text/screens that disagree, initiation with no paid date, and aggregate payment totals without case proof. None is silently converted into a resolved local rule. See [staff questions](../../../research/deferred-field-validation.md#kasp-claim-assessment-and-hospital-receipt).

<a id="recommended-next-area"></a>

## Recommended next area

Recommend **cross-facility referral/transfer** next, as a bounded candidate inventory after this review. Existing [self-pay](../self-pay/collection-settlement.md), [private insurance](../private-insurance/reimbursement-trace.md) and this scheme tranche now compare three funding/document routes and payment recipients. All retain local operational gaps, but none yet establishes receiving-facility acceptance or transfer of clinical responsibility.

| Alternative | What the next inventory would test |
|---|---|
| **Cross-facility referral/transfer — recommended** | One named sending/receiving setting: referral request versus acceptance, receiving capacity, record/transport handoff, patient/representative communication, departure/arrival and who follows up while responsibility changes. Distinguish funding/authorization from acceptance of care. Use a fictional ordinary transfer and one unaccepted/missing-record exception. |
| Employer/corporate agreements | A useful later contrast for contractual eligibility/credit, guarantee letters, authorization limits, employee/dependant identity, invoice submission and employer payment. It would add another payer-contract boundary to the financial comparisons already developed. |

The transfer choice is a research-priority judgment, not evidence of any institution's transfer procedure or a clinical recommendation. No hospital pair, new inventory, outreach or implementation has been started. Existing gaps remain in the tracker rather than being treated as closed by changing areas.

The first KASP tranche and its separate claim, payment-instruction, bank-receipt and allocation evidence were accepted on 17 November 2026. The next [cross-facility referral/transfer candidate inventory](../../../journeys/referrals-and-transfer/README.md) is now ready for review; local operational gaps above remain open.

<a id="bill-and-payment-research-navigation"></a>

## Bill and payment research navigation

[Bill home](../self-pay/entities/bill.md) and [payment home](../self-pay/entities/payment.md) link back to this scheme's query/approval/remittance/credit/allocation distinctions. [Self-pay collection](../self-pay/collection-settlement.md#cash-cardbank-and-refund-evidence), [private reimbursement](../private-insurance/reimbursement-trace.md#query-assessment-advice-and-payment) and [employer credit](../employer-arrangements/form7a-trace.md#fictional-direct-credit-comparison) remain separately scoped comparisons. No patient liability, common ledger, equivalent entitlement or actual exchange is inferred.

<a id="scoped-financial-entity-navigation"></a>

## Scoped financial entity navigation

[KASP authorisation/claim/settlement](entities/authorisation-claim-and-settlement.md) owns the scheme synthesis while [beneficiary/entitlement](entities/beneficiary-and-entitlement.md) remains a separate prerequisite. [Receipt/allocation/refund](../self-pay/entities/receipt-allocation-and-refund.md) links actual recipient credit and case allocation across separately scoped payer routes; neither aggregate totals nor a green status establishes this hospital's case receipt.
