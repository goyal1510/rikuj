# Up 108 transport handover candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="uttar-pradesh-108-transport-and-receiving-handoff-candidates"></a>

# Uttar Pradesh 108 transport and receiving-handoff candidates

**18 November 2026 — U1/U2 accepted only at provenance and selected historical contract/reporting scope.** One state EMS primary family, four domain-hint/malformed-domain query attempts, two retained official records, no comparator. Selected historical contract clauses and reporting elements are informative; no usable patient-care/dispatch/trip/handover blank, actual transport record or joined dispatch-to-receiving-care chain obtained. No deeper trace/scenario or another family started. All37 AI hypotheses remain U.

<a id="existing-evidence-read-first"></a>

## Existing evidence read first

Read the [referral/receiving owner](entities/referral-and-receiving-acceptance.md), [ICU checklist trace](../../domains/hospital-care/icu/transfer-checklist-trace.md), [emergency packet/acceptance owner](../../domains/hospital-care/emergency/entities/emergency-reference-packet-and-acceptance.md), [CRH candidates](ambulance-administration-candidates.md) and [allowance trace](ambulance-duty-claim-trace.md). They distinguish referral/bed communication, patient receipt, packet custody/review and accepted responsibility. CRH D remains an employee reimbursement claim, not a patient-trip record. These are existing homes, not comparators newly adopted into this state family.

<a id="candidate-inventory-provenance-and-access"></a>

## Candidate inventory provenance and access

