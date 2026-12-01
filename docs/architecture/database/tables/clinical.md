# clinical tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../common-and-types.md); the full expanded column list is in [specification.json](../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="clinical-inpatient_stays"></a>

## `clinical.inpatient_stays`

Boundary record for an actual stay; not full inpatient subsystem.

**Public kind:** `STY`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [inpatient_stay](../../../domains/clinical-care/dictionary/clinical-context.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `admitting_facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; Required for locally entered admission; external/unresolved source stay can retain issuer/source instead of a fabricated facility UUID. | admitting_facility_id |
| `stay_reference` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | stay_reference |
| `stay_reference_issuer` | `text` | O/C / none | Required with stay_reference. | stay_reference_issuer |
| `stay_state_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | stay_state_code |
| `stay_state_code_version_id` | `uuid` | R / none | Version of stay_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `actual_departed_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | actual_departed_at |
| `source_stay_note` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_stay_note |

### Relationships and foreign keys

- `clinical_inpatient_stays_fk_1`: (subject_basis_code_version_id, subject_basis_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned subject_basis code.
- `clinical_inpatient_stays_fk_2`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `clinical_inpatient_stays_fk_3`: (event_time_kind_code_version_id, event_time_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned event_time_kind code.
- `clinical_inpatient_stays_fk_4`: (stay_state_code_version_id, stay_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned stay_state code.
- `clinical_inpatient_stays_fk_5`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_6`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_7`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_8`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_9`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_10`: (data_space_id, subject_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_11`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_12`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_inpatient_stays_fk_13`: (data_space_id, admitting_facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `clinical_inpatient_stays_ck_1` (primary key): id.
- `clinical_inpatient_stays_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `clinical_inpatient_stays_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `clinical_inpatient_stays_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `clinical_inpatient_stays_ck_5` (check): (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL).
- `clinical_inpatient_stays_ck_6` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `clinical_inpatient_stays_ck_7` (check): (event_time_kind_code IS NULL) = (event_time_kind_code_version_id IS NULL).
- `clinical_inpatient_stays_ck_8` (check): (stay_state_code IS NULL) = (stay_state_code_version_id IS NULL).
- `clinical_inpatient_stays_ck_9` (check): btrim(public_id) <> empty string.
- `clinical_inpatient_stays_ck_10` (check): btrim(subject_basis_code) <> empty string.
- `clinical_inpatient_stays_ck_11` (check): btrim(record_origin_code) <> empty string.
- `clinical_inpatient_stays_ck_12` (check): btrim(event_time_kind_code) <> empty string.
- `clinical_inpatient_stays_ck_13` (check): btrim(stay_state_code) <> empty string.
- `clinical_inpatient_stays_ck_14` (check): event_ended_at IS NULL OR event_started_at IS NULL OR event_ended_at >= event_started_at.
- `clinical_inpatient_stays_ck_15` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `clinical_inpatient_stays_ck_16` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `clinical_inpatient_stays_ck_17` (check): event_started_at IS NULL OR isfinite(event_started_at); unknown/open uses null, not infinity.
- `clinical_inpatient_stays_ck_18` (check): event_ended_at IS NULL OR isfinite(event_ended_at); unknown/open uses null, not infinity.
- `clinical_inpatient_stays_ck_19` (check): event_local_date IS NULL OR isfinite(event_local_date); unknown/open uses null, not infinity.
- `clinical_inpatient_stays_ck_20` (check): actual_departed_at IS NULL OR isfinite(actual_departed_at); unknown/open uses null, not infinity.
- `clinical-inpatient_stays-guard-1`: VOC: subject_basis_code_version_id must resolve a code-set version whose set_key is subject_basis; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-inpatient_stays-guard-2`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-inpatient_stays-guard-3`: VOC: event_time_kind_code_version_id must resolve a code-set version whose set_key is event_time_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-inpatient_stays-guard-4`: VOC: stay_state_code_version_id must resolve a code-set version whose set_key is stay_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-inpatient_stays-conditional-1`: Required for basis local_linked; may be absent for source-only/unidentified context. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-2`: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-3`: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-4`: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-5`: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-6`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-7`: Required for instant/interval; do not invent an instant from a date-only record. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-8`: Required for date_only; no invented midnight or time-zone conversion. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-9`: Required for reported; no fabricated DOB/event timestamp. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-10`: Required for unknown; audit timestamps do not fill this gap. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-11`: Required for locally entered admission; external/unresolved source stay can retain issuer/source instead of a fabricated facility UUID. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-12`: Required with stay_reference. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-inpatient_stays-conditional-13`: Admission, occupancy, ward care, discharge summary and bed readiness retain their existing owners; this interface does not complete their dictionaries. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `clinical_inpatient_stays_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `clinical_inpatient_stays_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `clinical_inpatient_stays_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `clinical_inpatient_stays_ix_4`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `clinical_inpatient_stays_ix_5`: BTREE (data_space_id, subject_evidence_version_id) — referencing-side FK/guard lookup.
- `clinical_inpatient_stays_ix_6`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `clinical_inpatient_stays_ix_7`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `clinical_inpatient_stays_ix_8`: BTREE (data_space_id, admitting_facility_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="clinical-clinical_contacts"></a>

## `clinical.clinical_contacts`

A patient-specific actual consultation/care contact, not an appointment or entire course.

**Public kind:** `CON`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [clinical_contact](../../../domains/clinical-care/dictionary/clinical-context.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `primary_attendance_id` | `uuid` | O/C / none | FK scheduling.attendances.id; No additional requiredness condition; preserve actual source meaning. | primary_attendance_id |
| `primary_stay_id` | `uuid` | O/C / none | FK clinical.inpatient_stays.id; No additional requiredness condition; preserve actual source meaning. | primary_stay_id |
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No additional requiredness condition; preserve actual source meaning. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No additional requiredness condition; preserve actual source meaning. | site_id |
| `care_setting_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | care_setting_code |
| `care_setting_code_version_id` | `uuid` | R / none | Version of care_setting vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `contact_purpose` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | contact_purpose |
| `recorded_summary` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | recorded_summary |

### Relationships and foreign keys

- `clinical_clinical_contacts_fk_1`: (subject_basis_code_version_id, subject_basis_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned subject_basis code.
- `clinical_clinical_contacts_fk_2`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `clinical_clinical_contacts_fk_3`: (event_time_kind_code_version_id, event_time_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned event_time_kind code.
- `clinical_clinical_contacts_fk_4`: (care_setting_code_version_id, care_setting_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned care_setting code.
- `clinical_clinical_contacts_fk_5`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_6`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_7`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_8`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_9`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_10`: (data_space_id, subject_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_11`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_12`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_13`: (data_space_id, primary_attendance_id) → `scheduling.attendances` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_14`: (data_space_id, primary_stay_id) → `clinical.inpatient_stays` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_15`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_contacts_fk_16`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `clinical_clinical_contacts_ck_1` (primary key): id.
- `clinical_clinical_contacts_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `clinical_clinical_contacts_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `clinical_clinical_contacts_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `clinical_clinical_contacts_ck_5` (check): (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL).
- `clinical_clinical_contacts_ck_6` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `clinical_clinical_contacts_ck_7` (check): (event_time_kind_code IS NULL) = (event_time_kind_code_version_id IS NULL).
- `clinical_clinical_contacts_ck_8` (check): (care_setting_code IS NULL) = (care_setting_code_version_id IS NULL).
- `clinical_clinical_contacts_ck_9` (check): btrim(public_id) <> empty string.
- `clinical_clinical_contacts_ck_10` (check): btrim(subject_basis_code) <> empty string.
- `clinical_clinical_contacts_ck_11` (check): btrim(record_origin_code) <> empty string.
- `clinical_clinical_contacts_ck_12` (check): btrim(event_time_kind_code) <> empty string.
- `clinical_clinical_contacts_ck_13` (check): btrim(care_setting_code) <> empty string.
- `clinical_clinical_contacts_ck_14` (check): btrim(contact_purpose) <> empty string.
- `clinical_clinical_contacts_ck_15` (check): event_ended_at IS NULL OR event_started_at IS NULL OR event_ended_at >= event_started_at.
- `clinical_clinical_contacts_ck_16` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `clinical_clinical_contacts_ck_17` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `clinical_clinical_contacts_ck_18` (check): event_started_at IS NULL OR isfinite(event_started_at); unknown/open uses null, not infinity.
- `clinical_clinical_contacts_ck_19` (check): event_ended_at IS NULL OR isfinite(event_ended_at); unknown/open uses null, not infinity.
- `clinical_clinical_contacts_ck_20` (check): event_local_date IS NULL OR isfinite(event_local_date); unknown/open uses null, not infinity.
- `clinical-clinical_contacts-guard-1`: VOC: subject_basis_code_version_id must resolve a code-set version whose set_key is subject_basis; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-clinical_contacts-guard-2`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-clinical_contacts-guard-3`: VOC: event_time_kind_code_version_id must resolve a code-set version whose set_key is event_time_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-clinical_contacts-guard-4`: VOC: care_setting_code_version_id must resolve a code-set version whose set_key is care_setting; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-clinical_contacts-guard-5`: Primary attendance/stay, when supplied, concerns the same actual patient/data space and compatible facility/site. Neither is required for honest source-only care. Local live start requires actual eligible clinician participation and arrival when the chosen workflow asserts it.
- `clinical-clinical_contacts-conditional-1`: Required for basis local_linked; may be absent for source-only/unidentified context. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-2`: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-3`: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-4`: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-5`: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-6`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-7`: Required for instant/interval; do not invent an instant from a date-only record. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-8`: Required for date_only; no invented midnight or time-zone conversion. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-9`: Required for reported; no fabricated DOB/event timestamp. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-10`: Required for unknown; audit timestamps do not fill this gap. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_contacts-conditional-11`: No fabricated booking/contact/identity to anchor imported care. Participants, source evidence and actual clinical time remain separate. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `clinical_clinical_contacts_ix_1`: BTREE (data_space_id, patient_record_id, event_started_at, id) — bounded scoped operational read.
- `clinical_clinical_contacts_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `clinical_clinical_contacts_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `clinical_clinical_contacts_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `clinical_clinical_contacts_ix_5`: BTREE (data_space_id, subject_evidence_version_id) — referencing-side FK/guard lookup.
- `clinical_clinical_contacts_ix_6`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `clinical_clinical_contacts_ix_7`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `clinical_clinical_contacts_ix_8`: BTREE (data_space_id, primary_attendance_id) — referencing-side FK/guard lookup.
- `clinical_clinical_contacts_ix_9`: BTREE (data_space_id, primary_stay_id) — referencing-side FK/guard lookup.
- `clinical_clinical_contacts_ix_10`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `clinical_clinical_contacts_ix_11`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="clinical-clinical_participations"></a>

## `clinical.clinical_participations`

Actual source role of one contributor in a contact.

**Public kind:** `CPA`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [clinical_participation](../../../domains/clinical-care/dictionary/clinical-context.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `clinical_contact_id` | `uuid` | R / none | FK clinical.clinical_contacts.id; No additional requiredness condition; preserve actual source meaning. | clinical_contact_id |
| `person_id` | `uuid` | O/C / none | FK identity.persons.id; No additional requiredness condition; preserve actual source meaning. | person_id |
| `source_person_label` | `text` | O/C / none | Require person_id, source_person_label or explicit contributor_unknown_reason. | source_person_label |
| `contributor_unknown_reason` | `text` | O/C / none | Required when both person_id and source_person_label are absent; describes actual source uncertainty, not a fake named actor. | contributor_unknown_reason |
| `participation_role_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | participation_role_code |
| `participation_role_code_version_id` | `uuid` | R / none | Version of clinical_participation_role vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `participation_started_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | participation_started_at |
| `participation_ended_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | participation_ended_at |
| `actor_id` | `uuid` | O/C / none | FK iam.actors.id; Known local actor associated to this person; absent for outside historical contributors | physical refinement |
| `work_assignment_id` | `uuid` | O/C / none | FK organisation.work_assignments.id; Actual applicable local work assignment | physical refinement |
| `individual_clinical_scope_id` | `uuid` | O/C / none | FK iam.individual_clinical_scopes.id; Actual clinical scope used for local action | physical refinement |

### Relationships and foreign keys

- `clinical_clinical_participations_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `clinical_clinical_participations_fk_2`: (participation_role_code_version_id, participation_role_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned clinical_participation_role code.
- `clinical_clinical_participations_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_9`: (data_space_id, clinical_contact_id) → `clinical.clinical_contacts` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_10`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_11`: (actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_12`: (data_space_id, work_assignment_id) → `organisation.work_assignments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `clinical_clinical_participations_fk_13`: (data_space_id, individual_clinical_scope_id) → `iam.individual_clinical_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `clinical_clinical_participations_ck_1` (primary key): id.
- `clinical_clinical_participations_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `clinical_clinical_participations_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `clinical_clinical_participations_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `clinical_clinical_participations_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `clinical_clinical_participations_ck_6` (check): (participation_role_code IS NULL) = (participation_role_code_version_id IS NULL).
- `clinical_clinical_participations_ck_7` (check): btrim(public_id) <> empty string.
- `clinical_clinical_participations_ck_8` (check): btrim(record_origin_code) <> empty string.
- `clinical_clinical_participations_ck_9` (check): btrim(participation_role_code) <> empty string.
- `clinical_clinical_participations_ck_10` (check): participation_ended_at IS NULL OR participation_started_at IS NULL OR participation_ended_at >= participation_started_at.
- `clinical_clinical_participations_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `clinical_clinical_participations_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `clinical_clinical_participations_ck_13` (check): participation_started_at IS NULL OR isfinite(participation_started_at); unknown/open uses null, not infinity.
- `clinical_clinical_participations_ck_14` (check): participation_ended_at IS NULL OR isfinite(participation_ended_at); unknown/open uses null, not infinity.
- `clinical-clinical_participations-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-clinical_participations-guard-2`: VOC: participation_role_code_version_id must resolve a code-set version whose set_key is clinical_participation_role; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `clinical-clinical_participations-guard-3`: Current local consultation start requires actual clinician/person, eligible actor-person/work/clinical-scope paths and an accepted participation in the same transaction; outside history retains source labels/unknown reason without fake actors. This association never itself grants access.
- `clinical-clinical_participations-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_participations-conditional-2`: Require person_id, source_person_label or explicit contributor_unknown_reason. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_participations-conditional-3`: Required when both person_id and source_person_label are absent; describes actual source uncertainty, not a fake named actor. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `clinical-clinical_participations-conditional-4`: No inferred clinical authority, employment or access from this association. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `clinical_clinical_participations_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `clinical_clinical_participations_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `clinical_clinical_participations_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `clinical_clinical_participations_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `clinical_clinical_participations_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `clinical_clinical_participations_ix_6`: BTREE (data_space_id, clinical_contact_id) — referencing-side FK/guard lookup.
- `clinical_clinical_participations_ix_7`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.
- `clinical_clinical_participations_ix_8`: BTREE (actor_id) — referencing-side FK/guard lookup.
- `clinical_clinical_participations_ix_9`: BTREE (data_space_id, work_assignment_id) — referencing-side FK/guard lookup.
- `clinical_clinical_participations_ix_10`: BTREE (data_space_id, individual_clinical_scope_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
