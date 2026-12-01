# Request study and report

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="imaging-request-acquired-study-and-report"></a>

# Imaging request acquired study and report

Scoped navigation for the reviewed routine-X-ray documentary research, **18 November 2026**. A request states intended imaging; a recorded acquired study/film is separate; an issued signed report/version is another artifact. Appointment, patient arrival, payment, report availability, dispatch, recipient acknowledgement and later clinical review remain distinct. [Exact process steps and observed particulars](../outpatient-workflow-trace.md#published-steps-in-page-order) · [candidate inventory](../README.md).

<a id="observed-identifiers-and-boundaries"></a>

## Observed identifiers and boundaries

RML's pp16–17 workflow references a signed/stamped and dated requisition, wait number/name, film particulars including scan ID and film/report folders. These are process observations, **not inspected blank fields**. No universal request/appointment/study/report identifier or crosswalk is established. [Observed versus absent specimens](../outpatient-workflow-trace.md#observed-particulars-versus-absent-specimens) keeps these gaps explicit.

Reuse the [patient home](../../../patient-access/registration/entities/patient.md) and request/report distinctions in [lab request](../../laboratory/entities/lab-request.md) and [lab report](../../laboratory/entities/lab-report.md), retaining their lab-specific fields and specimen rules. An imaging study/image artifact is not a sample accession. The [OPD consultation](../../../clinical-care/consultation/entities/opd-consultation-and-note.md) can issue a request; it does not itself establish acquisition or clinical review of the returned report.

<a id="roles-versions-and-receipt"></a>

## Roles versions and receipt

[Signing and amendment context](../outpatient-workflow-trace.md#signing-version-and-amendment-context) distinguishes reporting residents/faculty from acquisition/dispatch staff and original versus corrected report/addendum. CT/MRI computer/typing flow is not automatically an X-ray pathway. [Case follow-up](../outpatient-workflow-trace.md#the-two-existing-fictional-cases-followed) shows why a wrong-reference report cannot close a pending expected report. Dispatch or a correction notice is not recipient receipt/review.

[Privacy/access boundaries](../outpatient-workflow-trace.md#responsibility-privacy-and-access) are limited to documented tasks/public landing prompts; no access matrix, proxy authority or AI processing permission inferred. Current procedure issue, actual specimens/identifiers, acceptance/signatures, image access, secure delivery and completed correction remain [local questions](../staff-questions.md#outpatient-trace-and-first-imaging-closeout). Outside-centre public evidence does not inherit RML's workflow. This home is a research summary, not a formal data model or current operating policy.
