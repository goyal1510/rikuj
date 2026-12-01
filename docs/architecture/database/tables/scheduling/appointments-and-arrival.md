# scheduling / appointments-and-arrival tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="scheduling-appointments"></a>

## `scheduling.appointments`

An actual or revised patient arrangement, not attendance.

**Public kind:** `APT`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [appointment](../../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `patient_record_id` | `uuid` | O/C / none | FK patient.patient_records.id; Required for basis local_linked; may be absent for source-only/unidentified context. | patient_record_id |
| `subject_basis_code` | `text` | R / none | Draft values: local_linked, source_only, association_pending, unidentified. | subject_basis_code |
| `subject_basis_code_version_id` | `uuid` | R / none | Version of subject_basis vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_subject_ref` | `text` | O/C / none | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. | source_subject_ref |
| `source_subject_issuer` | `text` | O/C / none | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. | source_subject_issuer |
| `subject_description` | `text` | O/C / none | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. | subject_description |
| `subject_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. | subject_evidence_version_id |
| `record_origin_code` | `text` | R / none | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. | record_origin_code |
| `record_origin_code_version_id` | `uuid` | R / none | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No additional requiredness condition; preserve actual source meaning. | source_issuer_party_id |
| `source_issuer_label` | `text` | O/C / none | Required with source_record_ref if source_issuer_party_id is absent. | source_issuer_label |
| `source_record_ref` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_record_ref |
| `source_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. | source_evidence_version_id |
| `source_author_label` | `text` | O/C / none | Preserve exact attribution/uncertainty; not created_by. | source_author_label |
| `appointment_request_id` | `uuid` | O/C / none | FK scheduling.appointment_requests.id; No additional requiredness condition; preserve actual source meaning. | appointment_request_id |
| `prior_appointment_id` | `uuid` | O/C / none | FK scheduling.appointments.id; No additional requiredness condition; preserve actual source meaning. | prior_appointment_id |
| `arrangement_state_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | arrangement_state_code |
| `arrangement_state_code_version_id` | `uuid` | R / none | Version of arrangement_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `scheduled_start_at` | `timestamptz(6)` | O/C / none | Required only for a source arrangement actually specifying an exact start; confirmed source can instead have actual date/session timing or original source_timing_text. Do not manufacture an instant. | scheduled_start_at |
| `scheduled_end_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | scheduled_end_at |
| `scheduled_local_date` | `date` | O/C / none | Required for a confirmed date-only arrangement only when its actual date is supplied and no exact start is recorded. Confirmed source with only supported session timing or source_timing_text does not require a fabricated date. | scheduled_local_date |
| `change_reason` | `text` | O/C / none | Required for changed/cancelled where actually known; original source uncertainty retained. | change_reason |
| `confirmation_evidence` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | confirmation_evidence |
| `intended_service_description` | `text` | O/C / none | For confirmed source require supported service-session scope, this source description or source_arrangement_note explicitly preserving what is known/unknown. | intended_service_description |
| `intended_site_description` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | intended_site_description |
| `source_arrangement_note` | `text` | O/C / none | Required when a confirmed source has no supported service-session or meaningful intended-service description; must preserve actual source uncertainty, not fabricate missing service/site. | source_arrangement_note |
| `source_timing_text` | `text` | O/C / none | Required for source-confirmed arrangement without an actual exact start/date or supported session timing. A source-confirmed label does not establish an exact locally bookable slot. | source_timing_text |
| `scheduled_person_id` | `uuid` | O/C / none | FK identity.persons.id; Arranged clinician when actually known; not the requested doctor or actual performer | physical refinement |
| `scheduled_service_offer_id` | `uuid` | O/C / none | FK organisation.service_offers.id; Known agreed service offer; source-only arrangements can retain text | physical refinement |

### Relationships and foreign keys

- `scheduling_appointments_fk_1`: (subject_basis_code_version_id, subject_basis_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned subject_basis code.
- `scheduling_appointments_fk_2`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `scheduling_appointments_fk_3`: (arrangement_state_code_version_id, arrangement_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned arrangement_state code.
- `scheduling_appointments_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_8`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_9`: (data_space_id, subject_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_10`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_11`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_12`: (data_space_id, appointment_request_id) → `scheduling.appointment_requests` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_13`: (data_space_id, prior_appointment_id) → `scheduling.appointments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_14`: (data_space_id, scheduled_person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointments_fk_15`: (data_space_id, scheduled_service_offer_id) → `organisation.service_offers` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_appointments_ck_1` (primary key): id.
- `scheduling_appointments_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_appointments_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_appointments_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_appointments_ck_5` (check): (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL).
- `scheduling_appointments_ck_6` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `scheduling_appointments_ck_7` (check): (arrangement_state_code IS NULL) = (arrangement_state_code_version_id IS NULL).
- `scheduling_appointments_ck_8` (check): btrim(public_id) <> empty string.
- `scheduling_appointments_ck_9` (check): btrim(subject_basis_code) <> empty string.
- `scheduling_appointments_ck_10` (check): btrim(record_origin_code) <> empty string.
- `scheduling_appointments_ck_11` (check): btrim(arrangement_state_code) <> empty string.
- `scheduling_appointments_ck_12` (check): scheduled_end_at IS NULL OR scheduled_start_at IS NULL OR scheduled_end_at >= scheduled_start_at.
- `scheduling_appointments_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_appointments_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling_appointments_ck_15` (check): scheduled_start_at IS NULL OR isfinite(scheduled_start_at); unknown/open uses null, not infinity.
- `scheduling_appointments_ck_16` (check): scheduled_end_at IS NULL OR isfinite(scheduled_end_at); unknown/open uses null, not infinity.
- `scheduling_appointments_ck_17` (check): scheduled_local_date IS NULL OR isfinite(scheduled_local_date); unknown/open uses null, not infinity.
- `scheduling-appointments-guard-1`: VOC: subject_basis_code_version_id must resolve a code-set version whose set_key is subject_basis; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointments-guard-2`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointments-guard-3`: VOC: arrangement_state_code_version_id must resolve a code-set version whose set_key is arrangement_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointments-guard-4`: Confirmed source requires actual start/date OR timed linked session OR source_timing_text, plus linked supported service OR intended_service_description OR source_arrangement_note. Enforce cross-row alternatives with deferred guard, not a fake required date.
- `scheduling-appointments-guard-5`: Prior appointment is same subject/context without cycles. Requested doctor differs from arranged doctor and actual clinician. Local confirmation/capacity policy is a command contract, not inferred from source confirmation.
- `scheduling-appointments-conditional-1`: Required for basis local_linked; may be absent for source-only/unidentified context. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-2`: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-3`: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-4`: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-5`: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-6`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-7`: Required only for a source arrangement actually specifying an exact start; confirmed source can instead have actual date/session timing or original source_timing_text. Do not manufacture an instant. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-8`: Required for a confirmed date-only arrangement only when its actual date is supplied and no exact start is recorded. Confirmed source with only supported session timing or source_timing_text does not require a fabricated date. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-9`: Required for changed/cancelled where actually known; original source uncertainty retained. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-10`: For confirmed source require supported service-session scope, this source description or source_arrangement_note explicitly preserving what is known/unknown. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-11`: Required when a confirmed source has no supported service-session or meaningful intended-service description; must preserve actual source uncertainty, not fabricate missing service/site. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-12`: Required for source-confirmed arrangement without an actual exact start/date or supported session timing. A source-confirmed label does not establish an exact locally bookable slot. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointments-conditional-13`: For confirmed source require (exact scheduled_start_at OR actual scheduled_local_date OR linked session with its actual timing OR source_timing_text) AND (supported linked service scope OR intended_service_description OR source_arrangement_note). Preserve intended site as known, not a mandatory fabricated UUID/date. This records original confirmation, not local capacity approval, overbooking policy or guaranteed care. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_appointments_ix_1`: BTREE (data_space_id, scheduled_start_at, id) — bounded scoped operational read.
- `scheduling_appointments_ix_2`: BTREE (data_space_id, scheduled_local_date, id) — bounded scoped operational read.
- `scheduling_appointments_ix_3`: BTREE (data_space_id, patient_record_id, created_at, id) — bounded scoped operational read.
- `scheduling_appointments_ix_4`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_appointments_ix_5`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_appointments_ix_6`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `scheduling_appointments_ix_7`: BTREE (data_space_id, subject_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_appointments_ix_8`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `scheduling_appointments_ix_9`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_appointments_ix_10`: BTREE (data_space_id, appointment_request_id) — referencing-side FK/guard lookup.
- `scheduling_appointments_ix_11`: BTREE (data_space_id, prior_appointment_id) — referencing-side FK/guard lookup.
- `scheduling_appointments_ix_12`: BTREE (data_space_id, scheduled_person_id) — referencing-side FK/guard lookup.
- `scheduling_appointments_ix_13`: BTREE (data_space_id, scheduled_service_offer_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="scheduling-attendances"></a>

## `scheduling.attendances`

Actual arrival/check-in occasion separate from care.

**Public kind:** `ATT`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [attendance](../../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `patient_record_id` | `uuid` | O/C / none | FK patient.patient_records.id; Required for basis local_linked; may be absent for source-only/unidentified context. | patient_record_id |
| `subject_basis_code` | `text` | R / none | Draft values: local_linked, source_only, association_pending, unidentified. | subject_basis_code |
| `subject_basis_code_version_id` | `uuid` | R / none | Version of subject_basis vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_subject_ref` | `text` | O/C / none | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. | source_subject_ref |
| `source_subject_issuer` | `text` | O/C / none | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. | source_subject_issuer |
| `subject_description` | `text` | O/C / none | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. | subject_description |
| `subject_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. | subject_evidence_version_id |
| `record_origin_code` | `text` | R / none | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. | record_origin_code |
| `record_origin_code_version_id` | `uuid` | R / none | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No additional requiredness condition; preserve actual source meaning. | source_issuer_party_id |
| `source_issuer_label` | `text` | O/C / none | Required with source_record_ref if source_issuer_party_id is absent. | source_issuer_label |
| `source_record_ref` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_record_ref |
| `source_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. | source_evidence_version_id |
| `source_author_label` | `text` | O/C / none | Preserve exact attribution/uncertainty; not created_by. | source_author_label |
| `event_time_kind_code` | `text` | R / none | Draft: instant, interval, date_only, reported, unknown. | event_time_kind_code |
| `event_time_kind_code_version_id` | `uuid` | R / none | Version of event_time_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `event_started_at` | `timestamptz(6)` | O/C / none | Required for instant/interval; do not invent an instant from a date-only record. | event_started_at |
| `event_ended_at` | `timestamptz(6)` | O/C / none | If known, not before start; absent end can mean ongoing/unknown, not zero duration. | event_ended_at |
| `event_local_date` | `date` | O/C / none | Required for date_only; no invented midnight or time-zone conversion. | event_local_date |
| `event_time_zone` | `text` | O/C / none | UTC instant and original local date remain distinct; no India/US assumption. Guard: a supplied value resolves in pg_timezone_names; source unknown stays null. | event_time_zone |
| `reported_event_text` | `text` | O/C / none | Required for reported; no fabricated DOB/event timestamp. | reported_event_text |
| `event_time_unknown_reason` | `text` | O/C / none | Required for unknown; audit timestamps do not fill this gap. | event_time_unknown_reason |
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; Required for locally entered attendance; outside source records may lack a resolved local facility but retain provenance and actual source context. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No additional requiredness condition; preserve actual source meaning. | site_id |
| `check_in_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | check_in_at |
| `entry_route_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | entry_route_code |
| `entry_route_code_version_id` | `uuid` | R / none | Version of entry_route vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `routing_description` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | routing_description |
| `departure_without_care_note` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | departure_without_care_note |

### Relationships and foreign keys

- `scheduling_attendances_fk_1`: (subject_basis_code_version_id, subject_basis_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned subject_basis code.
- `scheduling_attendances_fk_2`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `scheduling_attendances_fk_3`: (event_time_kind_code_version_id, event_time_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned event_time_kind code.
- `scheduling_attendances_fk_4`: (entry_route_code_version_id, entry_route_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned entry_route code.
- `scheduling_attendances_fk_5`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_6`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_7`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_8`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_9`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_10`: (data_space_id, subject_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_11`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_12`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_13`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_attendances_fk_14`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_attendances_ck_1` (primary key): id.
- `scheduling_attendances_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_attendances_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_attendances_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_attendances_ck_5` (check): (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL).
- `scheduling_attendances_ck_6` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `scheduling_attendances_ck_7` (check): (event_time_kind_code IS NULL) = (event_time_kind_code_version_id IS NULL).
- `scheduling_attendances_ck_8` (check): (entry_route_code IS NULL) = (entry_route_code_version_id IS NULL).
- `scheduling_attendances_ck_9` (check): btrim(public_id) <> empty string.
- `scheduling_attendances_ck_10` (check): btrim(subject_basis_code) <> empty string.
- `scheduling_attendances_ck_11` (check): btrim(record_origin_code) <> empty string.
- `scheduling_attendances_ck_12` (check): btrim(event_time_kind_code) <> empty string.
- `scheduling_attendances_ck_13` (check): btrim(entry_route_code) <> empty string.
- `scheduling_attendances_ck_14` (check): event_ended_at IS NULL OR event_started_at IS NULL OR event_ended_at >= event_started_at.
- `scheduling_attendances_ck_15` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_attendances_ck_16` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling_attendances_ck_17` (check): event_started_at IS NULL OR isfinite(event_started_at); unknown/open uses null, not infinity.
- `scheduling_attendances_ck_18` (check): event_ended_at IS NULL OR isfinite(event_ended_at); unknown/open uses null, not infinity.
- `scheduling_attendances_ck_19` (check): event_local_date IS NULL OR isfinite(event_local_date); unknown/open uses null, not infinity.
- `scheduling_attendances_ck_20` (check): check_in_at IS NULL OR isfinite(check_in_at); unknown/open uses null, not infinity.
- `scheduling-attendances-guard-1`: VOC: subject_basis_code_version_id must resolve a code-set version whose set_key is subject_basis; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-attendances-guard-2`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-attendances-guard-3`: VOC: event_time_kind_code_version_id must resolve a code-set version whose set_key is event_time_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-attendances-guard-4`: VOC: entry_route_code_version_id must resolve a code-set version whose set_key is entry_route; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-attendances-conditional-1`: Required for basis local_linked; may be absent for source-only/unidentified context. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-2`: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-3`: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-4`: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-5`: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-6`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-7`: Required for instant/interval; do not invent an instant from a date-only record. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-8`: Required for date_only; no invented midnight or time-zone conversion. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-9`: Required for reported; no fabricated DOB/event timestamp. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-10`: Required for unknown; audit timestamps do not fill this gap. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-attendances-conditional-11`: Required for locally entered attendance; outside source records may lack a resolved local facility but retain provenance and actual source context. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_attendances_ix_1`: BTREE (data_space_id, site_id, check_in_at, id) — bounded scoped operational read.
- `scheduling_attendances_ix_2`: BTREE (data_space_id, patient_record_id, created_at, id) — bounded scoped operational read.
- `scheduling_attendances_ix_3`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_attendances_ix_4`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_attendances_ix_5`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `scheduling_attendances_ix_6`: BTREE (data_space_id, subject_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_attendances_ix_7`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `scheduling_attendances_ix_8`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_attendances_ix_9`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="scheduling-appointment_session_links"></a>

## `scheduling.appointment_session_links`

Intended service/session context for an arrangement.

**Public kind:** `ASL`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [appointment_session_link](../../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `record_origin_code` | `text` | R / none | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. | record_origin_code |
| `record_origin_code_version_id` | `uuid` | R / none | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No additional requiredness condition; preserve actual source meaning. | source_issuer_party_id |
| `source_issuer_label` | `text` | O/C / none | Required with source_record_ref if source_issuer_party_id is absent. | source_issuer_label |
| `source_record_ref` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_record_ref |
| `source_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. | source_evidence_version_id |
| `source_author_label` | `text` | O/C / none | Preserve exact attribution/uncertainty; not created_by. | source_author_label |
| `appointment_id` | `uuid` | R / none | FK scheduling.appointments.id; No additional requiredness condition; preserve actual source meaning. | appointment_id |
| `service_session_id` | `uuid` | R / none | FK scheduling.service_sessions.id; No additional requiredness condition; preserve actual source meaning. | service_session_id |
| `association_basis` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | association_basis |
| `intended_scope_note` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | intended_scope_note |

### Relationships and foreign keys

- `scheduling_appointment_session_links_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `scheduling_appointment_session_links_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_session_links_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_session_links_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_session_links_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_session_links_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_session_links_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_session_links_fk_8`: (data_space_id, appointment_id) → `scheduling.appointments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_session_links_fk_9`: (data_space_id, service_session_id) → `scheduling.service_sessions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_appointment_session_links_ck_1` (primary key): id.
- `scheduling_appointment_session_links_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_appointment_session_links_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_appointment_session_links_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_appointment_session_links_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `scheduling_appointment_session_links_ck_6` (check): btrim(public_id) <> empty string.
- `scheduling_appointment_session_links_ck_7` (check): btrim(record_origin_code) <> empty string.
- `scheduling_appointment_session_links_ck_8` (check): btrim(association_basis) <> empty string.
- `scheduling_appointment_session_links_ck_9` (check): btrim(intended_scope_note) <> empty string.
- `scheduling_appointment_session_links_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_appointment_session_links_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling-appointment_session_links-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointment_session_links-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_appointment_session_links_ix_1`: UNIQUE (data_space_id, appointment_id, service_session_id) — business uniqueness.
- `scheduling_appointment_session_links_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_appointment_session_links_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_appointment_session_links_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `scheduling_appointment_session_links_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_session_links_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_session_links_ix_7`: BTREE (data_space_id, service_session_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="scheduling-appointment_attendance_links"></a>

## `scheduling.appointment_attendance_links`

Actual supported appointment-to-arrival association.

**Public kind:** `AAL`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [appointment_attendance_link](../../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `record_origin_code` | `text` | R / none | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. | record_origin_code |
| `record_origin_code_version_id` | `uuid` | R / none | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No additional requiredness condition; preserve actual source meaning. | source_issuer_party_id |
| `source_issuer_label` | `text` | O/C / none | Required with source_record_ref if source_issuer_party_id is absent. | source_issuer_label |
| `source_record_ref` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_record_ref |
| `source_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. | source_evidence_version_id |
| `source_author_label` | `text` | O/C / none | Preserve exact attribution/uncertainty; not created_by. | source_author_label |
| `appointment_id` | `uuid` | R / none | FK scheduling.appointments.id; No additional requiredness condition; preserve actual source meaning. | appointment_id |
| `attendance_id` | `uuid` | R / none | FK scheduling.attendances.id; No additional requiredness condition; preserve actual source meaning. | attendance_id |
| `association_basis` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | association_basis |
| `association_result_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | association_result_code |
| `association_result_code_version_id` | `uuid` | R / none | Version of appointment_attendance_basis vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |

### Relationships and foreign keys

- `scheduling_appointment_attendance_links_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `scheduling_appointment_attendance_links_fk_2`: (association_result_code_version_id, association_result_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned appointment_attendance_basis code.
- `scheduling_appointment_attendance_links_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_attendance_links_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_attendance_links_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_attendance_links_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_attendance_links_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_attendance_links_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_attendance_links_fk_9`: (data_space_id, appointment_id) → `scheduling.appointments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_attendance_links_fk_10`: (data_space_id, attendance_id) → `scheduling.attendances` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_appointment_attendance_links_ck_1` (primary key): id.
- `scheduling_appointment_attendance_links_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_appointment_attendance_links_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_appointment_attendance_links_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_appointment_attendance_links_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `scheduling_appointment_attendance_links_ck_6` (check): (association_result_code IS NULL) = (association_result_code_version_id IS NULL).
- `scheduling_appointment_attendance_links_ck_7` (check): btrim(public_id) <> empty string.
- `scheduling_appointment_attendance_links_ck_8` (check): btrim(record_origin_code) <> empty string.
- `scheduling_appointment_attendance_links_ck_9` (check): btrim(association_basis) <> empty string.
- `scheduling_appointment_attendance_links_ck_10` (check): btrim(association_result_code) <> empty string.
- `scheduling_appointment_attendance_links_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_appointment_attendance_links_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling-appointment_attendance_links-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointment_attendance_links-guard-2`: VOC: association_result_code_version_id must resolve a code-set version whose set_key is appointment_attendance_basis; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointment_attendance_links-guard-3`: Appointment/attendance subject and data space compatible; reason records actual checked association. Reprint is not arrival and missing attendance does not automatically mean no-show.
- `scheduling-appointment_attendance_links-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointment_attendance_links-conditional-2`: Subject/issuer scope must be coherent; a reprint is not another attendance or confirmed association.  **Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_appointment_attendance_links_ix_1`: UNIQUE (data_space_id, appointment_id, attendance_id) — business uniqueness.
- `scheduling_appointment_attendance_links_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_appointment_attendance_links_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_appointment_attendance_links_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `scheduling_appointment_attendance_links_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_attendance_links_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_attendance_links_ix_7`: BTREE (data_space_id, attendance_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
