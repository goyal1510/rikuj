# scheduling / calendar-and-requests tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="scheduling-service_sessions"></a>

## `scheduling.service_sessions`

Dated offered service availability, not a patient booking.

**Public kind:** `SES`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [service_session](../../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `facility_id` | `uuid` | R / none | FK organisation.facilities.id; No additional requiredness condition; preserve actual source meaning. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No additional requiredness condition; preserve actual source meaning. | site_id |
| `service_description` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | service_description |
| `scheduled_start_at` | `timestamptz(6)` | O/C / none | Use scheduled_local_date if only a date is known. | scheduled_start_at |
| `scheduled_end_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | scheduled_end_at |
| `scheduled_local_date` | `date` | O/C / none | Require exact start or date, not invented midnight. | scheduled_local_date |
| `availability_note` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | availability_note |

### Relationships and foreign keys

- `scheduling_service_sessions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `scheduling_service_sessions_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_service_sessions_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_service_sessions_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_service_sessions_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_service_sessions_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_service_sessions_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_service_sessions_fk_8`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_service_sessions_fk_9`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_service_sessions_ck_1` (primary key): id.
- `scheduling_service_sessions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_service_sessions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_service_sessions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_service_sessions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `scheduling_service_sessions_ck_6` (check): btrim(public_id) <> empty string.
- `scheduling_service_sessions_ck_7` (check): btrim(record_origin_code) <> empty string.
- `scheduling_service_sessions_ck_8` (check): btrim(service_description) <> empty string.
- `scheduling_service_sessions_ck_9` (check): scheduled_end_at IS NULL OR scheduled_start_at IS NULL OR scheduled_end_at >= scheduled_start_at.
- `scheduling_service_sessions_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_service_sessions_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling_service_sessions_ck_12` (check): scheduled_start_at IS NULL OR isfinite(scheduled_start_at); unknown/open uses null, not infinity.
- `scheduling_service_sessions_ck_13` (check): scheduled_end_at IS NULL OR isfinite(scheduled_end_at); unknown/open uses null, not infinity.
- `scheduling_service_sessions_ck_14` (check): scheduled_local_date IS NULL OR isfinite(scheduled_local_date); unknown/open uses null, not infinity.
- `scheduling-service_sessions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-service_sessions-guard-2`: Require scheduled_start_at OR actual scheduled_local_date; no fake midnight. Known scheduled_end_at >= start. Session/site/service link concerns same facility use and service period.
- `scheduling-service_sessions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-service_sessions-conditional-2`: Use scheduled_local_date if only a date is known. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-service_sessions-conditional-3`: Require exact start or date, not invented midnight. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_service_sessions_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_service_sessions_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_service_sessions_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `scheduling_service_sessions_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `scheduling_service_sessions_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_service_sessions_ix_6`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `scheduling_service_sessions_ix_7`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="scheduling-session_offer_links"></a>

## `scheduling.session_offer_links`

Optional exact association from existing service_session to a service offer.

**Public kind:** `SOL`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [session_offer_link](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `service_session_id` | `uuid` | R / none | FK scheduling.service_sessions.id; No extra condition; preserve actual source/uncertainty and record rule below. | service_session_id |
| `service_offer_id` | `uuid` | R / none | FK organisation.service_offers.id; No extra condition; preserve actual source/uncertainty and record rule below. | service_offer_id |
| `association_basis` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | association_basis |
| `intended_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | intended_scope_note |

### Relationships and foreign keys

- `scheduling_session_offer_links_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `scheduling_session_offer_links_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_session_offer_links_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_session_offer_links_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_session_offer_links_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_session_offer_links_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_session_offer_links_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_session_offer_links_fk_8`: (data_space_id, service_session_id) → `scheduling.service_sessions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_session_offer_links_fk_9`: (data_space_id, service_offer_id) → `organisation.service_offers` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_session_offer_links_ck_1` (primary key): id.
- `scheduling_session_offer_links_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_session_offer_links_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_session_offer_links_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_session_offer_links_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `scheduling_session_offer_links_ck_6` (check): btrim(public_id) <> empty string.
- `scheduling_session_offer_links_ck_7` (check): btrim(record_origin_code) <> empty string.
- `scheduling_session_offer_links_ck_8` (check): btrim(association_basis) <> empty string.
- `scheduling_session_offer_links_ck_9` (check): btrim(intended_scope_note) <> empty string.
- `scheduling_session_offer_links_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_session_offer_links_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling-session_offer_links-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-session_offer_links-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-session_offer_links-conditional-2`: No mandatory relink for partial external arrangement or generic availability; no duplicate service_session definition or silent addition to its fields. Appointment stays separate. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_session_offer_links_ix_1`: UNIQUE (data_space_id, service_session_id, service_offer_id) — business uniqueness.
- `scheduling_session_offer_links_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_session_offer_links_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_session_offer_links_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `scheduling_session_offer_links_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `scheduling_session_offer_links_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_session_offer_links_ix_7`: BTREE (data_space_id, service_offer_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="scheduling-appointment_requests"></a>

## `scheduling.appointment_requests`

Requested care before confirmed arrangement.

**Public kind:** `APQ`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [appointment_request](../../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `requested_facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No additional requiredness condition; preserve actual source meaning. | requested_facility_id |
| `requested_service` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | requested_service |
| `requested_person_id` | `uuid` | O/C / none | FK identity.persons.id; No additional requiredness condition; preserve actual source meaning. | requested_person_id |
| `requester_name` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | requester_name |
| `requester_person_id` | `uuid` | O/C / none | FK identity.persons.id; No additional requiredness condition; preserve actual source meaning. | requester_person_id |
| `request_channel_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | request_channel_code |
| `request_channel_code_version_id` | `uuid` | R / none | Version of request_channel vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `requested_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | requested_at |

### Relationships and foreign keys

- `scheduling_appointment_requests_fk_1`: (subject_basis_code_version_id, subject_basis_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned subject_basis code.
- `scheduling_appointment_requests_fk_2`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `scheduling_appointment_requests_fk_3`: (request_channel_code_version_id, request_channel_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned request_channel code.
- `scheduling_appointment_requests_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_8`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_9`: (data_space_id, subject_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_10`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_11`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_12`: (data_space_id, requested_facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_13`: (data_space_id, requested_person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_requests_fk_14`: (data_space_id, requester_person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_appointment_requests_ck_1` (primary key): id.
- `scheduling_appointment_requests_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_appointment_requests_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_appointment_requests_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_appointment_requests_ck_5` (check): (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL).
- `scheduling_appointment_requests_ck_6` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `scheduling_appointment_requests_ck_7` (check): (request_channel_code IS NULL) = (request_channel_code_version_id IS NULL).
- `scheduling_appointment_requests_ck_8` (check): btrim(public_id) <> empty string.
- `scheduling_appointment_requests_ck_9` (check): btrim(subject_basis_code) <> empty string.
- `scheduling_appointment_requests_ck_10` (check): btrim(record_origin_code) <> empty string.
- `scheduling_appointment_requests_ck_11` (check): btrim(requested_service) <> empty string.
- `scheduling_appointment_requests_ck_12` (check): btrim(request_channel_code) <> empty string.
- `scheduling_appointment_requests_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_appointment_requests_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling_appointment_requests_ck_15` (check): requested_at IS NULL OR isfinite(requested_at); unknown/open uses null, not infinity.
- `scheduling-appointment_requests-guard-1`: VOC: subject_basis_code_version_id must resolve a code-set version whose set_key is subject_basis; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointment_requests-guard-2`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointment_requests-guard-3`: VOC: request_channel_code_version_id must resolve a code-set version whose set_key is request_channel; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `scheduling-appointment_requests-conditional-1`: Required for basis local_linked; may be absent for source-only/unidentified context. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointment_requests-conditional-2`: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointment_requests-conditional-3`: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointment_requests-conditional-4`: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointment_requests-conditional-5`: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `scheduling-appointment_requests-conditional-6`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_appointment_requests_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_appointment_requests_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_appointment_requests_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `scheduling_appointment_requests_ix_4`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_requests_ix_5`: BTREE (data_space_id, subject_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_requests_ix_6`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_requests_ix_7`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_requests_ix_8`: BTREE (data_space_id, requested_facility_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_requests_ix_9`: BTREE (data_space_id, requested_person_id) — referencing-side FK/guard lookup.
- `scheduling_appointment_requests_ix_10`: BTREE (data_space_id, requester_person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="scheduling-appointment_date_preferences"></a>

## `scheduling.appointment_date_preferences`

Ranked requested dates without treating them as confirmed slots.

**Public kind:** `ADP`. **Scope:** business. **Creation group:** M30. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @appointment_date_preference; see [refinements](../../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `appointment_request_id` | `uuid` | R / none | FK scheduling.appointment_requests.id; Owning request | physical refinement |
| `preference_rank` | `integer` | R / none | Positive rank; 1 is the logical preferred_date | physical refinement |
| `preferred_date` | `date` | R / none | Actual requested civil date; no UTC midnight conversion | appointment_request.preferred_date |
| `preference_note` | `text` | O/C / none | Actual preference qualifiers | physical refinement |

### Relationships and foreign keys

- `scheduling_appointment_date_preferences_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_date_preferences_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_date_preferences_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_date_preferences_fk_4`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `scheduling_appointment_date_preferences_fk_5`: (data_space_id, appointment_request_id) → `scheduling.appointment_requests` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `scheduling_appointment_date_preferences_ck_1` (primary key): id.
- `scheduling_appointment_date_preferences_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `scheduling_appointment_date_preferences_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `scheduling_appointment_date_preferences_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `scheduling_appointment_date_preferences_ck_5` (check): btrim(public_id) <> empty string.
- `scheduling_appointment_date_preferences_ck_6` (check): preference_rank > 0.
- `scheduling_appointment_date_preferences_ck_7` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `scheduling_appointment_date_preferences_ck_8` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `scheduling_appointment_date_preferences_ck_9` (check): preferred_date IS NULL OR isfinite(preferred_date); unknown/open uses null, not infinity.
- `scheduling-appointment_date_preferences-guard-1`: Logical appointment_request.preferred_date maps to the rank-1 row; further ranked dates preserve the earlier multi-preference research. No duplicated writable scalar remains on the request.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `scheduling_appointment_date_preferences_ix_1`: UNIQUE (data_space_id, appointment_request_id, preference_rank) — business uniqueness.
- `scheduling_appointment_date_preferences_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `scheduling_appointment_date_preferences_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `scheduling_appointment_date_preferences_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
