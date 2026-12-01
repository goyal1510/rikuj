# Private insurance

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="private-insurer-cashless-admission-and-patient-reimbursement"></a>

# Private insurer cashless admission and patient reimbursement

[Measured patient spending and claim-friction gaps](measured-payment-friction.md) — original financial evidence accepted with source-specific limits, 18 November 2026; source-specific periods, units and unresolved linkage retained.

Financial entity synthesis: [Policy/insured person](entities/policy-and-beneficiary.md), [preauthorisation](entities/preauthorisation.md) and [claim/settlement](entities/claim-and-settlement.md). [Financial index](../../catalogue.md#financial-entity-group).

Candidate inventory accepted on 17 November 2026. The [dated preauthorization field and handoff trace](preauthorization-trace.md) is accepted with evidence gaps retained. The [reimbursement trace and first-tranche closeout](reimbursement-trace.md) are accepted at their stated evidence level. This follows the accepted [self-pay collection closeout](../self-pay/collection-settlement.md). The original examples below compare two alternative routes for one fictional stay; they are not real coverage/claim/payment evidence. The refreshed inventory links exact source owners without selecting software entities. PM-JAY, state schemes and employer-only arrangements remain separately owned studies, not variants of these private forms.

<a id="named-evidence-and-version-boundary"></a>

## Named evidence and version boundary

| Source | What was verified | Limit |
|---|---|---|
| HDFC ERGO General Insurance, **my: Optima Secure**, [wording index](https://www.hdfcergo.com/download/policy-wordings/health) and [69-page wording](https://customer-portal-assets.hdfcergo.com/documents/PolicyWordings_myOptimaSecure-76673175551.pdf) | Index labels policies starting **2 April 2026 onward**; PDF UIN **HDFHLIP26058V082526**. | Match a real schedule, plan, endorsements and coverage dates before applying it. A download date is not a policy inception date. |
| Insurer [claim-form index](https://www.hdfcergo.com/download/claim-form/health), [Optima Secure claim form](https://customer-portal-assets.hdfcergo.com/assets/v2/docs/default-source/downloads/claim-forms/myoptima-secure---cf-58675432702.pdf) and [claim manual](https://customer-portal-assets.hdfcergo.com/assets/v2/docs/default-source/downloads/claim-forms/my-optima-secure---cm-783226902747.pdf) | Public links live; form has 11 PDF pages, manual two. Both print older UIN **HDFHLIP25041V062425**. Form marks CF/Ver-1 FEB2021 and printing code JUNE2021; manual marks Ver-1 JUNE2021. | Current publication does not establish applicability to the selected 2026 wording. Do not substitute the manual for that wording. |
| Insurer [generic preauthorization blank](https://customer-portal-assets.hdfcergo.com/assets/v2/docs/default-source/downloads/claim-forms/pre-authorization-form-254180487429.pdf) | Two pages; **PREAUTH/Ver-1 MAR2021**; no product UIN observed. Both pages visually inspected, alongside the claim form's opening two pages. | A candidate for confirmation with the receiving desk, not a certified 2026 product-specific form. |
| P. D. Hinduja National Hospital & MRC, **Mahim, Mumbai**, [insurance/helpdesk page](https://www.hindujahospital.com/medical-insurance-tpa/) | Named hospital-side process and linked insurer/TPA forms, read 17 November 2026. | No displayed process effective date verified. Do not combine with its separate Khar site. |
| Hospital-linked [HDFC ERGO request, Part C](https://hinduja-prod-assets.s3.ap-south-1.amazonaws.com/s3fs-public/2022-10/HDFC%20ERGO%20General%20Insurance%20Co.%20Ltd._0.pdf?VersionId=8knvOXeen_fd5OXOR9pb8_4siE20blbJ) | Four pages, with Mahim hospital details already present and a printed date-time 04/05/2022 18:17:35. | Hospital-specific candidate, not a wholly empty specimen. That timestamp and URL folder do not prove an effective version or current acceptance. |

The insurer wording's §E.1 (printed/PDF pp. 49–52) describes notification, network cashless authorization, reimbursement and supporting records. It states planned notice at least 48 hours before admission; emergency notice within 24 hours or before discharge, whichever is earlier. Cashless refusal can lead to reimbursement submission; it does not promise payment. Coverage, waiting periods and exclusions require the operative schedule and wording, not the form or hospital instructions. These are source-specific observations, not a universal claims rule.

Hinduja describes patient/policy details and doctor-completed treatment information, desk completeness checks, transmission and approval/denial communication. It describes initial approval, possible enhancement, final-bill approval, differential deposits and later refund after payment/formalities. The desk facilitates rather than decides coverage. Its wording about all non-medical expenses being patient-paid must not replace product-specific benefit assessment. Its 4–5-day planned-admission lead time is hospital guidance, distinct from the insurer's notice clause. Actual network acceptance for this product, date and stay remains unverified.

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-only private-insurance checkpoint,18November2026 — accepted at source-purpose/version/role and learning/navigation limits.** Plain concepts link to exact source fields/mappings/version owners, not a universal insurance contract, claim workflow or required field set. Full tables stay in owners. No searches/downloads/new family, current coverage/legal/deadline/authority/source check, patient/claim/correction case or benefit calculation. Existing fictional cashless/reimbursement histories remain alternative, unextended illustrations, not source behaviour or two claims to combine. Old prior product/US claims/identifiers/statuses stay excluded.

| Retained concept and plain meaning | Exact existing observed field/mapping/source owner | Supported relationship and material missing join |
|---|---|---|
| Policyholder/proposer, primary insured/member/patient, employer and payer | [Policy/member source roles](entities/policy-and-beneficiary.md#observed-references-and-versions), [claim PartA roles](reimbursement-trace.md#part-a-in-printed-visual-order), [group-insurance limits](entities/policy-and-beneficiary.md#employer-associated-group-insurance) | Primary-insured and hospitalised-person prompts differ; proposer/holder/member/payer roles need operative schedule evidence, not assumed synonymy. Generic preauthorisation has no standalone policyholder block; corporate/employee labels do not turn the retail case into group cover. SBI retiree group sources remain separately scoped, no live enrolment/circle TPA or universal dependent/coverage-order rule. |
| Insurer, appointed TPA/broker, hospital/site/doctor and facilitating desk | [Who supplies/verifies/acts](entities/policy-and-beneficiary.md#who-supplies-verifies-and-acts), [request handoff](preauthorization-trace.md#request-to-decision-handoff), [network source limits](hospital-empanelment-and-renewal-candidates.md#small-primary-source-set-and-version-limits) | Hinduja Mahim desk checks/transmits/communicates, not decides coverage. A TPA desk/title/stamp is no separate administrator appointment or delegated claim/clinical power. Insurer/ISA alternatives in programme draft differ from private product; broker/employer roles are not insurer/TPA. Actual contracting entity/site/delegation/received evidence remain unverified. |
| Product/UIN/period/benefit versus individual entitlement | [Selected wording/form mismatch](#named-evidence-and-version-boundary), [saved version refresh](#targeted-product-and-form-version-refresh), [member evidence home](entities/policy-and-beneficiary.md) | Selected2026 wording, older-UIN packet, generic2021 form, schedule/endorsements and policy period have different purposes/dates. Card/published benefit/plan/form option does not prove patient cover, active benefit, available amount or accepted claim. No medicine-system-wide contract assumption, waiting-period/benefit/deductible/COB calculation or coverage promise. |
| Network listing/enquiry/draft agreement versus active site/product arrangement | [Empanelment enquiry/programme comparator](hospital-empanelment-and-renewal-candidates.md#what-the-two-routes-actually-support), [draft scope/period](model-agreement-scope-trace.md#term-scope-annexures-and-financial-references) | Medi Assist Submit Query blank is no approval/agreement; older PMRSSM process and AB-NHPM draft are not today's private contract. A reported agreement assertion, where separately sourced, is no verified active network/product/site/period or patient authorisation. No executed private agreement/current renewal obtained for selected case; publication or group brand proves neither all sites nor all benefits. |
| Person/care/policy/member/request/claim/receipt/settlement references | [Preauth identity/reference observations](preauthorization-trace.md#page-1-in-visual-order), [claim PartA/B references](reimbursement-trace.md#part-b-and-consequential-schedules-in-printed-order), [financial association home](entities/claim-and-settlement.md#claim-to-actual-receipt) | Insured Member ID, Policy No./Corporate Name, Employee ID, policy/certificate/company-TPA, hospital IP and preauthorisation references retain issuer/purpose. Product UIN is no member/local patient/stay/claim reference. Similar names/amounts or shared policy/contact/account cannot prove identity, authority or cross-record allocation. |
| Clinical admission/discharge versus financial intimation/request/extension/final scope | [Request/decision home](entities/preauthorisation.md), [form PartC differences](preauthorization-trace.md#differences-in-hospital-part-c), [clinical boundary](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md) | Proposed admission/treatment/estimate on a request is not clinical decision/performed care or financial approval. Initial/enhancement/final request/decision scope, period and totals are not additive money. Preauthorisation is no guaranteed payment; no actual decision-letter specimen/current signing scope or authority established. No financial-care gate or clinical criteria. |
| Clinical source author, hospital declaration, patient/helper permission and document recipient | [Generic p1/p2 observations](preauthorization-trace.md#page-2-in-visual-order), [PartB source/signature limits](reimbursement-trace.md#part-b-and-consequential-schedules-in-printed-order), [records authority](../../../platform/records/entities/release-authority-custody-and-hold.md) | Doctor name/registration, hospital authority seal/signature, patient/insured declaration and clinical-source authorship differ. Generic preauth p1 has no separately labelled doctor-signature box or signature date/time. Hinduja-linked PartC has an explicit doctor-signature/date line in a different specimen; generic p2's patient/insured label implies no doctor/admin sign-off. PartB hospital-authority signature is not automatically treating-doctor attestation. Helper/kin/payer/KYC uploader is no verified patient representative or permitted recipient. No blanket medical-record access or permission matrix. |
| Claim/document packet and bill schedule versus evidence actually received | [PartA bills/enclosures](reimbursement-trace.md#part-a-in-printed-visual-order), [PartB/schedules](reimbursement-trace.md#part-b-and-consequential-schedules-in-printed-order), [source document responsibility](reimbursement-trace.md#requested-documents-product-terms-and-collection-responsibility) | A listed main/breakup bill, payment receipt, summary or report is not authenticated/received version. Adjacent checklists and network-versus-nonnetwork instructions retain differences; no universal mandatory packet. Accepted current form, exact page/attachment version, source custodian/delegated release and recipient acknowledgement remain missing. |
| Query/additional evidence/response versus reasoned decision | [Request-to-decision mapping](preauthorization-trace.md#request-to-decision-handoff), [claim missing evidence](reimbursement-trace.md#missing-evidence-and-permissions) | Query is not final denial; uploading/replying does not prove received/reviewed evidence or resolved deficiency. Actual acknowledgement/query/response/decision/advice formats, reference links, reason/operative-clause/authority and correction history remain unverified. No invented decision fields, signatures, status transitions or deadline reset. |
| Notification/submission/receipt/decision/credit clocks and source-period statements | [Separate product/regulatory/hospital clocks](preauthorization-trace.md#product-conditions-and-separate-clocks), [document/settlement-trigger difference](reimbursement-trace.md#requested-documents-product-terms-and-collection-responsibility) | Hospital lead time, selected-product notice, request receipt, query response, final authorisation, reimbursement submission and actual credit have different triggers. Saved older-form/product/circular/web differences are not a current deadline/approval guarantee or universal rule. No new clock calculation, reset, waiver or coverage promise. |
| Cashless bill/claim/decision, reimbursement claimant/payee and actual money allocation | [Claim assessment/receipt home](entities/claim-and-settlement.md), [query/assessment/credit limits](reimbursement-trace.md#query-assessment-advice-and-payment), [receipt/allocation/refund](../self-pay/entities/receipt-allocation-and-refund.md) | Claimed/approved/deducted/communicated amount differs from instruction/remittance/external credit/case allocation. Cashless hospital receipt and reimbursement to authorised claimant differ; prior fully paid hospital bill is no second hospital collection. No genuine payee/current bank authority/actual credit or settled refund obtained, no bank data accessed. |
| Patient responsibility/refund/unpaid approval versus denial or deduction | [Source-scoped alternative illustrations](reimbursement-trace.md#first-private-insurance-tranche-closeout), [bill/payment owners](../self-pay/entities/payment.md) | Denial of cashless access is not automatically coverage denial; denial/deduction/short payment does not automatically assign patient debt. Temporary deposit, assessed liability, insurer receivable and executed patient refund need separate evidence. No automatic primary/secondary ordering, benefit/co-pay arithmetic, appeal adjudication or new claim/correction scenario. |

<a id="what-this-checkpoint-adds-and-remaining-relationships"></a>

### What this checkpoint adds and remaining relationships

The [two saved navigation routes](preauthorization-trace.md#saved-policy-site-request-and-claim-settlement-navigation-check-18-november-2026) connect plain concepts to policy/member/site, request/packet and decision/credit owners without copying full tables or joining institutions into one patient. Selected product wording, historical generic forms, hospital public instructions, enquiry/draft network material and reported agreement assertions retain source/date/scope; no active patient entitlement or adopted private agreement inferred. Requested/published/communicated/signed information is not actually received evidence or money. Clinical and financial/source roles remain distinct.

Three relationships remain most material: **correct person/member/product/site/period/version → accepted request and scoped financial decision; authorised source packet/version → actual recipient receipt/review, query/response and reasoned assessment; and decision/recipient → external money received, correct care/bill allocation and separate patient responsibility/refund.** Current delegation/form acceptance, original/corrected history and actual settlement remain unknown. No field/type/key/requiredness/cardinality, version box, status/authority model, access matrix, ERD/schema/dictionary or ideal workflow.

A specifically identified decision/remittance specimen could clarify intended references/authority, but no online follow-up or query payload is proposed here. Actual issuer/person/site/product/period/version, authorised evidence exchange, competent financial decision and received money require later specifically authorised local attributable evidence; no private records/contact/live action initiated. These ordinary checks precede AI; all37 hypotheses remain untested, no forced new idea or validated value.

**Earlier question — parked for later specifically authorised local attributable evidence:** for one cashless claim, what attributable evidence links the final financial decision's scope to actual hospital credit and correct stay allocation? Later evidence question only, no claim access, benefit determination, current deadline promise or payment instruction/source hunt. Stop for review.

<a id="same-fictional-stay-through-two-paths"></a>

## Same fictional stay through two paths

**Assumptions, not an Optima Secure benefit calculation:** FIC-IP-INS-01 is an adult's planned inpatient admission on 23 November 2026, discharged 26 November. A fictional policyholder covers this fictional family member under the selected product version, with an invented coverage period 1 June 2026–31 May 2027. Assume eligibility, notice, waiting periods and available cover have been checked; no other insurer, deductible or co-pay applies. Assume the exact hospital arrangement is confirmed for the cashless branch. No actual patient, policy, claim or bank identifier is used.

Both alternative branches have the **same ₹100,000 final bill**, comprising an assumed final **₹92,000 assessed payable** and **₹8,000 assessed outside the applicable benefits**. The ₹8,000 is an invented decision outcome, not a claim that a named class of consumables is excluded. No separate tariff discount or write-off is assumed. Branches are alternatives, not two claims for the same expense.

<a id="cashless-hospital-request"></a>

### Cashless hospital request

The hospital sends an invented ₹90,000 estimate; initial authorization is ₹70,000. A revised estimate of ₹100,000 prompts an enhancement request, with interim authorization raised to ₹85,000. At discharge, the assumed final authorization is ₹92,000. These are successive totals, not additive payments. The hospital obtains ₹20,000 from the patient as a temporary deposit; this is a fictional amount, not Hinduja's published deposit rule.

| Checkpoint | Hospital position | Patient position |
|---|---|---|
| Final authorization, before insurer payment/refund | Bill ₹100,000 less patient collection ₹20,000 leaves ₹80,000 net outstanding. Expected insurer receipt ₹92,000 and patient refund ₹12,000 explain it: ₹92,000 − ₹12,000 = ₹80,000. Neither has moved yet. | Final share ₹8,000; deposited ₹20,000; **₹12,000 refund due**, not paid. |
| Insurer ₹92,000 received and allocated | Total receipts ₹112,000; ₹12,000 owed back to patient. | Refund remains pending until separately executed. |
| Hospital refunds ₹12,000 | Net hospital receipts ₹20,000 + ₹92,000 − ₹12,000 = **₹100,000**; balance zero. | Net cost ₹20,000 − ₹12,000 = **₹8,000**. |

A later insurer short-payment would require a reason and reconciliation; this example does not automatically transfer that difference to the patient. Keep clinical discharge decision, final authorization, financial clearance, departure and bed readiness separate, as in the [discharge study](../../hospital-care/discharge/README.md).

<a id="patient-pays-and-seeks-reimbursement"></a>

### Patient pays and seeks reimbursement

The patient instead pays ₹20,000 advance plus ₹80,000 at discharge. Hospital balance is zero once the ₹100,000 is received and correctly allocated. The patient submits the reimbursement packet, then responds to an invented query for a missing investigation report. Submission and response do not settle the claim. Assume the insurer eventually approves and pays ₹92,000 to the verified authorized recipient.

Before payment, the patient has spent ₹100,000 and the approved ₹92,000 remains receivable; the hospital owes no refund merely because insurance is pending. After payment, patient net cost is **₹100,000 − ₹92,000 = ₹8,000**. Insurer money goes to the claimant/authorized recipient in this branch, not into the hospital account again. Actual recipient authority and proof of credit must be checked.

<a id="bounded-exceptions"></a>

## Bounded exceptions

**Full denial:** If cashless access alone is refused, obtain the reason and investigate the reimbursement route; do not label the underlying claim rejected. If the assumed eventual reimbursement decision is a full coverage denial, insurer payment is zero and the patient bears ₹100,000 under this example's bill/payment assumptions, subject to any separately pursued challenge. Seek the written reason and operative clause; this inventory does not adjudicate a denial or trace appeals.

**Delayed decision:** A query or pending status is neither authorization nor final denial. Record the outstanding request, owner and response evidence. If the patient pays the full bill while awaiting a decision, use the reimbursement branch provisionally; if the hospital waits for insurer funds, keep that exposure visible. Who may authorize clearance, further deposit or release while waiting remains a local-policy question. No fixed delay or automatic approval is invented.

<a id="existing-record-dependencies"></a>

## Existing record dependencies

- [Admission](../../hospital-care/admission/README.md): link the correct stay and bed/ward record; a cashless request does not itself admit the patient.
- [Discharge summary](../../hospital-care/discharge/summary-trace.md): retain doctor-issued clinical record and its financial/document handoffs.
- [Laboratory report release](../../diagnostics/laboratory/report-release.md): distinguish an issued report, its receipt and any amendment from claim acceptance.
- [Self-pay receipts and collection settlement](../self-pay/collection-settlement.md) and [refund request](../self-pay/refund-form.md): reuse the distinctions between bill, collection, allocation, approval and actual repayment.

<a id="recommended-first-form-to-trace"></a>

## Recommended first form to trace

**Historical selection rationale; not current work.** The insurer's **two-page generic preauthorization blank** was selected first, with §E.1 of the selected wording beside it and the hospital-linked Part C retained as a comparison. Its patient, doctor/hospital, estimate and declaration sections offer a bounded first trace. Both sides matter despite its fax/scan instructions. Confirm the receiving desk's currently accepted version before treating it as an operational form. The older-UIN reimbursement form was a later candidate with the same applicability question.

The [preauthorization trace](preauthorization-trace.md) now maps the specimen in visual order, compares Part C, verifies timing guidance and carries the query/enhancement example. Actual submission, query and decision specimens remain unverified. The [reimbursement form trace](reimbursement-trace.md) now follows Part A/B, the bill/attachment schedule, query, assessment and beneficiary credit. See [staff questions](../../../research/deferred-field-validation.md#private-insurer-cashless-and-reimbursement) and [source register](../../../research/sources.md#private-insurer-cashless-and-reimbursement-evidence).

<a id="first-private-insurance-tranche"></a>

## First private-insurance tranche

Closed at public-document research evidence level on 17 November 2026. The [closeout matrix](reimbursement-trace.md#first-private-insurance-tranche-closeout) distinguishes covered source observations and fictional paths from missing operational evidence. Current form acceptance, signature/payee permissions and actual decision/settlement/payment records remain open. The recommended next contrast is a [bounded PM-JAY candidate inventory](reimbursement-trace.md#recommended-next-contrast), now developed as the separate [Kerala AB-PMJAY–KASP candidate inventory](../public-schemes/README.md).

<a id="targeted-product-and-form-version-refresh"></a>

## Targeted product and form version refresh

**18 November 2026.** Reopened the [insurer wording index](https://www.hdfcergo.com/download/policy-wordings/health), [claim-form index](https://www.hdfcergo.com/download/claim-form/health) and their exact selected files. The wording index still links [69-page my: Optima Secure wording](https://customer-portal-assets.hdfcergo.com/documents/PolicyWordings_myOptimaSecure-76673175551.pdf), **HDFHLIP26058V082526**, for policy periods starting **2 April 2026 onward**; it directs selection by schedule/certificate UIN and start date. The printed UIN was visually checked.

The linked [11-page claim packet](https://customer-portal-assets.hdfcergo.com/assets/v2/docs/default-source/downloads/claim-forms/myoptima-secure---cf-58675432702.pdf) still prints **HDFHLIP25041V062425**, **CF/Ver-1 FEB2021** and June 2021 printing code; linked [generic preauthorisation](https://customer-portal-assets.hdfcergo.com/assets/v2/docs/default-source/downloads/claim-forms/pre-authorization-form-254180487429.pdf) still prints **PREAUTH/Ver-1 MAR2021**, without product UIN. First-page identifiers visually checked. The index's separate cashless-preauthorisation link was text-checked and likewise shows the March 2021 code; no superseding product-specific acceptance instruction obtained.

**Outcome: mismatch retained, not fixed by publication.** Existing field/signature/enclosure observations remain dated-specimen evidence; selected policy wording does not certify either form's acceptance. No new operative form, schedule/endorsement/network configuration or claim decision verified; stop this item. Staff/insurer acceptance and the actual policy schedule/UIN/start date remain necessary before use. No submission, coverage determination or claim action.

<a id="hospital-network-entry-and-renewal-extension"></a>

## Hospital network entry and renewal extension

[Owning candidate inventory](hospital-empanelment-and-renewal-candidates.md): Medi Assist public enquiry versus older official PM-JAY process/draft agreement; source/version gaps retained. Candidates approved with limits; [A party/scope/period/change trace](model-agreement-scope-trace.md) accepted with historical/draft/source-scope limits. Network acceptance and patient authorization remain separate.

<a id="nhcx-exchange-and-claim-evidence-boundaries"></a>

## NHCX exchange and claim evidence boundaries

**19 November2026 — documentary foundation added; current route adoption remains open.** This explains a public standard alongside the existing insurer/TPA forms. It is not our architecture, database, API contract, final entity inventory or an instruction to integrate. All technical resource/field names below are attributed SOURCE terms. No endpoint, account, sandbox, consent or claim was used.

<a id="what-exchange-means"></a>

### What exchange means

The [NRCeS NHCX overview, pinned6.5.0](https://nrces.in/ndhm/fhir/r4/6.5.0/hcx-profile.html) describes exchange initially focused on cashless claims: participant information, eligibility, preauthorisation, claim requests, payment notices/acknowledgements and status retrieval. It separates request bundles, adjudicated-response bundles, insurance-plan information and supporting communications. This supports distinguishing the documents/messages involved; it does not establish an operative hospital contract, benefit, actual delivery, clinical accuracy, processing time or money received. An eligibility response is not a final claim decision; the communication standard does not decide an individual entitlement.

<a id="selected-source-field-observations-not-a-database-field-list"></a>

### Selected source-field observations, not a database field list

The [Claim profile6.5.0](https://nrces.in/ndhm/fhir/r4/6.5.0/StructureDefinition-Claim.html), selected introductory/key-element portions inspected, distinguishes business reference, purpose, patient, creation time, target insurer, submitting/responsible party, related claim, supporting information, insurance references and claimed service items. SOURCE `use` distinguishes claim, preauthorisation and predetermination; SOURCE `provider` can reference an organisation or professional role/person and is not renamed as our doctor entity. Repeated insurance information does not establish a particular multi-insurer payment order. Creation time is not service time or actual recipient receipt. Resource-state fields are not the hospital's work queue. Supporting sources/person/stay, versions and actual adoption still need evidence.

The [ClaimResponse profile6.5.0](https://nrces.in/ndhm/fhir/r4/6.5.0/StructureDefinition-ClaimResponse.html), introduction and selected key elements inspected, distinguishes resource state, processing outcome, explanation, reference to the triggering request, item adjudication/reasons, totals and requests for additional information. A processed response can describe an error or partial processing. Completion of message processing is not blanket benefit approval, a cleared clinical/administrative task or proof of bank credit. The returned request/item/coverage references need association with the correct original packet; this pass did not verify any actual response.

<a id="queries-reprocessing-and-payment-communication"></a>

### Queries, reprocessing and payment communication

The [TaskBundle profile6.5.0](https://nrces.in/ndhm/fhir/r4/6.5.0/StructureDefinition-TaskBundle.html), introductory use cases inspected, covers additional-document communications, status searches, re-evaluation/cancellation requests, plan requests and payment-related notifications/reconciliation objects. A request for documents, sent response, received response and accepted resolution remain different evidence. A reprocessing request is not an approved reversal; a payment notice/acknowledgement is not an independently matched bank credit. Existing [receipt/allocation/refund distinctions](../self-pay/entities/receipt-allocation-and-refund.md) still matter. No source task states are adopted as our workflow.

<a id="edition-adoption-and-remaining-work"></a>

### Edition, adoption and remaining work

The permanent6.5.0 pages label the guide active/Release while individual profiles show Draft as of18March2025. The [existing ABDM owner](../../../platform/records/abdm-identity-registry-and-sharing-candidates.md#source-editions-status-and-inspected-locators) preserves the separate published-history inconsistency; this pass does not resolve a latest-version or normative current-network claim. A search result for preview7.0.0 was not adopted as a published replacement.

The [7March2026 NHA/MoHFW announcement](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2236366&lang=1&reg=3) reports an NHCX innovation event, converter/document/plan use cases and participating organisations. It is evidence of an announced initiative, not certification of one hospital/payer route, universal participation, operational savings, production conversion accuracy or an enrolment obligation. No current legal mandate or incentive entitlement is inferred.

Online remaining: inspect current publication history and participant/onboarding requirements for one documented route; distinguish profile conformance, transaction transport acknowledgement, substantive decision, document-query resolution and payment evidence. Current partner-specific rules, patient/claim matching, failure/retry behaviour and adoption remain open, not assumed from schema examples. No live integration/testing is authorised here.

Later specifically authorised staff evidence: which channels are actually used for which payers, who receives and answers a query, how the correct request/document/version is linked, who accepts pending work, and what reconciles the decision/payment notification to actual funds and patient/hospital balances. No patient records or insurer credentials needed for this documentary phase.
