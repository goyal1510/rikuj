# platform tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../common-and-types.md); the full expanded column list is in [specification.json](../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="platform-data_spaces"></a>

## `platform.data_spaces`

Business-isolation container, separate from legal party/customer/facility; one commissioned operating context.

**Public kind:** `DSP`. **Scope:** global. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @data_space; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `space_label` | `text` | R / none | Meaningful operating label, not legal verification | physical refinement |
| `operator_party_id` | `uuid` | R / none | FK organisation.parties.id; Operator in this same data space | physical refinement |
| `provisioned_at` | `timestamptz(6)` | O/C / none | Set only after trusted setup completion | physical refinement |
| `restricted_at` | `timestamptz(6)` | O/C / none | Explicit operating restriction | physical refinement |
| `closed_at` | `timestamptz(6)` | O/C / none | Close future operation; preserve references | physical refinement |

### Relationships and foreign keys

- `platform_data_spaces_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_data_spaces_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_data_spaces_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_data_spaces_fk_4`: (id, operator_party_id) → `organisation.parties` (data_space_id, id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. root operator belongs to this data space; bootstrap creation cycle.

### Constraints and guarded conditions

- `platform_data_spaces_ck_1` (primary key): id.
- `platform_data_spaces_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `platform_data_spaces_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `platform_data_spaces_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `platform_data_spaces_ck_5` (check): btrim(public_id) <> empty string.
- `platform_data_spaces_ck_6` (check): btrim(space_label) <> empty string.
- `platform_data_spaces_ck_7` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `platform_data_spaces_ck_8` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `platform_data_spaces_ck_9` (check): provisioned_at IS NULL OR isfinite(provisioned_at); unknown/open uses null, not infinity.
- `platform_data_spaces_ck_10` (check): restricted_at IS NULL OR isfinite(restricted_at); unknown/open uses null, not infinity.
- `platform_data_spaces_ck_11` (check): closed_at IS NULL OR isfinite(closed_at); unknown/open uses null, not infinity.
- `platform-data_spaces-guard-1`: Operator FK must match organisation.parties.data_space_id = this row id. Deferrable creation cycle is resolved in the actual bootstrap transaction; do not fake an operator.
- `platform-data_spaces-guard-2`: A data-space row is SYS-owned; an operator change does not change issuer codes or merge prior records. Commercial account/subscription is not this record.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `platform_data_spaces_ix_1`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `platform_data_spaces_ix_2`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="platform-identifier_namespaces"></a>

## `platform.identifier_namespaces`

Permanent public-ID issuing namespace.

**Public kind:** `NSP`. **Scope:** mixed. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @identifier_namespace; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | O/C / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `namespace_code` | `text` | R / none | 3–8 uppercase alphanumeric characters, first a letter; permanent after first issue | physical refinement |
| `retired_at` | `timestamptz(6)` | O/C / none | Retired code remains reserved | physical refinement |
| `first_issued_at` | `timestamptz(6)` | O/C / none | Actually committed first reference, not browser reservation time | physical refinement |

### Relationships and foreign keys

- `platform_identifier_namespaces_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_namespaces_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_namespaces_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_namespaces_fk_4`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `platform_identifier_namespaces_ck_1` (primary key): id.
- `platform_identifier_namespaces_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `platform_identifier_namespaces_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `platform_identifier_namespaces_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `platform_identifier_namespaces_ck_5` (check): btrim(public_id) <> empty string.
- `platform_identifier_namespaces_ck_6` (check): btrim(namespace_code) <> empty string.
- `platform_identifier_namespaces_ck_7` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `platform_identifier_namespaces_ck_8` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `platform_identifier_namespaces_ck_9` (check): retired_at IS NULL OR isfinite(retired_at); unknown/open uses null, not infinity.
- `platform_identifier_namespaces_ck_10` (check): first_issued_at IS NULL OR isfinite(first_issued_at); unknown/open uses null, not infinity.
- `platform-identifier_namespaces-guard-1`: SYS is the only namespace with null data_space_id in this slice; all business namespaces have a data space. Namespace/code not inferred from customer, clinic or name.
- `platform-identifier_namespaces-guard-2`: Own numbering metadata is SYS-issued even for a business namespace row; namespace ownership and the row's identifier namespace are not the same relation.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `platform_identifier_namespaces_ix_1`: UNIQUE (namespace_code) — business uniqueness.
- `platform_identifier_namespaces_ix_2`: UNIQUE (data_space_id) WHERE data_space_id IS NOT NULL — one initial business namespace per data space.
- `platform_identifier_namespaces_ix_3`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `platform_identifier_namespaces_ix_4`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="platform-record_kinds"></a>

## `platform.record_kinds`

Finite deployed record-family and public-prefix registry.

**Public kind:** `RKT`. **Scope:** global. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @record_kind; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `kind_key` | `text` | R / none | Stable logical/technical contract key | physical refinement |
| `prefix_code` | `text` | R / none | 3–8 uppercase alphanumeric, first letter; never reused for another family | physical refinement |
| `schema_name` | `text` | R / none | Reviewed deployed owner, never caller-supplied SQL | physical refinement |
| `table_name` | `text` | R / none | Reviewed deployed owner | physical refinement |
| `contract_revision` | `text` | R / none | Version of implemented record/lookup contract | physical refinement |
| `enabled_at` | `timestamptz(6)` | O/C / none | Enable only after physical object/guards exist | physical refinement |

### Relationships and foreign keys

- `platform_record_kinds_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_kinds_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_kinds_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `platform_record_kinds_ck_1` (primary key): id.
- `platform_record_kinds_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `platform_record_kinds_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `platform_record_kinds_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `platform_record_kinds_ck_5` (check): btrim(public_id) <> empty string.
- `platform_record_kinds_ck_6` (check): btrim(kind_key) <> empty string.
- `platform_record_kinds_ck_7` (check): btrim(prefix_code) <> empty string.
- `platform_record_kinds_ck_8` (check): btrim(schema_name) <> empty string.
- `platform_record_kinds_ck_9` (check): btrim(table_name) <> empty string.
- `platform_record_kinds_ck_10` (check): btrim(contract_revision) <> empty string.
- `platform_record_kinds_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `platform_record_kinds_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `platform_record_kinds_ck_13` (check): enabled_at IS NULL OR isfinite(enabled_at); unknown/open uses null, not infinity.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `platform_record_kinds_ix_1`: UNIQUE (kind_key) — business uniqueness.
- `platform_record_kinds_ix_2`: UNIQUE (prefix_code) — business uniqueness.
- `platform_record_kinds_ix_3`: UNIQUE (schema_name, table_name) — business uniqueness.
- `platform_record_kinds_ix_4`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `platform_record_kinds_ix_5`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="platform-record_fields"></a>

## `platform.record_fields`

Finite logical/physical field contract used by access projections.

**Public kind:** `RFL`. **Scope:** global. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @record_field; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `record_kind_id` | `uuid` | R / none | FK platform.record_kinds.id; Owning registered kind | physical refinement |
| `field_key` | `text` | R / none | Exact logical field/API contract key | physical refinement |
| `physical_owner` | `text` | R / none | Static mapped table/column contract, not executable SQL | physical refinement |
| `logical_type_key` | `text` | R / none | Known validation type | physical refinement |
| `sensitivity_key` | `text` | R / none | Existing field-policy class, not a grant | physical refinement |
| `contract_revision` | `text` | R / none | Reviewed implemented contract revision | physical refinement |
| `allowed_operations` | `text[]` | R / none | Finite subset read/input/filter/sort/group/export; empty denies | physical refinement |

### Relationships and foreign keys

- `platform_record_fields_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_fields_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_fields_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_fields_fk_4`: (record_kind_id) → `platform.record_kinds` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `platform_record_fields_ck_1` (primary key): id.
- `platform_record_fields_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `platform_record_fields_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `platform_record_fields_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `platform_record_fields_ck_5` (check): btrim(public_id) <> empty string.
- `platform_record_fields_ck_6` (check): btrim(field_key) <> empty string.
- `platform_record_fields_ck_7` (check): btrim(physical_owner) <> empty string.
- `platform_record_fields_ck_8` (check): btrim(logical_type_key) <> empty string.
- `platform_record_fields_ck_9` (check): btrim(sensitivity_key) <> empty string.
- `platform_record_fields_ck_10` (check): btrim(contract_revision) <> empty string.
- `platform_record_fields_ck_11` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `platform_record_fields_ck_12` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `platform_record_fields_ix_1`: UNIQUE (record_kind_id, field_key) — business uniqueness.
- `platform_record_fields_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `platform_record_fields_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="platform-identifier_counters"></a>

## `platform.identifier_counters`

Atomic per-business-namespace/record-kind public sequence high-water mark.

**Public kind:** `SEQ`. **Scope:** business. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @identifier_counter; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | R / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `allocating_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Namespace being allocated, not this SYS technical row public-ID namespace | physical refinement |
| `record_kind_id` | `uuid` | R / none | FK platform.record_kinds.id; Allocated family | physical refinement |
| `last_issued_value` | `bigint` | R / 0 | Initially 0, >=0, no decrease/reset/cycle | physical refinement |
| `last_committed_issue_at` | `timestamptz(6)` | O/C / none | Last observed committed allocation in owning command | physical refinement |

### Relationships and foreign keys

- `platform_identifier_counters_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_counters_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_counters_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_counters_fk_4`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_counters_fk_5`: (allocating_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_identifier_counters_fk_6`: (record_kind_id) → `platform.record_kinds` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `platform_identifier_counters_ck_1` (primary key): id.
- `platform_identifier_counters_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `platform_identifier_counters_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `platform_identifier_counters_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `platform_identifier_counters_ck_5` (check): btrim(public_id) <> empty string.
- `platform_identifier_counters_ck_6` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `platform_identifier_counters_ck_7` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `platform_identifier_counters_ck_8` (check): last_committed_issue_at IS NULL OR isfinite(last_committed_issue_at); unknown/open uses null, not infinity.
- `platform-identifier_counters-guard-1`: Counter technical rows have SYS public IDs while their data_space_id is the business being allocated. This is an explicit guarded technical exception to namespace=data-space for ordinary domain rows.
- `platform-identifier_counters-guard-2`: Atomic update/initial creation under operation lock; rollback unexposed increments is allowed. No MAX+1, frontend allocation or network calls under this lock.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `platform_identifier_counters_ix_1`: UNIQUE (allocating_namespace_id, record_kind_id) — business uniqueness.
- `platform_identifier_counters_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `platform_identifier_counters_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `platform_identifier_counters_ix_4`: UNIQUE (data_space_id, id) — composite cross-space FK target.
- `platform_identifier_counters_ix_5`: BTREE (record_kind_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="platform-record_references"></a>

## `platform.record_references`

Closed, FK-backed target union for TypedRef; not a universal clinical record or a dynamic table lookup.

**Public kind:** `REF`. **Scope:** mixed. **Creation group:** M50. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @record_reference; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | O/C / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `target_kind_id` | `uuid` | R / none | FK platform.record_kinds.id; Must match the selected concrete FK column | physical refinement |
| `target_party_id` | `uuid` | O/C / none | FK organisation.parties.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_party_person_capacity_id` | `uuid` | O/C / none | FK organisation.party_person_capacities.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_party_relationship_id` | `uuid` | O/C / none | FK organisation.party_relationships.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_facility_id` | `uuid` | O/C / none | FK organisation.facilities.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_operating_responsibility_id` | `uuid` | O/C / none | FK organisation.operating_responsibilities.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_site_id` | `uuid` | O/C / none | FK organisation.sites.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_facility_site_use_id` | `uuid` | O/C / none | FK organisation.facility_site_uses.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_location_id` | `uuid` | O/C / none | FK organisation.locations.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_department_id` | `uuid` | O/C / none | FK organisation.departments.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_department_site_assignment_id` | `uuid` | O/C / none | FK organisation.department_site_assignments.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_service_definition_id` | `uuid` | O/C / none | FK organisation.service_definitions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_service_offer_id` | `uuid` | O/C / none | FK organisation.service_offers.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_service_location_use_id` | `uuid` | O/C / none | FK organisation.service_location_uses.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_work_engagement_id` | `uuid` | O/C / none | FK organisation.work_engagements.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_engagement_party_role_id` | `uuid` | O/C / none | FK organisation.engagement_party_roles.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_work_assignment_id` | `uuid` | O/C / none | FK organisation.work_assignments.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_professional_credential_id` | `uuid` | O/C / none | FK organisation.professional_credentials.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_credential_check_id` | `uuid` | O/C / none | FK organisation.credential_checks.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_record_authority_scope_id` | `uuid` | O/C / none | FK organisation.record_authority_scopes.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_resource_scope_binding_id` | `uuid` | O/C / none | FK organisation.resource_scope_bindings.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_person_id` | `uuid` | O/C / none | FK identity.persons.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_address_source_id` | `uuid` | O/C / none | FK identity.address_sources.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_address_use_id` | `uuid` | O/C / none | FK identity.address_uses.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_contact_point_id` | `uuid` | O/C / none | FK identity.contact_points.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_contact_use_id` | `uuid` | O/C / none | FK identity.contact_uses.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_issuer_identifier_id` | `uuid` | O/C / none | FK identity.issuer_identifiers.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_patient_record_id` | `uuid` | O/C / none | FK patient.patient_records.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_patient_related_person_id` | `uuid` | O/C / none | FK patient.patient_related_persons.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_patient_particulars_id` | `uuid` | O/C / none | FK patient.patient_particulars.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_service_session_id` | `uuid` | O/C / none | FK scheduling.service_sessions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_session_offer_link_id` | `uuid` | O/C / none | FK scheduling.session_offer_links.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_appointment_request_id` | `uuid` | O/C / none | FK scheduling.appointment_requests.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_appointment_id` | `uuid` | O/C / none | FK scheduling.appointments.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_attendance_id` | `uuid` | O/C / none | FK scheduling.attendances.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_appointment_session_link_id` | `uuid` | O/C / none | FK scheduling.appointment_session_links.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_appointment_attendance_link_id` | `uuid` | O/C / none | FK scheduling.appointment_attendance_links.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_inpatient_stay_id` | `uuid` | O/C / none | FK clinical.inpatient_stays.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_clinical_contact_id` | `uuid` | O/C / none | FK clinical.clinical_contacts.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_clinical_participation_id` | `uuid` | O/C / none | FK clinical.clinical_participations.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_evidence_version_id` | `uuid` | O/C / none | FK records.evidence_versions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_auth_identity_binding_id` | `uuid` | O/C / none | FK iam.auth_identity_bindings.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_capability_definition_id` | `uuid` | O/C / none | FK iam.capability_definitions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_role_template_id` | `uuid` | O/C / none | FK iam.role_templates.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_role_template_version_id` | `uuid` | O/C / none | FK iam.role_template_versions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_role_capability_binding_id` | `uuid` | O/C / none | FK iam.role_capability_bindings.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_authority_policy_version_id` | `uuid` | O/C / none | FK iam.authority_policy_versions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_field_projection_version_id` | `uuid` | O/C / none | FK iam.field_projection_versions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_access_scope_id` | `uuid` | O/C / none | FK iam.access_scopes.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_access_scope_member_id` | `uuid` | O/C / none | FK iam.access_scope_members.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_scoped_role_assignment_id` | `uuid` | O/C / none | FK iam.scoped_role_assignments.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_bounded_delegation_id` | `uuid` | O/C / none | FK iam.bounded_delegations.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_delegation_capability_id` | `uuid` | O/C / none | FK iam.delegation_capabilities.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_individual_clinical_scope_id` | `uuid` | O/C / none | FK iam.individual_clinical_scopes.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_clinical_scope_credential_link_id` | `uuid` | O/C / none | FK iam.clinical_scope_credential_links.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_access_restriction_id` | `uuid` | O/C / none | FK iam.access_restrictions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_authority_request_id` | `uuid` | O/C / none | FK iam.authority_requests.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_authority_decision_id` | `uuid` | O/C / none | FK iam.authority_decisions.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_approved_execution_event_id` | `uuid` | O/C / none | FK iam.approved_execution_events.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_action_audit_event_id` | `uuid` | O/C / none | FK iam.action_audit_events.id; Exactly one target column; same business data space or permitted global target | physical refinement |
| `target_bootstrap_authority_event_id` | `uuid` | O/C / none | FK iam.bootstrap_authority_events.id; Exactly one target column; same business data space or permitted global target | physical refinement |

### Relationships and foreign keys

- `platform_record_references_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_4`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_5`: (target_kind_id) → `platform.record_kinds` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_6`: (target_party_id) → `organisation.parties` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_7`: (target_party_person_capacity_id) → `organisation.party_person_capacities` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_8`: (target_party_relationship_id) → `organisation.party_relationships` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_9`: (target_facility_id) → `organisation.facilities` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_10`: (target_operating_responsibility_id) → `organisation.operating_responsibilities` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_11`: (target_site_id) → `organisation.sites` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_12`: (target_facility_site_use_id) → `organisation.facility_site_uses` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_13`: (target_location_id) → `organisation.locations` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_14`: (target_department_id) → `organisation.departments` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_15`: (target_department_site_assignment_id) → `organisation.department_site_assignments` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_16`: (target_service_definition_id) → `organisation.service_definitions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_17`: (target_service_offer_id) → `organisation.service_offers` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_18`: (target_service_location_use_id) → `organisation.service_location_uses` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_19`: (target_work_engagement_id) → `organisation.work_engagements` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_20`: (target_engagement_party_role_id) → `organisation.engagement_party_roles` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_21`: (target_work_assignment_id) → `organisation.work_assignments` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_22`: (target_professional_credential_id) → `organisation.professional_credentials` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_23`: (target_credential_check_id) → `organisation.credential_checks` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_24`: (target_record_authority_scope_id) → `organisation.record_authority_scopes` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_25`: (target_resource_scope_binding_id) → `organisation.resource_scope_bindings` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_26`: (target_person_id) → `identity.persons` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_27`: (target_address_source_id) → `identity.address_sources` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_28`: (target_address_use_id) → `identity.address_uses` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_29`: (target_contact_point_id) → `identity.contact_points` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_30`: (target_contact_use_id) → `identity.contact_uses` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_31`: (target_issuer_identifier_id) → `identity.issuer_identifiers` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_32`: (target_patient_record_id) → `patient.patient_records` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_33`: (target_patient_related_person_id) → `patient.patient_related_persons` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_34`: (target_patient_particulars_id) → `patient.patient_particulars` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_35`: (target_service_session_id) → `scheduling.service_sessions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_36`: (target_session_offer_link_id) → `scheduling.session_offer_links` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_37`: (target_appointment_request_id) → `scheduling.appointment_requests` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_38`: (target_appointment_id) → `scheduling.appointments` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_39`: (target_attendance_id) → `scheduling.attendances` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_40`: (target_appointment_session_link_id) → `scheduling.appointment_session_links` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_41`: (target_appointment_attendance_link_id) → `scheduling.appointment_attendance_links` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_42`: (target_inpatient_stay_id) → `clinical.inpatient_stays` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_43`: (target_clinical_contact_id) → `clinical.clinical_contacts` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_44`: (target_clinical_participation_id) → `clinical.clinical_participations` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_45`: (target_evidence_version_id) → `records.evidence_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_46`: (target_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_47`: (target_auth_identity_binding_id) → `iam.auth_identity_bindings` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_48`: (target_capability_definition_id) → `iam.capability_definitions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_49`: (target_role_template_id) → `iam.role_templates` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_50`: (target_role_template_version_id) → `iam.role_template_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_51`: (target_role_capability_binding_id) → `iam.role_capability_bindings` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_52`: (target_authority_policy_version_id) → `iam.authority_policy_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_53`: (target_field_projection_version_id) → `iam.field_projection_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_54`: (target_access_scope_id) → `iam.access_scopes` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_55`: (target_access_scope_member_id) → `iam.access_scope_members` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_56`: (target_scoped_role_assignment_id) → `iam.scoped_role_assignments` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_57`: (target_bounded_delegation_id) → `iam.bounded_delegations` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_58`: (target_delegation_capability_id) → `iam.delegation_capabilities` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_59`: (target_individual_clinical_scope_id) → `iam.individual_clinical_scopes` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_60`: (target_clinical_scope_credential_link_id) → `iam.clinical_scope_credential_links` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_61`: (target_access_restriction_id) → `iam.access_restrictions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_62`: (target_authority_request_id) → `iam.authority_requests` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_63`: (target_authority_decision_id) → `iam.authority_decisions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_64`: (target_approved_execution_event_id) → `iam.approved_execution_events` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_65`: (target_action_audit_event_id) → `iam.action_audit_events` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_record_references_fk_66`: (target_bootstrap_authority_event_id) → `iam.bootstrap_authority_events` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `platform_record_references_ck_1` (primary key): id.
- `platform_record_references_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `platform_record_references_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `platform_record_references_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `platform_record_references_ck_5` (check): btrim(public_id) <> empty string.
- `platform_record_references_ck_6` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `platform_record_references_ck_7` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `platform-record_references-guard-1`: Exactly one target_*_id is non-null. target_kind_id matches that concrete owner; no raw table/type string or generic unvalidated target UUID.
- `platform-record_references-guard-2`: For a business target, this row data_space_id equals target.data_space_id. A platform-global target has null data_space_id and SYS reference ID. Scope/action is still checked when dereferencing from a business request.
- `platform-record_references-guard-3`: One canonical reference per concrete target: partial UNIQUE index on each target_*_id where non-null. Deferred static target validation checks exact foreign row, namespace/scope and no reference-of-reference cycle.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `platform_record_references_ix_1`: UNIQUE (target_party_id) WHERE target_party_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_2`: UNIQUE (target_party_person_capacity_id) WHERE target_party_person_capacity_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_3`: UNIQUE (target_party_relationship_id) WHERE target_party_relationship_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_4`: UNIQUE (target_facility_id) WHERE target_facility_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_5`: UNIQUE (target_operating_responsibility_id) WHERE target_operating_responsibility_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_6`: UNIQUE (target_site_id) WHERE target_site_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_7`: UNIQUE (target_facility_site_use_id) WHERE target_facility_site_use_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_8`: UNIQUE (target_location_id) WHERE target_location_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_9`: UNIQUE (target_department_id) WHERE target_department_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_10`: UNIQUE (target_department_site_assignment_id) WHERE target_department_site_assignment_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_11`: UNIQUE (target_service_definition_id) WHERE target_service_definition_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_12`: UNIQUE (target_service_offer_id) WHERE target_service_offer_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_13`: UNIQUE (target_service_location_use_id) WHERE target_service_location_use_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_14`: UNIQUE (target_work_engagement_id) WHERE target_work_engagement_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_15`: UNIQUE (target_engagement_party_role_id) WHERE target_engagement_party_role_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_16`: UNIQUE (target_work_assignment_id) WHERE target_work_assignment_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_17`: UNIQUE (target_professional_credential_id) WHERE target_professional_credential_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_18`: UNIQUE (target_credential_check_id) WHERE target_credential_check_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_19`: UNIQUE (target_record_authority_scope_id) WHERE target_record_authority_scope_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_20`: UNIQUE (target_resource_scope_binding_id) WHERE target_resource_scope_binding_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_21`: UNIQUE (target_person_id) WHERE target_person_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_22`: UNIQUE (target_address_source_id) WHERE target_address_source_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_23`: UNIQUE (target_address_use_id) WHERE target_address_use_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_24`: UNIQUE (target_contact_point_id) WHERE target_contact_point_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_25`: UNIQUE (target_contact_use_id) WHERE target_contact_use_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_26`: UNIQUE (target_issuer_identifier_id) WHERE target_issuer_identifier_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_27`: UNIQUE (target_patient_record_id) WHERE target_patient_record_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_28`: UNIQUE (target_patient_related_person_id) WHERE target_patient_related_person_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_29`: UNIQUE (target_patient_particulars_id) WHERE target_patient_particulars_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_30`: UNIQUE (target_service_session_id) WHERE target_service_session_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_31`: UNIQUE (target_session_offer_link_id) WHERE target_session_offer_link_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_32`: UNIQUE (target_appointment_request_id) WHERE target_appointment_request_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_33`: UNIQUE (target_appointment_id) WHERE target_appointment_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_34`: UNIQUE (target_attendance_id) WHERE target_attendance_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_35`: UNIQUE (target_appointment_session_link_id) WHERE target_appointment_session_link_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_36`: UNIQUE (target_appointment_attendance_link_id) WHERE target_appointment_attendance_link_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_37`: UNIQUE (target_inpatient_stay_id) WHERE target_inpatient_stay_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_38`: UNIQUE (target_clinical_contact_id) WHERE target_clinical_contact_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_39`: UNIQUE (target_clinical_participation_id) WHERE target_clinical_participation_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_40`: UNIQUE (target_evidence_version_id) WHERE target_evidence_version_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_41`: UNIQUE (target_actor_id) WHERE target_actor_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_42`: UNIQUE (target_auth_identity_binding_id) WHERE target_auth_identity_binding_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_43`: UNIQUE (target_capability_definition_id) WHERE target_capability_definition_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_44`: UNIQUE (target_role_template_id) WHERE target_role_template_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_45`: UNIQUE (target_role_template_version_id) WHERE target_role_template_version_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_46`: UNIQUE (target_role_capability_binding_id) WHERE target_role_capability_binding_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_47`: UNIQUE (target_authority_policy_version_id) WHERE target_authority_policy_version_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_48`: UNIQUE (target_field_projection_version_id) WHERE target_field_projection_version_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_49`: UNIQUE (target_access_scope_id) WHERE target_access_scope_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_50`: UNIQUE (target_access_scope_member_id) WHERE target_access_scope_member_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_51`: UNIQUE (target_scoped_role_assignment_id) WHERE target_scoped_role_assignment_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_52`: UNIQUE (target_bounded_delegation_id) WHERE target_bounded_delegation_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_53`: UNIQUE (target_delegation_capability_id) WHERE target_delegation_capability_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_54`: UNIQUE (target_individual_clinical_scope_id) WHERE target_individual_clinical_scope_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_55`: UNIQUE (target_clinical_scope_credential_link_id) WHERE target_clinical_scope_credential_link_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_56`: UNIQUE (target_access_restriction_id) WHERE target_access_restriction_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_57`: UNIQUE (target_authority_request_id) WHERE target_authority_request_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_58`: UNIQUE (target_authority_decision_id) WHERE target_authority_decision_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_59`: UNIQUE (target_approved_execution_event_id) WHERE target_approved_execution_event_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_60`: UNIQUE (target_action_audit_event_id) WHERE target_action_audit_event_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_61`: UNIQUE (target_bootstrap_authority_event_id) WHERE target_bootstrap_authority_event_id IS NOT NULL — one typed reference per concrete record.
- `platform_record_references_ix_62`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `platform_record_references_ix_63`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `platform_record_references_ix_64`: BTREE (data_space_id) — referencing-side FK/guard lookup.
- `platform_record_references_ix_65`: BTREE (target_kind_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="platform-logical_operations"></a>

## `platform.logical_operations`

Durable same-operation retry identity and safe result references, not an external-send attempt queue.

**Public kind:** `OPN`. **Scope:** mixed. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @logical_operation; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `data_space_id` | `uuid` | O/C / none | FK platform.data_spaces.id; Required for business target; null only for explicitly platform-owned record | physical refinement |
| `acting_actor_id` | `uuid` | R / none | FK iam.actors.id; Actual operation writer | physical refinement |
| `initiating_actor_id` | `uuid` | O/C / none | FK iam.actors.id; Actual human initiator when a service acts for them | physical refinement |
| `command_key` | `text` | R / none | Implemented typed command contract | physical refinement |
| `idempotency_key` | `text` | R / none | 1–128 chars, no patient/credential content | physical refinement |
| `input_contract_revision` | `text` | R / none | Canonicalisation contract version | physical refinement |
| `input_digest` | `bytea` | R / none | 32-byte canonical input digest; private, never a public lookup key | physical refinement |
| `target_reference_id` | `uuid` | O/C / none | FK platform.record_references.id; Known actual target; no fake ID for denied/unknown source | physical refinement |
| `result_reference_id` | `uuid` | O/C / none | FK platform.record_references.id; Committed result target; exact same result on replay | physical refinement |
| `completed_at` | `timestamptz(6)` | O/C / none | Set only with committed intended local effect | physical refinement |
| `safe_outcome_key` | `text` | O/C / none | Finite non-sensitive success/conflict/outcome code | physical refinement |

### Relationships and foreign keys

- `platform_logical_operations_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_logical_operations_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_logical_operations_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_logical_operations_fk_4`: (data_space_id) → `platform.data_spaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_logical_operations_fk_5`: (acting_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_logical_operations_fk_6`: (initiating_actor_id) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_logical_operations_fk_7`: (target_reference_id) → `platform.record_references` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `platform_logical_operations_fk_8`: (result_reference_id) → `platform.record_references` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `platform_logical_operations_ck_1` (primary key): id.
- `platform_logical_operations_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `platform_logical_operations_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `platform_logical_operations_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `platform_logical_operations_ck_5` (check): btrim(public_id) <> empty string.
- `platform_logical_operations_ck_6` (check): btrim(command_key) <> empty string.
- `platform_logical_operations_ck_7` (check): btrim(idempotency_key) <> empty string.
- `platform_logical_operations_ck_8` (check): btrim(input_contract_revision) <> empty string.
- `platform_logical_operations_ck_9` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `platform_logical_operations_ck_10` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `platform_logical_operations_ck_11` (check): completed_at IS NULL OR isfinite(completed_at); unknown/open uses null, not infinity.
- `platform_logical_operations_digest_ck` (check): octet_length(input_digest) = 32 AND char_length(idempotency_key) BETWEEN 1 AND 128.
- `platform-logical_operations-guard-1`: Operation lookup is scoped before any result; changed digest under same operation key conflicts. Commit operation result and created records together; replay projects current permitted result, never a cached raw patient response.
- `platform-logical_operations-guard-2`: A committed local mutation operation requires completion/outcome and applicable result reference. Unauthenticated attempts without a real actor use safe operational logging, not a fabricated actor row.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `platform_logical_operations_ix_1`: UNIQUE (identifier_namespace_id, acting_actor_id, command_key, idempotency_key) — business uniqueness.
- `platform_logical_operations_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `platform_logical_operations_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.
- `platform_logical_operations_ix_4`: BTREE (data_space_id) — referencing-side FK/guard lookup.
- `platform_logical_operations_ix_5`: BTREE (acting_actor_id) — referencing-side FK/guard lookup.
- `platform_logical_operations_ix_6`: BTREE (initiating_actor_id) — referencing-side FK/guard lookup.
- `platform_logical_operations_ix_7`: BTREE (target_reference_id) — referencing-side FK/guard lookup.
- `platform_logical_operations_ix_8`: BTREE (result_reference_id) — referencing-side FK/guard lookup.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
