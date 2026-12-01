# Sample handoff

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="sample-collection-identification-and-receiving-lab-handoff"></a>

# Sample collection, identification and receiving-lab handoff

Start with one accepted routine OPD request from the [requisition trace](field-trace.md). End when the laboratory records sample receipt and its acceptance or rejection. This trace concerns identity, records and responsibilities through handoff. Analysis and report release follow later.

<a id="new-candidates-after-request-intake"></a>

## New candidates after request intake

| Candidate | What it distinguishes | Evidence |
|---|---|---|
| Collection entry | One collection event, associated request and the sample produced. It can retain the collection site, time and collector if those are recorded. A recollection is a later event. | Safdarjung §8 distinguishes collection timing from sample receipt. Who records each field today is open. |
| Dispatch group and handoff | The samples carried together between a sending site and a receiving lab, with movement and custody separate from the individual sample's identity. | Rajasthan NHM Annexure S §§D(b)–(d) specifies a transport batch sheet and electronic dispatch timing. No populated sheet or live batch number was inspected. |
| Sample receipt and disposition | Evidence of arrival at the receiving lab and a separate decision about fitness for testing. | Safdarjung §6 describes sample reception and index registers. ICMR §9 describes recording acceptance or rejection and the reasons and actions. A single entry can contain both facts if it distinguishes them. |
| Rejection record and notification | The reason a received sample cannot proceed, who recorded it, and evidence that the authorised recipient was told. | ICMR §9 and Annexure 4 give guidance and a blank record. Safdarjung §§6 and 14 describe discrepancy notification and rejected-sample documentation. A record of rejection gives no evidence of notice being received. |

