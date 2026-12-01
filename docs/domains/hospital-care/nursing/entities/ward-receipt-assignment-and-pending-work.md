# Ward receipt assignment and pending work

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="ward-receipt-nursing-assignment-and-pending-work"></a>

# Ward receipt nursing assignment and pending work

Ward receipt of a patient, initial nursing assessment, nursing assignment at shift change, endorsement of information and completion of pending work are distinct. This home synthesizes the **reviewed nursing** scope, not employment/roster rules for all staff or authority to make care decisions. Reuse [patient](../../../patient-access/registration/entities/patient.md), [IPD admission/bed allocation](../../admission/entities/ipd-admission-and-bed-allocation.md) and [report/version](../../../diagnostics/laboratory/entities/lab-report.md). [Nonfinancial entity index](../../../catalogue.md#care-handoff-and-records-entity-group) · [Refreshed nursing learning inventory](../README.md#candidate-inventory) · [Two saved assignment/pending-report routes](../endorsement-trace.md#saved-nursing-assignment-and-pending-report-navigation-check-18-november-2026).

<a id="ward-receipt-and-initial-assessment"></a>

## Ward receipt and initial assessment

The [initial-assessment field home](../../admission/ward-receipt.md#relevant-fields-in-visual-order) is Safdarjung Nursing Procedure Manual **PDF p185**, surrounding manual dated **28 December 2021**. It separates UHID/IP references, ward/bed, admission and assessment times, nursing-officer and senior-nursing-officer sign-offs. Those prompts do not supply an allocation/occupancy history, define ward-arrival time or explain the senior sign-off's effect. The printed admission clock cannot be silently redefined as physical receipt.

The separate [AIIMS Delhi receiving procedure](../../admission/ward-receipt.md#sources-and-newly-identified-candidates), **2024 protocol, nursing items 1–6, printed p3 / PDF p5**, describes bed provision after face-sheet presentation/physical presence, receiving/checking, initial measurements/history and notifying the unit resident. Notification does not prove resident review. Safdarjung's blank is not evidence that AIIMS, SDMH or Mangalagiri uses it. Receiving roles are published; current local acknowledgement and authority remain unverified.

<a id="nursing-assignment-and-endorsement"></a>

## Nursing assignment and endorsement

[Published RML stages/roles](../endorsement-trace.md#published-stages-roles-and-checks): **RMLH/SOP/URO/34, issue 01, 18 April 2024, pp88–89**, face-to-face confidential endorsement, Head Nurse leadership, clarifications and pending-result/next-shift information. Its SOP-control approval panel is not patient-level taking-over evidence. Head Nurse endorsement-conflict responsibility does not establish patient-assignment approval, cover/reassignment rules or permission to amend a lab report.

[AIIMS comparison](../endorsement-trace.md#meaningful-comparison-with-aiims-new-delhi), **2021 Nursing Services Manual, Chapter 9, printed pp33–35 / PDF pp41–43**, separately names senior-most outgoing leadership and inventory/assignment-book signature. Its meaning for one patient/task requires that book/current instructions. No matching patient-handover blank, completed assignment or accepted local responsibility transfer was verified. The labour-room MNH Toolkit register is a contextual specimen, not a substitute generic form.

<a id="pending-work-and-completion-evidence"></a>

## Pending work and completion evidence

The [pending-report illustration](../endorsement-trace.md#one-fictional-pending-report-through-shift-change) and [missing-assignment case](../endorsement-trace.md#missing-assignment-at-endorsement) retain all invented references, timing and assumed acknowledgement in one home. Bed/census presence does not assign a nurse; a narrative update does not prove an incoming nurse accepted work. Evidence would need the correct IPD admission, attributed assignment/resolution, acknowledgement and version-specific follow-up result, within actual permissions. No universal task/deadline/assignment schema is supplied.

[Lab release/receipt/review](../../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence) and [discharge summary/departure](../../discharge/entities/summary-departure-and-bed-readiness.md) are related boundaries. Receipt of an original report does not prove receipt of its amendment, clinician review or completion of later discharge work. No same-patient joined workflow across the published institutions was observed.

Taking-over time, assignment/correction authority, unresolved-work cover, recipient access, amendment notification and actual completion remain [nursing questions](../../../../research/deferred-field-validation.md#same-ward-nursing-shift-handover). [Endorsement draft assessment](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) remains unmeasured; human clinical/assignment authority is not delegated.
