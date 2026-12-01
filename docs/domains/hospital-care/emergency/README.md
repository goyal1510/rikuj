# Emergency

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="emergency-arrival-registration-and-responsibility-handoff"></a>

# Emergency arrival registration and responsibility handoff

**Historical18November2026 tranche:** candidate inventory and [two-page handover trace/closeout](handover-form-trace.md) are accepted at their documentary/source limits, as recorded in the [tracker](../../../research/history/research-log.md#consolidated-ordering-and-correction-history). The former “Backlog item2” ordering followed medication records; it is not a current instruction. [Single current review](../../../research/coverage-review.md#sequenced-next-online-research-backlog) owns the current action. Scope is arrival/ambulance receipt → emergency record/team responsibility → recorded admission, transfer, discharge or unresolved handoff. This studies **administrative and record accountability**, not triage guidance, clinical priorities, diagnosis or emergency treatment. [Sources](source-notes.md) · [staff questions](staff-questions.md).

<a id="primary-evidence-and-actual-blank"></a>

## Primary evidence and actual blank

**ABVIMS and Dr Ram Manohar Lohia Hospital, New Delhi**, official **Emergency Medicine manual**, **RMLH/SOP/ER/04**, issue **01**, **18 April 2024**, revision **00**, revision date **NIL**; 56 PDF pages, with matching printed page numbers at inspected locators. [Official original and locators](source-notes.md#source-register). This is published procedure and an actual blank, not observed current adoption, an emergency event or accepted transfer.

Relevant published roles appear in **pp5–7,16,39–42,52–54**. The same manual includes a real **Interhospital Transfer Performa Adult/Pediatric, pp55–56**. It is a transfer/handover specimen, **not an initial emergency assessment form or arrival register**. Its clinical-condition labels remain source labels only; no values, category interpretation or treatment decision are supplied here.

The bounded search found this blank on the named hospital's own host. No separately inspected blank arrival register or initial assessment form establishes those field layouts. Some search results were completed records or third-party copies; they were not opened or used. No second institution's form is merged into RML's process. A diagram, policy role, form prompt and completed record would provide different evidence.

<a id="existing-homes-reused"></a>

## Existing homes reused

Reuse [patient identity and booker](../../patient-access/registration/entities/patient.md), [request arrival and handoff](../../patient-access/registration/entities/request-arrival-and-handoff.md), [IPD admission and bed allocation](../admission/entities/ipd-admission-and-bed-allocation.md), [ward receipt](../admission/ward-receipt.md), [referral and receiving acceptance](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md), [records authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md) and [safety action/verification](../../support-operations/incidents/entities/incident-investigation-action-and-verification.md).

Emergency attendance is not automatically IPD admission. An accompanying person, referrer, transporter, registration clerk, treating team and authorised representative have distinct roles. Physical movement/receipt, patient identity linkage, packet receipt and accepted clinical responsibility do not follow from one another. No new formal model, universal identifier or mandatory field list introduced.

<a id="candidate-records-roles-and-boundaries"></a>

## Candidate records roles and boundaries

| Candidate | Evidence actually available | Responsibility or missing evidence |
|---|---|---|
| Arrival mode and entrance receipt | P39 §1.1 names ambulance/patient attendant; §1.2 assigns entrance receipt to Ward Boy/Casualty Manager; §1.3 names Ward Boy for movement to the emergency area. P5 has a flow diagram. | Entrance receipt/movement is not clinical-team acceptance, verified identity or packet receipt. Actual receiving person, event record and time remain unobserved. Diagram arrows are not acknowledgements. |
| Emergency assessment and responsible team | P39 assigns history/examination to CMO Supervisor or Resident Doctor on duty and recording of observations to Nurse. | These are procedure roles, not named assigned clinicians, actual assessment/signature or accepted shift responsibility. Clinical content/priority remains with responsible team, outside this study. |
| Unidentified versus verified person | P16 identifies EMO Supervisor on duty responsibility and EMO/shift resident roles, with unknown-person medico-legal documentation and efforts to find relatives/guardians. | Preserve **EMO** versus **CMO** wording rather than normalising titles. No temporary-name/number format, identity-verification standard or merge/correction authorisation is provided in the inspected blank. Later identification is not an automatic match or erasure of the original record. |
| Registration and reference numbers | P7 says the patient will be registered; p42 lists registration form, unique ID and case file as generated records. P55 blank prints **CR Number**. | Emergency attendance number, UHID, CR number and IPD number are not declared equivalent. No actual emergency-number/UHID/IP mapping, issuance event or registration-screen fields inspected. Temporary identifier remains a candidate concept, not a printed RML field. |
| Arrival registration assessment and handoff times | P55 has handover date/time; p56 has clinical-record time/date and transfer-completion date/time prompts. | These are distinct contexts, not necessarily arrival, registration or assessment timestamps. No separate inspected initial-register layout or actual event-versus-entry times. Do not infer durations, delay, response target or clock start. |
| Accompanying person and referrer | P55 asks contact person/name/relationship/mobile, awareness of transfer and referring-hospital contact/name/contact/signature/designation. | Contact, accompanying person, referrer and authorised consenter differ. A phone number or awareness tick is not identity verification, consent, receipt or authority. |
| Ambulance patient and packet handoff | P54 §4 describes document packet and ward nurse completing transfer form; accompanying nurse is responsible for adequate handover. P55 records transport mode as a label. | A transport request/dispatch or physical arrival is not accepted responsibility. Need actual sender/receiver, patient association, documents transferred, discrepancies and acknowledgements; no inbound ambulance-packet receipt blank obtained. |
| Transfer document set and completion | P56 has attachment Yes/No prompts for medication chart, investigation chart, summary and relevant reports, then completion by print/sign/designation/date/time. | Attached is not read, verified complete, current or accepted by destination. Completion signer is not labelled receiving consultant/team. Document-approval footer authenticates template, not an individual transfer. |
| Consent and transfer authority | P41 §4.2 names specialty/patient or attendant for applicable explained/signed consent. P52 checklist names senior-consultant decision and relatives' written consent; p54 names Medical Director authorisation. | Source-specific requirements, not a universal legal opinion or proof every relative has authority. Unknown/unaccompanied-person authority, capacity/representation and applicable current rules remain open. Blank's awareness prompt does not replace consent. No consent/clinical decision made. |
| Disposition admission and movement | P41 names specialty/registration-related roles for admission formalities; CMO Supervisor for bed availability, CMO/ward nurse for informing destination and Ward Boy/Casualty nurse/Resident Doctor for movement. P41 also assigns home disposition to CMO Supervisor. | Recorded clinician decision, formal admission, destination notification, movement and ward acceptance need separate evidence. No disposition decision/signature/arrival-to-IPD blank inspected; no discharge suitability determination here. |
| Receiving acceptance and responsibility | P53 standards distinguish referring consultant, transport team and receiving team formal handover, with mode-specific responsibility wording. | Treat this as RML's documented rule, not universal transport law or a single rule across modes. P55–56 lacks a dedicated named destination-acceptance block; actual accepting facility/team, acknowledgement and pending owner must be established separately. |
| Record correction and reconciliation | Generated-record list and CR field support keeping associations to a case; existing identity/custody homes explain record distinctions. | No inspected emergency alias/merge, corrected registration, version, signer or audit trail specified. Who may reconcile temporary/verified references, confirm patient match and notify packet recipients remains a staff question. Preserve history, do not silently relabel records. |
| Visibility and custody | Role table and transfer documentation assign specific activities. | No complete access matrix, purpose/permission, correction delegation or cross-facility sharing authority inferred from a public blank. What registration, clinicians, nurses, transport, MRD and MLC staff may see/edit/share needs local evidence. |

<a id="documented-receipt-versus-formal-handover"></a>

## Documented receipt versus formal handover

**In plain language — saved-evidence clarity pass, 19 November2026.** The [planned hospital composition](../../../journeys/illustrative-walkthrough-2-planned-hospital-admission-and-return-home.md#illustrative-walkthrough-2-planned-hospital-admission-and-return-home) starts from a recommendation and intended admission destination. This emergency evidence starts with a person brought by ambulance or an attendant and the hospital's entrance/emergency-team functions. An emergency attendance is not automatically an IPD stay: a later recorded admission, transfer or home disposition differs from physical movement and destination receipt. This comparison explains record/responsibility boundaries, not the order or priority of care for a real patient.

The saved source is **ABVIMS/Dr RML Hospital's Emergency Medicine manual, issue01,18April2024, revision00/NIL**. Its procedure names Ward Boy/Casualty Manager for entrance receipt and Ward Boy for movement, CMO Supervisor or Resident Doctor for clinical-team functions and Nurse for recording. These are published roles, not actual named receivers or observed assessment. The unknown-person passage separately uses **EMO** wording; it supplies no inspected temporary-number format, verification/merge rule or authorised later correction history. An attendant's account, a CR Number or a transport note alone cannot establish the person's identity or accepted responsibility. [Exact roles and limits](handover-form-trace.md#procedure-establishes-actions-and-roles-not-completed-events), [missing identity/correction evidence](handover-form-trace.md#missing-receiving-identity-and-correction-evidence).

Keep **the person, the papers and the responsibility** separate. Someone may receive/move the person without establishing which clinical team accepted care or which documents it received. The actual **Adult/Pediatric interhospital transfer blank, pp55–56**, records sender/person/reference, attachment declarations and completion context; it is not an initial emergency register/assessment form or a universal age/service pathway. Its signer/template footer is not a dedicated destination-team acceptance record. The source's formal handover/transport-mode wording and nurse/consultant/Medical Director roles stay scoped to this manual, not a universal legal or clinical rule. [Blank applicability](handover-form-trace.md#specimen-and-applicability), [packet/receiver distinction](entities/emergency-reference-packet-and-acceptance.md#source-specific-observations).

What can remain unfinished is the identity association, absent or outdated papers, a notified destination that has not accepted the patient, or a task whose next owner is unknown. Sent/attached, actually received, reviewed and accepted pending work are different facts. Current local version/delegates, actual receipt, packet contents and later identity/correction notifications remain unproved; no new case or clinical instruction is added. Exact labels and earlier fictional histories stay in the trace. No original was reopened, search launched, or private/interview access authorised.

**Four questions for later specifically authorised staff/local evidence:**

- What current record identifies the entrance receiver, the responsible emergency team and the actual papers received, without treating those as one acknowledgement?
- When identity is uncertain, which local reference is used, who may approve a later association/correction, and how are the original record and notifications to earlier recipients retained?
- For an applicable referral/transfer or admission branch, what evidence distinguishes the sender's completed form and destination notification from actual patient/packet receipt and accepted responsibility?
- Who accepts missing documents, unresolved identity or other pending work across the receiving team/shift, and what attributable evidence records its later resolution or continued ownership?

<a id="fictional-ordinary-arrival-and-later-disposition"></a>

## Fictional ordinary arrival and later disposition

**FIC-ER-01**, invented hospital H, person P, emergency attendance E1 and packet K1; not RML or an actual case. No symptoms, category, medical observations, care instructions or treatment decisions supplied.

1. P arrives with an ambulance/attendant and K1. Imagined entrance receipt A1 establishes its own actor/event only. The source's entrance roles do not automatically establish who clinically accepted P or who took K1.
2. An authorised registration record R1 and responsible emergency-team record C1 would separately associate P/E1 and record the relevant actors/times. These are explanatory fictional references, not RML field names. Arrival, registration, assessment-record time and data-entry time must not be collapsed.
3. If the responsible clinician records a later admission/transfer/discharge disposition D1, keep that decision and its signatory/time separate from logistics. In the imagined admission branch, a new IPD record and destination notification/movement require their own evidence; a bed allocation does not prove ward receipt.
4. A documented receiving acknowledgement W1 could establish accepted patient responsibility within local rules; a separate packet acknowledgement K2 could establish what documents were received. Only attributable, appropriately scoped evidence supports each transition. No actual W1/K2 or observed care is asserted.

This is an ordinary evidence path, not a validated RML end-to-end workflow or an instruction about when care/registration should occur. Clinical judgement and responsibility remain with authorised staff.

<a id="fictional-unknown-identity-missing-packet-and-unaccepted-handoff"></a>

## Fictional unknown identity missing packet and unaccepted handoff

**FIC-ER-02**, invented person U arrives with an unverified description, claimed transfer packet K3 is unavailable, and a transport note claims delivered without attributable emergency-team acceptance. A local temporary reference T1 is a fictional concept, **not a published RML alias format**. Unknown identity does not establish a specific clinical category or legal conclusion in this example.

RML p16 documents EMO Supervisor/shift resident responsibility and a medico-legal record path for its unknown-person scope. That supports identifying the institutional role to clarify source applicability, not making a clinical/legal determination here. The role table identifies who handles entrance, registration/admission steps and records; it supplies no completed identity check or accepting signature.

Potential resolution evidence would separately establish: the actual entrance event and receiver; the accountable emergency team's acknowledgement/current owner; inventory of documents actually available and who sought missing K3 through authorised channels; any authorised clinical disposition; and later verified identity with evidence, approved T1-to-verified-record association, version/history and recipient notification. An accompanying person's claimed name alone cannot merge records. Restored K3 cannot retrospectively prove it arrived with U or that a team accepted responsibility earlier.

If a destination is notified or a transfer form signed but no attributable receiving acceptance exists, the handoff remains unresolved. Apply only the responsible team's current authority/transport policy; this study does not decide who clinically treats, move a patient, prescribe escalation timing or invent acceptance. Source role titles alone do not close the gap. Unknown identity, missing packet, accepted responsibility and later corrected registration remain **separate unresolved branches**.

No actual alias assignment, search for a person, police/relative notification, record retrieval, transfer or contact occurred.

<a id="source-comparison-and-ordinary-controls"></a>

## Source comparison and ordinary controls

The comparison is **within one manual**: arrival/registration/role procedures versus the actual interhospital transfer blank. It reveals absent initial-registration layout and explicit recipient-acceptance fields without importing another hospital's template. Existing admission/referral studies remain separate contextual evidence; their forms are not RML emergency blanks.

Ordinary reference/version/identity checks, distinct event and entry timestamps where supported, a packet inventory and human sender/receiver acknowledgement are candidate controls for later review, not observed adoption or mandatory form additions. Keep current clinical authority and access questions open. The [closeout assessment](handover-form-trace.md#one-paperwork-completeness-hypothesis) adds one untested human-reviewed paperwork hypothesis against exact reference/checklist verification; no triage algorithm, scoring, software or workflow-performance result.

<a id="recommended-artifact-and-candidate-review-boundary"></a>

## Recommended artifact and candidate review boundary

Recommend the actual **RML Interhospital Transfer Performa Adult/Pediatric, pp55–56**, for the completed [visual-order trace](handover-form-trace.md#page-55-in-visual-form-order), read with **pp39–42 arrival/role/disposition** and **pp52–54 authority/documentation/formal-handover** context, plus **p16 unknown-person procedure**. It is an accessible original blank with source/date/signing/packet distinctions. Its transfer scope and absent initial-arrival/registration fields, temporary-ID mapping and receiving acceptance must stay explicit; clinical condition fields remain labels only.

**Historical first-closeout ordering:** the emergency trace was returned then accepted; the subsequent recommendation was a bounded [environmental-cleaning exception/owner/follow-up study](handover-form-trace.md#next-recommendation-bounded-environmental-cleaning-exception), with one exact primary checklist lead. That cleaning inventory/trace was subsequently completed and accepted at its source limits; this is not a current next-action instruction. No real records/identifiers, clinical assessment/triage/advice, patient movement, outreach, actions, software, code, commits or pushes. Current local operation, authority, access and benefit remain unverified; customer/product target remains open.

<a id="candidate-stage-validation"></a>

## Candidate-stage validation

Historical candidate checkpoint; the closeout records subsequent trace validation. Preserve the original counts below as history; latest navigation validation is in the single current review.

Checked **134 Markdown files and 2,442 local links**: no missing local path, heading or retained anchor. Walked entry/tracker → inventory → original procedure/actual transfer blank and existing identity/admission/transfer/custody homes. Reviewed entrance versus team/packet acceptance, reference/identity mapping, distinct time contexts and disposition-versus-movement/receipt. The two fictional paths preserve absent evidence; clinical labels are not advice. All **35** AI assessments remain unchanged and untested; no emergency task added. Validation covers documentary navigation/source consistency, not current policy adoption, clinical care, actual identity or accepted handoff.

<a id="documentary-closeout-validation"></a>

## Documentary closeout validation

Checked **136 Markdown files and 2,478 local links**: no missing local path, heading or retained anchor. Walked entry/tracker → paired home → exact pp55–56 visual order → source/authority/absence limits; fictional cases → correct current packet/physical receipt versus accepted responsibility; AI index → exact-reference/checklist baseline and human boundary; backlog → exact Gandhi Annexure 5 lead. The index has **36 U assessments**, including one new emergency paperwork task, with no trial or measured result. Validation is documentary navigation/source consistency, not actual identity correction, receipt/acceptance, clinical safety or verified cleaning.

<a id="dghs-emergency-identity-navigation-outcome-20-november-2026"></a>

## DGHS emergency identity navigation outcome 20 November 2026

A separately bounded local-only check of known DGHS Hospital Manual April2025 sought explicit unknown/unidentified/unaccompanied identity and later registration-association instructions. The research chat confirmed the228-page local copy/hash already recorded in the source owners, then performed text-keyword navigation only in chapter1 PDF11–19/printed1–9. No fitting explicit exception passage or index pointer was selected. The registration hit at PDF12§1.21(i) concerns general ancillary registration, not an unknown-person correction workflow. No substantive page was rendered or visually inspected in this conditional tranche.

Absence of these keyword hits does not establish absence of an equivalent procedure elsewhere or current hospital practice. The saved RML2024unknown-person role/procedure remains its own previously reviewed evidence, with temporary/verified reference, later association and correction authority still unresolved. Unknown identity, being unaccompanied, age/capacity and representative authority are separate; no provisional-number/merge/ABHA requirement, clinical priority algorithm, payment/care gate or police/consent/legal rule is inferred. No deeper/adjacent chapter, external fetch/query, alternate family, populated data or actual action; this finite navigation pass is complete and the substantive gap remains Open. All37AI U, staff feedback after build, research only.
