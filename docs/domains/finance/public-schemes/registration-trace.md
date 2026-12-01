# Registration trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="beneficiary-search-registration-and-bounded-preauthorization-start"></a>

# Beneficiary search, registration and bounded preauthorization start

Accepted at published-document evidence level on 17 November 2026, with identity, eligibility and current configuration gaps preserved. The [Kerala inventory and state choice](README.md) are accepted. Hospital context remains Government T.D. Medical College Hospital, Vandanam, Alappuzha. This is a trace of **published screen specimens and instructions**, not today's hospital configuration. No BIS/TMS session, beneficiary record or portal action was accessed. No current package code, rate or clinical criteria are supplied for an actual treatment.

<a id="evidence-and-version-controls"></a>

## Evidence and version controls

- **BIS:** [SHA-linked BIS 2.0 manual v7](https://sha.kerala.gov.in/wp-content/uploads/2025/12/BIS-2.0-Web-Usermanual_English_ver7.0.pdf), revision **13 February 2024**, 46 PDF pages; §§8–9 pp. 16–20. The December 2025 upload directory does not date the content.
- **Provider baseline:** [SHA-linked TMS provider manual](https://sha.kerala.gov.in/wp-content/uploads/2024/02/PMJAY2.0-TMS-Provider-Usermanual_v10.pdf), 47 pages, revision-list **v10, 6 September 2023**, release table **9.0**. Registration §§2.1 pp. 11–15; preauthorization start §2.3 pp. 17–21. Printed/PDF page numbers coincide here.
- **Newer comparison:** [government-hosted NHA-authored provider v12](https://cdnbbsr.s3waas.gov.in/s3169779d3852b32ce8b1a1724dbf5217d/uploads/2025/02/202502241901320024.pdf), **10 January 2025**, 43 pages, pp. 11–15. This is not on the selected SHA training link and its adoption in Kerala was not verified. Its revision history also dates v10 differently from the baseline: do not presume a clean version chain.
- **Payer:** [SHA-linked payer v6](https://sha.kerala.gov.in/wp-content/uploads/2024/02/TMS-Payer.pdf), **6 September 2023**, 54 PDF pages. PPD roles PDF p. 9/printed p. 8; document and adjudication screens PDF pp. 16–17/printed pp. 15–16.

[SHA's training index](https://sha.kerala.gov.in/?page_id=1115) still links the baseline documents. Relevant pages were rendered and visually inspected. Training screenshots depict other states and sample people/hospitals; their identities, clinical values, codes and rates are not reused. A visible control or asterisk documents the specimen, not tested server validation, today's access right or eligibility.

<a id="bis-search-and-member-identification-in-visual-order"></a>

## BIS search and member identification in visual order

References below are to **BIS v7 PDF/printed pages**. Earlier login/operator e-KYC screens and later family-addition/correction workflows are not fully mapped.

| Location and exact displayed labels | Meaning, source and limit |
|---|---|
| **16–17, §8 Search:** `Scheme`, `State`, `SubScheme`, `District`, `Search By`; dropdown examples `Family Id`, `Aadhaar Number`, `Name`, `Location - Rural`, `Location - Urban`. | Search context constrains the source population. The text specifically describes choosing PMJAY for scheme/sub-scheme when searching that scheme; it does not identify Kerala's current category configuration. Aadhaar is one depicted search criterion, not proof that it is the only search key. |
| **17, Figure 3:** `Family Id` entry and search icon; result `1 Family found`; header `Family ID`, `Source - PMJAY`, `Address`. | A family-level source result, not individual authentication, treatment entitlement or a hospital stay. Asterisks are visible on `Scheme`, `State`, `Search By` and `Family Id` in the depicted family search. `SubScheme`/`District` are not declared universally optional simply because no asterisk is visible. |
| **17–18, result rows:** `Sr.No`, `Name`, `Father/Spouse Name`, `Relation`, `Mobile No`, `eKYC Status`, `Card Status`, `Action`; tools `Download Card`, `e-Kyc`, `Link Aadhaar`, `Search by name`. | Individual rows sit beneath the family. `Identified`/`Verified` e-KYC and `Pending`/`Non-Generated` card examples are separate statuses. Their complete state meanings and current transition rules were not established. A shared phone/name is not a safe unique match. A result row is not an eligibility order. |
| **18, §9 Card Generate and Beneficiary e-KYC:** profile `Source Type: PMJAY`, `Aadhaar Number/Virtual ID`, `Family ID`, `Member ID`, `Aadhaar Status`; authentication `Aadhaar OTP`, `Finger Print`, `IRIS Scan`, `VERIFY`, `BACK`. | Confirms separate family and member references in this screen. Identity evidence/authentication is not itself proof of current scheme/category entitlement. BIS operator authentication at login must not be confused with beneficiary authentication. |
| **19, OTP illustration:** `Beneficiary's AADHAAR OTP`, `Operator's MOBILE OTP`, `RESEND OTP`, `REFRESH`. | The dated manual describes dual verification in this route. No OTP or contact values are copied or generated, and no claim is made that every route uses these controls today. |
| **19, matching/additional information:** `Photograph`, `Capture Photo`, `Matching Score`; `Do you have mobile number?`, `Year of Birth`, `Relation with Family Head`, `Pincode`, `State`, `District`, `Rural or Urban`, `City`, `Town`, `SUBMIT`. | Source text asks the operator to compare existing details with e-KYC and capture required information. Its displayed greater-than-80% auto-approval statement belongs to this dated card/e-KYC workflow. It is **not** a current Kerala threshold, a clinical decision, treatment authorization or permission for an AI tool to merge identities. The downstream approval record is separate evidence. |

The p. 20 `e-KYC Action` examples distinguish completion with card auto-approval from completion **sent for approval**, with a reference number for status tracking. That reference is a card/e-KYC approval-request reference, not a facility registration, treatment authorization or claim. No sample reference value is copied.

BIS pp. 7–8 describe beneficiary/operator roles, including state-authorized operators and distinct approver stages. Presence of a control in an operator screenshot is not authority for any hospital clerk to add a family member or edit the source list. Current correction/approval roles and source eligibility rules remain questions.

<a id="provider-search-and-registration-in-visual-order"></a>

## Provider search and registration in visual order

Baseline references are **provider PDF/printed pages 11–15**. The page-14 illustration specifically follows the **non-Aadhaar-authentication exception**, so its uploads must not be imposed on every ordinary registration by extrapolation.

| Location and exact displayed labels | Responsibility and distinction |
|---|---|
| **11–12, login/role notes** | Manual says PMAM/Medco may register Aadhaar-authenticated beneficiaries and MS may register authenticated/non-authenticated beneficiaries. These are documented role statements, not verified Vandanam permissions. Staff login/UMP approval and patient identity authentication are different operations. |
| **13, `Search Beneficiary`:** payer/SHA selector, search-value field, `SEARCH`; helper text requests payer/beneficiary SHA and search value. Text lists Ayushman ID/mobile/ABHA search. | Selecting the correct scheme/payer context and patient record precedes registration. Mobile/ABHA retrieval is not a scheme eligibility test. The returned card displays age, gender, mobile, address, district/state, care plan and ABHA details in the specimen; it does not show a separate facility UHID/IP link. |
| **13, `VERIFY` → `Verify Beneficiary`:** `Select the Authentication Type`, `Finger Print`, `Iris`, `Face Auth`, `Proceed without Aadhar Authentication`, `PROCEED`, `BACK`. | The selector has an asterisk in this specimen. Text routes authentication failures to the exception control; the MS role note and published exception documentation must also be considered. A failed biometric match is not equivalent to an ineligible person. The checkbox is not authority to bypass identity verification. |
| **14, profile strip:** patient summary, `Mobile Number`, `PMJAY ID`, `Address`, `New Born Baby`. | Displays selected scheme-person context. It does not establish that PMJAY ID, BIS Member ID and later Program ID are interchangeable database keys. Newborn route is not traced for the adult fictional cases. |
| **14, `Communication Address`:** `Current communication address is same as card address`, `Pincode`, `State`, `District`, `Village/Town/City`, `Address Line 1`, `Address Line 2`. | Patient/authorized helper supplies current address; staff compare source values. Asterisks are visible on the first four address fields. No mandatory assertion is made for address lines from their appearance alone. Copying the card address is an input choice, not verification of present residence or eligibility. |
| **14, `Care Plan`:** `Care Plan`, `Patient Status Type`. | Text says care plan defaults; screenshot shows `Inpatient (IP)` for status, with an asterisk. A default plan does not replace the member/category check, and TMS inpatient status is not the hospital's signed admission decision. |
| **14, `Patient Attendant Details`:** `Self`, `Other`, `Full Name`, `Mobile Number`, `Enter OTP`, `VERIFY OTP`. | Text calls for relationship details for `Other`; baseline picture shows `Self`. Mobile has an asterisk. Contact/OTP verification does not confer representative authority to consent, change the beneficiary or receive funds. |
| **14, `Authentication Consent`:** `MS Declaration Form`, `Consent Form`, `Remarks`, `EDIT`. | All three entry labels show asterisks **in this illustrated exception path**. Underlying blank forms, required signatory/capacity and retained originals were not verified. Upload presence or a green completion icon is not proof of valid consent or an approved exception. |
| **14, two checked statements and `REGISTER`/`BACK`** | One statement concerns phone ownership by beneficiary/family rather than PMAM; the other covers sharing identity/health data with NHA, retention/sharing and communications. This observes bundled specimen wording, not informed-consent completion. Text instructs selecting the declaration after mandatory details. Current notice, refusal/withdrawal, representative and retention procedures remain open. |
| **15, `Hospital Dashboard`:** `Preauthorization to be Submitted`, `Preauthorization Pending`, `Under Treatment`, `Claims to be Submitted`; case `Program ID`, `Registration ID`, `Registration Date`, `Wallet Balance`; `Patient Status`. | Registration produces a TMS case under a preauthorization-to-submit queue. Displayed wallet balance is not a bill/payment, package approval or proof that the right member/stay was linked. An actual receipt/audit event and facility cross-reference remain missing. |

<a id="source-to-record-mapping-and-decisions-requiring-evidence"></a>

## Source-to-record mapping and decisions requiring evidence

| Reference or finding | Evidenced scope | Needed before treating it as established |
|---|---|---|
| Scheme family and member | BIS `Family ID` and `Member ID`; result source/context. | Correct source category and individual match, with current authorized verification/approval. Do not allocate a family member's treatment to another row. |
| Identity/authentication | Identity evidence, e-KYC/authentication result and, if applicable, documented exception. | Recorded result/reason, reviewing authority and accepted exception evidence. Identity match is not available treatment cover. |
| Eligibility finding | No standalone current Kerala eligibility decision specimen was verified in this bounded sequence. | Authorized category/member eligibility finding, date, source and available entitlement for this episode. A TMS registration or card status alone is insufficient. |
| Facility UHID and IP stay | Belong to facility registration/admission; neither has a clear labelled cross-reference on these provider registration screens. | Explicit linkage and match evidence from the hospital. The accepted [admission study](../../hospital-care/admission/README.md) explains those record purposes but does not prove Vandanam's linkage. |
| TMS registration | Provider `Registration ID`/`Registration Date`, with person `PMJAY ID`/`Program ID` labels at different stages. | Actual identifier semantics and crosswalk; no equivalence to local IP number is assumed. |
| Later request/claim | Provider preauthorization view/preview later shows registration and household/program labels; request and claim are subsequent workflow events. | Separate submission, payer receipt, query/response and decision references. A registration ID does not by itself prove that any request/claim was sent. Claim mapping is deferred. |

<a id="newer-guidance-and-unresolved-conflicts"></a>

## Newer guidance and unresolved conflicts

**ABHA:** [MoHFW's 6 February 2024 primary statement](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2003068&lang=2&reg=48) describes ABHA creation as voluntary. The provider manual merely offers ABHA as a search/display reference. Neither establishes ABHA as a sufficient scheme eligibility credential or universally mandatory admission field. No contrary current Kerala admission screen was verified. ABDM's current FAQ endpoint did not expose readable answers in web retrieval, so it was not used to invent a new rule.

**Aadhaar primary process and exceptions:** [SHA letter SHA/186/2022-MGR(IT), 18 April 2022, with NHA DO S-12018/222/2022-NHA of 2 March 2022](https://sha.kerala.gov.in/wp-content/uploads/2022/05/Aadhar-Authentication.pdf), all three pages visually inspected, directs authentication for registration/discharge. The enclosed NHA letter also describes unavoidable exceptions, including unconsciousness/technical failure, requiring a superintendent's reasoned certificate uploaded to TMS and SHA review. [MoHFW's 4 February 2025 statement](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2099542&lang=2&reg=48) continues to describe Aadhaar e-KYC/card creation and authentication when availing services. It does not explain away the exception route. These sources support a primary process **with recorded exceptions**, not universal denial for lack of successful authentication and not an assertion that any ID alone grants eligibility. Current Kerala exception SOP, accepted alternative evidence and actor permissions remain unverified.

**Provider v12 comparison:** pp. 13–15 retain search/verification and registration-before-preauthorization. The registration picture now shows `Relationship` for `Other` and `Medical Superintendent Declaration Form (During Admission)` plus `Remarks`; a separate `Consent Form` upload is not visible there, although accompanying prose still mentions both documents. This is a text/screen conflict, not proof that consent was abolished. Page 15 additionally displays **`Eligibility Check Pending`** on the registered case. Version 12 p. 11 says Medco/MS register only authenticated beneficiaries, while p. 12 allows MS authenticated/non-authenticated registration—an internal role conflict. Current SHA/hospital configuration cannot be reconstructed by selecting whichever sentence is convenient.

No later public SHA replacement screen/SOP resolving these points was located in the bounded check. An [NHA emergency TPIN FAQ](https://supportbeta.nha.gov.in/kb/faq.php?id=26) is still public but says updated eight years ago; its payment/identity instructions are **not adopted as today's Kerala rule**. Current website availability is not a new effective date. The inventory's package-master gap also remains unchanged.

<a id="bounded-preauthorization-request-start"></a>

## Bounded preauthorization request start

This maps **only the start and handoff**, using baseline provider §2.3 pp. 17–21 and payer v6 PDF pp. 16–17. No treatment/discharge or claim decision is inferred.

| Gate / source screen | Observed fields or controls and evidence boundary |
|---|---|
| Registered case → provider p. 17 | Select case from `Hospital Dashboard`. Before proceeding, require a verified member/stay association and separately supported eligibility/specialty permission. The dated screen alone does not supply that proof. |
| Provider p. 18, `Medical Information` | `General Findings`, `Family History`, `Personal History`. Clinician-authored source content; staff may check completeness but cannot invent facts or clinical justification. |
| p. 18, `Admission Information` | `Authentication Consent`, `Admission Details`: `Admission Date`, `Proposed Surgery Date`, `Admission Type`, `Medico Legal Case`; example also shows `FIR Report`, `Incident Date`, `FIR Date`. Asterisks in the depicted conditional example do not make FIR evidence mandatory for every admission. Proposed surgery date differs from actual care and from request time. |
| pp. 18–19, `Diagnosis` / `Treatment Plan` | `Search Diagnosis`, `Selected Diagnosis`, `Diagnosis Type` (`Primary`/`Secondary`), `ADD`; then `Speciality`, `Procedure`, `No. of Days/Units`, `ICHI Code`. Clinical diagnosis/procedure coding and scheme package choice are distinct. A displayed diagnosis or ICHI code is not automatically a package code. |
| Package/criteria gate | Current Kerala code, scope, version, rate basis, specialty approval and required clinical/attachment criteria are **unverified**. No real code, diagnosis, procedure or invented rate is used here. A documented source criterion must be checked by the responsible clinical/administrative reviewer before an actual package can be selected. |
| p. 19, `Investigations` / `Care Team Details` | `ADD OTHER DOCUMENTS`, `Attachment`, clinician/team identity/registration or HPR reference, qualification and contact columns. Attachment list is selected-case dependent; sample report types are not a universal required packet. Verify source/patient/version and attestation, not merely filename presence. |
| p. 19, `Finance` / `Amount and Incentive Details` | Columns include `Package Code`, `Package Type`, `Procedure Cost`, `Stratification Cost`, `Quantity`, `Package Cost`, `Adj Factor`, `Incentives`, `Total Amount`; control `PREVIEW & VALIDATE`. These are proposed/calculated request values, not received money. Sample rates and incentive percentages are not copied. |
| p. 20, `Preauthorization Form - Preview` | Preview displays `Household ID`, `Program ID`, `Registrations Number`, `Registration Date`, `Wallet Balance`, diagnosis/treatment summaries; `VALIDATE`, `EDIT`, then `INITIATE PRE-AUTHORIZATION`. These labels expose a crosswalk question; no equivalence of household/family/program/member keys is proven. Text describes a successful-submission message; it does not provide a verified payer receipt format. |
| Provider p. 21 → payer | Manual routes the initiated request to **PPD**, or under-treatment status for configured auto-approved procedures. No auto-approval rule is assumed for this hospital/package. Obtain submission/receipt timestamps and linked payload, not just a queue label. |
| Payer PDF pp. 16–17 (printed 15–16) | `PPD Documents Checklist`, verification `CORRECT`/`INCORRECT`; `Static details about procedure(s)`, `Actionable details`, per-package `Action`, `Reason`, `Remarks`, `Document Status`, `Amount Approved`; final `Action` (`Approve`, `Reject`, `Query`), `Remarks`, `SUBMIT`/`CANCEL`. These are actual dated decision-screen observations, **not a found authorization-letter specimen**. Human review and the resulting recorded decision remain separate from a default dropdown/algorithm-populated action. |

Stop at the recorded receipt/query/decision. Missing current criteria, authorization-letter layout, accepted attachment/consent forms and current audit trail remain open. Registration, a green validation mark, request success, approval and bank receipt are different assertions.

<a id="two-fictional-match-paths"></a>

## Two fictional match paths

No patient data, real identity numbers, package code or amounts are supplied. Unlike the earlier inventory's explicitly arbitrary monetary illustration, this trace invents **no rate or requested amount**.

**Ordinary match — FIC-KASP-MATCH-A:** an authorized operator searches the correct state/scheme/sub-scheme using a fictional family reference. The intended adult member is identified within that family; staff verify corroborating source details and recorded member/identity status rather than matching by name alone. Assume the authorized eligibility finding and normal authentication/consent evidence are separately confirmed for this illustration. Hospital staff then link its own fictional UHID and inpatient stay to the selected person. One TMS registration is associated with that stay; it is not substituted for the UHID/IP record.

For the request-start illustration only, assume responsible staff subsequently validate the appropriate **unnamed fictional bundle** against an accepted current master and clinical criteria. This is a hypothetical prerequisite, not a claim that the research has found that master. Staff prepare clinical/admission/supporting evidence, review the case/identity crosswalk and preview. A fictional submission event is followed by a distinct receipt, then a PPD query about a missing existing report. The source custodian and clinical author verify the report/version; authorized coordinator returns it linked to that query. A separate hypothetical PPD decision could then be recorded. No decision amount, letter fields, automatic approval, treatment delivery, claim or receipt of money is asserted. In real research validation, the unresolved master/permission gates must be evidenced first.

**Ambiguous record — FIC-KASP-MATCH-B:** two candidate members have similar names and share the family mobile; the presented source detail conflicts with one row and does not distinguish the other. No result is labelled “ineligible” merely because matching is unresolved. Staff do not choose the first result, reuse A's identifier, create a duplicate member or manufacture an authentication result. PMAM/authorized BIS operator can gather permitted corroborating evidence and route source-list correction or approval to the currently authorized reviewer. If an unavoidable authentication exception is relevant, the dated instructions point to superintendent certification/SHA review; that does not resolve a wrong-person match.

The next recorded finding must say what was resolved, by whom, from which source and when. Until then this illustrative scheme registration/request is not treated as ready. Facility clinical access/admission follows the hospital's own authorized process; this research does not direct delay or denial of care. Two candidate rows, **zero verified matches** and **zero justified new scheme cases** at this checkpoint are consistent. After valid resolution to one person, at most the one correctly linked case intended for that stay should proceed; no two authorizations are inferred from two search results.

<a id="validation-versus-document-reading-ai"></a>

## Validation versus document-reading AI

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets).

An ordinary baseline is staff review of source/list context and family/member details, deterministic exact-reference and format checks, duplicate-case checks and required-document validation for the verified active rule set. Direct transfer of an already verified facility/scheme cross-reference can reduce retyping. None proves identity merely from a matching name, phone or well-formed number.

**AI hypothesis:** source-linked extraction could draft names/dates/references from variable scans and highlight mismatches or missing evidence for a trained reviewer. It must retain original text/page, uncertainty and conflicting values, keep family/member/facility references separate, and leave missing values blank. It must not select a candidate person, merge records, infer eligibility/consent, set authentication status, generate clinical criteria or submit a request. The BIS manual's displayed matching score is an observed dated system feature, not validation of this hypothetical AI.

Compare manual/checklist, deterministic/direct-transfer and AI-assisted review on fictional packets: shared-phone namesakes, transliteration differences, wrong-family evidence, unreadable digits, stale card/status, mismatched IP record and absent exception certificate. Measure false matches/merges and missed mismatches first, then false rejections/flags, source fidelity and staff correction/verification time. Human verification and authorized findings remain necessary; no local performance benefit is established. See the existing [ICMR AI ethics reference](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR). Do not use identity/biometric data for a pilot without an approved data-access and retention arrangement.

<a id="review-checkpoint-and-next-bounded-trace"></a>

## Review checkpoint and next bounded trace

This closes the **published search/registration and request-start trace for review**, not the scheme tranche. Current source eligibility criteria, active BIS/TMS build, MS/operator permissions, consent/exception forms, hospital crosswalk, package master/specialty criteria and receipt/decision artifacts remain open. See [staff questions](../../../research/deferred-field-validation.md#kasp-beneficiary-registration-and-request-start).

Next trace the **provider claim-start and payer assessment/settlement-to-hospital-receipt** sequence, after distinguishing each manual version's page numbers. Use the published claim/decision screens and 2026 government-hospital accounting order alongside actual blank remittance/allocation artifacts if accessible. Keep current package and decision-letter gaps open, use no real code or invented rate, and stop short of operational certification. The existing [inventory's payment example](README.md#one-wholly-fictional-covered-bundle-path) remains a historical arithmetic illustration, not a verified tariff for that next trace.

The [discharge-to-claim/assessment/payment-evidence trace](claim-settlement.md) now develops that next segment and supplies the [first scheme tranche closeout](claim-settlement.md#first-scheme-tranche-closeout).

<a id="scoped-financial-entity-navigation"></a>

## Scoped financial entity navigation

[KASP beneficiary/entitlement](entities/beneficiary-and-entitlement.md) owns the family/member, verification and current-eligibility distinctions; [scheme preauthorisation/claim](entities/authorisation-claim-and-settlement.md#scheme-preauthorisation-and-query) links this request-start and PPD evidence. [Employer entitlement](../employer-arrangements/entities/agreement-entitlement-and-credit.md#employee-and-beneficiary-entitlement-evidence) and [private policy membership](../private-insurance/entities/policy-and-beneficiary.md) remain separate comparisons, with no shared eligibility authority or proven identifier equivalence.

<a id="saved-kasp-member-site-package-and-claim-payment-navigation-18-november-2026"></a>

## Saved KASP member site package and claim payment navigation 18 November 2026

Saved owners only; no originals reopened, current eligibility/configuration verified, private/live action, source hunt, package/clinical value or new fictional path. Existing exact fields remain in their source tables and historical examples stay unextended.

**Member/site/package → request and decision scope.** [BIS identity/member observations](#bis-search-and-member-identification-in-visual-order) → [hospital registration](#provider-search-and-registration-in-visual-order) → [identity/eligibility/reference mapping](#source-to-record-mapping-and-decisions-requiring-evidence) → [authentication/consent/version conflicts](#newer-guidance-and-unresolved-conflicts) → [site/specialty limits](README.md#named-hospital-and-scope) → [package/request fields and PPD screen](#bounded-preauthorization-request-start). BIS v7/2024, SHA-linked provider v10/2023 with release-table9.0, comparison v12/2025 and payer v6/2023 retain distinct scope. Current local adoption, individual eligibility/exception authority, facility UHID/IP link, active site/specialty/package/version and actual accepted request/receipt/scoped decision remain missing. Programme/card/list/status does not close these joins. No current extension/decision-letter specimen is supplied by a procedural mention, button or default. [Source register](../../../research/sources.md#kasp-beneficiary-registration-and-request-start-evidence).

**Claim/documents/query/scrutiny → payment mark, external credit and allocation.** [Discharge and claim fields](claim-settlement.md#discharge-evidence-to-submitted-claim) → [newer differences](claim-settlement.md#material-newer-provider-differences) → [CEX/CPD/ACO/SHA review](claim-settlement.md#payer-review-query-and-approval-fields) → [payment/credit/allocation boundary](claim-settlement.md#payment-initiation-remittance-bank-credit-and-allocation) → [Kerala accounting responsibility](claim-settlement.md#current-year-kerala-accounting-responsibility). Uploaded source version/attestation/actual receipt, hospital versus internal query, competent scrutiny/outcome and bill/claimed/approved/adjusted amounts remain distinct. Green Channel Log initiation and v12 `Payment Received` are source-screen examples, not normal-route transfer or actual credit/allocation evidence. Order19/2026 is government-hospital accounting responsibility, not a bank record. [Empirical owner](measured-financial-burden.md) retains Haryana respondent expenditure/denominator conflicts separately from Bihar's historical overdue claim snapshot and audit endpoint ambiguity; no pooling, trend or Kerala/payment inference. [Source register](../../../research/sources.md#kasp-claim-assessment-receipt-and-first-tranche-closeout-evidence). Decision, denial, delayed/short receipt or a source liability feature does not by itself establish beneficiary liability. Actual beneficiary position remains separately unverified; no universal financial-care gate is inferred.

Saved-only KASP synthesis accepted18November2026 at source-purpose/version/role learning-navigation limits. Actual decision/payment-mark→hospital credit/allocation question parked for later specifically authorised local attributable evidence; no hunt/deeper trace/scenario. National/dated Kerala instructions/software and Haryana/Bihar empirical scopes stay separate; all37 hypotheses untested.
