# Bill

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="bill"></a>

# Bill

A record of charges attributed to a patient/episode in a particular issuer's financial route. Keep an estimate, ward demand, posted/final/amended bill, receipt, payment allocation, insurer authorisation and refund separate. This is the research's working distinction, not a universal bill schema. [Entity index](../../../catalogue.md).

<a id="observed-fields-and-evidence-limits"></a>

## Observed fields and evidence limits

[Self-pay candidates](../README.md#candidate-inventory) distinguish estimate, charge, bill, deposit, receipt and refund. The [Motherhood refund-request fields](../refund-form.md#form-in-displayed-visual-order) expose **Bill Amount** and **Bill Date** beside UHID/MRN and IP/OP; they do not expose a bill-number field or itemised bill lines. Gross/net/final meaning and bill amendment identity remain unknown. Do not reconstruct a final-bill table from this request blank.

That group web form was visually inspected **17 November 2026**, with no displayed version/effective date; selected-unit applicability and processing remain unverified. [Original refund form](https://www.motherhoodindia.com/refund-request-form/). Separately, the [Goa collection audit's records/roles](../collection-settlement.md#records-and-roles-supported-by-the-source) name ward demand and online billing but reproduce no bill fields. **CAG §1.8, year ended 31 March 2019, printed pp7–8 / PDF pp9–10**, examines January 2018–February 2019: [original audit](https://cag.gov.in/webroot/uploads/download_audit_report/2020/04%20Chapter%20No.%2001%20of%20Audit%20Report%202018-19-0601793625c2511.34073872.pdf#page=9). Its historical non-Goan inpatient route is not today's Motherhood/Jaipur posting procedure.

<a id="related-entities-and-cross-area-handoffs"></a>

## Related entities and cross-area handoffs

[Patient](../../../patient-access/registration/entities/patient.md), OPD-registration or IPD-admission attribution and payer attribution need evidence; a [payment](payment.md) does not discharge this bill merely because the amount agrees. [Collection/settlement mapping](../collection-settlement.md#cash-cardbank-and-refund-evidence) retains allocation and actual credit. [Discharge dependencies](../../../hospital-care/discharge/summary-trace.md#what-policy-and-other-records-add) distinguish financial clearance from summary receipt and departure.

Payer comparisons: [private reimbursement bill/attachment schedule](../../private-insurance/reimbursement-trace.md#part-b-and-consequential-schedules-in-printed-order) distinguishes claimed/assessed/paid amounts; [Kerala KASP claim settlement](../../public-schemes/claim-settlement.md) distinguishes scheme query/approval/remittance/allocation; [SAC employer Form 7A](../../employer-arrangements/form7a-trace.md#four-pages-in-printed-visual-order) separates employee-paid claims from direct credit. These are scoped comparisons, not proof that one bill is reusable or collectible under every route. An insurer approval or employer certificate is not payment.

<a id="unresolved-questions"></a>

## Unresolved questions

Actual final/amended bill specimen, line units, identifiers/version, posting authority, authorised adjustments, allocation history and clearance acknowledgement remain evidence gaps in [self-pay questions](../../../../research/deferred-field-validation.md#receipt-allocation-and-daily-collection-settlement). Foreign-key/cardinality or universal required-field rules are not supplied. [Reconciliation opportunities](../../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets) remain unmeasured.

[IPD admission/bed allocation](../../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md) and [OPD prescription/dispensing](../../../pharmacy/dispensing/entities/prescription-and-dispensing.md) retain the clinical activity and actual supply separately from charges.

[Receipt/allocation/refund home](receipt-allocation-and-refund.md) owns those linked distinctions. Model-scoped [private claims](../../private-insurance/entities/claim-and-settlement.md), [KASP claims](../../public-schemes/entities/authorisation-claim-and-settlement.md) and [employer agreements/claims](../../employer-arrangements/entities/agreement-entitlement-and-credit.md) link back to bill evidence; they do not share one entitlement or settlement model.

<a id="tariff-package-and-concession-extension"></a>

## Tariff package and concession extension

[Candidate records and applicable-price gaps](../tariff-and-concession-candidates.md#candidate-records-fields-actors-and-relationships) add ACTREC-published TMC tariff editions and patient-billing roles. A published price/category is not the price posted to an actual line. Effective-period/site/currency scope, code/service match, package inclusion, authorized concession and revision/correction history need linked evidence. Existing bill/payment/refund definitions remain the owning homes; candidate review before tracing.

[Exact tariff-grid relationships and edition limits](../tariff-grid-trace.md#observed-fields-to-record-and-authority-relationships) are accepted with applicability limits. The [fictional earlier estimate/later service](../tariff-grid-trace.md#one-fictional-earlier-estimate-and-later-service-query) preserves its original price assumptions and later query without a final bill, payment or operative-version decision.
