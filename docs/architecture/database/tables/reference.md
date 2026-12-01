# reference tables

Status: selected P1.5 physical specification, not applied DDL. All tables inherit the [six common columns](../common-and-types.md); the full expanded column list is in [specification.json](../specification.json). R = NOT NULL; O/C = nullable with exact conditional guards. No hidden automatic grant or fabricated unknown value.

<a id="reference-code_sets"></a>

## `reference.code_sets`

Purpose-specific controlled vocabulary family

**Public kind:** `CST`. **Scope:** global. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @code_sets; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `set_key` | `text` | R / none | Finite family key used by typed guards | physical refinement |
| `display_name` | `text` | R / none | Readable family name | physical refinement |
| `purpose` | `text` | R / none | Source/domain boundary | physical refinement |

### Relationships and foreign keys

- `reference_code_sets_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_sets_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_sets_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `reference_code_sets_ck_1` (primary key): id.
- `reference_code_sets_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `reference_code_sets_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `reference_code_sets_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `reference_code_sets_ck_5` (check): btrim(public_id) <> empty string.
- `reference_code_sets_ck_6` (check): btrim(set_key) <> empty string.
- `reference_code_sets_ck_7` (check): btrim(display_name) <> empty string.
- `reference_code_sets_ck_8` (check): btrim(purpose) <> empty string.
- `reference_code_sets_ck_9` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `reference_code_sets_ck_10` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `reference-code_sets-guard-1`: Published version/value content is immutable; edit by new version. Publication/retirement metadata uses checked technical commands. No self-referential vocabulary is required for the catalogue's own timestamp-based publication lifecycle.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `reference_code_sets_ix_1`: UNIQUE (set_key) — business uniqueness.
- `reference_code_sets_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `reference_code_sets_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="reference-code_set_versions"></a>

## `reference.code_set_versions`

Pinned vocabulary revision; publication and retirement do not rewrite saved values

**Public kind:** `CSV`. **Scope:** global. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @code_set_versions; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `code_set_id` | `uuid` | R / none | FK reference.code_sets.id; Owning family | physical refinement |
| `version_number` | `integer` | R / none | Positive immutable revision number | physical refinement |
| `published_at` | `timestamptz(6)` | O/C / none | Reviewed publication time; never from a client flag | physical refinement |
| `retired_at` | `timestamptz(6)` | O/C / none | Prevents new use without invalidating old assertions | physical refinement |
| `source_description` | `text` | R / none | Local reviewed vocabulary or exact external source/revision | physical refinement |

### Relationships and foreign keys

