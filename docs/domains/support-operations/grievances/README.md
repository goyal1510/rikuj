# Grievances

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patient-feedback-and-grievance-candidates"></a>

# Patient feedback and grievance candidates

**18 November 2026 - candidate inventory approved at its bounded source scope.** Main set: AIIMS Bathinda's public grievance entry, citizen charter and committee order. One comparator: Saideep's patient-relations manual. These establish prescribed records/routes, not actual complaints, response delivery or effective resolution. Product/customer remains open; all **37 hypotheses remain U**. Research/local documents only; no actual patient/staff complaint, identity, contact, submission, private status lookup, medical/legal advice, implementation, commit or push. The first facility-utilities tranche is accepted; further generic utilities searches wait for a concrete local lead.

<a id="originals-editions-and-currentness"></a>

## Originals editions and currentness

| Source | Exact original and checked scope | Limits |
|---|---|---|
| **B1 - AIIMS Bathinda public form** | [Grievance Form](https://aiimsbathinda.edu.in/GrievanceForm.aspx), observed 18 November 2026. Initial blank, patient-care category/attendant branch and empty status-lookup panel inspected in browser; screenshots checked. | HTML has no verified form revision/effective date or pagination. Category choices only, no personal values, CAPTCHA solution, OTP request, submission or status query. Visibility is branch-dependent; search extraction includes hidden controls and is not the rendered form order. |
| **B2 - same institution's committee authority** | [Committee page](https://www.aiimsbathinda.edu.in/Committees.aspx) links [one-page office order](https://www.aiimsbathinda.edu.in/PDFs/Committee_Grievance_Redressal.pdf), **20 August 2026**, referencing Ministry letter of 19 August 2026. Full scan visually checked. | Public page/order agree on committee roles and monthly review. This is a constitution/review order, **not a complete individual-grievance handling SOP**. Current listing checked on 18 November; no exhaustive proof that no later internal delegation exists. |
| **B3 - same institution's public route/acknowledgement** | [Citizen charter](https://aiimsbathinda.edu.in/CitizenCharterDetail.aspx), complaint/grievance section and control-room section, accessed 18 November 2026. | Undated web text; acknowledgement is a stated commitment, not a receipt specimen, response deadline or proof of performance. No other charter's rights or legal remedies imported. |
| **S - sole comparator, Saideep Hospital** | [Institution-hosted manual](https://saideepnabh.in/wp-content/uploads/2026/07/Patient-Guest-Relation-Manual-updated-pdf.pdf), linked from [patient-relations page](https://saideepnabh.in/pro/). 26 PDF pages; **SDH/PGR/4.6 and /4.7**, Issue01, Rev02, **1 January 2026**. Feedback pp21-23/section pages1-3; complaints pp24-26/1-3. Relevant pp22-26 visually checked. | Publication path is not revision evidence; section headers supply dates. Website extraction of the linking page failed, but its HTML link and original PDF were retrievable. Named register/visit/feedback formats are referenced; **actual blanks are not enclosed in this 26-page copy**. No Bathinda process or current executed practice inferred. |

PDF reproducibility (retrieved 18 November 2026; originals unchanged, owned temporary copies removed after checks): B2 **328,585 bytes**, SHA-256 `22dc24ae4b7e59a4446a35ba66004f584af9841e4024ea47a88c82060a5d6860`; S **3,680,781 bytes**, SHA-256 `aba91dcf2f5a807db67b116312b545f21832a83efbc555ac962e807f983aff27`. Live B1/B3 are dated observations, not immutable editions. Education/staff-only grievance forms were not substituted for patient handling; no second comparator retained.

<a id="plain-documented-routes"></a>

## Plain documented routes

**Bathinda:** a user may lodge a grievance through the website or duty office in the Hospital Administration control room; B3 promises acknowledgement. B1 distinguishes submitter categories and provides a reference/mobile-based status lookup. B2 assigns Executive Director as committee chair, Medical Superintendent as vice-chair, Hospital Administration's nodal officer/member-secretary and clinical/security members. It schedules review in the **third week of each month** for pending grievances/appeals, disposal quality, timeline compliance, recurring issues and corrective measures. This is a committee cadence, **not an individual response SLA**. No meeting minutes or actual handling history inspected. The committee page states complaint/enquiry confidentiality; access roles and authorized disclosures remain unspecified.

**Saideep, separately:** patient counselor coordinates complaints in duty hours; night manager coordinates at night. Registers, visits and locked boxes are entry routes. The counselor discusses issues with departments and follows up action effectiveness with patients on later visits. Recurring issues go through unit in-charges, monthly reports to CMD/ED and quality review. Feedback sealing/box-opening restrictions name the counselor; they do not establish all staff-record access rules. Feedback analysis is separate from complaint handling. No complete escalation, appeal, response-receipt or closure blank is supplied. These are prescribed responsibilities, not demonstrated acknowledgement, accepted review or resolved cases.

<a id="candidate-records-observed-fields-and-gaps"></a>

## Candidate records observed fields and gaps

A candidate can be a section, note or relationship rather than a new software table. Exact selected B1 labels are bold; other entries paraphrase observations. This inventory stops before a full visual field map.

| Candidate | Observed source / actor | Relationship and specific missing evidence |
|---|---|---|
| Complainant, patient and representative | B1 **Name**, **Father Name**, **Email**, **Mobile**, **Grievance Submitted By**; patient/attendant choices. Attendant branch shows **UHID / CR No. / Admission No.** and **Relation with Patient**. | Submitter identity is distinct from the patient's hospital case record. A relationship assertion is not verified authority to obtain records, decide care or accept a remedy. Identifier types are not proved equivalent. No separate patient-name field observed in this branch. |
| Identifiable complaint versus anonymous feedback | B1 visibly marks identity/contact prompts mandatory; no anonymous option observed. S describes sealed feedback and restricted opening. | Do not infer every channel rejects anonymous information. An anonymous survey/box note is not necessarily a trackable identifiable complaint; confidential identity is not anonymity. Local representative/anonymous handling rules remain needed. |
| Language and communication channel | B1 email/mobile and website language widget; B3 website/control-room route; S written/verbal/box/visit routes. | No preferred reply language/channel field observed. A translation widget is not a recorded communication preference. Mobile possession or relationship does not establish authority to disclose patient/staff information. |
| Linked service, date, department and bill | B1 **Grievance Related To**, conditional **Sub-Category**, clinical/service and fee-related options; patient-record reference in relevant submitter branch. | No separate service-date, department, bill/invoice/receipt or disputed-amount field observed. Category choice is an allegation/topic, not evidence of negligence, denied entitlement or overcharge. Supporting records need their own references and permitted access. |
| Description and requested outcome | B1 **Subject** (60-character limit) and **Message**. | No distinct requested-resolution or evidence-upload control observed in inspected branch. Narrative may describe an outcome sought, but does not establish approved remedy or mandatory content. |
| Receipt and acknowledgement | B3 commitment; B1 status panel asks for complaint reference and mobile. | No generated reference, acknowledgement timestamp, actual delivery or recipient receipt verified. An empty lookup control does not prove a complaint was registered or its result communicated. |
| Allocation, accepted reviewer and investigation | B2 committee roles/review; S department discussion/counselor coordination. | Role appointment is not acceptance of a particular case. No individual allocation acceptance, evidence request, investigation report, conflict handling or approval blank inspected. Staff allegations and clinical records need source-specific access/authority. |
| Action, approval and communicated response | B2 corrective-measure review; S patient follow-up. | Proposed action, approved action, performed action, sent response and received response are different evidence. No final decision/reply/signature/receipt specimen or category-specific deadline verified. Do not merge S follow-up into B. |
| Acknowledged answer, satisfaction, escalation and closure | B2 reviews appeals and pending cases; B1 offers status checking. | Response receipt is not satisfaction or agreement. Appeal/reopen submission route, delegated final decision, closure conditions and acknowledged unresolved owner remain unknown. A closed label would not prove the complainant received an answer. |
| Survey score, recurring analysis and effectiveness | S distinguishes individual visits/registers from feedback/complaint analysis and quality review. | Survey rating, individual grievance resolution, completed corrective action and prevention effectiveness differ. No actual score, complaint frequency, cost, staff effort, patient impact or demand measured here. |

<a id="discovery-variants-and-reused-homes"></a>

## Discovery variants and reused homes

An **unpaid charge dispute** would need the correct patient/case, service, bill version, disputed lines, allocation history, outcome sought and authorized response; a **refund complaint** additionally needs any approved refund, actual payment and allocation evidence. An open complaint does not cancel a bill, authorize withholding or prove a refund was paid. These are later evidence questions, not financial/legal advice. B1's fee-related choice establishes a place to describe a concern, not a refund workflow.

A **clinical/service grievance** would need the reported service/date/department, complainant's account, permitted supporting evidence, accepted reviewer and attributable reply. No treatment quality, fault, compensation, consent validity or escalation priority is adjudicated here. Link an incident, insurer appeal or legal claim only with actual supporting authority/records; each retains its own process.

Reuse [patient/admission and bed allocation](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [bill](../../finance/self-pay/entities/bill.md), [receipt/allocation/refund](../../finance/self-pay/entities/receipt-allocation-and-refund.md), [record-release/representative authority](../../../platform/records/entities/release-authority-custody-and-hold.md), [workforce responsibility](../workforce/entities/engagement-assignment-return-and-attendance.md), [incident/action/verification](../incidents/entities/incident-investigation-action-and-verification.md) and [engineering complaint distinction](../utilities/complaint-log-trace.md). New distinctions: complainant versus subject/authorized recipient; receipt of answer versus satisfaction; individual resolution versus trend analysis/effectiveness. No new entity page yet.

<a id="recommended-actual-artifact-and-review-stop"></a>

## Recommended actual artifact and review stop

The approved artifact is **B1's public patient-care/attendant branch**. The [owning live-form trace](bathinda-form-trace.md) is accepted with source limits, preserving exact rendered grouping, required marks/limits and separate status panel, plus documentation-only refund correspondence. B2/B3 supply institution-specific role/acknowledgement context; S remains the sole comparator with missing blanks. No later artifact started.

Ordinary references, representative verification and correspondence history remain the baseline. No measured advantage or new AI hypothesis.

Later local questions: current accepted complaint/acknowledgement/reply/closure records; anonymous and representative verification; preferred reply language/channel; allowed patient/staff disclosures; accepted case owner and evidence access; billing/refund delegation; category-specific deadlines with clock rules; proof of communicated/received response; appeal/reopening and unresolved transfer; links to incidents and corrective-effectiveness review; measured volumes, effort, costs and unmet demand. No contact initiated.

<a id="bounded-complaint-follow-through-specimen-gap"></a>

## Bounded complaint follow-through specimen gap

**19November2026 — row23 narrow public-artifact pass parked; broader questionPARTIAL.** Saved grievance inventory/Bathinda entry trace and incident inventory/action trace/synthesis were read first. Existing Bathinda entry/status controls, committee-review roles, Saideep follow-up instructions and DGHS compound action/follow-up prompt already distinguish reporting, investigation, proposed/accepted action, implementation, effectiveness, communicated answer and closure. Those concepts are reused, not another discovery or new model.

The precise remaining documentary gap is an **institution-owned unpopulated patient-grievance action/reply/disposal/review record**, with attributable follow-through authorship or receiving/review/closure meaning. The initial entry/status form and general action-policy text do not provide that layout. Actual owner acceptance, action performance, reviewed result, authorized response receipt or reopening would still require separate evidence even if such a blank were obtained. Complaint response and incident-effectiveness closure remain distinct.

**Exact approved/executed discovery ledger:** two broad query objects once together, no domains restriction or site tokens:

```json
[
  {"q":"India hospital \"patient complaint\" \"action taken\" \"form\""},
  {"q":"India hospital \"grievance\" \"closure\" \"register\""}
]
```

**Zero primary candidates opened; zero new institution/specimen families adopted.** Results screened for the narrow Indian institutional blank/register requirement: visible leads included foreign action/complaint forms, Indian policy/brochure statements that registers should exist, standards guidance, secondary/vendor/student material and populated judicial/case material. None supplied a fitting new original to open within this pass. No case values, identities, allegations, advice, timelines or source-claimed duties copied/adopted; no public populated case opened. This is a bounded selection outcome, not proof that follow-through forms or local processes do not exist.

Bathinda/AIIMS management/incident-action families were not reopened, and no generic policy substituted for the missing specimen. No new query, retry/alternative host, third party, account/status lookup, submission, contact, private records or PDF/download/render inspection. Existing fictional correspondence/actions were not expanded. No new file/entity, product status/permission model, clinical/HR/legal blame, schema, implementation or Git operation; all37hypotheses remainU. Detailed ledger stays here; [row23](../../../research/coverage-review.md#online-23) records the finite outcome only. Temporary edit/check artifacts removed after navigation validation. Stop for review without another example/source/area.
