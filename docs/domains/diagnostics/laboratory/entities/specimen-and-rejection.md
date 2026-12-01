# Specimen and rejection

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="specimensample-and-rejection"></a>

# Specimen/sample and rejection

The **specimen/sample** is material collected for examination; the requisition, label, transport group, receiving entry and report are related records rather than the material itself. These terms follow the reviewed lab traces without defining universal specimen/container cardinality. Arrival at the receiving lab and acceptance or rejection for testing are separate facts. [Entity index](../../../catalogue.md#second-entity-group).

<a id="specimen-identity-and-movement"></a>

## Specimen identity and movement

[Identifiers, sites and timing](../sample-handoff.md#identifiers-sites-and-timing) distinguishes sending-patient registration, order reference if assigned, receiving-lab work reference, label/barcode, dispatch group and collection/dispatch/receipt/disposition times. Safdarjung uses a lab identification reference; its relationship to an accession and number of samples remains unknown. Rajasthan's specification permits differences between enrolment identifier and barcode and reuse of a barcode across tests; a barcode alone cannot establish which physical specimen arrived.

Source scope stays separate: **SJH/Manual/01 v1.0, 20 July 2020**, with elapsed one-year validity; **Rajasthan NHM RFP, 7 December 2022, Annexure S §§D(a)–(d), printed pp78–80**, contractual specification rather than observed current practice; **ICMR GCLP 2021, 2nd edition §9**, printed pp19–20 / PDF pp34–35, general guidance. The [settings/source links](../sample-handoff.md#settings-and-responsibilities) retain these distinctions. No current collection or transport batch was inspected.

<a id="rejection-record-and-notification"></a>

## Rejection record and notification

The detailed home is [ICMR rejection record in form order](../sample-handoff.md#icmr-specimen-rejection-record-in-form-order), **Annexure 4, printed p53 / PDF p68**: [original blank](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=68). Its **UID No.** does not define patient versus specimen granularity; specimen type is not the identity of an individual container. Reason/remarks and signatory name/designation/date attribute a recorded rejection, not a separate clinical-team acknowledgement. Dedicated request/accession/batch, receipt time and replacement-specimen fields are absent from this blank.

[Rejection/recollection examples](../sample-handoff.md#two-fictional-paths) preserve mismatch, authorised clarification, recorded disposition and notification as different steps. A replacement collection has a different material/history even if a locally authorised process links it to the original request. The dated Safdarjung procedure calls a repeat sample a fresh case; today's order/accession/recollection convention remains unresolved. No clinical fitness-for-testing decision is made by this synthesis.

<a id="related-concepts-and-open-questions"></a>

## Related concepts and open questions

[Patient](../../../patient-access/registration/entities/patient.md), [lab request](lab-request.md) and [lab report](lab-report.md) require independently supported associations. One report may describe several test results, but these sources do not justify universal counts for requests, containers, accessions or reports. A dispatch entry is not receipt; a rejection notice sent is not receipt by the authorised clinical recipient.

Current identifiers/issuer scope, container grouping, collector/transport/receiver authority, discrepancy corrections, replacement linkage, notification acknowledgement and local acceptance criteria remain in [sample handoff questions](../../../../research/deferred-field-validation.md#sample-collection-and-receiving-lab-handoff). The [barcode/manual-reading comparison](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) remains unmeasured. Detailed field tables are not duplicated here.

<a id="published-rejection-burden-and-replacement-gap"></a>

## Published rejection burden and replacement gap

[Original impact studies](../measured-laboratory-evidence.md) supply recorded sample rejection and quality-indicator counts, with denominator and intervention limits. They do not establish one rejected specimen → one repeat draw, unique patient prevalence, a replacement-receipt chain or measured harm/cost. Existing identifiers/disposition/notification/replacement questions remain separate; no clinical acceptance rule or new entity.

[Independent laboratory/collection-centre candidates](../independent-collection-centre-candidates.md) keep cross-party/site/sample/report and financial responsibilities separate from this existing record definition; recognition is not actual receipt or execution.

<a id="clinical-erd-continuation"></a>

## Clinical ERD continuation

**30 November 2026 — later authorised conceptual extension.** The [connected clinical ERD](../../../clinical-care/consultation/entities/opd-consultation-and-note.md#material-lineage-devices-and-particular-care-decisions) now diagrams these record meanings with proposed relationship multiplicities and specialty checks. This existing owner retains its detailed source observations and field candidates; the diagram does not replace them, grant authority or create physical tables/migrations. Prior research-only or pre-extension statements describe their earlier checkpoints.
