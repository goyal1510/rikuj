# iam / scopes-and-assignments tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="iam-access_scopes"></a>

## `iam.access_scopes`

Approved purpose/context for a grant; not independently an authority grant.

**Public kind:** `ASC`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [access_scope](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `purpose_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | purpose_key |
| `scope_label` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | scope_label |
| `member_combination_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | member_combination_code |
| `member_combination_code_version_id` | `uuid` | R / none | Version of scope_combination vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `authority_policy_version_id` | `uuid` | R / none | FK iam.authority_policy_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_policy_version_id |
| `material_revision` | `bigint` | R / 1 | Initially 1; controlled parent aggregate revision including semantic child changes | physical refinement |
| `sealed_at` | `timestamptz(6)` | O/C / none | Set before approval/grant/published use; exact semantic content then immutable | physical refinement |
| `sealed_by_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Actual sealing actor | physical refinement |
| `scope_key` | `uuid` | R / none | Server UUIDv7 grouping the versions of this scope | physical refinement |
| `scope_revision` | `integer` | R / none | Positive version within scope_key | physical refinement |

### Relationships and foreign keys

- `iam_access_scopes_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_access_scopes_fk_2`: (member_combination_code_version_id, member_combination_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned scope_combination code.
- `iam_access_scopes_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_9`: (data_space_id, record_authority_scope_id) → `organisation.record_authority_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_10`: (data_space_id, authority_policy_version_id) → `iam.authority_policy_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scopes_fk_11`: (sealed_by_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_access_scopes_ck_1` (primary key): id.
- `iam_access_scopes_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_access_scopes_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_access_scopes_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_access_scopes_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_access_scopes_ck_6` (check): (member_combination_code IS NULL) = (member_combination_code_version_id IS NULL).
- `iam_access_scopes_ck_7` (check): btrim(public_id) <> empty string.
- `iam_access_scopes_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_access_scopes_ck_9` (check): btrim(purpose_key) <> empty string.
- `iam_access_scopes_ck_10` (check): btrim(scope_label) <> empty string.
- `iam_access_scopes_ck_11` (check): btrim(member_combination_code) <> empty string.
- `iam_access_scopes_ck_12` (check): material_revision > 0.
- `iam_access_scopes_ck_13` (check): scope_revision > 0.
- `iam_access_scopes_ck_14` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_access_scopes_ck_15` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_access_scopes_ck_16` (check): sealed_at IS NULL OR isfinite(sealed_at); unknown/open uses null, not infinity.
- `iam-access_scopes-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-access_scopes-guard-2`: VOC: member_combination_code_version_id must resolve a code-set version whose set_key is scope_combination; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-access_scopes-guard-3`: Draft semantic child changes lock this parent and increment material_revision atomically. Sealing freezes effective semantic fields and all bound scope/role/projection children. Later retirement/restriction is separately authorised metadata; new meaning requires a new version/scope/effect.
- `iam-access_scopes-guard-4`: First-slice member_combination semantic is dimension_and: OR members within one dimension, AND across dimensions; every required resource site must be covered by a complete compatible grant path. Empty scope denies. Sealed members cannot be expanded by changing a DB label.
- `iam-access_scopes-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-access_scopes-conditional-2`: No members means no target access, not all business/future sites. Members are explicitly named; future sites need accepted new scope. Bootstrap configuration of own operator is a different capability, not patient access. Once included in a submitted authority effect or an active grant, material scope/member expansion needs a new immutable scope/effect and decision; do not widen existing grants by adding rows behind the same scope ID. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_access_scopes_ix_1`: UNIQUE (data_space_id, scope_key, scope_revision) — business uniqueness.
- `iam_access_scopes_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_access_scopes_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_access_scopes_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_access_scopes_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_access_scopes_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_access_scopes_ix_7`: BTREE (data_space_id, record_authority_scope_id) — referencing-side FK/guard lookup.
- `iam_access_scopes_ix_8`: BTREE (data_space_id, authority_policy_version_id) — referencing-side FK/guard lookup.
- `iam_access_scopes_ix_9`: BTREE (sealed_by_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-access_scope_members"></a>

## `iam.access_scope_members`

Explicit typed target selector in an access scope.

**Public kind:** `ASM`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [access_scope_member](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `access_scope_id` | `uuid` | R / none | FK iam.access_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | access_scope_id |
| `party_id` | `uuid` | O/C / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | party_id |
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `service_offer_id` | `uuid` | O/C / none | FK organisation.service_offers.id; No extra condition; preserve actual source/uncertainty and record rule below. | service_offer_id |
| `patient_record_id` | `uuid` | O/C / none | FK patient.patient_records.id; No extra condition; preserve actual source/uncertainty and record rule below. | patient_record_id |
| `resource_reference_id` | `uuid` | O/C / none | FK platform.record_references.id; No extra condition; preserve actual source/uncertainty and record rule below. Closed FK target-union reference; no unchecked entity_type/entity_id or dynamic SQL. | resource_ref |
| `selector_dimension_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | selector_dimension_code |
| `selector_dimension_code_version_id` | `uuid` | R / none | Version of scope_selector_dimension vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |

### Relationships and foreign keys

- `iam_access_scope_members_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_access_scope_members_fk_2`: (selector_dimension_code_version_id, selector_dimension_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned scope_selector_dimension code.
- `iam_access_scope_members_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_9`: (data_space_id, access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_10`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_11`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_12`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_13`: (data_space_id, service_offer_id) → `organisation.service_offers` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_14`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_scope_members_fk_15`: (resource_reference_id) → `platform.record_references` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_access_scope_members_ck_1` (primary key): id.
- `iam_access_scope_members_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_access_scope_members_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_access_scope_members_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_access_scope_members_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_access_scope_members_ck_6` (check): (selector_dimension_code IS NULL) = (selector_dimension_code_version_id IS NULL).
- `iam_access_scope_members_ck_7` (check): btrim(public_id) <> empty string.
- `iam_access_scope_members_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_access_scope_members_ck_9` (check): btrim(selector_dimension_code) <> empty string.
- `iam_access_scope_members_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_access_scope_members_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam-access_scope_members-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-access_scope_members-guard-2`: VOC: selector_dimension_code_version_id must resolve a code-set version whose set_key is scope_selector_dimension; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-access_scope_members-guard-3`: Exactly one selector is present among party/facility/site/service_offer/patient_record/resource_reference; dimension code must match. No null wildcard member.
- `iam-access_scope_members-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-access_scope_members-conditional-2`: Exactly one target; dimension must match. Multiple members in a permitted dimension can form an explicit set; required dimensions intersect under registered policy. No cross-role scope stitching or arbitrary raw SQL table/ID lookup. Child membership is part of material scope revision; a readable parent does not permit adding a cross-operator or wider selector. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_access_scope_members_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_access_scope_members_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_access_scope_members_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_access_scope_members_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_6`: BTREE (data_space_id, access_scope_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_7`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_8`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_9`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_10`: BTREE (data_space_id, service_offer_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_11`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `iam_access_scope_members_ix_12`: BTREE (resource_reference_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-scoped_role_assignments"></a>

## `iam.scoped_role_assignments`

Actual actor/role-version grant tied to one compatible scope and period.

**Public kind:** `SRA`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [scoped_role_assignment](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `actor_id` | `uuid` | R / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | actor_id |
| `role_template_version_id` | `uuid` | R / none | FK iam.role_template_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | role_template_version_id |
| `access_scope_id` | `uuid` | R / none | FK iam.access_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | access_scope_id |
| `assignment_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | assignment_state_code |
| `assignment_state_code_version_id` | `uuid` | R / none | Version of role_assignment_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_at` | `timestamptz(6)` | O/C / none | Required for locally active grant. | effective_from_at |
| `effective_until_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_at |
| `authority_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required for local active assignment. | authority_decision_id |
| `removed_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | removed_at |
| `removal_reason` | `text` | O/C / none | Required for asserted removal. | removal_reason |

### Relationships and foreign keys

- `iam_scoped_role_assignments_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_scoped_role_assignments_fk_2`: (assignment_state_code_version_id, assignment_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned role_assignment_state code.
- `iam_scoped_role_assignments_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_9`: (actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_10`: (data_space_id, role_template_version_id) → `iam.role_template_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_11`: (data_space_id, access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_scoped_role_assignments_fk_12`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_scoped_role_assignments_ck_1` (primary key): id.
- `iam_scoped_role_assignments_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_scoped_role_assignments_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_scoped_role_assignments_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_scoped_role_assignments_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_scoped_role_assignments_ck_6` (check): (assignment_state_code IS NULL) = (assignment_state_code_version_id IS NULL).
- `iam_scoped_role_assignments_ck_7` (check): btrim(public_id) <> empty string.
- `iam_scoped_role_assignments_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_scoped_role_assignments_ck_9` (check): btrim(assignment_state_code) <> empty string.
- `iam_scoped_role_assignments_ck_10` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `iam_scoped_role_assignments_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_scoped_role_assignments_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_scoped_role_assignments_ck_13` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `iam_scoped_role_assignments_ck_14` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.
- `iam_scoped_role_assignments_ck_15` (check): removed_at IS NULL OR isfinite(removed_at); unknown/open uses null, not infinity.
- `iam-scoped_role_assignments-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-scoped_role_assignments-guard-2`: VOC: assignment_state_code_version_id must resolve a code-set version whose set_key is role_assignment_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-scoped_role_assignments-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-scoped_role_assignments-conditional-2`: Required for locally active grant. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-scoped_role_assignments-conditional-3`: Required for local active assignment. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-scoped_role_assignments-conditional-4`: Required for asserted removal. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-scoped_role_assignments-conditional-5`: Evaluate capability and scope on same valid assignment. G08effective grant is derived, not another editable permission truth. Expired/inapplicable assignment ignored; explicit restrictions handled separately. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_scoped_role_assignments_ix_1`: BTREE (actor_id, data_space_id, effective_from_at, id) — bounded scoped operational read.
- `iam_scoped_role_assignments_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_scoped_role_assignments_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_scoped_role_assignments_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_scoped_role_assignments_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_scoped_role_assignments_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_scoped_role_assignments_ix_7`: BTREE (data_space_id, role_template_version_id) — referencing-side FK/guard lookup.
- `iam_scoped_role_assignments_ix_8`: BTREE (data_space_id, access_scope_id) — referencing-side FK/guard lookup.
- `iam_scoped_role_assignments_ix_9`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-bounded_delegations"></a>

## `iam.bounded_delegations`

Explicit narrower authority given by a current eligible delegator.

**Public kind:** `DEL`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [bounded_delegation](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `source_assignment_id` | `uuid` | R / none | FK iam.scoped_role_assignments.id; No extra condition; preserve actual source/uncertainty and record rule below. | source_assignment_id |
| `delegator_actor_id` | `uuid` | R / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | delegator_actor_id |
| `delegate_actor_id` | `uuid` | R / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | delegate_actor_id |
| `access_scope_id` | `uuid` | R / none | FK iam.access_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | access_scope_id |
| `effective_from_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_at |
| `effective_until_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_at |
| `authority_decision_id` | `uuid` | R / none | FK iam.authority_decisions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_decision_id |
| `revoked_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | revoked_at |
| `delegation_limits` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | delegation_limits |

### Relationships and foreign keys

- `iam_bounded_delegations_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_bounded_delegations_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_8`: (data_space_id, source_assignment_id) → `iam.scoped_role_assignments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_9`: (delegator_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_10`: (delegate_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_11`: (data_space_id, access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bounded_delegations_fk_12`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_bounded_delegations_ck_1` (primary key): id.
- `iam_bounded_delegations_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_bounded_delegations_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_bounded_delegations_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_bounded_delegations_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_bounded_delegations_ck_6` (check): btrim(public_id) <> empty string.
- `iam_bounded_delegations_ck_7` (check): btrim(record_origin_code) <> empty string.
- `iam_bounded_delegations_ck_8` (check): btrim(delegation_limits) <> empty string.
- `iam_bounded_delegations_ck_9` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `iam_bounded_delegations_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_bounded_delegations_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_bounded_delegations_ck_12` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `iam_bounded_delegations_ck_13` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.
- `iam_bounded_delegations_ck_14` (check): revoked_at IS NULL OR isfinite(revoked_at); unknown/open uses null, not infinity.
- `iam-bounded_delegations-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-bounded_delegations-guard-2`: Delegate differs from delegator; delegator matches source assignment actor; scope/actions/period cannot exceed live source or accepted delegation authority; no chained laundering of approval conflicts.
- `iam-bounded_delegations-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-bounded_delegations-conditional-2`: Delegate differs from delegator; time/scope/action subset cannot expand original grant. No automatic recursive re-delegation or self-delegation to bypass financial conflict. Source expiry/restriction re-evaluated at execution. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_bounded_delegations_ix_1`: BTREE (delegate_actor_id, data_space_id, effective_from_at, id) — bounded scoped operational read.
- `iam_bounded_delegations_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_bounded_delegations_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_bounded_delegations_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_bounded_delegations_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_bounded_delegations_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_bounded_delegations_ix_7`: BTREE (data_space_id, source_assignment_id) — referencing-side FK/guard lookup.
- `iam_bounded_delegations_ix_8`: BTREE (delegator_actor_id) — referencing-side FK/guard lookup.
- `iam_bounded_delegations_ix_9`: BTREE (data_space_id, access_scope_id) — referencing-side FK/guard lookup.
- `iam_bounded_delegations_ix_10`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-delegation_capabilities"></a>

## `iam.delegation_capabilities`

Exact permitted action subset for one delegation.

**Public kind:** `DCP`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [delegation_capability](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `bounded_delegation_id` | `uuid` | R / none | FK iam.bounded_delegations.id; No extra condition; preserve actual source/uncertainty and record rule below. | bounded_delegation_id |
| `capability_definition_id` | `uuid` | R / none | FK iam.capability_definitions.id; No extra condition; preserve actual source/uncertainty and record rule below. | capability_definition_id |
| `field_projection_version_id` | `uuid` | R / none | FK iam.field_projection_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | field_projection_version_id |

### Relationships and foreign keys

- `iam_delegation_capabilities_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_delegation_capabilities_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_8`: (data_space_id, bounded_delegation_id) → `iam.bounded_delegations` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_9`: (capability_definition_id) → `iam.capability_definitions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_delegation_capabilities_fk_10`: (data_space_id, field_projection_version_id) → `iam.field_projection_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_delegation_capabilities_ck_1` (primary key): id.
- `iam_delegation_capabilities_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_delegation_capabilities_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_delegation_capabilities_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_delegation_capabilities_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_delegation_capabilities_ck_6` (check): btrim(public_id) <> empty string.
- `iam_delegation_capabilities_ck_7` (check): btrim(record_origin_code) <> empty string.
- `iam_delegation_capabilities_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_delegation_capabilities_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam-delegation_capabilities-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-delegation_capabilities-guard-2`: Capability/projection must be a permitted subset of the source grant and bound scope.
- `iam-delegation_capabilities-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-delegation_capabilities-conditional-2`: No undeclared action or wider projection. Link is not a second standalone grant; scope/time/source/conflict still required. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_delegation_capabilities_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_delegation_capabilities_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_delegation_capabilities_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_delegation_capabilities_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_delegation_capabilities_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_delegation_capabilities_ix_6`: BTREE (data_space_id, bounded_delegation_id) — referencing-side FK/guard lookup.
- `iam_delegation_capabilities_ix_7`: BTREE (capability_definition_id) — referencing-side FK/guard lookup.
- `iam_delegation_capabilities_ix_8`: BTREE (data_space_id, field_projection_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
