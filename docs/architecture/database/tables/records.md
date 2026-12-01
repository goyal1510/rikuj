# records tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../common-and-types.md); the full expanded column list is in [specification.json](../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="records-evidence_versions"></a>

## `records.evidence_versions`

One particular source note/image/report version and provenance, not the real event.

**Public kind:** `DOC`. **Scope:** business. **Creation group:** M30. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [evidence_version](../../../domains/clinical-care/dictionary/evidence-and-review.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `evidence_kind_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | evidence_kind_code |
| `evidence_kind_code_version_id` | `uuid` | R / none | Version of evidence_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `source_reference` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_reference |
| `source_issuer` | `text` | O/C / none | Required with source_reference. | source_issuer |
| `version_label` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | version_label |
| `source_issued_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_issued_at |
| `source_issued_on` | `date` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_issued_on |
| `received_at` | `timestamptz(6)` | O/C / none | No additional requiredness condition; preserve actual source meaning. | received_at |
| `storage_object_id` | `uuid` | O/C / none | No additional requiredness condition; preserve actual source meaning. First-slice CHECK: storage_object_id IS NULL; managed-object activation requires P1.7 contract, no managed-table FK. | storage_object_id |
| `narrative_text` | `text` | O/C / none | Require storage object, meaningful source locator, or narrative; not an empty fake file. | narrative_text |
| `source_locator` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_locator |
| `source_author_person_id` | `uuid` | O/C / none | FK identity.persons.id; No additional requiredness condition; preserve actual source meaning. | source_author_person_id |
| `source_author_label` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | source_author_label |

### Relationships and foreign keys

- `records_evidence_versions_fk_1`: (subject_basis_code_version_id, subject_basis_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned subject_basis code.
- `records_evidence_versions_fk_2`: (evidence_kind_code_version_id, evidence_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned evidence_kind code.
- `records_evidence_versions_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `records_evidence_versions_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `records_evidence_versions_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `records_evidence_versions_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `records_evidence_versions_fk_7`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `records_evidence_versions_fk_8`: (data_space_id, subject_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `records_evidence_versions_fk_9`: (data_space_id, source_author_person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `records_evidence_versions_ck_1` (primary key): id.
- `records_evidence_versions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `records_evidence_versions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `records_evidence_versions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `records_evidence_versions_ck_5` (check): (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL).
- `records_evidence_versions_ck_6` (check): (evidence_kind_code IS NULL) = (evidence_kind_code_version_id IS NULL).
- `records_evidence_versions_ck_7` (check): btrim(public_id) <> empty string.
- `records_evidence_versions_ck_8` (check): btrim(subject_basis_code) <> empty string.
- `records_evidence_versions_ck_9` (check): btrim(evidence_kind_code) <> empty string.
- `records_evidence_versions_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `records_evidence_versions_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `records_evidence_versions_ck_12` (check): source_issued_at IS NULL OR isfinite(source_issued_at); unknown/open uses null, not infinity.
- `records_evidence_versions_ck_13` (check): source_issued_on IS NULL OR isfinite(source_issued_on); unknown/open uses null, not infinity.
- `records_evidence_versions_ck_14` (check): received_at IS NULL OR isfinite(received_at); unknown/open uses null, not infinity.
- `records-evidence_versions-guard-1`: VOC: subject_basis_code_version_id must resolve a code-set version whose set_key is subject_basis; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `records-evidence_versions-guard-2`: VOC: evidence_kind_code_version_id must resolve a code-set version whose set_key is evidence_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `records-evidence_versions-guard-3`: Require meaningful narrative OR source_locator in this cut; storage_object_id must remain null until the separately designed P1.7 file boundary is enabled. Do not invent a storage object or claim content reviewed/attested from receipt.
- `records-evidence_versions-guard-4`: No self-source evidence/provenance loop. Native source-only subject may use own locator/narrative instead of a fabricated self-FK.
- `records-evidence_versions-conditional-1`: Required for basis local_linked; may be absent for source-only/unidentified context. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `records-evidence_versions-conditional-2`: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `records-evidence_versions-conditional-3`: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `records-evidence_versions-conditional-4`: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `records-evidence_versions-conditional-5`: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `records-evidence_versions-conditional-6`: Required with source_reference. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `records-evidence_versions-conditional-7`: Require storage object, meaningful source locator, or narrative; not an empty fake file. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `records-evidence_versions-conditional-8`: Same file can support several contacts/entries. Revision links retain original version; received_at alone never proves review. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `records_evidence_versions_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `records_evidence_versions_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `records_evidence_versions_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `records_evidence_versions_ix_4`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `records_evidence_versions_ix_5`: BTREE (data_space_id, subject_evidence_version_id) — referencing-side FK/guard lookup.
- `records_evidence_versions_ix_6`: BTREE (data_space_id, source_author_person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
