# Authorisation claim and settlement

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="kasp-authorisation-claim-and-hospital-settlement-evidence"></a>

# KASP authorisation claim and hospital settlement evidence

Scheme preauthorisation, hospital claim, payer assessment/final payable, payment instruction, hospital credit and claim allocation are distinct records/events. This home owns the **KASP-scoped** synthesis; it does not import a private-insurer letter, corporate credit agreement or ordinary Green Channel operation. [Financial entity index](../../../catalogue.md#financial-entity-group).

<a id="scheme-preauthorisation-and-query"></a>

## Scheme preauthorisation and query

[Request-start fields](../registration-trace.md#bounded-preauthorization-request-start) link registered case, clinical/admission/supporting material, proposed package/quantity/finance, preview and **INITIATE PRE-AUTHORIZATION**. Payer PPD screens separately show checklist/review, action/reason/remarks and amount approved. A successful submission/validation or configured auto-approval illustration does not prove current payer receipt or authority for this hospital/package.

Version scope stays in [registration source notes](../registration-trace.md#evidence-and-version-controls): SHA-linked hospital v10 revision-list **6 September 2023** (release table 9.0), request pp17–21; payer v6 PDF pp16–17. Current received/queried/decided artifact, exact reference crosswalk, accepted consent/exception and local permissions remain unverified. Hospital staff supply records; qualified clinical authors supply clinical/coding content; dated payer roles review. A query is not approval, and decision-screen controls are not a found authorisation-letter blank.

<a id="claim-assessment-and-query"></a>

## Claim assessment and query

[Discharge-to-claim fields](../claim-settlement.md#discharge-evidence-to-submitted-claim) distinguish discharge upload, registration/program references, **Hospital Bill Number**, bill/date, claimed amount and **SUBMIT CLAIM**. [Payer review fields](../claim-settlement.md#payer-review-query-and-approval-fields) separate CEX document checks, CPD technical assessment, ACO accounting checks and SHA adjusted/net payable. Hospital query and internal query to CPD/ACO are not automatically the same route. A checklist tick does not establish complete or authentic support.

[Claim source/version home](../claim-settlement.md#sources-and-page-convention): baseline claim pp28–30, payer v6 selected PDF pp19–26, 33–34 and 39–41; newer hospital v12 **10 January 2025** claim pp26–27 is a comparison, not verified Kerala adoption. It separates bill amount and claimed amount differently; screenshots cannot abolish requirements. No new sample code/rate is supplied. Source roles are published responsibilities, not current staff permissions or actual adjudication.

<a id="settlement-evidence-and-hospital-accounting"></a>

## Settlement evidence and hospital accounting

[Payment/credit/allocation](../claim-settlement.md#payment-initiation-remittance-bank-credit-and-allocation) retains the bounded **Green Channel Log**, payer PDF p34: initiation/transaction/date fields do not prove bank receipt or apply its special route to ordinary claims. No current normal-route remittance/allocation blank or actual bank credit was found. Aggregated dashboard counts are not case settlement.

[Kerala Order 19/2026, 15 January 2026, p2](../claim-settlement.md#current-year-kerala-accounting-responsibility) provides published superintendent/nodal follow-up and separate eligible/approved/rejected/received accounting responsibilities, with specified account-operation roles. It does not prove Vandanam reconciled a claim or define its actual register/delegation. Completion needs authorised final amount/outcome, successful hospital credit and reliable claim allocation, with unresolved adjustments retained.

Link [KASP beneficiary/entitlement](beneficiary-and-entitlement.md), [bill](../../self-pay/entities/bill.md), [payment](../../self-pay/entities/payment.md) and [receipt/allocation/refund](../../self-pay/entities/receipt-allocation-and-refund.md). [Primary fictional bundle/query case](../claim-settlement.md#conditioned-fictional-50000-case-and-query) keeps its assumptions/arithmetic in one home; no unpaid scheme amount is automatically patient debt. [Private claim](../../private-insurance/entities/claim-and-settlement.md) and [employer credit](../../employer-arrangements/entities/agreement-entitlement-and-credit.md) have different authorities and recipients. Current package/eligibility/permissions, receipt/query linkage and actual settlement remain [open](../../../../research/deferred-field-validation.md#kasp-claim-assessment-and-hospital-receipt); AI packet reading is [unmeasured](../../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets).

[Saved-only member/site/package and claim/payment navigation](../registration-trace.md#saved-kasp-member-site-package-and-claim-payment-navigation-18-november-2026) connects these owners without supplying current eligibility, received decision or actual credit/allocation.
