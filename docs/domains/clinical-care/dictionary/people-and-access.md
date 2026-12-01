# People and access

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-person"></a>

<a id="person"></a>

#### `person`

A source-scoped person meaning, not a global identity master.

**Inherits:** Common. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `identity_state_code` | `Code<identity_state>` | **R** | Whether particulars are identified, provisional or unidentified. | No additional requiredness condition; preserve actual source meaning. |
| `display_name` | `Text` | **C** | Name as recorded. | Required if known; otherwise capture identity_description without inventing a name. |
| `given_name` | `Text` | **O** | Supplied given-name component; do not force a split. | No additional requiredness condition; preserve actual source meaning. |
| `family_name` | `Text` | **O** | Supplied family-name component; mononyms allowed. | No additional requiredness condition; preserve actual source meaning. |
| `identity_description` | `Text` | **C** | Meaningful provisional/unidentified description. | Required when no name is known. |
| `date_of_birth` | `Date` | **O** | Exact supplied birth date, only if known. | No additional requiredness condition; preserve actual source meaning. |
| `birth_date_source_text` | `Text` | **O** | Original uncertain/partial birth-date statement; do not fabricate an exact date. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** A name, phone or national reference is not an identity-merge or access rule. This is the person boundary, not a complete demographic/contact dictionary.

<a id="dictionary-record-patient-record"></a>

<a id="patient_record"></a>

#### `patient_record`

A particular issuer-local patient registration and recorded particulars.

