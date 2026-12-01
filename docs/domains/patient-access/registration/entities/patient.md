# Patient

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patient"></a>

# Patient

A person named in a request or care record. In this research, keep that person separate from the appointment maker, family contact, payer, record applicant and collector. An OPD consultation and an IPD admission are separate activities involving the person; a hospital number, contact or similar name does not by itself establish identity or join episodes. This is a synthesis of reviewed forms, not a universal patient definition or matching rule. [Entity index](../../../catalogue.md) · [Refreshed learning inventory](../README.md#candidate-inventory) · [Two saved-evidence navigation routes](../field-mappings.md#saved-patient-identity-navigation-check-18-november-2026).

<a id="first-conceptual-erd-patient-registration"></a>

## First conceptual ERD patient registration

**25 November 2026 — proposed conceptual design, part of the expressly authorised first ERD slice.** Read with [organisation, facility and people views](../../../organisation/facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people). Reuse the same person/facility meanings; repeated labels in diagrams are not duplicate proposed tables. These are candidate concepts/associations, not a global patient master, software schema, final access policy or source-observed national standard.

<a id="view-three-patient-and-local-registration"></a>

### View three patient and local registration

```mermaid
flowchart TD
    PERSON["Person: subject of care, possibly provisional particulars"]
    REGISTRATION["Local patient registration and recorded particulars"]
    ISSUER["Issuing facility or centre context"]
    SITE_SCOPE["Applicable facility or site scope as recorded"]
    LOCAL_REF["Locally issued reference and purpose"]
    EXTERNAL["Outside record or source-labelled reference"]
    ASSOCIATION["Proposed or checked outside-to-local association"]
    EVIDENCE["Association source, attribution and uncertainty"]
    RELATED["Another person"]
    ROLE["Related-person purpose and relevant period"]
    CONTACT["Contact or address use: subject and purpose"]
    AUTHORITY["Supporting authority for the particular action"]
    PERSON -->|"is represented locally in"| REGISTRATION
    ISSUER -->|"issues or maintains"| REGISTRATION
    REGISTRATION -->|"has recorded applicability within"| SITE_SCOPE
    REGISTRATION -->|"may carry references with stated meaning"| LOCAL_REF
    EXTERNAL -->|"can be considered through"| ASSOCIATION
    ASSOCIATION -->|"concerns the proposed local record"| REGISTRATION
    ASSOCIATION -->|"retains its basis in"| EVIDENCE
    RELATED -->|"acts in a particular capacity through"| ROLE
    ROLE -->|"concerns this local patient context"| REGISTRATION
    ROLE -.->|"may require separate supporting context"| AUTHORITY
    PERSON -.->|"has relevant contact use"| CONTACT
    RELATED -.->|"can supply a shared or helper contact use"| CONTACT
```

**Easy reading:** Meena is the person. C27 is her clinic's source-labelled local reference. H104 is the hospital's separate local reference. A proposed association explains why the two records are believed to concern the same human and who recorded that basis; it is not a database merge or unrestricted sharing permission. Her husband remains another person with a particular booker/contact role. His phone can be used for that purpose without making him the patient or automatically authorising record release.

**Role scope:** this view links a helper to the local patient context only. Booking-, attendance- or action-specific purpose/period must be associated with the actual later record when that slice is added; it is not a permanent registration-wide authority. Self-booking can refer to the same person without inventing a second human.

<a id="proposed-relationship-meanings-and-multiplicity"></a>

### Proposed relationship meanings and multiplicity

No minimum-field, global uniqueness or mandatory identity-document rule is decided. Labels such as UHID, IP or CR retain their source purpose; even a number supplied in a registration screen may refer to another activity.

| Relationship | Proposed meaning and repeatability | Important boundary |
| --- | --- | --- |
| Person ↔ local registration | The local record concerns the care subject and the particulars attributed to that source/context. The same human may have records at separate issuing facilities | This diagram's person is a real-world meaning, not a mandatory globally linked object or prerequisite to recording an unidentified patient. Suspected duplicates within one issuer are uncertainty to review, not a designed normal or automatic merge |
| Issuing facility/centre ↔ local registration | Preserve who issues/maintains a registration and the recorded applicable scope; registrations repeat for different people | One group/brand does not imply one shared registration scope. Cross-site numbering/uniqueness and whether an issuer covers several sites remain explicit open design decisions |
| Registration ↔ source-labelled local reference | Several historical/source references may be relevant, each with its actual kind/issuer/purpose | No fixed number format, global uniqueness, reuse/retirement policy or automatic equivalence among UHID/IP/CR/ABHA is selected |
| External record/reference ↔ proposed/checked local association | The association records both contexts plus source/basis, contributor/reviewer if known, relevant date and unresolved issue | A carried document, shared phone/name or claimed link does not prove identity, accepted referral or permission to combine/share records |
| Patient context ↔ another person ↔ purpose | A patient can have several helpers; the same helper can assist several patients in different contexts/periods | Booker, attendant, emergency contact, representative, payer and refund recipient are not automatically one role/authority. Self-booking does not require inventing another human |
| Subject/purpose ↔ contact or address use | A subject can have several appropriate contacts/addresses; different subjects can supply the same value | Use belongs to a stated subject/purpose/context. A helper phone does not become all patients' identity or blanket communications permission |
| Particular action ↔ supporting authority | Preserve the basis for a specific representative/record-sharing/other action where relevant | This is not a mandatory form for all registration; legal applicability, sufficiency, consent/authority policy and final permissions remain separate |
| Source particulars ↔ correction or uncertainty | Preserve what was supplied, proposed change, attribution and known/unknown context | Correcting one local record does not automatically change another institution's records or make copied historical documents retroactively accurate |

<a id="information-purposes-to-refine-later"></a>

### Information purposes to refine later

Use [existing registration/contact/related-person fields](../field-mappings.md#patient-registration-and-appointments-working-field-inventory), [source-specific reference observations](#observed-fields-and-identifier-variations) and [outside-reference clarification](request-arrival-and-handoff.md#practical-review-of-changed-bookings-and-outside-references). The existing86 grouped concepts remain unchanged.

- **Person particulars:** supplied name and meaningful alternatives, DOB if known or reported age/unit/as-of context, source-labelled sex/gender, relevant communication/assistance and uncertainty. No forced DOB, name split or conversion rule.
- **Local registration/reference:** issuing context, kind/purpose, locally recorded reference and dates, relevant scope and source evidence. No choice of UUID/public ID or code generation.
- **Contacts and related people:** whose contact, purpose/channel/period, person/relationship and particular supported authority where needed. No generic emergency-contact-as-guardian shortcut.
- **Association/correction:** outside/source reference, proposed local association, basis/attribution, checked/uncertain context and later supported change. No identity-matching algorithm, duplicate merge or automatic source overwrite.

<a id="small-clinic-hospital-and-exception-checks"></a>

### Small clinic hospital and exception checks

| Check | Expected conceptual interpretation |
| --- | --- |
| Meena is new at Nirmal and later new at Savera | One human meaning, separately issued/maintained registrations; any record link retains explicit source evidence and scope |
| Meena returns to Nirmal next month | Continuing local registration does not itself create today's appointment, attendance or consultation; those are the next ERD slice |
| Two people share the husband's phone | Separate care subjects/purpose-specific contact uses; do not equate or merge them |
| Unknown DOB or incomplete particulars | Preserve supplied/estimated information and uncertainty, not invented certainty or a universal identity prerequisite |
| Nirmal registration is corrected after hospital receipt of a copy | Local correction and communicated/received revision are distinct; no automatic rewrite of Savera's record or original copies |
| A doctor working at Savera becomes a patient there | Work person/engagement/account and care-registration meanings remain purpose-specific; no automatic HR-to-clinical identity join or access |
| A referred newborn or unidentified patient has limited particulars | Preserve the care subject and known context without requiring a prior national identity or portal account; specialised maternal/newborn linkage remains with its existing owner |

**Still open:** organisation/site registration scope; proposed versus accepted local association; exact identity/privacy boundaries; who may check/correct records; contact/representative authority policy; atomic fields and local uniqueness/duplicate handling. These are not secretly settled by arrow shapes. A later ERD slice can connect booking/attendance to this registration without treating any of them as the person's identity. No migrations, database changes, application code or live operations.

<a id="working-patient-access-concepts"></a>

## Working patient access concepts

**23 November 2026 — area2 common-foundation inventory.** These are13 concepts/record purposes to understand, not13 tables or a new universal patient master. They reuse the first-area organisation/facility/site/department/service/person distinctions. [Flow and exceptions](../README.md#patient-registration-and-appointments-workflow-review) → [86 grouped field concepts](../field-mappings.md#patient-registration-and-appointments-working-field-inventory) → [logical links](request-arrival-and-handoff.md#working-patient-access-relationships).

| Concept or record purpose | Plain meaning and boundary |
| --- | --- |
| Patient/person particulars | Whom care is requested for; supplied particulars may be incomplete. A booking, account, name or phone is not proof of identity |
| Local registration and issuer-scoped reference | The facility/centre association and number context; different issuers and record purposes may produce different references for the same person |
| Contact/address with purpose | How/where the relevant person can be contacted. Shared values do not merge people or establish who may receive clinical information |
| Related person and responsibility association | A person helping, booking, accompanying, named as guardian/emergency contact or financially involved; each purpose is distinct and can change |
| Appointment request | Requested care/preferences before a confirmed arrangement; a request may have provisional person particulars without a completed local registration |
| Offered service/session context | Where and when a team/service is offered, reusing first-area services/sites. It is not a patient booking, clinical priority rule or guaranteed capacity |
| Confirmed appointment | An attributable arrangement for the patient/service/time/context. It is not actual arrival, completed registration, performed consultation or guaranteed refund entitlement |
| Today's administrative attendance/check-in | A particular arrival/intake occasion and its care-routing context. It may be booked or walk-in; it is not automatically an IPD admission or clinical note |
| Queue entry and service-point context | Waiting/routing for a specific counter or service. A counter token and clinic token need not be the same reference or sequence |
| Change/correction/uncertainty context | A cancellation, rebooking, suspected duplicate, correction or unresolved association and its affected original/source context. No fixed event model or merge policy implied |
| Received intake/referral document | Supplied prior papers or referral with their source and purpose. Received information is not automatically reviewed, authoritative or accepted onward work |
| Optional declared funding association | Supplied scheme/insurance/employer/payer context, potentially repeated. Reception does not decide eligibility, payer ordering, liability or claim settlement |
| Handoff and unfinished administrative work | What has been routed and what remains with which function. A booked slot/token does not prove the doctor actually saw the patient |

**Shared-person caution:** a helper can book for several patients, and a patient can have several helpers/contacts. This does not create household-wide record access. If a staff member is also a patient, shared name/contact alone cannot link their work identity and care records or grant access. Those are purpose/access decisions for later design.

**Scope boundary:** patient clinical history, allergy/medication/coding capture, full consent/representation assessment, admission, detailed coverage/claims, accounts and technical access remain their own areas. Their relevant supplied references can be retained at intake without moving every downstream field into registration. No source/current-law check or implementation was performed for this working inventory.

<a id="observed-fields-and-identifier-variations"></a>

## Observed fields and identifier variations

- **Patient versus booker:** SDMH's appointment form separately asks for patient name/mobile/email and appointment-person name/mobile/relationship. The observed **UHID or IPD Number, if known** is one conditional input accepting two kinds of reference; it does not define their equivalence. The exact labels, suppliers and limits remain in [patient/booker fields](../field-mappings.md#patient-and-booker-details-in-form-order).
- **Issuer matters:** [Cross-record mapping](../field-mappings.md#cross-record-mapping) compares SDMH UHID/IPD references with a national PHC referral specimen's Registration No. Neither supports identity equivalence across hospitals/clinics. [ABHA applicability](../field-mappings.md#abha-applicability) preserves voluntary national-identity context separately from local registration.
- **Clinical-document variation:** [OPD header](../../../clinical-care/consultation/field-trace.md#header-in-form-order) uses its own patient/OPD-consultation labels; [lab request fields](../../../diagnostics/laboratory/field-trace.md#request-fields-in-visual-order) use MRD No., AGE and SEX. The lab blank does not define an age unit/date of birth; OPD Gender and lab SEX have no verified field conversion.
- **Financial context:** [Refund-request fields](../../../finance/self-pay/refund-form.md#form-in-displayed-visual-order) separate UHID/MRN, IP/OP, paid-by and proposed account holder. Patient, payer and permitted refund recipient cannot be collapsed.

The reception trace links the original [SDMH appointment form](https://labreports.sdmh.in/appointment) and patient-care instructions, inspected as published web material in November 2026 without submission; no displayed form version or current internal counter record was established. The separately linked MoHFW PHC specimen has maternal/newborn primary-care scope. Lab and financial source dates/applicability remain with their owning traces; no common current form is asserted.

<a id="related-records-and-cross-area-handoffs"></a>

## Related records and cross-area handoffs

[Returning-patient lookup](../returning-walk-in.md#identifier-scope) keeps issuer/type and uncertain matches visible. [OPD-to-lab correspondence](../../../diagnostics/laboratory/field-trace.md#what-can-cross-from-the-opd-note-to-intake) follows patient/order context into a [lab request](../../../diagnostics/laboratory/entities/lab-request.md); it is a candidate comparison across published sources, not observed SDMH-to-Safdarjung exchange. A [lab report](../../../diagnostics/laboratory/entities/lab-report.md) needs its own patient/request/specimen association. [Bill](../../../finance/self-pay/entities/bill.md) and [payment](../../../finance/self-pay/entities/payment.md) retain episode allocation and payer roles.

<a id="unresolved-questions"></a>

## Unresolved questions

Current patient-master and episode identifiers, issuer/version provenance, correction/duplicate resolution, authorized search, identity verification and actual transfer permissions remain open. Use [reception validation questions](../../../../research/deferred-field-validation.md#reception-registration-and-handoff) and the owning traces' questions; this summary grants no access and supplies no new identity rule. Related administrative reading hypothesis: [opportunities index](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs).

Related activity homes: [OPD consultation/clinical note](../../../clinical-care/consultation/entities/opd-consultation-and-note.md) and [IPD admission/bed allocation](../../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md). A person is distinct from either activity and their issuer-specific records.

Funding evidence has separate scoped homes: [private insured person](../../../finance/private-insurance/entities/policy-and-beneficiary.md), [KASP beneficiary](../../../finance/public-schemes/entities/beneficiary-and-entitlement.md) and [employer beneficiary/employee](../../../finance/employer-arrangements/entities/agreement-entitlement-and-credit.md#employee-and-beneficiary-entitlement-evidence). None replaces the person or proves cross-model identity/entitlement from similar labels.

[OPD request/arrival/queue/handoff](request-arrival-and-handoff.md) links reception activity; [ward receipt/nursing assignment](../../../hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md) links inpatient receiving/endorsement. Neither a request nor a nursing list substitutes for verified person/record association.

[NIC registration/search/output and queue candidates](../nic-registration-queue-candidates.md) add a separate documentary software comparator. No proven person match, SDMH adoption, common token or accepted doctor handover follows; candidates are approved and [R8 output fields/mappings/history](../nic-opd-output-trace.md) are accepted with source/reference/history/receipt limits. Exact tables remain in that trace.

<a id="clinical-erd-continuation"></a>

## Clinical ERD continuation

**30 November 2026 — later authorised conceptual extension.** The [connected clinical ERD](../../../clinical-care/consultation/entities/opd-consultation-and-note.md#clinical-conceptual-erd-three-connected-views) now diagrams these record meanings with proposed relationship multiplicities and specialty checks. This existing owner retains its detailed source observations and field candidates; the diagram does not replace them, grant authority or create physical tables/migrations. Prior research-only or pre-extension statements describe their earlier checkpoints.
