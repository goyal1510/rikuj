# Referral and receiving acceptance

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="referral-and-receiving-acceptance"></a>

# Referral and receiving acceptance

A **referral** records a sending clinician's request/context for care at a named destination. **Receiving acceptance**, receipt of documents, patient arrival, receiving registration and clinical assessment are separate evidence. An outpatient referral and a planned IPD transfer have different source settings; neither is a universal transfer workflow. [Entity index](../../../domains/catalogue.md#second-entity-group).

<a id="referral-document"></a>

## Referral document

The [blank in visual order](../referral-slip-trace.md#blank-in-visual-order) is **MoHFW RCH-II 24-hour PHC delivery/newborn guidance, 2005, Annexure 2, printed p20 / PDF p29**: [original specimen](https://nhmodisha.gov.in/wp-content/uploads/2023/09/Guidelines_for_operationalising_24_hours_functioning_PHCs.pdf#page=29). Its maternal/newborn programme scope does not establish a current general adult OPD referral form. The host folder year is not a revision.

The trace preserves sender **Registration Number**, patient/date/time, referral reason, clinical author/narrative, report references, intended destination and **Signature & Name of Medical Officer**. Sender number is not a receiving UHID, IPD-admission number or universal referral ID. A cited investigation report is not an enclosed/received attachment. The blank has no receiver decision, consent, transport, acceptance or acknowledgement section; the medical officer's signature cannot supply those absent facts.

<a id="receiving-acceptance-and-actual-receipt"></a>

## Receiving acceptance and actual receipt

The [named IPD-transfer comparison](../referral-slip-trace.md#additional-evidence-from-the-named-inpatient-procedure) uses **Dr N. C. Joshi Memorial Hospital's EWS IPD transfer protocol, items 02–05 and concluding notes**, read in November 2026 with no substantive issue/revision date verified. It distinguishes bed/specialty checks/reconfirmation, doctor discussion, booking, transport and resident-to-EMO physical handover with acknowledgement returned to the nodal/PWO role. The current acceptance decision/authority, expiry, actual bed, transport/arrival and itemised packet receipt are unverified. A display or conversation does not itself prove a still-valid agreement.

The [fictional OPD/IPD paths](../referral-slip-trace.md#two-fictional-document-paths) keep referral issue, authorised sharing, recipient registration and acceptance/arrival separate. NIMHANS OPD is an earlier inventory comparison only: the subsequent re-open failed, so no newly confirmed current procedure is claimed. No acceptance blank or reverse-side feedback form was verified; missing evidence is not invented as a field.

<a id="related-concepts-and-open-questions"></a>

## Related concepts and open questions

A [patient](../../../domains/patient-access/registration/entities/patient.md) can have distinct [OPD consultations/notes](../../../domains/clinical-care/consultation/entities/opd-consultation-and-note.md) and [IPD admissions/allocations](../../../domains/hospital-care/admission/entities/ipd-admission-and-bed-allocation.md). A referral/report packet can contain a [lab report/version](../../../domains/diagnostics/laboratory/entities/lab-report.md); attachment receipt and treating-clinician review remain distinct. These are scoped comparisons across institutions, not actual identity matching or exchange. [Home-care intake](../../../domains/clinical-care/home-care/referral-form-trace.md#absent-information-and-events) has its own assessment/acceptance/attendance boundaries.

Current source/recipient references, accepted clinical responsibility, minimal authorised disclosure, receiver decision/validity, failed-contact owner, transport acknowledgement, patient versus packet receipt and feedback remain [referral questions](../../../research/deferred-field-validation.md#referral-slip-trace-and-closeout). No consent, safety, triage or legal-responsibility decision is made. [Packet-reading hypothesis](../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) remains unmeasured.

[Home-care referral/acceptance/attendance home](../../../domains/clinical-care/home-care/entities/referral-acceptance-and-attendance.md) and [records release/authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md) link those specialised evidence boundaries. A PHC referral or planned EWS transfer is not CanSupport intake, and Hinduja copy-release authority is not a shared institutional permission.
