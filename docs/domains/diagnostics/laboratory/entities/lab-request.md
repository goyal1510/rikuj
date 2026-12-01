# Lab request

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="lab-request"></a>

# Lab request

The documented examinations sought for a named patient in an ordering context. Keep consultation advice, an issued requisition, intake receipt, specimen acceptance, testing and the resulting report distinct. A request is not evidence that a sample arrived or a test was performed. [Entity index](../../../catalogue.md) · [Refreshed laboratory learning inventory](../README.md#candidate-inventory) · [Two saved request/sample/report routes](../field-trace.md#saved-laboratory-request-sample-and-report-recipient-navigation-check-18-november-2026).

<a id="observed-fields-and-variations"></a>

## Observed fields and variations

The primary field home is [Safdarjung request fields in visual order](../field-trace.md#request-fields-in-visual-order): patient particulars, OPD/WARD, DATE, MRD No., provisional diagnosis, investigations required and ordering-doctor stamp/signature. Its **DATE** does not define issue versus receipt; no printed universal request ID, accession link or later delivery recipient is established. The blank marks certain fields mandatory; absence of a mark does not establish optionality.

[Required information by source](../field-trace.md#required-information-by-source) keeps the Safdarjung form/manual, DDU instructions and Rajasthan material separate. Do not combine their requirements into one national schema. The reviewed source is **SJH/Manual/01 v1.0, effective 20 July 2020, Annexure B printed p61**, with stated one-year validity: [original blank](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Primary%20sample%20collection%20%26%20Handling%20Manual.pdf#page=61). Current accepted form/issue channel is unknown. A website service description does not renew that form's validity.

<a id="related-entities-and-handoff"></a>

## Related entities and handoff

A [patient](../../../patient-access/registration/entities/patient.md) is not a local MRD reference or an OPD/ward location. [OPD-to-intake mapping](../field-trace.md#what-can-cross-from-the-opd-note-to-intake) identifies candidate transferable patient/order facts and clarification needs; the compared institutions' forms do not prove actual interoperability. [Sample identifiers/sites/timing](../sample-handoff.md#identifiers-sites-and-timing) distinguish requisition, label/batch, receiving-lab and collection/receipt evidence. A barcode alone does not prove which physical specimen arrived.

The [report home](lab-report.md) follows the separate verification/release record. Request text is evidence of requested work; reported results need their own patient/specimen/version link and authorisation. Service scope at the [clinical establishment](../../../organisation/facilities/entities/clinical-establishment.md#laboratory-and-diagnostic-detail) does not establish that any individual request was accepted.

<a id="unresolved-questions"></a>

## Unresolved questions

Current request number/issuer, who populates and verifies particulars, permitted corrections, clarification recipient, intake acceptance authority and request-to-sample/report linkage remain open in [lab staff questions](../../../../research/deferred-field-validation.md#laboratory-request-and-intake) and the trace. No universal identifier or requiredness is added. [Reading/validation comparisons](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) remain unmeasured.

Related material/decision home: [specimen/sample and rejection](specimen-and-rejection.md); related issuing activity: [OPD consultation/clinical note](../../../clinical-care/consultation/entities/opd-consultation-and-note.md). Issued request, sample arrival and acceptance remain separate.

Related diagnostic model: [imaging request/acquired study/report](../../imaging/entities/request-study-and-report.md) reuses these stage distinctions while retaining its own film/study and process evidence; laboratory fields/specimen rules are not universal imaging requirements.

[Independent laboratory/collection-centre candidates](../independent-collection-centre-candidates.md) keep cross-party/site/sample/report and financial responsibilities separate from this existing record definition; recognition is not actual receipt or execution.
