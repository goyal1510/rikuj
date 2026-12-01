# Laboratory

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="diagnostic-laboratory-request-and-intake"></a>

# Diagnostic laboratory request and intake

Entity synthesis: [Specimen/sample and rejection](entities/specimen-and-rejection.md); [entity index](../../catalogue.md#second-entity-group).

Research navigation: [Lab request](entities/lab-request.md) and [lab report](entities/lab-report.md) homes link their observed fields, source/version and separate specimen/delivery boundaries. [Entity index](../../catalogue.md) · [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md).

This area follows laboratory documentary evidence from an issued outpatient request through sample receipt/disposition and report/version/recipient boundaries. The saved [request trace](field-trace.md), [sample handoff](sample-handoff.md) and [report release](report-release.md) remain distinct owners; no public artifact connects one actual request end to end. The [OPD source comparison](../../clinical-care/consultation/field-trace.md) keeps advice, issue and receipt separate.

<a id="settings-and-evidence"></a>

## Settings and evidence

- **VMMC and Safdarjung Hospital (SJH), New Delhi, in-house public hospital.** The saved hospital-page observations place the Clinical Biochemistry Lab in the main OPD building and name the Central Collection Centre serving OPD and wards for several departments, including Biochemistry. The hospital's 2020 manual describes request forms in §8 (printed p. 9) and checks and escalation at sample reception in §6 (pp. 6–8). Annexure B includes a blank biochemistry requisition (p. 61). The manual's §21 specifies one-year validity. Use it as dated evidence of the form and responsibilities described then. Those published service/location assertions do not revalidate the dated manual. Current form, permissions and request-only intake procedure remain open. [SJH Biochemistry](https://vmmc-sjh.mohfw.gov.in/biochemistry), [SJH Pathology, Central Collection Centre](https://vmmc-sjh.mohfw.gov.in/pathology), [SJH Primary Sample Collection & Handling Manual](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Primary%20sample%20collection%20%26%20Handling%20Manual.pdf)
- **NHM Rajasthan Free Diagnostics Initiative, contracted hub-and-spoke arrangement.** The 7 December 2022 tender, Annexure S §§A–B and D(a)–(b) (printed pp. 77–79), describes eligible government-facility prescriptions, a requisition with listed tests, information completed at intake and an external operator working through facilities and hubs. A 5 August 2025 exchange filing by Krsnaa Diagnostics reports that it and consortium partner Telecommunications Consultants India Ltd. signed the agreement with NHM Rajasthan. The tender describes the intended process. The filing establishes the reported agreement. Neither shows the current intake screen, exact permissions, a completed handoff or which points use the proposed procedure. Site-specific rollout and handling of a disputed request remain open. [Rajasthan NHM RFP, Annexure S](https://rajswasthya.rajasthan.gov.in/admin/upload/tender_file/2021-25/331%20dt%2007.12.2022%20RFP.pdf), [Krsnaa Diagnostics exchange filing, public copy, p. 1 and Annexure I](https://bsmedia.business-standard.com/_media/bs/data/announcements/bse/05082025/15e5d30d-6137-4b32-94f7-21f94b343ca8.pdf)
- **Deen Dayal Upadhyay Hospital (DDU), Hari Nagar, Government of NCT of Delhi.** Its Pathology and Laboratory Medicine page gives a requisition checklist, separate routine OPD registration and collection windows, and routing by laboratory section. It names **CR no.** and the doctor's name in its checklist. This is a secondary in-house comparison. It does not show the form or explain how the listed ward and bed information applies to routine OPD. [DDU Pathology, List of Investigation](https://dduh.delhi.gov.in/en/dduh/pathology)

The [Jaipur clinic-run and separately operated lab scenarios](../../organisation/facilities/workflows.md#adding-diagnostic-testing) are fictional setup examples. They raise the question of who operates each service at a shared address. The Rajasthan scheme is evidence of a contracted arrangement and gives no intake rule for those clinics or for private walk-ins to a standalone lab.

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-only laboratory checkpoint,18November2026 — accepted at source-purpose/version learning-navigation scope.** Acceptance establishes no actual accepted specimen, performed/correct test, issued amended version, received notice or clinical review. This is a source-scoped learning/navigation inventory, not an ideal workflow, field dictionary or complete case. Full tables stay in the exact linked owners. Printed labels describe what a blank/software example can carry; process/contract expectations and research observations/accounts are different evidence. No searches/downloads/new family, current source/permission/adoption check or new patient/correction example.

| Retained concept and plain meaning | Exact observed field/mapping/version owner | Supported relationship and important missing join |
|---|---|---|
| Requesting/referring organisation and doctor versus receiving operator/intake role | [SJH requisition fields](field-trace.md#request-fields-in-visual-order), [source-specific responsibilities](sample-handoff.md#settings-and-responsibilities), [report roles](report-release.md#new-roles-and-records) | OPD/WARD and ordering-doctor stamp/signature have a different purpose from receiving staff, reporting faculty, verifier or signatory. Contracting organisation, technical head, collector and clinical authority need their own evidence. No current delegation or issuer/recipient equivalence inferred from a name/title/signature. |
| Patient and issuer-scoped references versus request/sample/report association | [Request-to-intake mapping](field-trace.md#what-can-cross-from-the-opd-note-to-intake), [sample references](sample-handoff.md#identifiers-sites-and-timing), [patient home](../../patient-access/registration/entities/patient.md) | MRD No., DDU's prose CR no., sending reference, lab enrolment/work reference and ICMR UID/OPD labels remain separately scoped. Same digits/name or a payment reference do not establish identity, accepted order or sample. No combined sender/receiver identifier or universal accession rule. |
| Issued request/requisition and requested investigations versus advice/context | [Requisition field table](field-trace.md#request-fields-in-visual-order), [information by source](field-trace.md#required-information-by-source), [lab-request home](entities/lab-request.md) | Investigations-required and provisional-context prompts have different purposes. Historical SJH form shows request/doctor attestation space, no labelled sending-order reference. Note advice, issued content, request receipt, clarification and accepted work are unjoined; printed markings do not define requiredness across settings. |
| Physical specimen/sample versus identifying label and collection particulars | [Sample identity/movement](entities/specimen-and-rejection.md#specimen-identity-and-movement), [references/sites/times](sample-handoff.md#identifiers-sites-and-timing) | Material, specimen-type prompt, label/barcode, collection entry and requisition are related but different. Source-supported collector/site/timing/context stays attributed to dated procedure/specification, not inspected universal collection fields. No container/aliquot cardinality, unique-barcode or one-request/one-sample rule inferred. |
| Dispatch grouping, collection point, transport and receiving laboratory | [Source-specific handoff roles](sample-handoff.md#settings-and-responsibilities), [identifier/site/timing mapping](sample-handoff.md#identifiers-sites-and-timing) | Rajasthan contract specification describes batch sheet/dispatch recording; SJH describes in-house roles. Originating unit, collection point, sender, courier and processing lab may differ. A dispatch entry or courier arrival is not reconciled sample receipt/acceptance; no populated manifest or actual custody chain obtained. |
| Receipt and acceptance/rejection: arrival and a separately attributed disposition | [ICMR rejection blank](sample-handoff.md#icmr-specimen-rejection-record-in-form-order), [sample/rejection owner](entities/specimen-and-rejection.md) | UID No., specimen type, reason/remarks and signatory/date are national blank labels, not proof of a decision, its clinical fitness or current local authority. Blank has no dedicated request/accession/receipt-time/replacement fields. No clinical acceptance/rejection criteria or handling advice reproduced. |
| Rejection notice, clarification and subsequent/recollection work | [Rejection notification/replacement limits](entities/specimen-and-rejection.md#rejection-record-and-notification), [source scope](sample-handoff.md#settings-and-responsibilities) | Recorded rejection, notice sent, authorised recipient receipt and accepted next work differ. Historical SJH fresh-case wording does not establish today's order/accession convention. No actual replacement collection, original/replacement association, corrected identity, notice acknowledgement or accepted responsible party. No recollection recommendation. |
| Requested investigation/test, testing and recorded result versus performed/correct test | [Report result prompts](report-release.md#icmr-reporting-form-in-visual-order), [lab-report home](entities/lab-report.md) | Test Name, result/method/reference/interpretation headings are source prompts; SJH's dated grid separately labels Result and Unit. No actual clinical value/range, performed testing, measurement correctness or patient/request/specimen/result association follows from headings or timestamps. Imaging process particulars are a separate boundary, not these lab form fields. |
| Report signatory, authorisation, issued version and amendment history | [Verification/amendment mapping](report-release.md#verification-release-and-delivery-evidence), [report fields](report-release.md#icmr-reporting-form-in-visual-order) | ICMR guidance describes authorised signing/amendment; its blank has no dedicated report-version/release-history box. Typed text/signature/date does not identify every tester/verifier or establish current authority, issued status, correct result or corrected-copy redistribution. No local version/permission model imposed. |
| Dispatch, delivery/pickup, access, authorised receipt and later review | [Delivery/receipt distinctions](report-release.md#verification-release-and-delivery-evidence), [recipient handoff home](entities/lab-report.md#related-entities-and-cross-area-handoff) | Report destination/referrer/patient/clinical recipient need not coincide. Public in-house dispatch and contract delivery routes are expectations, not one actual sent/received version. Upload/SMS/email/print/collection assertions do not prove authorised person receipt, clinical review or accepted pending work. No signature-only acknowledgement or universal review status. |
| Collection-centre ownership/management/recognition versus testing/reporting/financial parties | [NABL/commercial source limits](independent-collection-centre-candidates.md#main-family-one-commercial-comparator-and-inspection), [relationships](independent-collection-centre-candidates.md#operating-relationships-and-source-supported-duties), [template versus mentioned records](independent-collection-centre-candidates.md#actual-template-labels-versus-procedure-mentioned-records) | NABL112B guidance, NABL111 recognition templates and separate CPathlabs marketing claims differ from an executed agreement/current recognition, operating permission, technical-head/signatory/clinical authority or actual staff assignment. Centre ID/name/address template is no patient-sample operating form. Fee creditor/collector/settlement responsibility remains unverified; no universal franchise or laboratory ownership structure. |
| Measured burden and completion versus procedure/template or staff/caregiver account | [Laboratory empirical owners](measured-laboratory-evidence.md), [RD Gardi methods/endpoints/accounts](caregiver-diagnostic-completion-and-return-study.md) | Submitted/rejected sample counts, indicator entries, evaluable investigation records, requested tests, patient returns and interviews have different units/windows. Neither rejection nor validation measures linked recollection/receipt/review. Observed endpoints, author interpretation and caregiver/staff accounts remain separate; no current local burden, causal benefit, clinical harm or cost/AI value inferred. |

<a id="what-this-checkpoint-adds-and-material-remaining-relationships"></a>

### What this checkpoint adds and material remaining relationships

The [two saved routes](field-trace.md#saved-laboratory-request-sample-and-report-recipient-navigation-check-18-november-2026) now connect plain concepts to exact field/procedure/version owners and identify where evidence stops. SJH historical form, ICMR national blanks/guidance, DDU page assertions, Rajasthan contract/filing, NABL guidance/recognition, independent commercial claims and empirical studies retain their source/date/purpose. JITM remains a provisional parsed-text/access-limited artifact; the accepted bounded outcome did not obtain a visually verified operating blank. No JITM/exhausted-family retry, copied full field tables or fabricated patient/association.

Three missing relationships are most material: **issued request and correct person → identified physical sample and attributable receiving disposition; disposition/exception → received communication and accepted subsequent-work owner; and correct test/report/version → authorised issue/amendment, actual intended recipient and later review.** Original/corrected references and role authority/history cannot be supplied by a label, matching name, timestamp, recognition certificate or contract expectation. No aliquots/count rules, order states, data types/keys/requiredness, permission matrix, ERD/schema/dictionary or ideal workflow proposed.

A specifically identified public operating artifact might clarify intended fields/authority, but no future online hunt or query payload is proposed here. Actual source association, receiving decisions, notification/exception responsibility and report-version receipt/review require later specifically authorised local attributable evidence; no private access or outreach initiated. Ordinary source attribution, correct association/version, authorised human verification/communication and attributable receiver precede AI. All37 hypotheses remain untested, no new idea forced.

**Earlier question — parked for later specifically authorised local attributable evidence:** for a rejected laboratory specimen, what source-linked record shows which authorised recipient acknowledged the notice and who accepted responsibility for any subsequent work? Later evidence question only, no patient record access, handling/recollection instruction, new search or chosen workflow. Stop for review.

<a id="two-fictional-intake-cases"></a>

## Two fictional intake cases

**Ordinary in-house request.** After an OPD consultation, a doctor issues a dated biochemistry requisition identifying the patient in the hospital's records, the sending OPD and one requested test. The patient presents it at a hospital counter during the intake window. In this example the desk reads the request and confirms it can proceed. The form is evidence of issue. What would prove receipt and acceptance in a real visit is a desk entry or other acknowledgement for this request. The scenario stops before any sample exists.

**Outside request with an unclear reference.** In a fictional contracted route, a patient presents a government-facility requisition. It carries a registration number without a clear issuing site, and the lab finds a similar number in its own enrolment records. The test is legible. The desk can acknowledge presentation while the patient association stays unresolved. Matching digits or a charge receipt would not establish identity or authorisation to test. The questions are who can contact the originating unit, what evidence confirms the issuer and patient, who may correct or reissue the requisition, and who tells the patient or treating team that intake is pending or cannot proceed. The sources give no cross-organisation decision or escalation policy for this example.

<a id="review-and-first-form-to-trace"></a>

## Review and first form to trace

Review the separation between an actionable issued request and advice, patient numbers and laboratory references, and arrival at the desk, intake acceptance and later sample receipt. Confirm who can resolve a discrepancy at the sending and receiving ends before treating an outside handoff as understood.

The accepted inventory is followed by the [Safdarjung biochemistry requisition field trace](field-trace.md). The dated blank gives the form markings. Current use of the form, the issue-to-intake record and clarification authority remain open.

See the [source register](../../../research/sources.md#diagnostic-laboratory-intake-evidence), [staff questions](../../../research/deferred-field-validation.md#laboratory-request-and-intake) and [research tracker](../../../research/history/research-log.md#next-research-step).

<a id="first-laboratory-tranche"></a>

## First laboratory tranche

| Step | What the evidence establishes | What remains open |
|---|---|---|
| [Request and intake](field-trace.md) | Safdarjung's dated blank shows what the ordering unit is asked to supply. DDU gives a separate checklist. The Rajasthan tender describes the intended enrolment and receiving route. | What proves receipt and acceptance at the current desk, which identifiers cross between organisations, and who can resolve an unmatchable request. |
| [Sample collection and handoff](sample-handoff.md) | The dated Safdarjung procedure and Rajasthan specifications distinguish labels, collection or dispatch, and the receiving decision. ICMR supplies a blank rejection record. | Who can resolve a mismatch, how a replacement sample is linked, and whether a new order or accession is needed under current local practice. |
| [Report verification and delivery](report-release.md) | ICMR's blank report and guidance distinguish result content, attestation and amendment. Safdarjung describes an OPD dispatch route for routine pathology reports. Rajasthan specifies multiple delivery routes and measures electronic receipt at the facility separately from verification. | What identifies the issued version, who can release or amend it, and what proves the patient or treating team received or could access that version. Acknowledgement and clinical review need their own evidence. |

The three steps are supported by documents at different evidence levels. A linked, authorised local example is still needed to connect the original order, a specific accepted sample and the released report version. None of the public artifacts follows one real request end to end.

<a id="next-area"></a>

## Next area

**Historical ordering, not current next work:** the [outpatient pharmacy dispensing inventory](../../pharmacy/dispensing/README.md) starts with one issued OPD prescription. Follow its receipt, any clarification with the prescribing doctor, and evidence of what was actually dispensed to the patient. This follows the medication instruction already identified in the [OPD consultation trace](../../clinical-care/consultation/field-trace.md#clinical-entries-in-form-order) and tests how the prescription, stock availability and dispensing record meet at a different department. Start with one documented hospital OPD pharmacy. Compare an outside pharmacy later if there is primary evidence. Leave procurement, claims and subsequent clinical review for separate work.

The [nursing shift handover inventory](../../hospital-care/nursing/README.md#pending-laboratory-report-and-a-disputed-status) carries the distinction between report release, receipt and review into a fictional shift-change discrepancy.

<a id="source-version-refresh-checkpoint"></a>

## Source version refresh checkpoint

[18 November 2026 targeted refresh](field-trace.md#targeted-source-version-refresh-18-november-2026) confirms the 2020 sample manual is in the hospital archive and its printed one-year validity remains elapsed. No specific successor/current acceptance established; historical fields/roles retained, current operation remains a staff question.

<a id="observed-errors-rejection-and-turnaround"></a>

## Observed errors, rejection and turnaround

The [first laboratory impact comparison](measured-laboratory-evidence.md) adds denominated rejection/training, indicator-audit and requisition-to-validation studies. Units, source periods and counter-results remain separate: rejection is not a verified redraw, indicator entries are not unique affected patients, and validation is not receipt/review. No referred-versus-in-house effect or cost/AI benefit established. [Bounded follow-up](measured-laboratory-evidence.md#existing-controls-homes-and-bounded-follow-up); no duplicate entity or additional blank trace.

<a id="independent-collection-centre-operating-relationships"></a>

## Independent collection-centre operating relationships

[Candidate inventory](independent-collection-centre-candidates.md) adds NABL112B operating guidance/NABL111 recognition templates and one separate CPathlabs commercial comparator. Ownership/management/employment, sample acceptance/report responsibility and charging/settlement remain distinct; no universal franchise model or local adoption inferred. Inventory and bounded five-search operating-artifact outcome accepted at their source/recognition/commercial/parsed-text/access limits. JITM remains provisional without visual/provenance verification; no retry or detailed trace.

<a id="caregiver-diagnostic-completion-and-recorded-return-study"></a>

## Caregiver diagnostic completion and recorded return study

[One accepted bounded RD Gardi original-study review](caregiver-diagnostic-completion-and-return-study.md) owns2018 charitable paediatric-OPD methods, structured completion/recorded-return versus caregiver accounts and interpretation, units/window/count holds and unavailable S2. No current general private/rural model, authorised review/accepted-next-work or full-day chain inferred. Accepted at bounded original-study scope; historical wage/price descriptions retained with source limits. No further study/S2 hunt/scenario; no other paper/S1/S3.
