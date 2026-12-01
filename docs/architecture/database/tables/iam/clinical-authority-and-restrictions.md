# iam / clinical-authority-and-restrictions tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="iam-individual_clinical_scopes"></a>

## `iam.individual_clinical_scopes`

A local practice/signing scope decision separate from credentials and login.

**Public kind:** `ICS`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [individual_clinical_scope](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `access_scope_id` | `uuid` | R / none | FK iam.access_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | access_scope_id |
| `clinical_scope_description` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | clinical_scope_description |
| `supervision_limits` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | supervision_limits |
| `effective_from_at` | `timestamptz(6)` | O/C / none | Required for asserted current local scope. | effective_from_at |
| `effective_until_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_at |
| `clinical_scope_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | clinical_scope_state_code |
| `clinical_scope_state_code_version_id` | `uuid` | R / none | Version of clinical_scope_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `authority_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required to assert current local scope. | authority_decision_id |
| `material_revision` | `bigint` | R / 1 | Initially 1; controlled parent aggregate revision including semantic child changes | physical refinement |
| `sealed_at` | `timestamptz(6)` | O/C / none | Set before approval/grant/published use; exact semantic content then immutable | physical refinement |
| `sealed_by_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Actual sealing actor | physical refinement |

### Relationships and foreign keys

- `iam_individual_clinical_scopes_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_individual_clinical_scopes_fk_2`: (clinical_scope_state_code_version_id, clinical_scope_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned clinical_scope_state code.
- `iam_individual_clinical_scopes_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_9`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_10`: (data_space_id, access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_11`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_individual_clinical_scopes_fk_12`: (sealed_by_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_individual_clinical_scopes_ck_1` (primary key): id.
- `iam_individual_clinical_scopes_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_individual_clinical_scopes_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_individual_clinical_scopes_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_individual_clinical_scopes_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_individual_clinical_scopes_ck_6` (check): (clinical_scope_state_code IS NULL) = (clinical_scope_state_code_version_id IS NULL).
- `iam_individual_clinical_scopes_ck_7` (check): btrim(public_id) <> empty string.
- `iam_individual_clinical_scopes_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_individual_clinical_scopes_ck_9` (check): btrim(clinical_scope_description) <> empty string.
- `iam_individual_clinical_scopes_ck_10` (check): btrim(clinical_scope_state_code) <> empty string.
- `iam_individual_clinical_scopes_ck_11` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `iam_individual_clinical_scopes_ck_12` (check): material_revision > 0.
- `iam_individual_clinical_scopes_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_individual_clinical_scopes_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_individual_clinical_scopes_ck_15` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `iam_individual_clinical_scopes_ck_16` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.
- `iam_individual_clinical_scopes_ck_17` (check): sealed_at IS NULL OR isfinite(sealed_at); unknown/open uses null, not infinity.
- `iam-individual_clinical_scopes-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-individual_clinical_scopes-guard-2`: VOC: clinical_scope_state_code_version_id must resolve a code-set version whose set_key is clinical_scope_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-individual_clinical_scopes-guard-3`: Draft semantic child changes lock this parent and increment material_revision atomically. Sealing freezes effective semantic fields and all bound scope/role/projection children. Later retirement/restriction is separately authorised metadata; new meaning requires a new version/scope/effect.
- `iam-individual_clinical_scopes-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-individual_clinical_scopes-conditional-2`: Required for asserted current local scope. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-individual_clinical_scopes-conditional-3`: Required to assert current local scope. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-individual_clinical_scopes-conditional-4`: Does not itself grant UI/system data access. Historical unknown professional/grant claims remain evidence, not fabricated local person/current privilege. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_individual_clinical_scopes_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_individual_clinical_scopes_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_individual_clinical_scopes_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_individual_clinical_scopes_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_individual_clinical_scopes_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_individual_clinical_scopes_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.
- `iam_individual_clinical_scopes_ix_7`: BTREE (data_space_id, access_scope_id) — referencing-side FK/guard lookup.
- `iam_individual_clinical_scopes_ix_8`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.
- `iam_individual_clinical_scopes_ix_9`: BTREE (sealed_by_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-clinical_scope_credential_links"></a>

## `iam.clinical_scope_credential_links`

Evidence/check actually supporting a clinical-scope decision.

**Public kind:** `CCL`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [clinical_scope_credential_link](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `individual_clinical_scope_id` | `uuid` | R / none | FK iam.individual_clinical_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | individual_clinical_scope_id |
| `professional_credential_id` | `uuid` | R / none | FK organisation.professional_credentials.id; No extra condition; preserve actual source/uncertainty and record rule below. | professional_credential_id |
| `credential_check_id` | `uuid` | O/C / none | FK organisation.credential_checks.id; No extra condition; preserve actual source/uncertainty and record rule below. | credential_check_id |
| `supported_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | supported_scope_note |

### Relationships and foreign keys

- `iam_clinical_scope_credential_links_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_clinical_scope_credential_links_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_8`: (data_space_id, individual_clinical_scope_id) → `iam.individual_clinical_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_9`: (data_space_id, professional_credential_id) → `organisation.professional_credentials` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_clinical_scope_credential_links_fk_10`: (data_space_id, credential_check_id) → `organisation.credential_checks` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_clinical_scope_credential_links_ck_1` (primary key): id.
- `iam_clinical_scope_credential_links_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_clinical_scope_credential_links_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_clinical_scope_credential_links_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_clinical_scope_credential_links_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_clinical_scope_credential_links_ck_6` (check): btrim(public_id) <> empty string.
- `iam_clinical_scope_credential_links_ck_7` (check): btrim(record_origin_code) <> empty string.
- `iam_clinical_scope_credential_links_ck_8` (check): btrim(supported_scope_note) <> empty string.
- `iam_clinical_scope_credential_links_ck_9` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_clinical_scope_credential_links_ck_10` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam-clinical_scope_credential_links-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-clinical_scope_credential_links-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-clinical_scope_credential_links-conditional-2`: Credential person must match scope person; check belongs to credential. Degree/registration/check alone not blanket practice or data access. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_clinical_scope_credential_links_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_clinical_scope_credential_links_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_clinical_scope_credential_links_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_clinical_scope_credential_links_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_clinical_scope_credential_links_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_clinical_scope_credential_links_ix_6`: BTREE (data_space_id, individual_clinical_scope_id) — referencing-side FK/guard lookup.
- `iam_clinical_scope_credential_links_ix_7`: BTREE (data_space_id, professional_credential_id) — referencing-side FK/guard lookup.
- `iam_clinical_scope_credential_links_ix_8`: BTREE (data_space_id, credential_check_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-access_restrictions"></a>

## `iam.access_restrictions`

An explicit scoped action/field restriction, different from an expired assignment.

**Public kind:** `RST`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [access_restriction](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `actor_id` | `uuid` | O/C / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | actor_id |
| `capability_definition_id` | `uuid` | R / none | FK iam.capability_definitions.id; No extra condition; preserve actual source/uncertainty and record rule below. | capability_definition_id |
| `restriction_extent_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | restriction_extent_code |
| `restriction_extent_code_version_id` | `uuid` | R / none | Version of restriction_extent vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `restricted_field_keys` | `jsonb` | O/C / none | Required for field extent; no empty=all inference. ARRAY of exactly {record_kind_key,field_key}; max 512 unique pairs, validated against platform.record_fields. Empty means none. No values, SQL or wildcard. | restricted_field_keys |
| `restriction_basis` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | restriction_basis |
| `authority_decision_id` | `uuid` | R / none | FK iam.authority_decisions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_decision_id |
| `effective_from_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_at |
| `effective_until_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_at |
| `restriction_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | restriction_state_code |
| `restriction_state_code_version_id` | `uuid` | R / none | Version of restriction_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `removal_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Required for asserted removal, not a caller checkbox. | removal_decision_id |

### Relationships and foreign keys

- `iam_access_restrictions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_access_restrictions_fk_2`: (restriction_extent_code_version_id, restriction_extent_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned restriction_extent code.
- `iam_access_restrictions_fk_3`: (restriction_state_code_version_id, restriction_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned restriction_state code.
- `iam_access_restrictions_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_10`: (data_space_id, access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_11`: (actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_12`: (capability_definition_id) → `iam.capability_definitions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_13`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_access_restrictions_fk_14`: (data_space_id, removal_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_access_restrictions_ck_1` (primary key): id.
- `iam_access_restrictions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_access_restrictions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_access_restrictions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_access_restrictions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_access_restrictions_ck_6` (check): (restriction_extent_code IS NULL) = (restriction_extent_code_version_id IS NULL).
- `iam_access_restrictions_ck_7` (check): (restriction_state_code IS NULL) = (restriction_state_code_version_id IS NULL).
- `iam_access_restrictions_ck_8` (check): btrim(public_id) <> empty string.
- `iam_access_restrictions_ck_9` (check): btrim(record_origin_code) <> empty string.
- `iam_access_restrictions_ck_10` (check): btrim(restriction_extent_code) <> empty string.
- `iam_access_restrictions_ck_11` (check): btrim(restriction_basis) <> empty string.
- `iam_access_restrictions_ck_12` (check): btrim(restriction_state_code) <> empty string.
- `iam_access_restrictions_ck_13` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `iam_access_restrictions_ck_14` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_access_restrictions_ck_15` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_access_restrictions_ck_16` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `iam_access_restrictions_ck_17` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.
- `iam-access_restrictions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-access_restrictions-guard-2`: VOC: restriction_extent_code_version_id must resolve a code-set version whose set_key is restriction_extent; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-access_restrictions-guard-3`: VOC: restriction_state_code_version_id must resolve a code-set version whose set_key is restriction_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-access_restrictions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-access_restrictions-conditional-2`: Required for field extent; no empty=all inference. ARRAY of exactly {record_kind_key,field_key}; max 512 unique pairs, validated against platform.record_fields. Empty means none. No values, SQL or wildcard. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-access_restrictions-conditional-3`: Required for asserted removal, not a caller checkbox. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-access_restrictions-conditional-4`: Applicable explicit restriction wins; scope and action known. Removing/revising restriction needs separate authority; old expired role is not an all-role denial. No client-supplied suspension flag accepted. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_access_restrictions_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_access_restrictions_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_access_restrictions_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_access_restrictions_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_access_restrictions_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_access_restrictions_ix_6`: BTREE (data_space_id, access_scope_id) — referencing-side FK/guard lookup.
- `iam_access_restrictions_ix_7`: BTREE (actor_id) — referencing-side FK/guard lookup.
- `iam_access_restrictions_ix_8`: BTREE (capability_definition_id) — referencing-side FK/guard lookup.
- `iam_access_restrictions_ix_9`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.
- `iam_access_restrictions_ix_10`: BTREE (data_space_id, removal_decision_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
