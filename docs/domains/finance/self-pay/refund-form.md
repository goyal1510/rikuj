# Refund form

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="charges-funding-payments-and-reconciliation-fields"></a>

# Charges funding payments and reconciliation fields

<a id="charges-funding-payments-and-reconciliation-working-field-inventory"></a>

## Charges funding payments and reconciliation working field inventory

**23 November 2026 — area5 common foundation.** **S** = scoped observed field concept; **D** = described process/role; **C** = candidate common information. Many S payment/bill labels come from a refund-request blank, not actual issued bills/receipts. Original field purpose/version stays in its owner. These grouped concepts are not tables, atomic columns, required fields or a full accounting/claims specification.

Record estimate/charge/bill, authorisation/claim/decision, collection/advance, allocation, internal credit, external refund, custody/bank movement and reconciled position distinctly. Patient, payer, employer/scheme, applicant and refund recipient need not be one person. No tariff, entitlement, tax/interest/debt rule, payer order, clinical gate, approval limit, ledger model, status taxonomy or automation is chosen. No private accounts or financial actions are used.

<a id="financial-subject-and-source-account-context"></a>

### Financial subject and source account context

[Bill meaning](entities/bill.md), [patient/payer separation](entities/receipt-allocation-and-refund.md), [outpatient advance context](collection-settlement.md#cmc-outpatient-advance-credit-versus-external-refund-comparator). No universal ledger/account structure is chosen.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Patient and local source-reference context | Know whose care the financial records concern | Financial intake / source records | S/C; identifiers on refund request, associations candidate |
| OPD attendance IPD stay or other relevant care context | Distinguish the particular work from continuing person | Financial / clinical source functions | S/C; source IP/OP prompts do not prove allocation |
| Issuing party facility and site | Identify who raises the financial document | Financial function / source record | S/C; location prompts observed, financial authority not inferred |
| Financial account or balance-source context | Know which source maintains the particular position | Financial function | C; no account-per-person/stay or posting-authority policy |
| Patient payer sponsor and agreed-responsibility context | Separate care subject from relevant funding parties | Financial intake / agreed source | S/D/C; paid-by/relationship observed, no liability inference |
| Relevant period agreement and source evidence | Understand which financial arrangement applies | Financial/arrangement function | C; no current benefit or statutory rule |
| Currency and amount context | Keep unlike monetary meanings distinct | Financial/source function | S/C; rupee amount labels observed, no conversion policy |
| Opening carried balance and verification context | Explain a starting position where applicable | Financial/checking function | C; no opening-balance cutover/ledger design |

<a id="service-charges-tariff-and-estimate-context"></a>

### Service charges tariff and estimate context

[Tariff/version observations](tariff-grid-trace.md), [consumable service evidence](../../support-operations/procurement/issue-payment-closeout.md). A rate-card row is not an inspected patient bill line.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Service/item description and source association | Identify the relevant charging basis | Charge/clinical/service function | C; service/order alone does not create a charge |
| Quantity unit and service-period context | Explain what an intended charge concerns | Charge function | C; no universal bed-day/service-unit calculation |
| Tariff or agreed-rate version/category | Retain the source rate context | Financial/price-maintaining function | S/C; tariff grid observed, applied bill association candidate |
| Applicable price/date/context as stated | Separate listed rate from actual agreed applicability | Financial function | C; no current fee entitlement or rate selected |
| Estimate amount scope and date | Distinguish proposed cost from issued bill | Estimating/financial function | D/C; estimate procedures described, no universal template |
| Package included/excluded item context | Explain relevant agreed bundle boundaries | Financial/arrangement function | S/D/C; narrow source inclusion not a full package contract |
| Recorded concession assistance or adjustment context | Keep source decision and financial effect distinct | Relevant financial/assistance function | D/C; not automatically free care or eligibility |
| Tax levy rounding or other component if stated | Retain separately supplied financial components | Relevant financial function | C; no tax applicability/rate/calculation advice |
| Charge clarification correction or duplicate context | Explain a questioned item with original source | Financial/service review function | C; no billing-edit or automatic charge-posting rule |

<a id="bill-document-and-amendments"></a>

### Bill document and amendments

[Refund-request bill prompts](#form-in-displayed-visual-order), [bill source limitations](entities/bill.md#observed-fields-and-evidence-limits). Bill Amount/Date on a refund request are not an inspected issued itemised bill.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Bill reference and issuer context | Identify the relevant financial document | Billing/source function | C; no bill-number field on selected refund form |
| Bill date and issue/amendment meaning | Keep relevant document events distinct | Billing/source function | S/C; Bill Date prompt observed, exact event meaning not universal |
| Bill amount and gross/net/context meaning | Understand the amount being stated | Billing/source function | S/C; source request amount not verified final total |
| Bill lines and charge associations | Explain underlying item/period evidence | Billing/checking function | C; no universal itemised bill layout inspected |
| Interim final amended or consolidated context | Distinguish different document purposes | Billing/checking function | D/C; no global bill-state enum |
| Patient and responsibility allocations | Relate the bill to the relevant care/funding position | Financial function | C; no prescribed split/order or liability decision |
| Original/replacement/credit-note association | Keep financial corrections understandable | Financial review function | C; no automatic cancellation or overwrite policy |
| Review approval and issued-recipient context | Separate prepared checked issued and received documents | Billing/checking/issuing functions | D/C; no final approval matrix or actual receipt |

<a id="optional-insurance-scheme-employer-and-assistance-arrangements"></a>

### Optional insurance scheme employer and assistance arrangements

[Private policy/beneficiary](../private-insurance/entities/policy-and-beneficiary.md), [KASP](../public-schemes/registration-trace.md), [employer route](../employer-arrangements/form7a-trace.md), [assistance](README.md#government-patient-assistance-beside-self-pay-and-other-payer-routes). Source scopes differ.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Payer scheme employer or sponsor identity | Identify the relevant funding source | Patient / financial intake / source record | S/D; no common entitlement classification |
| Policy member beneficiary or employee references | Keep member/account/issuer context | Patient / source / financial intake | S; reference does not prove active entitlement |
| Beneficiary relationship and applicable period | Understand whom the supplied arrangement concerns | Financial intake / source record | S/D/C; no identity/relationship verification rule |
| Relevant site network/agreement context | Distinguish facility participation from patient entitlement | Arrangement / financial function | D/C; no universal participation requirement |
| Request and supporting document associations | Identify evidence supplied for a financial decision | Submitting/reviewing function | S/D/C; no compulsory universal packet |
| Authorisation credit/assistance decision and source | Keep permission/credit decision separate from payment | Deciding/source / financial function | S/D; no actual funds or guaranteed final approval |
| Approved scope amount/limit and change context | Retain the source-stated financial scope | Financial/source function | S/D/C; no recommended limit/package/clinical eligibility |
| Several relevant arrangements and outstanding clarification | Avoid assuming a single payer per person/care period | Financial intake/review function | C; no payer-order or combined-benefit rule |

<a id="claims-responses-and-third-party-balances"></a>

### Claims responses and third party balances

[Private reimbursement](../private-insurance/reimbursement-trace.md), [KASP claim/settlement](../public-schemes/claim-settlement.md), [employer fields](../employer-arrangements/form7a-trace.md). Clinical/care consent remains a separate purpose.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Claim/invoice submission reference and care source | Identify the particular request for payment | Submitting/financial function | S/D/C; references retain source meanings |
| Claimed amount and supporting-bill context | Separate request from adjudicated/payable amount | Submitting function | S/D/C; no actual accepted claim implied |
| Submission date channel and recipient | Understand where the packet went | Submitting function | D/C; no universal timely-filing deadline |
| Evidence/attachment version and completeness context | Understand what was submitted or still missing | Submitting/reviewing function | S/D/C; no fixed packet requirement |
| Query rejection adjustment or decision source | Keep external response and requested correction distinct | Deciding/source / financial function | D/C; no chosen internal/external status taxonomy |
| Decision scope amount/reason and revised submission | Explain change without losing original context | Relevant source/review function | D/C; no universal appeal/coverage rule |
| Payment advice/remittance and actual receipt association | Keep payer statement separate from credited money | Financial function | D/C; no automatic settlement from approval/advice |
| Unresolved difference and responsible follow-up | Explain remaining third-party work | Responsible financial/coordination function | C; no collection strategy/deadline or authority chosen |

<a id="advances-collections-receipts-and-allocations"></a>

### Advances collections receipts and allocations

[Observed refund-request payment prompts](#form-in-displayed-visual-order), [cash/settlement distinctions](collection-settlement.md#cash-cardbank-and-refund-evidence). S labels here are claim/request fields, not evidence of an actual issued receipt.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Original amount paid or collected context | Understand the stated money movement | Payer / financial/source function | S; claimed Amount Paid not verified collection |
| Paid-by person and relationship | Distinguish patient from person funding the transaction | Payer / intake function | S; no automatic guarantor/refund authority |
| Payment mode and channel | Retain the stated collection route | Payer / financial function | S; untouched form defaults not real transactions |
| Hospital receipt reference | Identify separately issued receipt context | Payer / financial/source function | S; observed MH Receipt prompt, not issued specimen |
| Transaction reference and date | Keep bank/provider reference separate from hospital receipt | Payer / financial function | S/C; date supplied does not prove success/settlement |
| Advance balance and intended later use | Distinguish prepayment from a charge or allocated bill | Financial function | D/C; OPAD described, not a decided wallet architecture |
| Amount applied to the particular bill/account | Explain correct allocation independently of collection total | Financial function | C; may split across relevant documents |
| Unapplied partial or wrong-context payment | Keep remaining/misallocated money understandable | Financial review function | C; no automatic write-off or patient transfer |
| Allocation/correction author time and source | Attribute a meaningful application or change | Financial checking/recording function | C; no ledger schema or immutable-event rule |

<a id="credits-refunds-reversals-and-disputed-corrections"></a>

### Credits refunds reversals and disputed corrections

[Refund request fields](#form-in-displayed-visual-order), [account credit versus payout](collection-settlement.md#cmc-outpatient-advance-credit-versus-external-refund-comparator). These are different financial purposes.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Requested refund amount/reason and original context | Separate claim from approved/repaid money | Claimant / financial function | S; observed request fields |
| Supporting bill receipt transaction or return evidence | Relate the request to its stated source | Claimant / reviewing function | S/D/C; authenticity/current authority not presumed |
| Requested payee/refund account and relationship context | Distinguish payer patient applicant and proposed recipient | Claimant / reviewing function | S; no entitlement inferred from account ownership |
| Requested channel and destination details | Identify where repayment is proposed | Claimant / financial function | S; empty bank fields observed, no payment action |
| Checked decision approved amount and relevant actor | Separate review/approval from claimant request | Relevant financial review function | C; no fixed approval limits/access rules |
| Internal account credit and associated reversal context | Distinguish patient-balance adjustment from external payout | Financial function | D/C; no accounting recognition or posting design |
| External repayment execution and confirmation | Keep payment instruction from actual recipient/bank confirmation | Financial function / source | C; no presumed completed refund |
| Failed payment reversal/chargeback or duplicate context | Explain original versus corrective money movement | Financial review function | C; no card/network rule or automatic double posting |
| Dispute pending clarification and resulting correction | Keep unresolved amount/reason/source visible | Responsible financial function | C; no legal dispute/collection policy |
| Original revised and recipient-notice association | Explain what changed and who received it | Financial/issuing function | C; no automatic bill/receipt/clinical change |

<a id="custody-deposits-settlement-and-bank-reconciliation"></a>

### Custody deposits settlement and bank reconciliation

[Cash handover evidence](collection-settlement.md#records-and-roles-supported-by-the-source), [bank reconciliation procedure](../accounting/bank-reconciliation-procedure-trace.md). A deposit/settlement can relate to several collections.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Collection register/batch and source receipts | Understand which money is being accounted for | Collector / financial function | D/C; no universal cashbook layout |
| Handover/custodian acknowledgement | Separate collection from transfer of physical custody | Collector / receiving cashier/function | D/C; no actual cash received inferred |
| Bank/deposit/settlement reference and date | Identify external movement evidence | Financial/source function | D/C; no provider-specific settlement rule |
| Gross amount net credit and stated differences | Explain fees/deductions/timing if relevant | Financial/checking function | C; no fee/rate/tax advice |
| Matched receipts/batches and allocated credits | Reconcile the relevant source records | Financial/checking function | C; bank credit alone does not identify a patient bill |
| Unmatched unapplied or reversed movement | Keep differences open without inventing payment | Financial review function | C; no auto-adjustment policy |
| Reconciliation period preparer/checker and evidence | Attribute a particular review | Financial/checking function | S/D/C; source procedure, not a complete universal form |
| Resolved difference source and remaining work | Explain change and continuing responsibility | Relevant financial function | C; no completion inferred merely from total agreement |

<a id="outstanding-responsibility-and-follow-up"></a>

### Outstanding responsibility and follow-up

Reuse patient/funding/arrangement and bill concepts. This is the common balance/communication context, not a full billing-company workflow, debt policy or automated queue.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Relevant responsible party and basis | Explain to whom a claimed outstanding amount relates | Financial review function | C; no automatic patient liability after payer query |
| Original current and disputed amount contexts | Keep stated balance components understandable | Financial/source function | C; no ledger formula or financial advice |
| Supporting bill decision receipt and allocation evidence | Understand why money remains claimed | Financial review function | C; not an actual verified receivable |
| Pending payer query/documents/approval context | Explain unresolved third-party work | Financial/coordination function | D/C; funding approval is not paid settlement |
| Relevant contact and communication purpose | Keep payer/guarantor/patient contact roles separate | Financial communication function | C; no blanket record disclosure or debt-contact right |
| Recorded action response and next responsible work | Attribute follow-up without fixed queues/statuses | Responsible financial function | C; no collection frequency/deadline selected |
| Revised responsibility or dispute-resolution context | Keep later decisions separate from prior claims | Relevant reviewing function | C; no automatic transfer/write-off/refund rule |
| Financial-position notice to relevant recipient | Distinguish communicated position from clinical decision | Financial/receiving function | C; no universal care/discharge blocking rule |

<a id="period-review-opening-balances-and-financial-close"></a>

### Period review opening balances and financial close

[Finance owner](../accounting/README.md), [invoice evidence versus paid credit](../../diagnostics/laboratory/independent-collection-centre-candidates.md#esic-home-collection-rejection-recollection-and-invoice-comparator). This remains a working data map, not accounting instructions.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Scope and period being reviewed | Know which source balances/events are compared | Financial/checking function | C; no mandatory day/month/year close design |
| Opening balance evidence and carried differences | Understand the starting point independently | Financial/checking function | C; no unverified imported balance treated as fact |
| Charges bills receipts credits and allocations in scope | Relate relevant source totals and detail | Financial/checking function | D/C; matching sums alone can hide wrong allocation |
| Outstanding refund third-party and supplier obligations | Keep open obligations explainable at period boundary | Financial/checking function | C; no requirement that every balance be zero |
| External credit/custody and reconciliation evidence | Separate institution records from external confirmation | Financial/checking function | D/C; no actual bank/recipient proof inferred |
| Difference explanation adjustment and authorisation context | Attribute a supported correction or unresolved difference | Relevant financial review function | C; no control-policy/approval-limit selection |
| Review result responsible function and supporting record | Document what has/has not been reconciled | Financial/checking function | C; no certified financial close or audit opinion |
| Later correction and next-period context | Understand meaningful amendments/carry-forward | Financial function | C; no journal design, lock or reopening policy |

<a id="financial-interpretation-and-boundary"></a>

### Financial interpretation and boundary

One receipt may be unapplied or split; a bill may have several receipts/payers; a deposit/settlement may combine several transactions. These are relationships to understand, not chosen cardinalities. Gross/net, claimed/approved, collected/credited and account-credit/external-refund meanings cannot be silently exchanged. A patient advance is not by itself an itemised charge, allocated payment or current entitlement.

Source-specific repeat-cost and funding clauses remain separate; no universal private-insurance/scheme/employer rule follows. Do not use agreement of totals as proof of correct patient/stay allocation, or a payment/approval screenshot as proof of bank credit. Clinical decisions, document release and actual departure keep their own scope.

Use [area5 flow](README.md#charges-funding-payments-and-reconciliation-workflow-review) and [logical mapping](entities/receipt-allocation-and-refund.md#working-financial-relationships). Stop when common information, responsibility, source/destination, relationships and exceptions are explainable; actual local amounts/contracts/settlement and every financial rule are not research gates. No new source search, schema, implementation or financial recommendation; all37AI hypotheses U.

<a id="earlier-source-specific-refund-request-trace"></a>

## Earlier source-specific refund request trace

<a id="motherhood-refund-request-payment-evidence-and-reconciliation"></a>

This follows the accepted [self-pay candidate inventory](README.md#candidate-inventory). The earlier URL now redirects in the browser to **Refund Request Form** on Motherhood Hospitals India's own site. The unfilled form was visually inspected on 17 November 2026. No form version or effective date was displayed. Location and city remained unselected. It is a hospital-group form whose selected-unit applicability and local processing need confirmation. [Current form](https://www.motherhoodindia.com/refund-request-form/), [earlier address](https://www.motherhoodindia.com/online-payment-privacy-policy-form/)

<a id="form-in-displayed-visual-order"></a>

## Form in displayed visual order

At the inspected desktop layout, the form has six rows of four labelled controls, read left to right, followed by a declaration and Send button. The table preserves that order. No mandatory-field marks were visible. Requiredness, conditional fields and submission validation were not tested.

| Visual position and actual label | Record purpose | Evidence limit |
|---|---|---|
| Row 1 — **Location** | Selected hospital unit. | A selection requires confirmation against the bill/receipt issuer. |
| **City** | City selection. | Consistency with the unit remains to verify. |
| **State** | State entry. | No verified automatic link to unit/city was established. |
| **Name of the Patient** | Patient named in the request. | Name alone leaves the account association unresolved. |
| Row 2 — **UHID/ MRN No.** | Hospital patient reference. | Its issuer and relationship to the specific stay require source records. |
| **IP/OP No.** | Inpatient/outpatient reference. | The form permits both settings, with no visible separate bill-allocation record. |
| **Bill Amount** | Claimed billed amount. | Gross/net/final interpretation needs the actual bill. No bill-number box or itemised lines are visible. |
| **Bill Date** | Date attributed to that bill. | It leaves issue, amendment and settlement times separate. |
| Row 3 — **Payment Mode** | Mode attributed to the original payment. | Cash was the untouched default. It establishes no real payment mode. |
| **Transaction Reference No.** | Reference for the payment transaction. | A reference leaves success, reversal and hospital realisation to verify. |
| **MH Receipt No.** | Hospital receipt reference. | It is separate from the transaction reference and stay reference. |
| **Date of Payment** | Date attributed to payment. | Actual receipt, posting and settlement dates require their records. |
| Row 4 — **Amount Paid (Rs.)** | Amount stated as paid. | Per-transaction versus aggregate meaning is unspecified. There are no repeated receipt rows. |
| **Paid by: Name** | Person who paid. | Payment evidence and authority remain to check. |
| **Relation** | Payer's relationship. | Parents was the untouched default. It verifies no relationship or refund entitlement. |
| **Refund Claimed (Rs.)** | Amount being requested. | Approval, liability and actual repayment require separate evidence. |
| Row 5 — **Mode of Refund** | Requested repayment channel. | NEFT was displayed by default. No executed payout follows from it. |
| **Reason for Refund** | Claimant's explanation. | No reviewer decision or authorised adjustment is recorded here. |
| **Mobile Number** | Contact information. | Identity, ownership and permitted communication remain to verify. |
| **Correspondence Address** | Contact address. | It establishes no bank destination or recipient authority. |
| Row 6 — **A/C Holder Name** | Proposed refund account holder. | Whether the holder may receive this refund needs verification. |
| **Bank A/c No.** | Proposed destination account. | This research names the empty field only. |
| **IFSC Code** | Bank routing information. | Correctness and destination verification need authorised checks. |
| **Enclosed (Cancelled Cheque, Copy of Receipt, Other Details)** | Attachment control and named supporting documents. | No document was uploaded. Completeness, authenticity and multiple-receipt handling remain open. |
| Declaration checkbox | Claimant attests to the request and responsibility for supplied details. | It is separate from hospital approval, identity verification or execution evidence. |
| **Send** | Submission control. | It was untouched. No acknowledgement, claim number or processing status was observed. |

The blank exposes no staff reviewer, approving authority, approved amount, sign-off/time, allocation history, payout reference/status or settlement acknowledgement. These remain records and permissions to find. The table reports visible capacity. It supplies no internal ledger or access contract.

<a id="policy-applicability-and-separate-facility-processes"></a>

## Policy applicability and separate facility processes

Motherhood's **Online Payment Privacy Policy**, under **Refund and cancellation policy**, links this form. It describes a booking-cancellation route with conditions, asks for payee/bank/relationship information and supporting documents, and states that the amount is sent to the respective bank account within **15 days** of raising a request with valid support. Its payment section also refers to realisation of money. No policy version/effective date was visible. These are published conditions and a stated processing period. They establish neither a particular claimant's eligibility nor an actual approval or bank credit, and they do not establish a universal discharge-overpayment rule. [Motherhood policy](https://www.motherhoodindia.com/online-payment-privacy-policy/)

| Setting | Documented financial process | What it leaves open |
|---|---|---|
| **Motherhood Hospitals, unit unselected** | Public request form and its linked online-payment/cancellation policy. | Reviewer, approval amount/authority, accepted supporting evidence, executed payment and reconciliation/clearance records. Exact field requiredness remains untested even though policy calls for supporting information. |
| **ACTREC, public cancer centre, Kharghar, Navi Mumbai** | **Hospital Deposit for Admission** adjusts the deposit in the final bill. **Interim Bills**, **Refund of Medicines** and **Settlement of Account** name consolidated charges, pharmacy return memo adjustment and Front Office settlement. | Matching receipt/bill/allocation/clearance blanks, current posting rights and an executed excess-deposit refund. A pharmacy credit and a payment back to a person need distinct evidence. |
| **Dr. Shikha Aesthetics, Gurgaon clinic** | **Fees and Payments**, updated 3 November 2026, describes consultation payment at the visit or advance video booking and a receipt for each payment at the clinic or via email/WhatsApp for online payments. | Receipt fields, payer/visit links, external settlement and refund approval records. Its published quotation and receipt process remain specific to the clinic. |

Sources are [ACTREC financial instructions](https://actrec.gov.in/in-patient-procedure) and [clinic Fees and Payments](https://drshikhabansal.com/fees-and-payments/). The comparison establishes separate processes. No source demonstrates adoption of Motherhood's form at ACTREC or the clinic.

<a id="one-fictional-account-from-estimate-to-refund-claim"></a>

## One fictional account from estimate to refund claim

All amounts, references and events below are invented. Bank/contact details use placeholders only. The example tests the ACTREC-type deposit/final-bill distinction against the records the Motherhood form asks about. It is no institution's observed transaction or approved entitlement.

| Fictional stage | Amount and reference | Evidence needed separately |
|---|---|---|
| Estimate | **₹30,000**, FIC-EST-A. | Author, scope, date and revision of the quotation. An estimate establishes no final liability. |
| First advance | **₹20,000**, transaction FIC-TX-A, receipt FIC-R-A. | Successful payment/realisation, hospital receipt and verified patient/stay association. |
| Second advance | **₹20,000**, FIC-TX-B, FIC-R-B. | Its own payment and receipt evidence. |
| Application to the stay | **₹40,000** total, FIC-STAY-A. | A reconciliation/allocation entry showing both receipts applied once. A receipt alone leaves this application to verify. |
| Final charges | **₹37,000**, FIC-BILL-A. | Attributable itemised services, effective rates and checked final version. |
| Supported return credit | **₹2,000**, FIC-CREDIT-A. | Source return/adjustment and authorised credit. This changes the bill, with no repayment implied. |
| Net bill and candidate excess | Net **₹35,000**, excess **₹5,000**. | Final reconciliation and the basis for considering a refund. |
| Refund requested | **₹5,000**, reason overpayment. Destination **[ACCOUNT_HOLDER]**, **[BANK_ACCOUNT]**, **[IFSC]**. | Claimant/recipient authority, verified supporting receipts and bill. The blank supplies no rule for aggregating two receipts in its single receipt field. |
| Approval and execution | **Unknown**, with no claim of completion. | Dated decision, approver authority, approved amount, payout instruction, successful transfer/settlement evidence and link back to the claim. |
| Clearance communication | **Unknown**. | Authorised financial position communicated to the ward and its receipt, separately from clinical discharge and departure. |

Arithmetic is **₹20,000 + ₹20,000 = ₹40,000** paid, **₹37,000 − ₹2,000 = ₹35,000** net billed, and **₹40,000 − ₹35,000 = ₹5,000** candidate excess. Conditional on a valid, authorised and actually completed **₹5,000** repayment, retained receipts would be **₹40,000 − ₹5,000 = ₹35,000**, equal to the net bill. That last equation is a verification target. No source supplies a completed approval or payout for this fictional claim.

The example ends at refund requested and approval/payment unresolved. The policy's processing statement and the claimant declaration give no evidence that this claim has been accepted or settled. The responsible local billing, approving and payment roles remain [staff questions](../../../research/deferred-field-validation.md#self-pay-bill-deposit-and-reconciliation).

<a id="failed-or-reversed-payment-is-a-different-alternative"></a>

## Failed or reversed payment is a different alternative

Change the assumptions. FIC-TX-A is a successful **₹20,000** payment, but FIC-TX-B is a **₹20,000** attempt later failed or reversed, with no retained hospital money from it. The verified total is then **₹20,000**, leaving **₹35,000 − ₹20,000 = ₹15,000** against the same net bill. It does not produce the earlier **₹5,000** excess.

An apparent debit, generated receipt or screen status needs reconciliation against the provider/bank outcome and hospital realisation. If a receipt/application was entered for the reversed attempt, its authorised correction and retained history require local evidence. A provider reversal returning an unsuccessful attempt and a hospital refund of retained overpayment are separate events. The located sources give no reversal procedure, completion deadline or automatic correction authority.

<a id="rules-and-document-reading-ai-assessment"></a>

## Rules and document-reading AI assessment

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets).

Use an approved local claim checklist and manual source reading as the baseline. No matched internal approved checklist was verified. Deterministic checks can compare bill arithmetic, repeated receipt/transaction references, dates, stay links and requested amount. Eligibility, recipient authority and whether a payment settled depend on authorised evidence.

One AI hypothesis is source-linked reading of a scanned receipt, bill or supporting declaration into a review draft. Each proposed value/reference would point to its source/page, with ambiguous characters and conflicting dates retained for human review. It would keep requested, approved, sent and settled amounts/statuses separate. The reviewer verifies the draft and the original records.

On fictional packets, compare baseline review with assisted review for wrong-patient/stay or wrong-receipt association, digit/amount errors, duplicate advances, missed reversal, false approval/payout claims and total human correction/verification time. Include the single-field/multiple-receipt ambiguity and an account-holder mismatch. These are documentation tests, with no established local AI use or performance benefit. Financial decisions remain with authorised staff. [Motherhood form](https://www.motherhoodindia.com/refund-request-form/), [ICMR healthcare AI ethics guidance](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR)

<a id="next-bounded-financial-segment"></a>

## Next bounded financial segment

The [receipt allocation and daily collection study](collection-settlement.md) now carries forward **payment receipt allocation and collection settlement**, before private-insurance/TPA work. Begin with one cashier session's verified receipts and provider transaction outcomes. Follow application to the correct self-pay stay/bill, reconciliation to collected/settled money and any reversal/reallocation, ending at documented agreement or an unresolved difference. Seek an actual receipt, patient allocation history, collection closing statement and provider/bank settlement evidence, plus the role allowed to correct each.

This would address the gap between a claimed payment, a hospital receipt, retained money and an allocated deposit. Refund approval and payout records remain necessary for a later execution trace. The [historical CAG findings](README.md#settings-forms-and-audit-evidence) motivate the collection-control questions, with present local practice still unverified. It is an operational research boundary with no proposed ledger design.

<a id="validation-and-evidence-limits"></a>

## Validation and evidence limits

The untouched form was inspected visually and through browser accessibility on 17 November 2026. The browser showed the redirect and current title. The linked policy, ACTREC sections and clinic process were re-read. All six requested source URLs responded successfully, including both form addresses resolving to the current page. Local links, form/control row count and fictional arithmetic were checked. No account details, uploads, declaration acceptance, submission or transaction were made. Form requiredness, date/version, staff permissions and approval/execution evidence remain unknown. See the [inventory](README.md), [staff questions](../../../research/deferred-field-validation.md#self-pay-bill-deposit-and-reconciliation) and [source register](../../../research/sources.md#self-pay-billing-evidence).

<a id="bill-and-payment-navigation"></a>

## Bill and payment navigation

[Bill home](entities/bill.md) and [payment home](entities/payment.md) synthesize these prompts and the separate historical collection audit. The detailed form table stays here. Their payer-route links retain source-specific entitlement, approval, remittance and actual credit/allocation distinctions; no shared ledger or universal refund rule is established.

<a id="receipt-allocation-and-refund-home"></a>

## Receipt allocation and refund home

[Receipt/allocation/refund evidence](entities/receipt-allocation-and-refund.md) is the synthesis home for these request prompts and the separate collection audit. Exact form fields and example arithmetic remain here; request, approval, payout and successful recipient credit cannot be collapsed.
