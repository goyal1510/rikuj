# Imaging

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="diagnostic-imaging-request-to-report-handoffs"></a>

# Diagnostic imaging request-to-report handoffs

Candidate inventory accepted with its limits, **18 November 2026**. Selected service: **routine, non-emergency department-based plain X-ray**, as requested by a clinician. The [RML process trace and first imaging tranche closeout](outpatient-workflow-trace.md) is accepted at documentary scope. [Scoped entity navigation](entities/request-study-and-report.md), [sources](source-notes.md) and [questions](staff-questions.md) retain current local evidence gaps. No imaging/clinical decision or operation is made.

<a id="two-documented-arrangements"></a>

## Two documented arrangements

| Arrangement | Published evidence | Comparison limit |
|---|---|---|
| **In-house hospital department: ABVIMS & Dr. Ram Manohar Lohia Hospital, New Delhi** | Hospital-issued Radiology Manual and SOP, particularly section 6 outpatient workflow **pp16–17**, requisition requirements **p19**, reporting **pp21–22**, and department X-ray SOP **pp48–49**. Documents hospital counters, requesting/receiving roles, film identity, reporting and dispatch. | Named hospital's documented departmental route, not a witnessed current order. Manual issue/effective date and actual current counter/roster/forms are unverified. No independently verified asset ownership/title is inferred from departmental operation. Emergency, fracture-clinic, bedside and special-procedure variants are excluded from the selected routine chain. |
| **Outside imaging-centre service: Mahajan Imaging & Labs, Defence Colony, New Delhi** | Centre's own location page lists digital X-ray; its network has a published plain-X-ray service page and an official-linked report-access landing page. This is an independently branded offsite service comparison to RML's department. | Centre/network self-report and public access interface, not an executed RML referral contract, verified legal operator, AERB licence or centre-adopted internal SOP. No RML-to-Mahajan referral or shared system/ID is established. The accessible report landing says Online Lab Report; actual availability of this X-ray's report/images there is unverified. |

These arrangements are documented at different depths: an institutional workflow versus a centre's public service/access material. They are not a matched public/private performance study. An advertised turnaround is not measured delivery or a contractual service level. A small clinic referring to an outside centre is a **comparison scenario**, not a claim that a named clinic has that arrangement.

<a id="reused-concepts-and-what-differs-from-laboratory-work"></a>

## Reused concepts and what differs from laboratory work

Reuse [patient](../../patient-access/registration/entities/patient.md), [OPD consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md), and the request-versus-acceptance and report-versus-release/version distinctions in [lab request](../laboratory/entities/lab-request.md) and [lab report](../laboratory/entities/lab-report.md). Their observed laboratory fields and specimen rules remain lab-specific. No universal diagnostic identifier or common data model is inferred.

Imaging adds a documented **patient-to-acquired-study/film** association, acquisition location/modality, image/film identifiers, interpreting professional and image-versus-report delivery. It is not a collected sample transported to an accession bench. The [specimen/rejection home](../laboratory/entities/specimen-and-rejection.md) supplies a useful contrast, not an imaging specimen entity. A patient arrival, appointment or payment does not prove image acquisition; an acquired image is not an approved report.

