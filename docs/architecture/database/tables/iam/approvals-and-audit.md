# iam / approvals-and-audit tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="iam-authority_requests"></a>

## `iam.authority_requests`

Exact proposed sensitive command/effect with known revision and evidence.

**Public kind:** `ARQ`. **Scope:** business. **Creation group:** M40. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [authority_request](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `requestor_actor_id` | `uuid` | R / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | requestor_actor_id |
| `capability_definition_id` | `uuid` | R / none | FK iam.capability_definitions.id; No extra condition; preserve actual source/uncertainty and record rule below. | capability_definition_id |
| `access_scope_id` | `uuid` | R / none | FK iam.access_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | access_scope_id |
| `target_reference_id` | `uuid` | R / none | FK platform.record_references.id; No extra condition; preserve actual source/uncertainty and record rule below. Closed FK target-union reference; no unchecked entity_type/entity_id or dynamic SQL. | target_ref |
| `effect_revision_id` | `uuid` | R / none | FK iam.authority_effect_revisions.id; No extra condition; preserve actual source/uncertainty and record rule below. Exact immutable typed proposal and source material revision; not a generic JSON patch. | effect_revision_ref |
| `authority_policy_version_id` | `uuid` | R / none | FK iam.authority_policy_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_policy_version_id |
| `request_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | request_state_code |
| `request_state_code_version_id` | `uuid` | R / none | Version of authority_request_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `requested_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | requested_at |
| `request_reason` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | request_reason |

### Relationships and foreign keys

- `iam_authority_requests_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_authority_requests_fk_2`: (request_state_code_version_id, request_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned authority_request_state code.
- `iam_authority_requests_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_9`: (requestor_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_10`: (capability_definition_id) → `iam.capability_definitions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_11`: (data_space_id, access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_12`: (target_reference_id) → `platform.record_references` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_13`: (data_space_id, effect_revision_id) → `iam.authority_effect_revisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_requests_fk_14`: (data_space_id, authority_policy_version_id) → `iam.authority_policy_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_authority_requests_ck_1` (primary key): id.
- `iam_authority_requests_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_authority_requests_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_authority_requests_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_authority_requests_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_authority_requests_ck_6` (check): (request_state_code IS NULL) = (request_state_code_version_id IS NULL).
- `iam_authority_requests_ck_7` (check): btrim(public_id) <> empty string.
- `iam_authority_requests_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_authority_requests_ck_9` (check): btrim(request_state_code) <> empty string.
- `iam_authority_requests_ck_10` (check): btrim(request_reason) <> empty string.
- `iam_authority_requests_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_authority_requests_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_authority_requests_ck_13` (check): requested_at IS NULL OR isfinite(requested_at); unknown/open uses null, not infinity.
- `iam-authority_requests-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-authority_requests-guard-2`: VOC: request_state_code_version_id must resolve a code-set version whose set_key is authority_request_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-authority_requests-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_requests-conditional-2`: EffectRef is not arbitrary JSON/SQL or only a hash/summary; exact typed domain fields/source version must be retained and resolvable. Material change creates new revision/applicability, not silent reuse of an approval. The exact material effect includes referenced role-capability bindings, scope members, field projections and disclosure selection items as applicable, not merely the parent ID; preserve/freeze that full versioned meaning. Requestor names the real initiating principal, not whichever service performed the database write; a service acting for a human cannot erase that initiating/conflict context. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_authority_requests_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_authority_requests_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_authority_requests_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_authority_requests_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_authority_requests_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_authority_requests_ix_6`: BTREE (requestor_actor_id) — referencing-side FK/guard lookup.
- `iam_authority_requests_ix_7`: BTREE (capability_definition_id) — referencing-side FK/guard lookup.
- `iam_authority_requests_ix_8`: BTREE (data_space_id, access_scope_id) — referencing-side FK/guard lookup.
- `iam_authority_requests_ix_9`: BTREE (target_reference_id) — referencing-side FK/guard lookup.
- `iam_authority_requests_ix_10`: BTREE (data_space_id, effect_revision_id) — referencing-side FK/guard lookup.
- `iam_authority_requests_ix_11`: BTREE (data_space_id, authority_policy_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-authority_decisions"></a>

## `iam.authority_decisions`

Actual local accountable decision over one exact requested effect.

**Public kind:** `ADC`. **Scope:** business. **Creation group:** M40. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [authority_decision](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `authority_request_id` | `uuid` | R / none | FK iam.authority_requests.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_request_id |
| `effect_revision_id` | `uuid` | R / none | FK iam.authority_effect_revisions.id; No extra condition; preserve actual source/uncertainty and record rule below. Exact immutable typed proposal and source material revision; not a generic JSON patch. | effect_revision_ref |
| `deciding_actor_id` | `uuid` | R / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | deciding_actor_id |
| `authority_assignment_id` | `uuid` | O/C / none | FK iam.scoped_role_assignments.id; Required for a direct assignment path; if delegation supplied, its source path must match. Exactly one applicable direct, delegation or permitted bootstrap authority mode. | authority_assignment_id |
| `bounded_delegation_id` | `uuid` | O/C / none | FK iam.bounded_delegations.id; No extra condition; preserve actual source/uncertainty and record rule below. | bounded_delegation_id |
| `bootstrap_authority_event_id` | `uuid` | O/C / none | FK iam.bootstrap_authority_events.id; Only for permitted initial setup and no existing ordinary authority path; never arbitrary normal-action fallback. | bootstrap_authority_event_id |
| `decision_outcome_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | decision_outcome_code |
| `decision_outcome_code_version_id` | `uuid` | R / none | Version of authority_decision_outcome vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `decided_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | decided_at |
| `decision_reason` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | decision_reason |
| `conflict_check_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | conflict_check_code |
| `conflict_check_code_version_id` | `uuid` | R / none | Version of approval_conflict_check vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `valid_until_at` | `timestamptz(6)` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | valid_until_at |

### Relationships and foreign keys

- `iam_authority_decisions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_authority_decisions_fk_2`: (decision_outcome_code_version_id, decision_outcome_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned authority_decision_outcome code.
- `iam_authority_decisions_fk_3`: (conflict_check_code_version_id, conflict_check_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned approval_conflict_check code.
- `iam_authority_decisions_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_10`: (data_space_id, authority_request_id) → `iam.authority_requests` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_11`: (data_space_id, effect_revision_id) → `iam.authority_effect_revisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_12`: (deciding_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_13`: (data_space_id, authority_assignment_id) → `iam.scoped_role_assignments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_14`: (data_space_id, bounded_delegation_id) → `iam.bounded_delegations` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_decisions_fk_15`: (data_space_id, bootstrap_authority_event_id) → `iam.bootstrap_authority_events` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_authority_decisions_ck_1` (primary key): id.
- `iam_authority_decisions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_authority_decisions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_authority_decisions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_authority_decisions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_authority_decisions_ck_6` (check): (decision_outcome_code IS NULL) = (decision_outcome_code_version_id IS NULL).
- `iam_authority_decisions_ck_7` (check): (conflict_check_code IS NULL) = (conflict_check_code_version_id IS NULL).
- `iam_authority_decisions_ck_8` (check): btrim(public_id) <> empty string.
- `iam_authority_decisions_ck_9` (check): btrim(record_origin_code) <> empty string.
- `iam_authority_decisions_ck_10` (check): btrim(decision_outcome_code) <> empty string.
- `iam_authority_decisions_ck_11` (check): btrim(decision_reason) <> empty string.
- `iam_authority_decisions_ck_12` (check): btrim(conflict_check_code) <> empty string.
- `iam_authority_decisions_ck_13` (check): valid_until_at IS NULL OR decided_at IS NULL OR valid_until_at >= decided_at.
- `iam_authority_decisions_ck_14` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_authority_decisions_ck_15` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_authority_decisions_ck_16` (check): decided_at IS NULL OR isfinite(decided_at); unknown/open uses null, not infinity.
- `iam_authority_decisions_ck_17` (check): valid_until_at IS NULL OR isfinite(valid_until_at); unknown/open uses null, not infinity.
- `iam-authority_decisions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-authority_decisions-guard-2`: VOC: decision_outcome_code_version_id must resolve a code-set version whose set_key is authority_decision_outcome; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-authority_decisions-guard-3`: VOC: conflict_check_code_version_id must resolve a code-set version whose set_key is approval_conflict_check; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-authority_decisions-guard-4`: Direct path: matching deciding actor assignment with no bootstrap/delegation. Delegated path: delegation belongs to deciding actor and any supplied assignment is its exact source. Bootstrap path: no direct/delegation, event matches actor/setup-only effect/time. Exactly one applicable path; request/effect unchanged and conflicts checked.
- `iam-authority_decisions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_decisions-conditional-2`: Required for a direct assignment path; if delegation supplied, its source path must match. Exactly one applicable direct, delegation or permitted bootstrap authority mode. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_decisions-conditional-3`: Only for permitted initial setup and no existing ordinary authority path; never arbitrary normal-action fallback. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-authority_decisions-conditional-4`: Decision request/effect/policy/scope and current duty match. Sensitive requester/beneficiary independence applied per policy. Importing an outside approval never manufactures local actor/delegation. The authority path must be explicitly resolved: direct assignment belongs to deciding actor, delegation names that actor and matching source, or bootstrap event names the actual actor and allowed setup-only effect. No combining unrelated paths. Precisely: bootstrap path excludes direct/delegation references; delegated path names a delegation for the deciding actor and any supplied assignment equals its source; otherwise direct assignment belongs to the deciding actor. A decision is not authorised by an unrelated valid assignment. Independence checks evaluate the actual initiating/deciding/delegating principals and applicable beneficiary conflict, not merely unequal actor UUIDs, logins or role names. A service account cannot launder self-approval; unresolved material conflict routes clarification rather than fabricated approval. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_authority_decisions_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_authority_decisions_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_authority_decisions_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_authority_decisions_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_authority_decisions_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_authority_decisions_ix_6`: BTREE (data_space_id, authority_request_id) — referencing-side FK/guard lookup.
- `iam_authority_decisions_ix_7`: BTREE (data_space_id, effect_revision_id) — referencing-side FK/guard lookup.
- `iam_authority_decisions_ix_8`: BTREE (deciding_actor_id) — referencing-side FK/guard lookup.
- `iam_authority_decisions_ix_9`: BTREE (data_space_id, authority_assignment_id) — referencing-side FK/guard lookup.
- `iam_authority_decisions_ix_10`: BTREE (data_space_id, bounded_delegation_id) — referencing-side FK/guard lookup.
- `iam_authority_decisions_ix_11`: BTREE (data_space_id, bootstrap_authority_event_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-approved_execution_events"></a>

## `iam.approved_execution_events`

Actual protected instruction/result, separate from approving it.

**Public kind:** `AEX`. **Scope:** business. **Creation group:** M40. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [approved_execution_event](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `authority_decision_id` | `uuid` | R / none | FK iam.authority_decisions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_decision_id |
| `effect_revision_id` | `uuid` | R / none | FK iam.authority_effect_revisions.id; No extra condition; preserve actual source/uncertainty and record rule below. Exact immutable typed proposal and source material revision; not a generic JSON patch. | effect_revision_ref |
| `executing_actor_id` | `uuid` | R / none | FK iam.actors.id; No extra condition; preserve actual source/uncertainty and record rule below. | executing_actor_id |
| `logical_operation_key` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | logical_operation_key |
| `execution_result_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | execution_result_code |
| `execution_result_code_version_id` | `uuid` | R / none | Version of execution_result vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `instructed_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | instructed_at |
| `confirmed_at` | `timestamptz(6)` | O/C / none | Required for locally confirmed execution milestone with actual result evidence. Outside event time/partial date remains separately in source evidence/domain facts; do not substitute this observation time for it. | confirmed_at |
| `result_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | result_evidence_version_id |
| `result_evidence_note` | `text` | O/C / none | Required for confirmation without linked evidence; never infer success from approved state. | result_evidence_note |
| `logical_operation_id` | `uuid` | R / none | FK platform.logical_operations.id; Actual local operation; key/effect/decision must match | physical refinement |

### Relationships and foreign keys

- `iam_approved_execution_events_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_approved_execution_events_fk_2`: (execution_result_code_version_id, execution_result_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned execution_result code.
- `iam_approved_execution_events_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_9`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_10`: (data_space_id, effect_revision_id) → `iam.authority_effect_revisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_11`: (executing_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_12`: (data_space_id, result_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_approved_execution_events_fk_13`: (logical_operation_id) → `platform.logical_operations` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_approved_execution_events_ck_1` (primary key): id.
- `iam_approved_execution_events_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_approved_execution_events_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_approved_execution_events_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_approved_execution_events_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_approved_execution_events_ck_6` (check): (execution_result_code IS NULL) = (execution_result_code_version_id IS NULL).
- `iam_approved_execution_events_ck_7` (check): btrim(public_id) <> empty string.
- `iam_approved_execution_events_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_approved_execution_events_ck_9` (check): btrim(logical_operation_key) <> empty string.
- `iam_approved_execution_events_ck_10` (check): btrim(execution_result_code) <> empty string.
- `iam_approved_execution_events_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_approved_execution_events_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_approved_execution_events_ck_13` (check): instructed_at IS NULL OR isfinite(instructed_at); unknown/open uses null, not infinity.
- `iam_approved_execution_events_ck_14` (check): confirmed_at IS NULL OR isfinite(confirmed_at); unknown/open uses null, not infinity.
- `iam-approved_execution_events-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-approved_execution_events-guard-2`: VOC: execution_result_code_version_id must resolve a code-set version whose set_key is execution_result; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-approved_execution_events-guard-3`: Decision/request/proposal/operation match; locally confirmed requires confirmed_at plus actual linked evidence or result_evidence_note. Approval or transport success is not execution confirmation.
- `iam-approved_execution_events-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-approved_execution_events-conditional-2`: Required for locally confirmed execution milestone with actual result evidence. Outside event time/partial date remains separately in source evidence/domain facts; do not substitute this observation time for it. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-approved_execution_events-conditional-3`: Required for confirmation without linked evidence; never infer success from approved state. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-approved_execution_events-conditional-4`: Recheck active authority/effect/limits/prior result before side effect; network send not made atomic by a SQL transaction. G21/G22full operation/attempt contract still needed before live effects. Actual outside events without this local decision remain sourced domain facts, not fabricated execution rows. Source confirmation time may be external; local actor/time metadata binds the actual recorder, not an invented provider employee. Never claim exact confirmation time if only date/uncertain source is known; preserve actual fact/evidence through the domain source path instead. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_approved_execution_events_ix_1`: UNIQUE (data_space_id, effect_revision_id, logical_operation_id) — business uniqueness.
- `iam_approved_execution_events_ix_2`: UNIQUE (data_space_id, effect_revision_id) WHERE execution_result_code = 'confirmed' — at most one confirmed local effect execution.
- `iam_approved_execution_events_ix_3`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_approved_execution_events_ix_4`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_approved_execution_events_ix_5`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_approved_execution_events_ix_6`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_approved_execution_events_ix_7`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_approved_execution_events_ix_8`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.
- `iam_approved_execution_events_ix_9`: BTREE (executing_actor_id) — referencing-side FK/guard lookup.
- `iam_approved_execution_events_ix_10`: BTREE (data_space_id, result_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_approved_execution_events_ix_11`: BTREE (logical_operation_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-action_audit_events"></a>

## `iam.action_audit_events`

Minimal trusted action provenance without dumping protected domain values into logs.

**Public kind:** `AUD`. **Scope:** business. **Creation group:** M40. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [action_audit_event](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `capability_definition_id` | `uuid` | R / none | FK iam.capability_definitions.id; No extra condition; preserve actual source/uncertainty and record rule below. | capability_definition_id |
| `target_reference_id` | `uuid` | O/C / none | FK platform.record_references.id; No extra condition; preserve actual source/uncertainty and record rule below. Closed FK target-union reference; no unchecked entity_type/entity_id or dynamic SQL. | target_ref |
| `access_scope_id` | `uuid` | O/C / none | FK iam.access_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | access_scope_id |
| `occurred_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | occurred_at |
| `audit_outcome_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | audit_outcome_code |
| `audit_outcome_code_version_id` | `uuid` | R / none | Version of audit_outcome vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `logical_operation_key` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | logical_operation_key |
| `changed_field_keys` | `jsonb` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. ARRAY of exactly {record_kind_key,field_key}; max 512 unique pairs, validated against platform.record_fields. Empty means none. No values, SQL or wildcard. | changed_field_keys |
| `authority_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; No extra condition; preserve actual source/uncertainty and record rule below. | authority_decision_id |
| `safe_reason_code` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | safe_reason_code |
| `logical_operation_id` | `uuid` | O/C / none | FK platform.logical_operations.id; Actual known operation; unknown target/request does not justify a fake UUID | physical refinement |

### Relationships and foreign keys

- `iam_action_audit_events_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_action_audit_events_fk_2`: (audit_outcome_code_version_id, audit_outcome_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned audit_outcome code.
- `iam_action_audit_events_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_9`: (actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_10`: (capability_definition_id) → `iam.capability_definitions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_11`: (target_reference_id) → `platform.record_references` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_12`: (data_space_id, access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_13`: (data_space_id, authority_decision_id) → `iam.authority_decisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_action_audit_events_fk_14`: (logical_operation_id) → `platform.logical_operations` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_action_audit_events_ck_1` (primary key): id.
- `iam_action_audit_events_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_action_audit_events_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_action_audit_events_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_action_audit_events_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_action_audit_events_ck_6` (check): (audit_outcome_code IS NULL) = (audit_outcome_code_version_id IS NULL).
- `iam_action_audit_events_ck_7` (check): btrim(public_id) <> empty string.
- `iam_action_audit_events_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_action_audit_events_ck_9` (check): btrim(audit_outcome_code) <> empty string.
- `iam_action_audit_events_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_action_audit_events_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_action_audit_events_ck_12` (check): occurred_at IS NULL OR isfinite(occurred_at); unknown/open uses null, not infinity.
- `iam-action_audit_events-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-action_audit_events-guard-2`: VOC: audit_outcome_code_version_id must resolve a code-set version whose set_key is audit_outcome; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-action_audit_events-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-action_audit_events-conditional-2`: No caller-editable audit actor or log deletion. Absence of known target does not require fake ID; denied-request logging does not prove a successful clinical/financial action. Retention and high-volume physical storage remain later. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_action_audit_events_ix_1`: BTREE (data_space_id, occurred_at, id) — bounded scoped operational read.
- `iam_action_audit_events_ix_2`: BTREE (data_space_id, actor_id, occurred_at, id) — bounded scoped operational read.
- `iam_action_audit_events_ix_3`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_action_audit_events_ix_4`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_action_audit_events_ix_5`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_action_audit_events_ix_6`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_action_audit_events_ix_7`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_action_audit_events_ix_8`: BTREE (actor_id) — referencing-side FK/guard lookup.
- `iam_action_audit_events_ix_9`: BTREE (capability_definition_id) — referencing-side FK/guard lookup.
- `iam_action_audit_events_ix_10`: BTREE (target_reference_id) — referencing-side FK/guard lookup.
- `iam_action_audit_events_ix_11`: BTREE (data_space_id, access_scope_id) — referencing-side FK/guard lookup.
- `iam_action_audit_events_ix_12`: BTREE (data_space_id, authority_decision_id) — referencing-side FK/guard lookup.
- `iam_action_audit_events_ix_13`: BTREE (logical_operation_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-bootstrap_authority_events"></a>

## `iam.bootstrap_authority_events`

Explicit one-time attributable authority for initial bounded setup, not a runtime bypass.

**Public kind:** `BST`. **Scope:** business. **Creation group:** M40. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [bootstrap_authority_event](../../../../platform/access/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `record_authority_scope_id` | `uuid` | R / none | FK organisation.record_authority_scopes.id; No extra condition; preserve actual source/uncertainty and record rule below. | record_authority_scope_id |
| `trusted_operator_basis` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | trusted_operator_basis |
| `allowed_setup_action_keys` | `text[]` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. At most 128 unique implemented capability keys; DB guard resolves every element and setup-only effect limits. | allowed_setup_action_keys |
| `recorded_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | recorded_at |
| `expires_at` | `timestamptz(6)` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | expires_at |
| `bootstrap_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | bootstrap_state_code |
| `bootstrap_state_code_version_id` | `uuid` | R / none | Version of bootstrap_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `basis_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; No extra condition; preserve actual source/uncertainty and record rule below. | basis_evidence_version_id |

### Relationships and foreign keys

- `iam_bootstrap_authority_events_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `iam_bootstrap_authority_events_fk_2`: (bootstrap_state_code_version_id, bootstrap_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned bootstrap_state code.
- `iam_bootstrap_authority_events_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_9`: (actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_10`: (data_space_id, record_authority_scope_id) → `organisation.record_authority_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_bootstrap_authority_events_fk_11`: (data_space_id, basis_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_bootstrap_authority_events_ck_1` (primary key): id.
- `iam_bootstrap_authority_events_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_bootstrap_authority_events_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_bootstrap_authority_events_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_bootstrap_authority_events_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `iam_bootstrap_authority_events_ck_6` (check): (bootstrap_state_code IS NULL) = (bootstrap_state_code_version_id IS NULL).
- `iam_bootstrap_authority_events_ck_7` (check): btrim(public_id) <> empty string.
- `iam_bootstrap_authority_events_ck_8` (check): btrim(record_origin_code) <> empty string.
- `iam_bootstrap_authority_events_ck_9` (check): btrim(trusted_operator_basis) <> empty string.
- `iam_bootstrap_authority_events_ck_10` (check): btrim(bootstrap_state_code) <> empty string.
- `iam_bootstrap_authority_events_ck_11` (check): expires_at IS NULL OR recorded_at IS NULL OR expires_at >= recorded_at.
- `iam_bootstrap_authority_events_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_bootstrap_authority_events_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_bootstrap_authority_events_ck_14` (check): recorded_at IS NULL OR isfinite(recorded_at); unknown/open uses null, not infinity.
- `iam_bootstrap_authority_events_ck_15` (check): expires_at IS NULL OR isfinite(expires_at); unknown/open uses null, not infinity.
- `iam-bootstrap_authority_events-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-bootstrap_authority_events-guard-2`: VOC: bootstrap_state_code_version_id must resolve a code-set version whose set_key is bootstrap_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `iam-bootstrap_authority_events-guard-3`: expires_at > recorded_at and <= recorded_at + 30 minutes. Actor/scope/allowlist must match the separately trusted commissioning. Completed/revoked/expired windows cannot provision new effects.
- `iam-bootstrap_authority_events-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `iam-bootstrap_authority_events-conditional-2`: Only a separately trusted setup procedure can record/apply this event after actual identity/operator verification. No clinical signing, payout, universal support or general request-time fallback. Consume/limit specific decisions under one explicit scope and window; preserve exact audit writer. No bootstrap project/user is created by this document. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_bootstrap_authority_events_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_bootstrap_authority_events_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_bootstrap_authority_events_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_bootstrap_authority_events_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `iam_bootstrap_authority_events_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `iam_bootstrap_authority_events_ix_6`: BTREE (actor_id) — referencing-side FK/guard lookup.
- `iam_bootstrap_authority_events_ix_7`: BTREE (data_space_id, record_authority_scope_id) — referencing-side FK/guard lookup.
- `iam_bootstrap_authority_events_ix_8`: BTREE (data_space_id, basis_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="iam-authority_effect_revisions"></a>

## `iam.authority_effect_revisions`

Immutable typed sensitive-effect proposal; concrete replacement for EffectRef, no arbitrary JSON patch.

**Public kind:** `EFR`. **Scope:** business. **Creation group:** M40. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Physical refinement:** @authority_effect_revision; see [refinements](../../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `effect_contract_key` | `text` | R / none | One of the explicitly supported first-slice effect contracts | physical refinement |
| `revision_number` | `integer` | R / none | Positive revision; new record for material changes | physical refinement |
| `target_reference_id` | `uuid` | R / none | FK platform.record_references.id; Exact target owner/version | physical refinement |
| `target_material_revision` | `bigint` | O/C / none | Required for publication/acceptance of versioned target content | physical refinement |
| `proposed_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Grant beneficiary where applicable | physical refinement |
| `proposed_role_version_id` | `uuid` | O/C / none | FK iam.role_template_versions.id; Exact frozen role version for a grant | physical refinement |
| `proposed_access_scope_id` | `uuid` | O/C / none | FK iam.access_scopes.id; Exact frozen scope/member set for a grant | physical refinement |
| `proposed_effective_from_at` | `timestamptz(6)` | O/C / none | Required for a new active grant | physical refinement |
| `proposed_effective_until_at` | `timestamptz(6)` | O/C / none | Explicit end where supplied/policy requires | physical refinement |
| `supersedes_effect_id` | `uuid` | O/C / none | FK iam.authority_effect_revisions.id; Prior proposal, never self or cyclic | physical refinement |
| `proposal_reason` | `text` | R / none | Actual intended effect and basis | physical refinement |

### Relationships and foreign keys

- `iam_authority_effect_revisions_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_4`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_5`: (target_reference_id) → `platform.record_references` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_6`: (proposed_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_7`: (data_space_id, proposed_role_version_id) → `iam.role_template_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_8`: (data_space_id, proposed_access_scope_id) → `iam.access_scopes` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `iam_authority_effect_revisions_fk_9`: (data_space_id, supersedes_effect_id) → `iam.authority_effect_revisions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `iam_authority_effect_revisions_ck_1` (primary key): id.
- `iam_authority_effect_revisions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `iam_authority_effect_revisions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `iam_authority_effect_revisions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `iam_authority_effect_revisions_ck_5` (check): btrim(public_id) <> empty string.
- `iam_authority_effect_revisions_ck_6` (check): btrim(effect_contract_key) <> empty string.
- `iam_authority_effect_revisions_ck_7` (check): btrim(proposal_reason) <> empty string.
- `iam_authority_effect_revisions_ck_8` (check): revision_number > 0.
- `iam_authority_effect_revisions_ck_9` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `iam_authority_effect_revisions_ck_10` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `iam_authority_effect_revisions_ck_11` (check): proposed_effective_from_at IS NULL OR isfinite(proposed_effective_from_at); unknown/open uses null, not infinity.
- `iam_authority_effect_revisions_ck_12` (check): proposed_effective_until_at IS NULL OR isfinite(proposed_effective_until_at); unknown/open uses null, not infinity.
- `iam-authority_effect_revisions-guard-1`: First-slice contracts: role_assignment.grant.v1, role_assignment.end.v1, role_version.publish.v1, policy_version.publish.v1, clinical_scope.accept.v1, restriction.apply.v1, restriction.remove.v1, operating_scope.accept.v1. Other financial/disclosure effects are disabled, not arbitrary JSON.
- `iam-authority_effect_revisions-guard-2`: For grant: proposed actor/role/scope/start required; source target is that exact actor; frozen referenced role/scope/projection/member content required. For end/publication/acceptance/restriction: target concrete kind and frozen material revision required; grant tuple is null. Never infer the effect from a hash alone.
- `iam-authority_effect_revisions-guard-3`: Seal referenced semantic content before submission: no changed child bindings/scope members/field lists under an existing material revision. New material input needs a new proposal/decision; conflict and requester/beneficiary rules apply.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `iam_authority_effect_revisions_ix_1`: UNIQUE (data_space_id, target_reference_id, effect_contract_key, revision_number) — business uniqueness.
- `iam_authority_effect_revisions_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `iam_authority_effect_revisions_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `iam_authority_effect_revisions_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `iam_authority_effect_revisions_ix_5`: BTREE (target_reference_id) — referencing-side FK/guard lookup.
- `iam_authority_effect_revisions_ix_6`: BTREE (proposed_actor_id) — referencing-side FK/guard lookup.
- `iam_authority_effect_revisions_ix_7`: BTREE (data_space_id, proposed_role_version_id) — referencing-side FK/guard lookup.
- `iam_authority_effect_revisions_ix_8`: BTREE (data_space_id, proposed_access_scope_id) — referencing-side FK/guard lookup.
- `iam_authority_effect_revisions_ix_9`: BTREE (data_space_id, supersedes_effect_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
