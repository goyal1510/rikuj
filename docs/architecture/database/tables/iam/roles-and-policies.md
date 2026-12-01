# iam / roles-and-policies tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="iam-role_templates"></a>

## `iam.role_templates`

Stable role grouping identity, not a person duty grant.

**Public kind:** `ROL`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [role_template](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `role_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | role_key |
| `display_name` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | display_name |
| `purpose_description` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | purpose_description |
| `record_authority_scope_id` | `uuid` | R / none | FK organisation.record_authority_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | record_authority_scope_id |
| `role_template_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | role_template_state_code |
| `role_template_state_code_version_id` | `uuid` | R / none | Version of role_template_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |

### Relationships and foreign keys

- `iam_role_templates_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_role_templates_fk_2`: (role_template_state_code_version_id, role_template_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned role_template_state code.
- `iam_role_templates_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_templates_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_templates_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_templates_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_templates_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_templates_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_templates_fk_9`: (data_space_id, record_authority_scope_id) → `organisation.record_authority_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_role_templates_ck_1` (primary key): id.
- `iam_role_templates_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_role_templates_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_role_templates_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_role_templates_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_role_templates_ck_6` (check): (role_template_state_code IS NULL) = (role_template_state_code_version_id IS NULL).
- `iam_role_templates_ck_7` (check): btrim(public_id) <> empty string.
- `iam_role_templates_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_role_templates_ck_9` (check): btrim(role_key) <> empty string.
- `iam_role_templates_ck_10` (check): btrim(display_name) <> empty string.
- `iam_role_templates_ck_11` (check): btrim(purpose_description) <> empty string.
- `iam_role_templates_ck_12` (check): btrim(role_template_state_code) <> empty string.
- `iam_role_templates_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_role_templates_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam-role_templates-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-role_templates-guard-2`: VOC: role_template_state_code_version_id must resolve a code-set version whose set_key is role_template_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-role_templates-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-role_templates-conditional-2`: Role labels do not confer clinical practice/record/financial rights. One person may receive separately scoped template versions; no hierarchy-based implicit all-access. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_role_templates_ix_1`: UNIQUE (data_space_id, role_key) — business uniqueness.
- `iam_role_templates_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_role_templates_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_role_templates_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_role_templates_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_role_templates_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_role_templates_ix_7`: BTREE (data_space_id, record_authority_scope_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-role_template_versions"></a>

## `iam.role_template_versions`

Immutable approved meaning of a role and its capability bindings.

**Public kind:** `RLV`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [role_template_version](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `role_template_id` | `uuid` | R / none | FK iam.role_templates.id; No extra condition; preserve actual source/uncertainty and record rule below. | role_template_id |
| `version_number` | `integer` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | version_number |
| `role_version_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | role_version_state_code |
| `role_version_state_code_version_id` | `uuid` | R / none | Version of role_version_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `authority_policy_version_id` | `uuid` | R / none | FK iam.authority_policy_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_policy_version_id |
| `publication_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required to assert active published version. | publication_decision_id |
| `effective_from_at` | `timestamptz(6)` | O/C / none | Required when locally active. | effective_from_at |
| `effective_until_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_at |
| `material_revision` | `bigint` | R / 1 | Initially 1; controlled parent aggregate revision including semantic child changes | physical refinement |
| `sealed_at` | `timestamptz(6)` | O/C / none | Set before approval/grant/published use; exact semantic content then immutable | physical refinement |
| `sealed_by_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Actual sealing actor | physical refinement |

### Relationships and foreign keys

- `iam_role_template_versions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_role_template_versions_fk_2`: (role_version_state_code_version_id, role_version_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned role_version_state code.
- `iam_role_template_versions_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_9`: (data_space_id, role_template_id) → `iam.role_templates` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_10`: (data_space_id, authority_policy_version_id) → `iam.authority_policy_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_11`: (data_space_id, publication_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_template_versions_fk_12`: (sealed_by_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_role_template_versions_ck_1` (primary key): id.
- `iam_role_template_versions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_role_template_versions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_role_template_versions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_role_template_versions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_role_template_versions_ck_6` (check): (role_version_state_code IS NULL) = (role_version_state_code_version_id IS NULL).
- `iam_role_template_versions_ck_7` (check): btrim(public_id) <> empty string.
- `iam_role_template_versions_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_role_template_versions_ck_9` (check): btrim(role_version_state_code) <> empty string.
- `iam_role_template_versions_ck_10` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `iam_role_template_versions_ck_11` (check): version_number > 0.
- `iam_role_template_versions_ck_12` (check): material_revision > 0.
- `iam_role_template_versions_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_role_template_versions_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_role_template_versions_ck_15` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `iam_role_template_versions_ck_16` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.
- `iam_role_template_versions_ck_17` (check): sealed_at IS NULL OR isfinite(sealed_at); unknown/open uses null, not infinity.
- `iam-role_template_versions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-role_template_versions-guard-2`: VOC: role_version_state_code_version_id must resolve a code-set version whose set_key is role_version_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-role_template_versions-guard-3`: Draft semantic child changes lock this parent and increment material_revision atomically. Sealing freezes effective semantic fields and all bound scope/role/projection children. Later retirement/restriction is separately authorised metadata; new meaning requires a new version/scope/effect.
- `iam-role_template_versions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-role_template_versions-conditional-2`: Required to assert active published version. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-role_template_versions-conditional-3`: Required when locally active. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-role_template_versions-conditional-4`: Changing a role creates a new version/accepted assignment policy, not a silent rewrite of prior approvals; physical uniqueness template+version reviewed later. Initial publication may use a proper bootstrap-supported decision; no fabricated earlier active staff grant is required. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_role_template_versions_ix_1`: UNIQUE (data_space_id, role_template_id, version_number) — business uniqueness.
- `iam_role_template_versions_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_role_template_versions_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_role_template_versions_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_role_template_versions_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_role_template_versions_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_role_template_versions_ix_7`: BTREE (data_space_id, authority_policy_version_id) — referencing-side FK/guard lookup.
- `iam_role_template_versions_ix_8`: BTREE (data_space_id, publication_decision_id) — referencing-side FK/guard lookup.
- `iam_role_template_versions_ix_9`: BTREE (sealed_by_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-role_capability_bindings"></a>

## `iam.role_capability_bindings`

One versioned role-to-capability relation with constrained policy reference.

**Public kind:** `RCB`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [role_capability_binding](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `role_template_version_id` | `uuid` | R / none | FK iam.role_template_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | role_template_version_id |
| `capability_definition_id` | `uuid` | R / none | FK iam.capability_definitions.id; No extra condition; preserve actual source/uncertainty and record rule below. | capability_definition_id |
| `authority_policy_version_id` | `uuid` | R / none | FK iam.authority_policy_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_policy_version_id |
| `field_projection_version_id` | `uuid` | R / none | FK iam.field_projection_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | field_projection_version_id |

### Relationships and foreign keys

- `iam_role_capability_bindings_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_role_capability_bindings_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_8`: (data_space_id, role_template_version_id) → `iam.role_template_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_9`: (capability_definition_id) → `iam.capability_definitions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_10`: (data_space_id, authority_policy_version_id) → `iam.authority_policy_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_role_capability_bindings_fk_11`: (data_space_id, field_projection_version_id) → `iam.field_projection_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_role_capability_bindings_ck_1` (primary key): id.
- `iam_role_capability_bindings_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_role_capability_bindings_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_role_capability_bindings_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_role_capability_bindings_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_role_capability_bindings_ck_6` (check): btrim(public_id) <> empty string.
- `iam_role_capability_bindings_ck_7` (check): btrim(record_origin_code) <> empty string.
- `iam_role_capability_bindings_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_role_capability_bindings_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam-role_capability_bindings-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-role_capability_bindings-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-role_capability_bindings-conditional-2`: No binding can waive mandatory clinical/relationship/independent-approval rules. Effective published set is not editable without versioned authority review; no duplicate binding from retry. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_role_capability_bindings_ix_1`: UNIQUE (data_space_id, role_template_version_id, capability_definition_id) — business uniqueness.
- `iam_role_capability_bindings_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_role_capability_bindings_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_role_capability_bindings_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_role_capability_bindings_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_role_capability_bindings_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_role_capability_bindings_ix_7`: BTREE (capability_definition_id) — referencing-side FK/guard lookup.
- `iam_role_capability_bindings_ix_8`: BTREE (data_space_id, authority_policy_version_id) — referencing-side FK/guard lookup.
- `iam_role_capability_bindings_ix_9`: BTREE (data_space_id, field_projection_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-authority_policy_versions"></a>

## `iam.authority_policy_versions`

Named reviewed rules/conditions, not arbitrary database scripts or a consent flag.

**Public kind:** `APV`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [authority_policy_version](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `policy_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | policy_key |
| `version_number` | `integer` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | version_number |
| `rule_bundle_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | rule_bundle_key |
| `rule_contract_revision` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | rule_contract_revision |
| `policy_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | policy_state_code |
| `policy_state_code_version_id` | `uuid` | R / none | Version of authority_policy_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `publication_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required for asserted active local policy, apart from explicit trusted bootstrap basis. | publication_decision_id |
| `effective_from_at` | `timestamptz(6)` | O/C / none | Required when locally active. | effective_from_at |
| `effective_until_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_at |
| `bootstrap_basis_note` | `text` | O/C / none | Required only for explicit initial trusted baseline, not routine bypass. | bootstrap_basis_note |
| `bootstrap_authority_event_id` | `uuid` | O/C / none | FK iam.bootstrap_authority_events.id; Required for initial baseline publication without an ordinary prior publication decision. Plaintext bootstrap note alone is not authority. | bootstrap_authority_event_id |
| `material_revision` | `bigint` | R / 1 | Initially 1; controlled parent aggregate revision including semantic child changes | physical refinement |
| `sealed_at` | `timestamptz(6)` | O/C / none | Set before approval/grant/published use; exact semantic content then immutable | physical refinement |
| `sealed_by_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Actual sealing actor | physical refinement |

### Relationships and foreign keys

- `iam_authority_policy_versions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_authority_policy_versions_fk_2`: (policy_state_code_version_id, policy_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned authority_policy_state code.
- `iam_authority_policy_versions_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_9`: (data_space_id, publication_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_10`: (data_space_id, bootstrap_authority_event_id) → `iam.bootstrap_authority_events` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_policy_versions_fk_11`: (sealed_by_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_authority_policy_versions_ck_1` (primary key): id.
- `iam_authority_policy_versions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_authority_policy_versions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_authority_policy_versions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_authority_policy_versions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_authority_policy_versions_ck_6` (check): (policy_state_code IS NULL) = (policy_state_code_version_id IS NULL).
- `iam_authority_policy_versions_ck_7` (check): btrim(public_id) <> empty string.
- `iam_authority_policy_versions_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_authority_policy_versions_ck_9` (check): btrim(policy_key) <> empty string.
- `iam_authority_policy_versions_ck_10` (check): btrim(rule_bundle_key) <> empty string.
- `iam_authority_policy_versions_ck_11` (check): btrim(rule_contract_revision) <> empty string.
- `iam_authority_policy_versions_ck_12` (check): btrim(policy_state_code) <> empty string.
- `iam_authority_policy_versions_ck_13` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `iam_authority_policy_versions_ck_14` (check): version_number > 0.
- `iam_authority_policy_versions_ck_15` (check): material_revision > 0.
- `iam_authority_policy_versions_ck_16` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_authority_policy_versions_ck_17` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_authority_policy_versions_ck_18` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `iam_authority_policy_versions_ck_19` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.
- `iam_authority_policy_versions_ck_20` (check): sealed_at IS NULL OR isfinite(sealed_at); unknown/open uses null, not infinity.
- `iam-authority_policy_versions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-authority_policy_versions-guard-2`: VOC: policy_state_code_version_id must resolve a code-set version whose set_key is authority_policy_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-authority_policy_versions-guard-3`: Draft semantic child changes lock this parent and increment material_revision atomically. Sealing freezes effective semantic fields and all bound scope/role/projection children. Later retirement/restriction is separately authorised metadata; new meaning requires a new version/scope/effect.
- `iam-authority_policy_versions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_policy_versions-conditional-2`: Required for asserted active local policy, apart from explicit trusted bootstrap basis. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_policy_versions-conditional-3`: Required when locally active. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_policy_versions-conditional-4`: Required only for explicit initial trusted baseline, not routine bypass. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_policy_versions-conditional-5`: Required for initial baseline publication without an ordinary prior publication decision. Plaintext bootstrap note alone is not authority. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_policy_versions-conditional-6`: Bootstrap exception is bounded setup evidence with no automatic patient/clinical/financial power. Historical source policy can remain evidence, not an active local grant. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_authority_policy_versions_ix_1`: UNIQUE (data_space_id, policy_key, version_number) — business uniqueness.
- `iam_authority_policy_versions_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_authority_policy_versions_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_authority_policy_versions_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_authority_policy_versions_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_authority_policy_versions_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_authority_policy_versions_ix_7`: BTREE (data_space_id, publication_decision_id) — referencing-side FK/guard lookup.
- `iam_authority_policy_versions_ix_8`: BTREE (data_space_id, bootstrap_authority_event_id) — referencing-side FK/guard lookup.
- `iam_authority_policy_versions_ix_9`: BTREE (sealed_by_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-field_projection_versions"></a>

## `iam.field_projection_versions`

Reviewed per-action read/input/filter/export field set.

**Public kind:** `FPV`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [field_projection_version](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `projection_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | projection_key |
| `version_number` | `integer` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | version_number |
| `record_kind_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | record_kind_key |
| `operation_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | operation_kind_code |
| `operation_kind_code_version_id` | `uuid` | R / none | Version of projection_operation vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `allowed_field_keys` | `jsonb` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. ARRAY of exactly {record_kind_key,field_key}; max 512 unique pairs, validated against platform.record_fields. Empty means none. No values, SQL or wildcard. | allowed_field_keys |
| `semantic_guard_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | semantic_guard_key |
| `authority_policy_version_id` | `uuid` | R / none | FK iam.authority_policy_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_policy_version_id |
| `material_revision` | `bigint` | R / 1 | Initially 1; controlled parent aggregate revision including semantic child changes | physical refinement |
| `sealed_at` | `timestamptz(6)` | O/C / none | Set before approval/grant/published use; exact semantic content then immutable | physical refinement |
| `sealed_by_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Actual sealing actor | physical refinement |

### Relationships and foreign keys

- `iam_field_projection_versions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_field_projection_versions_fk_2`: (operation_kind_code_version_id, operation_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned projection_operation code.
- `iam_field_projection_versions_fk_3`: (record_kind_key) → `platform.record_kinds` (kind_key); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. finite field projection owner, not caller table text.
- `iam_field_projection_versions_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_field_projection_versions_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_field_projection_versions_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_field_projection_versions_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_field_projection_versions_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_field_projection_versions_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_field_projection_versions_fk_10`: (data_space_id, authority_policy_version_id) → `iam.authority_policy_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_field_projection_versions_fk_11`: (sealed_by_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_field_projection_versions_ck_1` (primary key): id.
- `iam_field_projection_versions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_field_projection_versions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_field_projection_versions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_field_projection_versions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_field_projection_versions_ck_6` (check): (operation_kind_code IS NULL) = (operation_kind_code_version_id IS NULL).
- `iam_field_projection_versions_ck_7` (check): btrim(public_id) <> empty string.
- `iam_field_projection_versions_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_field_projection_versions_ck_9` (check): btrim(projection_key) <> empty string.
- `iam_field_projection_versions_ck_10` (check): btrim(record_kind_key) <> empty string.
- `iam_field_projection_versions_ck_11` (check): btrim(operation_kind_code) <> empty string.
- `iam_field_projection_versions_ck_12` (check): btrim(semantic_guard_key) <> empty string.
- `iam_field_projection_versions_ck_13` (check): version_number > 0.
- `iam_field_projection_versions_ck_14` (check): material_revision > 0.
- `iam_field_projection_versions_ck_15` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_field_projection_versions_ck_16` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_field_projection_versions_ck_17` (check): sealed_at IS NULL OR isfinite(sealed_at); unknown/open uses null, not infinity.
- `iam-field_projection_versions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-field_projection_versions-guard-2`: VOC: operation_kind_code_version_id must resolve a code-set version whose set_key is projection_operation; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-field_projection_versions-guard-3`: Draft semantic child changes lock this parent and increment material_revision atomically. Sealing freezes effective semantic fields and all bound scope/role/projection children. Later retirement/restriction is separately authorised metadata; new meaning requires a new version/scope/effect.
- `iam-field_projection_versions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-field_projection_versions-conditional-2`: FieldKeySet resolves exact dictionary/API contract keys; unknown fields denied. Empty is none, never wildcard; fields grant no object access. Read does not imply filter/export/write. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_field_projection_versions_ix_1`: UNIQUE (data_space_id, projection_key, version_number) — business uniqueness.
- `iam_field_projection_versions_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_field_projection_versions_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_field_projection_versions_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_field_projection_versions_ix_5`: BTREE (record_kind_key) — referencing-side FK/guard lookup.
- `iam_field_projection_versions_ix_6`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_field_projection_versions_ix_7`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_field_projection_versions_ix_8`: BTREE (data_space_id, authority_policy_version_id) — referencing-side FK/guard lookup.
- `iam_field_projection_versions_ix_9`: BTREE (sealed_by_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