Reuse [establishment parties](../../organisation/facilities/entities/establishment-parties.md), [premises](../../organisation/facilities/entities/premises.md) and [setup equipment installation/permission candidates](../../organisation/facilities/README.md#candidate-inventory). [Equipment commissioning and verified availability](../../support-operations/equipment/README.md) remains separate from an imaging request. AERB's official page distinguishes procurement and licence for operation; this study checks no individual device licence. A referral, website service list, installation or technician attendance grants no operating permission. No radiation/technical handling instructions are included.

<a id="candidate-inventory"></a>

## Candidate inventory

The source keys R1, M1–M3 and A1 resolve in the [source register](source-notes.md#source-register). This is an inventory, not a visual form-field trace or new entity dictionary.

| Candidate | What the sources support | Role, record association and unresolved boundary |
|---|---|---|
| Request/referral and requesting clinician | R1 §6/§7: clinician-signed requisition; patient/representative presents it for scheduling. | Requesting clinician versus radiology acceptance. A sending-clinic referral and centre registration may be separate records. Mahajan's actual requisition/acceptance requirements not obtained. |
| Generating facility and acquisition site | R1 identifies a hospital department/counter route; M1 identifies the Defence Colony service site. | Reuse facility/site/party homes. Report issuer, acquisition site and referring clinic need explicit association; branding/address alone is not legal operator or contract proof. |
| Patient and match evidence | R1 requisition particulars include local UHID/CR and OPD/ward context; SOP 1 assigns patient identity checking to the radiographer. | Person, clinic ID and imaging-site ID remain distinct. No cross-site equality from name, mobile number, age or similar digits. No real patient identifiers accessed. |
| Appointment, arrival and queue | R1 distinguishes dating a requisition, attendance and subsequent work; its X-ray workflow describes same-day service. | Booking/date communication is not acquisition. A dated form is not necessarily a separate appointment ID; actual booking/reference, arrival acknowledgement and reschedule ownership remain open. Do not export RML's timing to the external centre. |
| Preparation communication | R1 describes written instructions where preparation is required, separate from request and attendance. | Record issuer, version and patient/attendant receipt are candidates. No preparation method is reproduced or declared necessary for every routine X-ray. M1–M3 do not establish the centre's instruction/acknowledgement procedure. |
| Consent and authority | R1 has a separate consent section, references a requisition/consent form, and distinguishes X-rays from other/special procedures in its prose. | Consent is not appointment, billing or a request signature. The exact current blank and outpatient routine-X-ray consent record/applicability remain open. Do not infer a universal signed procedure-consent requirement, or its absence, from special-procedure provisions or inpatient general-consent wording. |
| Modality and requested study | R1 requires the requested imaging; M1 lists digital X-ray. | A requested examination label is not the performed study. Body-site/laterality text is a record-matching concern for authorised staff, not an examination choice by this research. Study changes/clarification authority remain local. |
| Acquisition/study and image identity | R1 §6 mentions patient particulars and scan ID on films; SOP 1 includes film number/marker checks; a daily imaging entry register is listed at p76. | Candidate study/film record distinct from request, appointment and patient ID. No universal accession, DICOM Study UID, series ID, RIS/PACS interface, acquisition timestamp field or identifier-generation rule established. No image interpretation performed. |
| Acquisition staff versus interpreting doctor | R1 separates radiographer, radiology residents/faculty and registration/dispatch staff. | The person acquiring/handling the record need not be the report author or approver. Outside centre's actual staff roster, remote reporting arrangement, delegation and permitted access not obtained. |
| Report draft, approval and version | R1 §9/§10 specifies report signing; §21 and recall flow distinguish amended reports/addenda and previous versions. | Approval requirements are source/procedure-specific. Do not generalise CT/MRI computer/typing/countersignature flow to every X-ray. Current report blank, report ID/version fields and named signatory permissions remain unverified. |
| Image/film and report availability | R1 routine X-ray film/report folder route; M3 public report-access landing. | Images and report are separate artifacts. Digital-X-ray advertising does not prove a patient image portal or electronic report delivery. Printed film, file, link, report and any access token need their own identity/version association. |
| Dispatch, delivery and recipient acknowledgement | R1 describes dispatch to OPDs/wards and lists a dispatch register; M3 exposes mobile/OTP prompts without authenticated records. | Dispatch, successful delivery, patient/attendant or clinician acknowledgement and later review are different stages. A portal account/mobile login is not proof of patient match, authorised proxy, correct study, download, image availability or clinician receipt. |
| Delayed/mismatched/amended record | R1 §§21, 24 and recall flow include correction, communication and retained error/amendment records. | Who owns an unresolved routine report or wrong-reference issue locally, verifies corrections and confirms recipient receipt? No completed resolution record seen. An available report with another ID does not resolve a missing report. |
| Subsequent clinical review | R1 supports dispatch/communication to a referring clinician, not a witnessed clinical review. | Clinical review/decision belongs to the authorised clinician and needs separate evidence; neither report approval, patient download nor dispatch closes it. No interpretation or advice here. |

<a id="evidence-supported-roles-and-access-limits"></a>

## Evidence-supported roles and access limits

R1 assigns request issue to the OPD clinician, X-ray dating/intake to posted counter staff, acquisition/identity and film-routing tasks to radiographers, interpretation to radiology residents/faculty and dispatch to designated staff. Its reporting sections distinguish signatures and amendment communication. These are documented tasks, **not a complete access-control matrix** or proof of today's staffing and accepted handoffs.

For Mahajan, public pages establish a service site, published service claims and an access landing. They do not establish which receptionist sees the referring note, who verifies the patient's outside reference, who may amend a study/report or whether a clinician receives it directly. No OTP was requested, account used, report accessed or booking submitted. The report landing's mobile/OTP prompts are distinct evidence from an imaging study identifier or procedure-consent record.

<a id="ordinary-fictional-order"></a>

## Ordinary fictional order

**FIC-IMG-01**, invented administrative illustration. Patient P has fictional clinic reference **CL-P01**. The clinician issues plain-X-ray request **CL-R01** to a fictional outside centre C. C associates its own patient record **C-P77**, arrival/appointment note **C-A04**, and recorded acquired study **C-S09** with that request after its authorised staff verify the association. These are deliberately separate invented references; no source establishes these fields or numbering at RML or Mahajan.

Assume C records an interpreting doctor's approved report **C-S09 / version 1**, associates the corresponding image artifact and delivers the report to the authorised recipient. A separate acknowledgement records the referring clinic's receipt, and a subsequent clinician note records review. Appointment, consent evidence as applicable under the actual local process, acquisition, approval, delivery, receipt and review would each need their own attributable record in a real case. The fiction supplies these stage assumptions only to expose the distinctions; no diagnosis, technique, result or patient data is invented.

For RML's documented in-house route, the analogous requested-to-acquired-to-reported-to-dispatched distinctions occur within the department/OPD structure. This does not prove automatic shared identifiers, instantaneous access, actual acknowledgement or a contractual relationship to the fictional centre.

<a id="fictional-wrong-reference-and-delayed-report"></a>

## Fictional wrong reference and delayed report

**FIC-IMG-02**, separate invented records. The referring clinic expects **CL-R02 → C-S10**, but an incoming report link/document bears **C-S11**, and the linking patient reference is missing. Its existence does not prove C-S10's report is available, and a similar name or receipt of a link cannot repair the association.

In this illustration the clinic's authorised administrative owner records the reference gap and pending expected report, retains the received version with appropriate access restrictions, and asks the centre's designated records contact for attributable verification through its approved channel. The centre's authorised record/report owner must establish the correct patient/request/study association and any corrected version/delivery record; the requesting clinician remains responsible for clinical decisions. These local owner assignments and correction steps are illustrative questions, not a discovered Mahajan procedure or authority to alter an image/report.

The case remains **expected report pending; incoming reference unverified; recipient acknowledgement and clinical review unestablished**. Do not relabel C-S11, merge patient records, infer the study was never acquired, repeat imaging, or interpret the mismatched result. An appointment or payment is not performance; elapsed time beyond a stated collection expectation is not proof of nonperformance. The source's report-dispatch target and the centre's advertised working-hour estimate have different scopes and are not applied as a fictional national SLA.

<a id="small-clinic-referring-out-versus-hospital-department"></a>

## Small clinic referring out versus hospital department

| Record/responsibility question | Small-clinic external-service scenario | Hospital departmental route |
|---|---|---|
| Identity and request acceptance | Need issuer-scoped clinic and centre references, accepted request/site and accountable receiving role. | R1 supplies UHID/CR and departmental request/counter roles; still need actual accepted association. |
| Appointment/instructions/status | Need an attributable acceptance/appointment/instruction channel across organisations; contract or patient-carried route remains to establish. | R1 documents internal dating and patient communication; it does not prove no waits or no dropped handoffs. |
| Images/report and follow-up | Clarify patient-carried report versus authorised direct delivery, image access, correction notices and pending-report owner. | R1 describes film/report folders and OPD/ward dispatch; recipient acknowledgement and later review remain distinct. |
| Permission and availability | Centre's authorisation/operator/site/device and current availability require their own evidence. A referral cannot supply them. | Internal ownership/branding likewise cannot establish device licence, commissioning acceptance or today's readiness. |

These are implications to test, not causal effects of size, ownership or public/private status. A small clinic may have integrated records and a hospital may use an outside reporting/acquisition service; neither variant is established by these sources. Price, payer settlement, clinical urgency and net performance are not compared.

<a id="recommended-first-procedure-and-candidate-review"></a>

## Recommended first procedure and candidate review

Inventory-stage recommendation, now completed in the [process trace](outpatient-workflow-trace.md): **RML's actual section 6 outpatient workflow, pp16–17, restricted to the routine X-ray request → department → reporting/dispatch rows**, was selected for detailed administrative tracing. Use SOP 1 **pp48–49** only for identity/record-routing context and §9–§10 **pp21–22** for sign-off/report timing scope. The visually inspected **p57 Report Generation** panel separates non-emergency X-ray from CT/MRI: do not borrow the CT/MRI typing/computer workflow for X-ray. This is one source procedure with contextual cross-checks, not a composite new SOP.

The manual references an approved requisition/consent blank and reporting formats, but the actual current blanks were not obtained as inspectable specimens in this bounded search. Recommend the available procedure rather than invent their fields. Current accepted issue, generic-versus-specific language and source page/index offsets remain explicit in the completed trace. The completed process trace preserves these gaps; no unseen blank fields or new domain are introduced.

This candidate checkpoint is accepted. The [trace and closeout](outpatient-workflow-trace.md) adds the scoped entity summary and one untested paperwork-reading hypothesis; it closes only the first documentary tranche, now accepted with its limits. No clinical decision, patient-data processing, outreach, imaging operations, code, commits or pushes.

<a id="candidate-stage-validation"></a>

## Candidate-stage validation

All **111 Markdown files and 2,122 local links** checked: no missing local path, heading or retained anchor. Reviewed the root/index → imaging inventory → source register/original pointer path and the inventory → existing patient/request/report/equipment homes. Both fictional cases preserve clinic-versus-centre references and acquisition/approval/delivery/receipt/review stages; no result, clinical choice or cross-site identifier equality is inferred. The next recommended artifact is an available procedure, not an unseen blank.

Source visibility, current local applicability and actual handoff execution remain separate judgments. Link validation and fictional consistency do not verify either facility's current practice, permission or performance.

<a id="public-acquisition-and-outsourced-reporting-arrangement-comparator"></a>

## Public acquisition and outsourced reporting arrangement comparator

**20 November 2026.** [MoHFW/NHM Free Diagnostics Service Initiative](https://nhm.gov.in/images/pdf/NHM/NHM-Guidelines/Free_Essential_Diagnostics.pdf), PDF65–66/printed49–50, supplies an intended procurement arrangement, not an executed state contract or current adoption. Public facilities capture images; specialists engaged by a service provider report on them. The provider supplies communications/software and has stated responsibilities relating to public-facility radiographers. A separate reporting service centre is described.

This distinguishes acquisition site/staff, contracting organisation, reporting specialist and reporting location. It adds a sourced arrangement beyond the earlier in-house and independent-centre comparisons; it does not prove reporting occurred. The inspected pages establish no patient/request/study/report identifier fields, signature format, actual return receipt, correction notice, permissions, custody, retention or recipient review. Electronic reporting alone proves none of those. Equipment-related CR wording is not a patient registration reference. No clinical criteria, training regimen, turnaround standard or procurement eligibility threshold is adopted.

**Inspection:** one official-domain query/one original; cover plus two complete substantive pages visually inspected by peer, both substantive renders independently reviewed by root.111pages,19673228bytes, SHA256 `223f5629e615a78c2ef85ca6866919820599f23262fced604ac125cd77ec427e`. Issue/effective date unestablished. No appendices, other service sections or mirror followed. No new form fields, app count, implementation or AI hypothesis; all37U, staff after build.

<a id="ct-service-interruption-responsibility-model"></a>

## CT service interruption responsibility model

**20 November 2026 — separate new-purpose inspection.** The [known NHM diagnostics source](https://nhm.gov.in/images/pdf/NHM/NHM-Guidelines/Free_Essential_Diagnostics.pdf#page=96), CT model PDF96–97/printed80–81, assigns operating expenses and viewing infrastructure to the service provider; image handover/retention responsibilities are distinguished. Under specified breakdown conditions the contractor arranges alternative provision and transport. A breakdown log is named; referral to another centre retains stated service/report/record/transport conditions. Purchasing-authority payments, patient no-fee receipts and an imaging-error repeat-payment exclusion are separately described.

These are intended model-contract assignments, not current law, an executed local contract, actual replacement care or proof of payment. Numeric performance/payment conditions, legal-liability provisions, clinical rules and contrast/repeat classification are not adopted here. The patient-facing no-fee document does not imply the contractor has no receivable.

**Remaining operational gap:** a named obligation and log are not an accepted replacement booking, correct patient/report transfer, notification to reception/clinician, competent restoration decision or actual resumed service. The selected pages establish no columns for those events, no individual authorised approver and no notification/acknowledgement mechanism. Those remain research questions, not invented mandatory fields/statuses. Procurement responsibility, outage recording, alternate-service arrangement, actual delivery and financial allocation must not be collapsed.

**Inspection:** root text-located the relevant sections and visually inspected both complete page renders from the already-verified111-page local source/hash recorded above. One web-tool open of the same original was refused for19MB content length; no retry/refetch/alternate host. Same publication-date/current-adoption uncertainty as the earlier model section. No claim to whole-manual review or programme certification. No new entity/schema, live action, clinical guidance, AI hypothesis or implementation; all37U, staff feedback after build.
