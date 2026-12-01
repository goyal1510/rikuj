# organisation / services tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../../common-and-types.md); the full expanded column list is in [specification.json](../../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="organisation-service_definitions"></a>

## `organisation.service_definitions`

Source/version-specific description of a service, not its availability or performance.

**Public kind:** `SVC`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [service_definition](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `service_name` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | service_name |
| `service_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | service_kind_code |
| `service_kind_code_version_id` | `uuid` | R / none | Version of service_kind vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `version_label` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | version_label |
| `service_code` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | service_code |
| `service_code_system` | `text` | O/C / none | Required with service_code; version retained if known. | service_code_system |
| `service_code_version` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | service_code_version |
| `service_description` | `text` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | service_description |

### Relationships and foreign keys

- `organisation_service_definitions_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_service_definitions_fk_2`: (service_kind_code_version_id, service_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned service_kind code.
- `organisation_service_definitions_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_definitions_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_definitions_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_definitions_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_definitions_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_definitions_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_service_definitions_ck_1` (primary key): id.
- `organisation_service_definitions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_service_definitions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_service_definitions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_service_definitions_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_service_definitions_ck_6` (check): (service_kind_code IS NULL) = (service_kind_code_version_id IS NULL).
- `organisation_service_definitions_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_service_definitions_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_service_definitions_ck_9` (check): btrim(service_name) <> empty string.
- `organisation_service_definitions_ck_10` (check): btrim(service_kind_code) <> empty string.
- `organisation_service_definitions_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_service_definitions_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation-service_definitions-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-service_definitions-guard-2`: VOC: service_kind_code_version_id must resolve a code-set version whose set_key is service_kind; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-service_definitions-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-service_definitions-conditional-2`: Required with service_code; version retained if known. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-service_definitions-conditional-3`: No universal CPT/ICD/service catalogue or automatic bill/rate. Code/name equality does not prove same service, licensing or billability. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_service_definitions_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_service_definitions_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_service_definitions_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_service_definitions_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_service_definitions_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-service_offers"></a>

## `organisation.service_offers`

A facility offers/arranges a service, with operator/team/site delivery scope.

**Public kind:** `SVO`. **Scope:** business. **Creation group:** M20. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Logical source:** [service_offer](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `service_definition_id` | `uuid` | R / none | FK organisation.service_definitions.id; No extra condition; preserve actual source/uncertainty and record rule below. | service_definition_id |
| `department_id` | `uuid` | O/C / none | FK organisation.departments.id; No extra condition; preserve actual source/uncertainty and record rule below. | department_id |
| `fulfilling_party_id` | `uuid` | O/C / none | FK organisation.parties.id; No extra condition; preserve actual source/uncertainty and record rule below. | fulfilling_party_id |
| `fulfilment_kind_code` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | fulfilment_kind_code |
| `fulfilment_kind_code_version_id` | `uuid` | R / none | Version of service_fulfilment vocabulary; paired nullability, published or pinned valid historic version | versioned code binding |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `offer_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | offer_scope_note |

### Relationships and foreign keys

- `organisation_service_offers_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_service_offers_fk_2`: (fulfilment_kind_code_version_id, fulfilment_kind_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned service_fulfilment code.
- `organisation_service_offers_fk_3`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_4`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_5`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_6`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_7`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_8`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_9`: (data_space_id, facility_id) → `organisation.facilities` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_10`: (data_space_id, service_definition_id) → `organisation.service_definitions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_11`: (data_space_id, department_id) → `organisation.departments` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_offers_fk_12`: (data_space_id, fulfilling_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_service_offers_ck_1` (primary key): id.
- `organisation_service_offers_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_service_offers_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_service_offers_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_service_offers_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_service_offers_ck_6` (check): (fulfilment_kind_code IS NULL) = (fulfilment_kind_code_version_id IS NULL).
- `organisation_service_offers_ck_7` (check): btrim(public_id) <> empty string.
- `organisation_service_offers_ck_8` (check): btrim(record_origin_code) <> empty string.
- `organisation_service_offers_ck_9` (check): btrim(fulfilment_kind_code) <> empty string.
- `organisation_service_offers_ck_10` (check): btrim(offer_scope_note) <> empty string.
- `organisation_service_offers_ck_11` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_service_offers_ck_12` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_service_offers_ck_13` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_service_offers_ck_14` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_service_offers_ck_15` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-service_offers-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-service_offers-guard-2`: VOC: fulfilment_kind_code_version_id must resolve a code-set version whose set_key is service_fulfilment; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-service_offers-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-service_offers-conditional-2`: Outside fulfilment remains a separate operator. Offer is not request acceptance, scheduled appointment, actual care, credentialing or payer participation. A department may be facility-local or party/group-owned; cross-facility delivery needs explicit compatible accepted scope/source, not a universal department.facility_id equality rule or automatic group access. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_service_offers_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_service_offers_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_service_offers_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_service_offers_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_service_offers_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_service_offers_ix_6`: BTREE (data_space_id, facility_id) — referencing-side FK/guard lookup.
- `organisation_service_offers_ix_7`: BTREE (data_space_id, service_definition_id) — referencing-side FK/guard lookup.
- `organisation_service_offers_ix_8`: BTREE (data_space_id, department_id) — referencing-side FK/guard lookup.
- `organisation_service_offers_ix_9`: BTREE (data_space_id, fulfilling_party_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="organisation-service_location_uses"></a>

## `organisation.service_location_uses`

Relevant service delivery place without forcing team=room or service=location.

**Public kind:** `SLU`. **Scope:** business. **Creation group:** M20. **History:** append-style; only stated end/retirement commands can alter control metadata.

**Logical source:** [service_location_use](../../../../domains/organisation/dictionary.md). Source-specific requiredness/conditional rules are retained below; physical refinements are explicit.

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
| `service_offer_id` | `uuid` | R / none | FK organisation.service_offers.id; No extra condition; preserve actual source/uncertainty and record rule below. | service_offer_id |
| `site_id` | `uuid` | R / none | FK organisation.sites.id; No extra condition; preserve actual source/uncertainty and record rule below. | site_id |
| `location_id` | `uuid` | O/C / none | FK organisation.locations.id; No extra condition; preserve actual source/uncertainty and record rule below. | location_id |
| `effective_from_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_from_on |
| `effective_until_on` | `date` | O/C / none | No extra condition; preserve actual source/uncertainty and record rule below. | effective_until_on |
| `delivery_scope_note` | `text` | R / none | No extra condition; preserve actual source/uncertainty and record rule below. | delivery_scope_note |

### Relationships and foreign keys

- `organisation_service_location_uses_fk_1`: (record_origin_code_version_id, record_origin_code) → `reference.code_values` (code_set_version_id, code); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. versioned record_origin code.
- `organisation_service_location_uses_fk_2`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_3`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_4`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_5`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_6`: (data_space_id, source_issuer_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_7`: (data_space_id, source_evidence_version_id) → `records.evidence_versions` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_8`: (data_space_id, service_offer_id) → `organisation.service_offers` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_9`: (data_space_id, site_id) → `organisation.sites` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `organisation_service_location_uses_fk_10`: (data_space_id, location_id) → `organisation.locations` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `organisation_service_location_uses_ck_1` (primary key): id.
- `organisation_service_location_uses_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `organisation_service_location_uses_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `organisation_service_location_uses_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `organisation_service_location_uses_ck_5` (check): (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL).
- `organisation_service_location_uses_ck_6` (check): btrim(public_id) <> empty string.
- `organisation_service_location_uses_ck_7` (check): btrim(record_origin_code) <> empty string.
- `organisation_service_location_uses_ck_8` (check): btrim(delivery_scope_note) <> empty string.
- `organisation_service_location_uses_ck_9` (check): effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on.
- `organisation_service_location_uses_ck_10` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `organisation_service_location_uses_ck_11` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `organisation_service_location_uses_ck_12` (check): effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity.
- `organisation_service_location_uses_ck_13` (check): effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity.
- `organisation-service_location_uses-guard-1`: VOC: record_origin_code_version_id must resolve a code-set version whose set_key is record_origin; do not accept a code from another family. Semantic local-state assertions remain checked commands, not label changes.
- `organisation-service_location_uses-conditional-1`: Required with source_record_ref if source_issuer_party_id is absent. CHECK for same-row value presence/range; scoped deferred constraint trigger for code-family/cross-row milestones. Exact condition is mandatory, not a comment-only validation.
- `organisation-service_location_uses-conditional-2`: Location must belong to site; source dates and facility site use compatible where local assertion made. A linked room is not automatically staffed/ready. Mandatory named domain/constraint guard; no newly inferred clinical/financial policy.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../../common-and-types.md#index-strategy).

- `organisation_service_location_uses_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `organisation_service_location_uses_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `organisation_service_location_uses_ix_3`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `organisation_service_location_uses_ix_4`: BTREE (data_space_id, source_issuer_party_id) — referencing-side FK/guard lookup.
- `organisation_service_location_uses_ix_5`: BTREE (data_space_id, source_evidence_version_id) — referencing-side FK/guard lookup.
- `organisation_service_location_uses_ix_6`: BTREE (data_space_id, service_offer_id) — referencing-side FK/guard lookup.
- `organisation_service_location_uses_ix_7`: BTREE (data_space_id, site_id) — referencing-side FK/guard lookup.
- `organisation_service_location_uses_ix_8`: BTREE (data_space_id, location_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