- `reference_code_set_versions_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_set_versions_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_set_versions_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_set_versions_fk_4`: (code_set_id) → `reference.code_sets` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `reference_code_set_versions_ck_1` (primary key): id.
- `reference_code_set_versions_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `reference_code_set_versions_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `reference_code_set_versions_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `reference_code_set_versions_ck_5` (check): btrim(public_id) <> empty string.
- `reference_code_set_versions_ck_6` (check): btrim(source_description) <> empty string.
- `reference_code_set_versions_ck_7` (check): version_number > 0.
- `reference_code_set_versions_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `reference_code_set_versions_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `reference_code_set_versions_ck_10` (check): published_at IS NULL OR isfinite(published_at); unknown/open uses null, not infinity.
- `reference_code_set_versions_ck_11` (check): retired_at IS NULL OR isfinite(retired_at); unknown/open uses null, not infinity.
- `reference-code_set_versions-guard-1`: Published version/value content is immutable; edit by new version. Publication/retirement metadata uses checked technical commands. No self-referential vocabulary is required for the catalogue's own timestamp-based publication lifecycle.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `reference_code_set_versions_ix_1`: UNIQUE (code_set_id, version_number) — business uniqueness.
- `reference_code_set_versions_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `reference_code_set_versions_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.

<a id="reference-code_values"></a>

## `reference.code_values`

Code/display/chip metadata within one vocabulary version

**Public kind:** `CDV`. **Scope:** global. **Creation group:** M10. **History:** guarded mutable/current projection with row_version; semantic sealing rules where listed.

**Physical refinement:** @code_values; see [refinements](../refinements-and-coverage.md).

**Common, required on this table:** `id uuid`, `created_at timestamptz(6)`, `created_by uuid → iam.actors`, `updated_at timestamptz(6)`, `updated_by uuid → iam.actors`, `public_id text`. Technical guard/PK/immutability rules apply; these are not optional shorthand columns.

| Additional field | PostgreSQL type | Nullability / default | Relationship / rule | Mapping |
| --- | --- | --- | --- | --- |
| `identifier_namespace_id` | `uuid` | R / none | FK platform.identifier_namespaces.id; Allocator-selected; immutable namespace; namespace scope must match row | physical refinement |
| `public_sequence` | `bigint` | R / none | Positive, no cycle; renders public_id under table kind | physical refinement |
| `row_version` | `bigint` | R / 1 | Initially 1; guard increments actual mutations; not caller-editable | physical refinement |
| `code_set_version_id` | `uuid` | R / none | FK reference.code_set_versions.id; Pinned family version | physical refinement |
| `code` | `text` | R / none | Machine meaning; publishing an unknown local state does not implement it | physical refinement |
| `display_label` | `text` | R / none | Human-readable label | physical refinement |
| `description` | `text` | O/C / none | Source/meaning limits | physical refinement |
| `chip_color_key` | `text` | O/C / none | Reviewed theme token, never arbitrary CSS | physical refinement |
| `sort_order` | `integer` | R / 0 | Presentation order, initially 0 | physical refinement |

### Relationships and foreign keys

- `reference_code_values_fk_1`: (created_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_values_fk_2`: (updated_by) → `iam.actors` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_values_fk_3`: (identifier_namespace_id) → `platform.identifier_namespaces` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.
- `reference_code_values_fk_4`: (code_set_version_id) → `reference.code_set_versions` (id); NO ACTION on delete/update; DEFERRABLE INITIALLY IMMEDIATE. declared relationship.

### Constraints and guarded conditions

- `reference_code_values_ck_1` (primary key): id.
- `reference_code_values_ck_2` (check): id has UUID version 7 and RFC variant; no nil/default v4 local primary ID.
- `reference_code_values_ck_3` (check): public_sequence > 0 AND row_version > 0 AND updated_at >= created_at.
- `reference_code_values_ck_4` (guard): public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory.
- `reference_code_values_ck_5` (check): btrim(public_id) <> empty string.
- `reference_code_values_ck_6` (check): btrim(code) <> empty string.
- `reference_code_values_ck_7` (check): btrim(display_label) <> empty string.
- `reference_code_values_ck_8` (check): created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity.
- `reference_code_values_ck_9` (check): updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity.
- `reference-code_values-guard-1`: Published version/value content is immutable; edit by new version. Publication/retirement metadata uses checked technical commands. No self-referential vocabulary is required for the catalogue's own timestamp-based publication lifecycle.

### Indexes

The PK covers `id`. Unique indexes below are constraints/invariant support, not extra duplicate indexes. Code-catalogue and common audit FK exclusions follow the [index strategy](../common-and-types.md#index-strategy).

- `reference_code_values_ix_1`: UNIQUE (code_set_version_id, code) — business uniqueness.
- `reference_code_values_ix_2`: UNIQUE (public_id) — exact public-ID lookup/uniqueness.
- `reference_code_values_ix_3`: UNIQUE (identifier_namespace_id, public_sequence) — namespace sequence in this fixed record kind.

**Access/deletion:** [profile and predicate contract](../access-and-guards.md); no browser/Data API table grants. Business data uses current verified data-space plus resource/action/site projection, never creator ownership alone. No ordinary physical delete/cascade; close/end/restrict or append corrections under the stated domain command.
