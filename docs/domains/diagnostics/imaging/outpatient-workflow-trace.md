# Outpatient workflow trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="rml-outpatient-x-ray-workflow-and-first-imaging-tranche"></a>

# RML outpatient X-ray workflow and first imaging tranche

Published-process trace and closeout accepted at documentary scope, **18 November 2026**, following acceptance of the [candidate inventory](README.md). Primary source: **ABVIMS & Dr. Ram Manohar Lohia Hospital, Department of Radiology Manual and SOP, section 6, printed/PDF pp16–17**, [original hospital PDF](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/1f11b467-4fee-41ca-b7bb-c43e316f1e94.pdf#page=16). [Source/visual checks](source-notes.md#outpatient-workflow-trace) · [follow-up questions](staff-questions.md#outpatient-trace-and-first-imaging-closeout) · [scoped entity navigation](entities/request-study-and-report.md).

Scope: routine non-emergency department-based plain X-ray. This is a trace of a **published process**, not an actual request/intake blank, field-order specification, witnessed patient journey or current operating instruction. The manual's issue/effective version remains unverified. Technical acquisition, interpretation and care advice are outside this study.

<a id="published-steps-in-page-order"></a>

## Published steps in page order

The actual columns are step number, activity and responsibility. Below, activities are administrative paraphrases; actors and step numbers retain their source attribution. Mixed-modality rows are restricted explicitly, not silently rewritten as X-ray-only rules.

| Exact step / page | Published activity and actor | Observable record or boundary |
|---|---|---|
| **1.1, p16** | **OPD Consultant** signs/stamps a procedure-specific requisition, referring to Annexure 1. | Issued request and attributable signature/stamp; no proof of counter receipt. The actual Annexure 1 blank is not obtained. |
| **1.2, p16** | **OPD Consultant** is associated with requested investigation/pricing context; **Radiology Resident/Faculty** decides whether imaging will be performed and dating follows. | Request, departmental acceptance/decision and posted pricing are distinct. No clinical decision is made here; a price-list reference is not a payment or performed-study record. |
| **1.3, p16** | **OPD Consultant** directs the patient for dates; X-ray/ultrasound route is registration **counter 3, first floor, main X-ray building**. | Published destination, not verified present-day directions or an actual handoff acknowledgement. Other modality rooms in this row are not the selected X-ray route. |
| **1.4, p16** | **Staff posted at registration counter** date X-ray/ultrasound requisitions; other investigation dating is assigned to residents/faculty. | Dated requisition and timing-display references. It does not print a separate appointment ID, accepted request number or receipt timestamp. Date meaning must be confirmed locally. |
| **1.5, p16** | **Cashier**: payment through the stated OPD counter/online route based on recommended/dated investigation; approved charges displayed. | Financial step only. No amount, receipt blank, exemption or successful payment observed. The emergency CT payment exception does not apply to this selected routine chain. No current counter hours asserted. |
| **1.6, p17** | **Radiographers posted in X-ray / Radiology Nursing Staff** are listed. X-rays are described as done the day the patient reports; the paragraph separately describes appointment attendance/queue numbers for other investigations. | Arrival and acquisition remain different events. Do not turn the other-investigations queue wording into an explicit unique X-ray booking field or infer every request was completed that day. |
| **1.7, p17** | **Radiology Nursing Staff** call patient name/wait number and take the patient into the imaging area. | Workflow mention of a wait number; no shown register, generation rule or distinct patient/study identifier. Read with 1.6's scope qualification. |
| **1.8, p17** | **Junior Resident Radiology / Radiologist (Senior Resident/Faculty)**: ultrasound reporting/signing. | **Ultrasound-specific, excluded.** Not evidence of plain-X-ray authorisation. |
| **1.9, p17** | **Radiographer / Nursing staff / Radiology Senior Resident/Faculty**: other procedures' imaging and checking of film/scans before the patient leaves. | Acquisition/check stage described; no actual performed-study entry or acceptance signature supplied. Technical actions are not reproduced. |
| **1.10, p17** | **Radiographer / Radiology Senior Resident**: printed films display patient **name, age, sex and scan ID number**. | These are process-specified film particulars, not observed form boxes. No request-to-scan-ID generation/crosswalk rule. This row's MLC dispatch exception is outside scope. |
| **1.11, p17** | **Radiographer / Nursing staff** inform the patient when reports can be collected. | Availability communication, not a signed report, successful delivery or patient acknowledgement. No communication log or recipient authority specified here. |
| **1.12, p17** | **Radiographer/staff posted at counter 3** route X-ray films to the reporting room for **Radiology Resident/Faculty**; emergency/fracture-clinic films are excepted. | Internal film handoff for selected routine X-ray. No individual receiving signature/receipt specimen observed. |
| **1.13, p17** | **Radiology Senior & Junior Residents** report X-rays; reports kept in film folders. | Interpretation/report artifact associated with film folder. This row alone does not show signature/date/version fields or prove approval. No diagnostic content assessed. |
| **1.14, p17** | **Radiographer/staff posted at counter 3** collect film/report folders and dispatch to respective OPDs/wards. | Dispatch and destination class, not evidence the intended patient, ward, OPD clinician or attendant received/reviewed the correct version. |
| **1.15, p17** | **Radiographer** keeps printed CT/MRI films in a folder pending the report. | **CT/MRI-specific, excluded** from the selected X-ray route. The continuation on p18 cannot be imported wholesale. |

<a id="observed-particulars-versus-absent-specimens"></a>

## Observed particulars versus absent specimens

Only 1.10 explicitly lists film particulars on these two pages. Request signature/stamp, dated requisition, wait number/name, scan ID, film/report folders, posted pricing and dispatch destinations are **process observations**, not a combined blank. There is no demonstrated unique request number, appointment ID, study accession, digital image UID, report-version field, dispatch serial or recipient acknowledgement box in pp16–17.

The separate **§7 p19** prose requires requisition patient/OPD-ward and requesting-context information; it is not the missing Annexure 1. **§9 pp21–22** refers to an approved reporting format, also not an inspected current report blank. Patient identity checking in **SOP 1 p48** supplies context for checking the person against local identifiers; it does not equate a clinic reference, UHID/CR, queue number and scan ID. No identifier is declared universal or interchangeable.

Appointment/date communication, consent where applicable, study acquisition, image access and report release each need their own evidence. The [inventory's consent distinction](README.md#candidate-inventory) remains unresolved for exact routine-OPD records; no consent rule is invented from an appointment or signature on a request. Equipment licence/commissioning/readiness remains in the [existing equipment and setup boundary](README.md#reused-concepts-and-what-differs-from-laboratory-work), independent of any requested procedure.

<a id="signing-version-and-amendment-context"></a>

## Signing version and amendment context

Context comes from the **same RML manual**, not an assumed digital workflow:

- **§9 p21** describes approved report formats, Senior Resident signature/stamp, and separately identifies CT/MRI/special-procedure countersigning/computer records. Those modality-specific computer-upload provisions do not establish X-ray RIS/PACS, image-link access or a typist stage.
- **§10 pp21–22** independently states report dating/signing and OPD Senior Resident/Faculty sign-off and dispatch within 48 hours. This is the source's general OPD wording, beyond the pp16–17 table; current local X-ray implementation and exceptions still require evidence. No assertion that a signature cell was visually inspected on a report blank.
- **p57 Report Generation** visually separates a non-emergency X-ray reporting/dispatch panel from CT/MRI's typing/computer flow. The broader “all reports” phrase at **1.18 p18** is retained as context within that continuation, not used alone to import every adjacent CT/MRI step.
- **§21 pp33–34** attributes reporting-error correction to concerned radiographers/reporting doctor, includes soft-copy correction, patient availability with a caution about the previous report, and referring-physician communication where feasible/required. Doctor entries, junior-resident completion/signing and nursing/technical register custody are distinct tasks; the Senior Resident ensures corrected-report availability.
- **p73 recall flow** shows clinician-noted error returning for radiologist recheck, a typographic correction branch producing a new report/corrected backup and clinician communication, and a distinct additional-findings/addendum branch. Amended-report register entries follow. The USG branch is not a routine-X-ray instruction. A wrong patient/reference is not automatically proved to be a typing error, and a correction notice is not recipient receipt or later clinical review.

No real signed report, amendment, dispatch register entry, retained original or acknowledged receipt was accessed. Names/version tokens in the fiction below are illustrative; no printed “v1/v2” fields are claimed.

<a id="outside-centre-comparison-without-borrowed-process"></a>

## Outside centre comparison without borrowed process

[Mahajan Defence Colony's own page](https://www.mahajanimaging.com/location/defence-colony) lists digital X-ray and links a report portal. Its [network X-ray listing](https://www.mahajanimaging.com/detail/x-ray-right-forearm-ap-lateral) gives a qualified working-hour report estimate. The [public MIS landing](https://mis.mahajanimaging.net/Mahajan/Design/Online_Lab/Default1.aspx) shows a Radiology heading and Online Lab Report mobile/OTP prompts. These remain public service/access statements, not an authenticated X-ray report or image.

No actual external requisition/intake blank, accepted appointment record, signed consent/report, study identifier, authorised recipient/proxy procedure, failed-delivery path, correction policy or clinic-to-centre contract is obtained. The generic booking link previously inspected was blood-test/home-collection material; it cannot fill this imaging request gap. No inference that the report portal receives imaging requests, supplies images or delivers to the referring clinician. RML's counters, roles, 48-hour dispatch wording and amendment procedure do not fill those gaps. No RML–Mahajan patient exchange is established.

<a id="responsibility-privacy-and-access"></a>

## Responsibility privacy and access

The step table supports specified tasks and record movements, not a full access matrix. Requesting consultant, radiographer, reporting resident/faculty, counter staff and receiving OPD/ward are different roles. The cashier's payment step does not establish authority to see full images/reports. Film particulars and public calling of a name are documented practices, not evidence of consent to disclosure or permission for broader access.

The report landing's Mobile/OTP prompts show an access mechanism only. They do not establish whose mobile, proxy authority, clinical relationship, which records are visible, download logs, retention or who can amend. No login/OTP request or real record access performed. RML's soft-copy correction requirement is not permission to upload report contents or signatures to an AI service. [Existing record authority/custody/hold home](../../../platform/records/entities/release-authority-custody-and-hold.md) supplies distinctions, not a newly inferred hospital disclosure policy.

<a id="the-two-existing-fictional-cases-followed"></a>

## The two existing fictional cases followed

The [inventory cases](README.md#ordinary-fictional-order) remain the source of the invented references. They concern fictional centre C; the RML comparison is documentary correspondence, not an assertion C follows RML's SOP.

| Stage | FIC-IMG-01 ordinary order | Supported RML comparison and remaining limit |
|---|---|---|
| Request/person | Clinic patient **CL-P01**, request **CL-R01**; centre patient **C-P77**. | 1.1 request issue and SOP 1 person check are distinct. Fiction assumes authorised verification; no actual crosswalk or blank proves it. |
| Appointment/acquisition | **C-A04** arrival/appointment note; acquired study **C-S09**. | 1.4/1.6 separate dating/attendance and imaging; 1.10 has scan ID. C-A04 is not a field proved in RML's table. |
| Interpretation/approval | Fictional interpreting doctor approves **C-S09 / version 1**, with corresponding image artifact. | 1.12–1.13 reporting/folder and §9–10 sign-off context; no clinical result, image contents or universal version code invented. |
| Dispatch/receipt/review | Fiction assumes delivery, separate clinic acknowledgement and later clinician review note. | 1.14 supports dispatch only. Those fictional extra records are necessary to demonstrate later stages, not records obtained from RML or the centre. Image delivery needs separate evidence even if report receipt exists. |

**FIC-IMG-02** still expects **CL-R02 → C-S10** but receives a document/link bearing **C-S11** with the patient-linking reference missing. The expected report is pending. Similar names, an appointment, payment or an accessible link cannot establish the association or prove nonperformance.

| Follow-up | Documented route / illustrative action | Resolution boundary |
|---|---|---|
| Record the mismatch | Fictional clinic administrative owner preserves references/versions under its approved restricted-access process; requesting clinician and centre's authorised record owner verify the association. | This assigned local owner/process is illustrative. No centre procedure or permission to amend is established. No report is relabelled and no patient records merged. |
| Compare a correction route | RML §21/p73 supports radiologist/reporting-staff recheck and attributed amendment/communication. | A missing/wrong reference is **not** enough to select the typographic branch. RML's published patient/attendant return route is not an approved disclosure/transport route for another person's report at C. Local secure handling and ownership must be established. |
| Conditional documented-pattern outcome | Only **if** authorised verification establishes a clerical report-reference error for the correct existing study, an illustrative amended **C-S10 / version 2** could have correction authority, retained prior-version association, corrected backup, communication and amendment-register evidence. | This follows the administrative pattern, not an actual completed amendment or an instruction to change a study ID. If C-S11 belongs to another patient/study, that conditional outcome does not apply. No repeat imaging, interpretation or additional-findings decision is proposed. |
| Check completion separately | Seek attributable correct-version delivery and intended-recipient acknowledgement; any subsequent clinician review has its own evidence. | “Clinician informed” or corrected report made available does not prove receipt/review. C's actual correction procedure and records remain absent. |
| Current research outcome | **Reference unresolved; expected report pending; correct delivery/receipt/review unverified.** | Neither delay alone nor a mismatched incoming report proves C-S10 was never acquired. Source dispatch targets are not a substitute for event evidence or a national SLA. |

The fiction therefore reaches a **documented correction pattern plus an open local resolution question**, not a manufactured successful outcome. No wrong-reference content is interpreted or disclosed to a real party.

<a id="baseline-and-one-human-reviewed-ai-paperwork-hypothesis"></a>

## Baseline and one human-reviewed AI paperwork hypothesis

**Ordinary baseline:** source-aware checklist and structured transfer/register review. Compare exact issuer-scoped patient/request/study references, site/modality label, document/version/date, signatory status, expected image/report artifacts and specified destination against attributable originals. Preserve missing values as unknown; do not join on name or a common date. Keep a pending-work owner and separate dispatch, delivery, acknowledgement and clinical-review entries where the local accepted records support them. Deterministic missing-reference/unequal-reference/duplicate-version checks or an existing worklist may be sufficient. No new software is implemented.

**One untested hypothesis:** an authorised staff-reviewed reader of minimal administrative paperwork could draft a page-cited list of recorded references, stage evidence and apparent mismatch/missing items, or a draft pending-report summary. It must abstain where illegible/ambiguous and label unknown source expectations. It may not interpret images/findings, choose a procedure, decide consent or urgency, infer performance from booking/payment, assert licence validity, classify a wrong-patient report as a typo, amend a report or close receipt/review.

Use synthetic administrative extracts first. Any future real evaluation needs separately established input/use/processing authority, access and retention; no permission is supplied here. Avoid image pixels, findings/history, unnecessary identity/contact/signature data and unapproved external uploads. A responsible human checks each extracted reference, version, source page and claimed missing item against originals and the actual local requirement before any use or communication. No AI trial or outbound draft was produced.

Proposed evaluation compares the same document-pair/case denominator against the manual checklist/structured baseline: missing true mismatches, false alarms, wrong-person/study/version joins, unreadable references guessed, CT/MRI steps wrongly assigned to X-ray, invented receipt/review, and **total reviewer checking/correction time plus processing/support cost**. Include absent versus illegible fields, C-S10/C-S11, appointment versus scan IDs, unsigned versus approved reports and a later amendment without acknowledgement. Clinical interpretation quality is outside this assessment. Accuracy, workload benefit, local language/handwriting performance, payer and demand remain unmeasured.

<a id="first-imaging-tranche-closeout"></a>

## First imaging tranche closeout

**Closed and accepted at public-document/process and selected-page visual evidence level.** Covered: accepted routine-X-ray inventory; pp16–17 exact step/actor trace and observed-record limits; separately scoped signing/amendment context; thinner external-centre service/access evidence; the two original fictional cases and unresolved correction/receipt questions; baseline plus one untested AI paperwork hypothesis. The actual intake/request and report blanks remain absent. No actual clinic/centre linkage, patient match, acquisition, signed approval, receipt, review or correction completion is certified.

Current local issue/forms, accepted appointment/consent path, staff permissions, device licence/commissioning/readiness, image access, report versioning, current turnaround, secure proxy/recipient process and real error/closure evidence remain in [follow-up questions](staff-questions.md#outpatient-trace-and-first-imaging-closeout). Published workflow is not verified execution or product demand. No care advice, patient data, contacts, imaging actions, code, commits or pushes.

<a id="recommended-next-domain-ot-scheduling-and-cssd-instrument-handoffs"></a>

## Recommended next domain OT scheduling and CSSD instrument handoffs

Recommend **operation theatre scheduling and CSSD/instrument handoffs, candidate inventory first**. This fills an original-scope gap adjacent to the existing admission, equipment, workforce and procurement studies. Treat it as **two related administrative chains**: proposed/confirmed/rescheduled or cancelled OT list with accountable parties; and requested instrument set/consignment → CSSD receipt/recorded release → OT recipient/return and discrepancy. A schedule is not a performed operation; a set label, issue entry or equipment-service signature is not proof of accepted clinical readiness, sterility or actual use.

If selected next, seek one named Indian hospital's published scheduling/list-change and instrument receipt/issue/return records, with source purpose/applicability, separate person/operation/set references, signatories, acceptance and missing-set/cancellation ownership. Begin with candidates; no actual surgery/CSSD procedure or technical decontamination/sterilisation method is proposed or researched here. Link [IPD admission](../../hospital-care/admission/README.md), [equipment acceptance](../../support-operations/equipment/README.md), [workforce roles](../../support-operations/workforce/README.md) and [procurement/stock](../../support-operations/procurement/README.md) without treating them as OT/CSSD execution evidence.

This has greater immediate coverage breadth than another report-delivery study; complaints remains distinct from the studied safety incident process, and optional recruitment/website services still lack buyer/value evidence. This is a next-research recommendation, not authorisation to start it or a ranked product/service opportunity.

<a id="validation-and-evidence-walks"></a>

## Validation and evidence walks

All **113 Markdown files and 2,165 local links** checked: no missing local file, heading or retained anchor. Visually verified every pp16–17 step/actor row and the contextual signing/amendment pages cited above. Reviewed entry/index → scoped imaging home → exact process table → source-method/original pointer, plus opportunity index → baseline/AI assessment → human/processing boundary. Reciprocal lab request/report links preserve lab-versus-imaging scope.

The original two fictional case references remain unchanged; C-S10/C-S11 stays unresolved unless authorised evidence proves the conditional correction premise. Approval, dispatch, image/report delivery, recipient receipt and later review remain separate. No source field or successful stage was invented to close a gap. Checks cover documentary consistency/navigation, not current hospital operation, actual permissions or AI performance.
