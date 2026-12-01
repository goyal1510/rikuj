# Field trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="opd-consultation-and-clinical-capture-fields-and-mappings"></a>

# OPD consultation and clinical capture fields and mappings

<a id="opd-consultation-and-clinical-capture-working-field-inventory"></a>

## OPD consultation and clinical capture working field inventory

**23 November 2026 — area3, prepared from saved research.** These are grouped information concepts for the common OPD flow. **S** = field concept observed in a scoped source; **D** = described process/role without an inspected complete layout; **C** = proposed information needed to explain the common work, not an observed field. Original field wording, source version and applicability remain in the traces below. Mixed labels identify the boundary rather than promoting a broad heading into a detailed form.

This inventory records what clinicians document. It supplies no diagnosis, treatment, dosage, clinical threshold, triage, procedure, code-set or legal recommendation. Maintaining functions are working descriptions, not final permissions. Reuse patient/site/team/context from areas1/2; do not require every field at every consultation or create a fresh patient for each note. No keys, types, mandatory flags, status enums, schema, app design or implementation.

<a id="consultation-context-and-contributors"></a>

### Consultation context and contributors

[Header fields](#header-in-form-order), [RML role/sequence descriptions](#rml-pmr-roles-sequence-and-limits) and [area2 handoff context](../../patient-access/registration/entities/request-arrival-and-handoff.md#working-patient-access-relationships). Registration, arrival and clinical activity differ.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Patient and source-registration context | Know whom this clinical activity concerns | Receiving clinical team | S/C; combined OPD/UHID prompt observed, explicit associations candidate |
| Administrative attendance or booking association | Relate today’s clinical work to relevant intake | Receiving team / coordination | C; no universal consultation identifier or one-to-one linkage |
| Facility site department and care setting | Identify where and in which context work occurs | Clinical team / administration | S/C; source facility/district observed, further associations candidate |
| Actual consulting doctor and contributing team | Distinguish actual clinicians from a booking preference | Clinical team | S/D; consulting-doctor prompt and roles described |
| Recorder performer and supervising context | Distinguish who enters observes reviews or supervises | Clinical team | C; not an authorship/approval permission matrix |
| Initial follow-up or review context | Understand the purpose of this clinical contact | Clinical team | D/C; RML initial/follow-up descriptions, no final classification |
| Clinical activity and documentation times | Distinguish when work occurred from when it was recorded | Clinical team | C; source reporting/referral/signature dates not universal start/end times |
| Unresolved identity or handoff limitations | Keep clinically relevant intake uncertainty visible | Receiving team / reception | C; not a clinical triage rule or mandatory care block |

<a id="complaints-history-and-source-attribution"></a>

### Complaints history and source attribution

[Clinical headings](#clinical-entries-in-form-order) supply broad narrative spaces. Detailed structured history elements remain candidates, not a prescribed clinical interview.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Chief or presenting complaint | Record the issue presented for this contact | Patient / helper / clinician | S; source complaint heading |
| History of present illness narrative | Record the elicited current history | Clinician / contributing recorder | S; not copied uncritically from booking message |
| Onset duration or course context when recorded | Understand the clinician-recorded temporal account | Patient / helper / clinician | C; no mandatory symptom questionnaire |
| Relevant past history | Retain relevant earlier clinical context | Patient / clinician / source record | S; source past-history heading |
| Relevant family history | Record pertinent family context | Patient / helper / clinician | S; not household-wide record sharing |
| Relevant personal or social context | Retain context needed for the clinical purpose | Patient / clinician | S/C; occupation prompt observed, wider history detail candidate |
| Information source and informant | Distinguish patient account helper account and prior record | Clinical team | C; reported content is not an observed finding |
| Prior-document source date and review association | Keep older information with its actual source context | Clinical team | C; brought/received document does not establish review |
| Uncertainty limitation or conflicting history | Make relevant incomplete/conflicting information understandable | Clinical team | C; not a fixed certainty score or required narrative |

<a id="current-medicine-and-allergy-review"></a>

### Current medicine and allergy review

These common clinical-capture candidates are C: the selected OPD sheet does not expose dedicated allergy or current-medication fields. [Prescription/supply boundaries](../../pharmacy/dispensing/entities/prescription-and-dispensing.md) remain separate.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Reported current or recent medicines | Distinguish reported use from today’s new instructions | Patient / helper / clinician | C; old prescription or pharmacy issue does not prove current use |
| Medicine-history source and timing | Identify what record/person supports the review | Clinical team | C; no automatic reconciliation from a prior prescription |
| Allergy review state and source context | Distinguish a recorded finding from unknown/unreviewed information | Patient / clinician | C; absent entry is not a negative history |
| Reported substance or exposure context | Identify what an allergy/reaction entry concerns | Patient / clinician | C; no selected allergy terminology or required list |
| Reported reaction and relevant detail | Retain clinician-recorded description without interpretation rules | Patient / clinician | C; no severity threshold or drug advice |
| Reviewer date and resulting clarification | Attribute a review or later clarification | Clinical team | C; review may lead to separately recorded clinical decisions |
| Changes to the relevant ongoing summary | Explain current versus historical reviewed information | Clinical team | C; no automatic overwrite or universal longitudinal-master design |

<a id="measurements-examination-and-observations"></a>

### Measurements examination and observations

[Physical Examination / Body Vital Signs / Systemic Body Review](#clinical-entries-in-form-order) are observed broad headings. The selected sheet is not a traced per-vital numerical form.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Examination narrative | Document the examination as recorded | Examining clinician / recorder | S; source physical-examination space |
| Body/system review narrative | Document the relevant recorded review | Clinical team | S; source systemic-review heading |
| Observation or measurement type | Identify what was recorded | Measuring/observing function | C; no mandatory vital-sign set |
| Recorded value and unit | Preserve a measurement’s meaning | Measuring/recording function | C; no normal range threshold or calculated interpretation |
| Observed or measured time | Distinguish today’s measurement from earlier findings | Measuring/recording function | C; not inferred from note-signing time |
| Performer and recording source | Distinguish who observed versus entered the information | Clinical team | C; no automatic clinician attestation |
| Method or relevant qualifier when supplied | Preserve meaningful measurement context | Clinical team | C; no technique or care instructions |
| Reported imported or directly observed context | Avoid relabelling an old/source finding as current measurement | Clinical team | C; source date and present review may differ |
| Clinician review and recorded interpretation association | Connect observations to the relevant assessment | Clinical team | C; interpretation is not automatically generated |

<a id="assessment-problems-and-diagnoses"></a>

### Assessment problems and diagnoses

[Provisional and final diagnosis headings](#clinical-entries-in-form-order) and RML follow-up changes are scoped evidence; they do not require a final diagnosis at every contact.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Assessment or problem narrative | Record the clinician’s assessment context | Consulting clinician | S/C; diagnosis headings observed, broader problem narrative candidate |
| Provisional diagnosis as recorded | Preserve the explicitly provisional assessment | Consulting clinician | S; not automatically promoted by a result |
| Final diagnosis as recorded where applicable | Retain an applicable documented final assessment | Consulting clinician | S; both diagnosis fields are not universally required |
| Assessment certainty stage or change context | Explain how the assessment is qualified or changes | Consulting clinician | C; no fixed certainty/status taxonomy |
| Supporting finding result or prior-assessment association | Connect the assessment to reviewed evidence | Consulting clinician | C; a report alone does not change the diagnosis |
| Author clinical date and review context | Attribute the assessment or update | Clinical team | C; different from source-report issue time |
| Optional classification code and system context | Retain a code only where relevant and selected later | Clinical/coding function | C; coding is optional here; no system or automatic assignment selected |

<a id="care-plan-and-prescribed-medicine-instructions"></a>

### Care plan and prescribed medicine instructions

[Rx and Advice](#clinical-entries-in-form-order) is a broad observed space; [dispensing procedure](../../pharmacy/dispensing/dispensing-trace.md#esic-procedure-in-published-order) describes separate downstream work. Structured prescribed-line detail below is candidate information.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Treatment plan or advice narrative | Record the clinician’s intended plan | Consulting clinician | S/D; broad advice and treatment documentation |
| Prescription or intended instruction context | Distinguish a proposed medicine instruction from issue/supply | Prescribing clinician | D/C; no universal separate prescription document |
| Medicine or product description | Identify the intended prescribed item | Prescribing clinician | C; no product registry or clinical selection rule |
| Strength or formulation context | Retain the prescribed description where used | Prescribing clinician | C; no mandatory structure or medicine recommendation |
| Dose and unit as prescribed | Record an instruction without recommending a value | Prescribing clinician | C; no dosage guidance or calculated dose |
| Route frequency and duration as prescribed | Retain clinician-authored instruction detail | Prescribing clinician | C; no regimen or coded frequency list |
| Intended quantity or dispensing instruction | Distinguish prescribed amount from actual supply | Prescribing clinician | C; not a stock issue or administration record |
| Issuer issued date/time and document version | Attribute the instruction actually issued | Prescribing/issuing function | C; preparation is not issue or acknowledgement |
| Patient-facing directions and intended recipient | Record the issued explanation/document purpose | Clinical/issuing function | D/C; verbal/printed instructions described, comprehension not presumed |
| Revised stopped or replaced instruction context | Explain a changed prescription or plan | Prescribing clinician | C; no permission/status list or automatic pharmacy reversal |
| Dispensing clarification or supply feedback association | Relate received questions/shortfalls to intended treatment | Clinical and pharmacy functions | D/C; prescribed, dispensed, collected and administered differ |

<a id="investigation-and-procedure-requests-and-performed-work"></a>

### Investigation and procedure requests and performed work

[Investigation heading](#clinical-entries-in-form-order), [laboratory request fields](../../diagnostics/laboratory/field-trace.md#request-fields-in-visual-order), [imaging request context](../../diagnostics/imaging/entities/request-study-and-report.md). This does not reconstruct full diagnostic or OT operations.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Requested investigation or examination | Identify work the clinician requests | Requesting clinician | S; source investigation/requested-test space |
| Clinical reason or relevant assessment association | Preserve the request’s stated clinical context | Requesting clinician | S/C; provisional-diagnosis request field observed |
| Ordering clinician and attestation context | Attribute a request actually issued | Ordering clinician | S; downstream requisition stamp/signature source-specific |
| Request date/time and request-record association | Distinguish request from intake/performance/result dates | Issuing function | S/C; generic requisition date observed, exact event meaning not universal |
| Intended receiving service and location | Identify where the work is being requested | Requesting/coordinating function | C; intended destination is not accepted work |
| Sample study or performed-service association | Relate downstream records back to the request | Diagnostic/clinical functions | C; no universal one-request/one-sample/report assumption |
| Procedure plan versus recorded performance | Keep intended OPD procedure and actual event distinct | Clinical/performing team | C; selected OPD sheet supplies no generic completion blank |
| Actual performer place and time where documented | Attribute the performed work separately | Performing/recording function | C; no technical procedure or clinical fitness criteria |
| Consent explanation or refusal document association | Relate the particular decision to the intended work | Relevant clinical function | C; no universal care/data-sharing consent or guardian rule |
| Changed cancelled repeated or unperformed work context | Keep original request and actual disposition understandable | Responsible clinical/service function | C; no automatic reorder, repeat cost or billable event |

<a id="results-report-versions-and-clinical-review"></a>

### Results report versions and clinical review

[Release/amendment/delivery evidence](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence) and [late-report example](#fictional-late-report-and-new-investigation). The example is illustrative; source report fields and procedures retain their own limits.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Report document and issuing-source reference | Identify which report/result version is concerned | Report source / receiving function | S/C; scoped report content exists, common association candidate |
| Patient request sample or study association | Keep correct care/request context with the report | Diagnostic/receiving function | C; no automatic identity or reference equivalence |
| Report author signatory release date and version context | Distinguish authorised source report from a draft/copy | Report source / receiving function | S/D; selected report signature/date and amendment provisions |
| Recorded result contents and source units/context | Retain source findings without automatic interpretation | Report source / receiving clinician | S/C; not a universal numerical result layout or reference range |
| Receipt availability and actual review times | Distinguish release/download/receipt from clinician review | Receiving and reviewing functions | C; no actual receipt or comprehension inferred |
| Reviewing clinician and review-entry association | Attribute the clinical review of that version | Reviewing clinician | D/C; review information differs from the source report |
| Clinical action or changed instruction resulting from review | Connect review to what the clinician records next | Reviewing clinician | C; no automated care or diagnosis decision |
| Late amended or superseded report relationship | Explain newly available evidence and repeat review | Report source / reviewing function | D/C; no silent replacement of earlier note knowledge |
| Pending result or communication owner and next work | Keep unresolved review/clarification understandable | Responsible clinical/service function | C; no urgency thresholds, notifications guarantee or queue implementation |

<a id="clinical-note-documents-attestation-and-corrections"></a>

### Clinical note documents attestation and corrections

[Consulting clinician signature and date](#clinical-entries-in-form-order), [record authority scope](../../../platform/records/entities/release-authority-custody-and-hold.md). One sheet may carry several document purposes or dated entries.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Clinical note content and care-context association | Keep the narrative with the relevant clinical activity | Clinical team / recorder | S/C; broad source headings, explicit common associations candidate |
| Note author recorder or contributor | Distinguish entry attribution from consultation preference | Clinical team | D/C; no general authorisation rule |
| Note prepared recorded and attested context | Explain draft versus actually attributed/issued documentation | Clinical team | C; no chosen status enum or mandatory second reviewer |
| Consulting clinician signature/attestation | Preserve the source’s sign-off purpose | Consulting clinician | S; blank signature is not a completed action or universal e-signature rule |
| Clinical event recorded and signature date contexts | Avoid treating different dates as one timestamp | Clinical team | S/C; adjacent source Date is not explicitly one universal event |
| Source document version and supporting attachments | Keep original/imported material identifiable | Clinical/records function | C; no file store, metadata schema or automatic authorisation |
| Relevant language interpreter or communication context | Relate recorded assistance to the particular interaction | Patient/helper / clinical function | C; specialised consent helper fields not a universal OPD blank |
| Correction addendum reason author and relevant date | Explain a later clarification without rewriting earlier knowledge | Competent clinical/records function | C; no immutability/overwrite or amendment permission design |
| Issued copy recipient and document-purpose context | Distinguish produced copy from permitted sharing/receipt | Issuing/records function | D/C; patient handover described in one SOP, no blanket external access |
| Changed decision/request and receiving notice association | Explain implications of a corrected clinical record | Responsible clinical/records function | C; change is not automatically communicated or accepted downstream |

<a id="follow-up-referral-and-onward-care"></a>

### Follow-up referral and onward care

[Follow-up context](#clinical-entries-in-form-order), [referral slip](../../../journeys/referrals-and-transfer/referral-slip-trace.md#blank-in-visual-order), [admission boundary](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md). A clinical plan and a confirmed/received arrangement are different facts.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Follow-up advice as recorded | Retain the intended review plan | Consulting clinician | S/D; separate UPHC follow-up line and RML documentation |
| Intended review date interval or condition | Record the clinician’s stated follow-up context | Consulting clinician | C; no clinical timing recommendation |
| Pending investigation document or review context | Explain why further work remains | Clinical/service function | C; no assumed complete result set |
| Responsible reviewing team and intended recipient | Keep continuing work attributable | Clinical/service function | C; no automatic assignment/access grant |
| Referral reason and destination context | Distinguish intended onward work and source particulars | Referring clinician | S/D; PHC specimen scoped, no universal transfer fields |
| Referral document and sending/source-reference association | Retain what was issued and by whom | Referring/issuing function | S/C; no identity crosswalk or automatic record exchange |
| Acceptance appointment attendance or admission association | Track a later arrangement without calling advice completed care | Receiving/coordinating function | C; separate downstream evidence and records |
| Admission or escalation recommendation | Distinguish clinician recommendation from actual admission | Consulting clinician | D/C; no admission/triage criteria or financial gate |
| Recorded patient advice or explanation context | Keep issued instructions and intended comprehension checks distinct | Clinical team | S/D/C; broad advice observed, detailed communication fields candidate |
| Unfinished care work and administrative handoff context | Relate next booking/service to the continuing plan | Clinical and coordinating functions | C; no assumed clinical completion, discharge or financial closure |

<a id="field-interpretation-and-review-boundary"></a>

### Field interpretation and review boundary

Reported history, measured finding, clinician assessment and intended plan need their own purpose/source/time. Unknown or unreviewed allergy/current-medicine information is not a negative history. A signed historical note cannot be read as if it contained the clinician’s later knowledge. A provisional assessment need not become final at that contact.

Requested, issued, received, performed, released, reviewed and acted-on work are different concepts, not a chosen universal lifecycle. Prescribing is not dispensing/collection/administration; investigation advice is not a performed test; a report in a file is not a completed review. Different clinical records can share a document, and several dated entries can concern related work; no one-page/one-note/one-consultation rule is chosen.

Use [the area3 flow](README.md#opd-consultation-and-clinical-capture-workflow-review) and [logical relationships](entities/opd-consultation-and-note.md#working-clinical-capture-relationships). Stop when common records, information, contributors, outputs, variations and major exceptions are explainable. Actual local authority/currentness, clinical completeness standards and witnessed transactions remain outside this inventory milestone. All37 AI hypotheses stay untested; staff feedback later; research only.

<a id="earlier-source-specific-opd-sheet-trace"></a>

## Earlier source-specific OPD sheet trace

<a id="opd-consultation-sheet-field-trace"></a>

The primary artifact is the Government of Meghalaya Health & Family Welfare Department's blank **Out Patient/Day Care Consultation Standard Medical Sheet**, p. 1. The trace reads the header row by row, left to right, then follows the numbered items. The form shows where information can be recorded. The RML PMR SOP gives one department's documented workflow for comparison. Advance Pulmo Care and SDMH remain the Jaipur settings, with actual record access, authorship and handoffs open. [Meghalaya blank sheet](https://meghealth.gov.in/docs/Standard_Medical_Legal_Documents/17-OPD_Slip.pdf), [RML PMR SOP RMLH/SOP/PMR/16, 18 April 2024](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20PMRaa9fe97d-7d27-49a6-b410-78b5ed9da316.pdf), [Jaipur evidence](README.md#settings-and-evidence)

<a id="header-in-form-order"></a>

## Header in form order

| Printed labels | Candidate and evidence boundary |
|---|---|
| **Hospital Name**, **District** | Facility and district on the sheet. This is the consultation setting, with referral place asked separately. |
| **Patient's Name:**, **OPD/UHID No.** | Patient and a combined identifier prompt. The sheet gives no issuer rule or indication of when to use an OPD number or a UHID. SDMH's own instructions document a hospital-issued UHID reused across visits. Its booking form also offers an IPD number if known. Neither can be mapped to the Meghalaya box by label alone. The sending facility's identifier on an incoming report or referral has its own scope. [SDMH cross-record mapping](../../patient-access/registration/field-mappings.md#cross-record-mapping) |
| **Age:**, **Gender** (**M**, **F**, **O**), **Date of Reporting** | Patient details and reporting date. The form separates reporting, referral and the final **Date:**. A preferred appointment date and documented reporting are separate events. The SDMH booking form's displayed gender options differ, so an exact category mapping needs evidence. |
| **Father/Mother/Guardian Name for Minor**, **Date of Referral** | A family or guardian reference with an explicit minor condition, and a separately dated referral. SDMH's booking fields **Relationship with Patient** and **Name of Father / Husband** are different asks. The form establishes neither the authority of the named person nor the direction of the referral. |
| **Address:**, **Place of Referral** | Patient address and a place linked to a referral. Meghalaya's header does not identify sender versus destination here. A referral slip would be separate evidence of origin and destination. |
| **Occupation:**, **Contact No:** | Patient context and a contact reference. The sheet does not state whose number to enter. SDMH's booking form asks separately for patient and appointment maker mobiles. Transfer and ownership of the number remain open. |
| **Name of Consulting Doctor:** | Clinician associated with the consultation. SDMH's booking selectors and registration instructions concern the requested doctor. The clinician who actually saw the patient requires consultation evidence. |

Within RML PMR, §6.4.1.1 says the outpatient prescription slip comes from central registration, and §6.4.1.3 places patient identifier capture at that counter. This supports a registration-to-clinical artifact sequence there. The SOP does not give a field-by-field transfer or establish how APC, SDMH or a facility using the Meghalaya sheet fills the header. [RML PMR SOP, printed pp. 15–16](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20PMRaa9fe97d-7d27-49a6-b410-78b5ed9da316.pdf)

<a id="clinical-entries-in-form-order"></a>

## Clinical entries in form order

| Printed item | What corresponds in the evidence and what remains open |
|---|---|
| **1. Patient’s Chief Complaint:** | Clinical record of the issue presented. RML PMR §6.4.1.1 includes presenting complaints on its initial slip. SDMH's public appointment form has a general **Message** box and no labelled booking-reason or complaint field. If a booker types a reason, it remains an intake account until the consultation evidence shows what the patient reported and the clinician recorded. No copying or carry-forward is evidenced. [SDMH public booking form](https://labreports.sdmh.in/appointment) |
| **2. History of Present Illness:** | Account of the current issue as elicited in the consultation. RML PMR §§6.1.1 and 6.4.1 include clinical history. Whether supplied by the patient, attendant or an earlier note affects attribution. |
| **3. Relevant and Significant Past History and Family History:** | Earlier events and family context. RML PMR includes relevant history but does not map this exact field. APC asks patients to bring older reports and prescriptions. A report mentioned by the patient and a report the doctor has read are different evidence. |
| **4. Physical Examination:**, **a) Body Vital Signs:**, **b) Systemic Body Review:** | Today's measurements and examination belong to this consultation when made for it. RML PMR §§6.1.1 and 6.4.1 describe physical findings and appropriate examination. APC mentions basic vitals before consultation, leaving who takes, enters and confirms them open. An earlier report supplies findings from its own date and source. |
| **5. Provisional Diagnosis:** | Assessment recorded as provisional. RML PMR §6.4.1.3 includes provisional diagnosis in the minimum slip contents. The separate final line on this specimen does not require a provisional entry to become final during the visit. |
| **6. Laboratory/Investigation, if required** | Conditional space for investigation information. RML PMR §6.4.1.1 includes both relevant investigations and further investigations advised. Text here alone gives no evidence of an issued order or a receiving lab. ESIC's national dispensary SOP §14.8 distinguishes ordering in the case sheet or OPD card from the possible issue of a laboratory slip. [ESIC 2025 dispensary SOP, §14.8](https://esic.gov.in/attachments/publicationfile/Standard_Operating_Procedures_SOPs_for_Dispensaries_under_ESIC_ESI_Scheme_2025_1753855147.pdf) |
| **7. Final Diagnosis:** | Separate space for a final diagnosis. RML PMR §6.4.1.2 calls for recording diagnosis or change at a follow-up when applicable. The sources give no evidence that a result automatically changes the assessment or that both lines must be completed. |
| **8. Rx and Advice:** | One space can carry medicine instructions and other advice. RML PMR §6.4.1.1 documents treatment and follow-up on its prescription slip, which also carries the consultation note. Meghalaya has no dedicated follow-up line. The national UPHC specimen has a separate **Follow-Up:** line. Advice to return records an intended review. A confirmed booking or actual revisit needs its own evidence. [UPHC guidelines, annexure VIII, printed p. 57](https://nhsrcindia.org/sites/default/files/2021-06/6.NUHM%20Final%20UPHC%20Guidelines%20-%20Web%20Optimized%20Version%20-%2026.02.18.pdf) |
| **9. Signature of the Consulting Medical Officer/Physician:** | Attestation sought from the consulting clinician. The blank line gives no evidence of signature by a particular person, who entered the preceding text or who can amend it. RML PMR §6.5 names doctors, nurses and other streams for documenting assessments when performed. It does not allocate a signer to each routine OPD entry. The separate IPD signature rule in §6.4.2 is scoped to IPD. |
| **10. Date:** | A date adjacent to the signature, distinct on the sheet from **Date of Reporting** and **Date of Referral**. The specimen does not define whether this means date of consultation or signing when they differ. A later review needs its own dated evidence. |

Sources for the table are p. 1 of the [Meghalaya consultation sheet](https://meghealth.gov.in/docs/Standard_Medical_Legal_Documents/17-OPD_Slip.pdf), [RML PMR SOP §§6.1.1, 6.4.1, 6.5 and 7.1](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20PMRaa9fe97d-7d27-49a6-b410-78b5ed9da316.pdf), and the sources linked in individual rows. APC's visit preparation, including earlier records and vitals, comes from [Before Your Visit](https://drrakeshgodara.com/).

<a id="rml-pmr-roles-sequence-and-limits"></a>

## RML PMR roles, sequence and limits

- **At central registration**, the counter captures patient identifiers and supplies the outpatient prescription slip (§§6.4.1.1 and 6.4.1.3).
- **At first contact**, §6.1.1 names specialist, Medical Officer, faculty and resident doctor roles in initial assessment and describes writing history, examination, investigation and treatment planning on the slip. The list does not determine which role wrote a particular entry. §6.5 calls for documentation by doctors, nurses and other streams when the assessment or reassessment occurs.
- **At later review and handover**, §6.4.1.2 describes follow-up documentation on the slip, including relevant findings and any change in diagnosis or review plan. §7.1 separately lists the outpatient slip and investigation reports among items handed to the patient. This establishes a patient handover in the SOP. It gives no direct evidence of automatic record transfer to a lab or of how a report arriving after the visit is reviewed.

An activity, the clinical content it generates, and the artifact that carries it remain distinguishable even when they share a single sheet. Correspondences here are between published concepts. Actual transfer across an appointment request, registration, clinical note and lab request needs a linked example. The [ABDM profiles](README.md#abdm-interoperability-evidence) describe exchange artifacts separately from facility practice. [RML PMR SOP](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20PMRaa9fe97d-7d27-49a6-b410-78b5ed9da316.pdf)

<a id="fictional-late-report-and-new-investigation"></a>

## Fictional late report and new investigation

| Step in the illustration | What the doctor could verify from available evidence |
|---|---|
| **Consultation on 10 August.** The patient mentions a report from a diagnostic centre. The report has not arrived. The note records the complaint, today's observations and a provisional assessment. It also records that a further investigation was advised. | The doctor can verify what was observed today and what the patient reported, and see that further investigation was discussed. The missing report's contents and review status remain unknown. An advice entry gives no evidence that a request was sent. |
| **Report received on 12 August.** The original report identifies the issuing diagnostic centre and a report date of 7 August. The person who receives it, the date of receipt and whether the report can be associated with this patient are separate facts. | If authorised to view it, the doctor can inspect the issuer, report date, identifiers and contents. An unresolved patient association stays unresolved. Receipt alone gives no evidence that the doctor reviewed the report or that it was available on 10 August. |
| **Review and request on 13 August, if documented.** In this version a clinician reviews the earlier report and makes a separate dated entry identifying it. An investigation request is issued as a distinct instruction and routed to a lab. | The review entry can establish who reviewed which report and when. The issuing record can establish the new request, its author, its date and intended recipient. A lab acknowledgement or intake record would be evidence of receipt. Even if the request was printed from the same consultation note, the earlier report and a future result are separate artifacts. |

This is a fictional documentation sequence. The sources give no Jaipur procedure for it and the example specifies no clinical decision. Who may **read** candidate records or a late report, **edit** or add to a signed note, **sign** the review or request, or **share** the report or request remains open. Whether the treating team is notified and how a receiving lab acknowledges a request also remain staff questions. [Staff question register](../../../research/deferred-field-validation.md#opd-consultation-records-and-outputs)

<a id="ai-assessment-for-source-linked-drafting"></a>

## AI assessment for source-linked drafting

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs).

Compare a clinician's blank or standard note template with structured lookup of the original dated note and report against the same workflow with a source-linked draft. In the draft comparison, the assistant can pull forward facts already present in reviewed sources, mark what was unavailable, and point to the text or page behind each entry. The clinician compares the draft to the source and decides what to record and sign. The assessment covers drafting and review only.

Use fictional cases with known sources and timing. Include a report that arrives late, a similar name with unresolved identity, and advice for which no request was issued. Measure elapsed review time from opening the packet until the clinician marks the note ready for sign-off or leaves it unresolved in either workflow. Include time spent locating sources, correcting entries and discarding unusable draft text. Count omissions per expected source-supported fact and wrongly attributed facts per statement reviewed, including wrong patient, author, issuer, date or stage of the workflow. Record errors found before sign-off and errors a second reviewer finds after the first review. A useful draft would save review time while preserving attribution and keeping unknowns explicit. [ICMR ethics guidelines, 2023](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR)

<a id="bounded-transition-to-laboratory-research"></a>

## Bounded transition to laboratory research

After review of this OPD trace, follow one **issued routine laboratory investigation request** from the doctor to its receipt or clarification at laboratory intake. Start by finding a blank or specimen request and public intake instructions. Check what identifies the patient, request and issuing facility, and what lets the lab distinguish an actionable request from advice alone. Stop before collection, testing or reporting in the first trace. Include a patient-carried external request only if the documentation supports that intake path.

The [laboratory request and intake inventory](../../diagnostics/laboratory/README.md) follows this boundary.

<a id="patient-and-request-navigation"></a>

## Patient and request navigation

[Patient home](../../patient-access/registration/entities/patient.md) collects the source-specific identity observations; [lab request home](../../diagnostics/laboratory/entities/lab-request.md) links the downstream requisition comparison. These are linked research concepts, not verified identity matching or exchange across hospitals/clinics.

<a id="opd-activity-and-note-home"></a>

## OPD activity and note home

[OPD consultation and clinical note](entities/opd-consultation-and-note.md) separates the person, registration, clinical activity and documentation, with exact links back to these header/clinical tables. Related [prescription/dispensing](../../pharmacy/dispensing/entities/prescription-and-dispensing.md) and [referral/receiving acceptance](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) homes retain instruction versus actual supply/acceptance.

<a id="saved-opd-instruction-and-result-navigation-check-18-november-2026"></a>

## Saved OPD instruction and result navigation check 18 November 2026

Accepted as source-purpose/author/version learning navigation only, not a joined consultation, current clinical authority, issued order or received/reviewed-result chain. Two routes checked using saved observations/mappings/source registers only. No originals reopened, new family, current clinical-authority verification or actual received record. Existing fictional histories are excluded as evidence of source behaviour and are not extended. These routes are comparisons between scoped sources; they do not join different hospitals into one patient's care.

**Consultation note to issued request.** [Meghalaya clinical-entry observations](#clinical-entries-in-form-order) → ESIC2025 dispensary §14.8 distinction between case-sheet/OPD-card instruction and possible lab slip, attributed in the [OPD source register](../../../research/sources.md#opd-consultation-evidence) → [SJH requisition fields](../../diagnostics/laboratory/field-trace.md#request-fields-in-visual-order) → [note-to-intake mapping](../../diagnostics/laboratory/field-trace.md#what-can-cross-from-the-opd-note-to-intake) → [lab source register](../../../research/sources.md#diagnostic-laboratory-intake-evidence). Meghalaya p1 has no substantive edition established; its conditional investigation space is not an order-issue record. SJH/Manual/01 v1.0,20July2020, AnnexureB p61 has requested-investigation and ordering-doctor attestation space, separate from p62's downstream result grid. Its one-year validity and [saved archive/version outcome](../../diagnostics/laboratory/field-trace.md#targeted-source-version-refresh-18-november-2026) preclude treating it as a current controlled form. OPD/UHID and MRD references do not prove common person/order identity; no labelled sending-order reference or actual note-to-request transfer was established. Issued content/source/author/current authority and receiving lab acceptance remain missing; requesting, signing, receiving and accepting are separate.

**Report/version to later review.** [ICMR Annexure5 labels](../../diagnostics/laboratory/report-release.md#icmr-reporting-form-in-visual-order) → [release/amendment/delivery distinctions](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence) → [RML PMR follow-up and patient-handover assertions](#rml-pmr-roles-sequence-and-limits) → [lab](../../../research/sources.md#diagnostic-laboratory-intake-evidence) and [OPD](../../../research/sources.md#opd-consultation-evidence) source entries. ICMR GCLP2021 second edition Annexure5, printed54/PDF69, is a national blank; §11/printed22 describes report authority/amendments, not local execution. It separates specimen receipt and report timing, but does not print dedicated report-version, release or receiver acknowledgement fields. RMLH/SOP/PMR/16 issue01,18April2024 §6.4.1.2 describes follow-up documentation and §7.1 patient handover; neither proves receipt/review of a particular ICMR-format result, late report or corrected version. Issued signatory/date or a delivery notification supplies no attributable clinical review, changed instruction or accepted pending owner. Correct patient/request/specimen/test/report/version association, intended/actual receiver, later dated entry and remaining responsibility remain unverified. No inferred timestamp, new review status or signature-only acknowledgement bridges that gap.

<a id="subsequent-foundation-boundary-resolution"></a>

## Subsequent foundation boundary resolution

**30 November 2026 — logical design continuation.** The original68definitions/437specific fields, types, R/C/O conditions and field-access overlay remain unchanged. Their `@party`, `@facility`, `@site` and `@actor` boundaries now have proposed definitions in the [organisation dictionary](../../organisation/dictionary.md#logical-organisation-people-and-service-dictionary) and [identity/access dictionary](../../../platform/access/dictionary.md#logical-identity-access-approval-and-disclosure-dictionary). Existing `person`, `patient_record`, `service_session`, `source_association` and `evidence_version` are reused, not duplicated. [Contact/related-person/identifier dictionary](../../patient-access/contact-and-identifier-dictionary.md#logical-contacts-identifiers-and-patient-association-dictionary) supplies source-purpose associations without a global patient master.

These are proposed local-reference resolutions, not new FK/application/runtime implementation or proof of source authority. Managed Auth/storage remain external contracts. TypedRef/EffectRef and physical typed-association/history/enforcement choices remain explicit in the [integration blueprint](../../../architecture/foundation-contracts.md#foundation-integration-and-backend-contract-blueprint). A healthcare clinical care-decision statement remains separate from local role/access/disclosure/financial approval; source-only/provisional care does not require an invented account, exact date or national ID. No migrations or database calls.

## Extracted design reading path

These sections now have one canonical owner:

- [Dental field purposes](../dental-field-purposes.md)
- [Readme](../dictionary/README.md)
- [Common columns](../../../platform/data/common-columns.md)
- [Logical types](../../../platform/data/logical-types.md)
- [Reusable field groups](../../../platform/data/reusable-field-groups.md)
- [Reference boundaries](../../../architecture/reference-boundaries.md)
- [People and access](../dictionary/people-and-access.md)
- [Clinical context](../dictionary/clinical-context.md)
- [Evidence and review](../dictionary/evidence-and-review.md)
- [Plans and work](../dictionary/plans-and-work.md)
- [Specimens and devices](../dictionary/specimens-and-devices.md)
- [Decisions and communication](../dictionary/decisions-and-communication.md)
- [Charges and billing](../dictionary/charges-and-billing.md)
- [Collections and refunds](../dictionary/collections-and-refunds.md)
- [Relationships](../dictionary/relationships.md)
- [Validation](../dictionary/validation.md)
- [Clinical field overlay](../../../platform/access/clinical-field-overlay.md)
