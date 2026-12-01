# organisation / workforce tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="organisation-work_engagements"></a>

## `organisation.work_engagements`

A particular local person work arrangement, separate from deployment and account.

**Public kind:** `WEN`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [work_engagement](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `person_id` | `uuid` | R / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | person_id |
| `engagement_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | engagement_kind_code |
| `engagement_kind_code_version_id` | `uuid` | R / none | Version of engagement_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `engagement_reference` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | engagement_reference |
| `designation_text` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | designation_text |
| `appointed_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | appointed_on |
| `joined_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | joined_on |
| `ends_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | ends_on |
| `source_period_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_period_note |

### Relationships and foreign keys

- `organisation_work_engagements_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_work_engagements_fk_2`: (engagement_kind_code_version_id, engagement_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned engagement_kind code.
- `organisation_work_engagements_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_engagements_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_engagements_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_engagements_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_engagements_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_engagements_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_engagements_fk_9`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_work_engagements_ck_1` (primary key): id.
- `organisation_work_engagements_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_work_engagements_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_work_engagements_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_work_engagements_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_work_engagements_ck_6` (check): (engagement_kind_code IS NULL) = (engagement_kind_code_version_id IS NULL).
- `organisation_work_engagements_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_work_engagements_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_work_engagements_ck_9` (check): btrim(engagement_kind_code) <> empty string.
- `organisation_work_engagements_ck_10` (check): ends_on IS NULL OR joined_on IS NULL OR ends_on >= joined_on.
- `organisation_work_engagements_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_work_engagements_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_work_engagements_ck_13` (check): appointed_on IS NULL OR isfinite(appointed_on); unknown/open uses null, not infinity.
- `organisation_work_engagements_ck_14` (check): joined_on IS NULL OR isfinite(joined_on); unknown/open uses null, not infinity.
- `organisation_work_engagements_ck_15` (check): ends_on IS NULL OR isfinite(ends_on); unknown/open uses null, not infinity.
- `organisation-work_engagements-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-work_engagements-guard-2`: VOC: engagement_kind_code_version_id must resolve a code-set version whose set_key is engagement_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-work_engagements-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-work_engagements-conditional-2`: An actual local work relationship uses a known person; unidentified historical source remains sourced evidence, not fake staff. Appointment, joining and return-from-leave differ. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_work_engagements_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_work_engagements_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_work_engagements_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_work_engagements_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_work_engagements_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_work_engagements_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-engagement_party_roles"></a>

## `organisation.engagement_party_roles`

Separate employer/agency/host/contracting-party roles within an engagement.

**Public kind:** `EPR`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [engagement_party_role](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `work_engagement_id` | `uuid` | R / none | FK organisation.work_engagements.id; No extra condition; preserve actual source/uncertainty and record rule below. | work_engagement_id |
| `party_id` | `uuid` | R / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | party_id |
| `party_role_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | party_role_code |
| `party_role_code_version_id` | `uuid` | R / none | Version of engagement_party_role vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `role_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | role_scope_note |

### Relationships and foreign keys

- `organisation_engagement_party_roles_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_engagement_party_roles_fk_2`: (party_role_code_version_id, party_role_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned engagement_party_role code.
- `organisation_engagement_party_roles_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_engagement_party_roles_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_engagement_party_roles_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_engagement_party_roles_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_engagement_party_roles_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_engagement_party_roles_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_engagement_party_roles_fk_9`: (data_space_id, work_engagement_id) → `organisation.work_engagements` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_engagement_party_roles_fk_10`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_engagement_party_roles_ck_1` (primary key): id.
- `organisation_engagement_party_roles_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_engagement_party_roles_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_engagement_party_roles_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_engagement_party_roles_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_engagement_party_roles_ck_6` (check): (party_role_code IS NULL) = (party_role_code_version_id IS NULL).
- `organisation_engagement_party_roles_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_engagement_party_roles_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_engagement_party_roles_ck_9` (check): btrim(party_role_code) <> empty string.
- `organisation_engagement_party_roles_ck_10` (check): btrim(role_scope_note) <> empty string.
- `organisation_engagement_party_roles_ck_11` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_engagement_party_roles_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_engagement_party_roles_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_engagement_party_roles_ck_14` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_engagement_party_roles_ck_15` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-engagement_party_roles-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-engagement_party_roles-guard-2`: VOC: party_role_code_version_id must resolve a code-set version whose set_key is engagement_party_role; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-engagement_party_roles-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-engagement_party_roles-conditional-2`: No assumed single employer=facility. This link gives no payroll, clinical or application access. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_engagement_party_roles_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_engagement_party_roles_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_engagement_party_roles_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_engagement_party_roles_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_engagement_party_roles_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_engagement_party_roles_ix_6`: BTREE (data_space_id, work_engagement_id) — referencing-side FK/guard lookup.
- `organisation_engagement_party_roles_ix_7`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-work_assignments"></a>

## `organisation.work_assignments`

A person assigned to work at a stated site/team/service and period.

**Public kind:** `WAS`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [work_assignment](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `person_id` | `uuid` | R / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | person_id |
| `work_engagement_id` | `uuid` | O/C / none | FK organisation.work_engagements.id; No extra condition; preserve actual source/uncertainty and record rule below. | work_engagement_id |
| `facility_id` | `uuid` | R / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `department_id` | `uuid` | O/C / none | FK organisation.departments.id; No extra condition; preserve actual source/uncertainty and record rule below. | department_id |
| `service_offer_id` | `uuid` | O/C / none | FK organisation.service_offers.id; No extra condition; preserve actual source/uncertainty and record rule below. | service_offer_id |
| `assignment_role_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | assignment_role_code |
| `assignment_role_code_version_id` | `uuid` | R / none | Version of work_assignment_role vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `assignment_limits` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | assignment_limits |
| `individual_clinical_scope_id` | `uuid` | O/C / none | FK iam.individual_clinical_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | individual_clinical_scope_id |

### Relationships and foreign keys

- `organisation_work_assignments_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_work_assignments_fk_2`: (assignment_role_code_version_id, assignment_role_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned work_assignment_role code.
- `organisation_work_assignments_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_9`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_10`: (data_space_id, work_engagement_id) → `organisation.work_engagements` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_11`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_12`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_13`: (data_space_id, department_id) → `organisation.departments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_14`: (data_space_id, service_offer_id) → `organisation.service_offers` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_work_assignments_fk_15`: (data_space_id, individual_clinical_scope_id) → `iam.individual_clinical_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_work_assignments_ck_1` (primary key): id.
- `organisation_work_assignments_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_work_assignments_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_work_assignments_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_work_assignments_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_work_assignments_ck_6` (check): (assignment_role_code IS NULL) = (assignment_role_code_version_id IS NULL).
- `organisation_work_assignments_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_work_assignments_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_work_assignments_ck_9` (check): btrim(assignment_role_code) <> empty string.
- `organisation_work_assignments_ck_10` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_work_assignments_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_work_assignments_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_work_assignments_ck_13` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_work_assignments_ck_14` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-work_assignments-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-work_assignments-guard-2`: VOC: assignment_role_code_version_id must resolve a code-set version whose set_key is work_assignment_role; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-work_assignments-guard-3`: Person equals linked engagement person where engagement supplied; at least one meaningful facility/site/department/service context and applicable dates. Clinical-scope association must concern the same person and compatible scope.
- `organisation-work_assignments-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-work_assignments-conditional-2`: At least a meaningful facility/function scope; supplied site/team/service must be compatible. Same person can have several assignments; ending one need not end another, engagement or credential. Roster is not patient-care acceptance. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_work_assignments_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_work_assignments_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_work_assignments_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_work_assignments_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_7`: BTREE (data_space_id, work_engagement_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_8`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_9`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_10`: BTREE (data_space_id, department_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_11`: BTREE (data_space_id, service_offer_id) — referencing-side FK/guard lookup.
- `organisation_work_assignments_ix_12`: BTREE (data_space_id, individual_clinical_scope_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-professional_credentials"></a>

## `organisation.professional_credentials`

Qualification or professional-register evidence about a local person.

**Public kind:** `PCR`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [professional_credential](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `person_id` | `uuid` | R / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | person_id |
| `credential_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | credential_kind_code |
| `credential_kind_code_version_id` | `uuid` | R / none | Version of credential_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `credential_title` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | credential_title |
| `issuing_body_label` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | issuing_body_label |
| `credential_reference` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | credential_reference |
| `qualification_year_text` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | qualification_year_text |
| `issued_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | issued_on |
| `valid_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | valid_until_on |
| `source_status_text` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_status_text |

### Relationships and foreign keys

- `organisation_professional_credentials_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_professional_credentials_fk_2`: (credential_kind_code_version_id, credential_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned credential_kind code.
- `organisation_professional_credentials_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_professional_credentials_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_professional_credentials_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_professional_credentials_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_professional_credentials_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_professional_credentials_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_professional_credentials_fk_9`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_professional_credentials_ck_1` (primary key): id.
- `organisation_professional_credentials_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_professional_credentials_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_professional_credentials_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_professional_credentials_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_professional_credentials_ck_6` (check): (credential_kind_code IS NULL) = (credential_kind_code_version_id IS NULL).
- `organisation_professional_credentials_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_professional_credentials_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_professional_credentials_ck_9` (check): btrim(credential_kind_code) <> empty string.
- `organisation_professional_credentials_ck_10` (check): btrim(credential_title) <> empty string.
- `organisation_professional_credentials_ck_11` (check): valid_until_on IS NULL OR issued_on IS NULL OR valid_until_on >= issued_on.
- `organisation_professional_credentials_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_professional_credentials_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_professional_credentials_ck_14` (check): issued_on IS NULL OR isfinite(issued_on); unknown/open uses null, not infinity.
- `organisation_professional_credentials_ck_15` (check): valid_until_on IS NULL OR isfinite(valid_until_on); unknown/open uses null, not infinity.
- `organisation-professional_credentials-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-professional_credentials-guard-2`: VOC: credential_kind_code_version_id must resolve a code-set version whose set_key is credential_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-professional_credentials-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-professional_credentials-conditional-2`: Conditional to profession; not all staff need a council number. Evidence does not itself grant practice scope, employment or login; source currentness preserved. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_professional_credentials_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_professional_credentials_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_professional_credentials_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_professional_credentials_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_professional_credentials_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_professional_credentials_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-credential_checks"></a>

## `organisation.credential_checks`

Actual verification event or preserved source check, not the credential itself.

**Public kind:** `CCK`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [credential_check](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `professional_credential_id` | `uuid` | R / none | FK organisation.professional_credentials.id; No extra condition; preserve actual source/uncertainty and record rule below. | professional_credential_id |
| `check_origin_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | check_origin_code |
| `check_origin_code_version_id` | `uuid` | R / none | Version of verification_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `check_result_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | check_result_code |
| `check_result_code_version_id` | `uuid` | R / none | Version of credential_check_result vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `checked_at` | `timestamptz(6)` | O/C / none | Known for claimed completed local check; preserve partial outside timing in source_check_note. | checked_at |
| `checker_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Required for completed local check; never fabricate outside verifier actor. | checker_actor_id |
| `source_checker_label` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_checker_label |
| `check_method_source` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | check_method_source |
| `source_check_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_check_note |

### Relationships and foreign keys

- `organisation_credential_checks_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_credential_checks_fk_2`: (check_origin_code_version_id, check_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned verification_origin code.
- `organisation_credential_checks_fk_3`: (check_result_code_version_id, check_result_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned credential_check_result code.
- `organisation_credential_checks_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_credential_checks_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_credential_checks_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_credential_checks_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_credential_checks_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_credential_checks_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_credential_checks_fk_10`: (data_space_id, professional_credential_id) → `organisation.professional_credentials` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_credential_checks_fk_11`: (checker_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_credential_checks_ck_1` (primary key): id.
- `organisation_credential_checks_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_credential_checks_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_credential_checks_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_credential_checks_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_credential_checks_ck_6` (check): (check_origin_code IS NULL) = (check_origin_code_version_id IS NULL).
- `organisation_credential_checks_ck_7` (check): (check_result_code IS NULL) = (check_result_code_version_id IS NULL).
- `organisation_credential_checks_ck_8` (check): btrim(public_id) <> empty string.
- `organisation_credential_checks_ck_9` (check): btrim(record_origin_code) <> empty string.
- `organisation_credential_checks_ck_10` (check): btrim(check_origin_code) <> empty string.
- `organisation_credential_checks_ck_11` (check): btrim(check_result_code) <> empty string.
- `organisation_credential_checks_ck_12` (check): btrim(check_method_source) <> empty string.
- `organisation_credential_checks_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_credential_checks_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_credential_checks_ck_15` (check): checked_at IS NULL OR isfinite(checked_at); unknown/open uses null, not infinity.
- `organisation-credential_checks-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-credential_checks-guard-2`: VOC: check_origin_code_version_id must resolve a code-set version whose set_key is verification_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-credential_checks-guard-3`: VOC: check_result_code_version_id must resolve a code-set version whose set_key is credential_check_result; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-credential_checks-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-credential_checks-conditional-2`: Known for claimed completed local check; preserve partial outside timing in source_check_note. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-credential_checks-conditional-3`: Required for completed local check; never fabricate outside verifier actor. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-credential_checks-conditional-4`: No inference of current validity from an old check. Verification and local grant separate; actual actor and audit writer distinct. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_credential_checks_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_credential_checks_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_credential_checks_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_credential_checks_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_credential_checks_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_credential_checks_ix_6`: BTREE (data_space_id, professional_credential_id) — referencing-side FK/guard lookup.
- `organisation_credential_checks_ix_7`: BTREE (checker_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
