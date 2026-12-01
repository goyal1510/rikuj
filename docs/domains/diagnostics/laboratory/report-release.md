# Report release

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="laboratory-report-verification-release-and-delivery"></a>

# Laboratory report verification, release and delivery

Start with an available result from a routine OPD request. Follow its verification, authorisation, release and delivery to an appropriate recipient. Stop at evidence the recipient received or could access the released report, or at unresolved delivery. Laboratory processing and the treating team's later clinical review are outside the trace.

<a id="new-roles-and-records"></a>

## New roles and records

| Candidate | What it represents |
|---|---|
| Test result entry | One test's recorded value or finding, with its unit when applicable. A report can contain several entries. |
| Verifier and authorised signatory | Verification is a check of the result and its association. Authorisation is approval for issue by the responsible laboratory role. One person may perform both, subject to local procedure. A signature attests to the report. |
| Report and version | The laboratory's issued artifact. An original and an amendment can refer to the same sample and request and still represent different issued reports. |
| Release and availability | Release is the step that makes an authorised report eligible for distribution. Availability is evidence that a particular version can actually be retrieved by an intended recipient. |
| Sender, intended recipient and delivery record | The person, system or counter distributing the report, the intended patient or clinical recipient, and evidence of the channel and attempt. The ordering doctor, receiving facility and patient are separate roles. |
| Receipt, delivery exception and acknowledgement | Evidence of receipt or access by the appropriate recipient, or of attempted delivery left unresolved. An explicit acknowledgement identifies the recipient and version they acknowledged. A later clinical review is a separate activity. |

The [request](field-trace.md) and the [sample and receiving decision](sample-handoff.md) remain separate source records.

<a id="icmr-reporting-form-in-visual-order"></a>

## ICMR reporting form in visual order

The primary artifact is ICMR's **Annexure-5: Reporting Format**, Good Clinical Laboratory Practices (GCLP) 2021, **2nd edition**, printed p. 54. It is a national blank specimen. The labels below follow the page from top to bottom, left to right within a row. Section 11 describes additional expectations for released reports. [ICMR blank report, PDF page 69](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=69), [§11, printed p. 22](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=37)

