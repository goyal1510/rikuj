# Referrals and transfer

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="cross-facility-outpatient-referral-and-planned-inpatient-transfer"></a>

# Cross-facility outpatient referral and planned inpatient transfer

Entity synthesis: [Referral and receiving acceptance](entities/referral-and-receiving-acceptance.md); [entity index](../../domains/catalogue.md#second-entity-group).

Candidate inventory accepted on 17 November 2026. The [visual blank/handoff trace and first-tranche closeout](referral-slip-trace.md) are accepted at their stated evidence level. The [first KASP tranche](../../domains/finance/public-schemes/claim-settlement.md#first-scheme-tranche-closeout) is accepted at its stated evidence level. This area begins with the sending team's recommendation and stops at receiving acceptance and arrival/registration, or a documented pending/declined request. It does not assume a shared hospital system or give clinical transfer criteria.

**A: outpatient referral** compares an issued referral with receiving-facility registration, using an Indian public referral specimen and NIMHANS' published OPD procedure. **B: planned inpatient transfer** uses a named Delhi hospital's EWS transfer protocol with DGHS guidance. These are different settings, not a claim that the named institutions exchange patients under one agreement.

<a id="sources-setting-and-version-limits"></a>

## Sources, setting and version limits

| Primary artifact / exact location | What it supports | Limit |
|---|---|---|
| [MoHFW 2005 Guidelines for Operationalising a PHC for Providing 24-Hour Delivery and Newborn Care under RCH-II](https://nhmodisha.gov.in/wp-content/uploads/2023/09/Guidelines_for_operationalising_24_hours_functioning_PHCs.pdf), **Annexure-2 Referral Slip, PDF p. 29/printed p. 20**; referral discussion PDF p. 14/printed p. 5 | Actual blank referring-facility medical-officer slip; sender registration reference, destination and source clinical record context. Cover and blank visually checked. | **Maternal/newborn service guidance from 2005**, not a current general adult outpatient or inpatient-transfer mandate. The 2023 host folder is not a new issue. Useful as a bounded form comparison, not evidence that either named hospital uses it. Contents page and actual annexure pagination differ; use actual p. 29. |
| [NIMHANS, Bengaluru, Neurosurgery OPD](https://www.nimhans.ac.in/patient-care/outpatient-services/neurosurgery-opd), headings **“How to register ... as a fresh patient?”** and **“How do I report ... on followup?”** | Referral patients may report directly to that OPD and register demographic details. Follow-up uses the card and UHID/Neuro number, with file retrieval from Medical Records. | Read 17 November 2026; no substantive issue/effective date verified. This is one receiving department's published route, not a bed offer, advance appointment confirmation or permission to bypass identity matching. Clinical FAQ content is outside this inventory. |
| [Dr. N. C. Joshi Memorial Hospital, Delhi: EWS Protocol for Transferring IPD Patients](https://ncjmh.delhi.gov.in/ncjmh/ews-protocol-transferring-ipd-patients), **items 01–06 and concluding handover/booking notes** | Treating/nodal identification, PWO/nodal bed/specialty reconfirmation, doctor discussion, transfer summary and eligibility documents, ambulance with doctor, receiving EMO handover acknowledgement. | **Eligible EWS government-to-identified-private-hospital route**, not every planned transfer. Footer displays 17 November 2026, but no protocol issue/revision date verified. Do not treat footer refresh as policy amendment. Named receiving hospital, live free-bed allocation and actual implementation unverified. |
| [DGHS Referral policy in Delhi NCR](https://dghs.mohfw.gov.in/uploads/assets/lq092i6jJ8vcfFb0WtMnySGxepVxoB86Dtg6WwV5.pdf), **PDF p. 1 items 1–5, 7–8, 13; p. 2 item 14** | Prior communication/confirmation within its specified referral network; referral registers and individually signed/stamped IN/OUT formats; refusal reporting and bed-information coordination. Both pages visually inspected. | Two-page copy has no verified signature/issue-date block. Currently linked from the [DGHS technical-guidelines index](https://dghs.mohfw.gov.in/technical-guidelines.php), displaying update 3 November 2026. An older Ministry URL did not yield a usable copy and is not the citation here. Publication is not evidence of a live bed feed or compliance. |
| [DGHS Hospital Manual, April 2025](https://dghs.mohfw.gov.in/uploads/assets/b9gSYbHAzy9pIrF74o1Aw7bvw91KW9Axd5wrlqPd.pdf), **§§3.48–3.50, printed pp. 20–21/PDF pp. 30–31** | Consultant agreement/clinical assessment for transfer, appropriate accompanying staff, record/treatment-summary handover between responsible nurses and confidentiality. Pages visually checked. | Central public-hospital guidance; not a current Vandanam, NIMHANS or private recipient SOP. **Appendix VII is interdepartmental referral**, not automatically a cross-hospital protocol. E-office generation 16 July 2025 is separate from manual's April 2025 acknowledgement date. |

The Delhi NCR copy sits in an emergency-system policy context; emergency resuscitation, triage and transport-treatment instructions are not turned into recommendations for the fictional planned cases. The EWS protocol offers a narrower planned-transfer administrative sequence. No public source here establishes a universal India-wide referral/transfer procedure.

<a id="candidate-inventory"></a>

## Candidate inventory

These are distinctions to investigate, not detailed field mappings or proposed software entities.

| Candidate / stage | Outpatient referral (A) | Planned inpatient transfer (B) |
|---|---|---|
| Sending recommendation and authority | Clinician recommends another facility/opinion and records reason. An issued letter and its medical-officer signature are documentary evidence; clinician judgment is not inferred from a booking. | DGHS §3.50 describes consultant agreement/assessment. Joshi item 01 names treating doctor/nodal officer for the eligible EWS path. Who may approve this actual transfer must be evidenced. |
| Referral letter / transfer summary | Letter conveys sender context and purpose; not a receiver's promise. A separate referral reference may exist, but this blank is not proof that one is generated. | Joshi item 05 assigns transfer summary to resident doctor; PWO prepares referral proforma/eligibility undertaking, forwarded by nodal officer. Those are distinct from consent and from the receiving decision. Matching local blanks were not verified. |
| Request sent and receipt | Patient carrying a letter differs from sender transmitting a request. NIMHANS' OPD page does not establish an advance clinician-to-clinician acceptance exchange. Seek transmission/counter receipt where used. | Joshi items 03–06 distinguish calls, doctor discussion and an email to the identified recipient. A sent email/log does not prove recipient read/acceptance or that the bed remains available. |
| Receiving acceptance and scope | Registration/access to consultation is not admission acceptance or a promised bed. Determine what the receiving department actually agrees to and for what date/service. | Bed availability, specialty capability, doctor agreement, named receiving contact and bed booking are separate candidates. Joshi requires reconfirmation after checking the displayed free bed and recommends prior booking. No blank acceptance/decline record verified. |
| Capacity and capability | Correct OPD/specialty and appointment/arrival arrangements; no bed is presumed necessary for routine OPD. | Current suitable bed and ability to provide the needed service must be confirmed through authorized clinical/bed-management roles. A dashboard vacancy, earlier conversation or financial approval alone is insufficient evidence of current acceptance. |
| Patient choice, consent and representative | Seek what the patient was told, agreement to share/send records, and who may act for them. Receiving registration does not retrospectively document sending consent. | Referral explanation, transfer consent/capacity and representative authority are separate from an **EWS eligibility undertaking**. The named protocol does not provide a verified consent blank or comprehensive representative-authority rule. |
| Transport request and booking | Patient-arranged travel and organized transport are different; an outpatient letter does not establish either. Clinical transport choice is outside this research. | Joshi identifies hospital/CATS ambulance with accompanying doctor. Request, accepted transport booking, vehicle, crew/doctor assignment, departure and arrival need their own evidence. No actual booking/crew roster or equipment-check record verified. |
| Transport crew and handover | Not assumed in an ordinary independent OPD arrival. | Accompanying resident physically hands patient to receiving **Emergency Medical Officer**, obtains acknowledgement and returns it to PWO/nodal officer in the named protocol. This identifies roles and a handover checkpoint, not complete legal allocation of liability in transit. |
| Records packet and receipt | Referral plus relevant prior notes/reports supplied; original, copy and later amendment/version remain distinguishable. A letter saying “report enclosed” is not proof of attachment or recipient review. | Summary, referral/eligibility papers and relevant records accompany the patient. DGHS §3.50 describes nurse-to-nurse record/summary handover; Joshi describes resident-to-EMO patient handover. These are different source responsibilities, not assumed interchangeable signatures. Itemized packet receipt remains unverified. |
| Sender discharge/transfer event | Outpatient referral does not imply inpatient discharge. Sending record may remain an ongoing consultation/follow-up record. | Sender transfer/discharge order, actual departure and administrative bed release are distinct. Acceptance alone is not departure; departure is not recipient admission. Their current local records/permissions remain open. |
| Arrival and recipient registration | NIMHANS documents new/referral registration and a distinct follow-up UHID/Neuro reference. Verify correct person and what happened at the receiving counter. | Arrival/EMO handover acknowledgement and receiving registration/IP allocation are distinct. The protocol verifies an acknowledgement step but not the recipient's identifier generation, matching fields or eventual ward admission. |
| Pending / declined request | No appointment or unanswered referral remains pending unless an authorized decision says otherwise. Patient-held letter alone proves no advance acceptance. | No bed, capability refusal, lapsed booking and no response differ. Seek decision maker, reason, time, communication and next responsible team. A declined bed request is not a blanket determination about all care or an instruction to deny emergency care. |

<a id="identity-access-and-responsibility-boundaries"></a>

## Identity, access and responsibility boundaries

**Issuer matters.** Pair sending patient/UHID and inpatient numbers with their facility. Pair receiving UHID/Neuro/IP numbers with the recipient. A referral reference identifies a document/request, not necessarily a person or completed transfer. Any ABHA supplied is a separate identity/linkage candidate; neither its presence nor matching digits proves that a sender number is a receiver number. Carry forward the [earlier PHC-number/SDMH matching issue](../../domains/patient-access/registration/returning-walk-in.md#identifier-scope) rather than assuming a shared database. No actual cross-facility matching protocol was verified here.

**Seeing/sharing records:** the named sources identify clinical and administrative participants, not software access rights. Joshi specifies doctor discussion, documents and email routing; it does not establish who may read the mailbox, onward-share attachments or retain them. DGHS §3.48 supports confidentiality, while §3.50 identifies record handover. Seek current release authority, patient/representative authorization, approved channels, minimum packet, receipt and correction policy. Do not infer consent from a relative's phone number, free-bed eligibility or an ambulance booking.

**While pending:** the source sequence requires confirmations before the planned movement in its applicable setting, but does not supply a complete named pending-request owner, review/expiry clock or continuing-care liability rule. The fictional cases below explicitly retain the currently assigned sending team until a documented handover; that is an illustration assumption to test against local policy, not an asserted universal legal rule.

**In transit/at arrival:** the EWS protocol's accompanying doctor and receiving EMO acknowledgement identify observable participants. Exact clinical responsibility, crew scope, escalation on changed circumstances, nurse/doctor handover interaction and the moment responsibility formally changes need current policies and records. Transport arrival or a billing discharge timestamp is not substituted for that acknowledgement. This inventory gives no treatment, stability or transport-staffing advice.

<a id="two-fictional-paths-and-two-exceptions"></a>

## Two fictional paths and two exceptions

All people, references, destinations and events here are invented. No diagnosis, clinical values, matching identifiers or travel recommendation is supplied. These are reasoning examples, not evidence that the named hospitals performed them.

<a id="a-outpatient-referral-and-a-late-report"></a>

### A. Outpatient referral and a late report

**FIC-OPD-REF-01:** a fictional sending clinician recommends an external specialist opinion and issues a referral letter with the sender's patient reference and source records. For comparison, use the published NIMHANS referred-patient registration route; do not claim that the old PHC maternal/newborn blank is its required form or that the sender has an established NIMHANS referral agreement.

The patient carries the letter. No request transmission or advance acceptance has been evidenced. On arrival, receiving registration staff must establish the correct recipient record under their process; they do not reuse the sender's number as a NIMHANS UHID. This illustration ends with a separately documented arrival/registration or a pending matching/access question, not a promised consultation outcome or inpatient bed.

**Missing/late-record exception:** the letter cites a previously issued investigation report, but the attachment is absent. Sending records staff and clinical author verify the correct patient/version and arrange an authorized copy; the recipient records when it actually arrives and who receives it. A later amended report remains distinct from the earlier issue. Whether the clinician can proceed with the available information, needs further evidence or changes the plan is a qualified receiving-team decision outside this research—not a clerk/AI inference. Late report receipt does not backdate the original packet or prove clinical review.

<a id="b-planned-ews-transfer-and-no-bed"></a>

### B. Planned EWS transfer and no bed

**FIC-IP-TRANSFER-01:** assume a fictional inpatient qualifies under the named Delhi EWS route and the treating team has made its own transfer recommendation/assessment. An unnamed private **Hospital B** is only an invented potential recipient, not a verified currently empanelled/free-bed hospital. The sending comparison is Dr. N. C. Joshi Memorial Hospital's published procedure; no actual patient or transfer is described.

The nodal/PWO role checks the displayed specialty/free bed, then contacts Hospital B's nodal officer. **No-bed exception:** the display appears vacant, but direct reconfirmation says the required bed is unavailable. Record that response and its time/source as a declined capacity request or pending alternative; do not mark “accepted,” book transport as though acceptance exists or turn a referral letter into sender discharge. The currently assigned sending team remains the illustration's responsible team while its authorized staff pursue a new confirmation. The actual pending-care/escalation rule remains to verify.

For an ordinary continuation, assume a later separately recorded reconfirmation of appropriate bed/specialty, receiving doctor discussion and explicit acceptance for this transfer. Assume valid patient/representative consent is separately documented; an eligibility undertaking alone does not supply it. The nodal officer records booking, the resident prepares summary, PWO/nodal completes the applicable administrative packet and the identified transport service confirms vehicle/crew and accompanying doctor. These are illustrative evidence events following the published role sequence, not newly found form fields.

At actual departure, record sender transfer event and packet/crew handover separately. On arrival, the accompanying resident hands the patient to the receiving EMO and obtains the protocol's acknowledgement for PWO/nodal officer. Receiving registration then establishes its own patient/stay reference and links the external documents. The example stops there. A patient-handover acknowledgement alone does not certify every attachment was received or reviewed; those records still need confirmation.

<a id="capacity-money-and-later-boundaries"></a>

## Capacity, money and later boundaries

Receiving capability/bed acceptance, patient consent, transport acceptance and any **funding approval** are independent. The EWS example has specific free-bed eligibility, not a general insurance guarantee. No charge, co-pay, package rate, transport fee or automatic reimbursement is invented. Seek how sending-bill closure, recipient charges, ambulance funding and scheme/insurer authorization interact without treating any payment record as acceptance of clinical responsibility. Connect the accepted [self-pay](../../domains/finance/self-pay/collection-settlement.md), [private-insurance](../../domains/finance/private-insurance/reimbursement-trace.md) and [KASP](../../domains/finance/public-schemes/claim-settlement.md) distinctions; none supplies a receiving bed.

Home-care referral is a **later boundary**: referral/recommendation, provider acceptance, home visit readiness, records and responsibility would need their own evidence. It is not treated as hospital discharge completed by issuing a letter. Back-referral after an opinion/test, emergency/critical transport, neonatal/maternal clinical transfer criteria, LAMA, repatriation and ongoing post-arrival treatment are also outside this first inventory.

<a id="recommended-first-blank-and-review-checkpoint"></a>

## Recommended first blank and review checkpoint

Trace **MoHFW's actual blank Annexure-2 Referral Slip, PDF p. 29/printed p. 20**, first, in visual order. It is a small, already verified Indian public specimen for distinguishing sender identity/reference, requested destination, source clinical information and medical-officer issuance. Preserve its **2005 maternal/newborn context** and do not promote it to today's generic transfer requirement. The next trace should explicitly identify what it does **not** evidence: request receipt, receiving acceptance/bed booking, consent, transport booking and handover acknowledgement.

The named EWS protocol's transfer summary, referral proforma, eligibility undertaking and handover acknowledgement are valuable subsequent artifact candidates, but matching blanks/current versions were not verified. The Delhi NCR policy names uniform IN/OUT formats without supplying a verified blank in this two-page copy. A publicly visible [Rajasthan SETU Form A](https://ihmssetu.rajasthan.gov.in/referral_form2.php) was found, but its stated purpose is advance **emergency-department** notification; it is not substituted for routine OPD or planned-transfer acceptance. No controls were operated.

See [staff questions](../../research/deferred-field-validation.md#cross-facility-referral-and-planned-transfer) and [source register](../../research/sources.md#cross-facility-referral-and-transfer-inventory-evidence). The inventory checkpoint is accepted. The subsequent [bounded trace](referral-slip-trace.md) maps the blank; no live matching, transmission, contact or implementation was performed.

<a id="first-referral-transfer-tranche"></a>

## First referral-transfer tranche

[Closeout](referral-slip-trace.md#first-referral-transfer-tranche-closeout) is accepted at public-document research evidence level. Current local operation and responsibility gaps remain open. See the [coverage review and next-area comparison](../../research/coverage-review.md); the [procurement/inventory candidate inventory](../../domains/support-operations/procurement/README.md) is now ready for review.

<a id="patient-transport-and-ambulance-extension"></a>

## Patient transport and ambulance extension

[CRH ambulance-administration candidates](ambulance-administration-candidates.md) extend existing referral/acceptance concepts with hospital coordination, actual journey-linked allowance blank and sole NHM programme comparator. Candidates approved; [journey-linked allowance trace](ambulance-duty-claim-trace.md) is accepted at its source/purpose/date/attribution limits. Dispatch, arrival, accepted patient/packet handover, vehicle return and paid transport remain distinct.

<a id="state-ems-transport-and-receiving-handoff-candidate"></a>

## State EMS transport and receiving-handoff candidate

[One UP108 historical contract/publication candidate](up-108-transport-handover-candidates.md) retains separate reporting clocks and destination-record versus receiving-care acceptance gaps. Four domain-hint/malformed-domain attempts/two official records, no usable PCR blank or actual trip chain. U1/U2 accepted only at provenance/selected historical contract scope; no further UP agreement/audit/trace/scenario.

<a id="internal-department-referral-opinion-and-transfer-records"></a>

## Internal department referral opinion and transfer records

**20November2026 — bounded internal-referral comparator.** The [DGHS Hospital Manual, April2025](https://www.dghs.mohfw.gov.in/uploads/assets/b9gSYbHAzy9pIrF74o1Aw7bvw91KW9Axd5wrlqPd.pdf) is an existing source above, **not a newly discovered edition or replacement external-transfer protocol**. Root newly inspected AppendixVII printed207–209/PDF217–219 operating forms. Cover was visually checked; e-office16July2025 generation is separate from April2025 edition. Only selected forms/cover, not the full228-page manual or whole appendix, were reviewed.

| Form/page | Observed source capacity, paraphrased | Relationship to investigate |
|---|---|---|
| Internal request, printed207/PDF217 | Patient/UHID/location; sending department/unit; admission and request timing; requested specialty/person; purpose distinguishes fresh opinion, follow-up and transfer; sender attestation; reminder and “Noted by” context | Patient, current stay/location, referring team and requested work differ. A reminder notation is not automatically receiving acceptance. |
| Response/advice, printed208/PDF218 | Seeing clinician/time, clinical narrative/advice, signature/attribution, proposed follow-up date/person/unit and repeat-referral destination | Response versus received/reviewed advice and accepted next action. No repeated patient/UHID/request identifier is printed on this page; association cannot be assumed from adjacency alone. |
| Nursing register, printed209/PDF219 top | Sending/receiving departments, patient information, reason, urgency, referral date and completion-with-time/pending column | Work tracking is separate from the clinical response. The blank does not define who closes a row or prove patient-level receipt, transfer or follow-up. |

The clinical-priority examples below the register are **not reproduced or adopted as triage/response-time rules**. These blanks demonstrate documented request/response/tracking purposes, not actual care, universal permissions or every hospital's controlled forms.

<a id="connection-to-the-composed-hospital-journey"></a>

### Connection to the composed hospital journey

[Hospital journey](../detailed-hospital-stay-discharge-and-home-care-continuation.md#detailed-hospital-stay-discharge-and-home-care-continuation) can distinguish: ask another department for an opinion → receive its attributable response → competent treating-team review → determine/accept further work. A physical departmental transfer is a different possible branch. These arrows are analytical relationships; the inspected blanks supply no universal automatic linking or shared lifecycle.

For a purely illustrative pending opinion, a sent request, reminder, signed advice and completed register entry make different claims. None should be silently treated as proof of all the others. Need correct person/stay/source, linked request/response, authorised authorship, actual receiving evidence and accepted responsibility; these are research gaps, not new mandatory fields or status enums. No urgency, clinical decision, closure authority or escalation deadline is chosen.

This improves **internal hospital document evidence**. It does not close hospital-to-independent-home-care packet receipt, qualified service acceptance, attendance/cover or financial obligations. External referral/transfer, internal opinion and physical movement retain distinct source contexts. Staff feedback stays after build; all37 AI hypotheses U, no software/schema/clinical workflow implementation.

**Inspection ledger:** same second query result as the home-care discovery pass; no new query. PDF downloaded normally,3338033bytes/SHA256 `019c550b34696422dfe92f84003fb382eb5432e007063cb3d952979236d8550b`,228pages. Cover and entire PDF217/218/219 visually inspected; acknowledgement/index text read for navigation, other appendix text keyword-located only. Separate numbered footer207/208/209 and PDF217/218/219 retained. No clinical table transcription, populated records, account, contact or form completion. Peer audit uses these same local page renders, not fresh source authentication or proof of adoption.

<a id="aiims-internal-centre-transfer-and-patient-reference-scope"></a>

## AIIMS internal centre transfer and patient reference scope

**20 November 2026 — institution-specific administrative procedure.** The [AIIMS New Delhi 2024 admission/discharge/transfer protocol](https://www.aiims.edu/images/pdf/Departments_Centers/Nursing%20Services/PROTOCOL%20%20FOR%20%20ADMISSION%202024.pdf), printed5/PDF7, distinguishes ward transfers from transfers between AIIMS centres. Peer inspected the complete page; root independently inspected its complete render. Cover and acknowledgement establish the named 2024 protocol and revision context, not a verified current effective circular.

| Stated record or action | Role or reference relationship supported | Limits |
| --- | --- | --- |
| Transfer order in an instruction book | Resident doctor authors the order | Not an inspected blank, actual order or general permission rule |
| Printed transfer note through CPRS | Patient/treatment information accompanies a separate named document | CPRS expansion, exact fields and software linkage not established |
| Destination ward counter informed; patient/attendant told | Administrative notification and patient explanation are separate actions | Neither proves destination receipt of the patient/packet or accepted care responsibility |
| Computer entry after transfer | Administrative recording follows the described movement | Entry actor and technical mechanism unspecified |
| Transfer to another AIIMS centre after computer entry | New centre-specific CR number; UHID remains the same | Does not establish external-hospital matching, every ward move/return generating a number, uniqueness format or admission cardinality |

**Research implication:** a person, institution-wide reference, centre-scoped reference, transfer order, transfer note and administrative entry must remain conceptually distinguishable. This is source-specific evidence for reference scope, not a schema, a universal Indian numbering rule, a demographic correction/merge process, shared permissions or ABHA linkage. The [patient identity owner](../../domains/patient-access/registration/field-mappings.md#aiims-internal-centre-reference-scope) links this finding without duplicating a field catalogue. Clinical movement instructions were excluded; the referenced circular was not followed. No actual transfer or correct-person association was inspected.

**Inspection ledger:** one ordinary fetch of an already-known original for a new, deduplicated purpose; 30 pages,22658896bytes, SHA256 `35e379fce2645abfa5846be5dc87f02ee3ff03b4aa09e784f05f51875b7eb2f5`. Cover PDF1, acknowledgement PDF2 and one substantive complete page PDF7 visually inspected by peer; root reviewed PDF7. Image-only source; no extracted/OCR text treated as additional evidence. No adjacent clinical protocol, new query, follow-up circular, account or record operation. All37 AI hypotheses remain U; staff feedback after build; research only.
