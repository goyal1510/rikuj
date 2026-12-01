# organisation / parties tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="organisation-parties"></a>

## `organisation.parties`

Source-scoped organisation or individual acting in a stated business capacity.

**Public kind:** `PTY`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [party](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `party_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | party_kind_code |
| `party_kind_code_version_id` | `uuid` | R / none | Version of party_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `recorded_name` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | recorded_name |
| `legal_name` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | legal_name |
| `trading_name` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | trading_name |
| `party_record_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | party_record_state_code |
| `party_record_state_code_version_id` | `uuid` | R / none | Version of party_record_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `constitution_description` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | constitution_description |
| `active_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | active_from_on |
| `active_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | active_until_on |
| `source_limitation_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_limitation_note |

### Relationships and foreign keys

- `organisation_parties_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_parties_fk_2`: (party_kind_code_version_id, party_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned party_kind code.
- `organisation_parties_fk_3`: (party_record_state_code_version_id, party_record_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned party_record_state code.
- `organisation_parties_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_parties_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_parties_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_parties_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_parties_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_parties_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_parties_ck_1` (primary key): id.
- `organisation_parties_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_parties_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_parties_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_parties_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_parties_ck_6` (check): (party_kind_code IS NULL) = (party_kind_code_version_id IS NULL).
- `organisation_parties_ck_7` (check): (party_record_state_code IS NULL) = (party_record_state_code_version_id IS NULL).
- `organisation_parties_ck_8` (check): btrim(public_id) <> empty string.
- `organisation_parties_ck_9` (check): btrim(record_origin_code) <> empty string.
- `organisation_parties_ck_10` (check): btrim(party_kind_code) <> empty string.
- `organisation_parties_ck_11` (check): btrim(recorded_name) <> empty string.
- `organisation_parties_ck_12` (check): btrim(party_record_state_code) <> empty string.
- `organisation_parties_ck_13` (check): active_until_on IS NULL OR active_from_on IS NULL OR active_until_on >= active_from_on.
- `organisation_parties_ck_14` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_parties_ck_15` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_parties_ck_16` (check): active_from_on IS NULL OR isfinite(active_from_on); unknown/open uses null, not infinity.
- `organisation_parties_ck_17` (check): active_until_on IS NULL OR isfinite(active_until_on); unknown/open uses null, not infinity.
- `organisation-parties-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-parties-guard-2`: VOC: party_kind_code_version_id must resolve a code-set version whose set_key is party_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-parties-guard-3`: VOC: party_record_state_code_version_id must resolve a code-set version whose set_key is party_record_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-parties-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-parties-conditional-2`: No global legal-entity match, ownership proof, patient identity or authority follows from name/classification. Individual-party capacity uses an explicit person link; unknown legal name stays null. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_parties_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_parties_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_parties_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_parties_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_parties_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-party_person_capacities"></a>

## `organisation.party_person_capacities`

Associate a local person with an individual/signatory/contact business capacity.

**Public kind:** `PPC`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [party_person_capacity](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `person_id` | `uuid` | R / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | person_id |
| `capacity_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | capacity_code |
| `capacity_code_version_id` | `uuid` | R / none | Version of party_person_capacity vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `authority_basis_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | authority_basis_note |
| `authority_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required for a locally asserted delegated authority, not a name/contact association. | authority_decision_id |

### Relationships and foreign keys

- `organisation_party_person_capacities_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_party_person_capacities_fk_2`: (capacity_code_version_id, capacity_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned party_person_capacity code.
- `organisation_party_person_capacities_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_9`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_10`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_person_capacities_fk_11`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_party_person_capacities_ck_1` (primary key): id.
- `organisation_party_person_capacities_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_party_person_capacities_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_party_person_capacities_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_party_person_capacities_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_party_person_capacities_ck_6` (check): (capacity_code IS NULL) = (capacity_code_version_id IS NULL).
- `organisation_party_person_capacities_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_party_person_capacities_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_party_person_capacities_ck_9` (check): btrim(capacity_code) <> empty string.
- `organisation_party_person_capacities_ck_10` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_party_person_capacities_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_party_person_capacities_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_party_person_capacities_ck_13` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_party_person_capacities_ck_14` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-party_person_capacities-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-party_person_capacities-guard-2`: VOC: capacity_code_version_id must resolve a code-set version whose set_key is party_person_capacity; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-party_person_capacities-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-party_person_capacities-conditional-2`: Required for a locally asserted delegated authority, not a name/contact association. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-party_person_capacities-conditional-3`: Same human can hold several capacities. Signatory/contact link never grants application or clinical access; no automatic staff-patient association. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_party_person_capacities_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_party_person_capacities_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_party_person_capacities_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_party_person_capacities_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_party_person_capacities_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_party_person_capacities_ix_6`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.
- `organisation_party_person_capacities_ix_7`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.
- `organisation_party_person_capacities_ix_8`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-party_relationships"></a>

## `organisation.party_relationships`

A source-described group/parent/management relationship between parties.

**Public kind:** `PRL`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [party_relationship](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `from_party_id` | `uuid` | R / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | from_party_id |
| `to_party_id` | `uuid` | R / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | to_party_id |
| `relationship_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | relationship_kind_code |
| `relationship_kind_code_version_id` | `uuid` | R / none | Version of party_relationship vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `relationship_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | relationship_scope_note |

### Relationships and foreign keys

- `organisation_party_relationships_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_party_relationships_fk_2`: (relationship_kind_code_version_id, relationship_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned party_relationship code.
- `organisation_party_relationships_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_relationships_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_relationships_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_relationships_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_relationships_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_relationships_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_relationships_fk_9`: (data_space_id, from_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_party_relationships_fk_10`: (data_space_id, to_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_party_relationships_ck_1` (primary key): id.
- `organisation_party_relationships_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_party_relationships_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_party_relationships_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_party_relationships_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_party_relationships_ck_6` (check): (relationship_kind_code IS NULL) = (relationship_kind_code_version_id IS NULL).
- `organisation_party_relationships_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_party_relationships_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_party_relationships_ck_9` (check): btrim(relationship_kind_code) <> empty string.
- `organisation_party_relationships_ck_10` (check): btrim(relationship_scope_note) <> empty string.
- `organisation_party_relationships_ck_11` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_party_relationships_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_party_relationships_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_party_relationships_ck_14` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_party_relationships_ck_15` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-party_relationships-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-party_relationships-guard-2`: VOC: relationship_kind_code_version_id must resolve a code-set version whose set_key is party_relationship; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-party_relationships-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-party_relationships-conditional-2`: No self-edge for the same relationship. Parent/group labels do not prove financial authority, one operator or cross-business record access; not every relation is a tree. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_party_relationships_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_party_relationships_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_party_relationships_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_party_relationships_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_party_relationships_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_party_relationships_ix_6`: BTREE (data_space_id, from_party_id) — referencing-side FK/guard lookup.
- `organisation_party_relationships_ix_7`: BTREE (data_space_id, to_party_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