| Candidate | Original and inspection | Fitness and edition limits |
|---|---|---|
| U1 | [NHM Uttar Pradesh EMTS Cell108 index](https://nhm.up.gov.in/Home/EMTSCell108), item2 links U2. Readable HTML18November2026. | Provenance route, not a clinical SOP/current service or adoption certificate. Footer year2019 does not date the linked agreement or prove currentness. Other listed agreements not opened. |
| U2 | [108 EMTS Agreement, East Cluster](https://nhm.up.gov.in/assets/site-files/108%20EMTS%20Agreement%20%28East%20Cluster%29.pdf), selected pages below. |190-page scanned contract package: cover April2019, bid reference UPMSCL/EQ/RFP/RFQ/15/25/R-Ten. PDF3/printed1 states15April2019 effective date and names the UP Governor through DG Medical/Health Services as Authority,108 Emergency Medical Transport Services East (UP) as Service Provider, and GVK EMRI as selected bidder/confirming party. Visible signatures/stamps are document marks, not patient-trip approvals or a legal-validity adjudication. No2026 operative edition/amendment/adoption established. |

U2 normal web opening/clicking failed because44,052,447 bytes exceeded extraction size. Normal original download succeeded; SHA-256 `bc5ea15834372dd4875a4ef4424b4a9ab2fb783b5565e1347a665d3118e14c60`. No text layer extracted by pypdf. Local low-resolution OCR across190 pages was a locator aid only, with errors; not a full substantive review. Cover/first8-page contact sheet inspected; nine relevant full pages rendered at1900-pixel longest side and visually read: PDF3,28,86,88–90,93–95. Printed locators below derive from those images, not web OCR's inconsistent pagination. No populated patient/crew record collected. Temporary source/OCR/renders removed after checks.

<a id="selected-clauses-and-record-candidates"></a>

## Selected clauses and record candidates

**Contract assertions, not observed execution:** PDF28/printed25 §8.1.2(x) routes an admitted patient's interfacility request from the medical officer to ERC for dispatch. PDF88–90/printed85–87 §3.3 requires later SOP development/approval, including dispatch, vehicle-unavailable, interfacility and transport-refusal topics; its hospital-to-hospital outline calls for a duty doctor's written referral. These are headings/instructions to develop protocols, not the approved detailed SOP itself. No universal planned, maternal or all-India eligibility pathway follows.

PDF93–94/printed90–91 Schedule4 §4.2 names operational/clinical records. It requires a PCR copy at the receiving hospital upon patient delivery, another retained by the operator, and forwarding by a designated field/medical officer to district CMO/CMS for verification. It does not supply the receiving clinical team's acceptance blank.

PDF95/printed92 contains a reporting data-element list, not ruled fields or a completed trip: unit reference, location/category, call receipt, dispatch, en-route, scene, hospital-bound, hospital-arrival and next-call availability clocks, outcome, destination and patient count. Short printed labels include **Unit identifier**, **Time call received**, **Time call dispatched**, **Receiving hospital** and **Outcome (dry run, transport)**. These identify reporting prompts only; no enforced requiredness, populated dates or actual receipt shown. PDF86/printed83 §3.1.1 separately defines contractual response timing from ERC call end to reported nearest public access-point arrival, or cancellation. No target quoted/calculated as observed performance. Different clocks must not be silently substituted.

<a id="actors-associations-and-missing-receiving-work"></a>

## Actors associations and missing receiving work

Candidate actors remain distinct: referring facility/doctor and requester; person needing transport and accompanying person; controller/dispatch staff, crew and vehicle; receiving facility, receiving care team and document recipient; district verification role. A source-named medical officer receiving a PCR for verification need not be the team accepting clinical responsibility. Neither a caller, accompanying person, phone contact, name, signature nor dispatch label establishes guardian status, clinical/legal authority or consent. No universal permission or staffing matrix inferred.

The missing chain is request and accepted assignment → correct origin/person/episode association and actual contact → patient/packet transport → attributed destination receipt and review → accepted pending responsibility → completed/reportable work. This is a statement of missing evidence, not a prescribed sequence or event/status model. Do not invent assignment acceptance, bedside contact, clocks, transport performance or receiving acceptance to connect the publication. Dispatch, arrival, delivery assertion, PCR left, verification, care accepted and next-call availability are different evidence.

Patient, referral, trip and dispatch references, vehicle registration/unit reference and allowance/payment reference are not interchangeable identifiers. The inspected reporting list does not prove their actual association, a unique patient-trip count, correct source/version, complete packet or authorized access. Vehicle/crew availability, authorized scope, equipment and ready service also require their own evidence; neither a contract nor a reported availability timestamp verifies readiness. No equipment list, clinical values, handling/resuscitation directions or risk list reproduced.

Refusal, busy-vehicle and rejection appear as protocol-development topics, not an inspected executed exception path. Contract reporting mentions cancellation/interruption, but supplies no established correction, diversion, failed-destination-handoff or responsibility-escalation record here. A transport outcome is not proof of treatment received. Destination capacity/bed confirmation, notified receiver, accepted task/packet discrepancies and ownership of unresolved work remain missing, rather than presumed failures.

<a id="search-boundary-and-next-review"></a>

## Search boundary and next review

Checked against the saved `tools.web__run` arguments in this chat: **all four actual strings lacked the `site:` operator, and no explicit `domains` filter was supplied. These were domain-hint/malformed-domain query attempts, not domain-restricted searches.** All four consume the budget; none rerun. This limits search coverage, not U1/U2 official provenance. Actual strings: `site.gov.in ambulance "patient care record" "handover" tender pdf`; `site.gov.in "108" "trip sheet" ambulance pdf`; `site.nhm.up.gov.in "108" "Patient Care Record" handover`; `site.nhm.up.gov.in "108" "East Cluster" agreement`. Snippets located U1/U2; IIT/Tamil Nadu, other states/operators, unofficial uploads and audit findings surfaced but were not adopted, opened as comparators or used as findings. No retry of exhausted families; no live booking/call, contact, private record or authentication.

Accepted only as provenance and selected historical contract/reporting evidence, without current approved SOP, usable blank, observed performance or actual receiving-care chain. Root reviewed this owner; no independent original-page inspection by root is claimed. Missing blanks mean not obtained, not that none exist. No full-package trace, further UP agreement/audit or scenario now. Later specifically authorised local questions concern operative source/SOP and edition, linked references and clock definitions, communication/capacity confirmation, actual PCR/packet copy history and attributable receiver/accepted pending work. Ordinary source attribution, correct associations and human communication precede AI. No observed burden, benefit, cost, payment, entitlement or locally tested hypothesis; no new idea. No emergency/transport recommendation, free-service/financial gate, clinical/legal decision, fictional scenario, ERD/design/schema/implementation, outreach/private/live action or Git operation. Stop this family at its accepted limits.
