# Field mappings

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patient-registration-and-appointments-fields-and-mappings"></a>

# Patient registration and appointments fields and mappings

<a id="patient-registration-and-appointments-working-field-inventory"></a>

## Patient registration and appointments working field inventory

**23 November 2026 — area2, prepared for review using saved research.** These are grouped information concepts needed to explain the common flow, not atomic database columns or a universal registration form. **S** = field concept observed in a scoped source; **D** = source-described role, activity or relationship without a full layout implied; **C** = proposed common-workflow information for review, not a claimed observed field. Source-specific wording/options remain in the exact traces below. Maintaining functions are working responsibilities, not a final access matrix.

Patient information can be incomplete, supplied by another person, associated with several local references, and corrected later. Contacts, related-person purposes, addresses, appointments and funding associations can repeat where needed. No requiredness, field types, identifiers, automatic matching, patient-master architecture, clinical priority or schema is selected. First-area facility/site/team/person/service concepts are reused rather than redefined here.

<a id="patient-particulars-and-uncertainty"></a>

### Patient particulars and uncertainty

[Patient/booker observations](#patient-and-booker-details-in-form-order), [NIC output](nic-opd-output-trace.md#observed-output-fields-in-visual-groups), and [NIC registration-screen inventory](nic-registration-queue-candidates.md#supported-route-and-candidate-distinctions). These are separate source artefacts, not one universal patient form.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Patient name as supplied | Identify the person the care request concerns | Patient / supplying person / reception | S; preserve source name; no required first/last split |
| Other or previously recorded name context | Explain a meaningful naming difference | Patient / reception | C; not automatic evidence of another person |
| Date of birth where known | Record supplied birth-date information | Patient / supplying person / reception | S; observed in NIC registration-screen context, not SDMH appointment form |
| Reported age and unit | Retain the age actually supplied or displayed | Patient / reception | S; sources differ; years/months/days not all mandatory |
| Age reference date and certainty | Understand reported/estimated age without inventing DOB | Reception | C; no conversion into a falsely exact birth date |
| Sex or gender as the relevant source labels it | Retain meaning needed for that record purpose | Patient / reception | S; source labels differ; no automatic conversion or option list |
| Communication language preference | Support the relevant interaction | Patient / reception | C; not a clinical language/competence assessment |
| Provisional or uncertain identity context | Keep incomplete or disputed information visible | Reception / review function | C; no matching algorithm, mandatory ID or care-denial rule |
| Assistance or communication needs | Record help needed for registration/attendance | Patient / helper / reception | C; administrative purpose only, not clinical triage |

<a id="registration-and-issuer-scoped-references"></a>

### Registration and issuer scoped references

[Issuer/reference comparison](#reading-patient-references-in-three-source-contexts), [returning-person scope](returning-walk-in.md#identifier-scope), [optional national-reference context](#abha-applicability). A person, hospital registration, stay reference and queue token differ.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Local registration reference as labelled | Retrieve the relevant facility record | Patient / source record / reception | S; UHID and other source labels retained, no generation convention |
| Reference kind and issuing context | Understand which person/activity/document the number concerns | Reception / source record | S/C; separate labels observed; explicit classification candidate |
| Issuing facility centre or outside organisation | Prevent unrelated numbers being equated | Reception / issuing record | S/D; sender/facility scope described in sources |
| Registration date or time as recorded | Understand the registration event | Reception / source record | S; not automatically arrival or consultation time |
| Facility or centre association | Understand where this registration applies | Reception / administration | D/C; no shared global master or site uniqueness assumed |
| Optional national reference and source terminology | Retain a supplied relevant external reference | Patient / reception | S/D; older Health-ID label not silently equated with current verified linkage |
| Other identity evidence description and issuer | Record what supports the relevant enquiry | Patient / reception | C; purpose-specific, no universal document requirement |
| Lookup or check source and uncertainty | Explain how the selected record was associated | Reception / review function | C; declared/check evidence separate, no confidence score required |
| Applicable period or prior reference context | Explain changed or historical references where relevant | Reception / source record | C; patient numbers are not assumed to expire or persist universally |

<a id="contacts-addresses-and-communication-purpose"></a>

### Contacts addresses and communication purpose

[SDMH contact/address fields](#patient-and-booker-details-in-form-order) and [source output limits](nic-opd-output-trace.md#observed-output-fields-in-visual-groups). Patient, booker, household and work contacts need their own purpose.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Phone or mobile number | Reach the relevant person | Patient / supplying person / reception | S; no unique-patient or verified phone-owner inference |
| Whose number and permitted contact context | Distinguish patient contact from shared/helper contact | Supplying person / reception | C; possessing the number does not establish disclosure authority |
| Alternate contact and priority where needed | Provide another appropriate contact route | Patient / reception | C; optional, not a mandatory primary-contact model |
| Email address | Use the relevant electronic communication route | Patient / booker / reception | S; source patient email separate from booker mobile |
| Postal address as supplied | Record the relevant address | Patient / supplying person / reception | S; retain supplied value and uncertainty |
| City or locality | Locate the relevant address | Patient / reception | S; source city selector observed; further locality detail conditional |
| District state and PIN detail | Complete an address where useful | Patient / reception | C; not copied from facility-owner form as patient evidence |
| Address purpose and applicable period | Distinguish current/correspondence/other supplied context | Patient / reception | C; no forced address types or overwrite policy |
| Preferred channel and language context | Understand how the person wishes to be contacted | Patient / booker / reception | C; relates to the intended recipient, not whole household |
| Contact check or reachability evidence | Distinguish supplied details from a performed check | Reception | C; no OTP requirement or proof of message receipt |
| Communication preference or restriction context | Keep action-specific communication limitations visible | Patient / reception / relevant reviewing function | C; not a substitute for care consent or record-sharing authority |

<a id="related-people-and-purpose-specific-responsibilities"></a>

### Related people and purpose specific responsibilities

[Booker/relationship fields](#patient-and-booker-details-in-form-order), [release-authority distinction](../../../platform/records/entities/release-authority-custody-and-hold.md#request-and-authority), [child-account comparison](../../../research/software/README.md#u-win-citizen-child-linkage-and-output-distinction). Related-person purposes can repeat and need not coincide.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Related person name | Identify who is requesting helping or being contacted | Supplying person / reception | S; booker and named family reference observed |
| Stated relationship to patient | Record how the person describes the relationship | Supplying person / reception | S; does not verify family or decision authority |
| Purpose or responsibility in this interaction | Distinguish booker attendant guardian caregiver or other role | Patient / related person / reception | C; role words not a final enumeration or legal classification |
| Related person contact details | Contact that person for the relevant purpose | Related person / reception | S/C; booker mobile observed; further channels candidate |
| Emergency contact designation where provided | Identify a contact for that separate purpose | Patient / reception | C; not clinical decision authority or routine disclosure permission |
| Representative authority scope and supporting context | Distinguish claimed role from recorded authority for an action | Relevant reviewing function | C; no general guardian/capacity law or approval matrix chosen |
| Presence and availability for this attendance | Distinguish remote booker from actual accompanying person | Reception / supplying person | C; an appointment maker need not attend |
| Applicable period and contact order if useful | Understand changed relationships or who to contact | Patient / reception | C; optional, no permanent household authority inferred |
| Financial contact payer or agreed guarantor context | Separate arranging care from paying or accepting responsibility | Patient / relevant financial function | C; relative/payer is not automatically guarantor or refund recipient |

<a id="appointment-request-before-confirmation"></a>

### Appointment request before confirmation

[Requested department/doctor](#department-and-requested-doctor), [date preferences](#preferred-dates), [clinic request/confirmation context](#advance-pulmo-care-comparison). A request may precede a completed local registration.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Person or provisional request particulars | Know for whom care is requested | Patient / booker / reception | S/C; source patient particulars observed, association mechanics candidate |
| Booker and relationship context | Know who made the request | Booker / reception | S; does not confer care/record decision authority |
| Request channel and source context | Distinguish counter telephone web or other intake | Reception / booking function | D/C; described channels, no exhaustive fixed list |
| Requested facility and site | Identify intended care location | Booker / reception | C; selected host facility does not guarantee a slot |
| Requested department or service | Identify work being sought | Booker / reception | S/C; department observed, service-level detail candidate |
| Preferred doctor or team where relevant | Record preference without asserting assignment | Booker / reception | S; named doctor optional by workflow |
| Preferred date or date alternatives | Keep the request separate from the reserved time | Booker / reception | S; no universal requirement for exactly three dates |
| Request reason or administrative message | Provide relevant context for routing | Booker / reception | S; general message prompt, not a clinical diagnosis/triage record |
| Request time recorder and follow-up context | Keep request provenance and unresolved work understandable | Booking / reception function | C; no fixed request status list or deadline |
| Referral or prior paperwork association | Relate supplied papers to this request | Patient / reception | C; sending reference is not the destination registration |

<a id="confirmed-appointment-and-service-session-context"></a>

### Confirmed appointment and service session context

[Request/confirmation owner](entities/request-arrival-and-handoff.md#appointment-request-and-confirmation), [first-area service/location mapping](../../organisation/facilities/relationships.md#working-relationships-for-the-common-foundation). Session availability, a reservation and actual work are different concepts.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Appointment reference or confirmation record context | Distinguish a booking from request registration and token | Booking / reception function | C; no numbering rule or inspected universal booking layout |
| Patient and request association | Know which person/request this booking concerns | Booking / reception function | C; uncertain registration need not be silently resolved |
| Confirmed service location department and clinician context | Record what was actually arranged | Booking / service coordination | C; requested and arranged clinician/location may differ |
| Scheduled date start/end or session time | Describe planned timing and its local context | Booking / service coordination | C; request dates are not inspected confirmed time slots |
| Availability session or resource association | Relate the booking to the service being offered | Service coordination | C; no capacity/overbooking/clinical priority policy selected |
| Confirmation time actor and channel | Explain when/how the booking was confirmed | Booking function | D/C; confirmation described, detailed fields candidate |
| Conditional booking or payment context where used | Keep booking conditions separate from collected money | Booking / financial function | D/C; institution-specific, no universal payment/care gate |
| Administrative instructions and intended recipient | Explain where/how to attend and what papers to bring | Booking / reception function | D/C; no treatment preparation advice or receipt assumed |

<a id="arrival-check-in-queue-and-readiness-handoff"></a>

### Arrival check in queue and readiness handoff

[Arrival/queue owner](entities/request-arrival-and-handoff.md#arrival-registration-and-queue), [NIC token/room/preparer observations](nic-opd-output-trace.md#observed-output-fields-in-visual-groups). Registration-counter and clinical waiting contexts need not be one queue.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Actual arrival date/time and site | Distinguish physical arrival from a booking or registration timestamp | Reception / relevant service point | C; the observed registration date is not repurposed as arrival |
| Scheduled or walk-in entry context | Describe how this attendance began | Patient / reception | D; independent of being new or returning |
| Appointment association if one exists | Relate arrival to the intended booking | Reception | C; walk-in attendance need not invent an advance appointment |
| Selected or provisional registration association | Keep the person/source match and unresolved issue visible | Reception / review function | C; no automatic new identity or care-denial rule |
| Accompanying person for this arrival | Record who is actually present when relevant | Patient / reception | C; not inferred from original booker |
| Check-in action recorder and time | Distinguish processing at the service point from arrival | Reception / relevant service point | C; not an actual examined source form |
| Queue or token reference as issued | Identify the relevant waiting entry | Counter / queue function | S; token observed, uniqueness and persistence not proven |
| Queue purpose site and service point | Distinguish counter queue from consultation waiting | Queue / service function | D/C; no shared numbering or ordering rule assumed |
| Queue entry or movement context | Understand waiting re-routing or transfer | Queue / reception function | C; no clinical triage criteria or automated ranking |
| Readiness limitation or unresolved administrative work | Explain what is still needed for the next function | Reception / relevant receiving function | C; no hardcoded blocking or treatment-denial logic |
| Called or handed-off context and receiving function | Connect the attended service point to later consultation work | Reception / receiving team | C; a token/call does not establish a completed consultation |

<a id="cancellation-rescheduling-identity-correction-and-unfinished-work"></a>

### Cancellation rescheduling identity correction and unfinished work

[Returning uncertainty](returning-walk-in.md#decisions-and-handoff), [historical correction procedure](#kerala-dhs-correction-request-and-certificate-comparator). These are working change concepts, not a universal event/status model.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Change request kind and stated reason | Understand cancellation reschedule correction or routing change | Requester / recording function | C; no mandatory reason list or clinical detail requirement |
| Requester recorder and relevant date/time | Distinguish who asked who recorded and when it applies | Reception / reviewing function | C; not a permission/approval matrix |
| Original and changed appointment association | Keep replacement/rebooking context understandable | Booking function | C; no one-to-one replacement rule or in-place update design |
| Changed date service clinician or site context | Describe what was rearranged | Booking / service coordination | C; re-routing may also affect a queue and notice |
| Cancellation late-arrival or no-show assessment context | Explain the administrative classification and its basis | Relevant service function | C; no fixed grace period or automatic absence rule |
| Proposed corrected detail and original source context | Separate a correction request from verified amendment | Reception / relevant review function | C; no erase/overwrite/merge policy or legal conclusion |
| Possible duplicate and review disposition context | Record uncertainty and the decision without assuming identity | Relevant review function | C; shared name/phone/national reference is not automatic merge authority |
| Intended recipient channel and notification result | Distinguish requested/sent/delivered/received change information | Booking / communication function | C; communication evidence does not establish care acceptance |
| Continuing work owner and next action context | Keep an unresolved request or changed handoff understandable | Responsible function | C; no SLA/escalation/status schema selected |
| Cross-site registration and queue consequences | Retain source-scoped references when routing changes | Reception / receiving function | C; same patient need not get a universal cross-site number |

<a id="intake-paperwork-and-optional-funding-crosslinks"></a>

### Intake paperwork and optional funding crosslinks

[Referral comparison](#cross-record-mapping), [refund person/payer distinction](../../finance/self-pay/refund-form.md#form-in-displayed-visual-order), [policy/beneficiary context](../../finance/private-insurance/entities/policy-and-beneficiary.md). These are intake links; detailed clinical, financial and claims records stay in their owning later areas.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Referral sender and source reference | Keep the external issuer with its document/reference | Sending source / reception | S/D; PHC reference is not the receiving hospital registration |
| Referral purpose or requested destination context | Understand why/where onward work is requested | Sending source / reception | S/D; not clinical approval or receiving acceptance |
| Prior paper or document source/version context | Identify supplied previous records | Patient / reception | D/C; receipt is not clinical review |
| Document receipt time recorder and relevant use | Explain what was received for this intake | Reception | C; no file storage or complete evidence schema |
| Declaration consent or representative record association | Keep the particular administrative decision purpose clear | Patient / relevant reviewing function | S/C; observed declaration is not universal care/data-sharing consent |
| Declared funding or billing category context | Support routing where funding matters | Patient / financial intake | S/D; billing-type label not verified coverage or credit approval |
| Policy scheme or employer record associations | Relate supplied funding information to its source and period | Patient / financial intake | C; may repeat, no single insurer assumption or payer-order rule |
| Financial contact or authority document context | Separate payer/helping person from patient/guarantor | Patient / relevant financial function | C; liability/benefit/representative authority not inferred |
| Relevant receipt transaction or booking-payment association | Distinguish payment evidence from booked/attended service | Financial / booking function | C; no ledger posting/refund/entitlement decision in reception |

<a id="field-interpretation-and-stopping-rule"></a>

### Field interpretation and stopping rule

- **Names and contacts:** preserve meaningful supplied names, source and purpose. Shared phones/addresses do not identify one patient; booker contact is not automatically the patient’s preferred clinical-information recipient.
- **Dates and particulars:** unknown DOB stays unknown; reported age needs its unit/reference context. No silently calculated exact birth date, universal date mask or sex/gender conversion. Planned, arrived, registered, called and examined times have different meanings.
- **Relationships and authority:** claimed family/guardian/emergency/payer roles need their separate purpose. Helping, paying or holding an account does not establish clinical decision or data-sharing authority; particular verification/approval rules remain later.
- **Repeated and optional information:** additional contacts, prior names, related people, documents and policies are conditional; the inventory does not require collecting every field at every interaction. Patient/coverage associations can repeat without deciding eligibility, coordination or financial liability here.
- **Changes:** explain the affected person/reference/request/booking/arrival/queue and source history. Do not silently create another patient for every appointment/site, automatically merge duplicates, or mark a cancelled request as a completed consultation.

Use the [area2 flow and exceptions](README.md#patient-registration-and-appointments-workflow-review) and [logical relationship map](entities/request-arrival-and-handoff.md#working-patient-access-relationships) to review these concepts. Stop when the common work, field purposes, maintainers, repeated links and major exceptions are explainable. A verified real record chain, all institution-specific forms, current legal authority and witnessed notification are not research gates. Detailed notes/treatment/admission, claims, accounts, technical permissions and implementation remain later areas. No new external source was needed; all37AI hypotheses remain U.

<a id="earlier-source-specific-appointment-form-trace"></a>

## Earlier source-specific appointment form trace

<a id="sdmh-appointment-and-opd-registration-field-trace"></a>

This trace follows the public Santokba Durlabhji Memorial Hospital (SDMH) appointment form in display order. It compares that form with SDMH's instructions for first registration and returning patients, and with a blank referral slip issued as a specimen by the Ministry of Health and Family Welfare (MoHFW). The Jaipur comparison remains Advance Pulmo Care and SDMH. The PHC specimen comes from national guidance for 24-hour primary health centres in a maternal and newborn care context. The sources show what each form or instruction asks for. The SDMH counter form, resulting patient record, confirmed booking and clinician handoff were unavailable for inspection. The public form was read without entering or submitting data. [SDMH appointment form](https://labreports.sdmh.in/appointment), [SDMH patient care services](https://labreports.sdmh.in/patient-care-services), [MoHFW referral slip, Annexure 2, printed page 20](https://nhmodisha.gov.in/wp-content/uploads/2023/09/Guidelines_for_operationalising_24_hours_functioning_PHCs.pdf#page=29)

<a id="sdmh-public-appointment-form"></a>

## SDMH public appointment form

“Booker” below means the person filling in the form, who can be the patient or someone requesting an appointment for them. The labels are the form's visible headings, prompts or option text. Supply roles are read from the labels and declaration. The table records what the public form establishes about intake.

<a id="department-and-requested-doctor"></a>

### Department and requested doctor

| Form input under Find Your Doctor | Candidate entity | Who supplies it | What the form establishes |
|---|---|---|---|
| **Select Department** | SDMH department requested for consultation | Booker selects from SDMH's list. | The form offers a department choice for the request. |
| **Select Doctor** | Requested consultant | Booker selects from SDMH's doctor selector. | The form asks for a doctor. The adjacent weekday display concerns availability. Neither records who ultimately sees the patient. |

<a id="preferred-dates"></a>

### Preferred dates

| Form input under Preferred Date of Appointment | Candidate entity | Who supplies it | What the form establishes |
|---|---|---|---|
| **1st Date** | Appointment request, first date preference | Booker enters a date. | First preference input. |
| **2nd Date** | Appointment request, second date preference | Booker enters a date when supplying another preference. | Separate second preference input. |
| **3rd Date** | Appointment request, third date preference | Booker enters a date when supplying another preference. | Separate third preference input. |

The blank form shows preferred dates and weekday availability. It shows no patient-entered appointment time, confirmed slot, confirmation reference or arrival marker. The notice tells the booker to treat the appointment as confirmed when confirmation is received and to call **70731 - 11911** for same-day or next-day appointments. SDMH's registration instructions limit advance appointments to consultants who offer them. [SDMH appointment form](https://labreports.sdmh.in/appointment), [SDMH patient care services, Registration / Consultation item 2](https://labreports.sdmh.in/patient-care-services)

<a id="patient-and-booker-details-in-form-order"></a>

### Patient and booker details in form order

| Form input under Patient Details | Candidate entity | Who supplies it | What the form establishes |
|---|---|---|---|
| **Name of Patient** | Patient | Booker supplies the patient's name. | Names the person for whom consultation is requested. |
| **Patient Mobile No.** | Patient contact | Booker supplies the patient's mobile contact. | The form asks separately for a patient mobile and a booker mobile. The form alone does not identify the owner of a shared number. |
| **Patient Email id** | Patient contact | Booker supplies the patient's email. | The form asks for a patient email, leaving the channel used for confirmation open. |
| **Appointment Person Name** | Person making the appointment | Booker supplies the appointment maker's name. | Identifies the booking role. The person attending or signing may differ. |
| **Person Mobile No.** | Appointment maker's contact | Booker supplies the appointment maker's mobile contact. | The field follows the appointment maker's name and is distinct from the patient's mobile field. |
| **Relationship with Patient** | Appointment maker's relationship to patient | Booker states the relationship. | A stated relationship is visible at intake. The form leaves verification and authority to act open. |
| **Name of Father / Husband** | Patient's family relation named by the form | Booker supplies the name prompted by SDMH. | A separate family reference. The form leaves when it applies and whether the person is present or authorised open. |
| **UHID or IPD Number, if known** | SDMH patient number or SDMH IPD number offered as a reference | Booker supplies a number when known. | One field accepts either named reference and preserves the **if known** condition. There is no separate number-type selector. The counter instructions explain UHID reuse. The form leaves IPD number granularity, lookup and number-type resolution open. |
| **Gender** · **Male**, **Female** | Patient detail as labelled by SDMH | Booker selects from the displayed options. | The public markup starts with **Male** selected. The initial choice gives no evidence about any patient's answer. |
| **Address** | Patient address detail | Booker supplies the patient's address. | The address prompt is under Patient Details. |
| **Select City** | City associated with the patient address details | Booker selects from SDMH's list. | City is asked separately. The form leaves how SDMH records or verifies the combined address open. |
| **Message** | Appointment request note | Booker supplies free text. | The text area has a general message prompt. It gives no dedicated place for a referral letter, sender number or clinical handoff. Its public form markup uses the same submission field name as **Address**, so the two prompts alone give no evidence of how SDMH stores them. |

<a id="submission-check-and-declaration"></a>

### Submission check and declaration

| Form input | Candidate entity | Who supplies it | What the form establishes |
|---|---|---|---|
| **Enter the code shown** | Web form verification challenge | Booker copies the displayed code. | This is a check on form submission. It provides no patient identifier. |
| **Declaration by patient / attendant** | General registration and care declaration | Patient or attendant, as specified by the form. | The checkbox accompanies general consent to hospital registration, examination, investigation and treatment as appropriate to the condition. The declaration also states that treatment-related claims and legal action are subject to Jaipur jurisdiction. The form gives no evidence that any particular person agreed or how authority is checked. |

The **book appointment** button submits the request. The form does not expose the hospital's submission validation, confirmation channel or intake record. General consent here is specific to the printed declaration. ABDM health-record sharing has its own consent context. [SDMH appointment form](https://labreports.sdmh.in/appointment), [NHA guidelines for Health Information Providers, section 4.1](https://abdm.gov.in/strapicms/uploads/HIP_HIU_Guidelines_f85df336ec.pdf)

<a id="cross-record-mapping"></a>

## Cross-record mapping

The counter column describes published instructions rather than the contents of an observed counter record. Shared asks indicate comparable information. To establish transfer, the evidence would need to show where staff read a value, where they record or confirm it, and what passes to the next person.

| Item and candidate entity | SDMH appointment form | SDMH first-registration or revisit instructions | PHC referral slip and supplier | Overlap, difference or evidence needed |
|---|---|---|---|---|
| Patient's name and address | **Name of Patient**, **Address**, **Select City** from the booker. | Patient supplies particulars at the Enquiry Desk, with assistance if unable to write. SDMH asks for name and address as shown on documents. | **Name of Patient**, **Address** on the slip prepared by the sending PHC. | Name and address appear in all three sources. A separate city prompt is visible online. Check an authorised blank or redacted counter form and a linked example to see whether staff retrieve either source or enter the details again. |
| Age and sex or gender detail | **Gender** with two options. The blank form has no age input. | SDMH asks for age as shown on documents. Its published list gives no corresponding gender label. | **Age**, **Sex** recorded by the sending PHC. | Age overlaps between the instructions and slip. Preserve the separate labels **Gender** and **Sex**. Any translation depends on how the SDMH counter actually records these details. |
| Patient contact and other people | Separate patient mobile and email, appointment maker's name, mobile and relationship, and father or husband name. | SDMH asks for phone number as shown on documents. A patient or attendant can give a prior UHID. | No dedicated patient contact, booking person or attendant fields in this specimen. | Phone information overlaps at a general level. Which person's number the desk uses, who receives confirmation and whether the booker is present remain open. |
| Consultation destination and handoff recipient | Department and doctor requested by the booker. | Patient names the consultant they wish to see. A consultant may use an OPD sheet when recommending admission. | **Referred to (Name and/or location of Health facility)** comes from the sending PHC. Its **Signature & Name of Medical Officer** identifies the sending clinician. | Requested consultant overlaps between SDMH sources. Referral destination is a facility or location. Confirm actual routing and treating doctor from the OPD handoff, including any covering clinician. |
| Request, confirmation, arrival and referral timing | Three date preferences. Confirmation must be received. Same-day or next-day requests are directed to the phone line. | SDMH offers booking for consultants taking prior appointments and directs patients to the counter for registration. | **Date and Time** entered at the sending PHC on the referral slip. | The referral timestamp, preference, confirmation and arrival refer to different steps. A confirmation sample and arrival or register record are needed to show how one request progresses. |
| SDMH UHID | May be offered in **UHID or IPD Number, if known**. | SDMH generates a first UHID after form submission and payment. On revisit, the patient or attendant is asked to quote the previous UHID or carry prior medical records. | **Registration Number** on the referral slip is supplied by the sending PHC. | SDMH's UHID links to its patient registration across visits. The PHC number is interpreted with its issuing PHC. Reuse of the same digits supplies no cross-facility match. |
| SDMH IPD number | Alternative in the same **UHID or IPD Number, if known** input. | Revisit guidance names the UHID. It gives no rule for IPD number lookup or conversion. | The specimen provides no SDMH IPD reference. | The web form's shared box establishes accepted prompts only. Verify what the IPD number identifies at SDMH, who assigns it and how it can lead to a patient registration before using it like a UHID. |
| PHC origin, number and reason for referral | No named referral field. The general **Message** field leaves any referral use open. | Instructions mention prior medical records for a revisit. They give no referral intake method. | **Name of PHC, District**, **Registration Number**, **Reason for referral/Diagnosis** and the medical officer's signature and name are supplied by the sending PHC. The slip also carries clinical history, findings and treatment information. | The issuer and its registration reference travel together on this specimen. The slip has no separately labelled referral document number. Verify whether SDMH retains the slip, records the issuer and external number, or directs it to the treating doctor. |
| Appointment, token and OPD sheet references | No appointment reference or token is visible in the blank form. SDMH communicates confirmation separately. | SDMH mentions the OPD sheet in **Admission** item 1. The instructions give no sheet number, queue token or confirmed booking reference. | The sending PHC's registration reference is the number shown. | If issued, a booking reference would identify a booking in the issuing appointment channel, a token a place in the issuing queue, and a slip reference the issuing facility's document or linked visit. Their existence and formats at SDMH are open. Evidence would include a blank or redacted confirmation, queue artifact and OPD sheet. |
| Declaration and submission check | General patient or attendant declaration plus code for the web form. | Desk instructions give no equivalent declaration or submission code. | The sending medical officer signs the referral. | The patient's or attendant's agreement, the medical officer's signature and the web check serve different purposes. Ask who is recorded as consenting if that question matters at the counter. |

Source locations for this mapping are the [SDMH appointment form](https://labreports.sdmh.in/appointment), [SDMH Registration / Consultation items 1–4 and Admission item 1](https://labreports.sdmh.in/patient-care-services), and the [MoHFW PHC referral slip specimen](https://nhmodisha.gov.in/wp-content/uploads/2023/09/Guidelines_for_operationalising_24_hours_functioning_PHCs.pdf#page=29).

<a id="abha-applicability"></a>

## ABHA applicability

The inspected SDMH form and counter instructions have no ABHA prompt. The PHC referral specimen has a PHC registration number and no ABHA field. The clinic's public booking form does not ask for ABHA either. These sources leave any separate ABDM-enabled reception channel at either Jaipur facility open.

Where an ABDM-enabled channel is independently demonstrated, ABHA number and ABHA address belong to the national programme. NHA describes voluntary provision and verification for linking, with the hospital or clinic retaining its own patient identifier. The NHA Scan & Share example uses profile sharing to obtain a registration queue token and then an outpatient slip. Consent to share health records has a separate purpose from profile sharing for registration and from the SDMH declaration. No ABHA row is mapped to a field or lookup in this Jaipur trace. [NHA HIP guidelines, section 4.1](https://abdm.gov.in/strapicms/uploads/HIP_HIU_Guidelines_f85df336ec.pdf), [NHA rollout example](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1865633&lang=2&reg=48), [ABHA explainer](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2017129&lang=2&reg=48)

<a id="advance-pulmo-care-comparison"></a>

## Advance Pulmo Care comparison

The clinic's public form requests a preferred date and a time slot, along with name, age and mobile, and says the clinic confirms the request separately. The clinic asks patients to arrive early for registration, says walk-ins depend on availability and suggests bringing previous medical records. Its public materials leave the counter form, patient number, lookup, referral handling and handoff to Dr. Godara open. [Advance Pulmo Care booking form, FAQ and Before Your Visit](https://drrakeshgodara.com/)

- **Fictional scheduled first arrival.** Someone requests a slot, receives a separate confirmation and reaches the clinic before the consultation. The useful evidence would be what reception uses to locate the confirmed booking and what it creates for a first visit.
- **Fictional returning walk-in.** Someone arrives without a booking and brings an earlier prescription. If a walk-in can be accommodated, the useful evidence would be how reception links today's arrival to earlier care and what Dr. Godara receives before seeing the patient.

<a id="next-exception-workflow"></a>

## Next exception workflow

The [returning walk-in trace](returning-walk-in.md) examines a recovered UHID, a search with several possible matches, and a referral with a number from a PHC.

<a id="patient-navigation"></a>

## Patient navigation

The [patient home](entities/patient.md) synthesizes this patient/booker/reference evidence and links [OPD](../../clinical-care/consultation/field-trace.md#header-in-form-order) and [lab-request handoff](../../diagnostics/laboratory/field-trace.md#what-can-cross-from-the-opd-note-to-intake) observations. Exact tables remain here and in those traces. The comparison does not establish a common patient identifier or actual data transfer. [Entity index](../../catalogue.md).

<a id="reception-activity-home"></a>

## Reception activity home

[OPD appointment request/arrival/queue/handoff](entities/request-arrival-and-handoff.md) links these exact request/identity/declaration fields to the separate confirmation/arrival/queue evidence gaps. [Patient](entities/patient.md) and [OPD consultation](../../clinical-care/consultation/entities/opd-consultation-and-note.md) remain distinct.

<a id="saved-patient-identity-navigation-check-18-november-2026"></a>

## Saved patient identity navigation check 18 November 2026

Accepted as source-purpose learning/navigation synthesis only, not actual identity resolution, authority or a received-record chain. Two routes checked through **saved owners and source-register entries only**. No original reopened, new identity resolved, screenshot values copied or contemporary source/legal/adoption check. Each route ends at the missing association or authority/receipt evidence; all full field tables remain in their existing owner.

**Registration/output association.** [Patient issuer variations](entities/patient.md#observed-fields-and-identifier-variations) → [NIC output labels](nic-opd-output-trace.md#observed-output-fields-in-visual-groups) → [selection/revisit/reprint context](nic-opd-output-trace.md#selection-search-and-reprint-context) → [responsibility mapping](nic-opd-output-trace.md#field-and-responsibility-mappings) → [source register R8](../../../research/sources.md#nic-r8-generated-opd-output-trace---18-november-2026) and [owning source/version](nic-opd-output-trace.md#source-version-and-complete-page-inspection). The11-page NIC manual has December2020 production metadata, no verified effective release; PDF8 is a partially visible generated **demonstration** outpatient record, PDF9–10 provide search/menu context. UHID, EHR ID, department reference, token and registration time are separately labelled. Menu Duplicate versus prose Duplicate Slip does not demonstrate same-person merging, a new attendance or unchanged reprint behaviour. Those relationships in the later saved fictional history are stipulated, not source-verified. Separate Q static queue screens have no proven common site/version/reference with R. Thus generated reference association, correct person, persisted registration, delivered version and clinical receipt remain separate. No evidence shows SDMH uses R/Q; [SDMH mapping](#cross-record-mapping) remains unjoined locally.

**Patient versus another person.** [SDMH patient/booker field table](#patient-and-booker-details-in-form-order) → [cross-record mapping](#cross-record-mapping) → [reception source register](../../../research/sources.md#reception-and-patient-access-evidence). The saved public web form/instructions were inspected November2026 without submission; no controlled form date/current internal version is established. Name of Patient and Appointment Person Name, separate contacts and stated relationship support distinct information roles, not a verified representative. The conditional UHID/IPD prompt does not determine number type or authority. [F590 separate applicant/patient/collector/receipt observations](../../../platform/records/release-form-trace.md#visible-labels-in-visual-order) → [blank versus FAQ limits](../../../platform/records/release-form-trace.md#current-instructions-compared-with-the-blank) → [source register](../../../research/sources.md#medical-records-custody-access-release-and-retention-evidence) adds a **different institution/purpose**, not an SDMH release route. F590 has no printed revision/effective date;24June2023 creation metadata and asset version/hash identify the retrieved blank, not a patient's packet/version or current approval. Its receiver-versus-applicant authority-letter note does not settle a non-patient applicant's authority. No actual approved applicant/collector, patient permission, released packet/version or recipient receipt was inspected. These source-separated roles prevent kin/booker/contact/payer from being silently promoted to authority; no cross-institution person match or automatic family link is established.

<a id="patient-demographic-correction-discovery-access-outcome-20-november-2026"></a>

## Patient demographic correction discovery access outcome 20 November 2026

The saved patient/booker and identifier studies leave correction/association authority unresolved. Root ran once: `patient name correction UHID form`, domains `aiims.edu`,`aiimsjodhpur.edu.in`,`pgimer.edu.in`,`sgpgims.org.in`,`jipmer.edu.in`. One new potential primary role/procedure page was selected, [PGIMER department page523](https://pgimer.edu.in/PGIMER_PORTAL/PGIMERPORTAL/GlobalPages/JSP/Page_Data.jsp?dep_id=523). Its original open timed out; zero substantive body/form pages were inspected. Title/snippet mentions do not supply verified departmental duties, current correction steps, approver, proof requirements, changed values or retained history.

One query/one selected family/one original attempt; no retry, alternative host or second-family opening. Other general registration, clinical assessment, administrative or end-of-life results were not correction-form substitutes. No populated record, actual request, patient/clinical value, treatment/legal conclusion, merge or numbering rule is adopted. This finite access outcome is parked; patient-demographic correction and cross-record update remain Open. All37AI U, staff feedback after build, research only/no implementation or Git operation.

<a id="aiims-internal-centre-reference-scope"></a>

## AIIMS internal centre reference scope

[AIIMS 2024 internal transfer procedure](../../../journeys/referrals-and-transfer/README.md#aiims-internal-centre-transfer-and-patient-reference-scope) explicitly distinguishes the retained UHID from a new centre-specific CR number when transferring to another AIIMS centre. The owning trace preserves page, role and version limits. This adds within-institution reference scope to patient mapping; it does not resolve the parked demographic-correction gap, establish inter-hospital matching or define new database fields.

<a id="reading-patient-references-in-three-source-contexts"></a>

## Reading patient references in three source contexts

**20 November 2026 — saved-evidence bridge, no new original inspection.** Read a reference together with its issuing institution, document purpose and stated care context. Similar labels do not establish interchangeable numbers.

| Source context and owning evidence | What is explicitly supported | What remains unestablished |
| --- | --- | --- |
| [ACTREC outpatient instructions, source O](../../finance/self-pay/tariff-and-concession-candidates.md#primary-originals-editions-and-applicability) | Saved procedure describes registration and a registered case-file/smart-card account used in its outpatient financial route | These are record/account terms, not an inspected identifier-field layout. No number format, person-to-account cardinality, universal hospital ID or completed financial/clinical event follows |
| [AIIMS2024 internal-centre transfer](../../../journeys/referrals-and-transfer/README.md#aiims-internal-centre-transfer-and-patient-reference-scope) | In the stated transfer to another AIIMS centre, UHID remains while a new centre-specific CR number is generated following computer entry | Does not define external matching, every return/ward move, format, admission granularity or correction/merge authority |
| [Safdarjung initial nursing assessment](../../hospital-care/admission/ward-receipt.md#relevant-fields-in-visual-order) | The blank prints UHID No. and IP NO separately alongside patient particulars | Their co-presence does not verify transcription, authoritative registration/admission association or actual ward receipt. Do not equate either with another source's CR |

The comparison connects person, source record/account and care-context references without choosing a universal key, entity count or database relationship. ACTREC's undated public procedure, AIIMS's2024 protocol and Safdarjung's2021 manual/specimen retain their separate edition/adoption limits. No sources were reopened for this synthesis; actual matching, correction history, attendance and authority remain Open. All37 AI hypotheses U; staff feedback after build; research only.

<a id="kerala-dhs-correction-request-and-certificate-comparator"></a>

## Kerala DHS correction request and certificate comparator

**21 November 2026 — first substantive correction-procedure evidence in this owner.** [Kerala DHS medical-record maintenance guidelines](https://dhs.kerala.gov.in/wp-content/uploads/2021/12/dhs-book-scaning.pdf#page=19), cover reference MR/089891/2021/DHS dated18December2021; PDF19–20/printed18–19. This is a historical, departmental source, not verified current statewide applicability, a national requirement or a software specification.

| Source-described purpose/role | Relationship supported | What is not established |
| --- | --- | --- |
| Correction requests handled in MRD under Head of Institution authentication; supporting proof may be sought | Requester, record department and authenticating role differ | No actual permission grant, verified applicant, completed decision, register or software-edit authority |
| Name correction certificate: parent request and listed supporting identity/certificate documents | Specific correction purpose, requester category and supporting material | Parent wording is not a universal rule for adult patients or proof of representation; listed evidence is not a global mandatory checklist |
| Income correction certificate: patient request and income evidence | Another correction purpose uses a differently stated requester/evidence context | No inferred eligibility, charge/concession revision or automatic downstream update |
| Initial minor correction, including age/spelling: patient request and supporting identity/school evidence | Minor-correction context differs from the separately named certificate purposes | No definition covering every possible correction, mandatory field layout or merge/duplicate-resolution procedure |

**Important source tension:** printed18 advises against changing entries once recorded while also routing correction requests through MRD; printed19 describes certificate issuance. Preserve both statements. The selected pages do not explain whether a certificate is appended, how it is associated with the original, whether any registration value changes, who makes a technical amendment or how recipients receive it. Do not translate this into an implemented overwrite/append-only policy or claim a verified correction history.

**Mapping implications, not proposed fields:** distinguish the original source record, request, evidence, authentication/decision and resulting certificate/document. Old/new-value prompts, patient/request/certificate identifiers, reasons, dates, signatures, received notice and supersession are not inspected blank fields here. Current medical, civil-registration and account references are not automatically corrected together. Separate identity association, demographic correction and clinical-record amendment; no same-person match or legal validity has been decided.

**Discovery/inspection ledger:** two root queries, once each: `hospital patient name correction UHID application procedure` with domains `aiims.edu`,`jipmer.edu.in`,`aiimsrishikesh.edu.in`,`aiimsbhubaneswar.nic.in`; then `hospital "patient" "name correction" form` with `gov.in`,`edu.in`,`ac.in`. One JIPMER MRD original timed out, zero adopted body facts. Kerala source was newly selected after saved deduplication; web-tool open rejected its size, then one ordinary verified-TLS exact-URL download succeeded.33pages/12475815bytes/SHA256 `b392d4456461ca83ded38bc7cca6fdb51f087c0f572e6347ab81e68bf8c77162`. Image-only extraction supplied no usable text. Root visually inspected complete cover1, introduction2 and substantive19/20; no further pages or referenced circulars followed. No search-snippet findings, current-law conclusion, clinical instruction, populated record, account/contact/Git or implementation. All37AI U, staff feedback after build. Independent reviewer inspected complete cover1 and substantive19/20 and accepted the saved mapping without factual correction.

## Extracted design reading path

These sections now have one canonical owner:

- [Contact and identifier dictionary](../contact-and-identifier-dictionary.md)
