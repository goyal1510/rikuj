# identity tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../common-and-types.md); the full expanded column list is in [specification.json](../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="identity-persons"></a>

## `identity.persons`

A source-scoped person meaning, not a global identity master.

**Public kind:** `PER`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [person](../../../domains/clinical-care/dictionary/people-and-access.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `identity_state_code` | `text` | R / none | No additional requiredness condition; preserve actual source meaning. | identity_state_code |
| `identity_state_code_version_id` | `uuid` | R / none | Version of identity_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `display_name` | `text` | O/C / none | Required if known; otherwise capture identity_description without inventing a name. | display_name |
| `given_name` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | given_name |
| `family_name` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | family_name |
| `identity_description` | `text` | O/C / none | Required when no name is known. | identity_description |
| `date_of_birth` | `date` | O/C / none | No additional requiredness condition; preserve actual source meaning. | date_of_birth |
| `birth_date_source_text` | `text` | O/C / none | No additional requiredness condition; preserve actual source meaning. | birth_date_source_text |

### Relationships and foreign keys

- `identity_persons_fk_1`: (identity_state_code_version_id, identity_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned identity_state code.
- `identity_persons_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_persons_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_persons_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_persons_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `identity_persons_ck_1` (primary key): id.
- `identity_persons_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `identity_persons_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `identity_persons_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `identity_persons_ck_5` (check): (identity_state_code IS NULL) = (identity_state_code_version_id IS NULL).
- `identity_persons_ck_6` (check): btrim(public_id) <> empty string.
- `identity_persons_ck_7` (check): btrim(identity_state_code) <> empty string.
- `identity_persons_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `identity_persons_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `identity_persons_ck_10` (check): date_of_birth IS NULL OR isfinite(date_of_birth); unknown/open uses null, not infinity.
- `identity-persons-guard-1`: VOC: identity_state_code_version_id must resolve a code-set version whose set_key is identity_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-persons-guard-2`: Meaningful display/source name OR identity_description; exact date of birth optional. No global merge or uniqueness on name/contact/DOB.
- `identity-persons-conditional-1`: Required if known; otherwise capture identity_description without inventing a name. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-persons-conditional-2`: Required when no name is known. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-persons-conditional-3`: A name, phone or national reference is not an identity-merge or access rule. This is the person boundary, not a complete demographic/contact dictionary. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `identity_persons_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `identity_persons_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `identity_persons_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="identity-address_sources"></a>

## `identity.address_sources`

Reusable source-described address content without global identity semantics.

**Public kind:** `ADR`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [address_source](../../../domains/patient-access/contact-and-identifier-dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `address_line_1` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | address_line_1 |
| `address_line_2` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | address_line_2 |
| `locality` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | locality |
| `district` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | district |
| `state_region` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | state_region |
| `postal_code` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | postal_code |
| `country_context` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | country_context |
| `original_address_text` | `text` | O/C / none | At least one meaningful structured component or original description; do not invent absent components. | original_address_text |
| `address_uncertainty_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | address_uncertainty_note |

### Relationships and foreign keys

- `identity_address_sources_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `identity_address_sources_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_sources_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_sources_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_sources_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_sources_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_sources_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `identity_address_sources_ck_1` (primary key): id.
- `identity_address_sources_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `identity_address_sources_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `identity_address_sources_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `identity_address_sources_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `identity_address_sources_ck_6` (check): btrim(public_id) <> empty string.
- `identity_address_sources_ck_7` (check): btrim(record_origin_code) <> empty string.
- `identity_address_sources_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `identity_address_sources_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `identity-address_sources-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-address_sources-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-address_sources-conditional-2`: At least one meaningful structured component or original description; do not invent absent components. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-address_sources-conditional-3`: No mandatory geocode, GPS, complete postcode or India-only inferred value. Meaningful source components sufficient. Correcting one issuer/use does not silently rewrite all other holders. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `identity_address_sources_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `identity_address_sources_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `identity_address_sources_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `identity_address_sources_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `identity_address_sources_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="identity-address_uses"></a>

## `identity.address_uses`

Whose address and for which purpose/period.

**Public kind:** `ADU`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [address_use](../../../domains/patient-access/contact-and-identifier-dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `person_id` | `uuid` | O/C / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | person_id |
| `patient_record_id` | `uuid` | O/C / none | FK patient.patient_records.id; No extra condition; preserve actual source/uncertainty and record rule below. | patient_record_id |
| `party_id` | `uuid` | O/C / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | party_id |
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `address_source_id` | `uuid` | R / none | FK identity.address_sources.id; No extra condition; preserve actual source/uncertainty and record rule below. | address_source_id |
| `use_purpose_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | use_purpose_code |
| `use_purpose_code_version_id` | `uuid` | R / none | Version of address_use_purpose vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `use_source_note` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | use_source_note |

### Relationships and foreign keys

- `identity_address_uses_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `identity_address_uses_fk_2`: (use_purpose_code_version_id, use_purpose_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned address_use_purpose code.
- `identity_address_uses_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_9`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_10`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_11`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_12`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_13`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_address_uses_fk_14`: (data_space_id, address_source_id) → `identity.address_sources` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `identity_address_uses_ck_1` (primary key): id.
- `identity_address_uses_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `identity_address_uses_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `identity_address_uses_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `identity_address_uses_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `identity_address_uses_ck_6` (check): (use_purpose_code IS NULL) = (use_purpose_code_version_id IS NULL).
- `identity_address_uses_ck_7` (check): btrim(public_id) <> empty string.
- `identity_address_uses_ck_8` (check): btrim(record_origin_code) <> empty string.
- `identity_address_uses_ck_9` (check): btrim(use_purpose_code) <> empty string.
- `identity_address_uses_ck_10` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `identity_address_uses_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `identity_address_uses_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `identity_address_uses_ck_13` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `identity_address_uses_ck_14` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `identity-address_uses-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-address_uses-guard-2`: VOC: use_purpose_code_version_id must resolve a code-set version whose set_key is address_use_purpose; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-address_uses-guard-3`: Exactly one holder among person/patient_record/party/facility/site. Holder and address source are in this data space. Original unknown address components are preserved.
- `identity-address_uses-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-address_uses-conditional-2`: Exactly one holder reference. Multiple uses allowed; a household/site address does not merge holders. Source/authority scope checked on association; no universal primary-address uniqueness. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `identity_address_uses_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `identity_address_uses_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `identity_address_uses_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `identity_address_uses_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `identity_address_uses_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `identity_address_uses_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.
- `identity_address_uses_ix_7`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `identity_address_uses_ix_8`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.
- `identity_address_uses_ix_9`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `identity_address_uses_ix_10`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `identity_address_uses_ix_11`: BTREE (data_space_id, address_source_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="identity-contact_points"></a>

## `identity.contact_points`

Actual phone/email/other contact value with source and contactability uncertainty.

**Public kind:** `CTP`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [contact_point](../../../domains/patient-access/contact-and-identifier-dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `channel_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | channel_code |
| `channel_code_version_id` | `uuid` | R / none | Version of contact_channel vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `contact_value` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | contact_value |
| `normalised_value` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | normalised_value |
| `contactability_state_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | contactability_state_code |
| `contactability_state_code_version_id` | `uuid` | R / none | Version of contactability_state vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `checked_at` | `timestamptz(6)` | O/C / none | Required only for locally claimed completed check. | checked_at |
| `checker_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Required for locally completed check; source check label stays provenance. | checker_actor_id |
| `contactability_evidence` | `text` | O/C / none | Required for a locally completed contactability claim: actual method/source and checked value context. Do not record OTP/password/token secrets. | contactability_evidence |

### Relationships and foreign keys

- `identity_contact_points_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `identity_contact_points_fk_2`: (channel_code_version_id, channel_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned contact_channel code.
- `identity_contact_points_fk_3`: (contactability_state_code_version_id, contactability_state_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned contactability_state code.
- `identity_contact_points_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_points_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_points_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_points_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_points_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_points_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_points_fk_10`: (checker_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `identity_contact_points_ck_1` (primary key): id.
- `identity_contact_points_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `identity_contact_points_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `identity_contact_points_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `identity_contact_points_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `identity_contact_points_ck_6` (check): (channel_code IS NULL) = (channel_code_version_id IS NULL).
- `identity_contact_points_ck_7` (check): (contactability_state_code IS NULL) = (contactability_state_code_version_id IS NULL).
- `identity_contact_points_ck_8` (check): btrim(public_id) <> empty string.
- `identity_contact_points_ck_9` (check): btrim(record_origin_code) <> empty string.
- `identity_contact_points_ck_10` (check): btrim(channel_code) <> empty string.
- `identity_contact_points_ck_11` (check): btrim(contact_value) <> empty string.
- `identity_contact_points_ck_12` (check): btrim(contactability_state_code) <> empty string.
- `identity_contact_points_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `identity_contact_points_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `identity_contact_points_ck_15` (check): checked_at IS NULL OR isfinite(checked_at); unknown/open uses null, not infinity.
- `identity-contact_points-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-contact_points-guard-2`: VOC: channel_code_version_id must resolve a code-set version whose set_key is contact_channel; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-contact_points-guard-3`: VOC: contactability_state_code_version_id must resolve a code-set version whose set_key is contactability_state; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-contact_points-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-contact_points-conditional-2`: Required only for locally claimed completed check. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-contact_points-conditional-3`: Required for locally completed check; source check label stays provenance. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-contact_points-conditional-4`: Required for a locally completed contactability claim: actual method/source and checked value context. Do not record OTP/password/token secrets. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-contact_points-conditional-5`: Same phone/email can belong to many purpose uses. Normalisation/check does not establish identity, consent, representation or deliverability forever; no public global lookup. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `identity_contact_points_ix_1`: BTREE (data_space_id, normalised_value, id) — bounded scoped operational read.
- `identity_contact_points_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `identity_contact_points_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `identity_contact_points_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `identity_contact_points_ix_5`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `identity_contact_points_ix_6`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `identity_contact_points_ix_7`: BTREE (checker_actor_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="identity-contact_uses"></a>

## `identity.contact_uses`

Who may be contacted, and for which particular operational purpose.

**Public kind:** `CTU`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [contact_use](../../../domains/patient-access/contact-and-identifier-dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `person_id` | `uuid` | O/C / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | person_id |
| `patient_record_id` | `uuid` | O/C / none | FK patient.patient_records.id; No extra condition; preserve actual source/uncertainty and record rule below. | patient_record_id |
| `party_id` | `uuid` | O/C / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | party_id |
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `contact_point_id` | `uuid` | R / none | FK identity.contact_points.id; No extra condition; preserve actual source/uncertainty and record rule below. | contact_point_id |
| `contact_person_id` | `uuid` | O/C / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | contact_person_id |
| `use_purpose_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | use_purpose_code |
| `use_purpose_code_version_id` | `uuid` | R / none | Version of contact_use_purpose vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `stated_relationship` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | stated_relationship |
| `message_preference_code` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | message_preference_code |
| `message_preference_code_version_id` | `uuid` | O/C / none | Version of communication_preference vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |

### Relationships and foreign keys

- `identity_contact_uses_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `identity_contact_uses_fk_2`: (use_purpose_code_version_id, use_purpose_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned contact_use_purpose code.
- `identity_contact_uses_fk_3`: (message_preference_code_version_id, message_preference_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned communication_preference code.
- `identity_contact_uses_fk_4`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_5`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_6`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_7`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_8`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_9`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_10`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_11`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_12`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_13`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_14`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_15`: (data_space_id, contact_point_id) → `identity.contact_points` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_contact_uses_fk_16`: (data_space_id, contact_person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `identity_contact_uses_ck_1` (primary key): id.
- `identity_contact_uses_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `identity_contact_uses_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `identity_contact_uses_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `identity_contact_uses_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `identity_contact_uses_ck_6` (check): (use_purpose_code IS NULL) = (use_purpose_code_version_id IS NULL).
- `identity_contact_uses_ck_7` (check): (message_preference_code IS NULL) = (message_preference_code_version_id IS NULL).
- `identity_contact_uses_ck_8` (check): btrim(public_id) <> empty string.
- `identity_contact_uses_ck_9` (check): btrim(record_origin_code) <> empty string.
- `identity_contact_uses_ck_10` (check): btrim(use_purpose_code) <> empty string.
- `identity_contact_uses_ck_11` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `identity_contact_uses_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `identity_contact_uses_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `identity_contact_uses_ck_14` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `identity_contact_uses_ck_15` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `identity-contact_uses-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-contact_uses-guard-2`: VOC: use_purpose_code_version_id must resolve a code-set version whose set_key is contact_use_purpose; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-contact_uses-guard-3`: VOC: message_preference_code_version_id must resolve a code-set version whose set_key is communication_preference; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-contact_uses-guard-4`: Exactly one holder among person/patient_record/party/facility/site; optional contact_person is a separate purpose association, not another holder. No blanket messaging/representation authority.
- `identity-contact_uses-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-contact_uses-conditional-2`: Exactly one holder; contact_person_id is not authority. Message permission and content selection checked separately. A claimed preference does not overrule applicable rights/restrictions or create blanket consent. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `identity_contact_uses_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `identity_contact_uses_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `identity_contact_uses_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `identity_contact_uses_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_7`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_8`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_9`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_10`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_11`: BTREE (data_space_id, contact_point_id) — referencing-side FK/guard lookup.
- `identity_contact_uses_ix_12`: BTREE (data_space_id, contact_person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="identity-issuer_identifiers"></a>

## `identity.issuer_identifiers`

An actual issuer/kind-scoped external/local reference for a stated holder.

**Public kind:** `IID`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [issuer_identifier](../../../domains/patient-access/contact-and-identifier-dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `person_id` | `uuid` | O/C / none | FK identity.persons.id; No extra condition; preserve actual source/uncertainty and record rule below. | person_id |
| `patient_record_id` | `uuid` | O/C / none | FK patient.patient_records.id; No extra condition; preserve actual source/uncertainty and record rule below. | patient_record_id |
| `party_id` | `uuid` | O/C / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | party_id |
| `facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; No extra condition; preserve actual source/uncertainty and record rule below. | facility_id |
| `site_id` | `uuid` | O/C / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `identifier_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | identifier_kind_code |
| `identifier_kind_code_version_id` | `uuid` | R / none | Version of identifier_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `identifier_value` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | identifier_value |
| `issuer_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | issuer_party_id |
| `issuer_label` | `text` | O/C / none | Required or explicit source uncertainty when issuer unknown; never claim globally verified reference. | issuer_label |
| `identifier_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | identifier_scope_note |
| `valid_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | valid_from_on |
| `valid_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | valid_until_on |

### Relationships and foreign keys

- `identity_issuer_identifiers_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `identity_issuer_identifiers_fk_2`: (identifier_kind_code_version_id, identifier_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned identifier_kind code.
- `identity_issuer_identifiers_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_9`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_10`: (data_space_id, patient_record_id) → `patient.patient_records` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_11`: (data_space_id, party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_12`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_13`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_issuer_identifiers_fk_14`: (data_space_id, issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `identity_issuer_identifiers_ck_1` (primary key): id.
- `identity_issuer_identifiers_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `identity_issuer_identifiers_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `identity_issuer_identifiers_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `identity_issuer_identifiers_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `identity_issuer_identifiers_ck_6` (check): (identifier_kind_code IS NULL) = (identifier_kind_code_version_id IS NULL).
- `identity_issuer_identifiers_ck_7` (check): btrim(public_id) <> empty string.
- `identity_issuer_identifiers_ck_8` (check): btrim(record_origin_code) <> empty string.
- `identity_issuer_identifiers_ck_9` (check): btrim(identifier_kind_code) <> empty string.
- `identity_issuer_identifiers_ck_10` (check): btrim(identifier_value) <> empty string.
- `identity_issuer_identifiers_ck_11` (check): btrim(identifier_scope_note) <> empty string.
- `identity_issuer_identifiers_ck_12` (check): valid_until_on IS NULL OR valid_from_on IS NULL OR valid_until_on >= valid_from_on.
- `identity_issuer_identifiers_ck_13` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `identity_issuer_identifiers_ck_14` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `identity_issuer_identifiers_ck_15` (check): valid_from_on IS NULL OR isfinite(valid_from_on); unknown/open uses null, not infinity.
- `identity_issuer_identifiers_ck_16` (check): valid_until_on IS NULL OR isfinite(valid_until_on); unknown/open uses null, not infinity.
- `identity-issuer_identifiers-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-issuer_identifiers-guard-2`: VOC: identifier_kind_code_version_id must resolve a code-set version whose set_key is identifier_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `identity-issuer_identifiers-guard-3`: Exactly one holder among person/patient_record/party/facility/site; issuer_party OR meaningful issuer_label/source scope when an identifier is asserted. Source values use exact issuer semantics; no automatic numeric trimming or cross-patient unique identity claim.
- `identity-issuer_identifiers-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-issuer_identifiers-conditional-2`: Required or explicit source uncertainty when issuer unknown; never claim globally verified reference. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `identity-issuer_identifiers-conditional-3`: Exactly one holder. Not public_id, clinical code, identity proof or automatic match; no cross-issuer unique-value assumption. Existing patient_record.local_reference retains its original meaning, no forced duplicated copy. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `identity_issuer_identifiers_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `identity_issuer_identifiers_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `identity_issuer_identifiers_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `identity_issuer_identifiers_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `identity_issuer_identifiers_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `identity_issuer_identifiers_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.
- `identity_issuer_identifiers_ix_7`: BTREE (data_space_id, patient_record_id) — referencing-side FK/guard lookup.
- `identity_issuer_identifiers_ix_8`: BTREE (data_space_id, party_id) — referencing-side FK/guard lookup.
- `identity_issuer_identifiers_ix_9`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `identity_issuer_identifiers_ix_10`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `identity_issuer_identifiers_ix_11`: BTREE (data_space_id, issuer_party_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="identity-actor_person_links"></a>

## `identity.actor_person_links`

Purpose-scoped link from a global actor to a local business person; replaces actor.person_id scalar.

**Public kind:** `APL`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @actor_person_link; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `actor_id` | `uuid` | R / none | FK iam.actors.id; Actual account/service principal | physical refinement |
| `person_id` | `uuid` | R / none | FK identity.persons.id; Person in this data space | actor.person_id |
| `association_basis` | `text` | R / none | Checked work identity association, not an identity merge | physical refinement |
| `effective_from_at` | `timestamptz(6)` | R / none | Actual accepted association start | physical refinement |
| `effective_until_at` | `timestamptz(6)` | O/C / none | End association without deleting attribution | physical refinement |

### Relationships and foreign keys

- `identity_actor_person_links_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_actor_person_links_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_actor_person_links_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_actor_person_links_fk_4`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_actor_person_links_fk_5`: (actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `identity_actor_person_links_fk_6`: (data_space_id, person_id) → `identity.persons` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `identity_actor_person_links_ck_1` (primary key): id.
- `identity_actor_person_links_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `identity_actor_person_links_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `identity_actor_person_links_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `identity_actor_person_links_ck_5` (check): btrim(public_id) <> empty string.
- `identity_actor_person_links_ck_6` (check): btrim(association_basis) <> empty string.
- `identity_actor_person_links_ck_7` (check): effective_until_at IS NULL OR effective_from_at IS NULL OR effective_until_at >= effective_from_at.
- `identity_actor_person_links_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `identity_actor_person_links_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `identity_actor_person_links_ck_10` (check): effective_from_at IS NULL OR isfinite(effective_from_at); unknown/open uses null, not infinity.
- `identity_actor_person_links_ck_11` (check): effective_until_at IS NULL OR isfinite(effective_until_at); unknown/open uses null, not infinity.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `identity_actor_person_links_ix_1`: UNIQUE (data_space_id, actor_id, person_id) WHERE effective_until_at IS NULL — business uniqueness.
- `identity_actor_person_links_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `identity_actor_person_links_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `identity_actor_person_links_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `identity_actor_person_links_ix_5`: BTREE (actor_id) — referencing-side FK/guard lookup.
- `identity_actor_person_links_ix_6`: BTREE (data_space_id, person_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
