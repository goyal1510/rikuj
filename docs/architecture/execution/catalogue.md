# Whole-platform command and query catalogue

Status: selected documentation design, 2026-12-01. **No implemented endpoints, SDK or client.** [API](api-contract.md), [transaction](transaction-contract.md), [file](file-contract.md) and [value](value-contract.md) contracts are mandatory. [Exact field/operation registry](registry.json) · [Verification](verification.md).

Descriptive API paths are centrally selected. C01–C50 are coverage IDs, not route selectors, roles or client-supplied authority. Each operation has an explicit target, result owner, capability, input/control profile, preconditions, effect boundary and writer set in JSON. This is not generic table CRUD.

## Input/action modes

| Mode | Input boundary |
| --- | --- |
| draft | Exact draft/proposed fields and typed parts only, mode-denied milestone fields rejected; existing parent/material version checked. |
| source | Original source facts/time/issuer/evidence; trusted channel/writer derived, no invented local performance/payment/authority. |
| transition / decide / execute / dispatch | Existing target/expected versions/reason/evidence and sealed material where needed; no attributes or changed amount/payee payload. |
| worker / internal | Authenticated service/private port only, no browser route, exact lease/material/source contract. |
| query | Bounded current-scope/projection; no business-record writes, source-only identity preserved. |

The field profiles identify exact permitted DTO vocabulary. Reference wire fields carry branded public refs, code selections carry published value/version refs, money/quantities are strings. Common/audit/scope/provider path/digest fields are not mass-assignable. Public/proposed record inputs remain subject to the exact domain/field/parent authority; parts are static members, not caller table dispatch. A new root never needs a fictional prior ETag.

## Domain operations

### C01 — Operating organisation, facility, service and local reference foundation

**Root:** `organisation.facilities`. **API group:** `/api/v1/directory/facilities`. [Physical fields/constraints](../database/platform/domains/01-foundation.md).

