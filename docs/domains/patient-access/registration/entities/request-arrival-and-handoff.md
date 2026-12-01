# Request arrival and handoff

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="opd-appointment-request-arrival-queue-and-handoff"></a>

# OPD appointment request arrival queue and handoff

A request for an OPD appointment, its confirmation, physical arrival, registration/matching, waiting for a service point and handoff to the consulting doctor are distinct activities/evidence. Reuse [patient](patient.md), [hospital/clinic](../../../organisation/facilities/entities/clinical-establishment.md) and [OPD consultation/note](../../../clinical-care/consultation/entities/opd-consultation-and-note.md). A confirmed request does not prove arrival or clinical consultation. [Nonfinancial entity index](../../../catalogue.md#care-handoff-and-records-entity-group).

<a id="working-patient-access-relationships"></a>

## Working patient access relationships

**23 November 2026 — common logical mapping, not a schema or source-proven transaction chain.** The [field inventory](../field-mappings.md#patient-registration-and-appointments-working-field-inventory) labels source observations, descriptions and candidate information. This map explains how to use the concepts without fixing cardinalities, keys, statuses, ownership permissions or technical record architecture.

| Things connected | Meaning to preserve | Main variation or failure |
| --- | --- | --- |
| Patient ↔ local registration/reference ↔ issuing facility/centre | A number must retain its issuer, type and record purpose | External numbers, missing numbers and centre-specific references are not automatically equal or globally reusable |
| Patient ↔ contact/address purpose | Supplied contact/address values concern a particular subject/purpose/period | Household sharing, wrong number, different correspondence address or a later change does not create another patient automatically |
| Patient ↔ related person ↔ responsibility purpose | Booking, accompanying, emergency contact, representative and payer are distinct associations | One helper may assist several patients; one relationship label does not establish every authority |
| Booker ↔ request ↔ patient particulars | Identify who asks for care and for whom | Patient can be the booker; remote booker and actual attendant can differ |
| Request ↔ intended facility/site/service/doctor | Keep preferences as requested context | A preferred date or doctor is not a reserved slot or eventual treating clinician |
| Request ↔ confirmed/revised appointment | Explain what was actually arranged and any replacement | A request can remain unconfirmed or be rearranged; no universal one-to-one replacement structure assumed |
| Appointment ↔ offered service/session context | Relate planned care to relevant site/team/time | Service unavailability and timing conflicts need context; no automatic capacity/overbooking/triage policy chosen |
| Patient/local registration ↔ today's attendance | Keep continuing person/source registration distinct from this intake occasion | Returning patient can attend again; reprinting an earlier paper is not today's attendance |
| Appointment ↔ arrival/check-in where booked | Associate actual arrival with the intended arrangement | Walk-in need not have an advance appointment; confirmation is not attendance |
| Attendance ↔ counter/clinical queue entries | Explain waiting for the appropriate function | Counter token, clinic token, queue position and source references are not interchangeable or fixed across days |
| Attendance/routing ↔ received service handoff | Explain which person/papers reached which function | Called, ready or sent does not prove clinician acceptance or completed consultation |
| Source record ↔ copy/reprint | A print or displayed copy concerns some source/version | Duplicate-slip action is not duplicate-person resolution, new registration, paid service or collected paper |
| Patient/request/attendance ↔ referral/intake document ↔ source issuer | Preserve external context alongside local care records | Prior records may be supplied before or after booking; received paper does not settle identity, clinical review or acceptance |
| Patient/attendance ↔ optional funding/payer evidence | Link supplied funding context without treating it as patient identity or actual payment | Several arrangements/beneficiaries may be relevant; detailed eligibility/order/guarantor/settlement decisions remain later |
| Change request ↔ original and proposed/revised context | Understand cancellation, new slot, demographic correction or suspected duplicate | Correction request is not executed amendment; shared values are not a merge decision; cancellation is not a consultation |
| Change ↔ intended notification/recipient and result | Keep requested, sent and received information distinct | Failed contact, helper-only phone or unconfirmed delivery cannot be silently treated as patient acknowledgement |
| Site/service re-routing ↔ registration/attendance/queue context | Change destination while keeping person and issuer context clear | Another site may require its own local registration; it is not automatically a new person, appointment or admitted stay |
| Unfinished work ↔ maintaining/receiving function | Explain what remains to be clarified or acted on | No-show, arrived-left-unseen, unresolved identity and unconfirmed request are different administrative situations |

**Reference and time rules for review:** reference labels retain source meaning; no global numbering or match algorithm is chosen. Planned appointment time, physical arrival, registration processing, queue movement and consultation time remain distinct. A missing timestamp alone does not prove absence. A clinical-priority decision is not inferred from an administrative queue entry.

**Cross-area boundary:** first-area site/service/staff associations supply context; the later OPD consultation/note records clinical work. Payment/refund, clinical-care consent, record release and admission each keep their own decisions/evidence. A supplied identifier, payment or signature is not universal authority to proceed, share records or end care. These are purpose distinctions, not implemented blockers or a legal policy.

<a id="appointment-request-and-confirmation"></a>

## Appointment request and confirmation

The [SDMH department/doctor fields](../field-mappings.md#department-and-requested-doctor), [preferred dates](../field-mappings.md#preferred-dates) and [patient/booker fields](../field-mappings.md#patient-and-booker-details-in-form-order) are the exact observed-field homes. Booker supplies requested consultant/date preferences and particulars; booker is not automatically patient, actual consulting doctor or authorised representative. The form offers no patient-entered consultation time, confirmed slot/reference or arrival marker. Its notice says confirmation must be received; a completed request/declaration or weekday display is not that evidence.

Source: SDMH public appointment form/patient-care instructions, reviewed November 2026 with no substantive form/process version established; original links remain in [the form trace](../field-mappings.md#sdmh-public-appointment-form). [APC comparison](../field-mappings.md#advance-pulmo-care-comparison) and [Jaipur scheduled/returning scenarios](../README.md#scheduled-first-arrival-and-returning-walk-in) retain clinic request/confirmation, conditional walk-in and early-registration context. Their practice is not one hospital's form/queue. No confirmed booking specimen or actual scheduling event was inspected.

<a id="arrival-registration-and-queue"></a>

## Arrival registration and queue

[Reception inventory](../README.md#candidate-inventory) distinguishes arrival, first registration, returning-patient matching, registration queue and consultation queue. SDMH instructions put new-UHID issuance after form submission/payment; returning patients quote previous UHID or carry prior records. The [missing-UHID trace](../returning-walk-in.md#decisions-and-handoff) preserves unclear or competing matches and unresolved decision authority. No verified arrival/queue record, timestamp definition, local token, ordering rule or clerk search interface was found for the Jaipur settings.

The separately sourced [ABDM Scan & Share example](../README.md#abdm-context) concerns a **registration-counter token** and outpatient slip, not proof of Jaipur adoption, clinical consultation order or permission to share clinical records. ABHA, local UHID, request reference and temporary token cannot be equated. The published example is not a scanned Jaipur queue artifact.

<a id="handoff-and-verification-boundary"></a>

## Handoff and verification boundary

Requested consultant, matched patient record and readiness for consultation require independently supported association. [OPD header](../../../clinical-care/consultation/field-trace.md#header-in-form-order) names the consulting doctor in its own source; a booking selector does not prove who saw the patient. On a [referral](../../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md), sender reference and received papers retain their issuer and authority. No documented common transfer or automatic record match links the institutions.

Who confirms booking, records physical arrival, resolves competing identities, controls the local queue and acknowledges patient/record handoff remains [open](../../../../research/deferred-field-validation.md#reception-registration-and-handoff). A real chain needs attributable confirmation/arrival, correct local registration, permitted routing and recipient evidence; these are evidence needs, not new universally required fields. [Prior-record reading assessment](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) remains untested/unmeasured; the detailed fields and fictional paths stay in their original traces.

<a id="published-problem-evidence-versus-possible-exceptions"></a>

## Published problem evidence versus possible exceptions

[OPD access impact studies](../measured-problem-evidence.md) now provide institution-specific literature evidence of access-time and experience burden, with exact timing/sample limits. Entry, counter arrival, service, called/reached consultation and accepted responsibility remain distinct endpoints. The studies do not quantify current local identity/record rework or prove receiver acknowledgement failures. No mandatory fields, new entity or product workflow chosen.

[NIC registration/search/output and queue candidates](../nic-registration-queue-candidates.md) add a separate documentary software comparator. No proven person match, SDMH adoption, common token or accepted doctor handover follows; candidates are approved and [R8 output fields/mappings/history](../nic-opd-output-trace.md) are accepted with source/reference/history/receipt limits. Exact tables remain in that trace.

<a id="practical-review-of-changed-bookings-and-outside-references"></a>

## Practical review of changed bookings and outside references

**23 November 2026 — C, common candidates, not newly observed source fields.** The [clinic/hospital walkthrough](../../../../journeys/practical-review-one-small-clinic-and-one-hospital.md#practical-review-one-small-clinic-and-one-hospital) tests two cross-area links more explicitly:

| Existing association | Information to retain and maintaining function | What must not follow automatically |
| --- | --- | --- |
| Changed appointment → intended service, patient communication and separately affected records | Reception retains original/requested/confirmed arrangement, reason, effective context, intended recipient, communication result and unresolved action; service lead confirms availability | A cancelled/rearranged appointment does not itself cancel an issued prescription, external investigation, admission recommendation, bill or advance |
| Outside registration/referral → local patient/attendance | Reception/records retains external issuer, reference label, document source/version, proposed local association, who recorded the association and remaining uncertainty | A shared name/phone or carried referral is not a global identity merge, transfer acceptance or unrestricted record access |

Both concepts already exist within the18 access mappings and field groups; this is a meaning refinement, not two proposed new tables. A first-time hospital registration can concern a person already registered at the sending clinic. Booking, receiving registration, document receipt and clinical review retain their own attribution. If the person's association remains uncertain, preserve that uncertainty for the appropriate function; this review prescribes neither an identity algorithm nor withholding of care.

<a id="clinical-erd-continuation"></a>

## Clinical ERD continuation

**30 November 2026 — later authorised conceptual extension.** The [connected clinical ERD](../../../clinical-care/consultation/entities/opd-consultation-and-note.md#view-one-access-and-actual-care) now diagrams these record meanings with proposed relationship multiplicities and specialty checks. This existing owner retains its detailed source observations and field candidates; the diagram does not replace them, grant authority or create physical tables/migrations. Prior research-only or pre-extension statements describe their earlier checkpoints.
