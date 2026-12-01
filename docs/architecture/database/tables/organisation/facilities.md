# organisation / facilities tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="organisation-facilities"></a>

## `organisation.facilities`

Named clinic/hospital/lab/pharmacy/home-service establishment as locally maintained.

**Public kind:** `FAC`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [facility](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `recorded_name` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | recorded_name |
| `working_name` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | working_name |
| `facility_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | facility_kind_code |
| `facility_kind_code_version_id` | `uuid` | R / none | Version of facility_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `facility_record_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | facility_record_state_code |
| `facility_record_state_code_version_id` | `uuid` | R / none | Version of facility_record_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `opened_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | opened_on |
| `closed_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | closed_on |
| `medicine_system_description` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | medicine_system_description |
| `registration_scope_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | registration_scope_note |

### Relationships and foreign keys

- `organisation_facilities_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_facilities_fk_2`: (facility_kind_code_version_id, facility_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned facility_kind code.
- `organisation_facilities_fk_3`: (facility_record_state_code_version_id, facility_record_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned facility_record_state code.
- `organisation_facilities_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facilities_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facilities_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facilities_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facilities_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facilities_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_facilities_ck_1` (primary key): id.
- `organisation_facilities_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_facilities_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_facilities_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_facilities_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_facilities_ck_6` (check): (facility_kind_code IS NULL) = (facility_kind_code_version_id IS NULL).
- `organisation_facilities_ck_7` (check): (facility_record_state_code IS NULL) = (facility_record_state_code_version_id IS NULL).
- `organisation_facilities_ck_8` (check): btrim(public_id) <> empty string.
- `organisation_facilities_ck_9` (check): btrim(record_origin_code) <> empty string.
- `organisation_facilities_ck_10` (check): btrim(recorded_name) <> empty string.
- `organisation_facilities_ck_11` (check): btrim(facility_kind_code) <> empty string.
- `organisation_facilities_ck_12` (check): btrim(facility_record_state_code) <> empty string.
- `organisation_facilities_ck_13` (check): closed_on IS NULL OR opened_on IS NULL OR closed_on >= opened_on.
- `organisation_facilities_ck_14` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_facilities_ck_15` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_facilities_ck_16` (check): opened_on IS NULL OR isfinite(opened_on); unknown/open uses null, not infinity.
- `organisation_facilities_ck_17` (check): closed_on IS NULL OR isfinite(closed_on); unknown/open uses null, not infinity.
- `organisation-facilities-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-facilities-guard-2`: VOC: facility_kind_code_version_id must resolve a code-set version whose set_key is facility_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-facilities-guard-3`: VOC: facility_record_state_code_version_id must resolve a code-set version whose set_key is facility_record_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-facilities-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-facilities-conditional-2`: A facility is not automatically a legal party, physical building, SaaS customer or registered clinical-establishment category. Credentials/registration evidence and service readiness remain separate. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_facilities_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_facilities_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_facilities_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_facilities_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_facilities_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-operating_responsibilities"></a>

## `organisation.operating_responsibilities`

Which party operates/owns/manages a facility, within a source scope and period.

**Public kind:** `OPR`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [operating_responsibility](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `party_id` | `uuid` | R / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | party_id |
| `facility_id` | `uuid` | R / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `responsibility_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | responsibility_code |
| `responsibility_code_version_id` | `uuid` | R / none | Version of operating_responsibility vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `responsibility_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | responsibility_scope_note |
| `authority_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required for an asserted local authority, not merely preserved source declaration. | authority_decision_id |

### Relationships and foreign keys

- `organisation_operating_responsibilities_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_operating_responsibilities_fk_2`: (responsibility_code_version_id, responsibility_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned operating_responsibility code.
- `organisation_operating_responsibilities_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_9`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_10`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_operating_responsibilities_fk_11`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_operating_responsibilities_ck_1` (primary key): id.
- `organisation_operating_responsibilities_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_operating_responsibilities_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_operating_responsibilities_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_operating_responsibilities_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_operating_responsibilities_ck_6` (check): (responsibility_code IS NULL) = (responsibility_code_version_id IS NULL).
- `organisation_operating_responsibilities_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_operating_responsibilities_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_operating_responsibilities_ck_9` (check): btrim(responsibility_code) <> empty string.
- `organisation_operating_responsibilities_ck_10` (check): btrim(responsibility_scope_note) <> empty string.
- `organisation_operating_responsibilities_ck_11` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_operating_responsibilities_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_operating_responsibilities_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_operating_responsibilities_ck_14` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_operating_responsibilities_ck_15` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-operating_responsibilities-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-operating_responsibilities-guard-2`: VOC: responsibility_code_version_id must resolve a code-set version whose set_key is operating_responsibility; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-operating_responsibilities-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-operating_responsibilities-conditional-2`: Required for an asserted local authority, not merely preserved source declaration. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-operating_responsibilities-conditional-3`: Multiple roles/periods may coexist. Property owner, operator and signatory are not equated. Do not force one exclusive operator globally; accepted actual authority for a protected action must be unambiguous. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_operating_responsibilities_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_operating_responsibilities_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_operating_responsibilities_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_operating_responsibilities_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_operating_responsibilities_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_operating_responsibilities_ix_6`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.
- `organisation_operating_responsibilities_ix_7`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `organisation_operating_responsibilities_ix_8`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-sites"></a>

## `organisation.sites`

Physical premises/local place, distinct from address value and operating business.

**Public kind:** `SIT`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [site](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `site_label` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | site_label |
| `site_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | site_kind_code |
| `site_kind_code_version_id` | `uuid` | R / none | Version of site_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `premises_description` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | premises_description |
| `active_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | active_from_on |
| `active_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | active_until_on |
| `time_zone_name` | `text` | O/C / none | Do not infer an instant or legal location from a display locale. Guard: a supplied value resolves in pg_timezone_names; source unknown stays null. | time_zone_name |

### Relationships and foreign keys

- `organisation_sites_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_sites_fk_2`: (site_kind_code_version_id, site_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned site_kind code.
- `organisation_sites_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_sites_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_sites_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_sites_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_sites_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_sites_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_sites_ck_1` (primary key): id.
- `organisation_sites_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_sites_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_sites_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_sites_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_sites_ck_6` (check): (site_kind_code IS NULL) = (site_kind_code_version_id IS NULL).
- `organisation_sites_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_sites_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_sites_ck_9` (check): btrim(site_label) <> empty string.
- `organisation_sites_ck_10` (check): btrim(site_kind_code) <> empty string.
- `organisation_sites_ck_11` (check): active_until_on IS NULL OR active_from_on IS NULL OR active_until_on >= active_from_on.
- `organisation_sites_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_sites_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_sites_ck_14` (check): active_from_on IS NULL OR isfinite(active_from_on); unknown/open uses null, not infinity.
- `organisation_sites_ck_15` (check): active_until_on IS NULL OR isfinite(active_until_on); unknown/open uses null, not infinity.
- `organisation-sites-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-sites-guard-2`: VOC: site_kind_code_version_id must resolve a code-set version whose set_key is site_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-sites-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-sites-conditional-2`: Address is linked through address_use. Same premises can host independently operated services; no global deduplication or shared record rights from same address. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_sites_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_sites_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_sites_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_sites_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_sites_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-facility_site_uses"></a>

## `organisation.facility_site_uses`

Use of a site by a facility with explicit purpose/period.

**Public kind:** `FSU`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [facility_site_use](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `facility_id` | `uuid` | R / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `site_id` | `uuid` | R / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `use_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | use_kind_code |
| `use_kind_code_version_id` | `uuid` | R / none | Version of facility_site_use vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `use_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | use_scope_note |

### Relationships and foreign keys

- `organisation_facility_site_uses_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_facility_site_uses_fk_2`: (use_kind_code_version_id, use_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned facility_site_use code.
- `organisation_facility_site_uses_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facility_site_uses_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facility_site_uses_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facility_site_uses_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facility_site_uses_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facility_site_uses_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facility_site_uses_fk_9`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_facility_site_uses_fk_10`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_facility_site_uses_ck_1` (primary key): id.
- `organisation_facility_site_uses_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_facility_site_uses_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_facility_site_uses_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_facility_site_uses_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_facility_site_uses_ck_6` (check): (use_kind_code IS NULL) = (use_kind_code_version_id IS NULL).
- `organisation_facility_site_uses_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_facility_site_uses_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_facility_site_uses_ck_9` (check): btrim(use_kind_code) <> empty string.
- `organisation_facility_site_uses_ck_10` (check): btrim(use_scope_note) <> empty string.
- `organisation_facility_site_uses_ck_11` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_facility_site_uses_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_facility_site_uses_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_facility_site_uses_ck_14` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_facility_site_uses_ck_15` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-facility_site_uses-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-facility_site_uses-guard-2`: VOC: use_kind_code_version_id must resolve a code-set version whose set_key is facility_site_use; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-facility_site_uses-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-facility_site_uses-conditional-2`: Several places can serve one operation and one site can host several independently scoped uses. Two buildings do not decide registration/legal scope. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_facility_site_uses_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_facility_site_uses_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_facility_site_uses_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_facility_site_uses_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_facility_site_uses_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_facility_site_uses_ix_6`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `organisation_facility_site_uses_ix_7`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-locations"></a>

## `organisation.locations`

Meaningful physical subdivision such as floor/room/ward or bed position.

**Public kind:** `LOC`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [location](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `site_id` | `uuid` | R / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `parent_location_id` | `uuid` | O/C / none | FK organisation.locations.id; No extra condition; preserve actual source/uncertainty and record rule below. | parent_location_id |
| `location_label` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | location_label |
| `location_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | location_kind_code |
| `location_kind_code_version_id` | `uuid` | R / none | Version of location_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `active_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | active_from_on |
| `active_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | active_until_on |
| `location_description` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | location_description |

### Relationships and foreign keys

- `organisation_locations_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_locations_fk_2`: (location_kind_code_version_id, location_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned location_kind code.
- `organisation_locations_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_locations_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_locations_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_locations_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_locations_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_locations_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_locations_fk_9`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_locations_fk_10`: (data_space_id, parent_location_id) → `organisation.locations` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_locations_ck_1` (primary key): id.
- `organisation_locations_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_locations_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_locations_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_locations_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_locations_ck_6` (check): (location_kind_code IS NULL) = (location_kind_code_version_id IS NULL).
- `organisation_locations_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_locations_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_locations_ck_9` (check): btrim(location_label) <> empty string.
- `organisation_locations_ck_10` (check): btrim(location_kind_code) <> empty string.
- `organisation_locations_ck_11` (check): active_until_on IS NULL OR active_from_on IS NULL OR active_until_on >= active_from_on.
- `organisation_locations_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_locations_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_locations_ck_14` (check): active_from_on IS NULL OR isfinite(active_from_on); unknown/open uses null, not infinity.
- `organisation_locations_ck_15` (check): active_until_on IS NULL OR isfinite(active_until_on); unknown/open uses null, not infinity.
- `organisation-locations-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-locations-guard-2`: VOC: location_kind_code_version_id must resolve a code-set version whose set_key is location_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-locations-guard-3`: Parent location must be same data space/site; no self/cyclic containing-location chain. Label alone is not a globally unique room.
- `organisation-locations-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-locations-conditional-2`: No self/ancestor cycle; parent belongs to same site unless explicitly remodelled. A bed position/location does not assert occupancy, cleaning, readiness or capacity. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_locations_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_locations_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_locations_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_locations_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_locations_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_locations_ix_6`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `organisation_locations_ix_7`: BTREE (data_space_id, parent_location_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-departments"></a>

## `organisation.departments`

Functional team/unit, not a place or necessarily a separate business.

**Public kind:** `DEP`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [department](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `party_id` | `uuid` | O/C / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | party_id |
| `department_name` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | department_name |
| `function_description` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | function_description |
| `responsible_person_id` | `uuid` | O/C / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | responsible_person_id |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |

### Relationships and foreign keys

- `organisation_departments_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_departments_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_8`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_9`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_departments_fk_10`: (data_space_id, responsible_person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_departments_ck_1` (primary key): id.
- `organisation_departments_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_departments_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_departments_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_departments_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_departments_ck_6` (check): btrim(public_id) <> empty string.
- `organisation_departments_ck_7` (check): btrim(record_origin_code) <> empty string.
- `organisation_departments_ck_8` (check): btrim(department_name) <> empty string.
- `organisation_departments_ck_9` (check): btrim(function_description) <> empty string.
- `organisation_departments_ck_10` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_departments_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_departments_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_departments_ck_13` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_departments_ck_14` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-departments-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-departments-guard-2`: Exactly one owner context: facility_id OR party_id; physical site is not a department.
- `organisation-departments-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-departments-conditional-2`: No formal departments required for a single clinic. A named lead is not automatically authorised signatory, actual assignee or system administrator. Exactly one responsible facility or operating/group party. A group-level team may serve several explicitly accepted facilities/sites without inventing one owning hospital; this never grants group-wide records. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_departments_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_departments_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_departments_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_departments_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_departments_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_departments_ix_6`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `organisation_departments_ix_7`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.
- `organisation_departments_ix_8`: BTREE (data_space_id, responsible_person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-department_site_assignments"></a>

## `organisation.department_site_assignments`

Explain a department serving a particular site and optional physical location.

**Public kind:** `DSA`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [department_site_assignment](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `department_id` | `uuid` | R / none | FK organisation.departments.id; No extra condition; preserve actual source/uncertainty and record rule below. | department_id |
| `site_id` | `uuid` | R / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `location_id` | `uuid` | O/C / none | FK organisation.locations.id; No extra condition; preserve actual source/uncertainty and record rule below. | location_id |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `assignment_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | assignment_scope_note |

### Relationships and foreign keys

- `organisation_department_site_assignments_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_department_site_assignments_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_8`: (data_space_id, department_id) → `organisation.departments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_9`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_department_site_assignments_fk_10`: (data_space_id, location_id) → `organisation.locations` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_department_site_assignments_ck_1` (primary key): id.
- `organisation_department_site_assignments_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_department_site_assignments_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_department_site_assignments_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_department_site_assignments_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_department_site_assignments_ck_6` (check): btrim(public_id) <> empty string.
- `organisation_department_site_assignments_ck_7` (check): btrim(record_origin_code) <> empty string.
- `organisation_department_site_assignments_ck_8` (check): btrim(assignment_scope_note) <> empty string.
- `organisation_department_site_assignments_ck_9` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_department_site_assignments_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_department_site_assignments_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_department_site_assignments_ck_12` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_department_site_assignments_ck_13` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-department_site_assignments-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-department_site_assignments-guard-2`: If location supplied, its site matches site_id; no implicit all-site authority.
- `organisation-department_site_assignments-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-department_site_assignments-conditional-2`: If location supplied, it belongs to site. Cross-site unit work is explicit; assignment does not mean all-site staff/patient permission. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_department_site_assignments_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_department_site_assignments_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_department_site_assignments_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_department_site_assignments_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_department_site_assignments_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_department_site_assignments_ix_6`: BTREE (data_space_id, department_id) — referencing-side FK/guard lookup.
- `organisation_department_site_assignments_ix_7`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `organisation_department_site_assignments_ix_8`: BTREE (data_space_id, location_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
