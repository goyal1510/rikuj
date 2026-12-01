# Consultation

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="opd-consultation-candidate-inventory"></a>

# OPD consultation candidate inventory

<a id="opd-consultation-and-clinical-capture-workflow-review"></a>

## OPD consultation and clinical capture workflow review

**23 November 2026 — area3 prepared from saved research, research only.** This follows [registration/appointments and arrival](../../patient-access/registration/README.md#patient-registration-and-appointments-workflow-review). The common foundation explains what is recorded, by whom, in which context and how it connects. It does not prescribe clinical care, verify every institution's actual practice or require more source hunting where the common information is already explainable.

Read the flow → [17 concept/record purposes](entities/opd-consultation-and-note.md#working-clinical-capture-concepts) → [90 grouped field concepts in10 groups](field-trace.md#opd-consultation-and-clinical-capture-working-field-inventory) → [20 logical mappings](entities/opd-consultation-and-note.md#working-clinical-capture-relationships). These counts do not imply tables, atomic columns, mandatory fields, clinical completeness standards or fixed status options. Source S, description D and candidate C labels remain visible.

<a id="common-flow-and-maintaining-functions"></a>

### Common flow and maintaining functions

The trigger can be a first consultation, repeat consultation, review of available results or another relevant outpatient clinical interaction. The order varies: examination, review, planning and documentation can overlap; results may arrive before, during or after the original contact. Roles below are functions, not a permission matrix or a requirement that every clinic employ separate staff for each step.

| Step | Who handles the information | Records and links to explain | Main exception or boundary |
| --- | --- | --- | --- |
| **1. Receive the person and relevant context** | Receiving clinical team with reception/coordination | Patient/source reference, actual attendance, papers and unresolved intake matters | Registration, token or preferred appointment doctor is not actual clinical receipt |
| **2. Attribute actual contributors** | Clinical team | Consulting/covering clinician, relevant recorder/observer/supervisor and work/time context | Several contributors may act; one consultant name does not authorise or attest every entry |
| **3. Review available earlier information** | Clinician and relevant contributing function | Supplied prescriptions, reports, earlier notes and their actual source/version/review | Carried, uploaded or received material is not automatically current or clinically reviewed |
| **4. Record reported history and relevant medicine/allergy review** | Patient/helper and clinical team | Complaint/history, source/uncertainty, reported current medicines and allergy/reaction information | Unknown/unreviewed information differs from an explicit negative finding; old prescriptions do not prove current use |
| **5. Record observations/examination** | Measuring/examining and recording functions | Narrative findings and relevant measurement/source/time/unit/performer | Previous finding is not today's measurement; no required vital set, normal range or technique is specified |
| **6. Document assessment** | Consulting clinician | Problem/diagnosis narrative, provisional/final context and reviewed evidence | Both provisional/final entries or classification codes are not compulsory; reports do not automatically decide diagnosis |
| **7. Record the intended plan and decisions** | Clinician with patient/relevant assistance context | Advice, prescriptions, investigations, planned procedures, relevant explanation/consent/refusal links | Mentioning work is not an issued order; a signature/helper/relative label does not establish every authority |
| **8. Issue or route the relevant instructions/documents** | Clinical/issuing/coordinating functions | Actual prescription/request/referral/copy, issuer/time/intended receiver and patient-facing instructions | Issued is not dispensed, performed, received or understood; outside services retain their own responsibilities |
| **9. Attribute documentation and meaningful changes** | Clinical/records functions | Note/dated entries, recorder/signatory context, relevant correction/addendum/source | Event, recording and signature dates differ; later knowledge must not be silently attributed to an earlier assessment |
| **10. Review results and changed information when available** | Relevant reviewing clinician and service functions | Particular report version, received versus reviewed timing, resulting plan/instruction and pending work | Late/amended reports may need another recorded review; no automatic new appointment, result interpretation or care decision |
| **11. Arrange or carry forward continuing work** | Treating/reviewing team with coordination/receiving function | Follow-up advice, later booking, referral or admission recommendation and unresolved owner/context | Advice is not a confirmed booking, accepted referral, physical transfer or actual admission; financial/clinical closure differ |

Documentation can close for the work actually done while some investigation, review or referral remains pending. That does not choose a system lifecycle or declare the patient's entire care complete. Clinical decision-making remains with the relevant clinician; the inventory describes information, not a treatment algorithm.

<a id="important-branches-and-common-exceptions"></a>

### Important branches and common exceptions

| Situation | Keep distinct | Data/relationship to retain |
| --- | --- | --- |
| Another doctor covers the booked clinician | Preference/assignment, actual consulting clinician, recorder and signatory | Who did which work and the relevant source/date; no inherited universal authority |
| Patient/helper recalls an old finding or brings an old report | Reported history, source document, received copy and current observation/review | Source/informant/version/date; no automatic carry-forward as today's finding |
| Allergy or current-medicine information is incomplete | Unasked/unknown/unrecorded versus a documented review/negative account | Source, reviewer and meaningful uncertainty without defining a mandatory form or clinical rule |
| Assessment remains provisional | Symptom/findings, clinician assessment and code/classification | Preserve certainty/context and later change; no compulsory final diagnosis |
| Prescription is prepared, changed or partly supplied | Plan, issued instruction, pharmacist clarification, actual supply/collection and administration | Intended item/instructions and relevant downstream feedback; no automatic stock/clinical reversal |
| Test is requested but delayed, rejected or repeated | Request, sample/study, accepted performance and released report | Relevant source associations and unfinished work; request does not prove completion or determine repeat cost |
| Report arrives later or is amended | Source version/release, receipt, actual clinician review and changed instruction | Later review/addendum and intended receiving function; earlier note is not retrospectively rewritten as reviewed |
| A procedure is advised but not performed | Planned work, decision/consent context, actual event or nonperformance | Performer/time/document association only if recorded; no procedure protocol or automatic charge |
| Note correction or late entry is needed | Original content, later clarification, relevant author/date/source and notice | Explain the change without selecting storage/immutability/amendment rights |
| Follow-up, referral or admission is advised | Intended plan, received destination work, booked appointment and actual arrival/care | Sending document/source/recipient and unresolved coordination; no automatic admission or completed referral |

**Small clinic:** one clinician may document history, findings, assessment and instructions on a single slip; outside diagnostics/pharmacy may do much downstream work. **Hospital OPD:** nurses, residents, consultants, diagnostic teams and departments may contribute with their own context. The same distinctions apply; no complex note format, second signer, department or separate document is mandated for every clinic. Dental, rehabilitation and other specialty examples below remain source-scoped variations, not universal workflows.

**Boundaries:** detailed clinical protocols, drug selection/doses, diagnostic criteria, clinical coding systems, emergency triage, OT/inpatient records, financial posting and access decisions are not chosen here. Full lab/pharmacy/stock/finance operations stay in their existing owners; this area connects the clinician's requests, received outputs, review and ongoing work. Relevant consent/refusal/data-sharing purposes remain separate, with no current law determination.

**Review milestone:** common work, records/field purposes, logical relationships, contributing functions and main failures are prepared for review. No actual-local-proof gate, schema, implementation or fresh source campaign. All37AI hypotheses remain untested; staff feedback later.

Entity synthesis: [OPD consultation and clinical note](entities/opd-consultation-and-note.md); [entity index](../../catalogue.md#second-entity-group).

Today's outpatient department (OPD) consultation/attendance is the research focus, starting with the treating team receiving the patient and available information. The starting point follows the [reception study](../../patient-access/registration/README.md) and its [unresolved person/record association](../../patient-access/registration/returning-walk-in.md#decisions-and-handoff). Who can resolve the match, which records the treating team can see, and what happens while the person/record association remains unresolved are open in Jaipur.

The trace ends with the documented assessment and any advice, prescription, investigation request, follow-up plan or referral issued during the consultation. Appointment booking, dispensing, specimen collection, new results, a later consultation, referral acceptance, transfer and admission are boundaries.

<a id="settings-and-evidence"></a>

## Settings and evidence

| Setting or source | Evidence for the inventory | Scope |
|---|---|---|
| **Advance Pulmo Care (APC), small specialty clinic, Jaipur, Rajasthan** | The clinic describes consultations with Dr. Rakesh Godara, follow-ups and second opinions. Its visit instructions ask patients to come early for registration and basic vitals and to bring previous prescriptions and reports. [Personal Clinic and Before Your Visit](https://drrakeshgodara.com/) | The clinic's public material leaves who records the vitals, what reaches the doctor, the clinical note and how outputs are issued open. |
| **Santokba Durlabhji Memorial Hospital (SDMH), hospital OPD, Jaipur, Rajasthan** | Registration asks for the requested consultant. The hospital mentions a consultant using an OPD sheet to record an admission recommendation. [Registration / Consultation item 1 and Admission item 1](https://labreports.sdmh.in/patient-care-services) | This establishes an OPD sheet and one use. Its routine consultation contents, authorship, and route from reception to the treating team remain open. |
| **ABVIMS and Dr Ram Manohar Lohia Hospital (RML), Physical Medicine and Rehabilitation OPD, New Delhi** | This department's SOP describes an outpatient prescription slip supplied by central registration, with complaints, history, findings, diagnosis, further investigations, treatment and follow-up documented on it. It also describes referrals to other departments. [PMR SOP RMLH/SOP/PMR/16, 18 April 2024, §§6.1.6–6.1.7 and 6.4.1](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20PMRaa9fe97d-7d27-49a6-b410-78b5ed9da316.pdf) | Named hospital comparator for clinical documentation. The SOP describes that department's process. Jaipur practice remains open. |
| **Government of Meghalaya, state specimen** | The blank outpatient/day-care consultation sheet includes complaint, history, physical examination and vitals, provisional and final diagnosis, optional investigations, Rx and advice, and a clinician signature. [Out Patient/Day Care Consultation Standard Medical Sheet](https://meghealth.gov.in/docs/Standard_Medical_Legal_Documents/17-OPD_Slip.pdf) | Shows what the state specimen can record. |
| **National Urban Health Mission, public Urban Primary Health Centre (UPHC) specimens** | A registration-counter register, an individual OPD slip and a separate OPD room register are shown in successive annexures. The slip includes follow-up. The room register includes referral and is identified in the template as a source for HMIS reporting. [UPHC guidelines, annexures VII–IX, printed pp. 56–58](https://nhsrcindia.org/sites/default/files/2021-06/6.NUHM%20Final%20UPHC%20Guidelines%20-%20Web%20Optimized%20Version%20-%2026.02.18.pdf) | National specimens for public urban primary care. |
| **ESIC/ESI scheme dispensaries, national scheme SOP** | The SOP directs the Medical Officer to compare the OPD slip with the doctor's worklist before opening the case sheet. It documents orders in the case sheet or OPD card and provides for a lab slip. [2025 dispensary SOP §§8.1 and 14.8](https://esic.gov.in/attachments/publicationfile/Standard_Operating_Procedures_SOPs_for_Dispensaries_under_ESIC_ESI_Scheme_2025_1753855147.pdf) | Scheme-specific directions for dispensaries. They give candidates to check at the Jaipur handoff, including a worklist and a separate investigation slip. |

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-only OPD documentation checkpoint,18November2026 — accepted as source-purpose/author/version learning navigation.** Acceptance establishes no joined consultation, current clinical authority, issued order or received/reviewed-result chain. These are concepts for learning what the sources record, not mandatory entities or a required field set. Full labels and field tables stay in their linked owners. No search/download, new source family or current source/authority/adoption verification. Earlier fictional examples remain fiction; none is added or resolved here.

| Retained concept and plain meaning | Exact existing observation/mapping owner | Supported distinction and key missing join |
|---|---|---|
| Consultation/attendance versus its note: care activity and its documentation | [OPD activity/note home](entities/opd-consultation-and-note.md), [sheet header](field-trace.md#header-in-form-order), [RML PMR sequence](field-trace.md#rml-pmr-roles-sequence-and-limits) | Meghalaya is a blank outpatient/day-care specimen; RML PMR describes departmental documentation. A registration, paper, typed entry or signature does not prove consultation performed. Patient/doctor/local-reference association and actual receipt at Jaipur remain missing. |
| Requested, consulting, authoring and signing doctor; contributors | [Consulting-doctor prompt](field-trace.md#header-in-form-order), [authorship/signature context](field-trace.md#clinical-entries-in-form-order), [clinical-authority policy limits](../../../platform/access/evidence/README.md) | Source consulting-doctor and signature prompts differ from requested consultant and administrative preparer. RML names documentation roles, not the author of each entry. No current grant, delegation, entry attribution, correction authority or clinical correctness follows from a title/signature/date. |
| Patient's account of symptoms/history, earlier information and present observations | [Chief complaint/history/examination prompts](field-trace.md#clinical-entries-in-form-order), [prior-record boundary](entities/opd-consultation-and-note.md#clinical-note) | Chief complaint, present/past/family history and examination/vital prompts have different purposes. Patient/helper account, carried prior report and today's documented observation retain source/author/date; availability does not establish the doctor read or confirmed it. No clinical content or measurement supplied here. |
| Provisional/final assessment and advice: headings for attributed entries | [Meghalaya numbered entries](field-trace.md#clinical-entries-in-form-order) | Provisional Diagnosis, Final Diagnosis and Rx and Advice are source headings, not completed assessments or universal required columns. Neither both diagnoses nor an automatic result-driven change is prescribed. Meaning, author, date, issued instruction and understood advice require evidence. |
| Note advice versus issued lab/imaging/referral request | [OPD-to-lab mapping](../../diagnostics/laboratory/field-trace.md#what-can-cross-from-the-opd-note-to-intake), [lab requisition fields](../../diagnostics/laboratory/field-trace.md#request-fields-in-visual-order), [imaging source particulars](../../diagnostics/imaging/entities/request-study-and-report.md), [referral blank](../../../journeys/referrals-and-transfer/referral-slip-trace.md#blank-in-visual-order) | Conditional investigation space does not establish an issued order or receiver. Lab request, imaging requisition mentioned in prose and maternal/newborn PHC referral specimen have different issuer/scope/inspection depth. No cross-hospital order, same-person/reference mapping or accepted destination inferred. |
| Requested investigation versus specimen collection/laboratory receipt | [Sample identity/handoff owner](../../diagnostics/laboratory/sample-handoff.md), [request-to-intake mapping](../../diagnostics/laboratory/field-trace.md#what-can-cross-from-the-opd-note-to-intake) | Request, patient/local reference, sample identifier, collection and laboratory receipt/acceptance are separate evidence. The dated SJH procedure is historical, not current controlled policy. No current receiving decision, correction or repeat-sample chain established by the blank. |
| Test result, issued report and version | [ICMR report fields](../../diagnostics/laboratory/report-release.md#icmr-reporting-form-in-visual-order), [verification/amendment mapping](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence) | ICMR's national specimen separates test/result/report/signatory prompts; it has no dedicated version/receipt box. A finding, report date and authorised-signatory prompt do not prove release, delivery, current version or accepted patient/request/sample association. Amendment guidance does not demonstrate local history/redistribution. |
| Available/dispatched/delivered result versus received and reviewed result | [Lab delivery evidence](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence), [RML follow-up/handover](field-trace.md#rml-pmr-roles-sequence-and-limits), [imaging request/study/report](../../diagnostics/imaging/entities/request-study-and-report.md) | Upload, notification, print or patient possession is not clinician receipt/review. A particular version, attributable authorised receiver, later clinical entry and accepted resulting work remain unjoined; a signature alone cannot supply the chain. No review statuses imposed. |
| Medicine instruction/prescription versus pharmacy supply and stock entry | [Prescription/dispensing owner](../../pharmacy/dispensing/entities/prescription-and-dispensing.md), [ESIC procedural mapping](../../pharmacy/dispensing/dispensing-trace.md#cross-record-map), [K patient-issue report](../../pharmacy/dispensing/patient-issue-report-trace.md#observed-report-fields-in-visual-order) | ESIC2025 hospital/Dhanwantri procedure names checks/issue; K is an Ayurveda/ISM handbook example with its own date/language/current-use limits. Neither proves a particular prescription filled, patient receipt, same-unit quantity, stock change or complete supply. Do not merge their fields or medicine-system scopes. |
| Supplied medicine versus administered medicine | [Inpatient order/administration record](../../hospital-care/medication/entities/medicine-order-and-administration.md) | Separate nursing-chart prompts are inpatient source evidence, not an OPD administration record. Blank/unfilled cell, pharmacy output or financial receipt proves neither an administration nor omission/refusal. No instruction, schedule or actual care inferred. |
| Follow-up plan, subsequent note and accepted next responsibility | [Follow-up/advice prompts and RML sequence](field-trace.md#clinical-entries-in-form-order), [note/correction boundaries](entities/opd-consultation-and-note.md), [referral/receiving home](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) | Advice to return differs from confirmed booking, actual revisit, later dated note or completed next work. A referral request differs from receiving registration/acceptance. Who receives/reviews missing or amended information and owns remaining work remains open. |
| Individual note versus service register or exchange artifact | [UPHC source specimens](../../../research/sources.md#opd-consultation-evidence), [ABDM distinction](#abdm-interoperability-evidence) | Public urban-primary-care counter/slip/room registers and versioned exchange profiles have their own purposes; neither is a universal OPD sheet, an actual transmitted/received record or Jaipur adoption evidence. Local patient/clinician references retain their issuer; registration alone does not link a note, request or result. |

<a id="what-this-checkpoint-adds-and-the-material-gaps"></a>

### What this checkpoint adds and the material gaps

The inventory now routes each plain distinction to its exact existing field/procedure/version owner, and the [two saved-evidence walks](field-trace.md#saved-opd-instruction-and-result-navigation-check-18-november-2026) check where cross-document linkage stops. It adds navigation and evidence-class clarity, not a joined patient's consultation, a current clinical policy or a completed hospital workflow. No clinical values, diagnosis/treatment examples, medicine/test recommendations, fabricated patient, required note headings, timestamps/order states or data model.

The three most material missing relationships are **correct person/attendance/note and attributable clinical author → actually issued instruction with its source/scope; issued request → accepted specimen/test and correct report/version; and report or instruction → authorised recipient/review and accepted remaining work.** Current authority, original/corrected history and actual receipt cannot be supplied by name/title/signature/date, shared references or published procedural expectations. No new matching/correction or clinical-review process is invented.

Online publications can show templates, intended delegation or version/communication policy, but no further online follow-up or query payload is proposed here. Actual issued instruction, received report/supply and accountable clinical review/work acceptance require later specifically authorised local attributable evidence. Ordinary accountable documentation, correct source association/version and authorised receiving review precede AI; all37 hypotheses remain untested, no new ideas forced.

**Earlier question — parked for later specifically authorised local attributable evidence:** for a particular OPD-issued investigation request, what attributable record connects the report version received to the authorised clinician's later documented review and acceptance of any remaining work? This is a later evidence question only, not a request for patient access, a chosen workflow/status model or new search. Stop for review.

<a id="abdm-interoperability-evidence"></a>

## ABDM interoperability evidence

The National Resource Centre for EHR Standards publishes the Indian ABDM FHIR implementation guide. Version 6.5.0 describes [OPConsultRecord](https://nrces.in/ndhm/fhir/r4/6.5.0/StructureDefinition-OPConsultRecord.html) for sharing a consultation note, [PrescriptionRecord](https://nrces.in/ndhm/fhir/r4/6.5.0/StructureDefinition-PrescriptionRecord.html) for medication instructions, [ServiceRequest](https://nrces.in/ndhm/fhir/r4/6.5.0/StructureDefinition-ServiceRequest.html) for a requested service and [DiagnosticReportRecord](https://nrces.in/ndhm/fhir/r4/6.5.0/StructureDefinition-DiagnosticReportRecord.html) for a diagnostic report. These distinctions help test the inventory. The profiles specify how participating systems can exchange information. Adoption, document layout and whether separate artifacts are issued at APC or SDMH remain open.

<a id="fictional-consultation-and-handoff"></a>

## Fictional consultation and handoff

A returning patient arrives for a routine review. An earlier report is delayed, and the desk has yet to confirm that a candidate hospital record belongs to the patient. In this illustration, the clinical team receives the patient with today's OPD slip and is told the earlier record is unverified. Who could authorise that handoff and what would actually be visible at SDMH are open.

If a consultation occurs in the example, the doctor records today's complaint, observations and provisional assessment and gives follow-up advice. The note can describe what was available at the time. A previously issued report that arrives later is separate evidence with its own source and date. There is no basis to count it as reviewed during the consultation. If the doctor also issues an investigation request, the receiving service needs evidence of that request, which could be carried on the same sheet or issued separately. The resulting report would come from the diagnostic service later. A documented follow-up plan alone gives no evidence of another appointment being booked. This example tests record boundaries using fictional facts.

<a id="review-checkpoint"></a>

## Review checkpoint

The candidate inventory was accepted. The [consultation sheet field trace](field-trace.md) follows the Meghalaya blank sheet, tests correspondence against the RML PMR SOP and illustrates a late report. Treating-team access, authorship and which outputs Jaipur facilities issue separately remain open. See the [staff questions](../../../research/deferred-field-validation.md#opd-consultation-records-and-outputs) and [research tracker](../../../research/history/research-log.md#next-research-step).

<a id="dental-college-opd-administrative-procedure-comparator"></a>

## Dental college OPD administrative procedure comparator

**20November2026 — candidate relationships from published procedure, not observed care or form columns.** The [SRDCH Quality Procedure Manual](https://srdch.ac.in/wp-content/uploads/2025/01/2.PROCEDURES-FOR-OPTIMAL.pdf) is a known primary institutional source. A separately bounded clinical-administrative inspection adds evidence beyond its previously reviewed finance/hostel passages. Cover issue01/revision00 and7May2022 context remain separate from January2025 hosting/current adoption. Root and research chat visually reviewed complete selected PDF48–49,52,175; only cover/contents additionally inspected for navigation.

<a id="positive-source-observations"></a>

### Positive source observations

| Selected procedure | Supported administrative relationships |
|---|---|
| ACD18, PDF48–49 | Reception enters particulars and supplies an OPcard/reference; OP-in-charge allocates to student/faculty; entries go through staff review/correction/approval; investigation/report handling and specialty referral are described. The first component header does not print every identifier shown on its continuation. |
| ACD20, PDF52 | Receiving specialty and allocation are described separately, followed by planned work, described treatment/follow-up steps and named record purposes. OPcard, student logbook, departmental treatment file and register are named, without specimen layouts. |
| MRD01, PDF175 | Registration reference, employee-user attribution, electronic dating and manual progress notes coexist in the stated procedure; departmental daily records/HOD sign-off and MRD/IT custody are described. Page-control approval signatures are not patient sign-off. |

No tooth/chart layout or patient-form/screen columns were inspected. DMS is expanded differently in the two clinical procedures; IHMS appears separately in MRD responsibilities. No product/version equivalence or integrated-system topology is inferred. Published record-completeness assertions are not an audit result.

<a id="candidate-concepts-and-mapping-to-existing-owners"></a>

### Candidate concepts and mapping to existing owners

- Reuse [person/local references](../../patient-access/registration/entities/patient.md), [OPD activity/note](entities/opd-consultation-and-note.md) and [source authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md). OPnumber and medical-record registration reference are source-mentioned, not proved interchangeable, permanent or universally unique.
- Distinguish the responsible reception/OP-in-charge function, student/faculty allocation, source entry, staff review and later authorisation. This teaching-hospital relationship is not a staffing/grant hierarchy for every clinic. Source clinical-entry correction does not establish authority for patient-identity merge or general record edits.
- Referral origin, receiving department and its subsequent allocation concern different work. The published receiving step adds procedural context; it is not actual receipt of a particular patient/version, clinical review or accepted unresolved task.
- Patient card, electronic record, manual progress, student logbook and departmental record are different documentary purposes. Named records are not necessarily separate database entities, and no observed fields/types/keys/cardinality or synchronization/amendment rule is supplied.

**Still Unknown:** tooth identifiers/odontogram fields, treatment-plan versus performed-work columns, episode/reference granularity, actual patient/signature/time prompts, revision/receipt history, current individual scope/access, permission-form contents and record-release authority. ACD20's awkward permission-form wording is not repaired into a verified legal consent instrument. Billing/payment guidance in one procedure does not create a universal care gate, fee or financial liability. No diagnosis, treatment, coding, technical technique or clinical decision is interpreted.

This is one private dental-college/hospital comparator, not ordinary private-practice adoption or a new customer target. It improves the operating-model inventory while the [dental blank discovery outcome](../../organisation/facilities/README.md#dental-opd-blank-discovery-outcome-20-november-2026) remains negative at its own scope. Dental ceramic-lab CNL01 was a contents reference only in the initial four-page tranche; the separately bounded comparison below adds its administrative work/record context. Existing AI hypotheses remain U, without another idea or evaluation; staff feedback remains after build.

**Inspection ledger:** one ordinary fetch of the exact known publisher PDF by the research chat;199pages,60968582bytes,SHA256 `df3326592ced50bc4a7ede3811e11b36fdbdc41e29fff5efc0b9f67ddb17dbb5`, matching prior retrieval. Peer visually inspected cover/contents2–3,6 and four substantive pages48–49/52/175; root independently viewed those four complete substantive-page renders. No whole-manual review or additional clinical page claim; generated but unread renders are not counted as inspected. No queries, alternate family, individual patient/clinical value, account/contact, implementation, new files/areas, schema or Git operation.

<a id="dental-ceramic-laboratory-administrative-work-comparator"></a>

## Dental ceramic laboratory administrative work comparator

**20November2026 — source-described work, not diagnostic testing or a new application design.** Same SRDCH manual, CNL01, Issue01/7May2022, complete PDF176–177/component1–2of2. The research chat and root independently viewed both whole-page renders; no new fetch/query. Technical methods, clinical parameters and delivery targets are not adopted as advice or operating rules.

CNL01 names technician, coordinator, students and departmental faculty. It describes receipt of a worksheet, request and an associated artifact termed “mastercase”, register entry, discrepancies referred to staff-in-charge, approval and finished work. In the first branch, handover includes a delivery-note signature and correction/repeat context; the second branch ends at finished-work approval without explicitly repeating that handover step. Named register/worksheet/delivery-note purposes are not enclosed blank layouts or actual events.

<a id="candidate-relationships-and-boundaries"></a>

### Candidate relationships and boundaries

| Research distinction | Supported purpose and unresolved association |
|---|---|
| Requesting department → lab work | Departmental request/documents and an associated work artifact differ from a diagnostic specimen/test-result/report workflow. “Mastercase” is preserved as source terminology, not a defined universal object or ID. |
| Lab receipt → recorded job | Entry is described, but person-to-job/reference/version, item/unit and receiving-signature columns are not printed. Worksheet/request equivalence and actual received scope remain Unknown. |
| Discrepancy → approved next work | Reported difference, competent response and approval need separate attribution. Procedure statements supply no actual change/return/replacement history, accepted owner or clinical criteria. |
| Finished work → handover | Source approval and the first branch's delivery-note signature are different assertions. Receiver/signature scope, patient fitting/clinical acceptance, fees and actual payment remain unverified; do not import the first branch's wording into the second. |
| Named records → custody | Register, worksheet, request and delivery note concern different documentary purposes. No inpatient admission is established by the register's ambiguous name, and no DMS/IHMS/software mechanism is mentioned in CNL01. |

This is one teaching-hospital dental support service, not proof of an independently contracted commercial dental lab or its licensing, staffing, price or patient outcome. Reuse existing [OPD person/note context](entities/opd-consultation-and-note.md), [workforce/assignment distinctions](../../support-operations/workforce/entities/engagement-assignment-return-and-attendance.md) and [record custody](../../../platform/records/entities/release-authority-custody-and-hold.md) without inventing formal entities, mandatory fields, keys or status controls. The [diagnostic-lab source](../../diagnostics/laboratory/entities/lab-report.md) remains a separate activity/report meaning.

**Root review:** accepted the candidate relationships after independent local-page inspection. Also applied two precision corrections to the preceding comparator: ACD20 describes steps/named records without a performed-work layout; MRD01 states HOD sign-off, not a verified independent review. No fabricated clinical form, chronology or actual care claim. CNL01's two-page bound is complete; no deeper technical inspection authorised by this closeout. Source identity/hash/cover context remains in the preceding ledger; no duplicate whole-manual assertion. All37AI hypotheses U, staff feedback after build, research only/no implementation or Git operation.

<a id="consolidated-concept-navigation"></a>

## Consolidated concept navigation

**25 November 2026 — research consolidation.** Use the [shared candidate concept catalogue](../../concepts.md#consolidated-candidate-concept-catalogue) for working meanings and [overlapping-term decisions](../../concepts.md#overlapping-terms-and-consolidation-decisions). This area remains the owner of its detailed fields, source observations and logical mappings; the catalogue links rather than replaces them. Its recommended vocabulary does not rename historical source labels or approve tables, mandatory fields, permissions or implementation.

<a id="dental-tooth-linked-care-and-specialty-extension-review"></a>

## Dental tooth-linked care and specialty extension review

**25 November 2026 — bounded gap review following Jayant's dental example.** Dental had been recognised as a service and an administrative comparator, but the common OPD inventory and first ERD did **not** work through tooth-level clinical structure. Preserve the earlier [blank-search outcome](../../organisation/facilities/README.md#dental-opd-blank-discovery-outcome-20-november-2026): the new evidence below is published guidance/specification, not a newly inspected dental case-sheet blank or real clinic's chart. The proposed concepts/fields are C unless explicitly described otherwise. No treatment advice, code-set selection, current legal requirement or schema is adopted.

<a id="selected-primary-evidence-and-limits"></a>

### Selected primary evidence and limits

| Primary source inspected25November2026 | Narrow supported finding | Limit |
| --- | --- | --- |
| [Indian Dental Association record-keeping guidance](https://www.ida.org.in/Membership/Details/RecordKeeping), Suggestions and Manual Records/Clinical Examination/Treatment Progress sections | D: describes oral charting, periodontal findings, imaging, plans, attribution and subsequent treatment progress | Undated professional guidance, not an inspected local form or proof of actual adoption. Its clinical, retention and security assertions are not adopted as current legal policy; ambiguous historical computer-record wording is not a storage/overwrite instruction |
| [NRCeS ABDM Procedure definitions](https://nrces.in/ndhm/fhir/r4/StructureDefinition-Procedure-definitions.html#Procedure.bodySite), `Procedure.bodySite` and coding context | Specification: anatomical targets can be repeated; coding can preserve system/version and laterality | Page presented IG6.5.0 and an older profile draft date. An exchange model is not a mandate for database tables, UI, coding, accepted clinical work or a current dentistry implementation |
| [NRCeS ABDM Claim definitions](https://nrces.in/ndhm/fhir/r4/StructureDefinition-Claim-definitions.html#Claim.item.bodySite), `Claim.item.bodySite` / `Claim.item.subSite` | Specification: an item can identify a patient anatomical target, and subsite can describe a region or tooth surface | Financial exchange scope does not supply a clinical odontogram or prove any dental benefit/entitlement. No billing rule, one-tooth-one-charge assumption or implementation chosen |

<a id="dental-concepts-and-information-to-carry-forward"></a>

### Dental concepts and information to carry forward

All rows below are **C design/research candidates**, not source-observed local columns, final tables or a mandatory dental screen. Clinical examples describe information purposes, not diagnoses or treatment choices.

| Candidate concept or association | Information purposes | Relationships and important variation |
| --- | --- | --- |
| Patient oral examination and dated chart | Patient/local registration, actual clinician, clinical/recorded time, source/version, scope and incompleteness | A chart concerns an examination occasion; it is not a permanent truth or a substitute for all narrative/history |
| Tooth-position terminology or reference definition | Numbering/coding system, code/display, system version where relevant, tooth-position/dentition meaning | Reference definition differs from a patient's observed tooth state. No FDI/Universal/Palmer choice or fixed tooth count is selected |
| Patient-specific tooth or oral-site finding | Patient, source chart/examination, selected tooth/site, recorded finding, clinician/time and uncertainty | Adult, primary and mixed dentition, missing/unidentified/unerupted contexts and changes must be representable without inferring clinical state from absent data. Not every patient needs every possible tooth instantiated |
| Surface or more detailed measurement site | Relevant tooth/site, surface/site terminology and recorded meaning | Whole tooth, surface, periodontal measurement site, arch/quadrant and soft-tissue location are different granularities; avoid forcing everything into a single tooth number |
| Periodontal observation | Clinician-recorded measurement/finding, unit where relevant, precise site, event/source time and performer | Repeated observations retain their times and meanings; no thresholds, mandatory measurement set or clinical interpretation is prescribed |
| Dental assessment or diagnosis association | Assessment narrative/code if later chosen, certainty/source, relevant tooth/sites and supporting findings | One assessment may concern several sites or whole-mouth context; do not replace the common assessment with one patient-level tooth field |
| Treatment plan and revisions | Proposed work, target sites, alternatives/decision context, clinician/date, version and intended sequence | Plan acceptance, financial estimate, clinical consent and actual completion remain separate. A plan may span several appointments and clinicians |
| Planned item versus actual procedure/session | Intended versus treated targets, instruction/plan version, actual performer/date, recorded work and remaining stages | One contact may address several teeth; the same tooth can have several dated actions. Completed appointment does not complete every plan item |
| Image/report association | Source study/report/version, date, intended versus imaged region, relevant chart/plan/procedure and actual review | An image may cover several teeth or broader anatomy; upload/receipt is not clinical interpretation |
| Prosthesis appliance or implant context when relevant | Item/material/device description, target/scope, source reference and clinically documented history | These are not interchangeable with a natural tooth or a catalogue position. Particular device/component traceability detail requires its own review |
| External dental-laboratory work request | Requested prosthetic/appliance work, source plan/item/version, specification/context, sender/receiver, receipt/change/return evidence | External lab work and accepted clinical fitting are different; no fabrication protocol or generic automatic completion |
| Materials and product evidence | Relevant actual product/batch/source and performed-work association where applicable | Used material, stocked product, issued quantity and financial charge are distinct; no universal mandatory batch field or dosing instruction |
| Particular consent refusal or decision | Patient/representative/action context, explanation/options, source/version and relevant attribution | Clinical acceptance, financial responsibility and record-sharing authority cannot be derived from one general signature |
| Estimate billing and collections | Relevant agreed scope/item/portion, financial issuer, price/period, actual work and adjustment basis | Charging by tooth, surface, session, item or package requires an explicit agreed basis; no automatic charge from chart findings or completion of a booking |
| Recall continuation and changed chart evidence | Intended review, separately confirmed booking, actual later care, source chart/version, pending item and receiving responsibility | Current observed state, past procedure, imported chart and later correction remain attributable; `updated_at` is not an examination date or complete history |

<a id="one-dental-consistency-example"></a>

### One dental consistency example

Fictional only: a dentist records findings against **two labelled teeth in a stated but not selected here numbering system**. The plan has two items; the first is performed during today's consultation, while the second remains planned for another appointment. The performed item links to its actual target/surface and dated evidence. A radiograph covers both targets, with a separate clinical review. A revised plan is not retrospective completion of the remaining item. Finance links any agreed charge to its supported item/session/package basis; an estimate/payment advance does not prove the second item was performed. A later chart documents the newer findings without treating the original chart as today's state.

Additional checks: a primary tooth and later permanent tooth at a related position must not silently become the same clinical history; an unrecorded site is not automatically healthy/missing; a whole-mouth action need not identify one tooth; a corrected numbering interpretation retains source/system/evidence rather than relabelling all history automatically. The six [shared entity columns](../../catalogue.md#shared-entity-table-columns) apply to eventual entity tables, but an anatomical code is not the row UUID or `public_id` and the audit timestamps do not replace clinical time.

<a id="broader-design-implication"></a>

### Broader design implication

Use [the cross-specialty review](../../specialty-coverage.md#cross-specialty-scope-and-extension-check) before claiming the full clinical ERD/dictionary is complete. The first organisation/person/registration slice remains useful; the future clinical slice must accommodate anatomical scope, repeating observations, plan stages, item-level performed work, device/specimen relationships, source/time and specialty-specific records. This does not prescribe one generic EAV/JSON store or duplicate patient tables per specialty. Detailed dental/perio/orthodontic/prosthetic chart rules, numbering terminology, forms and local workflow remain Open. No new table, migration, UI, clinical automation or live operation.

<a id="detailed-specialty-structural-review"></a>

## Detailed specialty structural review

**25 November 2026 — expanded on Jayant's request to look beyond the dental example.** This is a deeper coverage/structure pass, not a declaration that every specialty has been clinically validated. Keep the [15dental candidate groups](#dental-concepts-and-information-to-carry-forward). The six groups below add42candidate information groups, grounded where noted in selected primary sources and otherwise explicitly analytical C. They are not new table counts or additions to the historical common-field totals. No medical values, regimens, thresholds, legal permissions or specialty billing rules are selected.

<a id="additional-primary-evidence-inspected"></a>

### Additional primary evidence inspected

| Original and inspected scope | Supported distinction | Limit and candidate use |
| --- | --- | --- |
| [NRCeS ABDM Immunization definitions](https://nrces.in/ndhm/fhir/r4/StructureDefinition-Immunization-definitions.html), occurrence/recorded/primarySource/reportOrigin and lotNumber | Specification separates event versus recording time, administration-origin versus reported history and product-lot context | IG6.5.0/profile draft2020 context, not proof of a local workflow. No schedule/dose/catch-up decision or database cardinality copied |
| [NRCeS ABDM Specimen definitions](https://nrces.in/ndhm/fhir/r4/StructureDefinition-Specimen-definitions.html), parent/subject/request and collection/receipt context | Specification supports source/derived specimens and request/collection/receipt distinctions | It does not supply a local histopathology accession/block/slide form or validate actual sample association |
| [HL7 FHIR R4 VisionPrescription definitions](https://hl7.org/fhir/R4/visionprescription-definitions.html), lensSpecification/product/eye/sphere/cylinder/axis | International exchange model has distinct per-eye lens detail | R4.0.1 trial-use resource; not an Indian adoption claim, full ophthalmic assessment, optical-prescription validity rule or normative software choice. No clinical numerical parameters adopted |
| [Clinical Establishments physiotherapy standard](https://clinicalestablishments.mohfw.gov.in/sites/default/files/2022-06/597.pdf#page=9), full printed/PDFp9 visually read | Published process prose identifies registration, assessment/history/examination, care plan and therapist attribution on card/slip | No blank columns, actual clinic record, current nationwide applicability, retention rule or mandated review interval adopted. Only record-purpose distinctions are used |
| [MoHFW/MWCD MCP guidebook2018](https://www.nhm.gov.in/New_Updates_2018/NHM_Components/Immunization/Guildelines_for_immunization/MCP_Guide_Book.pdf#page=67), cover and full printed63/PDF67 | Visual source shows weight/length-height chart purpose, axes/units and reference-chart context | Educational page, not complete MCP card inventory or electronic schema. No nutritional classification, schedule or current clinical interpretation rule adopted |
| [ICMR NCDIR cancer area overview](https://ncdirindia.org/Area_Cancer.aspx), HBCR paragraph | Programme description distinguishes hospital cancer identifying/diagnostic/treatment information and reporting-quality/correction activity | No core-form fields or stage/therapy schema inspected; oncology detail below stays C. Page states update01April2026, not a verified effective clinical standard |

<a id="eye-care-candidate-detail"></a>

### Eye care candidate detail

All rows C. A lens prescription is one possible specialty record, not a replacement for an eye examination or an assessment of all eye disease.

| Group | Information purposes and links | Exception to preserve |
| --- | --- | --- |
| Eye/site context | Patient/local record, actual eye or relevant region, laterality meaning/source and unknown context | Left/right/both or a recorded unknown must not be silently inferred from a file label |
| Dated examination/measurement | Measurement kind, result/unit/scale, eye, method/context, clinical time and performer | Values from different methods or correction conditions are not automatically comparable |
| Optical prescription item | Source prescription/version, product and per-eye parameters where supplied, prescriber/date | Issued specification differs from actual manufactured/dispensed lenses; no generic medicine-dose columns |
| Image/study and review | Eye/region, source study/report/version, date, received image and actual clinical review | Receipt/image upload is not review; one study can cover a broader scope than one requested item |
| Planned/actual procedure target | Intended eye/site, relevant plan/version, actual recorded target/performer/time and discrepancy | Booking/consent/operative record need independently attributable target context, not a patient-level last-eye value |
| Device/implant or optical fulfilment | Actual item/serial/batch/source where relevant, fitting/issue/return, target and relevant work | Product catalogue, implanted unit and supplied spectacles are distinct |
| Change and financial consequence | Corrected prescription/item, affected fulfilment/clinical record, notice and independent charge/credit evidence | Revised prescription does not automatically replace a device, prove recipient receipt or create refund entitlement |

<a id="child-growth-development-and-vaccination-candidate-detail"></a>

### Child growth development and vaccination candidate detail

All rows C; source-supported concepts do not make all childhood documentation mandatory or justify automatic clinical interpretation.

| Group | Information purposes and links | Exception to preserve |
| --- | --- | --- |
| Child and age-at-event context | Distinct child/local references, supplied birth/age certainty, age unit/reference date and source | A sibling/twin/mother is not the same care subject; approximate age must not become fabricated DOB |
| Repeated growth measurement | Measurement kind/value/unit, event date, performer/method, child and relevant length/height context | One latest weight is insufficient to explain a series; stored audit time is not measurement time |
| Reference-chart or derived interpretation | Chart/reference name/version, actual source measurements, clinician-recorded interpretation and author/date | Chart versions/conditions and corrected inputs matter; no computed diagnosis or percentile policy chosen |
| Developmental assessment | Instrument/version where used, relevant age/context, item/result/source, assessor and follow-up | A questionnaire, reported parental observation and clinician assessment are distinct |
| Vaccination recommendation or planned dose | Recorded plan/source and intended timing/context | A due/recommended vaccine is not an administered vaccine; no schedule/catch-up engine specified |
| Administration or reported-history event | Vaccine/product, relevant lot, actual/uncertain event date, recording date, source/performer and recorded site/route/quantity where supplied | Paper card history and administration documented by its performer remain distinct; stock issue alone does not prove giving a vaccine |
| Related-person and continuing work | Caregiver contact/purpose, scoped authority evidence where relevant, supplied card/document, unresolved follow-up | A shared family account or card does not merge children or confer every guardian/disclosure authority |

<a id="rehabilitation-and-therapy-candidate-detail"></a>

### Rehabilitation and therapy candidate detail

All rows C; existing clinical service, people and financial context is reused.

| Group | Information purposes and links | Exception to preserve |
| --- | --- | --- |
| Referral and assessment context | Referring record/reason, actual therapist, body/site/function and source examination | Referral diagnosis is not automatically an independent therapist finding |
| Baseline and repeated functional measures | Instrument/version, value/unit/scale, method, site/laterality, assessor/time and relevant conditions | Raw result and interpretation differ; method changes can affect comparison |
| Goals and care-plan version | Patient-specific recorded goals, intended interventions/scope, plan author/time and revisions | Generic exercise template is not an actual prescribed or performed session |
| Course and planned session | Continuing plan/course context, planned sequence/date and intended responsible service | A12-session booking/package does not prove12delivered sessions |
| Actual session and participant work | Date/duration context, therapist, work performed, related plan/version and response as recorded | Partly delivered, missed, stopped and rescheduled sessions remain different |
| Progress review and changed plan | Reviewed prior measurements/session evidence, clinician/therapist action, new goal/instruction and receiving notice | Improvement is not inferred merely from more visits or a lower/higher number |
| Completion onward work and payment basis | Clinical review/end/transfer context, advised continuation and separately supported per-session/package financial position | Package exhausted, clinical discharge and final invoice are not one event; no standard completion or refund rule |

<a id="pathology-and-specimen-derivation-candidate-detail"></a>

### Pathology and specimen derivation candidate detail

All rows C; do not relabel every derived specimen as a new collection from the patient.

| Group | Information purposes and links | Exception to preserve |
| --- | --- | --- |
| Request and anatomical origin | Patient/source, requested item, clinician/reason and source-described body site/side where relevant | Requested tests and submitted material need explicit association, not name-only matching |
| Collection and receipt | Collector/source, clinical collection date/time, received date/time, condition and disposition | Lab registration, collection, transport and acceptance timestamps differ |
| Material container and local reference | Actual specimen/material, accession/source label, container/grouping and custodian | Patient reference, container, specimen and report identifiers are not interchangeable |
| Source-to-derived material | Parent specimen/source, derived material/block/slide context where used, processing attribution and dates | Multiple derivatives can support distinct work; a newly labelled derivative is not automatically another patient procedure |
| Test performance and result | Requested item, actual method/work, derived material used, result/source units/context and performer/time | One specimen may support multiple tests; cancelled/rejected work is not completed testing |
| Report version and review | Report author/release/amendment, patient/request/material association, recipient receipt and actual clinician review | Corrected result is not a second billable test merely because a document changed |
| Custody return retention and discrepancy | Source/derived item transfers, borrower/receiver, returned/disposed/held context and unresolved discrepancy | A sent slide/packet is not accepted diagnostic responsibility; legal retention and actual destruction remain separate decisions |

<a id="oncology-continuing-work-candidate-detail"></a>

### Oncology continuing work candidate detail

All rows C. Registry description does not validate these proposed clinical details or choose staging/therapy terminology.

| Group | Information purposes and links | Exception to preserve |
| --- | --- | --- |
| Particular cancer/problem context | Person, separately recorded tumour/problem identity, primary/anatomical site as documented and uncertainty | A patient can have distinct clinical problems; one patient-level cancer field cannot explain every course |
| Diagnostic evidence and staged assessment | Source pathology/imaging, assessment author/date, stage/system/version if actually recorded | Suspected/confirmed and later revised assessment remain distinct; no automatic staging |
| Multidisciplinary decision | Actual considered evidence/version, contributors, clinician-authored decision and proposed actions | Meeting attendance or published protocol does not establish a patient-specific decision or consent |
| Treatment plan/version | Clinician-authored intended modality/scope, relevant conditions, source and revisions | No regimen, calculation, dose, eligibility threshold or autonomous treatment rule selected |
| Course cycle and actual session | Planned repeating structure and separately dated actual work, performer, affected plan item and interruption reason | A cancelled cycle or partial session does not complete all planned work; a generic consultation count loses the relationship |
| Response/side-effect review | Source observations/instrument/context, assessor/time and actual resulting instruction | Recorded adverse event, source assessment and causal attribution are different; no toxicity grading rule adopted |
| Continuation documents and reporting | Referral/summary/version, accepted next work and separately scoped registry export/quality correction | Registry submission is not clinical completion or blanket permission to share every record |

<a id="pregnancy-reproductive-care-and-linked-people-candidate-detail"></a>

### Pregnancy reproductive care and linked people candidate detail

All rows C; fertility/donor/material workflows need their own later primary-source/current-law review and are not claimed researched complete.

| Group | Information purposes and links | Exception to preserve |
| --- | --- | --- |
| Particular pregnancy or reproductive-care context | Person, relevant dated clinical context, clinician/source and meaningful uncertainty | Pregnancy-specific events do not replace the woman's continuing identity or other care |
| Repeated antenatal or related observations | Clinical date, reported/measured values/units, relevant clinical temporal context and source | Repeated observations and changing plan need history; no gestational calculation or screening schedule chosen |
| Fetal/newborn and related-person distinction | Clinician-recorded fetal context as applicable, actual newborn persons and their separate references, relationship evidence | Do not pre-decide a universal fetal identity policy or merge twins/child with mother |
| Gynaecological or fertility plan/cycle | Relevant history/clinical plan, particular cycle/course/context, author/time and revisions | A consultation, menstrual/reproductive context and treatment cycle are not interchangeable labels |
| Partner representative and action scope | Distinct person, stated purpose/relationship, relevant evidence and communications scope | Partner/helper relationship does not confer shared access or all treatment/record-release authority |
| Material/device/donor associations where service requires | Actual material/component/source, separately supported persons and custody/processing/transfer references | No genetic relationship inferred from custody; confidential donor/material traceability requires dedicated later review, not a generic attachment |
| Actual procedure continuation and financial evidence | Plan item/version, performer/targets/date, source consent/decisions and independent charge/estimate/allocation basis | Cycle package payment, clinical outcome and plan completion differ; no clinical entitlement, outcome guarantee or legal consent policy |

<a id="worked-relationship-stress-cases"></a>

### Worked relationship stress cases

Fictional structure tests only, no real patient, treatment, dose or diagnostic interpretation:

| Case | Records/information that must stay separate | Failure a simplistic model would create |
| --- | --- | --- |
| Two-eye assessment; only one eye treated | Two eye-specific findings → particular planned target → actual performed work and source evidence; broader image/report separately linked | One patient-level side or one procedure-completed flag falsely represents the other eye |
| Child presents old vaccination card and receives a separately recorded current service | Card history/source/uncertain dates → reported-history event; actual administration today only if separately documented, with relevant product/performer context | An imported record or planned vaccine creates a duplicate administration/charge or fabricated administering clinician |
| Rehab plan has12intended sessions;8performed,1partly performed,3not yet delivered | Plan/version → each planned/actual session and actual duration/work where supplied → independently stated package/application position | A paid package or completed appointment count becomes12completed treatments; one partial session is lost |
| A pathology source sample produces two derivatives; one report is amended | Patient/request → source specimen → derived material/work → particular result/version → receipt/review | New derivative mistaken for a new collection or amended report creates an unsupported second bill |
| One patient has two independently documented tumour problems | Person → distinct problem/evidence context → respective plans/courses/sessions and review | One diagnosis or single oncology-plan status mixes evidence, treatment and charges |
| A pregnancy results in two newborn records | Woman's continuing record and pregnancy context → separately attributed newborn persons/records and relevant event links | A family registration/card becomes one clinical subject or only permits one child |
| One continuing plan is delivered across clinic and home services | Shared or transmitted source plan/version and separately accepted local work, performer/attendance/evidence at each business | Shared plan or vendor means automatic responsibility/access and all sessions deemed delivered |

The rehabilitation counts in this exercise distinguish12planned records from their current descriptions:8fully performed,1partly performed and3not yet delivered. They do not prescribe how a partially performed session is charged or whether a business counts it toward a package.

**Outcome of this pass:** the relevant gaps are richer anatomy/target scope, repeating and derived subjects/materials, measurement context, episode/course/item/session distinction, plan/evidence versions, actual accepted responsibilities and separate financial consequences. These need explicit clinical modelling; they are not solved by the six shared audit/identity columns, a giant patient row, a single speciality enum or unreviewed generic JSON. Existing common/patient/registration design remains useful. The expanded catalogue matrix links these patterns to other services without claiming full discovery, a fixed app/module list or universal schema.

<a id="dental-clinical-slice-worked-case"></a>

## Dental clinical slice worked case

**26 November 2026 — proposed clinical design walkthrough authorised by Jayant.** Saved-evidence synthesis using the preceding dental and specialty research. Every person, date, reference, action, price and decision below is fictional; no actual care, clinical protocol, billing entitlement or adopted software workflow is asserted. All new field/relationship detail is C candidate design. Story labels such as C1/P1/A/B are readable aliases, **not** chosen `public_id` formats or anatomical codes. The six agreed shared columns still apply to eventual entity tables; no SQL/schema or implementation is created.

**What this slice delivers:** one traceable dental example, field-purpose detail in [the existing field owner](../dental-field-purposes.md#dental-clinical-slice-field-purposes), [candidate clinical relationships](entities/opd-consultation-and-note.md#dental-slice-relationships-and-boundaries), record-consistency checks, financial arithmetic and three cross-specialty tests. This is a proposed slice to review before extending the clinical ERD; it is not a complete dental data dictionary or proof that every specialty fits unchanged.

<a id="example-and-scope"></a>

### Example and scope

Aarohi Dental Clinic has fictional dentist Dr Nisha and reception/finance functions. Anaya Mehta registers locally. Her husband Vivek's phone is supplied for appointment messages only; he is not thereby the patient, authorised representative for every decision or refund recipient. The clinic records the basis actually supplied for that contact purpose. Unknown patient particulars remain uncertain rather than fabricated.

The dentist identifies two tooth targets, called **A** and **B** in this story. Each alias stands for a source-recorded tooth code **with its actual declared numbering system and relevant dentition/site context**. The fixture does not select a system or give A/B clinical meaning. Surface/site scope is recorded only as documented; whole-mouth/arch/region work is not forced into one tooth. Clinical findings, treatment names, doses and diagnostic decisions are intentionally unspecified.

Anaya brings an existing external image/report covering both targets. It is received and reviewed as existing evidence, not a new imaging procedure or new clinic imaging charge. Numbering interpretation, target association and exact reviewed version retain their source and uncertainty.

<a id="field-and-relationship-trace-through-the-case"></a>

### Field and relationship trace through the case

| Step and assumed event | Maintaining/supplying function | Distinct records and field purposes | Connection, consistency check and what resolves uncertainty |
| --- | --- | --- | --- |
| 1.22 Nov registration and arranged first appointment | Reception; patient and booker supply their own particulars | Local patient registration; reference/issuer; purpose-specific helper/contact; actual booking | Reuse person/facility concepts. Shared phone does not identify the patient. Preserve the selected local association/basis; a requested slot is not confirmed without its own record |
| 2.22 Nov actual arrival and examination | Reception records arrival; Dr Nisha records clinical work | Attendance; actual clinician; dated chart C1; findings for A/B; clinical09:30 versus entry09:50 | Registration, attendance, examination and record creation are distinct. Each finding names its actual target/source/time and uncertainty; blank chart positions are not negative findings |
| 3.22 Nov existing image received/reviewed | Records function and Dr Nisha for their respective actions | External issuer/study/report/version; target scope covering A/B; receipt; actual review and resulting note | One image can concern several targets. Match its source/patient/target context and document what was reviewed; uploading a file alone does not complete review |
| 4.22 Nov plan P1 and estimate E1 | Dr Nisha authors plan; financial function states the separate estimate | Plan P1/version/source assessment; item A1₹2,000; B1₹2,000 and B2₹4,000 as two stages of B work; estimate₹8,000 | A1/B1/B2 are proposed items, not performed work. Preserve target and stage scope. The recorded patient discussion/decision concerns P1; a signature is not evidence of all future work or arbitrary revised scope |
| 5.22 Nov examination bill/receipt and later advance | Finance; actual payer and checking function | Examination bill₹500; separate₹500 collection/application. Separate₹5,000 advance, receipt, source confirmation and intended context | E1₹8,000 excludes the separately billed examination. Advance is not charge, payment for completed care or a command to mark a plan complete |
| 6.23 Nov second attendance and actual work | Dr Nisha/actual performing function | Actual work W-A1 and W-B1 against P1 items/targets; performer/event/source evidence; actual performed scope | A1 and B1 are fully performed in the fiction, B2 is not. B treatment as a whole is **partly completed**. Actual target and version must not be inferred from the booked label or paid amount |
| 7.23 Nov follow-on chart and issued bill | Dr Nisha records current observations; finance records supported charges | New dated chart C2 with actual findings as recorded, plus procedure history; bill₹4,000 for A1/B1;₹4,000 advance application | C2 does not automatically assert successful outcome from the performed action. C1 remains attributable to22 Nov.₹1,000 of the advance remains unapplied; no bill for unperformed B2 is assumed |
| 8.24 Nov revised proposed plan P2 and estimate E2 | Dr Nisha; finance separately revises estimate; patient supplies decision | P2 refers to P1 and retains the history of completed A1/B1; future B2 proposal is replaced by B2r with changed scope/estimate₹5,000 | E2 covers completed₹4,000 plus proposed future₹5,000=₹9,000 excluding examination. The remaining proposal is₹5,000, not another₹9,000 bill. A1/B1 are not duplicated/reperformed; changed future scope needs its own decision context |
| 9.24 Nov deferral and cancellation of25 Nov appointment | Patient/clinician record the actual discussion; reception records cancellation | Patient does not accept/undertake B2r now; recorded deferral/pending clinical context; cancelled booking; notice/result | A cancelled appointment is not a performed session, no-show or completed treatment. Old P1 consent/decision does not automatically apply to revised B2r. This records actual discussion, not a universal legal consent rule |
| 10.26 Nov remaining work and refund request | Relevant clinical function; finance for money | Exact pending/declined-for-now item B2r, recorded advice and intended/accepted follow-up context; separate refund request for₹1,000 | Clinical next action is not closed merely by refund. Proposed reviewer/next appointment remains unconfirmed until supported. Refund request alone does not authorise payout |
| 11.26 Nov assumed checked refund and confirmation | Fictional authorised financial reviewer/executing/checking function | Decision approving₹1,000 from the unapplied advance; checked payee/source; executed payout and recipient/external confirmation | Decision, payment instruction and realised refund differ. The exercise assumes an approved/confirmed payout; it does not establish a general right, charge/refund policy or production role grant |
| 12.26 Nov review of the resulting position | Clinical reviewer and finance for their own facts | A1/B1 history intact; B2rstill not performed; received chart/plan versions; financial position reconciled in the example | Financial balance can be zero with clinically unfinished care. No tooth is declared healthy, course complete or patient discharged solely from the accounting result |

<a id="plan-versions-targets-and-partial-completion"></a>

### Plan versions targets and partial completion

| Item history | Source plan and target | Actual work | Later meaning |
| --- | --- | --- | --- |
| A1 | P1, target A, proposed₹2,000 | W-A1 fully performed23 Nov and independently evidenced | P2 can refer to this completed history; does not clone it as another performed item |
| B1 | P1, target B, stage1, proposed₹2,000 | W-B1 fully performed23 Nov and independently evidenced | B's broader planned work remains incomplete because its next stage is not done |
| B2 | P1, target B, future stage, proposed₹4,000 | None | Original future proposal is retained and related to the replacement; it is not paid/performed history |
| B2r | P2, target B with revised documented scope, proposed₹5,000 | None; patient defers | A revised proposed item, not automatic accepted care, new attendance, charge or closed work |

The design must explain stable clinical meaning across revisions without choosing technical item IDs, immutable storage mechanics or automatic version propagation. One source document may describe several targets/items. A plan may span appointments; an appointment can perform several items; a performed action may involve several targets. Exact storage/cardinality constraints remain later design choices.

<a id="financial-control-totals-for-this-fictional-case"></a>

### Financial control totals for this fictional case

| Point | Supported position in the example | What is not counted |
| --- | --- | --- |
| Original plan estimate | E1₹8,000=A1₹2,000+B1₹2,000+B2₹4,000 | Not an issued bill or collection; examination₹500 is separate |
| After first payment/advance | Collected₹5,500=₹500 examination payment+₹5,000 advance | No₹8,000 payment or complete plan inferred |
| After actual A1/B1 work and application | Issued bills₹4,500=₹500 examination+₹4,000 actual work; applied₹4,500; advance unapplied₹1,000 | No charge for unperformed B2; no assumption that receipt total proves correct allocation |
| After P2 proposal | E2₹9,000=₹4,000 completed scope+₹5,000 remaining proposal; examination remains separate | Not an additional₹9,000 bill; no change to historical₹4,000 work/charge solely from plan revision |
| After assumed confirmed refund |₹5,500 gross collection−₹1,000 actual refund=₹4,500 net funding; matches₹4,500 issued/applied bills | Refund request/approval alone would not support this final position |
| Final clinical versus financial state | Account has₹0 outstanding and₹0 unapplied in this exercise; B2r not performed | A balanced account is not completed dental treatment or demonstrated clinical outcome |

No fee, tax, discount, insurance, package rule, patient entitlement or ordinary refund policy is derived from these numbers. If actual work, agreed responsibility or payer evidence differs, the financial conclusion must be reconsidered; software must not infer a charge/refund from chart changes alone.

<a id="record-consistency-holds-and-clearing-evidence"></a>

### Record-consistency holds and clearing evidence

These are **design-review checks**, not instructions to withhold care, implemented queue states, clinical safety rules or legal prerequisites.

| Record inconsistency to detect | What cannot honestly be asserted yet | Evidence/clarification that resolves this particular check | Responsible function in the example |
| --- | --- | --- | --- |
| Tooth code A supplied without its source system/context | Correctly interpreted anatomical target | Preserve/clarify original scheme/code, source/target association and uncertainty; do not guess a conversion | Documenting clinician/source reviewer |
| P2 future scope is substituted for the old performed item | Historical work belongs to the new scope or was performed twice | Actual23Novwork source P1/A1/B1 and explicit revision/replacement associations | Clinical/records reviewer |
| Attendance booked for B2r, but no actual work | B2rwas performed | Actual dated work/performer/target evidence if it exists; otherwise retain not-performed/pending description | Actual performing/clinical function |
| One partial course is marked fully done | All target B work completed | Item-level actual records and documented remaining/revised work; do not use amount paid or appointment completion | Clinical reviewer |
| Image uploaded without source/version or review | Correct image was clinically reviewed | Source/study/patient/target/version clarification and separate actual review entry | Source/records and reviewing clinician |
| ₹5,000 advance applied as₹5,000 to a₹4,000 bill | Correct allocation and unapplied balance | Correct bill/application evidence showing₹4,000 application and₹1,000 unapplied, retaining prior correction history if any | Finance/reconciliation |
| Refund request copied into payment history | Recipient actually received₹1,000 | Separately checked decision, execution and realised external/recipient confirmation | Financial reviewer/execution/checking functions |
| Last `updated_at` used as examination date | Clinical event occurred on last edit | Original clinical event time/source and separately recorded entry/change time | Source author/recording function |
| Contact message sent to husband treated as patient acknowledgement | Patient received/agreed or helper had relevant authority | Purpose-specific contact/authority context and actual communication/decision evidence; absent evidence stays unknown | Relevant sending/reviewing function |

<a id="functional-responsibility-without-selecting-production-permissions"></a>

### Functional responsibility without selecting production permissions

Reception records supplied registration/contact, booking/arrival/cancellation and actual communication results. The dentist maintains clinical targets/findings, authored plan changes and actual clinical interpretation/work; a recording assistant is not automatically the performer or signatory. Records/source functions maintain received documents and source/version associations. Finance maintains issued charges, collections/applications and separately supported corrections/refunds under actual local approval. Patient/helper statements remain attributable to their stated subject/purpose. **These are proposed information responsibilities, not a role/access matrix, current grants, or permission to perform/approve clinical or financial actions.**

<a id="transfer-tests-against-other-clinical-structures"></a>

### Transfer tests against other clinical structures

| Test case | What transfers from the dental slice | What must stay specialty-specific or needs another relationship |
| --- | --- | --- |
| Eye-specific care | Patient/clinical context → dated finding → target → source plan/item/version → actual work → independent charge. Right/left targets must not be overwritten by one last-side value | Per-eye examination/measurement context and lens specification/optical fulfilment are not tooth/surface fields. One broader image/report may concern both eyes; actual procedure target is separately recorded |
| Rehabilitation | Continuing plan/goals/version → intended sessions → dated actual therapist work → review and independent per-session/package financial basis; cancelled booking not performed work | Goals, function/instrument/value/unit and actual duration/intervention context are distinct from a tooth code. A partial session needs recorded scope; whether it consumes/changes a package requires an independent policy/basis |
| Specimen-based diagnostics | Patient/request/item → source/version → actual performed work → report version → received/reviewed result and independent financial basis | **Additional source-to-derived material and custody lineage** is necessary. A specimen/container/block/slide is not an anatomical tooth target, appointment or performed collection merely because a new label appears |

**Result:** a shared clinical vocabulary is useful, but one universal specialty form or table is insufficient. Keep structured specialty detail and material/device relations explicit without selecting physical storage. The dental example does not validate an eye, rehabilitation or pathology schema; it exposes what can be reused and where new relationships are required.

<a id="open-decisions-after-the-worked-slice"></a>

### Open decisions after the worked slice

1. Actual tooth/dentition/surface terminology, cross-system interpretation, anatomical target identity and handling of uncertain/changed chart findings; no default tooth set or numbering system chosen.
2. Atomic field names/types and requiredness, stable plan-item meaning across versions, revision policy and actual-work attribution versus data-entry actors; no storage algorithm approved.
3. Particular clinical consent/representative authority, local approval/access and accepted follow-up responsibility; staff/legal/clinical policy not substituted by this example.
4. Agreed item/session/package charge basis, partial-course/scope changes and refunds in the real service; fictional arithmetic is not entitlement.
5. Full media/document provenance, subsequent amended findings/reviews and source/derived specimen/device relationships in the next clinical slices.

**Stopping boundary:** deliver and review this concrete slice, its field purposes and transfer tests. No full clinical ERD extension, final dictionary, SQL/schema, migrations, application/UI, hosting or live care/filing action. No new source claim or source hunt; all37AI hypotheses remain U and staff feedback stays later.

<a id="clinical-erd-continuation"></a>

## Clinical ERD continuation

**30 November 2026 — later authorised conceptual extension.** The [connected clinical ERD](entities/opd-consultation-and-note.md#clinical-conceptual-erd-three-connected-views) now diagrams these record meanings with proposed relationship multiplicities and specialty checks. This existing owner retains its detailed source observations and field candidates; the diagram does not replace them, grant authority or create physical tables/migrations. Prior research-only or pre-extension statements describe their earlier checkpoints.