The [intake inventory](README.md#candidate-inventory) already identifies the requisition, patient number, lab reference, physical sample, label and report. No additional identifier is assumed for every facility.

<a id="settings-and-responsibilities"></a>

## Settings and responsibilities

- **Safdarjung, New Delhi, dated published procedure.** SJH/Manual/01 v1.0 was issued on 20 July 2020 and states one-year validity in §21. In §6(a), sample reception staff or data entry operators match sample and requisition details, make index-register entries, and place the lab identification number on the sample, requisition and patient receipt. §6(b) gives the phlebotomist a cross-check role. §§6(c)–(d) describe identity and record checks by lab technicians and the lab assistant's transport role. §6(e) places overall responsibility for sample reception with the reporting faculty. The current public hospital pages identify the Central Collection Centre and in-house Clinical Biochemistry Lab. Their live logs and authorisations were unavailable. [SJH manual §§6, 8 and 21](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Primary%20sample%20collection%20%26%20Handling%20Manual.pdf), [Central Collection Centre](https://vmmc-sjh.mohfw.gov.in/pathology), [Clinical Biochemistry](https://vmmc-sjh.mohfw.gov.in/biochemistry)
- **NHM Rajasthan, contracted hub-and-spoke specifications.** The 7 December 2022 RFP, Annexure S §§D(a)–(d), places collection inside government health facilities and describes government or contractor phlebotomists, a batch sheet for transport, and electronic recording of dispatch time under in-house laboratory technician supervision. The contractor is assigned pre-dispatch storage and transportation to the receiving lab and between hubs and mother labs. The RFP also specifies recording sample condition on arrival under its collection-centre requirements. The later filing reports agreement execution. These sources establish the specified division of work and the reported agreement. They leave actual site practice, the operator present at a given desk, receipt recording permissions, and the cross-organisation path for resolving a mismatch open. [Rajasthan RFP, Quality at Collection Centres and Annexure S §§D(a)–(d), printed pp. 78–80](https://rajswasthya.rajasthan.gov.in/admin/upload/tender_file/2021-25/331%20dt%2007.12.2022%20RFP.pdf), [August 2025 agreement disclosure, public copy](https://bsmedia.business-standard.com/_media/bs/data/announcements/bse/05082025/15e5d30d-6137-4b32-94f7-21f94b343ca8.pdf)
- **ICMR, national guidance.** Good Clinical Laboratory Practices (GCLP) 2021 §§9.1–9.4 describes checking samples on receipt, recording acceptance or rejection with reasons and actions, and communicating rejection and recollection to the authorised recipient. This guides the record trace. It supplies no evidence that either setting uses the specimen exactly as published. The sources describe procedures or specifications. No completed handoff was observed. [ICMR GCLP §9, printed pp. 19–20](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=34)

<a id="identifiers-sites-and-timing"></a>

## Identifiers, sites and timing

| Reference or event | Issuer, recorder and purpose | What remains open |
|---|---|---|
| Patient registration number | The sending facility issues the registration reference, such as **MRD No.** on the dated Safdarjung requisition. The Rajasthan tender describes alternative references for laboratory enrolment. | Which issuer and enrolment cross-reference staff actually see at the receiving lab. |
| Order reference, if assigned | The ordering system or sending unit's reference to the issued instruction. [The Safdarjung blank](field-trace.md#request-fields-in-visual-order) has no labelled box for it. | Whether current paper or digital orders have an identifier and what links a replacement to the original. |
| Receiving-lab accession or work reference | The receiving lab may assign an accession to record its work. SJH §6 calls its shared reference the lab identification number. | Whether the accession and lab identification number are separate at a site, when they are assigned and how many samples one accession can cover. |
| Sample identity and barcode | A label carries a reference associated with the physical sample. The Rajasthan tender says the enrolment identifier and barcode can differ and describes the same barcode across a patient's samples and related paperwork in its proposed workflow. | A shared barcode can establish the grouping it was issued for. Individual container or recollection identity needs further evidence. Local label issuer, scan rules and uniqueness remain open. |
| Dispatch group and sites | The sending site or operator prepares a batch sheet for transport in the Rajasthan specification. The originating clinical unit, collection point, dispatch site and receiving lab can be different places. | Who creates a dispatch reference, what identifies the destination and individual members, and whether the receiving lab reconciles the full group. |
| Collection, dispatch, pickup, receipt and disposition times | SJH §8 distinguishes collection from sample receipt. Rajasthan Annexure S distinguishes dispatch recording and pickup-to-receipt monitoring. Acceptance or rejection is a receiving-lab decision. | Which events are timestamped separately and which record shows the operator, receiving site and time of disposition. A dispatch time gives no evidence of arrival. |

<a id="icmr-specimen-rejection-record-in-form-order"></a>

## ICMR specimen rejection record in form order

Annexure 4 of ICMR GCLP 2021, printed p. 53, is a blank specimen register. The six headers below are reproduced in visual order. The guidance calls for the receiving laboratory to maintain the record. The form leaves the particular role entitled to decide or sign to local procedure. [ICMR Specimen Rejection Record, PDF page 68](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=68)

| Printed header | What the field can establish |
|---|---|
| **S.No.** | Position of the entry in the register. It provides no order or accession scope by itself. |
| **UID No.** | Identifier entered by the laboratory. The heading alone gives no issuer or granularity. Confirm the local meaning and obtain the linked sample record before treating it as a patient or individual-sample identifier. |
| **Type of Specimen** | Category of material received. It neither names the ordered test nor identifies a particular physical container by itself. |
| **Reason for Rejection** | The recorded reason. ICMR §9.3 includes a mismatch between label and request among example reasons. |
| **Remarks** | Space for additional information. §9 calls for reasons, actions and notification. The box does not specify how notice, correction or subsequent collection is linked. |
| **Signature with Name & Designation and Date** | Attribution and date for the register entry. The blank provides no separate receipt timestamp, field for an approving role, or acknowledgment by the treating team. |

There are no dedicated columns for order, accession, dispatch group, site, collection or receipt time, or the identifier of a replacement sample. Those links would need the local requisition, label, collection or dispatch record and laboratory register.

<a id="two-fictional-paths"></a>

## Two fictional paths

**Ordinary sample.** A hospital desk has accepted one routine OPD biochemistry request. In the example the collection entry links the request to one sample at the hospital collection point. The label is checked against the requisition, and the sample is handed to the in-house lab. Its register records arrival and acceptance. In an outside route the dispatch grouping and receiving site would need their own evidence. The example stops at acceptance and does not claim a specific form or scan sequence at Safdarjung.

**Rejected sample with a conflicting label.** The receiving lab has a sample and requisition. The patient reference on the label conflicts with that on the request and the authorised source records cannot confirm that they belong together. In the example the receiver records arrival and a rejection reason, alerts the designated supervisor and sends notice to the originating unit. Safdarjung §6 describes notification to faculty and the clinical unit. §14(a) describes giving the source an opportunity to clarify a mismatch, and the end of §14 calls for reasons to be recorded for rejected samples. ICMR §9 supplies the general record and notification reference. These sources give no local authority to change an unresolved association from a matching barcode or one person's statement. [SJH §§6 and 14, printed pp. 6–8 and 47–49](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Primary%20sample%20collection%20%26%20Handling%20Manual.pdf#page=47), [ICMR GCLP §9](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=34)

**Recollection boundary.** If the original order remains valid and the authorised local process permits reuse, a new collection could be linked to the same request. It would still be a distinct sample history with its own collection, identification, movement and receiving decision. The rejection remains evidence about the first sample. Safdarjung's dated §14 calls a repeat sample a fresh case. This leaves open whether today's site retains the order, assigns a new accession, or requires a new order. Who decides and who links or reviews the replacement are questions for staff.

<a id="barcode-and-rule-checks-before-ai"></a>

## Barcode and rule checks before AI

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs).

A missing or inconsistent readable identifier on the label, requisition or batch sheet is the first exception to assess with an exact, issuer-aware barcode or record check. Compare references only where their documented scopes allow it. A shared barcode cannot prove which of several physical samples arrived. The receiver still needs authority to verify the association and record the decision. Where handwriting obscures a reference, a narrow AI comparison could highlight the line for staff and propose a transcription for verification against the original. Compare it with a manual read, counting missed mismatches, false alerts, review time and unresolved cases correctly left open. A wrong association can send the wrong patient's sample into testing and carry the error into a later report. There is no source evidence of AI use in these settings.

<a id="next-bounded-segment"></a>

## Next bounded segment

The [report verification, release and delivery trace](report-release.md) starts at an available result and ends at evidence of recipient access or unresolved delivery. The [first laboratory tranche synthesis](README.md#first-laboratory-tranche) connects it to the request and sample evidence.

See the [staff question register](../../../research/deferred-field-validation.md#sample-collection-and-receiving-lab-handoff), [source register](../../../research/sources.md#diagnostic-laboratory-intake-evidence) and [research tracker](../../../research/history/research-log.md#next-research-step).

<a id="specimen-and-rejection-home"></a>

## Specimen and rejection home

[Specimen/sample and rejection](entities/specimen-and-rejection.md) synthesizes material/label/movement and receiving-disposition/notification distinctions with exact links back to these tables. Related [request](entities/lab-request.md) and [report](entities/lab-report.md) homes preserve separately evidenced associations.
