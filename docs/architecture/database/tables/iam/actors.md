# iam / actors tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="iam-actors"></a>

## `iam.actors`

Actual local human/service writer identity, distinct from a clinician/source subject.

**Public kind:** `ACT`. **Scope:** global. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [actor](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `record_origin_code` | `text` | R / none | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. | record_origin_code |
| `record_origin_code_version_id` | `uuid` | R / none | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No additional requiredness condition; preserve actual source meaning. | source_issuer_party_id |
| `source_issuer_label` | `text` | O/C / none | Required with source_record_ref if source_issuer_party_id is absent. | source_issuer_label |
| `source_record_ref` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_record_ref |
| `source_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. | source_evidence_version_id |
| `source_author_label` | `text` | O/C / none | Preserve exact attribution/uncertainty; not created_by. | source_author_label |
| `actor_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | actor_kind_code |
| `actor_kind_code_version_id` | `uuid` | R / none | Version of actor_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `actor_label` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | actor_label |
| `actor_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | actor_state_code |
| `actor_state_code_version_id` | `uuid` | R / none | Version of actor_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `service_identity_ref` | `text` | O/C / none | Required for service actor; not a secret/token. | service_identity_ref |
| `bootstrap_basis_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | bootstrap_basis_note |

### Relationships and foreign keys

- `iam_actors_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_actors_fk_2`: (actor_kind_code_version_id, actor_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned actor_kind code.
- `iam_actors_fk_3`: (actor_state_code_version_id, actor_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned actor_state code.
- `iam_actors_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_actors_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_actors_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_actors_fk_7`: (source_issuer_party_id) → `organisation.parties` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_actors_fk_8`: (source_evidence_version_id) → `records.evidence_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_actors_ck_1` (primary key): id.
- `iam_actors_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_actors_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_actors_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_actors_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_actors_ck_6` (check): (actor_kind_code IS NULL) = (actor_kind_code_version_id IS NULL).
- `iam_actors_ck_7` (check): (actor_state_code IS NULL) = (actor_state_code_version_id IS NULL).
- `iam_actors_ck_8` (check): btrim(public_id) <> empty string.
- `iam_actors_ck_9` (check): btrim(record_origin_code) <> empty string.
- `iam_actors_ck_10` (check): btrim(actor_kind_code) <> empty string.
- `iam_actors_ck_11` (check): btrim(actor_label) <> empty string.
- `iam_actors_ck_12` (check): btrim(actor_state_code) <> empty string.
- `iam_actors_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_actors_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam-actors-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-actors-guard-2`: VOC: actor_kind_code_version_id must resolve a code-set version whose set_key is actor_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-actors-guard-3`: VOC: actor_state_code_version_id must resolve a code-set version whose set_key is actor_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-actors-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-actors-conditional-2`: Required for service actor; not a secret/token. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-actors-conditional-3`: Every new write has a real actor. Initial actor may self-reference common audit columns only for a real verified principal created via an explicit trusted bootstrap, not an invented user; no automatic clinical or broad runtime grant. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_actors_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_actors_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_actors_ix_3`: BTREE (source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_actors_ix_4`: BTREE (source_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-auth_identity_bindings"></a>

## `iam.auth_identity_bindings`

Verified authentication-subject to local actor mapping; email/phone not identity key.

**Public kind:** `AIB`. **Scope:** global. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [auth_identity_binding](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `record_origin_code` | `text` | R / none | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. | record_origin_code |
| `record_origin_code_version_id` | `uuid` | R / none | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No additional requiredness condition; preserve actual source meaning. | source_issuer_party_id |
| `source_issuer_label` | `text` | O/C / none | Required with source_record_ref if source_issuer_party_id is absent. | source_issuer_label |
| `source_record_ref` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_record_ref |
| `source_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. | source_evidence_version_id |
| `source_author_label` | `text` | O/C / none | Preserve exact attribution/uncertainty; not created_by. | source_author_label |
| `actor_id` | `uuid` | R / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | actor_id |
| `auth_issuer` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | auth_issuer |
| `auth_subject` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | auth_subject |
| `binding_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | binding_state_code |
| `binding_state_code_version_id` | `uuid` | R / none | Version of identity_binding_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `verified_at` | `timestamptz(6)` | O/C / none | Required for accepted binding. | verified_at |
| `verified_by_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Required for accepted binding; actual authentication evidence needed. | verified_by_actor_id |
| `ended_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | ended_at |

### Relationships and foreign keys

- `iam_auth_identity_bindings_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_auth_identity_bindings_fk_2`: (binding_state_code_version_id, binding_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned identity_binding_state code.
- `iam_auth_identity_bindings_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_auth_identity_bindings_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_auth_identity_bindings_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_auth_identity_bindings_fk_6`: (source_issuer_party_id) → `organisation.parties` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_auth_identity_bindings_fk_7`: (source_evidence_version_id) → `records.evidence_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_auth_identity_bindings_fk_8`: (actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_auth_identity_bindings_fk_9`: (verified_by_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_auth_identity_bindings_ck_1` (primary key): id.
- `iam_auth_identity_bindings_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_auth_identity_bindings_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_auth_identity_bindings_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_auth_identity_bindings_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_auth_identity_bindings_ck_6` (check): (binding_state_code IS NULL) = (binding_state_code_version_id IS NULL).
- `iam_auth_identity_bindings_ck_7` (check): btrim(public_id) <> empty string.
- `iam_auth_identity_bindings_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_auth_identity_bindings_ck_9` (check): btrim(auth_issuer) <> empty string.
- `iam_auth_identity_bindings_ck_10` (check): btrim(auth_subject) <> empty string.
- `iam_auth_identity_bindings_ck_11` (check): btrim(binding_state_code) <> empty string.
- `iam_auth_identity_bindings_ck_12` (check): ended_at IS NULL OR verified_at IS NULL OR ended_at >= verified_at.
- `iam_auth_identity_bindings_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_auth_identity_bindings_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_auth_identity_bindings_ck_15` (check): verified_at IS NULL OR isfinite(verified_at); unknown/open uses null, not infinity.
- `iam_auth_identity_bindings_ck_16` (check): ended_at IS NULL OR isfinite(ended_at); unknown/open uses null, not infinity.
- `iam-auth_identity_bindings-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-auth_identity_bindings-guard-2`: VOC: binding_state_code_version_id must resolve a code-set version whose set_key is identity_binding_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-auth_identity_bindings-guard-3`: Unique accepted active issuer+subject binding. Email/phone/metadata are not binding keys or grants. Verify actual provider identity before binding; no local FK/version constraint rewrites provider subjects.
- `iam-auth_identity_bindings-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-auth_identity_bindings-conditional-2`: Required for accepted binding. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-auth_identity_bindings-conditional-3`: Required for accepted binding; actual authentication evidence needed. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-auth_identity_bindings-conditional-4`: One active issuer+subject cannot silently point to multiple actors. Linked provider/email change cannot merge people/clinical records; Supabase managed Auth remains outside our actor table. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_auth_identity_bindings_ix_1`: UNIQUE (auth_issuer, auth_subject) WHERE ended_at IS NULL — one non-ended binding per verified provider subject.
- `iam_auth_identity_bindings_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_auth_identity_bindings_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_auth_identity_bindings_ix_4`: BTREE (source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_auth_identity_bindings_ix_5`: BTREE (source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_auth_identity_bindings_ix_6`: BTREE (actor_id) — referencing-side FK/guard lookup.
- `iam_auth_identity_bindings_ix_7`: BTREE (verified_by_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-capability_definitions"></a>

## `iam.capability_definitions`

Stable domain/resource/action contract referenced by executable handlers and governed role data.

**Public kind:** `CAP`. **Scope:** global. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [capability_definition](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `record_origin_code` | `text` | R / none | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. | record_origin_code |
| `record_origin_code_version_id` | `uuid` | R / none | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No additional requiredness condition; preserve actual source meaning. | source_issuer_party_id |
| `source_issuer_label` | `text` | O/C / none | Required with source_record_ref if source_issuer_party_id is absent. | source_issuer_label |
| `source_record_ref` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_record_ref |
| `source_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. | source_evidence_version_id |
| `source_author_label` | `text` | O/C / none | Preserve exact attribution/uncertainty; not created_by. | source_author_label |
| `capability_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | capability_key |
| `domain_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | domain_key |
| `resource_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | resource_key |
| `action_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | action_key |
| `description` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | description |
| `is_sensitive` | `boolean` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | is_sensitive |
| `code_contract_revision` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | code_contract_revision |

### Relationships and foreign keys

- `iam_capability_definitions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_capability_definitions_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_capability_definitions_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_capability_definitions_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_capability_definitions_fk_5`: (source_issuer_party_id) → `organisation.parties` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_capability_definitions_fk_6`: (source_evidence_version_id) → `records.evidence_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_capability_definitions_ck_1` (primary key): id.
- `iam_capability_definitions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_capability_definitions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_capability_definitions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_capability_definitions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_capability_definitions_ck_6` (check): btrim(public_id) <> empty string.
- `iam_capability_definitions_ck_7` (check): btrim(record_origin_code) <> empty string.
- `iam_capability_definitions_ck_8` (check): btrim(capability_key) <> empty string.
- `iam_capability_definitions_ck_9` (check): btrim(domain_key) <> empty string.
- `iam_capability_definitions_ck_10` (check): btrim(resource_key) <> empty string.
- `iam_capability_definitions_ck_11` (check): btrim(action_key) <> empty string.
- `iam_capability_definitions_ck_12` (check): btrim(description) <> empty string.
- `iam_capability_definitions_ck_13` (check): btrim(code_contract_revision) <> empty string.
- `iam_capability_definitions_ck_14` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_capability_definitions_ck_15` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam-capability_definitions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-capability_definitions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-capability_definitions-conditional-2`: Key must match reviewed namespace parts and known command registry; adding a row cannot create executable authority. No blanket admin or source metadata role. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_capability_definitions_ix_1`: UNIQUE (capability_key) — business uniqueness.
- `iam_capability_definitions_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_capability_definitions_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_capability_definitions_ix_4`: BTREE (source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_capability_definitions_ix_5`: BTREE (source_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
