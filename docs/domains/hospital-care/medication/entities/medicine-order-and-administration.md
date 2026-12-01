# Medicine order and administration

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="medicine-order-and-administration-record"></a>

# Medicine order and administration record

[Refreshed learning inventory](../README.md#candidate-records-roles-and-boundaries) · [Two saved instruction/entry routes](../medication-chart-trace.md#saved-inpatient-instruction-and-administration-boundary-navigation-check-18-november-2026). Full fields stay in their exact owner, no actual clinical action inferred.

An authorised clinical order, a supplied medicine and a nursing administration entry assert different things. A blank or signature prompt establishes none of them. This paired research home links the [visual chart trace](../medication-chart-trace.md#blank-in-visual-order); it is not a formal schema or a clinical checklist.

<a id="source-specific-observed-fields"></a>

## Source-specific observed fields

Safdarjung's chart, official Nursing Procedure Manual **PDF p189**, has a patient/stay/location header, doctor order-authorship instruction, medicine-parameter columns and Nursing Officer day/date/time/sign cells. Preserve combined versus separate order prompts and the repeated administration cells; do not infer a schedule or scheduled/actual distinction. [Source identity/version](../medication-chart-trace.md#actual-specimen-and-version-boundary).

No dedicated amendment/stop, pharmacy issue/stock, exception legend, clarification, related-sheet reference or accepted pending-owner block is present. [Missing evidence](../medication-chart-trace.md#what-the-chart-does-not-record-explicitly). An unfilled cell is not proof of an omitted dose, refusal or actual care. A completed entry would be an attributable record claim requiring source/author/context checks, not independent observation.

<a id="existing-homes-and-handoffs"></a>

## Existing homes and handoffs

Reuse [patient](../../../patient-access/registration/entities/patient.md), [prescription/dispensing](../../../pharmacy/dispensing/entities/prescription-and-dispensing.md), [nursing assignment/pending work](../../nursing/entities/ward-receipt-assignment-and-pending-work.md) and [safety action/verification](../../../support-operations/incidents/entities/incident-investigation-action-and-verification.md). Do not duplicate patient identity, stock or custody definitions. The [clarification/endorsement examples](../medication-chart-trace.md#unclear-order-and-unfilled-cell-follow-through) preserve distinct query, authorised response, chart evidence and accepted next owner. No real acknowledgement or care event observed; current delegation/access/time meaning and later proof remain [staff questions](../staff-questions.md#chart-trace-and-first-record-workflow-closeout).
