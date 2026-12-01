# patient tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../common-and-types.md); the full expanded column list is in [specification.json](../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="patient-patient_records"></a>

## `patient.patient_records`

A particular issuer-local patient registration and recorded particulars.

**Public kind:** `PAT`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [patient_record](../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `issuing_facility_id` | `uuid` | R / none | FK organisation.facilities.id; No additional requiredness condition; preserve actual source meaning. | issuing_facility_id |
| `person_id` | `uuid` | O/C / none | FK identity.persons.id; Optional: do not require a global person for provisional care. | person_id |
| `identity_state_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | identity_state_code |
| `identity_state_code_version_id` | `uuid` | R / none | Version of identity_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `local_reference` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | local_reference |
| `reference_kind` | `text` | O/C / none | Required with local_reference; UHID/IP/CR are not interchangeable. | reference_kind |
| `recorded_name` | `text` | O/C / none | Required if known; otherwise identity_description. | recorded_name |
| `identity_description` | `text` | O/C / none | Required when no recorded name known. | identity_description |
| `date_of_birth` | `date` | O/C / none | No additional requiredness condition; preserve actual source meaning. | date_of_birth |
| `reported_age_value` | `numeric` | O/C / none | No additional requiredness condition; preserve actual source meaning. | reported_age_value |
| `reported_age_unit_code` | `text` | O/C / none | Required with reported_age_value. | reported_age_unit_code |
| `reported_age_unit_code_version_id` | `uuid` | O/C / none | Version of age_unit vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `age_as_of_date` | `date` | O/C / none | With reported_age_value require this date or age_source_text explicitly retaining the missing/uncertain age-reference date. If no age/value/statement is supplied, age fields can all be null. | age_as_of_date |
| `age_source_text` | `text` | O/C / none | Required only when a reported age value exists but age_as_of_date is absent, or to retain an actual supplied age statement. No age supplied means this field is optional/null; do not fabricate age content. | age_source_text |
| `current_revision_id` | `uuid` | R / none | FK patient.registration_revisions.id; Exact same-registration snapshot of current tuple | physical refinement |

### Relationships and foreign keys

- `patient_patient_records_fk_1`: (identity_state_code_version_id, identity_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned identity_state code.
- `patient_patient_records_fk_2`: (reported_age_unit_code_version_id, reported_age_unit_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned age_unit code.
- `patient_patient_records_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_records_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_records_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_records_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_records_fk_7`: (data_space_id, issuing_facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_records_fk_8`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_records_fk_9`: (data_space_id, id, current_revision_id) → `patient.registration_revisions` (data_space_id, patient_record_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. current snapshot belongs to this registration; deferred equality guard.

### Constraints and guarded conditions

- `patient_patient_records_ck_1` (primary key): id.
- `patient_patient_records_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `patient_patient_records_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `patient_patient_records_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `patient_patient_records_ck_5` (check): (identity_state_code IS NULL) = (identity_state_code_version_id IS NULL).
- `patient_patient_records_ck_6` (check): (reported_age_unit_code IS NULL) = (reported_age_unit_code_version_id IS NULL).
- `patient_patient_records_ck_7` (check): btrim(public_id) <> empty string.
- `patient_patient_records_ck_8` (check): btrim(identity_state_code) <> empty string.
- `patient_patient_records_ck_9` (check): reported_age_value IS NULL OR reported_age_value >= 0; no invented medical upper-age threshold.
- `patient_patient_records_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `patient_patient_records_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `patient_patient_records_ck_12` (check): date_of_birth IS NULL OR isfinite(date_of_birth); unknown/open uses null, not infinity.
- `patient_patient_records_ck_13` (check): reported_age_value IS NULL OR value is finite (exclude NaN and +/-Infinity).
- `patient_patient_records_ck_14` (check): age_as_of_date IS NULL OR isfinite(age_as_of_date); unknown/open uses null, not infinity.
- `patient-patient_records-guard-1`: VOC: identity_state_code_version_id must resolve a code-set version whose set_key is identity_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `patient-patient_records-guard-2`: VOC: reported_age_unit_code_version_id must resolve a code-set version whose set_key is age_unit; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `patient-patient_records-guard-3`: Known recorded_name OR meaningful identity_description; no compulsory DOB, national ID, person or portal account. Supplied reported_age_value requires unit and age_as_of_date OR actual age_source_text; no supplied age means no invented age context.
- `patient-patient_records-guard-4`: Issuer facility is immutable after initial capture. local_reference/ref_kind is a source identifier, not public_id. Initial local-reference uniqueness is exact case-sensitive (data_space, issuing_facility, reference_kind, local_reference) when all supplied; no name/phone/DOB uniqueness.
- `patient-patient_records-guard-5`: Creating registration also creates its authority/intake site binding in the same transaction, before any appointment. Two-site complete resources need both compatible grant paths.
- `patient-patient_records-conditional-1`: Required with local_reference; UHID/IP/CR are not interchangeable. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_records-conditional-2`: Required if known; otherwise identity_description. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_records-conditional-3`: Required when no recorded name known. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_records-conditional-4`: Required with reported_age_value. Required conditional code/version presence is checked with the row/domain constraint guard, not only code existence.
- `patient-patient_records-conditional-5`: With reported_age_value require this date or age_source_text explicitly retaining the missing/uncertain age-reference date. If no age/value/statement is supplied, age fields can all be null. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_records-conditional-6`: Required only when a reported age value exists but age_as_of_date is absent, or to retain an actual supplied age statement. No age supplied means this field is optional/null; do not fabricate age content. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_records-conditional-7`: Patient particulars are source-specific observations, not automatic overwrites of person. Local-reference uniqueness/registration scope is a migration-blocking open decision. A supplied reported_age_value needs its unit and either actual age_as_of_date or original age_source_text explaining missing reference date. With no supplied age value or statement, all reported-age fields may be null. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `patient_patient_records_ix_1`: UNIQUE (data_space_id, issuing_facility_id, reference_kind, local_reference) WHERE local_reference IS NOT NULL AND reference_kind IS NOT NULL — business uniqueness.
- `patient_patient_records_ix_2`: BTREE (data_space_id, issuing_facility_id, created_at, id) — bounded scoped operational read.
- `patient_patient_records_ix_3`: BTREE (data_space_id, lower(recorded_name) text_pattern_ops) WHERE recorded_name IS NOT NULL — authorised name-prefix search; no trigram extension assumed.
- `patient_patient_records_ix_4`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `patient_patient_records_ix_5`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `patient_patient_records_ix_6`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `patient_patient_records_ix_7`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="patient-patient_related_persons"></a>

## `patient.patient_related_persons`

Purpose-specific patient/booker/helper/emergency/financial association, not an authority grant.

**Public kind:** `PRE`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [patient_related_person](../../../domains/patient-access/contact-and-identifier-dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `patient_record_id` | `uuid` | R / none | FK patient.patient_records.id; No extra condition; preserve actual source/uncertainty and record rule below. | patient_record_id |
| `related_person_id` | `uuid` | O/C / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | related_person_id |
| `source_person_label` | `text` | O/C / none | Required if no related_person_id; no fake person. | source_person_label |
| `relationship_purpose_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | relationship_purpose_code |
| `relationship_purpose_code_version_id` | `uuid` | R / none | Version of patient_relationship_purpose vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `stated_relationship` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | stated_relationship |
| `contact_use_id` | `uuid` | O/C / none | FK identity.contact_uses.id; No extra condition; preserve actual source/uncertainty and record rule below. | contact_use_id |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `association_limits` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | association_limits |

### Relationships and foreign keys

- `patient_patient_related_persons_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `patient_patient_related_persons_fk_2`: (relationship_purpose_code_version_id, relationship_purpose_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned patient_relationship_purpose code.
- `patient_patient_related_persons_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_9`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_10`: (data_space_id, related_person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_related_persons_fk_11`: (data_space_id, contact_use_id) → `identity.contact_uses` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `patient_patient_related_persons_ck_1` (primary key): id.
- `patient_patient_related_persons_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `patient_patient_related_persons_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `patient_patient_related_persons_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `patient_patient_related_persons_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `patient_patient_related_persons_ck_6` (check): (relationship_purpose_code IS NULL) = (relationship_purpose_code_version_id IS NULL).
- `patient_patient_related_persons_ck_7` (check): btrim(public_id) <> empty string.
- `patient_patient_related_persons_ck_8` (check): btrim(record_origin_code) <> empty string.
- `patient_patient_related_persons_ck_9` (check): btrim(relationship_purpose_code) <> empty string.
- `patient_patient_related_persons_ck_10` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `patient_patient_related_persons_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `patient_patient_related_persons_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `patient_patient_related_persons_ck_13` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `patient_patient_related_persons_ck_14` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `patient-patient_related_persons-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `patient-patient_related_persons-guard-2`: VOC: relationship_purpose_code_version_id must resolve a code-set version whose set_key is patient_relationship_purpose; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `patient-patient_related_persons-guard-3`: Known related_person OR meaningful source_person_label; stated guardian/emergency/payer/booker is purpose-specific, not accepted legal/disclosure authority.
- `patient-patient_related_persons-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_related_persons-conditional-2`: Required if no related_person_id; no fake person. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_related_persons-conditional-3`: Named guarantor/guardian/emergency contact/booker/payer need not be same person. Representation, financial obligation and clinical consent are separate evidence/decisions. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `patient_patient_related_persons_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `patient_patient_related_persons_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `patient_patient_related_persons_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `patient_patient_related_persons_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `patient_patient_related_persons_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `patient_patient_related_persons_ix_6`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `patient_patient_related_persons_ix_7`: BTREE (data_space_id, related_person_id) — referencing-side FK/guard lookup.
- `patient_patient_related_persons_ix_8`: BTREE (data_space_id, contact_use_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="patient-patient_particulars"></a>

## `patient.patient_particulars`

Optional additional source-labelled particulars within a local registration, not a second patient master.

**Public kind:** `PPA`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [patient_particulars](../../../domains/patient-access/contact-and-identifier-dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `patient_record_id` | `uuid` | R / none | FK patient.patient_records.id; No extra condition; preserve actual source/uncertainty and record rule below. | patient_record_id |
| `preferred_name` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | preferred_name |
| `source_sex_text` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_sex_text |
| `source_gender_text` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_gender_text |
| `preferred_language_text` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | preferred_language_text |
| `communication_assistance_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | communication_assistance_note |
| `recorded_as_of_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | recorded_as_of_on |
| `supersedes_particulars_id` | `uuid` | O/C / none | FK patient.patient_particulars.id; No extra condition; preserve actual source/uncertainty and record rule below. | supersedes_particulars_id |

### Relationships and foreign keys

- `patient_patient_particulars_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `patient_patient_particulars_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_particulars_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_particulars_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_particulars_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_particulars_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_particulars_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_particulars_fk_8`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_patient_particulars_fk_9`: (data_space_id, supersedes_particulars_id) → `patient.patient_particulars` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `patient_patient_particulars_ck_1` (primary key): id.
- `patient_patient_particulars_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `patient_patient_particulars_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `patient_patient_particulars_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `patient_patient_particulars_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `patient_patient_particulars_ck_6` (check): btrim(public_id) <> empty string.
- `patient_patient_particulars_ck_7` (check): btrim(record_origin_code) <> empty string.
- `patient_patient_particulars_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `patient_patient_particulars_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `patient_patient_particulars_ck_10` (check): recorded_as_of_on IS NULL OR isfinite(recorded_as_of_on); unknown/open uses null, not infinity.
- `patient-patient_particulars-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `patient-patient_particulars-guard-2`: Supersedes belongs to same patient and data space, no self/cycle; recorded_as_of is not audit/source verification. No merging sex/gender labels.
- `patient-patient_particulars-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `patient-patient_particulars-conditional-2`: At least one meaningful supplied particular or limitation; no default male, forced binary, inferred sex/gender conversion or clinical impairment diagnosis. DOB/age/name source fields remain existing person/patient_record, not duplicated here. Supersedes link must concern the same local patient and be directed/acyclic; original source and older particulars retained. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `patient_patient_particulars_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `patient_patient_particulars_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `patient_patient_particulars_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `patient_patient_particulars_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `patient_patient_particulars_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `patient_patient_particulars_ix_6`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `patient_patient_particulars_ix_7`: BTREE (data_space_id, supersedes_particulars_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="patient-registration_revisions"></a>

## `patient.registration_revisions`

Immutable typed current/historical snapshot of local registration particulars, not an independent patient.

**Public kind:** `PRV`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Physical refinement:** @registration_revision; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `patient_record_id` | `uuid` | R / none | FK patient.patient_records.id; Owning local registration | physical refinement |
| `revision_number` | `bigint` | R / none | Matches parent current row version for each actual change | physical refinement |
| `supersedes_revision_id` | `uuid` | O/C / none | FK patient.registration_revisions.id; Prior revision of same registration | physical refinement |
| `change_reason` | `text` | R / none | Registration capture/correction source; not a clinical addendum | physical refinement |
| `issuing_facility_id` | `uuid` | R / none | FK organisation.facilities.id; No additional requiredness condition; preserve actual source meaning. | patient_record.issuing_facility_id |
| `person_id` | `uuid` | O/C / none | FK identity.persons.id; Optional: do not require a global person for provisional care. | patient_record.person_id |
| `identity_state_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | patient_record.identity_state_code |
| `identity_state_code_version_id` | `uuid` | R / none | Version of identity_state vocabulary; paired nullability, published or pinned valid historic version | derived immutable code-version snapshot |
| `local_reference` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | patient_record.local_reference |
| `reference_kind` | `text` | O/C / none | Required with local_reference; UHID/IP/CR are not interchangeable. | patient_record.reference_kind |
| `recorded_name` | `text` | O/C / none | Required if known; otherwise identity_description. | patient_record.recorded_name |
| `identity_description` | `text` | O/C / none | Required when no recorded name known. | patient_record.identity_description |
| `date_of_birth` | `date` | O/C / none | No additional requiredness condition; preserve actual source meaning. | patient_record.date_of_birth |
| `reported_age_value` | `numeric` | O/C / none | No additional requiredness condition; preserve actual source meaning. | patient_record.reported_age_value |
| `reported_age_unit_code` | `text` | O/C / none | Required with reported_age_value. | patient_record.reported_age_unit_code |
| `reported_age_unit_code_version_id` | `uuid` | O/C / none | Version of age_unit vocabulary; paired nullability, published or pinned valid historic version | derived immutable code-version snapshot |
| `age_as_of_date` | `date` | O/C / none | With reported_age_value require this date or age_source_text explicitly retaining the missing/uncertain age-reference date. If no age/value/statement is supplied, age fields can all be null. | patient_record.age_as_of_date |
| `age_source_text` | `text` | O/C / none | Required only when a reported age value exists but age_as_of_date is absent, or to retain an actual supplied age statement. No age supplied means this field is optional/null; do not fabricate age content. | patient_record.age_source_text |

### Relationships and foreign keys

- `patient_registration_revisions_fk_1`: (identity_state_code_version_id, identity_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. revision vocabulary identity_state.
- `patient_registration_revisions_fk_2`: (reported_age_unit_code_version_id, reported_age_unit_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. revision vocabulary age_unit.
- `patient_registration_revisions_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_registration_revisions_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_registration_revisions_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_registration_revisions_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_registration_revisions_fk_7`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_registration_revisions_fk_8`: (data_space_id, supersedes_revision_id) → `patient.registration_revisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_registration_revisions_fk_9`: (data_space_id, issuing_facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `patient_registration_revisions_fk_10`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `patient_registration_revisions_ck_1` (primary key): id.
- `patient_registration_revisions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `patient_registration_revisions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `patient_registration_revisions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `patient_registration_revisions_ck_5` (check): btrim(public_id) <> empty string.
- `patient_registration_revisions_ck_6` (check): btrim(change_reason) <> empty string.
- `patient_registration_revisions_ck_7` (check): btrim(identity_state_code) <> empty string.
- `patient_registration_revisions_ck_8` (check): revision_number > 0.
- `patient_registration_revisions_ck_9` (check): reported_age_value IS NULL OR reported_age_value >= 0; no invented medical upper-age threshold.
- `patient_registration_revisions_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `patient_registration_revisions_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `patient_registration_revisions_ck_12` (check): date_of_birth IS NULL OR isfinite(date_of_birth); unknown/open uses null, not infinity.
- `patient_registration_revisions_ck_13` (check): reported_age_value IS NULL OR value is finite (exclude NaN and +/-Infinity).
- `patient_registration_revisions_ck_14` (check): age_as_of_date IS NULL OR isfinite(age_as_of_date); unknown/open uses null, not infinity.
- `patient-registration_revisions-guard-1`: The parent is the canonical current projection; only the protected command writes an identical new snapshot alongside any actual parent change. Deferred parent/current_revision FK and full tuple equality reject drift or direct unversioned updates. No-op creates no revision.
- `patient-registration_revisions-guard-2`: Never edit an old snapshot. Snapshot creation is current audit activity; prior source/clinical event time is not replaced.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `patient_registration_revisions_ix_1`: UNIQUE (data_space_id, patient_record_id, revision_number) — business uniqueness.
- `patient_registration_revisions_ix_2`: UNIQUE (data_space_id, patient_record_id, id) — business uniqueness.
- `patient_registration_revisions_ix_3`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `patient_registration_revisions_ix_4`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `patient_registration_revisions_ix_5`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `patient_registration_revisions_ix_6`: BTREE (data_space_id, supersedes_revision_id) — referencing-side FK/guard lookup.
- `patient_registration_revisions_ix_7`: BTREE (data_space_id, issuing_facility_id) — referencing-side FK/guard lookup.
- `patient_registration_revisions_ix_8`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
