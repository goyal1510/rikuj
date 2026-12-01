# Abdm consent request trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="abdm-wrapper-consent-request-documentary-trace"></a>

# ABDM wrapper consent-request documentary trace

**18 November 2026 - accepted with source/status/version and request/grant/receipt/access/review limits.** The [ABDM candidates](abdm-identity-registry-and-sharing-candidates.md) are approved at their source/status/version limits. This owns W's documented request/status fields and one fictional lab-to-clinic request history. Product/customer target remains open; all **37 hypotheses remain U**. Documentary research only: no live/sandbox/API invocation, account, OTP, actual consent, real personal/sample values, credentials, private lookup, contact, submission, medical/legal decision, integration design, our API/schema/code/implementation, commit or push. No complete payload, command or executable request is reproduced.

<a id="original-version-commit-and-visual-locators"></a>

## Original version commit and visual locators

**W - NHA-ABDM Wrapper guide**, [pinned original26-page PDF](https://github.com/NHA-ABDM/ABDM-wrapper/blob/bcc69513daddd18971a819a7afa44ec2b0ccf979/docs/ABDM-Wrapper_Doc.pdf), **Updated29 November2024**, repository commit `bcc69513daddd18971a819a7afa44ec2b0ccf979`. Re-retrieved18 November2026: **1,129,174 bytes**, SHA-256 `118caa7c8f697300b69959d841d26acb1a8be9c562426ea735cd2fd6cf19d005`, matching the inventory. Full **PDF pp16-23** rendered and visually rechecked. Pages are PDF locators: §9.8 begins low on p16; request continues p17; §9.9 pp18-21 includes accepted, denied and granted samples; §§9.10-11 pp22-23 distinguish data request/status. P16's upper table belongs to the preceding data-transfer section and is not part of the consent request.

[Same-commit wrapperV3 documentation](https://github.com/NHA-ABDM/ABDM-wrapper/blob/bcc69513daddd18971a819a7afa44ec2b0ccf979/docs/wrapperV3.yaml), declared **3.0.0**, is a separate technical-document cross-check for group names/requirements, not a repaired or merged PDF. Both are wrapper documentation/samples, not a certified current network interface, patient-facing consent screen or evidence a clinic deployed them. Earlier V1 materials are not silently substituted.

The [owning edition/status inventory](abdm-identity-registry-and-sharing-candidates.md#source-editions-status-and-inspected-locators) retains the identified2020 final policy,2022 draft and guidelines, continued2025 policy reference without a no-later-change guarantee, NRCeS displayed/history discrepancy and registry-screen provenance. No fresh current-law or deployment determination here. **HIP**, **HIU**, **careContext** and technical labels below are **SOURCE vocabulary**: record-providing facility, record-requesting facility and linked care-event grouping in Indian operations. They do not rename our patient/facility/doctor/report entities.

<a id="observed-nested-request-fields-and-group-membership"></a>

## Observed nested request fields and group membership

The table follows the PDF sample's printed nesting/order, with longer identifiers as source labels only and no sample values. A dot means membership in the **source document's** group, not an implementation specification. Outer `requestId` and `timestamp` precede the `consent` group; p17 shows the remainder.

| Source field/group in reading order | Observed meaning/context and limits |
|---|---|
| `requestId` | Wrapper request reference in the example envelope. Not the patient/local hospital/report ID, grant-artefact ID or later data-request reference. No universal issuer/identity equivalence established. |
| `timestamp` | Example request timestamp. Printed strings use date/time, fractional seconds and `Z`, an UTC-format indicator; this does not establish a trusted event clock, report issue time, consent-grant time or mandatory format everywhere. |
| `consent.purpose` → `text`, `code`, `refUri` | Requested use, its source code and reference context. The example's purpose is not proof a patient agreed or that the requester is entitled to that use. The reference field is not a professional licence or evidence of consent. |
| `consent.patient` → `id` | Source patient/address reference. A sample address is not copied. No local registration, ABHA-number/address authentication or correct-person/report association is established by this field alone. |
| `consent.hiu` → `id` | Source requesting service/facility identifier. Not automatically a legal-operator, premises-licence or HFR number. |
| `consent.requester` → `name`, then `identifier` → `type`, `value`, `system` | Requesting person/credential-reference context is distinct from HIU organization and patient. An asserted identifier system/registration reference is not council verification, HPR equivalence, employment, privilege or authorized user identity. Older sample council-system notation is not adopted as current authority. |
| `consent.hiTypes` | Array of requested information types; the visible sample lists **DiagnosticReport, DischargeSummary, HealthDocumentRecord, ImmunizationRecord, OPConsultation, Prescription, WellnessRecord**. Categories are source values, not actual selected individual documents or universally necessary requests. The full list does not mean all categories were granted. |
| `consent.permission.accessMode` | Source mode; PDF illustrates **VIEW**. It does not itself prove a user viewed data. Companion documentation lists VIEW/STORE/QUERY/STREAM as source options, not our recommended modes. |
| `consent.permission.dateRange` → `from`, `to` | Requested record-date window, with timestamp-like example strings. No filter rule establishes whether care date, report period, original issue date or amendment issue date controls inclusion. Not the request timestamp or an established consent-validity window. |
| `consent.permission.dataEraseAt` | Separate requested date/time. Companion wording concerns deletion of data related to consent. This does not establish every access-expiry clock, a legal retention deadline or deletion of the original laboratory record. |
| `consent.permission.frequency` → `unit`, `value`, `repeats` | Source access-frequency terms. PDF illustrates an hour unit and numeric entries; the companion lists hour/week/day/month/year options. No interpretation such as unlimited repeat, successful periodic access or approved frequency is inferred from example numbers. |

**HIP and care-context context:** the p17 request sample does not show populated `hip` or `careContexts` groups. The later p19/20 echoed `initConsentRequest.consent` includes those labels with null values. The companion separately describes `hip.id` and care-context entries with `patientReference`/`careContextReference`. These are not added as populated fields in the p17 request or interpreted as permission for every facility/record. G's prior source definition permits multiple records in a care context; it is not necessarily one report or one local admission.

<a id="stated-technical-requiredness-and-source-inconsistencies"></a>

## Stated technical requiredness and source inconsistencies

P17's error-table explanation calls `purpose.refUri` mandatory in that wrapper context. An example carrying a field is otherwise not a mandatory-field mark. The companion marks a request body required, but its envelope representation differs from the PDF's requestId/timestamp example. Its consent-group required list includes patient/hiu/requester/hiTypes and also names `ConsentV3Purpose`/`ConsentV3Permission`, while the actual property labels are purpose/permission. **Retain this naming mismatch; no silent correction, runnable validation rule or merged schema is made.**

The companion declares dates as strings, with examples, rather than establishing a universal date-time validation/clock policy. There is no patient-facing required-field legend, signature, authorized-representative verification, confirmed local-record association or executed consent on these pages. A wrapper parameter requirement is not a compulsory registration question at every Indian clinic.

**Expiry wording is inconsistent:** p18's error message rejects an expiry later than the present while the adjacent explanation calls for a later time. P21 pairs a patient-not-found error with an expiry explanation. P23 pairs an expired-consent error with explanation text suggesting access. These are distinct source-text inconsistencies, not an expiry algorithm or permission to access expired data. No retry instruction or retention/withdrawal legal conclusion is derived.

<a id="observed-consent-status-and-artefact-context"></a>

## Observed consent status and artefact context

The response tables use technical response codes plus body status/message fields. They are alternative examples, **not one established transaction history**; sample identifiers/timestamps are not copied or assumed consistent across them.

| W locator /source labels | Documentary assertion and its scope |
|---|---|
| P17 request response: `clientRequestId`, `httpStatusCode`, `message` | Shows acceptance of the request. Returned client reference is not automatically interchangeable with original requestId; association needs evidence. Request acceptance is not a patient's grant. |
| P18 accepted-status example: `status`, `errors`, `httpStatusCode`, `initConsentRequest`, `consentDetails` | SOURCE body status **CONSENT_STATUS_ACCEPTED** explicitly separates accepted from granted; detail groups may be null. Response code200 is not full consent or clinical success. |
| P18-19 denial example | SOURCE wrapper status **CONSENT_ON_NOTIFY_RESPONSE_RECEIVED** accompanies this denial example. Echoed request terms appear in initConsentRequest; consentDetails contains consent entries with **DENIED** and null artefacts. Requested scope/period can be visible even when none is granted. |
| P19-21 grant example | SOURCE wrapper status **CONSENT_FETCH_ACCEPTED** differs from nested **GRANTED** consent status. `initConsentRequest` retains requested terms; `consentDetails` separately includes dateRange, dataEraseAt and hiTypes, then `consent` entries. Echoed request fields cannot substitute for actual granted terms. |
| P21 artefact summary | Under `consentDetails.consent[].consentArtefacts[]`: `id`, `lastUpdated`, `hipId`, `careContextReference` array. Several context references may be listed; lastUpdated is null in this sample. A reference/summary is not a complete authenticated or signed artefact, full purpose/access/frequency/validity evidence or a full update/revocation history. |

The PDF summary does not show every term of a full artefact, patient approval interaction/signature or authorized representative evidence. The companion additionally describes `grantedOn` and uses `initConsentV3Request` rather than the PDF label; these are documentation differences, not extra fields in the observed PDF. Expiry/revocation enforcement is not proved by this sample. The [prior policy/guideline inventory](abdm-identity-registry-and-sharing-candidates.md) remains separate context for grant/withdrawal/audit obligations.

<a id="record-mappings-and-separate-evidence-stages"></a>

## Record mappings and separate evidence stages

Reuse [patient/person](../../domains/patient-access/registration/entities/patient.md), [local admission/reference](../../domains/hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [facility/operator parties](../../domains/organisation/facilities/entities/establishment-parties.md), [establishment/registry distinction](../../domains/organisation/facilities/entities/establishment-registration.md), [premises](../../domains/organisation/facilities/entities/premises.md), [doctor credentials](../../domains/organisation/facilities/entities/doctor-credentials.md), [laboratory request](../../domains/diagnostics/laboratory/entities/lab-request.md), [report/version/review](../../domains/diagnostics/laboratory/entities/lab-report.md), [release/representative authority and record custody](entities/release-authority-custody-and-hold.md) and [accepted next work](../../domains/hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md). No new entity or implementation model.

| Evidence stage | Exact evidence that would answer the gap |
|---|---|
| Correct patient/report and record linking | Attributable local patient/admission and report/version association; verified address/local-reference association and care-context membership/history. Matching mobile/name/ABHA address alone is insufficient. |
| Request versus actual grant | Retained original request, mapped response/artefact references, authentic full granted terms and identity/authority of the consenting actor. Compare purpose/type/mode/period/frequency and separately established validity/withdrawal history. No completed UI/full artefact obtained. |
| Accepted data request | W p22 separately shows `requestId`, `consentId`, `requesterId` and acceptance response. It is a data-request assertion, not HIP delivery or completed exchange. No execution is proposed here. |
| Received/decrypted content | W p23 distinguishes waiting from received/decrypted entries, with `careContextReference` and `bundleContent`; errors are separate. Actual attributable receipt/content and source linkage would be needed, not merely an accepted request or artefact status. |
| Correct report version /authorized view | Received document identity, source author/issue/amendment history and local association; separate authorized-user/session/access-audit evidence under actual granted terms. Decryption does not establish permitted view by a particular employee or latest correct report. |
| Clinician review /accepted resulting work | An attributable clinician review and, separately, accepted next-task owner/action record. Data receipt or viewing is not clinical review, acceptance or care completion. |

<a id="one-fictional-laboratory-to-clinic-request-history"></a>

## One fictional laboratory-to-clinic request history

**FIC-ABDM-A** is invented prose-only paperwork, not an executed request/payload or successful exchange. All abstract references and event statements are fictional supporting notes, not actual ABHA/facility/person/artefact identifiers. No copied sample values or clinical findings.

| Fictional supporting document/order | Preserved fact and limited conclusion |
|---|---|
| Local association **F-ASSOC-A/v1** | The scenario stipulates that Lab A's patient **F-PAT-A**, local admission/source reference **F-LOCAL-A**, linked grouping **F-CC-A** and report **F-REPORT-A** are associated by an attributable records note. Lab A is SOURCE HIP (record-providing facility); Clinic B is SOURCE HIU (requesting facility). Their registry, legal, employment and actual access authorities are not verified by these placeholders. |
| Report/version context | Mock source notes identify original **F-REPORT-A/v1** and later amendment **v2**. Care/report period is **3 October2026**; amended issue date is **2 November2026**. No clinical content or reason for amendment is invented. Whether a requested October record window includes v2 despite its November issue is an explicit **date-selection question**, not a chosen filtering rule. The separate version association does not prove what would be transferred. |
| Retained requested terms **F-REQ-A/v1** | Clinic B's fictional records preparer attributes the request to Doctor B, for **care management**, requested type **DiagnosticReport**, mode **VIEW**, record window **1 October2026 00:00 through31 October2026 23:59:59, UTC**, and a separate requested dataEraseAt **30 November2026 00:00UTC**. Hour/1/0 frequency terms are recorded only as fictional requested source values; their operational interpretation is unverified. The request's own asserted creation time is **18 November2026 09:00UTC**, separate from all record/retention dates. No complete payload or representative/credential validation is supplied. |
| Later acceptance account **F-ACCEPT-A/v1** | An attributed mock desk note maps the intended request to a returned client reference and records request acceptance. This resembles the limited acceptance distinction in W; it supplies no patient grant. No call occurred. |
| Later grant-status account **F-STATUS-A/v1** | Fictional preparer records a nested **GRANTED** assertion and artefact reference **F-ART-A**, associated with Lab A and F-CC-A. **No full signed/authenticated artefact or populated granted dateRange/hiTypes/dataEraseAt/mode/purpose/frequency evidence is supplied.** W can represent some granted details, but this assertion alone cannot fill them. Requested terms remain unchanged and cannot be silently copied into a granted-terms record. |
| Documentary clarification **F-Q-A/v1** | Retains request/status versions and asks for actual granted terms, their request/artefact association and the period-versus-amendment-date rule/evidence. No changed scope, implied approval of every report/version or legal clock resolution. Raising a question does not establish its receipt/accepted owner. |
| Separate data-request acceptance account **F-DREQ-A/v1** | A further fictional desk assertion records acceptance against F-ART-A under a **different data-request reference**. This is illustrative documentary acceptance only. No received/decrypted report, content/version proof, user access audit, clinician review or accepted task exists in the fiction; no completed exchange is manufactured. |

Only **requested** purpose/type/window/mode/frequency/erasure date are known in this fiction. Actual granted scope and access-validity terms remain unverified despite the grant-status assertion. Record dateRange, any separately established consent/access validity and dataEraseAt remain three different questions. No withdrawal/retention/deletion determination is made, and the original laboratory records are not deleted or altered. Absence of later receipt/access evidence remains visible.

<a id="ordinary-documentary-checks-and-review-boundary"></a>

## Ordinary documentary checks and review boundary

Retain request, echoed request, grant summary and data-request references separately. Establish authentic full granted terms and correct patient/source/version association; preserve date-selection questions and history without choosing a convenient clock or treating technical labels as authority. Check actual content receipt, authorized view and clinician review/accepted work independently. These are evidence distinctions, not a generic permission checklist, integration design or instructions to execute the sample. No AI hypothesis added; all37 remain U.

The full artefact, patient-facing consent UI/actor authority, current version adoption, local association/linking history, report receipt/version, access audit and accepted review task remain gaps. Accepted with these limits on18 November2026. No later hunt, operational step or next ABDM artifact started.

<a id="visual-source-field-fictional-history-and-navigation-validation"></a>

## Visual source field fictional-history and navigation validation

Complete W pp16-23 re-rendered and visually checked, including request nesting, p16 section boundary, echoed-versus-granted groups, nulls, alternative examples and expiry inconsistencies. Companion3.0.0 group/requiredness names checked without normalization. Fictional terms/dates/versions and reference roles are internally consistent; amendment-window inclusion, full grant and all later receipt/access/review evidence remain unresolved. **180 Markdown files / 3,158 local links / 0 errors**. Owned temporary source/renders/check scripts removed after validation.
