# organisation / record-scope tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="organisation-record_authority_scopes"></a>

## `organisation.record_authority_scopes`

An explicit locally maintained responsibility context for protected records, not a schema or UI app.

**Public kind:** `RAS`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [record_authority_scope](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `responsible_party_id` | `uuid` | R / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | responsible_party_id |
| `scope_label` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | scope_label |
| `responsibility_basis_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | responsibility_basis_code |
| `responsibility_basis_code_version_id` | `uuid` | R / none | Version of record_responsibility vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `scope_record_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | scope_record_state_code |
| `scope_record_state_code_version_id` | `uuid` | R / none | Version of scope_record_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_authority_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | source_authority_note |
| `authority_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required before using this as active protected-action authority; provisional planning does not grant access. | authority_decision_id |

### Relationships and foreign keys

- `organisation_record_authority_scopes_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_record_authority_scopes_fk_2`: (responsibility_basis_code_version_id, responsibility_basis_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_responsibility code.
- `organisation_record_authority_scopes_fk_3`: (scope_record_state_code_version_id, scope_record_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned scope_record_state code.
- `organisation_record_authority_scopes_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_record_authority_scopes_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_record_authority_scopes_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_record_authority_scopes_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_record_authority_scopes_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_record_authority_scopes_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_record_authority_scopes_fk_10`: (data_space_id, responsible_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_record_authority_scopes_fk_11`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_record_authority_scopes_ck_1` (primary key): id.
- `organisation_record_authority_scopes_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_record_authority_scopes_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_record_authority_scopes_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_record_authority_scopes_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_record_authority_scopes_ck_6` (check): (responsibility_basis_code IS NULL) = (responsibility_basis_code_version_id IS NULL).
- `organisation_record_authority_scopes_ck_7` (check): (scope_record_state_code IS NULL) = (scope_record_state_code_version_id IS NULL).
- `organisation_record_authority_scopes_ck_8` (check): btrim(public_id) <> empty string.
- `organisation_record_authority_scopes_ck_9` (check): btrim(record_origin_code) <> empty string.
- `organisation_record_authority_scopes_ck_10` (check): btrim(scope_label) <> empty string.
- `organisation_record_authority_scopes_ck_11` (check): btrim(responsibility_basis_code) <> empty string.
- `organisation_record_authority_scopes_ck_12` (check): btrim(scope_record_state_code) <> empty string.
- `organisation_record_authority_scopes_ck_13` (check): btrim(source_authority_note) <> empty string.
- `organisation_record_authority_scopes_ck_14` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_record_authority_scopes_ck_15` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation-record_authority_scopes-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-record_authority_scopes-guard-2`: VOC: responsibility_basis_code_version_id must resolve a code-set version whose set_key is record_responsibility; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-record_authority_scopes-guard-3`: VOC: scope_record_state_code_version_id must resolve a code-set version whose set_key is scope_record_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-record_authority_scopes-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-record_authority_scopes-conditional-2`: Required before using this as active protected-action authority; provisional planning does not grant access. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-record_authority_scopes-conditional-3`: Do not force SaaS customer=legal party=facility=tenant. Party can be created restricted, then accepted scope/bindings established in trusted bootstrap; no public default during linkage. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_record_authority_scopes_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_record_authority_scopes_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_record_authority_scopes_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_record_authority_scopes_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_record_authority_scopes_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_record_authority_scopes_ix_6`: BTREE (data_space_id, responsible_party_id) — referencing-side FK/guard lookup.
- `organisation_record_authority_scopes_ix_7`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-resource_scope_bindings"></a>

## `organisation.resource_scope_bindings`

Typed association from an exact protected local resource to its maintaining scope/sites.

**Public kind:** `RSB`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [resource_scope_binding](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `record_authority_scope_id` | `uuid` | R / none | FK organisation.record_authority_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | record_authority_scope_id |
| `resource_reference_id` | `uuid` | R / none | FK platform.record_references.id; No extra condition; preserve actual source/uncertainty and record rule below. Closed FK target-union reference; no unchecked entity_type/entity_id or dynamic SQL. | resource_ref |
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `scope_role_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | scope_role_code |
| `scope_role_code_version_id` | `uuid` | R / none | Version of resource_scope_role vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `binding_basis` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | binding_basis |
| `effective_from_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_at |
| `effective_until_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_at |

### Relationships and foreign keys

- `organisation_resource_scope_bindings_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_resource_scope_bindings_fk_2`: (scope_role_code_version_id, scope_role_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned resource_scope_role code.
- `organisation_resource_scope_bindings_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_9`: (data_space_id, record_authority_scope_id) → `organisation.record_authority_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_10`: (resource_reference_id) → `platform.record_references` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_11`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_resource_scope_bindings_fk_12`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_resource_scope_bindings_ck_1` (primary key): id.
- `organisation_resource_scope_bindings_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_resource_scope_bindings_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_resource_scope_bindings_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_resource_scope_bindings_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_resource_scope_bindings_ck_6` (check): (scope_role_code IS NULL) = (scope_role_code_version_id IS NULL).
- `organisation_resource_scope_bindings_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_resource_scope_bindings_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_resource_scope_bindings_ck_9` (check): btrim(scope_role_code) <> empty string.
- `organisation_resource_scope_bindings_ck_10` (check): btrim(binding_basis) <> empty string.
- `organisation_resource_scope_bindings_ck_11` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `organisation_resource_scope_bindings_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_resource_scope_bindings_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_resource_scope_bindings_ck_14` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `organisation_resource_scope_bindings_ck_15` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.
- `organisation-resource_scope_bindings-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-resource_scope_bindings-guard-2`: VOC: scope_role_code_version_id must resolve a code-set version whose set_key is resource_scope_role; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-resource_scope_bindings-guard-3`: Concrete target reference resolves to the same business data space. Multiple explicit site bindings can create a combined-site requirement; missing binding is restricted/unresolved, never all sites. Future-effective bindings cannot grant current access.
- `organisation-resource_scope_bindings-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-resource_scope_bindings-conditional-2`: Repeated site portions explicit, not broad visibility OR. Full record needs applicable combined-scope rule. Physical typed FK/per-domain association strategy remains reviewable; generic unchecked UUID is prohibited. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_resource_scope_bindings_ix_1`: BTREE (data_space_id, resource_reference_id, site_id, effective_from_at) — bounded scoped operational read.
- `organisation_resource_scope_bindings_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_resource_scope_bindings_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_resource_scope_bindings_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_resource_scope_bindings_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_resource_scope_bindings_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_resource_scope_bindings_ix_7`: BTREE (data_space_id, record_authority_scope_id) — referencing-side FK/guard lookup.
- `organisation_resource_scope_bindings_ix_8`: BTREE (resource_reference_id) — referencing-side FK/guard lookup.
- `organisation_resource_scope_bindings_ix_9`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `organisation_resource_scope_bindings_ix_10`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
