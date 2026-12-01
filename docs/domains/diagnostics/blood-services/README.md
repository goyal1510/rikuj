# Blood services

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="blood-centre-storage-unit-and-receiving-hospital-records"></a>

# Blood-centre, storage-unit and receiving-hospital records

**18 November 2026 — candidate inventory accepted with source limits.** This bounded administrative study uses BARC Hospital's own public manual and blanks, a separate national technical manual and regulator material. It does not establish current facility practice or a complete transfusion pathway. The [owning storage-form trace](storage-request-trace.md) is accepted with source and local-applicability limits. No new AI hypothesis; all37 remain U.

<a id="source-roles-and-original-artifacts"></a>

## Source roles and original artifacts

Accessed18 November2026. PDF locators below use physical PDF page first, then printed page. Publication on a current website does not establish current controlled-form acceptance.

| Key /authority | Exact original and inspected scope | What it establishes /limit |
|---|---|---|
| **B — named institution** | [BARC Hospital blood-centre page](https://www.barc.gov.in/bmg/md/html/bloodbank.html); [Blood Transfusion Services User Manual2023–2024](https://www.barc.gov.in/bmg/md/html/bloodbank/BLOOD.pdf),17pp. Cover authorization: Head Pathology Unit /Hospital Transfusion Committee. Administrative portions pp4,7–14,17 /printed3,6–13,16. | Own published service/process account. Landing page reports Maharashtra FDA licensing; licence/approval document and current scope were not inspected. No operation observed. No separate form effective date or successor verified. |
| **B-R — actual requisition blank** | [Cross Match Requisition](https://www.barc.gov.in/bmg/md/html/bloodbank/CROSS_MATCH_REQUISITION.pdf),1p, visually checked. | Patient/ward/physician, components, number of units required, issue/reserve and requester signature/date/time. Sample details must match form. No populated request, sample accession or issued-unit association obtained. |
| **B-E — actual outside-procurement blank** | [Form No1](https://www.barc.gov.in/bmg/md/html/bloodbank/FORM_NO_1.pdf),1p. Manual p10 /printed9 supplies role context. | Doctor-on-duty request for referral letter, patient/consultant/ward, component, units and required date. Local Form1; not another programme's similarly numbered form. Form2 referral is mentioned but its blank was not obtained. |
| **B-S — actual storage/de-reserve blank** | [Storage Request](https://www.barc.gov.in/bmg/md/html/bloodbank/STORAGE_REQUEST.pdf),1p, visually checked. Manual p10 /printed9 identifies treating doctor for lower de-reserve section. | Outside supplier/licence, crossmatch-report date, component/unit, issue/expiry, request signatures; separate de-reserve and blood-bank date blocks. Accepted storage-form trace. |
| **B-A — actual reaction blank** | [Transfusion Reaction Form](https://www.barc.gov.in/bmg/md/html/bloodbank/TRANSFUSION_REACTION_FORM.pdf),5pp; administrative header p1 read, not a full clinical trace. Manual p17 /printed16. | Named patient/ward/physician, bag/unit, expiry, start/completion-or-stop, quantity. Directed to Department of Transfusion Medicine /Blood Centre; notice is not confirmed causation or completed investigation. |
| **N — national technical/programme guidance** | DGHS/MoHFW/NBTC, [Transfusion Medicine Technical Manual, Third Edition2023](https://www.dghs.mohfw.gov.in/uploads/assets/QxrLHZs7kH7VIBtakQ3Xxt7xjy4rfUdzffPWNnam.pdf),463pp; records §3.5 p263 /printed241; storage-centre appendix pp427–429 /printed405–407. [DGHS index](https://www.dghs.mohfw.gov.in/bts.php) dates publication August2023. | Record categories and reproduced storage-approval framework, not BARC adoption or actual linked records. Clinical/technical criteria are outside this inventory. |
| **R — regulator explanation** | CDSCO [Blood Centre index](https://cdsco.gov.in/opencms/opencms/en/BloodCentre/index.html) lists FAQ9July2021; [FAQ for licensing and operation](https://www.cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadBloodBank/Blood%20Centre%20Division_FAQs.pdf),4pp; licensing context p1, component names p4. | Dated regulator explanation, distinct from operative rule text, a granted licence and local SOP. The separate [merged-rule download](https://cdsco.gov.in/opencms/opencms/system/modules/CDSCO.WEB/elements/download_file_division.jsp?num_id=MTQ1OTc=) yielded a194-byte non-PDF response in the inventory pass; rule text was not inspected. No current legal permission determination. |

<a id="facility-and-authority-boundaries"></a>

## Facility and authority boundaries

A **licensed blood centre** and an **approved blood storage centre/unit** are separate documentary roles. N's appendix reproduces GSR909(E),20December2001 /ScheduleK item5B and an approval route involving the State licensing authority, named procurement sources, responsible personnel and supply records. This historical reproduction is not an independently verified2026 legal applicability decision. No named storage-unit approval was obtained.

A **receiving hospital/ward** has patient-request, receipt and administration responsibilities distinct from supplying-centre provenance. A hospital receiving components is not thereby shown to operate a donor service. BARC's outside-component storage form does not establish that its blood centre is the separate regulatory storage-unit category. BARC is the sole named local example here; N/R do not manufacture a second institution's transaction.

<a id="candidate-records-roles-and-links"></a>

## Candidate records, roles and links

“Candidate” does not prescribe a software table. B references retain their local terminology, including “blood bank.”

| Candidate boundary | Documentary foothold and actor | Link or gap to preserve |
|---|---|---|
| **Patient /hospital case record /requesting doctor** | B-R patient name, CHSS No, ward, physician/surgeon; requester signature/time. | CHSS is not proven equivalent to UHID, admission or request ID. Named physician and signing requester are separate prompts. |
| **Patient sample /request** | B manual p4 /printed3 labels name, CHSS and ward; B-R requires matched details. | Sample reference is distinct from patient, request and component-unit identifiers. No local accession blank or accepted discrepancy/correction record obtained. |
| **Component request /quantity /reservation** | B-R component choices, number of units, ISSUE /RESERVE; manual p8 /printed7 describes bag-specific issue entries on crossmatch report. | One request can seek multiple units; requested count is not issued or administered count. Crossmatch report is not ward receipt. |
| **Supplier centre /external procurement** | B-E; manual p10 /printed9: centre staff check availability, issue Form2; relative procures externally. | Supplier identity/licence is explicit in B-S. Referral, procurement, storage acceptance and reimbursement receipt are different evidence. Form2 and actual supplier transaction missing. |
| **Physical component unit /label /expiry** | B-S component, BLOOD UNIT NO, blood group, issue and expiry dates. | Unit identifier differs from component type, report date and patient reference. Printed singular bag does not prove a universal one-form-per-unit rule. |
| **Stock /issue /consumable batch** | N p263 lists master, issue, components-supplied, bag/reagent and purchasing records. | Unit/bag serial, utilization issue number, quantity in mL and manufacturer batch are distinct. BARC stock/issue-register blanks were not obtained. Expiry is not evidence of stock reconciliation or discard. |
| **Storage acceptance /de-reservation** | B-S requester sections, reason/date and FOR BLOOD BANK acceptance/issue/sent-back dates. Treating-doctor role comes from manual p10. | Patient allocation change differs from physical return, acceptance for reuse and issue to another patient. No decision authority or final disposition established by the generic “utilize” request. |
| **Issue /transport /ward receipt** | B manual p9 /printed8 requires issue note in patient file and describes collection/ward transport. | Collector acknowledgement, dispatch log, transport record and signed ward receipt blanks missing. “Sent” is not received. |
| **Administration traceability** | B manual p13 /printed12: patient case-file component/volume, donation number/group per unit, start/completion and responsible signature. | Issue does not prove administration; quantity requested differs from volume recorded. Current authorization and actual bedside/file association unverified. |
| **Unused return /reissue /discard** | B manual p14 /printed13 separates return conditions and post-transfusion disposal. | No return register, acceptance decision, reissue linkage or unused/expired-unit discard record obtained. Post-use waste disposal is not the same event as pre-use stock discard. No technical eligibility rule adopted here. |
| **Reaction notification /investigation ownership** | B-A +manual p17 direct form to blood centre; manual assigns receipt/work-up there. | Report, acknowledged receipt, investigation and closure remain separate. Sender's precise delegated role and actual response/closure proof unknown. |
| **Donor provenance /access** | N p263 separately lists donor/master records and protects donor/recipient confidentiality. B landing lists donor services. | Provenance linkage does not authorize copying donor identity/testing into the patient file or giving ward staff donor-record access. No local access/delegation specimen inspected. |

R p4 names pooled components and packed-red-cell aliquots. That supports possible variants, **not** an inspected parent–child/pool-member label or record. Split/aliquot/pool identifiers, source-unit linkage, quantities and reconciliation remain uninspected; no one-donation→one-unit assumption or inferred pooling procedure.

<a id="reuse-and-specific-missing-evidence"></a>

## Reuse and specific missing evidence

**Plain-language pathway, saved evidence only —19 November2026.** Here the material has its own identity: a requested component/type and quantity are not the particular units issued, received or recorded against a patient. Patient/CHSS/stay references, sample/request references, supplier centre and component-unit identifiers serve different purposes. Requested, reserved, issued and patient-file entries do not establish the same activity. [Local candidate distinctions](#candidate-records-roles-and-links), [storage-form patient references](storage-request-trace.md#patient-reference-group).

BARC's2023–2024 service manual and public blanks describe requesting doctor/ward, supplying centre and blood-centre staff roles. Its outside-procurement/storage form and de-reserve section have separate requester/action areas. A treating-doctor request to change allocation, a blood-bank action date and physical return/accepted receipt are distinct; none implies reuse, reissue or final disposition. [Requester context](storage-request-trace.md#storage-request-and-requester-group), [de-reserve boundary](storage-request-trace.md#conditional-de-reserve-group), [record relationships/gaps](storage-request-trace.md#relationships-the-blank-supports-and-leaves-open).

Licensed blood centre, regulatory storage-unit category and receiving hospital/ward are not interchangeable. BARC's published licensing statement is not an inspected current permission; national2023 guidance and dated regulator explanation are separate sources, not a joined transaction. Current forms/delegates, actual issue/ward receipt, patient-file association and accepted return/discrepancy remain unproved. Component issue does not prove administration, and return or notification does not prove accepted closure. No handling/testing/clinical instruction or donor-record access follows. Existing fiction remains unextended. [Exact scope/version limits](#source-roles-and-original-artifacts).

**Two later staff questions; no interview/private access authorised:**

- What evidence links each requested and issued unit to the correct patient/stay and actual ward recipient, separately from the patient-file entry?
- For a changed allocation or return, who acknowledges actual custody/quantity and accepts the unresolved difference or recorded disposition?

Reuse [patient/person](../../patient-access/registration/entities/patient.md), [facility/party roles](../../organisation/facilities/entities/establishment-parties.md), [record authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md) and the [existing operational homes](../../catalogue.md#operational-entity-group) for workforce, stock, assets and disposition. Laboratory request/specimen concepts are a navigation analogy, not authority for blood-component compatibility or release. Blood-specific candidate boundaries stay here; observed storage fields belong in the linked trace.

Local questions for later evidence: which controlled forms and licence/approval scope apply; who accepts request/sample discrepancies; how each requested unit links to supplier/stock/issue/ward receipt and patient-file entry; who decides returns, de-reservation, reissue and discard and records the result; who receives and closes reaction notices; and who may access donor provenance? No staff contact or private record is requested or obtained in this pass.

<a id="recommended-next-artifact-and-review-stop"></a>

## Recommended next artifact and review stop

The accepted selection is **B-S, the one-page storage form**, with B manual p10 /printed9 role context. [Visual-order fields, relationships and two fictional unresolved cases](storage-request-trace.md) are accepted with source and local-applicability limits. Physical return, reuse-decision and final-disposition proof remain missing. B-R remains a separate request/sample/quantity artifact, not traced here.

Terminology correction: our candidate label now uses patient /hospital case record /requesting doctor; printed source labels are unchanged. Inventory acceptance does not validate current local practice. No further artifact trace, live operation, implementation, commit or push.