**Queries:** `POST /api/v1/directory/facilities/search` (c01.search, c01.search.v1); `GET /api/v1/directory/facilities/{public_id}` (c01.detail, c01.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c01.party.record` | source / browser | `organisation.parties → organisation.parties` | `POST /api/v1/directory/facilities/actions/party-record` |
| `c01.facility.register` | draft / browser | `organisation.facilities → organisation.facilities` | `POST /api/v1/directory/facilities/actions/facility-register` |
| `c01.site.configure` | draft / browser | `organisation.sites → organisation.sites` | `POST /api/v1/directory/facilities/actions/site-configure` |
| `c01.service.offer` | draft / browser | `organisation.service_offers → organisation.service_offers` | `POST /api/v1/directory/facilities/actions/service-offer` |
| `c01.registration.record_grant` | source / browser | `organisation.registration_grants → organisation.registration_grants` | `POST /api/v1/directory/facilities/actions/registration-record_grant` |
| `c01.opening.check_readiness` | transition / browser | `organisation.readiness_items → organisation.readiness_items` | `POST /api/v1/directory/facilities/actions/opening-check_readiness` |

**Required domain result:** One clinic, a two-site hospital and an independently operated laboratory retain distinct operator, premises, service, issuer and registration evidence.

### C02 — Commercial accounts, service agreements and contracted authority

**Root:** `commercial.customer_accounts`. **API group:** `/api/v1/business/accounts`. [Physical fields/constraints](../database/platform/domains/01-foundation.md).

**Queries:** `POST /api/v1/business/accounts/search` (c02.search, c02.search.v1); `GET /api/v1/business/accounts/{public_id}` (c02.detail, c02.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c02.account.onboard` | draft / browser | `commercial.customer_accounts → commercial.customer_accounts` | `POST /api/v1/business/accounts/actions/account-onboard` |
| `c02.agreement.draft` | draft / browser | `commercial.agreement_versions → commercial.agreement_versions` | `POST /api/v1/business/accounts/actions/agreement-draft` |
| `c02.agreement.activate` | transition / browser | `commercial.agreement_versions → commercial.agreement_versions` | `POST /api/v1/business/accounts/actions/agreement-activate` |
| `c02.service.contract` | draft / browser | `commercial.agreement_services → commercial.agreement_services` | `POST /api/v1/business/accounts/actions/service-contract` |
| `c02.company_invoice.prepare` | draft / browser | `commercial.company_invoice_versions → commercial.company_invoice_versions` | `POST /api/v1/business/accounts/actions/company_invoice-prepare` |
| `c02.company_payment.allocate` | execute / browser | `finance.effect_versions → commercial.company_payment_allocations` | `POST /api/v1/business/accounts/actions/company_payment-allocate` |

**Required domain result:** Full-service and module-only agreements differ without changing record ownership; effective authority changes preserve old periods.

### C03 — Work relationships, credentials and assigned clinical scope

**Root:** `organisation.work_assignments`. **API group:** `/api/v1/people/professionals`. [Physical fields/constraints](../database/platform/domains/01-foundation.md).

**Queries:** `POST /api/v1/people/professionals/search` (c03.search, c03.search.v1); `GET /api/v1/people/professionals/{public_id}` (c03.detail, c03.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c03.engagement.record` | source / browser | `organisation.work_engagements → organisation.work_engagements` | `POST /api/v1/people/professionals/actions/engagement-record` |
| `c03.assignment.propose` | draft / browser | `organisation.work_assignments → organisation.work_assignments` | `POST /api/v1/people/professionals/actions/assignment-propose` |
| `c03.credential.record` | source / browser | `organisation.professional_credentials → organisation.professional_credentials` | `POST /api/v1/people/professionals/actions/credential-record` |
| `c03.credential.verify` | source / browser | `organisation.credential_checks → organisation.credential_checks` | `POST /api/v1/people/professionals/actions/credential-verify` |
| `c03.credential.resolve_review` | transition / browser | `organisation.credential_review_items → organisation.credential_review_items` | `POST /api/v1/people/professionals/actions/credential-resolve_review` |

**Required domain result:** One doctor has one engagement and two site assignments; ending one assignment leaves the other and qualification history intact.

### C04 — RBAC, attributes, representation and domain-specific approvals

**Root:** `iam.scoped_role_assignments`. **API group:** `/api/v1/access/authority`. [Physical fields/constraints](../database/platform/domains/01-foundation.md).

**Queries:** `POST /api/v1/access/authority/search` (c04.search, c04.search.v1); `GET /api/v1/access/authority/{public_id}` (c04.detail, c04.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c04.role.draft` | draft / browser | `iam.role_template_versions → iam.role_template_versions` | `POST /api/v1/access/authority/actions/role-draft` |
| `c04.role.publish` | transition / browser | `iam.role_template_versions → iam.role_template_versions` | `POST /api/v1/access/authority/actions/role-publish` |
| `c04.grant.propose` | draft / browser | `iam.authority_effect_revisions → iam.authority_effect_revisions` | `POST /api/v1/access/authority/actions/grant-propose` |
| `c04.authority.request` | draft / browser | `iam.authority_requests → iam.authority_requests` | `POST /api/v1/access/authority/actions/authority-request` |
| `c04.authority.decide` | decide / browser | `iam.authority_requests → iam.authority_decisions` | `POST /api/v1/access/authority/actions/authority-decide` |
| `c04.authority.execute` | execute / browser | `iam.authority_requests → iam.approved_execution_events` | `POST /api/v1/access/authority/actions/authority-execute` |
| `c04.authority.restrict` | draft / browser | `iam.access_restrictions → iam.access_restrictions` | `POST /api/v1/access/authority/actions/authority-restrict` |
| `c04.representation.accept` | execute / browser | `iam.authority_requests → iam.subject_representation_grants` | `POST /api/v1/access/authority/actions/representation-accept` |
| `c04.support.begin` | execute / browser | `iam.authority_requests → iam.support_access_sessions` | `POST /api/v1/access/authority/actions/support-begin` |
| `c04.support.end` | transition / browser | `iam.support_access_sessions → iam.support_access_sessions` | `POST /api/v1/access/authority/actions/support-end` |

**Required domain result:** Approving a refund authorises the exact unchanged amount/payee/version only; permission from one scope cannot combine with another scope. Support sessions never imply general chart access.

### C05 — Registration, uncertain identity and corrections

**Root:** `patient.patient_records`. **API group:** `/api/v1/patients`. [Physical fields/constraints](../database/platform/domains/02-patient-access.md).

**Queries:** `POST /api/v1/patients/search` (c05.search, patient.registration.search.v2); `GET /api/v1/patients/{public_id}` (c05.detail, patient.registration.detail.v2).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c05.registration.create` | draft / browser | `patient.patient_records → patient.patient_records` | `POST /api/v1/patients/actions/registration-create` |
| `c05.registration.correct` | draft / browser | `patient.particular_change_requests → patient.particular_change_requests` | `POST /api/v1/patients/actions/registration-correct` |
| `c05.identity.open_review` | draft / browser | `patient.identity_review_cases → patient.identity_review_cases` | `POST /api/v1/patients/actions/identity-open_review` |
| `c05.identity.resolve_review` | transition / browser | `patient.identity_review_cases → patient.identity_review_cases` | `POST /api/v1/patients/actions/identity-resolve_review` |
| `c05.identifier.associate` | draft / browser | `patient.identifier_associations → patient.identifier_associations` | `POST /api/v1/patients/actions/identifier-associate` |
| `c05.contact.set_preference` | draft / browser | `patient.communication_preferences → patient.communication_preferences` | `POST /api/v1/patients/actions/contact-set_preference` |
| `c05.contact.record` | draft / browser | `patient.patient_records → identity.contact_uses` | `POST /api/v1/patients/actions/contact-record` |
| `c05.address.record` | draft / browser | `patient.patient_records → identity.address_uses` | `POST /api/v1/patients/actions/address-record` |

**Required domain result:** Unknown DOB and shared phone remain valid; correcting a local name does not silently rewrite an outside report or another business record.

### C06 — Requested booking, availability and reservations

**Root:** `scheduling.appointments`. **API group:** `/api/v1/appointments`. [Physical fields/constraints](../database/platform/domains/02-patient-access.md).

**Queries:** `POST /api/v1/appointments/search` (c06.search, scheduling.appointment.search.v2); `GET /api/v1/appointments/{public_id}` (c06.detail, scheduling.appointment.detail.v2); `POST /api/v1/appointment-requests/search` (c06.requests_search, scheduling.request.search.v1); `GET /api/v1/appointment-requests/{public_id}` (c06.request_detail, scheduling.request.detail.v1); `POST /api/v1/appointments/availability/search` (c06.availability, scheduling.availability.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c06.appointment.request` | draft / browser | `scheduling.appointment_requests → scheduling.appointment_requests` | `POST /api/v1/appointments/actions/appointment-request` |
| `c06.appointment.confirm` | draft / browser | `scheduling.appointments → scheduling.appointments` | `POST /api/v1/appointments/actions/appointment-confirm` |
| `c06.appointment.reschedule` | draft / browser | `scheduling.appointments → scheduling.booking_changes` | `POST /api/v1/appointments/actions/appointment-reschedule` |
| `c06.appointment.cancel` | transition / browser | `scheduling.appointments → scheduling.appointments` | `POST /api/v1/appointments/actions/appointment-cancel` |
| `c06.availability.configure` | draft / browser | `scheduling.availability_intervals → scheduling.availability_intervals` | `POST /api/v1/appointments/actions/availability-configure` |
| `c06.resource.reserve` | draft / browser | `scheduling.reservations → scheduling.reservations` | `POST /api/v1/appointments/actions/resource-reserve` |

**Required domain result:** First-time/returning and booked/walk-in remain independent; an external source-confirmed booking can preserve partial timing without an invented date.

### C07 — Arrival, counter queue and service queue

**Root:** `scheduling.attendances`. **API group:** `/api/v1/reception/attendance`. [Physical fields/constraints](../database/platform/domains/02-patient-access.md).

**Queries:** `POST /api/v1/reception/attendance/search` (c07.search, reception.attendance.search.v2); `GET /api/v1/reception/attendance/{public_id}` (c07.detail, reception.attendance.detail.v2); `POST /api/v1/reception/queues/entries/search` (c07.queue_search, reception.queue.search.v1); `GET /api/v1/reception/queues/entries/{public_id}` (c07.queue_detail, reception.queue.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c07.attendance.register` | draft / browser | `scheduling.attendances → scheduling.attendances` | `POST /api/v1/reception/attendance/actions/attendance-register` |
| `c07.queue.enter` | draft / browser | `scheduling.queue_entries → scheduling.queue_entries` | `POST /api/v1/reception/attendance/actions/queue-enter` |
| `c07.queue.call` | transition / browser | `scheduling.queue_entries → scheduling.queue_entries` | `POST /api/v1/reception/attendance/actions/queue-call` |
| `c07.queue.redirect` | transition / browser | `scheduling.queue_entries → scheduling.queue_events` | `POST /api/v1/reception/attendance/actions/queue-redirect` |
| `c07.attendance.record_departure` | transition / browser | `scheduling.attendances → scheduling.attendances` | `POST /api/v1/reception/attendance/actions/attendance-record_departure` |
| `c07.queue.configure` | draft / browser | `scheduling.queue_definitions → scheduling.queue_definitions` | `POST /api/v1/reception/queues/actions/configure` |

**Required domain result:** Reprinting a slip creates no attendance; redirection changes the queue destination without registering a new patient.

### C08 — Tasks, independent module queues and contextual conversations

**Root:** `coordination.work_items`. **API group:** `/api/v1/work/items`. [Physical fields/constraints](../database/platform/domains/02-patient-access.md).

**Queries:** `POST /api/v1/work/items/search` (c08.search, c08.search.v1); `GET /api/v1/work/items/{public_id}` (c08.detail, c08.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c08.task.open` | draft / browser | `coordination.work_items → coordination.work_items` | `POST /api/v1/work/items/actions/task-open` |
| `c08.task.assign` | draft / browser | `coordination.assignment_events → coordination.assignment_events` | `POST /api/v1/work/items/actions/task-assign` |
| `c08.task.accept` | transition / browser | `coordination.work_items → coordination.work_items` | `POST /api/v1/work/items/actions/task-accept` |
| `c08.task.block` | draft / browser | `coordination.blocker_links → coordination.blocker_links` | `POST /api/v1/work/items/actions/task-block` |
| `c08.task.clear_blocker` | transition / browser | `coordination.blocker_links → coordination.blocker_links` | `POST /api/v1/work/items/actions/task-clear_blocker` |
| `c08.task.complete` | transition / browser | `coordination.work_items → coordination.work_items` | `POST /api/v1/work/items/actions/task-complete` |
| `c08.conversation.open` | draft / browser | `coordination.conversations → coordination.conversations` | `POST /api/v1/work/items/actions/conversation-open` |
| `c08.message.send` | draft / browser | `coordination.messages → coordination.messages` | `POST /api/v1/work/items/actions/message-send` |
| `c08.queue.configure` | draft / browser | `coordination.work_queues → coordination.work_queues` | `POST /api/v1/work/items/actions/queue-configure` |

**Required domain result:** One patient has two independent tasks; completing or reassigning one leaves the other intact. Attachments remain inaccessible to an unauthorised thread participant.

### C09 — Consultation notes, history, medicines and allergies

**Root:** `clinical.clinical_contacts`. **API group:** `/api/v1/clinical/consultations`. [Physical fields/constraints](../database/platform/domains/03-clinical.md).

**Queries:** `POST /api/v1/clinical/consultations/search` (c09.search, clinical.consultation.search.v2); `GET /api/v1/clinical/consultations/{public_id}` (c09.detail, clinical.consultation.detail.v2); `GET /api/v1/clinical/notes/{public_id}` (c09.note_detail, clinical.note.detail.v1); `POST /api/v1/clinical/notes/search` (c09.note_history, clinical.note.search.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c09.consultation.start` | draft / browser | `clinical.clinical_contacts → clinical.clinical_contacts` | `POST /api/v1/clinical/consultations/actions/consultation-start` |
| `c09.note.draft` | draft / browser | `clinical.note_versions → clinical.note_versions` | `POST /api/v1/clinical/consultations/actions/note-draft` |
| `c09.note.sign` | execute / browser | `clinical.note_versions → clinical.attestations` | `POST /api/v1/clinical/consultations/actions/note-sign` |
| `c09.note.addendum` | draft / browser | `clinical.note_versions → clinical.note_versions` | `POST /api/v1/clinical/consultations/actions/note-addendum` |
| `c09.history.record` | source / browser | `clinical.history_items → clinical.history_items` | `POST /api/v1/clinical/consultations/actions/history-record` |
| `c09.allergy.record` | source / browser | `clinical.allergy_statements → clinical.allergy_statements` | `POST /api/v1/clinical/consultations/actions/allergy-record` |
| `c09.medicine.review` | draft / browser | `clinical.medicine_reconciliations → clinical.medicine_reconciliations` | `POST /api/v1/clinical/consultations/actions/medicine-review` |

**Required domain result:** Late entry and correction preserve original signed text; not-known allergy is not none and a carried prescription is not current use.

### C10 — Findings, assessment, plans, actual work and review

**Root:** `clinical.plan_versions`. **API group:** `/api/v1/clinical/care-plans`. [Physical fields/constraints](../database/platform/domains/03-clinical.md).

**Queries:** `POST /api/v1/clinical/care-plans/search` (c10.search, c10.search.v1); `GET /api/v1/clinical/care-plans/{public_id}` (c10.detail, c10.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c10.finding.record` | source / browser | `clinical.findings → clinical.findings` | `POST /api/v1/clinical/care-plans/actions/finding-record` |
| `c10.assessment.record` | draft / browser | `clinical.clinical_assessments → clinical.clinical_assessments` | `POST /api/v1/clinical/care-plans/actions/assessment-record` |
| `c10.plan.draft` | draft / browser | `clinical.plan_versions → clinical.plan_versions` | `POST /api/v1/clinical/care-plans/actions/plan-draft` |
| `c10.plan.revise_intent` | draft / browser | `clinical.plan_intent_replacement_links → clinical.plan_intent_replacement_links` | `POST /api/v1/clinical/care-plans/actions/plan-revise_intent` |
| `c10.care.record_decision` | source / browser | `clinical.scoped_care_decisions → clinical.scoped_care_decisions` | `POST /api/v1/clinical/care-plans/actions/care-record_decision` |
| `c10.work.record` | source / browser | `clinical.performed_works → clinical.performed_works` | `POST /api/v1/clinical/care-plans/actions/work-record` |
| `c10.result.review` | draft / browser | `clinical.clinical_reviews → clinical.clinical_reviews` | `POST /api/v1/clinical/care-plans/actions/result-review` |

**Required domain result:** Dental completed work stays linked to the original intended item; revised future treatment is not a second actual procedure or charge. Review identifies the exact report version.

### C11 — Prescriptions, investigation orders and fulfilment

**Root:** `clinical.order_versions`. **API group:** `/api/v1/clinical/orders`. [Physical fields/constraints](../database/platform/domains/03-clinical.md).

**Queries:** `POST /api/v1/clinical/orders/search` (c11.search, c11.search.v1); `GET /api/v1/clinical/orders/{public_id}` (c11.detail, c11.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c11.order.draft` | draft / browser | `clinical.order_versions → clinical.order_versions` | `POST /api/v1/clinical/orders/actions/order-draft` |
| `c11.order.issue` | transition / browser | `clinical.order_versions → clinical.order_versions` | `POST /api/v1/clinical/orders/actions/order-issue` |
| `c11.order.cancel_item` | transition / browser | `clinical.order_items → clinical.order_items` | `POST /api/v1/clinical/orders/actions/order-cancel_item` |
| `c11.order.record_fulfilment` | source / browser | `clinical.order_item_events → clinical.order_item_events` | `POST /api/v1/clinical/orders/actions/order-record_fulfilment` |
| `c11.prescription.draft` | draft / browser | `clinical.prescription_versions → clinical.prescription_versions` | `POST /api/v1/clinical/orders/actions/prescription-draft` |
| `c11.prescription.issue` | transition / browser | `clinical.prescription_versions → clinical.prescription_versions` | `POST /api/v1/clinical/orders/actions/prescription-issue` |

**Required domain result:** Cancelling one requested test does not cancel sibling tests; supply, administration and report review do not follow automatically from issuing an order.

### C12 — Specialty courses, anatomy, charts and family-linked care

**Root:** `clinical.care_courses`. **API group:** `/api/v1/clinical/courses`. [Physical fields/constraints](../database/platform/domains/03-clinical.md).

**Queries:** `POST /api/v1/clinical/courses/search` (c12.search, c12.search.v1); `GET /api/v1/clinical/courses/{public_id}` (c12.detail, c12.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c12.course.open` | draft / browser | `clinical.care_courses → clinical.care_courses` | `POST /api/v1/clinical/courses/actions/course-open` |
| `c12.course.record_session` | source / browser | `clinical.course_session_links → clinical.course_session_links` | `POST /api/v1/clinical/courses/actions/course-record_session` |
| `c12.anatomy.chart` | draft / browser | `clinical.anatomical_charts → clinical.anatomical_charts` | `POST /api/v1/clinical/courses/actions/anatomy-chart` |
| `c12.patient.link_context` | source / browser | `clinical.patient_context_links → clinical.patient_context_links` | `POST /api/v1/clinical/courses/actions/patient-link_context` |
| `c12.specialty.record_material_event` | source / browser | `clinical.reproductive_material_events → clinical.reproductive_material_events` | `POST /api/v1/clinical/courses/actions/specialty-record_material_event` |
| `c12.specialty.record_delivery` | source / browser | `clinical.radiotherapy_delivery_events → clinical.radiotherapy_delivery_events` | `POST /api/v1/clinical/courses/actions/specialty-record_delivery` |
| `c12.specialty.record_dialysis` | source / browser | `clinical.dialysis_session_contexts → clinical.dialysis_session_contexts` | `POST /api/v1/clinical/courses/actions/specialty-record_dialysis` |
| `c12.specialty.record_pathway` | source / browser | `clinical.transplant_pathway_events → clinical.transplant_pathway_events` | `POST /api/v1/clinical/courses/actions/specialty-record_pathway` |

**Required domain result:** Tooth, eye laterality, rehab partial session, twins, donor/recipient, oncology course and pathology derivation remain distinguishable without copying clinical protocols.

### C13 — Admission, ward/bed allocation, occupancy and movements

**Root:** `clinical.inpatient_stays`. **API group:** `/api/v1/hospital/stays`. [Physical fields/constraints](../database/platform/domains/04-hospital.md).

**Queries:** `POST /api/v1/hospital/stays/search` (c13.search, c13.search.v1); `GET /api/v1/hospital/stays/{public_id}` (c13.detail, c13.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c13.admission.request` | draft / browser | `hospital.admission_requests → hospital.admission_requests` | `POST /api/v1/hospital/stays/actions/admission-request` |
| `c13.admission.accept` | decide / browser | `hospital.admission_requests → hospital.admission_decisions` | `POST /api/v1/hospital/stays/actions/admission-accept` |
| `c13.stay.open` | draft / browser | `clinical.inpatient_stays → clinical.inpatient_stays` | `POST /api/v1/hospital/stays/actions/stay-open` |
| `c13.bed.allocate` | draft / browser | `hospital.bed_allocations → hospital.bed_allocations` | `POST /api/v1/hospital/stays/actions/bed-allocate` |
| `c13.occupancy.record` | source / browser | `hospital.occupancy_events → hospital.occupancy_events` | `POST /api/v1/hospital/stays/actions/occupancy-record` |
| `c13.team.assign` | draft / browser | `hospital.care_team_assignments → hospital.care_team_assignments` | `POST /api/v1/hospital/stays/actions/team-assign` |
| `c13.capacity.record` | source / browser | `hospital.capacity_observations → hospital.capacity_observations` | `POST /api/v1/hospital/stays/actions/capacity-record` |
| `c13.census.record` | source / browser | `hospital.census_observations → hospital.census_observations` | `POST /api/v1/hospital/stays/actions/census-record` |
| `c13.bed_position.configure` | draft / browser | `hospital.bed_positions → hospital.bed_positions` | `POST /api/v1/hospital/stays/actions/bed_position-configure` |

**Required domain result:** A room allotment does not establish physical arrival; moving wards within the same stay does not create a new patient or automatically a new admission.

### C14 — Nursing assignment, endorsement and medicine administration

**Root:** `hospital.nursing_assignments`. **API group:** `/api/v1/hospital/nursing`. [Physical fields/constraints](../database/platform/domains/04-hospital.md).

**Queries:** `POST /api/v1/hospital/nursing/search` (c14.search, c14.search.v1); `GET /api/v1/hospital/nursing/{public_id}` (c14.detail, c14.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c14.nursing.assign` | draft / browser | `hospital.nursing_assignments → hospital.nursing_assignments` | `POST /api/v1/hospital/nursing/actions/nursing-assign` |
| `c14.handover.record` | source / browser | `hospital.shift_endorsements → hospital.shift_endorsements` | `POST /api/v1/hospital/nursing/actions/handover-record` |
| `c14.medicine.schedule` | draft / browser | `hospital.administration_schedules → hospital.administration_schedules` | `POST /api/v1/hospital/nursing/actions/medicine-schedule` |
| `c14.medicine.record_administration` | source / browser | `hospital.medicine_administrations → hospital.medicine_administrations` | `POST /api/v1/hospital/nursing/actions/medicine-record_administration` |
| `c14.medicine.raise_clarification` | draft / browser | `hospital.administration_clarifications → hospital.administration_clarifications` | `POST /api/v1/hospital/nursing/actions/medicine-raise_clarification` |

**Required domain result:** An empty medication cell does not mean missed/refused; pending work has an accepted next owner and a second signature is source-scoped, not a universal requirement.

### C15 — Emergency, intensive care and day-care contexts

**Root:** `hospital.emergency_presentations`. **API group:** `/api/v1/hospital/emergency`. [Physical fields/constraints](../database/platform/domains/04-hospital.md).

**Queries:** `POST /api/v1/hospital/emergency/search` (c15.search, c15.search.v1); `GET /api/v1/hospital/emergency/{public_id}` (c15.detail, c15.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c15.emergency.receive` | draft / browser | `hospital.emergency_presentations → hospital.emergency_presentations` | `POST /api/v1/hospital/emergency/actions/emergency-receive` |
| `c15.triage.record` | source / browser | `hospital.triage_assessments → hospital.triage_assessments` | `POST /api/v1/hospital/emergency/actions/triage-record` |
| `c15.care.request_escalation` | draft / browser | `hospital.escalation_requests → hospital.escalation_requests` | `POST /api/v1/hospital/emergency/actions/care-request_escalation` |
| `c15.day_care.open` | draft / browser | `hospital.day_care_occurrences → hospital.day_care_occurrences` | `POST /api/v1/hospital/emergency/actions/day_care-open` |
| `c15.day_care.complete` | transition / browser | `hospital.day_care_occurrences → hospital.day_care_occurrences` | `POST /api/v1/hospital/emergency/actions/day_care-complete` |

**Required domain result:** Emergency reception, clinician assessment, decision and actual destination transfer are separately attributable; a day-care procedure can finish without a fabricated IPD stay.

### C16 — OT, anaesthesia, recovery and sterile-set traceability

**Root:** `hospital.procedure_bookings`. **API group:** `/api/v1/hospital/procedures`. [Physical fields/constraints](../database/platform/domains/04-hospital.md).

**Queries:** `POST /api/v1/hospital/procedures/search` (c16.search, c16.search.v1); `GET /api/v1/hospital/procedures/{public_id}` (c16.detail, c16.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c16.procedure.book` | draft / browser | `hospital.procedure_bookings → hospital.procedure_bookings` | `POST /api/v1/hospital/procedures/actions/procedure-book` |
| `c16.procedure.record` | source / browser | `hospital.procedure_events → hospital.procedure_events` | `POST /api/v1/hospital/procedures/actions/procedure-record` |
| `c16.anaesthesia.record` | source / browser | `hospital.anaesthesia_records → hospital.anaesthesia_records` | `POST /api/v1/hospital/procedures/actions/anaesthesia-record` |
| `c16.sterile_set.assemble` | draft / browser | `supply.sterile_sets → supply.sterile_sets` | `POST /api/v1/hospital/procedures/actions/sterile_set-assemble` |
| `c16.sterile_cycle.record` | source / browser | `supply.sterilisation_cycles → supply.sterilisation_cycles` | `POST /api/v1/hospital/procedures/actions/sterile_cycle-record` |
| `c16.sterile_cycle.release` | transition / browser | `supply.sterilisation_cycles → supply.sterilisation_cycles` | `POST /api/v1/hospital/procedures/actions/sterile_cycle-release` |
| `c16.sterile_set.record_use` | source / browser | `supply.sterile_set_uses → supply.sterile_set_uses` | `POST /api/v1/hospital/procedures/actions/sterile_set-record_use` |

**Required domain result:** Rescheduled surgery does not create performed work; a released sterile set is traceable to its actual use without asserting an unobserved sterilisation result.

### C17 — Discharge, onward responsibility and bed readiness

**Root:** `hospital.discharge_summary_versions`. **API group:** `/api/v1/hospital/discharges`. [Physical fields/constraints](../database/platform/domains/04-hospital.md).

**Queries:** `POST /api/v1/hospital/discharges/search` (c17.search, c17.search.v1); `GET /api/v1/hospital/discharges/{public_id}` (c17.detail, c17.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c17.discharge.decide` | source / browser | `hospital.discharge_decisions → hospital.discharge_decisions` | `POST /api/v1/hospital/discharges/actions/discharge-decide` |
| `c17.summary.draft` | draft / browser | `hospital.discharge_summary_versions → hospital.discharge_summary_versions` | `POST /api/v1/hospital/discharges/actions/summary-draft` |
| `c17.summary.sign` | transition / browser | `hospital.discharge_summary_versions → hospital.discharge_summary_versions` | `POST /api/v1/hospital/discharges/actions/summary-sign` |
| `c17.summary.handover` | source / browser | `hospital.discharge_handovers → hospital.discharge_handovers` | `POST /api/v1/hospital/discharges/actions/summary-handover` |
| `c17.departure.record` | source / browser | `hospital.departures → hospital.departures` | `POST /api/v1/hospital/discharges/actions/departure-record` |
| `c17.bed.record_readiness` | source / browser | `hospital.bed_readiness_events → hospital.bed_readiness_events` | `POST /api/v1/hospital/discharges/actions/bed-record_readiness` |

**Required domain result:** A report arriving after departure has a review owner and later addendum; the original summary remains unchanged. Financial clearance does not itself prove clinical discharge.

### C18 — Maternity, newborn, death and mortuary extensions

**Root:** `hospital.delivery_events`. **API group:** `/api/v1/hospital/maternity-and-records`. [Physical fields/constraints](../database/platform/domains/04-hospital.md).

**Queries:** `POST /api/v1/hospital/maternity-and-records/search` (c18.search, c18.search.v1); `GET /api/v1/hospital/maternity-and-records/{public_id}` (c18.detail, c18.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c18.pregnancy.record` | source / browser | `clinical.pregnancy_contexts → clinical.pregnancy_contexts` | `POST /api/v1/hospital/maternity-and-records/actions/pregnancy-record` |
| `c18.delivery.record` | source / browser | `hospital.delivery_events → hospital.delivery_events` | `POST /api/v1/hospital/maternity-and-records/actions/delivery-record` |
| `c18.newborn.link` | draft / browser | `hospital.newborn_links → hospital.newborn_links` | `POST /api/v1/hospital/maternity-and-records/actions/newborn-link` |
| `c18.death.record` | source / browser | `hospital.death_records → hospital.death_records` | `POST /api/v1/hospital/maternity-and-records/actions/death-record` |
| `c18.certificate.record_issue` | source / browser | `hospital.certificate_issues → hospital.certificate_issues` | `POST /api/v1/hospital/maternity-and-records/actions/certificate-record_issue` |
| `c18.body.record_custody` | source / browser | `hospital.body_custody_events → hospital.body_custody_events` | `POST /api/v1/hospital/maternity-and-records/actions/body-record_custody` |

**Required domain result:** Twins remain separate patients linked to one recorded pregnancy; death record, certificate issue and body handover are not one event.

### C19 — Laboratory requests, samples, containers and derived material

**Root:** `diagnostics.lab_accessions`. **API group:** `/api/v1/diagnostics/laboratory/accessions`. [Physical fields/constraints](../database/platform/domains/05-diagnostics.md).

**Queries:** `POST /api/v1/diagnostics/laboratory/accessions/search` (c19.search, c19.search.v1); `GET /api/v1/diagnostics/laboratory/accessions/{public_id}` (c19.detail, c19.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c19.lab.accept_request` | draft / browser | `diagnostics.lab_accessions → diagnostics.lab_accessions` | `POST /api/v1/diagnostics/laboratory/accessions/actions/lab-accept_request` |
| `c19.specimen.record` | source / browser | `diagnostics.specimens → diagnostics.specimens` | `POST /api/v1/diagnostics/laboratory/accessions/actions/specimen-record` |
| `c19.specimen.record_custody` | source / browser | `diagnostics.specimen_custodies → diagnostics.specimen_custodies` | `POST /api/v1/diagnostics/laboratory/accessions/actions/specimen-record_custody` |
| `c19.specimen.derive` | source / browser | `diagnostics.specimen_derivation_links → diagnostics.specimen_derivation_links` | `POST /api/v1/diagnostics/laboratory/accessions/actions/specimen-derive` |
| `c19.material.decide_acceptance` | source / browser | `diagnostics.material_acceptance_events → diagnostics.material_acceptance_events` | `POST /api/v1/diagnostics/laboratory/accessions/actions/material-decide_acceptance` |
| `c19.material.record_loan` | source / browser | `diagnostics.material_loans → diagnostics.material_loans` | `POST /api/v1/diagnostics/laboratory/accessions/actions/material-record_loan` |

**Required domain result:** One collection produces several derived blocks/slides, not new patient collections; rejection of one material/test portion leaves the other request items intact.

### C20 — Lab processing, quality evidence, results and report amendments

**Root:** `diagnostics.report_versions`. **API group:** `/api/v1/diagnostics/reports`. [Physical fields/constraints](../database/platform/domains/05-diagnostics.md).

**Queries:** `POST /api/v1/diagnostics/reports/search` (c20.search, c20.search.v1); `GET /api/v1/diagnostics/reports/{public_id}` (c20.detail, c20.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c20.lab.record_run` | source / browser | `diagnostics.analysis_runs → diagnostics.analysis_runs` | `POST /api/v1/diagnostics/reports/actions/lab-record_run` |
| `c20.lab.record_quality` | source / browser | `diagnostics.quality_control_observations → diagnostics.quality_control_observations` | `POST /api/v1/diagnostics/reports/actions/lab-record_quality` |
| `c20.lab.record_result` | source / browser | `diagnostics.lab_result_items → diagnostics.lab_result_items` | `POST /api/v1/diagnostics/reports/actions/lab-record_result` |
| `c20.report.draft` | draft / browser | `diagnostics.report_versions → diagnostics.report_versions` | `POST /api/v1/diagnostics/reports/actions/report-draft` |
| `c20.report.verify` | transition / browser | `diagnostics.report_versions → diagnostics.report_versions` | `POST /api/v1/diagnostics/reports/actions/report-verify` |
| `c20.report.release` | transition / browser | `diagnostics.report_versions → diagnostics.report_versions` | `POST /api/v1/diagnostics/reports/actions/report-release` |
| `c20.report.amend` | draft / browser | `diagnostics.report_versions → diagnostics.report_versions` | `POST /api/v1/diagnostics/reports/actions/report-amend` |
| `c20.result.notify` | dispatch / browser | `diagnostics.result_notifications → diagnostics.result_notifications` | `POST /api/v1/diagnostics/reports/actions/result-notify` |

**Required domain result:** Released version 2 does not erase version 1 or assert that its clinician reviewed the amendment; failed quality evidence does not silently create a valid patient result.

### C21 — Imaging, waveforms, optical and functional measurements

**Root:** `diagnostics.imaging_studies`. **API group:** `/api/v1/diagnostics/imaging/studies`. [Physical fields/constraints](../database/platform/domains/05-diagnostics.md).

**Queries:** `POST /api/v1/diagnostics/imaging/studies/search` (c21.search, c21.search.v1); `GET /api/v1/diagnostics/imaging/studies/{public_id}` (c21.detail, c21.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c21.study.record` | source / browser | `diagnostics.imaging_studies → diagnostics.imaging_studies` | `POST /api/v1/diagnostics/imaging/studies/actions/study-record` |
| `c21.study.index_object` | source / browser | `diagnostics.study_objects → diagnostics.study_objects` | `POST /api/v1/diagnostics/imaging/studies/actions/study-index_object` |
| `c21.study.link_report` | draft / browser | `diagnostics.study_report_links → diagnostics.study_report_links` | `POST /api/v1/diagnostics/imaging/studies/actions/study-link_report` |
| `c21.device.record_unit` | source / browser | `supply.device_units → supply.device_units` | `POST /api/v1/diagnostics/imaging/studies/actions/device-record_unit` |
| `c21.device.record_use` | source / browser | `supply.device_uses → supply.device_uses` | `POST /api/v1/diagnostics/imaging/studies/actions/device-record_use` |
| `c21.device.record_custody` | source / browser | `supply.device_custodies → supply.device_custodies` | `POST /api/v1/diagnostics/imaging/studies/actions/device-record_custody` |

**Required domain result:** An imported image can support two anatomical targets without creating a new acquisition; reported unknown implant/unit remains representable without a fabricated serial.

### C22 — Blood services and component traceability

**Root:** `blood.components`. **API group:** `/api/v1/blood/components`. [Physical fields/constraints](../database/platform/domains/05-diagnostics.md).

**Queries:** `POST /api/v1/blood/components/search` (c22.search, c22.search.v1); `GET /api/v1/blood/components/{public_id}` (c22.detail, c22.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c22.donor.register` | draft / browser | `blood.donor_records → blood.donor_records` | `POST /api/v1/blood/components/actions/donor-register` |
| `c22.donation.record` | source / browser | `blood.donation_events → blood.donation_events` | `POST /api/v1/blood/components/actions/donation-record` |
| `c22.component.record` | source / browser | `blood.components → blood.components` | `POST /api/v1/blood/components/actions/component-record` |
| `c22.screening.record` | source / browser | `blood.screening_results → blood.screening_results` | `POST /api/v1/blood/components/actions/screening-record` |
| `c22.compatibility.request` | draft / browser | `blood.compatibility_requests → blood.compatibility_requests` | `POST /api/v1/blood/components/actions/compatibility-request` |
| `c22.compatibility.record` | source / browser | `blood.compatibility_results → blood.compatibility_results` | `POST /api/v1/blood/components/actions/compatibility-record` |
| `c22.component.record_movement` | source / browser | `blood.component_events → blood.component_events` | `POST /api/v1/blood/components/actions/component-record_movement` |
| `c22.transfusion.record` | source / browser | `blood.transfusion_events → blood.transfusion_events` | `POST /api/v1/blood/components/actions/transfusion-record` |

**Required domain result:** One donation yields independently traceable components; issue is not transfusion and a returned unit has its own custody/condition evidence.

### C23 — Medicine/device catalogue, formulations and dispensing

**Root:** `pharmacy.dispensing_events`. **API group:** `/api/v1/pharmacy/dispensing`. [Physical fields/constraints](../database/platform/domains/06-supply.md).

**Queries:** `POST /api/v1/pharmacy/dispensing/search` (c23.search, c23.search.v1); `GET /api/v1/pharmacy/dispensing/{public_id}` (c23.detail, c23.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c23.product.record` | draft / browser | `catalogue.product_definitions → catalogue.product_definitions` | `POST /api/v1/pharmacy/dispensing/actions/product-record` |
| `c23.medicine.record_definition` | source / browser | `catalogue.medicine_definitions → catalogue.medicine_definitions` | `POST /api/v1/pharmacy/dispensing/actions/medicine-record_definition` |
| `c23.presentation.record` | draft / browser | `catalogue.product_presentations → catalogue.product_presentations` | `POST /api/v1/pharmacy/dispensing/actions/presentation-record` |
| `c23.dispense.prepare` | draft / browser | `pharmacy.dispensing_events → pharmacy.dispensing_events` | `POST /api/v1/pharmacy/dispensing/actions/dispense-prepare` |
| `c23.dispense.confirm` | execute / browser | `pharmacy.dispensing_events → pharmacy.dispensing_events` | `POST /api/v1/pharmacy/dispensing/actions/dispense-confirm` |
| `c23.supply.record_return` | source / browser | `pharmacy.supply_returns → pharmacy.supply_returns` | `POST /api/v1/pharmacy/dispensing/actions/supply-record_return` |

**Required domain result:** Partial supply and substitution preserve the original prescribed line; returning a supplied item does not itself prove a refund or safe restocking.

### C24 — Purchasing, goods receipt and supplier claims

**Root:** `supply.purchase_order_versions`. **API group:** `/api/v1/purchasing/orders`. [Physical fields/constraints](../database/platform/domains/06-supply.md).

**Queries:** `POST /api/v1/purchasing/orders/search` (c24.search, c24.search.v1); `GET /api/v1/purchasing/orders/{public_id}` (c24.detail, c24.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c24.purchase.request` | draft / browser | `supply.purchase_requests → supply.purchase_requests` | `POST /api/v1/purchasing/orders/actions/purchase-request` |
| `c24.purchase.draft_order` | draft / browser | `supply.purchase_order_versions → supply.purchase_order_versions` | `POST /api/v1/purchasing/orders/actions/purchase-draft_order` |
| `c24.purchase.issue_order` | transition / browser | `supply.purchase_order_versions → supply.purchase_order_versions` | `POST /api/v1/purchasing/orders/actions/purchase-issue_order` |
| `c24.delivery.record` | source / browser | `supply.goods_receipts → supply.goods_receipts` | `POST /api/v1/purchasing/orders/actions/delivery-record` |
| `c24.delivery.record_acceptance` | source / browser | `supply.goods_receipt_items → supply.goods_receipt_items` | `POST /api/v1/purchasing/orders/actions/delivery-record_acceptance` |
| `c24.supplier.record_return` | source / browser | `supply.supplier_returns → supply.supplier_returns` | `POST /api/v1/purchasing/orders/actions/supplier-record_return` |

**Required domain result:** Order 200 units, reject 40 and accept 160; stock and payable reconciliation preserve units and do not assume the supplier has been paid.

### C25 — Stock ledger, reservations, count corrections and recalls

**Root:** `supply.stock_movements`. **API group:** `/api/v1/stock/movements`. [Physical fields/constraints](../database/platform/domains/06-supply.md).

**Queries:** `POST /api/v1/stock/movements/search` (c25.search, c25.search.v1); `GET /api/v1/stock/movements/{public_id}` (c25.detail, c25.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c25.unit.define_conversion` | draft / browser | `supply.unit_conversions → supply.unit_conversions` | `POST /api/v1/stock/movements/actions/unit-define_conversion` |
| `c25.lot.record` | source / browser | `supply.stock_lots → supply.stock_lots` | `POST /api/v1/stock/movements/actions/lot-record` |
| `c25.stock.record_movement` | source / browser | `supply.stock_lots → supply.stock_movements` | `POST /api/v1/stock/movements/actions/stock-record_movement` |
| `c25.stock.reserve` | draft / browser | `supply.stock_reservations → supply.stock_reservations` | `POST /api/v1/stock/movements/actions/stock-reserve` |
| `c25.stock.record_count` | source / browser | `supply.stock_counts → supply.stock_counts` | `POST /api/v1/stock/movements/actions/stock-record_count` |
| `c25.stock.request_count_review` | draft / browser | `supply.stock_counts → coordination.work_items` | `POST /api/v1/stock/movements/actions/stock-request-count-review` |
| `c25.recall.record` | source / browser | `supply.recall_events → supply.recall_events` | `POST /api/v1/stock/movements/actions/recall-record` |
| `c25.storage.record_condition` | source / browser | `supply.storage_observations → supply.storage_observations` | `POST /api/v1/stock/movements/actions/storage-record_condition` |

**Required domain result:** 10 packs of 20 become 200 units; movements use explicit conversions, recall traces affected supplies and count corrections never rewrite the original receipt.

### C26 — Equipment commissioning, maintenance and restoration

**Root:** `supply.maintenance_events`. **API group:** `/api/v1/assets/maintenance`. [Physical fields/constraints](../database/platform/domains/06-supply.md).

**Queries:** `POST /api/v1/assets/maintenance/search` (c26.search, c26.search.v1); `GET /api/v1/assets/maintenance/{public_id}` (c26.detail, c26.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c26.asset.record_commissioning` | source / browser | `supply.asset_commissioning_events → supply.asset_commissioning_events` | `POST /api/v1/assets/maintenance/actions/asset-record_commissioning` |
| `c26.maintenance.plan` | draft / browser | `supply.maintenance_plans → supply.maintenance_plans` | `POST /api/v1/assets/maintenance/actions/maintenance-plan` |
| `c26.asset.record_fault` | source / browser | `supply.maintenance_events → supply.maintenance_events` | `POST /api/v1/assets/maintenance/actions/asset-record_fault` |
| `c26.asset.record_repair` | source / browser | `supply.maintenance_events → supply.maintenance_events` | `POST /api/v1/assets/maintenance/actions/asset-record_repair` |
| `c26.asset.confirm_restoration` | transition / browser | `supply.maintenance_events → supply.maintenance_events` | `POST /api/v1/assets/maintenance/actions/asset-confirm_restoration` |

**Required domain result:** Repair completion does not automatically prove equipment checks, utilities, staff and the care location are ready.

### C27 — Tariffs, packages, estimates, actual charges and bills

**Root:** `finance.bills`. **API group:** `/api/v1/billing/bills`. [Physical fields/constraints](../database/platform/domains/07-finance.md).

**Queries:** `POST /api/v1/billing/bills/search` (c27.search, c27.search.v1); `GET /api/v1/billing/bills/{public_id}` (c27.detail, c27.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c27.tariff.draft` | draft / browser | `finance.tariff_versions → finance.tariff_versions` | `POST /api/v1/billing/bills/actions/tariff-draft` |
| `c27.tariff.publish` | transition / browser | `finance.tariff_versions → finance.tariff_versions` | `POST /api/v1/billing/bills/actions/tariff-publish` |
| `c27.package.draft` | draft / browser | `finance.package_versions → finance.package_versions` | `POST /api/v1/billing/bills/actions/package-draft` |
| `c27.estimate.prepare` | draft / browser | `finance.estimate_versions → finance.estimate_versions` | `POST /api/v1/billing/bills/actions/estimate-prepare` |
| `c27.charge.prepare` | draft / browser | `finance.charge_items → finance.charge_items` | `POST /api/v1/billing/bills/actions/charge-prepare` |
| `c27.bill.prepare` | draft / browser | `finance.bills → finance.bills` | `POST /api/v1/billing/bills/actions/bill-prepare` |
| `c27.bill.issue` | transition / browser | `finance.bills → finance.bills` | `POST /api/v1/billing/bills/actions/bill-issue` |
| `c27.bill.propose_adjustment` | draft / browser | `finance.bill_adjustments → finance.bill_adjustments` | `POST /api/v1/billing/bills/actions/bill-propose_adjustment` |

**Required domain result:** A revised plan estimate does not rebill completed work; known unit price/currency can exist with unknown total and unknown quantity.

### C28 — Responsibility portions, source balances and posting authority

**Root:** `finance.authority_periods`. **API group:** `/api/v1/finance/authority`. [Physical fields/constraints](../database/platform/domains/07-finance.md).

**Queries:** `POST /api/v1/finance/authority/search` (c28.search, c28.search.v1); `GET /api/v1/finance/authority/{public_id}` (c28.detail, c28.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c28.authority.propose_period` | draft / browser | `finance.authority_periods → finance.authority_periods` | `POST /api/v1/finance/authority/actions/authority-propose_period` |
| `c28.authority.verify_opening` | source / browser | `finance.source_balance_snapshots → finance.source_balance_snapshots` | `POST /api/v1/finance/authority/actions/authority-verify_opening` |
| `c28.authority.activate_period` | transition / browser | `finance.authority_periods → finance.authority_periods` | `POST /api/v1/finance/authority/actions/authority-activate_period` |
| `c28.responsibility.record` | source / browser | `finance.responsibility_portions → finance.responsibility_portions` | `POST /api/v1/finance/authority/actions/responsibility-record` |
| `c28.balance.reconcile` | draft / browser | `finance.balance_reconciliations → finance.balance_reconciliations` | `POST /api/v1/finance/authority/actions/balance-reconcile` |

**Required domain result:** Client-ledger follow-up and Rikuj-ledger posting coexist across agreements without posting the same event twice; responsibility changes preserve source evidence and unresolved differences.

### C29 — Collections, allocation, refund and sensitive-action approval

**Root:** `finance.collections`. **API group:** `/api/v1/finance/collections`. [Physical fields/constraints](../database/platform/domains/07-finance.md).

**Queries:** `POST /api/v1/finance/collections/search` (c29.search, c29.search.v1); `GET /api/v1/finance/collections/{public_id}` (c29.detail, c29.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c29.collection.record` | source / browser | `finance.collections → finance.collections` | `POST /api/v1/finance/collections/actions/collection-record` |
| `c29.collection.confirm` | transition / browser | `finance.collections → finance.collections` | `POST /api/v1/finance/collections/actions/collection-confirm` |
| `c29.payment.allocate` | execute / browser | `finance.effect_versions → finance.payment_allocations` | `POST /api/v1/finance/collections/actions/payment-allocate` |
| `c29.payment.propose_correction` | draft / browser | `finance.allocation_corrections → finance.allocation_corrections` | `POST /api/v1/finance/collections/actions/payment-propose_correction` |
| `c29.refund.request` | draft / browser | `finance.refund_requests → finance.refund_requests` | `POST /api/v1/finance/collections/actions/refund-request` |
| `c29.refund.decide` | decide / browser | `finance.refund_requests → finance.refund_decisions` | `POST /api/v1/finance/collections/actions/refund-decide` |
| `c29.refund.instruct` | dispatch / browser | `finance.refund_decisions → finance.refund_payouts` | `POST /api/v1/finance/collections/actions/refund-instruct` |
| `c29.movement.record_evidence` | source / browser | `finance.movement_evidence → finance.movement_evidence` | `POST /api/v1/finance/collections/actions/movement-record_evidence` |

**Required domain result:** Advance 5000 = 4000 applied + 1000 unapplied; refund 1000 leaves net 4000. Replaying a receipt or approved payout causes no second posting.

### C30 — Ledger, bank reconciliation, supplier payables and close

**Root:** `finance.journal_entries`. **API group:** `/api/v1/finance/posting`. [Physical fields/constraints](../database/platform/domains/07-finance.md).

**Queries:** `POST /api/v1/finance/posting/search` (c30.search, c30.search.v1); `GET /api/v1/finance/posting/{public_id}` (c30.detail, c30.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c30.journal.propose` | draft / browser | `finance.effect_versions → finance.effect_versions` | `POST /api/v1/finance/posting/actions/journal-propose` |
| `c30.journal.post` | execute / browser | `finance.effect_versions → finance.journal_entries` | `POST /api/v1/finance/posting/actions/journal-post` |
| `c30.journal.reverse` | execute / browser | `finance.journal_entries → finance.journal_entries` | `POST /api/v1/finance/posting/actions/journal-reverse` |
| `c30.bank.record_statement` | source / browser | `finance.bank_transactions → finance.bank_transactions` | `POST /api/v1/finance/posting/actions/bank-record_statement` |
| `c30.bank.match` | execute / browser | `finance.bank_transactions → finance.bank_matches` | `POST /api/v1/finance/posting/actions/bank-match` |
| `c30.cash.record_handover` | source / browser | `finance.cash_handovers → finance.cash_handovers` | `POST /api/v1/finance/posting/actions/cash-record_handover` |
| `c30.supplier.record_invoice` | source / browser | `finance.supplier_invoices → finance.supplier_invoices` | `POST /api/v1/finance/posting/actions/supplier-record_invoice` |
| `c30.supplier.allocate_payment` | execute / browser | `finance.effect_versions → finance.supplier_payment_allocations` | `POST /api/v1/finance/posting/actions/supplier-allocate_payment` |
| `c30.period.prepare_close` | draft / browser | `finance.period_closes → finance.period_closes` | `POST /api/v1/finance/posting/actions/period-prepare_close` |
| `c30.period.close` | transition / browser | `finance.period_closes → finance.period_closes` | `POST /api/v1/finance/posting/actions/period-close` |
| `c30.ledger_account.configure` | draft / browser | `finance.ledger_accounts → finance.ledger_accounts` | `POST /api/v1/finance/posting/actions/ledger_account-configure` |

**Required domain result:** A bank total can balance with a wrong patient allocation; bank matching must not post the remittance twice. Close can retain identified outstanding receivables.

### C31 — Insurance and patient receivables, statements and disputes

**Root:** `finance.receivable_items`. **API group:** `/api/v1/finance/receivables`. [Physical fields/constraints](../database/platform/domains/07-finance.md).

**Queries:** `POST /api/v1/finance/receivables/search` (c31.search, c31.search.v1); `GET /api/v1/finance/receivables/{public_id}` (c31.detail, c31.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c31.receivable.open` | draft / browser | `finance.receivable_items → finance.receivable_items` | `POST /api/v1/finance/receivables/actions/receivable-open` |
| `c31.statement.prepare` | draft / browser | `finance.statement_versions → finance.statement_versions` | `POST /api/v1/finance/receivables/actions/statement-prepare` |
| `c31.statement.release` | dispatch / browser | `finance.statement_versions → finance.statement_versions` | `POST /api/v1/finance/receivables/actions/statement-release` |
| `c31.payment_plan.propose` | draft / browser | `finance.payment_plan_versions → finance.payment_plan_versions` | `POST /api/v1/finance/receivables/actions/payment_plan-propose` |
| `c31.payment_plan.accept` | transition / browser | `finance.payment_plan_versions → finance.payment_plan_versions` | `POST /api/v1/finance/receivables/actions/payment_plan-accept` |
| `c31.dispute.open` | draft / browser | `finance.disputes → finance.disputes` | `POST /api/v1/finance/receivables/actions/dispute-open` |
| `c31.outreach.hold` | draft / browser | `finance.outreach_holds → finance.outreach_holds` | `POST /api/v1/finance/receivables/actions/outreach-hold` |
| `c31.outreach.clear_hold` | transition / browser | `finance.outreach_holds → finance.outreach_holds` | `POST /api/v1/finance/receivables/actions/outreach-clear_hold` |

**Required domain result:** Pending secondary decision or dispute blocks applicable outreach; an unpaid insurer amount does not automatically become patient debt. Separate assignments remain independent.

### C32 — Payer/TPA registry, network agreements and coverage

**Root:** `funding.coverages`. **API group:** `/api/v1/funding/coverages`. [Physical fields/constraints](../database/platform/domains/08-funding.md).

**Queries:** `POST /api/v1/funding/coverages/search` (c32.search, c32.search.v1); `GET /api/v1/funding/coverages/{public_id}` (c32.detail, c32.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c32.payer.record` | draft / browser | `funding.payer_registry → funding.payer_registry` | `POST /api/v1/funding/coverages/actions/payer-record` |
| `c32.payer.map_alias` | draft / browser | `funding.payer_aliases → funding.payer_aliases` | `POST /api/v1/funding/coverages/actions/payer-map_alias` |
| `c32.plan.record` | source / browser | `funding.plan_versions → funding.plan_versions` | `POST /api/v1/funding/coverages/actions/plan-record` |
| `c32.participation.record` | source / browser | `funding.participation_periods → funding.participation_periods` | `POST /api/v1/funding/coverages/actions/participation-record` |
| `c32.policy.record` | source / browser | `funding.policy_versions → funding.policy_versions` | `POST /api/v1/funding/coverages/actions/policy-record` |
| `c32.member.record` | source / browser | `funding.policy_memberships → funding.policy_memberships` | `POST /api/v1/funding/coverages/actions/member-record` |
| `c32.coverage.record` | source / browser | `funding.coverages → funding.coverages` | `POST /api/v1/funding/coverages/actions/coverage-record` |
| `c32.coverage.coordinate` | source / browser | `funding.coverage_coordination → funding.coverage_coordination` | `POST /api/v1/funding/coverages/actions/coverage-coordinate` |

**Required domain result:** A client alias maps to the intended payer/administrator without changing source labels; multiple patient coverages preserve their effective period and separately recorded coordination basis.

### C33 — Eligibility evidence and reusable verification windows

**Root:** `funding.eligibility_verifications`. **API group:** `/api/v1/funding/eligibility`. [Physical fields/constraints](../database/platform/domains/08-funding.md).

**Queries:** `POST /api/v1/funding/eligibility/search` (c33.search, c33.search.v1); `GET /api/v1/funding/eligibility/{public_id}` (c33.detail, c33.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c33.coverage.record_activity` | source / browser | `funding.coverage_assertions → funding.coverage_assertions` | `POST /api/v1/funding/eligibility/actions/coverage-record_activity` |
| `c33.eligibility.request` | draft / browser | `funding.eligibility_checks → funding.eligibility_checks` | `POST /api/v1/funding/eligibility/actions/eligibility-request` |
| `c33.eligibility.record_response` | source / browser | `funding.eligibility_checks → funding.eligibility_checks` | `POST /api/v1/funding/eligibility/actions/eligibility-record_response` |
| `c33.eligibility.accept_verification` | draft / browser | `funding.eligibility_verifications → funding.eligibility_verifications` | `POST /api/v1/funding/eligibility/actions/eligibility-accept_verification` |
| `c33.eligibility.evaluate_reuse` | query / browser | `funding.verification_scope_items → funding.verification_scope_items` | `POST /api/v1/funding/eligibility/queries/eligibility-evaluate_reuse` |

**Required domain result:** Expired verification triggers a new run while preserving old evidence; a valid window for one service/site does not automatically clear another.

### C34 — Authorisation work versus shared final authorisation outcome

**Root:** `funding.authorisation_cases`. **API group:** `/api/v1/funding/authorisations`. [Physical fields/constraints](../database/platform/domains/08-funding.md).

**Queries:** `POST /api/v1/funding/authorisations/search` (c34.search, c34.search.v1); `GET /api/v1/funding/authorisations/{public_id}` (c34.detail, c34.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c34.authorisation.open_work` | draft / browser | `funding.authorisation_cases → funding.authorisation_cases` | `POST /api/v1/funding/authorisations/actions/authorisation-open_work` |
| `c34.authorisation.prepare_request` | draft / browser | `funding.authorisation_requests → funding.authorisation_requests` | `POST /api/v1/funding/authorisations/actions/authorisation-prepare_request` |
| `c34.authorisation.submit` | dispatch / browser | `funding.authorisation_requests → funding.authorisation_requests` | `POST /api/v1/funding/authorisations/actions/authorisation-submit` |
| `c34.authorisation.record_outcome` | source / browser | `funding.authorisation_outcomes → funding.authorisation_outcomes` | `POST /api/v1/funding/authorisations/actions/authorisation-record_outcome` |
| `c34.authorisation.record_limit` | source / browser | `funding.authorisation_limits → funding.authorisation_limits` | `POST /api/v1/funding/authorisations/actions/authorisation-record_limit` |
| `c34.authorisation.reserve_use` | execute / browser | `funding.authorisation_limits → funding.authorisation_utilisations` | `POST /api/v1/funding/authorisations/actions/authorisation-reserve_use` |
| `c34.authorisation.reverse_use` | execute / browser | `funding.authorisation_utilisations → funding.authorisation_utilisations` | `POST /api/v1/funding/authorisations/actions/authorisation-reverse_use` |
| `c34.authorisation.request_information` | draft / browser | `funding.authorisation_clarifications → funding.authorisation_clarifications` | `POST /api/v1/funding/authorisations/actions/authorisation-request_information` |

**Required domain result:** One approval can cover several intended items; partially covered work blocks only its unsupported filing scope. Requested, approved, used and reversed units are distinct.

### C35 — Cashless, public scheme, employer and reimbursement claim lifecycle

**Root:** `funding.claim_cases`. **API group:** `/api/v1/funding/claims`. [Physical fields/constraints](../database/platform/domains/08-funding.md).

**Queries:** `POST /api/v1/funding/claims/search` (c35.search, c35.search.v1); `GET /api/v1/funding/claims/{public_id}` (c35.detail, c35.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c35.claim.open` | draft / browser | `funding.claim_cases → funding.claim_cases` | `POST /api/v1/funding/claims/actions/claim-open` |
| `c35.claim.prepare_packet` | draft / browser | `funding.claim_packet_versions → funding.claim_packet_versions` | `POST /api/v1/funding/claims/actions/claim-prepare_packet` |
| `c35.claim.freeze_packet` | transition / browser | `funding.claim_packet_versions → funding.claim_packet_versions` | `POST /api/v1/funding/claims/actions/claim-freeze_packet` |
| `c35.claim.submit` | dispatch / browser | `funding.claim_packet_versions → funding.claim_submissions` | `POST /api/v1/funding/claims/actions/claim-submit` |
| `c35.claim.record_query` | source / browser | `funding.claim_queries → funding.claim_queries` | `POST /api/v1/funding/claims/actions/claim-record_query` |
| `c35.claim.respond_query` | dispatch / browser | `funding.claim_queries → funding.claim_queries` | `POST /api/v1/funding/claims/actions/claim-respond_query` |
| `c35.claim.record_decision` | source / browser | `funding.claim_decisions → funding.claim_decisions` | `POST /api/v1/funding/claims/actions/claim-record_decision` |
| `c35.claim.prepare_appeal` | draft / browser | `funding.claim_appeals → funding.claim_appeals` | `POST /api/v1/funding/claims/actions/claim-prepare_appeal` |
| `c35.claim.submit_appeal` | dispatch / browser | `funding.claim_appeals → funding.claim_appeals` | `POST /api/v1/funding/claims/actions/claim-submit_appeal` |
| `c35.claim.record_settlement` | source / browser | `funding.settlement_items → funding.settlement_items` | `POST /api/v1/funding/claims/actions/claim-record_settlement` |
| `c35.claim.derive_deadline` | worker / worker | `funding.claim_deadline_instances → funding.claim_deadline_instances` | Private typed port |
| `c35.route_requirement.record` | draft / browser | `funding.route_requirements → funding.route_requirements` | `POST /api/v1/funding/claims/actions/route_requirement-record` |

**Required domain result:** State/package terms are source-scoped; preauthorisation is not settlement. Reimbursement after patient payment is money to the claimant, not a second hospital collection.

### C36 — Employer credit, assistance and grant benefit application

**Root:** `funding.assistance_requests`. **API group:** `/api/v1/funding/assistance`. [Physical fields/constraints](../database/platform/domains/08-funding.md).

**Queries:** `POST /api/v1/funding/assistance/search` (c36.search, c36.search.v1); `GET /api/v1/funding/assistance/{public_id}` (c36.detail, c36.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c36.credit.record_authority` | source / browser | `funding.credit_authorities → funding.credit_authorities` | `POST /api/v1/funding/assistance/actions/credit-record_authority` |
| `c36.assistance.request` | draft / browser | `funding.assistance_requests → funding.assistance_requests` | `POST /api/v1/funding/assistance/actions/assistance-request` |
| `c36.assistance.record_decision` | source / browser | `funding.assistance_decisions → funding.assistance_decisions` | `POST /api/v1/funding/assistance/actions/assistance-record_decision` |
| `c36.benefit.apply` | execute / browser | `finance.effect_versions → funding.benefit_applications` | `POST /api/v1/funding/assistance/actions/benefit-apply` |
| `c36.fund.record_movement` | source / browser | `funding.fund_movements → funding.fund_movements` | `POST /api/v1/funding/assistance/actions/fund-record_movement` |

**Required domain result:** A hospital agreement or assistance sanction does not itself pay a patient bill; an employer is responsible only for the accepted evidenced portion.

### C37 — Referral, independent receiving business and transport

**Root:** `coordination.referral_requests`. **API group:** `/api/v1/referrals`. [Physical fields/constraints](../database/platform/domains/09-connected-support.md).

**Queries:** `POST /api/v1/referrals/search` (c37.search, c37.search.v1); `GET /api/v1/referrals/{public_id}` (c37.detail, c37.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c37.referral.request` | draft / browser | `coordination.referral_requests → coordination.referral_requests` | `POST /api/v1/referrals/actions/referral-request` |
| `c37.referral.record_response` | source / browser | `coordination.referral_responses → coordination.referral_responses` | `POST /api/v1/referrals/actions/referral-record_response` |
| `c37.transfer.prepare_packet` | draft / browser | `coordination.transfer_packets → coordination.transfer_packets` | `POST /api/v1/referrals/actions/transfer-prepare_packet` |
| `c37.transfer.send` | dispatch / browser | `coordination.transfer_packets → coordination.transfer_packets` | `POST /api/v1/referrals/actions/transfer-send` |
| `c37.receipt.record` | source / browser | `coordination.receiving_events → coordination.receiving_events` | `POST /api/v1/referrals/actions/receipt-record` |
| `c37.transport.arrange` | draft / browser | `coordination.transport_trips → coordination.transport_trips` | `POST /api/v1/referrals/actions/transport-arrange` |
| `c37.transport.record_arrival` | source / browser | `coordination.transport_trips → coordination.transport_trips` | `POST /api/v1/referrals/actions/transport-record_arrival` |

**Required domain result:** Clinic refers to hospital and external lab; accepted work, received versions and actual review are individually attributable without merging business records.

### C38 — Home care, mobile field work and equipment rental

**Root:** `community.service_requests`. **API group:** `/api/v1/home-care/requests`. [Physical fields/constraints](../database/platform/domains/09-connected-support.md).

**Queries:** `POST /api/v1/home-care/requests/search` (c38.search, c38.search.v1); `GET /api/v1/home-care/requests/{public_id}` (c38.detail, c38.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c38.home.request` | draft / browser | `community.service_requests → community.service_requests` | `POST /api/v1/home-care/requests/actions/home-request` |
| `c38.home.accept` | transition / browser | `community.service_requests → community.service_requests` | `POST /api/v1/home-care/requests/actions/home-accept` |
| `c38.home.assign` | draft / browser | `community.care_assignments → community.care_assignments` | `POST /api/v1/home-care/requests/actions/home-assign` |
| `c38.home.schedule` | draft / browser | `community.field_occurrences → community.field_occurrences` | `POST /api/v1/home-care/requests/actions/home-schedule` |
| `c38.home.record_service` | source / browser | `community.field_occurrences → community.field_occurrences` | `POST /api/v1/home-care/requests/actions/home-record_service` |
| `c38.rental.record` | draft / browser | `community.rental_periods → community.rental_periods` | `POST /api/v1/home-care/requests/actions/rental-record` |
| `c38.rental.record_return` | transition / browser | `community.rental_periods → community.rental_periods` | `POST /api/v1/home-care/requests/actions/rental-record_return` |

**Required domain result:** A partial/interrupted session preserves actual duration and accepted remaining work; delivery of equipment does not prove clinical use or rental payment.

### C39 — Recruitment, roster, attendance, training, payroll inputs and exit

**Root:** `organisation.work_engagements`. **API group:** `/api/v1/people/workforce`. [Physical fields/constraints](../database/platform/domains/09-connected-support.md).

**Queries:** `POST /api/v1/people/workforce/search` (c39.search, c39.search.v1); `GET /api/v1/people/workforce/{public_id}` (c39.detail, c39.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c39.position.open` | draft / browser | `workforce.positions → workforce.positions` | `POST /api/v1/people/workforce/actions/position-open` |
| `c39.application.record` | source / browser | `workforce.applications → workforce.applications` | `POST /api/v1/people/workforce/actions/application-record` |
| `c39.offer.prepare` | draft / browser | `workforce.offers → workforce.offers` | `POST /api/v1/people/workforce/actions/offer-prepare` |
| `c39.joining.record` | source / browser | `organisation.work_engagements → organisation.work_engagements` | `POST /api/v1/people/workforce/actions/joining-record` |
| `c39.roster.plan` | draft / browser | `workforce.roster_entries → workforce.roster_entries` | `POST /api/v1/people/workforce/actions/roster-plan` |
| `c39.attendance.record` | source / browser | `workforce.attendance_events → workforce.attendance_events` | `POST /api/v1/people/workforce/actions/attendance-record` |
| `c39.leave.decide` | decide / browser | `workforce.leave_decisions → workforce.leave_decisions` | `POST /api/v1/people/workforce/actions/leave-decide` |
| `c39.training.record` | source / browser | `workforce.training_records → workforce.training_records` | `POST /api/v1/people/workforce/actions/training-record` |
| `c39.pay.propose_input` | draft / browser | `workforce.pay_input_versions → workforce.pay_input_versions` | `POST /api/v1/people/workforce/actions/pay-propose_input` |
| `c39.pay.instruct` | dispatch / browser | `workforce.pay_input_versions → workforce.pay_settlements` | `POST /api/v1/people/workforce/actions/pay-instruct` |
| `c39.exit.open` | draft / browser | `workforce.exit_cases → workforce.exit_cases` | `POST /api/v1/people/workforce/actions/exit-open` |

**Required domain result:** Joining after appointment differs from return from leave; ending employment prompts explicit access/asset actions without rewriting historical work.

### C40 — Utilities, cleaning, linen, dietary and waste

**Root:** `support.service_requests`. **API group:** `/api/v1/support/requests`. [Physical fields/constraints](../database/platform/domains/09-connected-support.md).

**Queries:** `POST /api/v1/support/requests/search` (c40.search, c40.search.v1); `GET /api/v1/support/requests/{public_id}` (c40.detail, c40.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c40.support.request` | draft / browser | `support.service_requests → support.service_requests` | `POST /api/v1/support/requests/actions/support-request` |
| `c40.support.accept` | transition / browser | `support.service_requests → support.service_requests` | `POST /api/v1/support/requests/actions/support-accept` |
| `c40.utility.record` | source / browser | `support.utility_events → support.utility_events` | `POST /api/v1/support/requests/actions/utility-record` |
| `c40.cleaning.record` | source / browser | `support.cleaning_events → support.cleaning_events` | `POST /api/v1/support/requests/actions/cleaning-record` |
| `c40.linen.record_movement` | source / browser | `support.linen_movements → support.linen_movements` | `POST /api/v1/support/requests/actions/linen-record_movement` |
| `c40.diet.record_instruction` | source / browser | `support.diet_instructions → support.diet_instructions` | `POST /api/v1/support/requests/actions/diet-record_instruction` |
| `c40.meal.record_fulfilment` | source / browser | `support.meal_fulfilments → support.meal_fulfilments` | `POST /api/v1/support/requests/actions/meal-record_fulfilment` |
| `c40.waste.record_handover` | source / browser | `support.waste_movements → support.waste_movements` | `POST /api/v1/support/requests/actions/waste-record_handover` |
| `c40.waste.record_disposal` | source / browser | `support.waste_disposal_evidence → support.waste_disposal_evidence` | `POST /api/v1/support/requests/actions/waste-record_disposal` |

**Required domain result:** Cleaning completion, linen return, power restoration and bed-readiness check stay separate; waste handover is not proof of final disposal.

### C41 — Incidents, grievances and improvement actions

**Root:** `support.incidents`. **API group:** `/api/v1/quality/incidents`. [Physical fields/constraints](../database/platform/domains/09-connected-support.md).

**Queries:** `POST /api/v1/quality/incidents/search` (c41.search, c41.search.v1); `GET /api/v1/quality/incidents/{public_id}` (c41.detail, c41.detail.v1); `POST /api/v1/quality/grievances/search` (c41.grievances.search, c41.grievances.search.v1); `GET /api/v1/quality/grievances/{public_id}` (c41.grievances.detail, c41.grievances.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c41.incident.report` | source / browser | `support.incidents → support.incidents` | `POST /api/v1/quality/incidents/actions/incident-report` |
| `c41.grievance.open` | draft / browser | `support.grievances → support.grievances` | `POST /api/v1/quality/incidents/actions/grievance-open` |
| `c41.investigation.open` | draft / browser | `support.investigations → support.investigations` | `POST /api/v1/quality/incidents/actions/investigation-open` |
| `c41.investigation.record_findings` | source / browser | `support.investigations → support.investigations` | `POST /api/v1/quality/incidents/actions/investigation-record_findings` |
| `c41.improvement.assign` | draft / browser | `support.improvement_actions → support.improvement_actions` | `POST /api/v1/quality/incidents/actions/improvement-assign` |
| `c41.improvement.record_effectiveness` | source / browser | `support.improvement_actions → support.improvement_actions` | `POST /api/v1/quality/incidents/actions/improvement-record_effectiveness` |

**Required domain result:** A confidential incident can link to a patient or equipment without making investigation notes visible to every patient-record viewer; an action closed is not proof of improved outcome.

### C42 — Managed files, exact evidence versions and retention

**Root:** `records.evidence_versions`. **API group:** `/api/v1/records/evidence`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/records/evidence/search` (c42.search, c42.search.v1); `GET /api/v1/records/evidence/{public_id}` (c42.detail, c42.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c42.file.initiate` | draft / browser | `records.upload_sessions → records.upload_sessions` | `POST /api/v1/records/evidence/actions/file-initiate` |
| `c42.file.complete` | execute / browser | `records.upload_sessions → records.upload_sessions` | `POST /api/v1/records/evidence/actions/file-complete` |
| `c42.file.check` | worker / worker | `records.file_checks → records.file_checks` | Private typed port |
| `c42.evidence.attach` | draft / browser | `records.evidence_file_links → records.evidence_file_links` | `POST /api/v1/records/evidence/actions/evidence-attach` |
| `c42.evidence.record_source` | source / browser | `records.evidence_versions → records.evidence_versions` | `POST /api/v1/records/evidence/actions/evidence-record_source` |
| `c42.rendition.generate` | worker / worker | `records.rendition_links → records.rendition_links` | Private typed port |
| `c42.hold.impose` | draft / browser | `records.record_holds → records.record_holds` | `POST /api/v1/records/evidence/actions/hold-impose` |
| `c42.disposition.propose` | draft / browser | `records.disposition_events → records.disposition_events` | `POST /api/v1/records/evidence/actions/disposition-propose` |
| `c42.disposition.execute` | worker / worker | `records.disposition_events → records.disposition_events` | Private typed port |
| `c42.retention_rule.record` | draft / browser | `records.retention_rules → records.retention_rules` | `POST /api/v1/records/evidence/actions/retention_rule-record` |

**Required domain result:** An abandoned or malicious upload is not released evidence; generated PDF is a rendition of exact source text, not a new clinical fact. Hold blocks applicable disposal.

### C43 — Consent, representation, disclosure and external record receipt

**Root:** `records.disclosure_requests`. **API group:** `/api/v1/records/disclosures`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/records/disclosures/search` (c43.search, c43.search.v1); `GET /api/v1/records/disclosures/{public_id}` (c43.detail, c43.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c43.consent.record` | source / browser | `records.consent_decisions → records.consent_decisions` | `POST /api/v1/records/disclosures/actions/consent-record` |
| `c43.record.receive` | source / browser | `records.external_receipts → records.external_receipts` | `POST /api/v1/records/disclosures/actions/record-receive` |
| `c43.disclosure.request` | draft / browser | `records.disclosure_requests → records.disclosure_requests` | `POST /api/v1/records/disclosures/actions/disclosure-request` |
| `c43.disclosure.propose_selection` | draft / browser | `records.disclosure_proposal_versions → records.disclosure_proposal_versions` | `POST /api/v1/records/disclosures/actions/disclosure-propose_selection` |
| `c43.disclosure.seal` | transition / browser | `records.disclosure_proposal_versions → records.disclosure_proposal_versions` | `POST /api/v1/records/disclosures/actions/disclosure-seal` |
| `c43.disclosure.approve` | decide / browser | `records.disclosure_proposal_versions → records.disclosure_selection_items` | `POST /api/v1/records/disclosures/actions/disclosure-approve` |
| `c43.disclosure.deliver` | dispatch / browser | `records.disclosure_selection_items → records.disclosure_delivery_events` | `POST /api/v1/records/disclosures/actions/disclosure-deliver` |
| `c43.redaction.prepare` | worker / worker | `records.redaction_versions → records.redaction_versions` | Private typed port |

**Required domain result:** Booker/spouse is not automatically clinical decision maker or refund recipient; release, receipt and clinical review are independent events.

### C44 — Durable operations, external attempts, source mapping and reconciliation

**Root:** `platform.logical_operations`. **API group:** `/api/v1/integrations/operations`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/integrations/operations/search` (c44.search, c44.search.v1); `GET /api/v1/integrations/operations/{public_id}` (c44.detail, c44.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c44.connection.configure` | draft / browser | `integration.connections → integration.connections` | `POST /api/v1/integrations/operations/actions/connection-configure` |
| `c44.mapping.publish` | draft / browser | `integration.mapping_versions → integration.mapping_versions` | `POST /api/v1/integrations/operations/actions/mapping-publish` |
| `c44.intake.accept` | worker / worker | `integration.intake_batches → integration.intake_batches` | Private typed port |
| `c44.inbox.accept` | worker / worker | `integration.inbox_receipts → integration.inbox_receipts` | Private typed port |
| `c44.outbox.claim` | worker / worker | `integration.outbox_items → integration.outbox_items` | Private typed port |
| `c44.attempt.record` | worker / worker | `integration.operation_attempts → integration.operation_attempts` | Private typed port |
| `c44.operation.reconcile` | draft / browser | `integration.reconciliation_cases → integration.reconciliation_cases` | `POST /api/v1/integrations/operations/actions/operation-reconcile` |

**Required domain result:** Timeout after possible remote acceptance remains uncertain until reconciled; retry/re-entry must not duplicate care, payment or submissions.

### C45 — Controlled workflow options, events and external status

**Root:** `workflow.definition_versions`. **API group:** `/api/v1/settings/workflows`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/settings/workflows/search` (c45.search, c45.search.v1); `GET /api/v1/settings/workflows/{public_id}` (c45.detail, c45.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c45.workflow.draft` | draft / browser | `workflow.definition_versions → workflow.definition_versions` | `POST /api/v1/settings/workflows/actions/workflow-draft` |
| `c45.workflow.publish` | transition / browser | `workflow.definition_versions → workflow.definition_versions` | `POST /api/v1/settings/workflows/actions/workflow-publish` |
| `c45.workflow.record_external_status` | source / browser | `workflow.external_status_observations → workflow.external_status_observations` | `POST /api/v1/settings/workflows/actions/workflow-record_external_status` |
| `c45.workflow.record_transition` | internal / internal | `workflow.state_events → workflow.state_events` | Private typed port |

**Required domain result:** Changing a chip colour does not change permission or transition rules; payer status remains a dated source assertion rather than overwriting internal work status.

### C46 — Medical terminology and sourced code/package releases

**Root:** `reference.terminology_releases`. **API group:** `/api/v1/directories/terminology`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/directories/terminology/search` (c46.search, c46.search.v1); `GET /api/v1/directories/terminology/{public_id}` (c46.detail, c46.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c46.terminology.record_release` | worker / worker | `reference.terminology_releases → reference.terminology_releases` | Private typed port |
| `c46.terminology.record_concepts` | worker / worker | `reference.terminology_concepts → reference.terminology_concepts` | Private typed port |
| `c46.terminology.map_relation` | draft / browser | `reference.concept_relations → reference.concept_relations` | `POST /api/v1/directories/terminology/actions/terminology-map_relation` |
| `c46.terminology.publish` | transition / browser | `reference.terminology_releases → reference.terminology_releases` | `POST /api/v1/directories/terminology/actions/terminology-publish` |

**Required domain result:** Old records retain the exact used code release; a source alias or translated label does not change code identity, applicability or licence rights.

### C47 — Patient/helper, partner, public website and support channels

**Root:** `applications.saved_views`. **API group:** `/api/v1/settings/views`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/settings/views/search` (c47.search, c47.search.v1); `GET /api/v1/settings/views/{public_id}` (c47.detail, c47.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c47.channel.accept_membership` | draft / browser | `applications.channel_memberships → applications.channel_memberships` | `POST /api/v1/settings/views/actions/channel-accept_membership` |
| `c47.preference.set` | draft / browser | `applications.preference_versions → applications.preference_versions` | `POST /api/v1/settings/views/actions/preference-set` |
| `c47.saved_view.record` | draft / browser | `applications.saved_views → applications.saved_views` | `POST /api/v1/settings/views/actions/saved_view-record` |
| `c47.page.configure` | draft / browser | `applications.page_configuration_versions → applications.page_configuration_versions` | `POST /api/v1/settings/views/actions/page-configure` |
| `c47.option.present` | draft / browser | `applications.option_presentation_versions → applications.option_presentation_versions` | `POST /api/v1/settings/views/actions/option-present` |
| `c47.public.prepare_content` | draft / browser | `applications.public_content_versions → applications.public_content_versions` | `POST /api/v1/settings/views/actions/public-prepare_content` |
| `c47.public.publish_content` | transition / browser | `applications.public_content_versions → applications.public_content_versions` | `POST /api/v1/settings/views/actions/public-publish_content` |
| `c47.public.record_enquiry` | source / browser | `applications.public_enquiries → applications.public_enquiries` | `POST /api/v1/settings/views/actions/public-record_enquiry` |
| `c47.support.open_case` | draft / browser | `applications.support_cases → applications.support_cases` | `POST /api/v1/settings/views/actions/support-open_case` |
| `c47.adoption.record` | source / browser | `applications.software_adoption_records → applications.software_adoption_records` | `POST /api/v1/settings/views/actions/adoption-record` |

**Required domain result:** Family helper sees only accepted represented scope; public enquiry is not a booked appointment; partner sees accepted shared work, not all records of the sender.

### C48 — Notifications and delivery without inferred authority

**Root:** `communication.notification_intents`. **API group:** `/api/v1/communications/notifications`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/communications/notifications/search` (c48.search, c48.search.v1); `GET /api/v1/communications/notifications/{public_id}` (c48.detail, c48.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c48.template.draft` | draft / browser | `communication.template_versions → communication.template_versions` | `POST /api/v1/communications/notifications/actions/template-draft` |
| `c48.template.publish` | transition / browser | `communication.template_versions → communication.template_versions` | `POST /api/v1/communications/notifications/actions/template-publish` |
| `c48.notification.request` | draft / browser | `communication.notification_intents → communication.notification_intents` | `POST /api/v1/communications/notifications/actions/notification-request` |
| `c48.notification.dispatch` | worker / worker | `communication.delivery_attempts → communication.delivery_attempts` | Private typed port |
| `c48.notification.record_receipt` | worker / worker | `communication.delivery_attempts → communication.delivery_attempts` | Private typed port |

**Required domain result:** Template version and selected record version remain auditable; sending to a shared phone grants no chart access and delivery receipt is not comprehension.

### C49 — Dashboard definitions, report runs, exports and insight review

**Root:** `analytics.report_runs`. **API group:** `/api/v1/reports/runs`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/reports/runs/search` (c49.search, c49.search.v1); `GET /api/v1/reports/runs/{public_id}` (c49.detail, c49.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c49.metric.define` | draft / browser | `analytics.metric_definition_versions → analytics.metric_definition_versions` | `POST /api/v1/reports/runs/actions/metric-define` |
| `c49.report.define` | draft / browser | `analytics.report_definition_versions → analytics.report_definition_versions` | `POST /api/v1/reports/runs/actions/report-define` |
| `c49.report.request` | draft / browser | `analytics.report_runs → analytics.report_runs` | `POST /api/v1/reports/runs/actions/report-request` |
| `c49.report.compute` | worker / worker | `analytics.metric_observations → analytics.metric_observations` | Private typed port |
| `c49.report.export` | dispatch / browser | `analytics.report_runs → analytics.export_deliveries` | `POST /api/v1/reports/runs/actions/report-export` |
| `c49.insight.review` | draft / browser | `analytics.insight_reviews → analytics.insight_reviews` | `POST /api/v1/reports/runs/actions/insight-review` |

**Required domain result:** Same scoped dashboard number and authorised drill-down reconcile; missing/late data is not zero and report export keeps the exact definition, population, recipient and expiry.

### C50 — Reviewable automation, knowledge provenance and AI evaluation

**Root:** `automation.runs`. **API group:** `/api/v1/automation/runs`. [Physical fields/constraints](../database/platform/domains/10-platform.md).

**Queries:** `POST /api/v1/automation/runs/search` (c50.search, c50.search.v1); `GET /api/v1/automation/runs/{public_id}` (c50.detail, c50.detail.v1).

| Key | Mode / channel | Input target → resulting fact | Endpoint |
| --- | --- | --- | --- |
| `c50.automation.define` | draft / browser | `automation.definition_versions → automation.definition_versions` | `POST /api/v1/automation/runs/actions/automation-define` |
| `c50.automation.request` | draft / browser | `automation.runs → automation.runs` | `POST /api/v1/automation/runs/actions/automation-request` |
| `c50.automation.run_step` | worker / worker | `automation.step_attempts → automation.step_attempts` | Private typed port |
| `c50.knowledge.record` | draft / browser | `automation.knowledge_versions → automation.knowledge_versions` | `POST /api/v1/automation/runs/actions/knowledge-record` |
| `c50.knowledge.attach_source` | draft / browser | `automation.knowledge_source_links → automation.knowledge_source_links` | `POST /api/v1/automation/runs/actions/knowledge-attach_source` |
| `c50.model.invoke` | worker / worker | `automation.model_invocations → automation.model_invocations` | Private typed port |
| `c50.automation.evaluate` | worker / worker | `automation.evaluations → automation.evaluations` | Private typed port |
| `c50.proposal.review` | decide / browser | `automation.runs → automation.proposal_reviews` | `POST /api/v1/automation/runs/actions/proposal-review` |

**Required domain result:** An automation failure routes to a named owner; replay creates no duplicate effect. A knowledge excerpt is accessible only under its source permissions and current validity.

## Surface and cross-cutting operations

| Key | Audience/channel | Path | Boundary |
| --- | --- | --- | --- |
| `platform.commission` | commissioning | Internal commissioning only | Existing real-first-actor contract; no fake Auth ID or ordinary browser setup fallback. |
| `files.receive_chunk` | broker | `PUT /api/v1/files/uploads/{public_id}/content` | Current session/authority/lease and exact offset+digest; provider uncertain state reconciled, no client path or clean flag. |
| `files.issue_download` | browser | `POST /api/v1/files/evidence/{public_id}/download-intent` | Short app ticket, current exact content/projection/recipient authority; no raw provider URL. |
| `files.stream` | browser | `GET /api/v1/files/content/{ticket}` | Re-authorise ticket/context/exact version; private no-store stream, bounded revalidation, no recall claim. |
| `operations.status` | browser | `GET /api/v1/operations/{public_id}` | Current actor/business/operation projection; no saved PHI response replay. |
| `auth.sign_in` | auth | `POST /api/v1/auth/sign-in` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.sign_out` | auth | `POST /api/v1/auth/sign-out` | Provider sign-out/session invalidation and cookie/client-state clearing; live session check still required for outstanding tokens. |
| `portal.released_records` | patient_helper | `POST /api/portal/v1/records/search` | Released exact selections under current self/representation/purpose only; never staff chart search. |
| `portal.request_appointment` | patient_helper | `POST /api/portal/v1/appointment-requests` | Request only; no automatic confirmation or global patient lookup. |
| `portal.view_bills` | patient_helper | `POST /api/portal/v1/bills/search` | Only entitled financial projection/recipient basis; no clinical or guarantor authority inferred from family relation. |
| `portal.request_copy` | patient_helper | `POST /api/portal/v1/disclosure-requests` | Request does not approve or release the chart. |
| `partner.accepted_work` | partner | `POST /api/partner/v1/accepted-work/search` | Only accepted scoped receiver responsibility and released versions, not sender global chart. |
| `partner.record_result` | partner | `POST /api/partner/v1/accepted-work/{public_id}/results` | Receiver-authorised actual source result, no sender attestation or automatic clinical review. |
| `company.customer_metadata` | company | `POST /api/company/v1/customers/search` | Commercial metadata only; subscription/support role is not patient access. |
| `company.request_support` | company | `POST /api/company/v1/support-cases` | Case does not grant support session or clinical records. |
| `public.submit_enquiry` | public | `POST /api/public/v1/enquiries` | Fixed host-to-facility binding, 8 KiB/rate/bot budget; verified intake service actor writes source fact. No patient creation, guessed clinic lookup or authenticated anonymous admin. |
| `auth.password_recovery.request` | auth | `POST /api/v1/auth/password-recovery` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.callback` | auth | `GET /api/v1/auth/callback` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.password_recovery.finish` | auth | `POST /api/v1/auth/password-recovery/complete` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.mfa.challenge` | auth | `POST /api/v1/auth/mfa/challenge` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.mfa.verify` | auth | `POST /api/v1/auth/mfa/verify` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.contexts` | auth | `POST /api/v1/auth/contexts/search` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.context.select` | auth | `POST /api/v1/auth/context` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.mfa.factors` | auth | `POST /api/v1/auth/mfa/factors/search` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |
| `auth.mfa.enrol` | auth | `POST /api/v1/auth/mfa/enrol` | Exact protocol/session/context input only; no role/grant/clinical/financial writes. See manual-flow-contract.json and manual-flow-contract.md. Unsupported provider methods not advertised. |

## Persistence and activation

Every selected physical record has an explicit-operation, private-aggregate or internal-technical writer in JSON. Only the owning semantic action can invoke its typed port. Transition/execution parts are derived from sealed material, not accepted as editable payload. Counter/reference/audit/compiled catalogue and real commissioning are never browser CRUD. A page/menu/query capability does not grant all linked parts.

Patient/helper, partner, company and public adapters are separately bounded deferred audiences; no staff role toggle impersonates them. Fixed-host public intake uses a verified service writer for an untrusted enquiry, not an invented anonymous clinical actor. Their client/runtime is not built now.

Static coverage proves bindings/metadata only. Domain transactions, exact ports/schemas/projections, provider behaviour, current RLS/session/role and browser flows require the later local acceptance matrix.
