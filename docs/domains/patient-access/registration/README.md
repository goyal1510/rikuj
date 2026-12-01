# Registration

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="reception-and-patient-access"></a>

# Reception and patient access

<a id="patient-registration-and-appointments-workflow-review"></a>

## Patient registration and appointments workflow review

**23 November 2026 — area2 common foundation, prepared for review.** This continues the same format as [facility/organisation/staff setup](../../organisation/facilities/README.md#first-area-workflow-and-data-review). The goal is an explainable common flow and usable data inventory, not proof of every hospital's actual registration practices. No new online search was needed; source-specific traces remain below.

Read the flow → [13 concept/record purposes](entities/patient.md#working-patient-access-concepts) → [86 grouped field concepts in9 groups](field-mappings.md#patient-registration-and-appointments-working-field-inventory) → [18 logical mappings](entities/request-arrival-and-handoff.md#working-patient-access-relationships). These counts do not prescribe tables, atomic fields or compulsory intake screens. Observed S, described D and proposed C information are separated; patient information can be incomplete and later clarified.

<a id="four-ordinary-entry-paths"></a>

### Four ordinary entry paths

“New” and “returning” refer to this issuing facility/registration context. “Scheduled” and “walk-in” refer to today's access. Returning is not automatically a clinical follow-up, and new here does not mean no previous medical records elsewhere.

| Patient context | With an appointment | Without an advance appointment |
| --- | --- | --- |
| New at this facility | Link request/confirmation to supplied particulars; complete local registration when the process requires it | Capture the walk-in request and relevant particulars, search for an existing local association and register/route as appropriate |
| Returning at this facility | Find the relevant prior registration and today's booking; record this arrival/attendance separately | Retrieve the prior reference or retain uncertainty, then record today's access and route to the appropriate service |

A patient can also be registered or pre-registered before any appointment. A request/booking can precede a completed local registration. A missing number does not by itself prove a new person; a paper reprint does not create today's attendance.

<a id="common-flow-and-maintaining-functions"></a>

### Common flow and maintaining functions

Functions may be combined at a small clinic. The sequence varies: a counter queue may precede registration; much information may already exist; changes can arise at any step. This is a working common explanation, not an adopted institutional SOP or a clinical/financial access rule.

| Step | Who handles it | Information/record context | Main exception |
| --- | --- | --- | --- |
| **1. Receive a request or walk-in** | Patient/booker and reception/booking function | Whom care concerns, source/channel, intended service/site and relevant supplied particulars | Helper books remotely; patient has no appointment or no complete identifying details |
| **2. Find relevant local records without assuming a match** | Reception with the supplying person; reviewing function if needed | Issuer-scoped number, supplied identity/contact context and uncertain alternatives | Missing number, shared phone/name, another facility's reference or several plausible records |
| **3. Capture or clarify patient/contact/related-person context** | Patient/helper and reception | Patient particulars, purpose-specific contacts/addresses and relevant related people | Unknown DOB/estimated age, language assistance, remote booker, child or emergency-contact particulars |
| **4. Arrange a booking where requested** | Booking/service coordination with requester | Requested versus confirmed service, clinician/team, site and date/time/session | No suitable offering, only a request rather than confirmation, changed date/site or conditional payment context |
| **5. Record actual arrival and route to the relevant counter** | Reception/service point | Today's arrival, booked/walk-in context, actual accompanying person and counter routing | Late arrival, wrong location, booked person differs from accompanying person or counter queue required first |
| **6. Complete local registration/attendance processing as appropriate** | Registration/reception function | Local patient association, new or reused references and today's administrative attendance | Provisional/uncertain details, correction request, supplied outside documents or prior registration completed earlier |
| **7. Place or redirect the appropriate waiting entry** | Counter/queue/service function | Queue purpose, site/service point, relevant token and administrative readiness/limitations | Counter token differs from clinic token; waiting entry moves or patient leaves before the service |
| **8. Hand off the person/context to the intended service** | Reception and receiving clinical/service function | Relevant patient/source references, paperwork and unresolved administrative work | Requested doctor differs from arranged/actual clinician; missing papers, changed destination or unreceived handoff |
| **9. Handle changes without confusing their purpose** | Requester, booking/reception and relevant reviewing function | Cancellation/rebooking, contact/demographic correction, suspected duplicate or routing change | Changed booking is not a new patient; possible duplicate is not an authorised merge; cancellation may have separate financial consequences |
| **10. Close or carry forward administrative work** | Responsible/receiving function | What was resolved, which arrangement applies and what remains for whom | Unconfirmed request, no-show assessment, arrived-but-left, pending identity clarification or failed notification |

The endpoint is a clear administrative disposition or handoff. It does not assert a completed consultation; clinical notes, treatment, investigations and admissions follow in their own areas. Emergency assessment/triage, legal authority and benefit/payment rules are not defined by this reception workflow.

<a id="common-variations-and-exceptions-to-review"></a>

### Common variations and exceptions to review

| Situation | Keep distinct | Information needed to explain it |
| --- | --- | --- |
| Two patients share a household phone/address | Contact value, its owner/purpose and each patient | Relevant supplied particulars and person-specific registration context; no automatic merge |
| One person books for several family members | Booker, patient and each action-specific role | Whom each request concerns and how that person can be contacted; no blanket family access/guardian authority |
| Returning patient cannot quote the number | Missing reference versus missing identity versus a genuinely new local association | Prior source papers/issuer and lookup/uncertainty context; no forced duplicate registration or matching algorithm |
| DOB unknown or age approximate | Known birth date, reported age, age unit/reference date and certainty | Preserve what is supplied; do not manufacture a precise DOB or turn one source's Sex/Gender label into another |
| Confirmed slot changes or doctor/service unavailable | Original request/booking, changed offering and actual notice | Revised site/time/team context, affected queue/work and intended recipient/result; no universal reschedule/refund rule |
| Patient cancels, arrives late, leaves unseen or appears absent | Different administrative situations | Attributable change/arrival evidence and classification context; no-show is not inferred from an unconfirmed request or missing entry alone |
| Patient goes to another site | Person, issuing registration, today's destination and waiting entry | First-area site/service links and any required local association; do not invent a new person for each location |
| Relative, guardian, attendant, payer or emergency contact is named | Relationship, purpose, presence and actual action authority | Relevant role/period/supporting context; helping/paying/account access does not establish every permission |
| Referral, insurance/scheme evidence or payment slip is supplied | Source document, received intake context and later decision | Sender/reference/purpose and appropriate crosslink; not automatic booking acceptance, eligibility, clinical review, liability or paid service |
| Identity or demographic correction is requested | Original source, request, relevant review and eventual changed record | Retain uncertainty and supporting context; the historical Kerala certificate procedure is not a universal HIS-edit/merge policy |

**Small clinic:** functions may share one desk and service queue; no formal multi-counter model is required. **Hospital/multisite:** several counters, services, clinicians and source references may apply. Independent lab/pharmacy/referral destinations retain their own registrations and responsibilities. None of these variations changes the distinction between patient, request, arranged appointment, arrival and actual care.

**Review boundary:** common records, field purposes, maintaining functions, relationships and major exceptions are now available for review. Current local forms, witnessed acceptance and exact notification/cancellation policies can remain local/deferred matters. Source gaps alone do not trigger further searching. Detailed schema, mandatory fields, matching/merge logic, role permissions, clinical triage, fee rules and implementation remain unchosen. Area3 has not started; all37 AI hypotheses remain untested.

Care/records entity synthesis: [OPD appointment request/arrival/queue/handoff](entities/request-arrival-and-handoff.md); [entity index](../../catalogue.md#care-handoff-and-records-entity-group).

Research navigation: [Patient home](entities/patient.md) links observed identity/contact/reference variations and cross-area handoffs. [Entity index](../../catalogue.md) · [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md).

Candidate inventory for routine outpatient department (OPD) reception, from enquiry, booking or arrival through first registration or matching an existing patient record and handing off to the treating doctor. Payment appears where it affects sequence. Emergency triage, admission, transfers, billing and clinical documentation sit at the boundaries.

The [SDMH form trace and cross-record mapping](field-mappings.md) follows the accepted candidate inventory into the appointment form, OPD counter instructions and blank PHC referral slip. The [returning walk-in trace](returning-walk-in.md) follows conflicting identity evidence through the possible OPD handoff. It closes the tranche with [coverage and the recommended next area](returning-walk-in.md#reception-coverage-and-next-area).

<a id="jaipur-settings"></a>

## Jaipur settings

- **Advance Pulmo Care (APC)** is a doctor-led specialty clinic in Jagatpura, Jaipur, Rajasthan. Its public materials show a reception area, appointment requests and confirmation, conditional walk-ins, and arrival for registration. They leave the patient register, repeat-visit lookup and clinician handoff undocumented. [Clinic instructions and booking form](https://drrakeshgodara.com/)
- **Santokba Durlabhji Memorial Hospital (SDMH)** is a multispecialty hospital in Jaipur, Rajasthan. Its OPD instructions describe the enquiry desk, registration form, first hospital number and revisit evidence. Its separate appointment form distinguishes the patient from the person making the booking. [Registration and consultation instructions](https://labreports.sdmh.in/patient-care-services), [appointment form](https://labreports.sdmh.in/appointment)

Urja Family Clinic and Monilek Hospital remain the setup study’s Jaipur anchors. Urja publishes enquiry and appointment channels and identifies its consulting doctor. Monilek publishes appointment access, OPD hours and consultants. Their public pages support those entry points. APC and SDMH supply the more detailed reception evidence used below. [Urja home](https://urjafamilyclinic.com/), [Urja contact](https://urjafamilyclinic.com/contact-us), [Urja doctor profile](https://urjafamilyclinic.com/my-doctor), [Monilek home](https://monilekhospital.com/)

<a id="scheduled-first-arrival-and-returning-walk-in"></a>

## Scheduled first arrival and returning walk-in

Each scenario is illustrative. “First” means first at this facility. “Returning” means a prior visit there, whether today's access is scheduled or walk-in.

| Setting | Scheduled first arrival | Returning walk-in | Handoff evidence |
|---|---|---|---|
| **APC clinic** | Request a preferred slot online, by phone or on WhatsApp. The clinic distinguishes a request from its confirmation and asks patients to arrive early for registration. In this scenario the patient arrives with a confirmed booking and registers for a first consultation. How the booking is found and what registration creates are open. | The clinic offers follow-ups and may accommodate walk-ins subject to availability. In this scenario a prior patient arrives without a booking and brings an earlier prescription, as the clinic recommends bringing prior records. Whether reception retrieves a durable record, what it uses to do so and how it orders walk-ins and appointments are open. | The published clinic visit is with Dr. Godara. The way reception signals readiness or passes the matched record to him is open. [Clinic instructions and booking form](https://drrakeshgodara.com/) |
| **SDMH hospital OPD** | A patient or another person requests an appointment for a consultant who takes advance bookings and receives confirmation. At arrival the published general OPD instructions direct patients to complete a form at the Enquiry Desk naming their requested consultant. SDMH says it issues a Unique Hospital Identification Number (UHID) after form submission and payment for a new patient. How the counter reconciles the booking with the registration is open. | A prior patient arrives without a booking in this scenario. SDMH asks the patient or attendant on a revisit to quote the previous UHID or bring earlier medical records. Availability for a walk-in with a particular consultant, the actual lookup and the handling of more than one possible match are open. | Instructions identify the requested consultant. The hospital also mentions an OPD sheet carrying a consultant's admission recommendation, which confirms the sheet exists. Who first issues it, what marks the patient ready and how the treating doctor receives the patient or record are open. [Registration and consultation instructions](https://labreports.sdmh.in/patient-care-services), [appointment form](https://labreports.sdmh.in/appointment) |

<a id="two-exceptions-to-carry-into-review"></a>

### Two exceptions to carry into review

- **Conflicting return match.** A fictional returning patient comes to SDMH without their UHID. The attendant brought a prior printout with a slightly different surname. Two possible records share the same household mobile number. The review question is what corroboration the desk uses, who can decide whether the records represent one person, and what happens before a match or a new registration is recorded. SDMH publishes what patients can bring. In Chennai, Tamil Nadu, multispecialty hospital Sundaram Medical Foundation (SMF) explicitly offers counter retrieval of an existing UHID when the number is missing. The conflicting-match decision is open in both Jaipur settings. [SDMH registration instructions](https://labreports.sdmh.in/patient-care-services), [SMF outpatient instructions, Before You Visit](https://smf.in/public/outpatient-service)
- **Inbound referral with a sender's number.** A fictional patient arrives at SDMH for the first time carrying a referral slip from a primary health centre (PHC). The PHC registration number happens to resemble a hospital UHID. The patient can be returning at the PHC and new at the hospital on the same day. The sending PHC gives the external number its scope. A central PHC guideline shows a blank referral slip with a registration number, sending PHC and destination. Whether SDMH keeps the slip, records the number with its issuer, verifies the referral, or passes it to the consultant is open. [MoHFW 24-hour PHC guidance, Annexure 2](https://nhm.gov.in/images/pdf/programmes/maternal-health/guidelines/guidelines_for_operationalising_24_hours_functioning_phcs.pdf)

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-evidence patient/registration checkpoint,18November2026 — accepted as source-purpose learning/navigation only.** Acceptance establishes no universal patient master, identity resolution, authority or received-record chain. The table is a learning index into inspected source owners, not a patient master, entity count or final fields. It explains whom a record concerns, who supplies information and what a reference or document can establish. No search, source download, current-law/adoption check or new family in this pass. Existing examples above remain labelled fiction; they do not resolve any real identity.

| Retained concept and plain meaning | Exact existing field/mapping/source owner | Supported relationship and important missing join |
|---|---|---|
| Person/patient: the person a particular care request or record concerns | [Patient/booker fields](field-mappings.md#patient-and-booker-details-in-form-order), [patient home](entities/patient.md) | SDMH's patient-name prompt differs from the appointment maker's. One name line does not imply first/last-name splitting, verified identity, one record per person or equivalence across institutions. |
| Booker versus accompanying/helper/relative: requesting or helping does not itself confer authority | [SDMH roles/contact fields](field-mappings.md#patient-and-booker-details-in-form-order), [revisit instructions mapping](field-mappings.md#cross-record-mapping) | Appointment-person name/mobile/relationship are supplied separately. An attendant may quote a prior UHID in SDMH instructions; booker, attendant and father/husband named by the form need not coincide or be present. No household, guardian or legal decision authority follows from a relationship label. |
| Contact and address: information supplied for a source's communication/administrative purpose | [SDMH patient/booker fields](field-mappings.md#patient-and-booker-details-in-form-order), [NIC output context](nic-opd-output-trace.md#observed-output-fields-in-visual-groups) | Separate patient/booker contacts in SDMH; NIC's displayed contact has no verified owner. Shared phone/device/address does not establish shared identity, permitted disclosure or message receipt. Facility-owner/site addresses belong to setup forms, not patient address evidence. |
| Name, age/DOB and sex/gender: source-described particulars, not a harmonised demographic rule | [SDMH/PHC differences](field-mappings.md#cross-record-mapping), [APC prompts](field-mappings.md#advance-pulmo-care-comparison), [NIC output](nic-opd-output-trace.md#observed-output-fields-in-visual-groups), [lab blank](../../diagnostics/laboratory/field-trace.md#request-fields-in-visual-order) | SDMH online has Gender but no age; counter instructions mention age, APC asks age, NIC renders age units without a visible DOB, lab uses AGE/SEX without age-unit definition. Keep source labels/options/defaults and purpose; no derived DOB, age-date assumption or sex/gender conversion. Birth-record DOB is a separate scoped source. |
| Clinic/hospital association and local registration/reference: where a record/number belongs | [Issuer scope](returning-walk-in.md#identifier-scope), [SDMH conditional reference](field-mappings.md#patient-and-booker-details-in-form-order), [NIC local references](nic-opd-output-trace.md#observed-output-fields-in-visual-groups) | SDMH combines UHID/IPD alternatives in one conditional box, without proving equivalence; PHC registration number belongs to its sender; NIC demonstration UHID/EHR/department references have unverified persistence meanings. Brand/site/publisher and issuer differ. No cross-facility common identifier or same-person decision inferred. |
| Appointment request/confirmation, arrival and registration: different activities | [Preferred dates](field-mappings.md#preferred-dates), [request/arrival owner](entities/request-arrival-and-handoff.md), [SDMH mapping](field-mappings.md#cross-record-mapping) | Date preferences/requested doctor are not confirmed slot, arrival or consultation. Instructions describe new local registration and revisit evidence; actual counter record, booking-to-arrival association and accepted registration remain unobserved. |
| OPD attendance/consultation, IPD stay and their documents: different relations to a person | [NIC selection/revisit context](nic-opd-output-trace.md#selection-search-and-reprint-context), [consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md), [IPD allocation](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md) | SDMH instructions intend reuse of its prior UHID on revisits; this is not verified NIC reference persistence or a universal identity rule. An output/reprint is not another attendance or completed consultation. OPD/UHID combination on a different blank does not equate those meanings. A stay/admission or allocation reference is not person identity, actual ward receipt or occupied bed. |
| Registration queue token versus OPD record and accepted clinical handoff | [NIC Q/R distinctions](nic-opd-output-trace.md#field-and-responsibility-mappings), [handoff boundary](entities/request-arrival-and-handoff.md#handoff-and-verification-boundary) | Queue/token, durable local reference, output preview, printed copy, delivered record and clinician receipt differ. Static demonstrations do not prove local adoption, queue ordering or accepted care. Requested consultant, referring clinician and actual receiving doctor/team can differ. |
| ABHA number/address and profile/record sharing: programme-scoped references and purposes | [ABHA applicability](field-mappings.md#abha-applicability), [ABDM identity/sharing owner](../../../platform/records/abdm-identity-registry-and-sharing-candidates.md) | Saved programme sources distinguish national references, retained local patient identifier, registration profile sharing and health-record consent. No ABHA prompt or deployed channel established in inspected Jaipur forms; no mandatory government-ID collection or universal access rule inferred. NIC's older National Health ID wording is not silently recertified as current ABHA semantics. |
| Prior/referral records, source/version and unresolved association: evidence carried into another service/care setting | [Cross-record mapping](field-mappings.md#cross-record-mapping), [lookup/correction decisions](returning-walk-in.md#decisions-and-handoff), [PHC referral trace](../../../journeys/referrals-and-transfer/referral-slip-trace.md) | A sender's patient number and issued referral do not establish receiving registration, same person, accepted packet or review. Unlocated record, changed particulars, possible duplicate and unknown identity are different unresolved questions. No matching algorithm, identity merge or correction authority established. |
| Representative, record applicant, collector and recipient: distinct authority/custody roles where the source supports them | [F590 applicant/patient/collector/receipt](../../../platform/records/release-form-trace.md#visible-labels-in-visual-order), [authority boundary](../../../platform/records/entities/release-authority-custody-and-hold.md), [MMM publication limit](../../../platform/records/clinical-care-consent-candidates.md) | F590 separates named subjects and proposed collector/acknowledgement; neither kinship nor applicant's signature settles patient authority. A recipient acknowledgement has a defined object, not blanket permission or review. MMM's mixed representation terms are undated webpage assertions, not a universal clinical/guardian rule. |
| Patient, payer, insured member/policyholder, claimant and proposed refund recipient: finance-specific roles | [Refund field owner](../../finance/self-pay/refund-form.md#form-in-displayed-visual-order), [private-policy/member owner](../../finance/private-insurance/entities/policy-and-beneficiary.md), [KASP entitlement owner](../../finance/public-schemes/entities/beneficiary-and-entitlement.md) | Motherhood distinguishes paid-by, relation and account-holder; insurer/programme forms have their own references/relationships. Shared policy, bill, payer/account or card does not establish identity, authority, entitlement, hospital credit or actual payment. Receipt, claim, member and local care references are not interchangeable. |
| Mother/child/family and programme/civil records: narrower record subjects and references | [MCP2018 family identification](../../hospital-care/maternity-and-newborn/mcp-identification-trace.md#family-identification-names-age-and-contact), [birth/child references](../../hospital-care/maternity-and-newborn/mcp-identification-trace.md#birth-record-and-child-references) | The national card separately prompts mother/father/child and programme/birth references. A father prompt proves no parentage, representation or household authority. Mother/pregnancy/child/hospital/labour/civil records are not one person/reference; civil forms and local adoption retain their own inspection limits. |

<a id="what-this-checkpoint-adds-and-what-remains-missing"></a>

### What this checkpoint adds and what remains missing

The index now leads from a plain concept to the exact source-field/mapping owner, with two [saved-evidence routes](field-mappings.md#saved-patient-identity-navigation-check-18-november-2026). It separates evidence roles and purposes without copying field tables or converting unlike forms into a universal patient master. Clinical sheets, insurer/programme forms, maternity/civil documents, public-policy descriptions and NIC software demonstrations remain different evidence classes. Old prior product/US designs and identifiers remain excluded; no new definitions, types, keys, tables, requiredness, permissions matrix or implementation.

Three material missing relationships remain: **arriving person → correct issuer-scoped prior record and today's attendance; a supplied relationship/contact → accepted authority for the particular action/recipient; and correct document/version → actual authorised recipient, review and accepted pending work.** Identity search, correction/duplicate/unknown-identity decisions and their authorised decision-maker/history remain unverified. No shared phone, government ID, demographic similarity, policy or inferred relationship closes them. Preserve unexplained source differences rather than resolving them here.

Existing public sources can describe fields and intended policies. A specifically identified public correction/association procedure might clarify intended authority/history, but no further online follow-up or query payload is proposed at this checkpoint. Actual person/record association, original/corrected history, recipient access and accepted handoff require later specifically authorised local attributable evidence; this pass initiates none. Ordinary human explanation, correct association, source control and authorised recipient precede AI. All37 hypotheses remain untested.

**Earlier question — parked for later specifically authorised local attributable evidence:** at one facility, what attributable record shows who accepted—or left unresolved—the association between the arriving person, their prior local record and today's OPD attendance? No new search, fictional patient, resolved duplicate or target/implementation choice follows. Stop for review.

<a id="person-care-activity-and-issued-number-in-plain-language"></a>

### Person, care activity and issued number in plain language

**Saved-evidence explanation, 19 November2026.** The person is whom care concerns; an appointment, attendance, stay or issued number describes something about that person's interaction with a particular service. These are learning distinctions, not final entity names or a universal numbering/matching rule. No new case or original-source check.

| What is being discussed | Plain meaning and exact saved owner |
|---|---|
| **Person / patient** | The person a care request or record concerns. This need not be the booker, attendant, payer or record collector. SDMH separately asks for patient and appointment-person details; similar names or a shared phone do not verify identity. [Exact patient/booker labels](field-mappings.md#patient-and-booker-details-in-form-order), [patient/reference owner](entities/patient.md#observed-fields-and-identifier-variations). |
| **Appointment** | A request or confirmed arrangement to see a service/doctor. It does not prove arrival, registration or consultation; a walk-in need not have an advance appointment. SDMH's preferred dates/requested consultant are not a confirmed slot. [Request versus confirmation](entities/request-arrival-and-handoff.md#appointment-request-and-confirmation). |
| **Registration / OPD attendance** | Creating or finding a local patient record and recording this occasion of seeking outpatient care are different questions. Sources may use “registration” for different parts of that work. Neither proves that the doctor saw the person. NIC's source `Patient Visit Information` and registration output are demo evidence, not SDMH's counter record. [Arrival/registration boundary](entities/request-arrival-and-handoff.md#arrival-registration-and-queue), [NIC selection/search/reprint context](nic-opd-output-trace.md#selection-search-and-reprint-context). |
| **IPD admission / stay** | An inpatient-care activity, distinct from an OPD attendance, appointment or assigned room. Admission recommendation/papers, allocation, ward receipt and actual occupancy are separate. Safdarjung separately prints UHID No. and IP NO; that does not explain another hospital's references. [Admission/stay observations](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md#ipd-admission), [allocation versus occupancy](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md#bed-allocation-and-occupancy). |
| **Local issued number** | A reference issued for the source's own purpose. SDMH describes a first UHID and using the previous UHID/earlier records on revisit. Its appointment prompt accepts “UHID or IPD Number, if known” without making them equivalent. NIC separately prints UHID, EHR ID, Dept No. and TOKEN NO; a queue token or reprint is not automatically a person or new-attendance reference. [SDMH cross-record mapping](field-mappings.md#cross-record-mapping), [issuer scope](returning-walk-in.md#identifier-scope), [NIC exact labels/limits](nic-opd-output-trace.md#observed-output-fields-in-visual-groups). |
| **ABHA** | A national-programme identity reference, with ABHA number and address separately described in saved sources. It does not replace every local identifier, prove a particular OPD attendance or IPD stay, resolve competing matches or authorise all record sharing. The inspected Jaipur forms do not establish an ABHA-enabled channel. [ABHA applicability and local-ID boundary](field-mappings.md#abha-applicability), [separate ABDM identity/linking/sharing source scopes](../../../platform/records/abdm-identity-registry-and-sharing-candidates.md#manageable-source-defined-candidates-and-distinctions). |

**Across repeated care:** a person can return for another OPD attendance and can have separate inpatient admissions. A new occasion of care need not mean a new person, while retrieving an old number or printing another copy does not prove a new attendance. The research must establish which reference persists, which concerns this occasion/stay/document, and who authorised any correction. SDMH's revisit instruction, NIC's separate demo history and other institutions' admission fields do **not** establish an actual same-person crosswalk or shared longitudinal file. Missing numbers, duplicate possibilities, changed particulars and original-versus-corrected history remain unresolved in the [matching/handoff questions](returning-walk-in.md#decisions-and-handoff) and [NIC association/version gaps](nic-opd-output-trace.md#field-and-responsibility-mappings). Detailed fields and existing fiction stay in those owners; no record merge or correction is resolved here.

<a id="abdm-context"></a>

## ABDM context

The Ayushman Bharat Digital Mission’s published Scan & Share example shows a patient sharing profile details from a supported app, receiving a registration queue token and collecting an outpatient slip at the counter. The central ABHA explainer distinguishes the ABHA number from the ABHA address and describes consent for sharing health records. The two Jaipur cases use their own published reception instructions. Whether either facility offers this channel is open. [NHA pilot description](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1865633&lang=2&reg=48), [Government of India ABHA explainer](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2017129&lang=2&reg=48)

<a id="review-questions"></a>

## Review questions

For later specifically authorised staff/local evidence only; no interview, lookup or private record access is authorised by this explanation:

- At this facility, which issued reference concerns the person, today's OPD attendance, an appointment and an inpatient stay? Which persists on return, and where is its meaning recorded?
- When a person returns without the earlier number, or two records look plausible, what evidence is checked, who may decide the match or leave it unresolved, and how is that decision retained?
- When particulars or an association are corrected, how are the original record, authorised change and affected documents retained and connected? How is a reprint distinguished from a later attendance?
- If ABHA is used here, what verifies its association with the local record and this care activity, and what separate authority governs record sharing? What evidence shows the treating team received the correct current patient/record association?

See the [source register](../../../research/sources.md#reception-and-patient-access-evidence) for source locations and the [research tracker](../../../research/history/research-log.md#next-research-step) for the review checkpoint.

<a id="deliberate-jaipur-setting-comparison"></a>

## Deliberate Jaipur setting comparison

[APC–SDMH bounded OPD handoff comparison](../../../research/comparisons/jaipur-opd-handoff.md), 18 November 2026, accepted as a concise documentary comparison with its documented limits. Existing field traces retained; source-specific booking/identifier/registration/packet variations add no new entity. Current matched counter and treating-team receipt records remain unavailable; JSS context is separately dated.

<a id="measured-operational-problems-and-impact"></a>

## Measured operational problems and impact

The [first literature impact comparison](measured-problem-evidence.md), 18 November 2026, separates published local observations from prescribed forms and fictional exceptions. Three named public/private/rural settings retain their own sampling, dates, timing endpoints and denominator limits. Transit is not pure queue time; registration duration is not a whole OPD visit. Null experience associations, a reconciled-versus-unreconciled aggregate distinction and absent measured intervention benefit prevent a universal problem or remedy claim. No small private-clinic estimate, current Jaipur burden or national prevalence established. [Next bounded impact question](measured-problem-evidence.md#next-bounded-impact-question); no new form inventory or staff contact.

<a id="nic-counter-registration-and-registration-queue-extension"></a>

## NIC counter registration and registration-queue extension

[Owning source/version/screen candidates](nic-registration-queue-candidates.md) compare NIC’s demo registration/search/generated OPD output with its separate assisted registration-queue description. Actual static screens add record types; SDMH’s local counter/doctor-receipt gap remains. Candidates approved; [R8 output/reference/reprint trace](nic-opd-output-trace.md) accepted at source/clip/reference/history/receipt limits. Static output and explicit fictional sources establish neither live activity nor actual SDMH handover.

<a id="remote-outpatient-consultation-candidates"></a>

## Remote outpatient consultation candidates

[One eSanjeevani candidate home](remote-outpatient-consultation-candidates.md) distinguishes a legacy direct queue guide, assisted-service context and rendered public FAQ. Mid-call continuity, representative/consent, received record/version and accepted onward work remain gaps. Candidate evidence accepted only at legacy-text/public-FAQ/programme-model/access-limited scope, as recorded in its owner; no detailed field/example trace or current local use/care outcome.

<a id="dated-session-change-instruction-candidate"></a>

## Dated session change instruction candidate

[One Vydehi hospital circular candidate](session-change-notice-candidate.md) adds a historical dated OPD-hours instruction and intended copy distribution, with individual cover, reception acknowledgement and patient-delivery gaps. Four attempts/one primary record, no comparator; V1 accepted only as dated hospital staff-directed publication. Sunday/9–4 ambiguity, unresolved handwritten date and current-adoption gap retained; no root original-image inspection, further hunt/trace/scenario.

<a id="consolidated-concept-navigation"></a>

## Consolidated concept navigation

**25 November 2026 — research consolidation.** Use the [shared candidate concept catalogue](../../concepts.md#consolidated-candidate-concept-catalogue) for working meanings and [overlapping-term decisions](../../concepts.md#overlapping-terms-and-consolidation-decisions). This area remains the owner of its detailed fields, source observations and logical mappings; the catalogue links rather than replaces them. Its recommended vocabulary does not rename historical source labels or approve tables, mandatory fields, permissions or implementation.
