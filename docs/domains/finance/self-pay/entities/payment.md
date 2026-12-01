# Payment

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="payment"></a>

# Payment

A transfer or attempted transfer of money in a specified direction, with evidence needed for success, recipient and allocation. Distinguish patient payment/deposit, hospital collection, remittance to an account, insurer/employer credit and refund. A request, receipt reference, bank instruction and actual settled credit establish different things. [Entity index](../../../catalogue.md).

<a id="observed-references-and-state-variations"></a>

## Observed references and state variations

The [Motherhood refund form](../refund-form.md#form-in-displayed-visual-order) separately names **Transaction Reference No.**, **MH Receipt No.**, **Date of Payment**, **Amount Paid**, **Paid by** and patient/OPD-registration or IPD-admission references. One amount field does not define per-transaction versus aggregate scope. Proposed refund mode/account holder and **Refund Claimed** record a request, not approved/executed repayment. A default mode or relationship is not evidence of an actual transaction or entitlement.

Source/version: [original group web form](https://www.motherhoodindia.com/refund-request-form/), visually inspected 17 November 2026; no displayed version/effective date and no selected unit or submitted record. [Policy comparison](../refund-form.md#policy-applicability-and-separate-facility-processes) preserves the booking-cancellation scope; it is not silently applied to every inpatient overpayment.

[Goa audit records/roles](../collection-settlement.md#records-and-roles-supported-by-the-source) separately name patient receipt GAR 5, Cash Collection Register, cashier acknowledgement and remittance. The **2018–19 historical audit, §1.8 PDF pp9–10**, gives no matched blank/columns for those records or modern card-settlement rules: [original audit](https://cag.gov.in/webroot/uploads/download_audit_report/2020/04%20Chapter%20No.%2001%20of%20Audit%20Report%202018-19-0601793625c2511.34073872.pdf#page=9). [Cash/card-bank/refund evidence](../collection-settlement.md#cash-cardbank-and-refund-evidence) keeps the layers distinct.

<a id="related-entities-and-cross-area-handoffs"></a>

## Related entities and cross-area handoffs

The [patient](../../../patient-access/registration/entities/patient.md), payer and authorised refund recipient may differ. A [bill](bill.md) needs correctly applied payment, not just an equal collection total. The [wrong-admission allocation case](../collection-settlement.md#mismatch--correct-collection-wrong-admission-allocation) is fictional evidence of this distinction; actual correction permissions remain open.

[Private-insurance settlement](../../private-insurance/reimbursement-trace.md#query-assessment-advice-and-payment), [KASP claim/settlement](../../public-schemes/claim-settlement.md) and [employer direct-credit comparison](../../employer-arrangements/form7a-trace.md#fictional-direct-credit-comparison) separate decision/advice from actual credit and case allocation. They have different payer/beneficiary contexts and do not create a shared ledger. [Discharge evidence](../../../hospital-care/discharge/summary-trace.md#what-policy-and-other-records-add) keeps clearance and physical departure separate from payment assertions.

<a id="unresolved-questions"></a>

## Unresolved questions

Current receipt/transaction/allocation identifiers and versions, successful/reversed/settled evidence, multi-receipt aggregation, fees, refund approval/execution, recipient verification and correction/delegation authority remain local questions in the [collection trace](../collection-settlement.md) and [staff questions](../../../../research/deferred-field-validation.md#receipt-allocation-and-daily-collection-settlement). [Ordinary controls and reading hypotheses](../../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets) are unmeasured, with no permission to post, pay or clear a case.

[IPD admission/bed allocation](../../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md) links the scoped advance paragraph and its unverified cutoff context. A printed deposit instruction is not a successful payment or physical admission.

[Receipt/allocation/refund home](receipt-allocation-and-refund.md) owns the receipt-versus-transfer, case allocation and refund-state synthesis. Model-specific [private settlement](../../private-insurance/entities/claim-and-settlement.md), [KASP hospital accounting](../../public-schemes/entities/authorisation-claim-and-settlement.md#settlement-evidence-and-hospital-accounting) and [employer credit](../../employer-arrangements/entities/agreement-entitlement-and-credit.md) keep recipients, authority and actual-credit gaps distinct.

[Procurement supplier-payment evidence](../../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md#supplier-invoice-payment-checking-and-completion) has different order/acceptance/creditor scope from patient accounts. [Equipment work/readiness](../../../support-operations/equipment/entities/asset-service-and-readiness.md) and [workforce service/pay evidence](../../../support-operations/workforce/entities/engagement-assignment-return-and-attendance.md) do not themselves establish payment execution or recipient credit.

[Facility finance/close candidates](../../accounting/README.md) reuse this transfer/settlement definition for bank reconciliation, petty cash and supplier/advance allocation. Named private procedures and historical Goa audit remain separate; equality of totals is not corrected allocation or actual receipt.