**Inherits:** Common. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `issuing_facility_id` | `UUID` → [facility.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **R** | Facility/centre context issuing this local record. | No additional requiredness condition; preserve actual source meaning. |
| `person_id` | `UUID` → [person.id](#dictionary-record-person) | **O** | Checked/proposed person association. | Optional: do not require a global person for provisional care. |
| `identity_state_code` | `Code<identity_state>` | **R** | Known/provisional/unidentified particulars state. | No additional requiredness condition; preserve actual source meaning. |
| `local_reference` | `Text` | **O** | Original local registration reference; not public_id. | No additional requiredness condition; preserve actual source meaning. |
| `reference_kind` | `Text` | **C** | Meaning of local_reference. | Required with local_reference; UHID/IP/CR are not interchangeable. |
| `recorded_name` | `Text` | **C** | Name supplied to this issuer. | Required if known; otherwise identity_description. |
| `identity_description` | `Text` | **C** | Issuer-local provisional subject description. | Required when no recorded name known. |
| `date_of_birth` | `Date` | **O** | Known exact DOB as supplied to this issuer. | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_value` | `Decimal` | **O** | Age actually supplied, without derived exact DOB. | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_unit_code` | `Code<age_unit>` | **C** | Unit of reported age. | Required with reported_age_value. |
| `age_as_of_date` | `Date` | **C** | Date to which reported age applies. | With reported_age_value require this date or age_source_text explicitly retaining the missing/uncertain age-reference date. If no age/value/statement is supplied, age fields can all be null. |
| `age_source_text` | `Text` | **C** | Original age/uncertainty statement. | Required only when a reported age value exists but age_as_of_date is absent, or to retain an actual supplied age statement. No age supplied means this field is optional/null; do not fabricate age content. |

**Record rule:** Patient particulars are source-specific observations, not automatic overwrites of person. Local-reference uniqueness/registration scope is a migration-blocking open decision. A supplied reported_age_value needs its unit and either actual age_as_of_date or original age_source_text explaining missing reference date. With no supplied age value or statement, all reported-age fields may be null.

<a id="dictionary-record-source-association"></a>

<a id="source_association"></a>

#### `source_association`

Proposed/checked mapping between an original subject record and one candidate local patient.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `patient_record_id` | `UUID` → [patient_record.id](#dictionary-record-patient-record) | **R** | Candidate local record being considered. | No additional requiredness condition; preserve actual source meaning. |
| `external_subject_ref` | `Text` | **R** | Original subject/record reference being considered. | No additional requiredness condition; preserve actual source meaning. |
| `external_subject_issuer` | `Text` | **R** | Original issuer/scope of that reference. | No additional requiredness condition; preserve actual source meaning. |
| `association_state_code` | `Code<association_state>` | **R** | Proposed, checked, uncertain, rejected or superseded assessment. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Actual supporting evidence/basis and uncertainty. | No additional requiredness condition; preserve actual source meaning. |
| `reviewer_person_id` | `UUID` → [person.id](#dictionary-record-person) | **O** | Known reviewing person; not audit writer by default. | No additional requiredness condition; preserve actual source meaning. |
| `reviewed_at` | `Instant` | **O** | Actual check time if known. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Several candidate mappings can coexist unresolved. A checked association is not a merge or sharing grant.

<a id="dictionary-record-service-session"></a>

<a id="service_session"></a>

#### `service_session`

Dated offered service availability, not a patient booking.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `facility_id` | `UUID` → [facility.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **R** | Offering establishment. | No additional requiredness condition; preserve actual source meaning. |
| `site_id` | `UUID` → [site.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Actual intended physical site where relevant. | No additional requiredness condition; preserve actual source meaning. |
| `service_description` | `Text` | **R** | Offered service/team context. | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_start_at` | `Instant` | **C** | Planned start if exact timing is known. | Use scheduled_local_date if only a date is known. |
| `scheduled_end_at` | `Instant` | **O** | Planned end, not before start. | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_local_date` | `Date` | **C** | Date-only session. | Require exact start or date, not invented midnight. |
| `availability_note` | `Text` | **O** | Recorded limits/change/cover context. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-appointment-request"></a>

<a id="appointment_request"></a>

#### `appointment_request`

Requested care before confirmed arrangement.

**Inherits:** Common + Subject, Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `requested_facility_id` | `UUID` → [facility.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Intended facility if known. | No additional requiredness condition; preserve actual source meaning. |
| `requested_service` | `Text` | **R** | Care/service sought as supplied. | No additional requiredness condition; preserve actual source meaning. |
| `requested_person_id` | `UUID` → [person.id](#dictionary-record-person) | **O** | Preferred doctor/team member, not actual clinician. | No additional requiredness condition; preserve actual source meaning. |
| `preferred_date` | `Date` | **O** | Requested date, not a confirmed time. | No additional requiredness condition; preserve actual source meaning. |
| `requester_name` | `Text` | **O** | Booker/source identity as supplied. | No additional requiredness condition; preserve actual source meaning. |
| `requester_person_id` | `UUID` → [person.id](#dictionary-record-person) | **O** | Known booker; can be patient, no duplicate human. | No additional requiredness condition; preserve actual source meaning. |
| `request_channel_code` | `Code<request_channel>` | **R** | Source of request. | No additional requiredness condition; preserve actual source meaning. |
| `requested_at` | `Instant` | **O** | Actual request time if known. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-appointment"></a>

<a id="appointment"></a>

#### `appointment`

An actual or revised patient arrangement, not attendance.

**Inherits:** Common + Subject, Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `appointment_request_id` | `UUID` → [appointment_request.id](#dictionary-record-appointment-request) | **O** | Original request when one exists. | No additional requiredness condition; preserve actual source meaning. |
| `prior_appointment_id` | `UUID` → [appointment.id](#dictionary-record-appointment) | **O** | Original/replaced arrangement; must not self-reference. | No additional requiredness condition; preserve actual source meaning. |
| `arrangement_state_code` | `Code<arrangement_state>` | **R** | Proposed/confirmed/changed/cancelled source-described arrangement. | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_start_at` | `Instant` | **C** | Exact arranged start. | Required only for a source arrangement actually specifying an exact start; confirmed source can instead have actual date/session timing or original source_timing_text. Do not manufacture an instant. |
| `scheduled_end_at` | `Instant` | **O** | Arranged end, not before start. | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_local_date` | `Date` | **C** | Arranged date if exact time is unknown. | Required for a confirmed date-only arrangement only when its actual date is supplied and no exact start is recorded. Confirmed source with only supported session timing or source_timing_text does not require a fabricated date. |
| `change_reason` | `Text` | **C** | Reason for changed/cancelled arrangement. | Required for changed/cancelled where actually known; original source uncertainty retained. |
| `confirmation_evidence` | `Text` | **O** | What supports arrangement rather than a request. | No additional requiredness condition; preserve actual source meaning. |
| `intended_service_description` | `Text` | **C** | Original intended service when not fully represented by linked service sessions. | For confirmed source require supported service-session scope, this source description or source_arrangement_note explicitly preserving what is known/unknown. |
| `intended_site_description` | `Text` | **O** | Source-described intended site/department when no resolved session/site association is known. | No additional requiredness condition; preserve actual source meaning. |
| `source_arrangement_note` | `Text` | **C** | Original standalone/partial arrangement context including service/site/confirmation limitations. | Required when a confirmed source has no supported service-session or meaningful intended-service description; must preserve actual source uncertainty, not fabricate missing service/site. |
| `source_timing_text` | `Text` | **C** | Actual partial/uncertain arranged timing, such as the source phrase next week. | Required for source-confirmed arrangement without an actual exact start/date or supported session timing. A source-confirmed label does not establish an exact locally bookable slot. |

**Record rule:** For confirmed source require (exact scheduled_start_at OR actual scheduled_local_date OR linked session with its actual timing OR source_timing_text) AND (supported linked service scope OR intended_service_description OR source_arrangement_note). Preserve intended site as known, not a mandatory fabricated UUID/date. This records original confirmation, not local capacity approval, overbooking policy or guaranteed care.

<a id="dictionary-record-attendance"></a>

<a id="attendance"></a>

#### `attendance`

Actual arrival/check-in occasion separate from care.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `facility_id` | `UUID` → [facility.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **C** | Receiving facility if locally known. | Required for locally entered attendance; outside source records may lack a resolved local facility but retain provenance and actual source context. |
| `site_id` | `UUID` → [site.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Actual service point/site context. | No additional requiredness condition; preserve actual source meaning. |
| `check_in_at` | `Instant` | **O** | Actual processing time; not automatically arrival. | No additional requiredness condition; preserve actual source meaning. |
| `entry_route_code` | `Code<entry_route>` | **R** | Scheduled/walk-in/other recorded intake route. | No additional requiredness condition; preserve actual source meaning. |
| `routing_description` | `Text` | **O** | Counter/service routing context. | No additional requiredness condition; preserve actual source meaning. |
| `departure_without_care_note` | `Text` | **O** | Recorded left-unseen/unresolved context; absence of time not proof of no-show. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-appointment-session-link"></a>

<a id="appointment_session_link"></a>

#### `appointment_session_link`

Intended service/session context for an arrangement.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `appointment_id` | `UUID` → [appointment.id](#dictionary-record-appointment) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `service_session_id` | `UUID` → [service_session.id](#dictionary-record-service-session) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `intended_scope_note` | `Text` | **R** | Which service/time/site this arrangement concerns. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-appointment-attendance-link"></a>

<a id="appointment_attendance_link"></a>

#### `appointment_attendance_link`

Actual supported appointment-to-arrival association.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `appointment_id` | `UUID` → [appointment.id](#dictionary-record-appointment) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `attendance_id` | `UUID` → [attendance.id](#dictionary-record-attendance) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `association_result_code` | `Code<appointment_attendance_basis>` | **R** | Matched/proposed/uncertain source meaning. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Subject/issuer scope must be coherent; a reprint is not another attendance or confirmed association.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
