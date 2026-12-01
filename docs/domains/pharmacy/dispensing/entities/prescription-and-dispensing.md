# Prescription and dispensing

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="opd-prescription-and-dispensing"></a>

# OPD prescription and dispensing

[Refreshed learning inventory](../README.md#candidate-inventory) · [Two saved instruction/issue routes](../dispensing-trace.md#saved-prescription-supply-and-reported-issue-navigation-check-18-november-2026). Full fields remain in their owners; no actual supply/payment/administration chain inferred.

An **OPD prescription** documents a prescriber's instruction; **dispensing/actual supply** concerns what the pharmacy verifies, prepares and hands over. A treatment/advice entry, saved dispensing entry, bill, stock deduction and patient receipt are different evidence. This home explains the reviewed administrative records without prescribing, substituting or deciding supply. [Entity index](../../../catalogue.md#second-entity-group).

<a id="prescription-and-prescribed-line"></a>

## Prescription and prescribed line

The [cross-record map](../dispensing-trace.md#cross-record-map) separates prescriber, patient, prescription/item references and pharmacy records across ESIC, NFC CHSS and retail comparisons. A [clinical note](../../../clinical-care/consultation/entities/opd-consultation-and-note.md#clinical-note) may contain treatment/advice without proving an issued pharmacy instruction. The exact issuer/line reference, medicine description and prescribed quantity need the actual authorised prescription; no reviewed ESIC blank or HIS record supplies a universal field list.

The primary procedure is **ESIC/ESI Hospitals SOP 2025 §10.3.4**, printed pp105–106 / **PDF pp123–124**, scoped by §10.3.2 to hospital pharmacy staff using Dhanwantri HIS: [original flow/table](https://esic.gov.in/attachments/publicationfile/Standard_Operating_Procedures_SOPs_for_Hospitals_under_the_ESIC_ESIS_2025_English_1753854796.pdf#page=123). It is published procedure, not evidence of today's pharmacy interface, a particular patient match or another hospital's implementation.

<a id="dispensing-and-actual-supply"></a>

## Dispensing and actual supply

[ESIC published stages](../dispensing-trace.md#esic-procedure-in-published-order) name pharmacist verification, **Name, UHID, Age** checks, stock retrieval/expiry check, saved details, final verification, handover and stock update. A saved record does not independently prove physical handover or define when the application commits stock changes. The source gives no complete actual-issued quantity/batch/shortfall table or correction contract.

[Partial supply across counters](../partial-supply.md#what-the-second-counter-receives) separately uses NFC Hyderabad's published Sanjivini route and **2019 tender**; a November 2025 contractor change does not prove older terms persist. The [separate NFC Vijayawada 2022 reimbursement blank](../partial-supply.md#related-blank-from-a-separate-chss-route), Annexure A PDF p4, prints medicine, quantity and amount but has no separate prescribed/first-issued/remainder fields. Its financial quantity cannot prove prior supply. [Fictional conflicting issue/bill/stock records](../dispensing-trace.md#fictional-partial-supply-and-conflicting-records) retain actual handover and unresolved correction authority; the ten/four/six quantities are illustrations only.

<a id="related-concepts-and-unresolved-handoffs"></a>

## Related concepts and unresolved handoffs

The [patient](../../../patient-access/registration/entities/patient.md), prescription, actually issued line and stock/batch association need scoped evidence. [Bill](../../../finance/self-pay/entities/bill.md) and [payment](../../../finance/self-pay/entities/payment.md) record financial relationships; neither alone demonstrates medicines were received. A receiving pharmacy cannot infer a remaining balance solely from an earlier bill or a new copy of the prescription.

Current prescription/issue identifiers, actual batch/quantity/handover record, split-line visibility across counters, discrepancy endorsement, correction/reversal authority and access remain [pharmacy staff questions](../../../../research/deferred-field-validation.md#outpatient-pharmacy-dispensing). No universal medicine code, count relationship or shared issue ledger is invented. [Administrative reading hypothesis](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) is untested/unmeasured.

<a id="patient-issue-software-comparator-candidates"></a>

## Patient-issue software comparator candidates

[Kerala ISM and Rajasthan IHMS candidate extension](../patient-issue-record-candidates.md) adds inspected patient selection, medicine/batch/quantity and report/billing-screen types. This does not supply ESIC’s actual field contract or NFC’s accepted remainder/collection record. Candidates approved; [K report fields](../patient-issue-report-trace.md#observed-report-fields-in-visual-order), [mappings](../patient-issue-report-trace.md#field-and-responsibility-mappings) and [fictional partial-supply history](../patient-issue-report-trace.md#fictional-partial-supply-history-with-separate-supporting-evidence) accepted with K/source/date/language and mock-history limits. Same-unit/instruction joins are extra mock evidence, not new source fields or definitions.

[Independent community-pharmacy business candidates](../community-pharmacy-business-candidates.md) reuse this instruction/actual-supply distinction; PMBI POS/cash-memo terms do not supply inspected prescription/refill/collector or stock/return fields.

[Supplier expiry-return terms trace](../supplier-expiry-return-terms-trace.md) keeps patient sale/handover distinct from original-supplier return acceptance, replacement and allocated financial credit. All example support is fictional; no patient-return right or actual dispensing inferred.
