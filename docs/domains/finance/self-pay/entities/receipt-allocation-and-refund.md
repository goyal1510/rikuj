# Receipt allocation and refund

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="receipt-allocation-and-refund-evidence"></a>

# Receipt allocation and refund evidence

Reuse [bill](bill.md) for charges and [payment](payment.md) for money direction/success. This home owns the reviewed distinctions among **receipt evidence**, **allocation** to the intended account/IPD admission or claim, and **refund request/approval/execution**. It does not create a universal ledger or equate a receipt, transaction reference and bank credit. [Financial entity index](../../../catalogue.md#financial-entity-group) · [Refreshed self-pay learning inventory](../README.md#candidate-inventory) · [Two saved collection/refund routes](../collection-settlement.md#saved-self-pay-collection-allocation-and-refund-navigation-check-18-november-2026).

<a id="working-financial-concepts"></a>

## Working financial concepts

**23 November 2026 — area5 common foundation.** These16 purposes connect the [common financial flow](../README.md#charges-funding-payments-and-reconciliation-workflow-review), [84 grouped field concepts](../refund-form.md#charges-funding-payments-and-reconciliation-working-field-inventory) and [logical mapping](#working-financial-relationships). They are not16 accounts/tables or accounting/benefit advice.

| Concept or record purpose | Plain meaning and boundary |
| --- | --- |
| Financial subject/source account context | Relevant patient/care/issuer/period balance context, not a chosen universal patient ledger |
| Funding/responsibility arrangement | Who may fund/pay under which source/agreement, separate from identity, relationship or actual liability |
| Charge/service basis | A stated charge tied to relevant service/period/agreement; an order alone is not a bill line |
| Tariff/package/estimate context | Listed/agreed rate and proposed cost scope, not automatic current applicability or final bill |
| Bill and revised/consolidated document | Issued/requested financial-document context; interim/final/amended meanings are not universal statuses |
| Authorisation/credit/assistance decision | Source-specific scope/amount/conditions, not proof of paid money or guaranteed final claim |
| Claim/submission/response | Request for third-party payment and later query/decision; not approved settlement merely because submitted |
| Collection/advance/receipt | Money stated received or prepaid with separate receipt/transaction/source context; no actual success inferred from a form |
| Allocation | Which payment/credit is applied to which bill/context; collection totals alone cannot prove correct allocation |
| Adjustment/internal credit | Correction or patient-account credit in its source context, different from an external payout |
| Refund request/decision/payout | Claimant request, checked decision and actual repayment/confirmation are separate facts |
| Custody/deposit/settlement | Cash handover or external movement, potentially combining several collections; not a second patient payment |
| Reconciliation/difference | Comparison of source records/external confirmation and supported differences; not automatically a certified close |
| Outstanding responsibility/follow-up/dispute | Which amount/basis remains unresolved with whom, without choosing a collection policy or automatic patient transfer |
| Period review/opening/carry-forward | Starting context, in-period events and supported remaining balances; no all-balances-zero or accounting-lock requirement |
| Supporting financial document/attribution | Relevant agreement, slip, certificate, evidence/version/author and recipient context, not blanket data-sharing authority |

<a id="working-financial-relationships"></a>

## Working financial relationships

These20 logical connections preserve distinct meanings; no debit/credit ledger, keys, schemas, current rules, approval limits or automated financial actions are selected.

| Things connected | Meaning to preserve | Main exception or boundary |
| --- | --- | --- |
| Patient/care/source issuer ↔ financial context | Associate the relevant financial records without identity shortcuts | Person, attendance/stay, scheme member and payer reference differ |
| Relevant party ↔ funding/agreement/responsibility | Identify the basis claimed for payment or benefit | Relative, booker, guarantor and refund recipient are not automatically the same |
| Service/period/agreed basis ↔ proposed charge | Explain why an item/amount is being stated | Advice/order is not automatically billable/performed service |
| Tariff/version/category ↔ applicable price/estimate | Keep rate source and applicability context | Published rates/packages do not certify current site/patient applicability |
| Estimate/charge detail ↔ bill document | Distinguish proposed cost and billed work | Selected refund-request amount/date do not define an itemised final bill |
| Bill/source document ↔ revision/credit context | Explain a changed financial statement | New document does not silently invalidate every earlier receipt/clinical record |
| Funding request ↔ authorisation/credit/assistance decision | Preserve request and source-stated scope | Approval is not bank credit, full entitlement or guaranteed final payment |
| Bill/evidence ↔ claim/submission | Identify what was requested from the funding source | Submission/technical receipt is not adjudication or paid amount |
| Claim ↔ query/decision/revised submission | Retain external response and resulting unresolved work | No universal deadlines, coverage rules or automatic patient liability |
| Payer/collection ↔ receipt ↔ transaction context | Separate patient, funding person, hospital document and external reference | Screenshot/reference/form answer does not prove actual realised money |
| Advance/collection ↔ allocation ↔ relevant bill/context | Explain where money was applied | One receipt may be split/unapplied; several receipts can relate to one bill |
| Original payment/application ↔ correction/reversal | Retain meaning of a later change | Reversal, refund and moving allocation are not interchangeable operations |
| Refund request/evidence ↔ checked decision | Distinguish claimed amount/recipient from authorised action | Bank-holder or original payer name is not blanket entitlement or approval |
| Decision ↔ internal credit or external payout | Preserve which corrective money purpose applies | Patient advance credit is not a bank refund or proof of financial close |
| Collector ↔ custody handover ↔ cashier/bank movement | Keep physical/external movement independently attributable | Same money changing custody is not another charge/payment |
| Settlement/bank credit ↔ source receipts/batches | Match the relevant external evidence | Combined/net settlement can cover several records; total agreement can hide misallocation |
| Bill/decision/receipt/allocation ↔ claimed outstanding | Explain remaining amount and evidence/basis | Pending payer or disputed amount cannot silently become patient liability |
| Outstanding/dispute ↔ action/response/responsible function | Keep unfinished financial work understandable | No collections policy, legal contact entitlement or status taxonomy |
| Period/opening evidence ↔ changes/differences ↔ closing/carry-forward | Explain the reviewed position and remaining work | No certified close, automatic write-off or zero-balance prerequisite |
| Financial position/notice ↔ clinical/administrative recipient | Relate the relevant communicated financial context | Financial clearance, clinical decision, released records and departure retain separate purposes |

**Review boundary:** common information, source/role distinctions and exceptions are explainable. Actual balances/contracts/credit, tax/benefit/approval policy and local accounting architecture remain later matters, not reasons for another source hunt here. All37AI U; no implementation or financial recommendation.

<a id="receipt-and-collection-evidence"></a>

## Receipt and collection evidence

[Motherhood observed fields](../refund-form.md#form-in-displayed-visual-order) separately print **Transaction Reference No.**, **MH Receipt No.**, **Date of Payment**, **Amount Paid (Rs.)**, **Paid by: Name**, patient UHID/MRN and IP/OP references. These are claimant-supplied prompts on a refund request, not an inspected issued receipt or confirmed transfer. The form was observed **17 November 2026**, no displayed version/effective date; selected-unit applicability and current requiredness remain unknown. Payer, patient and refund recipient may differ.

[Goa historical records/roles](../collection-settlement.md#records-and-roles-supported-by-the-source), **CAG 2018–19 §1.8, printed pp7–8 / PDF pp9–10**, distinguish ward demand, CBC online billing/receipt GAR 5, simultaneous collection-register entry, cashier acknowledgement and remittance. CBC, main cashier and the audit's drawing/disbursing officer responsibility are documented for that route; no matched blank/columns, current Jaipur practice, card-settlement rule or complete permission matrix was established.

<a id="allocation-and-reconciliation"></a>

## Allocation and reconciliation

[Cash/card-bank/refund evidence](../collection-settlement.md#cash-cardbank-and-refund-evidence) separates actual collection/settlement from correct patient-account application. Allocation needs accepted issuer-specific bill/receipt/transaction and OPD-registration/IPD-admission or claim references, verified amounts and correction history. The current allocation record is **uninspected**; these are evidence needs, not invented field names or edit rights.

[Wrong-IPD-admission allocation illustration](../collection-settlement.md#mismatch--correct-collection-wrong-admission-allocation) keeps its arithmetic in the primary trace: a balanced collection total can still leave the wrong patient balance. A batch/lump payer credit needs a reliable claim crosswalk before case-level settlement; a similar amount/name or bank entry alone does not establish that crosswalk. Accounts verification/action needs current delegation, not assumption from a department name.

<a id="refund-request-approval-and-execution"></a>

## Refund request approval and execution

[Refund-form fields](../refund-form.md#form-in-displayed-visual-order) include requested amount/reason/mode, proposed account holder, bank routing and enclosures. Declaration/Send does not establish receipt by a reviewer, allowed recipient, approved amount, payout or settled credit. The blank contains no staff approval, actual payout/allocation or settlement acknowledgement area. [Policy scope](../refund-form.md#policy-applicability-and-separate-facility-processes) preserves booking-cancellation context; it does not prove one rule governs all IPD overpayments. Approval and execution actors/delegates remain unverified.

[Primary refund example](../refund-form.md#one-fictional-account-from-estimate-to-refund-claim) and [reversal alternative](../refund-form.md#failed-or-reversed-payment-is-a-different-alternative) distinguish retained overpayment from a failed/reversed payment. Completion needs attributable approved liability/recipient, actual successful repayment and reliable association; the claim form, adjusted bill or “done” message alone cannot supply it.

<a id="payer-routes-and-unresolved-evidence"></a>

## Payer routes and unresolved evidence

[Private claim/settlement](../../private-insurance/entities/claim-and-settlement.md) separates cashless insurer→hospital receipt from claimant reimbursement; [KASP settlement](../../public-schemes/entities/authorisation-claim-and-settlement.md#settlement-evidence-and-hospital-accounting) preserves case allocation/normal-route specimen gaps; [employer credit/employee claim](../../employer-arrangements/entities/agreement-entitlement-and-credit.md) keeps different creditors/recipients. A claimant's reimbursement receipt is not a second hospital collection; unpaid approved payer money is not automatically patient debt or a completed refund.

Actual receipt/register, allocation/correction authority, bill amendments, multi-payment aggregation, approved refund/payee and final credit/failed-transfer evidence remain [open](../../../../research/deferred-field-validation.md#receipt-allocation-and-daily-collection-settlement). These records may be linked where authorised; actual transfer or shared software is not demonstrated by concept correspondence. [Reading/reconciliation assessments](../../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets) remain unmeasured and cannot post, approve or pay.


[Daily cash handover audit candidate](../daily-cash-handover-audit-candidate.md) adds a separate historical public HMIS family's collector-summary/cashier-comparison distinction and aggregate test-check observations. Exact source content/role/method limits stay there; no new receipt/allocation field contract or verified daily close.

<a id="practical-review-of-item-responsibility-and-cross-party-money"></a>

## Practical review of item responsibility and cross-party money

**23 November 2026 — C refinements to existing financial associations.** The [worked clinic and hospital totals](../../../../journeys/practical-review-one-small-clinic-and-one-hospital.md#practical-money-checks) test these distinctions:

| Existing concept or association | Candidate detail clarified | Maintaining function |
| --- | --- | --- |
| Bill/line → responsibility allocation | Particular bill item/portion, relevant party, source decision/agreement, amount, period/version, unresolved/disputed portion and any later supported change | Financial review with the relevant funding source |
| Service/period → charge → changed or unperformed work | Which actual/requested service the amount concerns and which cancellation/partial fulfilment/return affects it, with the independent adjustment decision | Service function supplies work evidence; finance maintains the financial consequence |
| Collection/advance → application → refund or outstanding | Original collection and payer, amount applied, unapplied balance, supported refund decision, actual payout and separate remaining receivable | Collections/finance and reconciliation function |
| External service/provider → its own bill/collection | Billing issuer, care-service source and money recipient, plus any separately evidenced hospital collection-on-behalf arrangement | Each issuing business for its own records; agreement owner where applicable |

An agreed patient portion is not inferred from the payer's unpaid amount. Item/portion detail clarifies the existing84 grouped concepts and20 associations; it is not a chosen claims adjudicator, split-billing architecture or debt rule. If a source does not resolve responsibility, retain that unresolved amount without inventing a payer order or charging the patient automatically. A clinic referral, lab invoice, hospital advance and employer reimbursement are not four postings to one hospital balance. No current tariff, coverage, patient entitlement or tax conclusion is drawn from the fictional numbers.

<a id="clinical-erd-continuation"></a>

## Clinical ERD continuation

**30 November 2026 — later authorised conceptual extension.** The [connected clinical ERD](../../../clinical-care/consultation/entities/opd-consultation-and-note.md#financial-evidence-and-application) now diagrams these record meanings with proposed relationship multiplicities and specialty checks. This existing owner retains its detailed source observations and field candidates; the diagram does not replace them, grant authority or create physical tables/migrations. Prior research-only or pre-extension statements describe their earlier checkpoints.