| Printed label | What it can establish and what remains open |
|---|---|
| **Lab Name/No. (if any)** | Laboratory identity or reference as labelled. The qualifier is printed. The box does not define a report number or accession. §11.4 expects the laboratory name and address in the report. |
| **Name** | Patient named on the report. A name by itself does not establish the patient-request-sample link. |
| **Age**, **Sex** | Patient particulars as labelled. The form does not show which registration record supplied them or who checked them. |
| **UID/OPD No.**, **Referred by:** | Patient or visit reference as labelled and a referral attribution. §11.1 calls for a unique patient identifier. The blank does not define the number's issuer or how the referrer is verified. The person who referred the patient may differ from the person who receives the report. |
| **Date of specimen collection** | Date attributed to collection. §11.2 also calls for collection time. The blank has no dedicated collection-time field. |
| **Date & time of specimen receipt** | When a specimen reached the lab, provided the entry is linked to that specimen. Acceptance and rejection belong to the receiving record. |
| **Date & time of Report** | A report timestamp. The blank does not define its relation to signing, release or dispatch. §11.3 separately refers to when testing was done and when the result was reported. |
| **Test Name** | Identifies the examination reported. The issued requisition is the evidence of what the doctor requested. |
| **Method used** | Documents what the laboratory identifies as its method. This trace considers the field as provenance. |
| **Test Result** | Individual value or finding documented for the named test. §11.6 expects measurement units where applicable. The specimen provides no separately labelled unit box. The [Safdarjung dated result grid, p. 62](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Primary%20sample%20collection%20%26%20Handling%20Manual.pdf#page=62) gives **Result** and **Unit** separate columns. |
| **Reference Interval** | Comparison information supplied by the laboratory. It is a separate entry from the patient's result and unit. |
| **Interpretation** | Space for an interpretation carried by the report. The blank provides no later treating-team review or action record. |
| **Date of reporting** | A reporting date printed separately from **Date & time of Report**. The blank does not say what each date means if they differ. |
| **Authorized Signatory** | Attestation by the authorised laboratory role described in §11.7. A completed signature can identify the signatory. It does not identify every person who verified the result, made it available or transmitted it. |

The specimen has no dedicated box for a sending order reference, accession or sample barcode, report version, release event or receipt. A local register or system would need to link the specific report and test entry to the issued request and the accepted sample. Its identifiers and permissions remain open.

<a id="verification-release-and-delivery-evidence"></a>

## Verification, release and delivery evidence

| Step | Evidence and limits |
|---|---|
| Verify and authorise | The Rajasthan tender treats report verification as a timed step distinct from electronic receipt at the facility in its service-level indicators (Annexure P, KPI 2, printed pp. 98–99). ICMR §11.7 expects an authorised signature. The dated Safdarjung §6(c) describes technicians checking worksheets and records and performing assigned work through dispatch. It leaves the routine sign-off and verification split open. |
| Amend | ICMR §11.8 calls for amendment authority to be specified in an SOP, an appropriate comment on an amended release, and recording the reason for editing. §22.4 addresses storing released reports. These provisions support asking how the two versions and their release histories are retained. They give no evidence of a local versioning or redistribution procedure. |
| Release and make available | The report artifact can show its signatory and dates. To establish release and availability, seek a status or release entry and evidence of access by the intended recipient to that version. An uploaded report can be available to an authorised account while delivery to a patient or clinician is still unresolved. |
| In-house dispatch | Safdarjung's public Pathology page, Central Collection Centre subsection, describes dispatch of routine pathology reports to OPDs the next morning. Its dated manual §6(c) describes assigned technician work through dispatch. The route for a particular biochemistry report, the actual sender, and what shows receipt remain open. |
| Contracted dispatch and delivery | Rajasthan's tender Annexure S §§D(e)–(g), printed pp. 80–81, specifies upload by the contractor, sending to the registered mobile and email if provided, email to health facilities and printed report handling at government facilities. The agreement disclosure reports execution. The documents leave the site-level release authority, failed-send response, portal access evidence and clinician acknowledgements open. |
| Receipt and acknowledgement | A facility mailbox or queue receipt supports delivery to that facility. A verified collection record or authenticated access event could support receipt by the patient or treating team, depending on whom it identifies and which version it shows. An explicit acknowledgment by the clinician is stronger evidence of their receipt. A dispatched PDF, upload, print event or notification by itself gives no such acknowledgement. A clinical review is a later entry. |

Sources are the [ICMR GCLP release and amendment provisions](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=37) and [laboratory records provision](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=61), [Safdarjung Pathology, Central Collection Centre](https://vmmc-sjh.mohfw.gov.in/pathology) and [dated manual §6](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Primary%20sample%20collection%20%26%20Handling%20Manual.pdf#page=6), and [NHM Rajasthan RFP](https://rajswasthya.rajasthan.gov.in/admin/upload/tender_file/2021-25/331%20dt%2007.12.2022%20RFP.pdf) and [agreement disclosure, public copy](https://bsmedia.business-standard.com/_media/bs/data/announcements/bse/05082025/15e5d30d-6137-4b32-94f7-21f94b343ca8.pdf).

<a id="two-fictional-report-paths"></a>

## Two fictional report paths

**Ordinary in-house delivery.** A laboratory result is available from one accepted sample linked to the original OPD request. In the illustration, an authorised laboratory worker checks the patient, sample, test, value and unit. An authorised signatory approves the report and it is released to the ordering OPD. A receiving entry identifies the released version in that OPD's queue. This illustrates receipt by the intended clinical unit. Whether a particular clinician acknowledged or reviewed the report would need separate evidence. The example does not claim an actual Safdarjung queue or sign-off procedure.

**Amendment with unresolved delivery.** An outside lab has released a first report to the referring facility. A documentation discrepancy is discovered. An authorised role issues a dated amendment with a reason and comment, linked to the same verified request and sample in this fictional case. An attempt to notify the referring facility fails. The original version and its initial receipt, the amendment's authorisation and release, and the failed attempt remain distinct. Until evidence shows the appropriate recipient could access or received the amendment, its delivery remains unresolved. Whether a site retains the original for audit, marks it superseded in each channel or follows up with someone who received the first copy remains open. [ICMR GCLP §§11.8 and 22.4](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=37)

A rejected sample has its own receiving history. Safdarjung's dated §14 describes a rejection report with a reason and **Test Not Reported**, and treats a repeat sample as a **fresh case**. If a later sample produces a result, link the report only to the verified accepted sample. Whether that sample uses the prior order or a new order or accession remains a local question. A later result from a repeat sample and an amendment to a report about the same sample are different events. [Safdarjung §14, printed pp. 47–49](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Primary%20sample%20collection%20%26%20Handling%20Manual.pdf#page=47), [sample handoff and recollection](sample-handoff.md#two-fictional-paths)

<a id="ai-assessment-for-reconciling-delivery-records"></a>

## AI assessment for reconciling delivery records

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs).

Test one administrative task: helping staff locate the report version mentioned in a scanned dispatch or receipt record. Compare exact report, version and recipient identifiers and structured transfer of delivery status with source-linked reading of legacy paperwork. In the assisted comparison, the draft points to the relevant line and transcribes the visible reference without changing the report, delivery record or recipient. An authorised staff member checks it against the original document and the released version and leaves ambiguous evidence unresolved. The responsible laboratory and treating teams retain authority for authorisation, clinical interpretation and action.

Use fictional records with similar identifiers, a failed send and an acknowledged original followed by an unacknowledged amendment. Measure time to verify the evidence, wrong-version or wrong-recipient associations, and false confirmations of delivery. Wrong associations can disclose information to the wrong recipient or leave someone relying on an earlier report. The sources give no evidence of local AI use or local error rates. [ICMR ethics guidelines](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR)

See the [first laboratory tranche synthesis](README.md#first-laboratory-tranche) and [staff questions on release and delivery](../../../research/deferred-field-validation.md#laboratory-report-release-and-delivery).

The [fictional shift-change report path](../../hospital-care/nursing/endorsement-trace.md#one-fictional-pending-report-through-shift-change) applies these release, receipt, acknowledgement and version distinctions to a pending item and later amendment.

The [late report after discharge-paper receipt](../../hospital-care/discharge/summary-trace.md#late-report-after-first-version-receipt) preserves report provenance and separates lab amendment from any authorised discharge-summary revision and recipient acknowledgement.

<a id="entity-and-discharge-navigation"></a>

## Entity and discharge navigation

[Lab report home](entities/lab-report.md) links this form and delivery evidence; [request](entities/lab-request.md) and [patient](../../patient-access/registration/entities/patient.md) are separate associated concepts. Follow the [discharge late-result/revision example](../../hospital-care/discharge/summary-trace.md#late-report-after-first-version-receipt) for the downstream distinction: original-summary receipt does not prove receipt/review of an amended lab report. That trace links back to this release evidence; the fictional cross-source comparison is not observed interoperability or a new policy.

<a id="source-fidelity-recheck"></a>

## Source-fidelity recheck

On 18 November 2026 the [five-claim check](../../../research/history/navigation-review.md#five-claim-source-fidelity-check) re-opened PDF p3 (2021, 2nd edition) and the full Annexure-5 blank, printed p54 / PDF p69. The existing corrected blank locator and distinctions among laboratory/UID references, specimen/report dates and signatory are supported. The URL filename's 2020 is not the edition; PDF p37 is §11 guidance rather than this blank. No local issued report or receipt is established.
