# Preauthorisation

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="private-insurer-preauthorisation-request-decision-and-query"></a>

# Private-insurer preauthorisation request decision and query

A **preauthorisation request** seeks cashless authority for specified proposed care/estimated expenditure; a **decision** records the insurer's scoped response; a **query/response** seeks and returns evidence. Notification, hospital submission, insurer receipt, initial decision, enhancement and final discharge authorisation are distinct. None is actual hospital bank receipt. [Financial entity index](../../../catalogue.md#financial-entity-group).

<a id="observed-request-and-decision-evidence"></a>

## Observed request and decision evidence

[Page 1 fields](../preauthorization-trace.md#page-1-in-visual-order) link member/policy/employment references, treating-doctor information, proposed treatment/admission and estimated amounts. [Page 2 declarations](../preauthorization-trace.md#page-2-in-visual-order) are separate from approval; an ambiguous patient/insured signature label under the hospital declaration is preserved. [Hinduja Part C differences](../preauthorization-trace.md#differences-in-hospital-part-c) include hospital/Rohini references and a distinct doctor-signature area; they are not silently substituted for the generic form.

Source: HDFC ERGO **PREAUTH/Ver-1 MAR2021**, two pages; hospital Part C four-page specimen with **04/05/2022** timestamp; selected 2026 product wording separately identified in [evidence/version notes](../preauthorization-trace.md#evidence-used). Current acceptance, signature/delegation, MOU and actual decision-letter layout remain open. There is **no inspected decision/query blank** whose fields can be manufactured from the request.

<a id="roles-linkage-and-completion"></a>

## Roles linkage and completion

[Request-to-decision handoff](../preauthorization-trace.md#request-to-decision-handoff) distinguishes patient/helper identifiers, clinician-authored clinical material, desk checking/transmission, authorised source-custodian/doctor response and insurer decision. A record is needed for each submission/receipt/query/response/decision, preserving request/patient/IPD-admission association, version and authority. These are sought evidence, not observed mandatory fields or proof all hospital staff may access it.

[Product conditions and separate clocks](../preauthorization-trace.md#product-conditions-and-separate-clocks) retain dated regulatory/product/hospital contexts. No clock is refreshed or reapplied here; no new deadline verification is claimed. A preparation lead, query, letter expiry, discharge-authorisation decision and bank credit are not interchangeable. A query does not itself establish approval, denial or a permitted reset of receipt time.

<a id="related-concepts-and-unresolved-evidence"></a>

## Related concepts and unresolved evidence

[Policy/member entitlement](policy-and-beneficiary.md) must be separately established; [IPD admission](../../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [lab report/version](../../../diagnostics/laboratory/entities/lab-report.md) and [bill](../../self-pay/entities/bill.md) supply different supporting facts. [Claim/settlement](claim-and-settlement.md) and [receipt/allocation/refund](../../self-pay/entities/receipt-allocation-and-refund.md) distinguish approved totals from received money. [KASP authorisation](../../public-schemes/entities/authorisation-claim-and-settlement.md#scheme-preauthorisation-and-query) and [employer credit authorisation](../../employer-arrangements/entities/agreement-entitlement-and-credit.md#hospital-agreement-and-credit-authorisation) have different rules/actors and are not this form's variants.

The [primary fictional enhancement/query example](../preauthorization-trace.md#fictional-planned-request-enhancement-and-missing-report) retains successive totals and separate money evidence; no arithmetic copied here. Actual accepted request, linked receipt/decision, response ownership, authority and remittance remain [open](../../../../research/deferred-field-validation.md#private-insurance-preauthorization-form-and-handoff). [Packet-reading assessment](../../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets) remains untested/unmeasured.
