# Ward receipt

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="ward-receipt-and-initial-nursing-admission"></a>

# Ward receipt and initial nursing admission

This closes the public-document portion of the first admission tranche, from arrival with admission papers through the receiving action and initial nursing record. It follows the accepted [private-ward allotment trace](allotment-slip.md). A prospective room assignment, the patient's physical arrival, the nurse's reception and a doctor's review require distinct evidence.

<a id="sources-and-newly-identified-candidates"></a>

## Sources and newly identified candidates

**AIIMS New Delhi**, 2024 admission protocol, **Nurses responsibilities items 1–6**, printed p. 3/PDF p. 5, describes the nursing officer in charge providing a bed after presentation of the face sheet and physical presence, checking the admission sheet, receiving the patient, obtaining initial measurements and history, orienting the family and informing the unit's resident doctor. This is a published receiving workflow. Its notification step gives no proof of a doctor's subsequent review. [AIIMS protocol, PDF p. 5](https://www.aiims.edu/images/pdf/Departments_Centers/Nursing%20Services/PROTOCOL%20%20FOR%20%20ADMISSION%202024.pdf#page=5)

**Vardhman Mahavir Medical College and Safdarjung Hospital, New Delhi**, publishes an actual blank **Initial Nursing Assessment Form** in its Nursing Procedure Manual, PDF p. 185. The form itself has no printed page number. The surrounding manual pages carry document date 28 December 2021. It is a separate hospital specimen, with no evidence of adoption by AIIMS, SDMH Jaipur or AIIMS Mangalagiri. The page was visually inspected after rotation. [Safdarjung blank, PDF p. 185](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf#page=185)

The blank introduces three candidates to retain before mapping it.

| New candidate | Evidence and question |
|---|---|
| **Initial nursing assessment as its own record** | It has an admission timestamp and separate assessment date/time entries. Which event does the admission timestamp mean locally? |
| **Nursing Officer and Senior Nursing Officer sign-off** | Separate named signatures and date/time entries appear at the foot. Does the senior signature verify the assessment, acknowledge receipt or serve another purpose? |
| **Initial assessment deadline and subsequent reassessment boundary** | The printed condition specifies completion within four hours after admission. The next specimen is titled Nursing Re-Assessment Form. The local clock origin and current policy need confirmation. |

These extend the [candidate inventory](README.md#candidate-inventory). The timing condition belongs to the Safdarjung specimen. Its meaning and implementation in another hospital need that hospital's policy.

<a id="relevant-fields-in-visual-order"></a>

## Relevant fields in visual order

The first header row runs from patient name to bed number. The following lines add family reference, provisional diagnosis, vulnerability, admission time and medico-legal status. The numbered body leads to the two sign-offs.

| Field or group on the blank | What can be recorded | Who enters or verifies and what remains open |
|---|---|---|
| **Name**, **UHID No.**, **IP NO**, **Age/Sex** | Patient and stay references on the same page. | The form is attributed through nursing signatures. It leaves demographic transcription and verification steps unspecified. Linkage to the authoritative registration and admission records needs checking. Mangalagiri's CR is a separate unresolved reference. |
| **Ward/Unit**, **Bed. No** | Location associated with this assessment. | It supplies no allocation authority, occupancy start or location-history log. Who verifies the physical bed and updates another bed record is open. |
| **Father's/Husband's Name** | A family reference. | It provides no contact number, attendant identity/relationship declaration, accompanying-person signature or contact-verification box. Those candidates need another record. |
| Provisional diagnosis, vulnerability and MLC status | Context entered with the assessment. | The blank leaves the source and authority for each entry unspecified. A diagnosis label copied here gives no evidence of a new medical review. |
| **Date & Time of admission**, then body **Date**, **Day**, **Time** | Admission reference time and assessment entries. | Neither is explicitly labelled ward-arrival or receipt time. Do staff copy an admission-desk time or record ward arrival? Distinguish recording time from the event described. |
| Initial measurements and history blocks | Recorded vital signs, consciousness, pain, allergy and other admission observations/history. | The form supports an initial assessment. No clinical values are supplied in this study. How entries were obtained or checked requires completed-record evidence. |
| Other body blocks | Diet, devices, procedures, transfusion history, restraints and skin-condition documentation. | These reveal boundaries to treatment and continuing care. Their printed instructions and care decisions are outside this administrative trace. |
| Nursing Officer name/signature and date/time, then Senior Nursing Officer name/signature and date/time | Authorship and a second sign-off with their own times. | These can attribute an initial assessment when completed. The form leaves the meaning of the second signature and any separate acceptance of ward responsibility open. |

All field observations refer to the [Safdarjung blank, PDF p. 185](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf#page=185). The admission, assessment and signature timestamps offer candidates for comparison. A filled form would still need verification against the original record.

<a id="receiving-action-and-responsibility"></a>

## Receiving action and responsibility

At AIIMS New Delhi, the documented nursing receiving action occurs when papers and physical presence are checked and the nursing officer in charge provides the bed, followed by patient reception. The protocol also names communication to the resident. It supplies no matching blank receipt record or communication acknowledgement.

At Safdarjung, the initial assessment's completed sign-off would attribute its contents to nursing staff. It has no explicit received-from/received-by pair or ward-acceptance box. Whether that sign-off also acknowledges ward responsibility remains open. Neither source establishes when a shared occupancy board changes, who can see the change, or who can correct a premature entry.

For Jaipur and Mangalagiri, the [earlier admission sources](README.md#settings-and-evidence) still leave the actual receiving artifact, matching checks and recipient visibility open. A later transfer needs its own sending and receiving records, timestamps and authorisation. A ward/bed entry on an initial form describes its recorded location, with subsequent location changes requiring additional evidence.

<a id="fictional-delayed-wrong-ward-arrival"></a>

## Fictional delayed wrong-ward arrival

All references, dates, times and events here are invented. An admission paper for **FIC-IP-A** names **Ward A**. At **4.10 p.m. on 20 November 2026**, the patient and attendant reach **Ward B** with that paper. Ward B's nurse notices the destination mismatch. The arrival time is a fictional observation, outside any explicit receipt field in the blank.

Suppose the nurse contacts the admission desk and intended ward, and at **4.40 p.m.** Ward A's receiving nurse checks the patient and papers. At **4.50 p.m.**, an initial assessment is recorded with the correct stay reference, location and nursing sign-off. This illustrates a possible documented resolution. The sources supply no wrong-ward routing rule or authority to amend the admission destination.

Which ward acknowledges responsibility during the delay? Who can change the destination or bed and who informs the patient, attendant and treating unit? Which time belongs in the admission-time box, and where are both arrival events retained? What confirms that the resident was informed and subsequently reviewed the patient? These remain questions. The AIIMS workflow supports the receiving and notification candidates. The Safdarjung blank supports the separate assessment and authorship candidates. [AIIMS receipt procedure](https://www.aiims.edu/images/pdf/Departments_Centers/Nursing%20Services/PROTOCOL%20%20FOR%20%20ADMISSION%202024.pdf#page=5), [Safdarjung specimen](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf#page=185)

<a id="rules-checklists-and-an-ai-hypothesis"></a>

## Rules, checklists and an AI hypothesis

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs).

A receiving checklist can ask for the patient, papers, matching stay reference, destination, named receiving staff and recorded notification. Exact lookup and ordinary comparisons can flag inconsistent ward/bed references or missing times. Applying an assessment deadline requires the hospital's definition of admission time. These checks cannot establish an undocumented arrival or determine responsibility during a disputed handoff.

One hypothesis is that AI could draft a source-linked transcription of the initial assessment, showing the page region behind each proposed reference or timestamp and flagging an apparent conflict for nursing review. The inspected blank supplies several distinct time and signature locations to test. Compare it with manual transcription and a fixed checklist on fictional records, measuring review time, wrong identifier associations, timestamp conflation and uncertainty correctly retained. Staff would verify the draft against the original. The hypothesis supplies no evidence of clinical effectiveness or permission to accept a patient or amend the record. [Safdarjung form](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf#page=185), [ICMR healthcare AI ethics guidance](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR)

<a id="admission-tranche-coverage-and-next-area"></a>

## Admission tranche coverage and next area

The public research now connects a consultant recommendation, category and administrative dependencies, a private-room allotment specimen, a documented ward receiving workflow and a separate initial nursing assessment blank. The admission tranche closes at that evidence level. It has no observed patient journey, completed receiving record or demonstrated shared occupancy update. [Admission inventory](README.md), [allotment trace](allotment-slip.md)

| Possible next area | Bounded scope and reason |
|---|---|
| **[Ward/nursing handover](../nursing/README.md) — candidate inventory ready** | One change of nursing shift in the same ward, from the outgoing staff's recorded handover to the incoming staff's acknowledgement or an unresolved discrepancy. Begin with a candidate inventory for the handover record, patient/stay reference, current location, outstanding communications and receiving staff. This follows responsibility after initial reception. |
| **Discharge and referral** | Later segments for authorised departure or another facility's acceptance, accompanying records and receipt. They introduce different end-of-stay and organisational boundaries. |
| **Financial clearance** | Separate candidate inventory for charges, provisional/final bills, deposits, approvals, settlement and refunds, including any documented departure dependency. It remains a dependency of later discharge research. |

Ongoing assessment, nursing shifts, treatment, ward transfer, discharge/referral and financial settlement remain coverage gaps in the [operations map](../../../journeys/clinic-and-hospital.md). Within admission, exact arrival/acceptance time, wrong-ward authority, identity and contact checks, sign-off meaning, occupancy updates, correction history and cross-role visibility remain [staff questions](../../../research/deferred-field-validation.md#ward-receipt-and-initial-nursing-admission).

<a id="validation-notes"></a>

## Validation notes

The two relevant PDF pages were visually inspected on 17 November 2026. All three external source URLs responded successfully, and local links were checked. The Safdarjung form is PDF p. 185, beyond the last numbered procedure page. AIIMS New Delhi's receiving instructions are printed p. 3/PDF p. 5. The blank demonstrates record capacity and named sign-offs. Its use, current policy and Jaipur adoption remain unverified.

<a id="ipd-admission-and-allocation-navigation"></a>

## IPD admission and allocation navigation

[IPD admission and bed allocation home](entities/ipd-admission-and-bed-allocation.md) links this initial-assessment field trace to the separately sourced allotment slip. UHID, IP NO and CR are not assumed equivalent; admission, ward arrival, assessment and signature times remain distinct.

<a id="ward-receipt-assignment-and-pending-work-home"></a>

## Ward receipt assignment and pending-work home

[Ward receipt/nursing assignment/pending work](../nursing/entities/ward-receipt-assignment-and-pending-work.md) is the paired synthesis home for this separately sourced assessment/receiving evidence and later endorsement policies. These exact field tables remain here. [IPD admission/bed allocation](entities/ipd-admission-and-bed-allocation.md) is a distinct prerequisite/context, not taking-over evidence.
