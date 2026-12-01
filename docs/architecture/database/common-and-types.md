# Common columns, physical types and invariant rules

Status: P1.5 selected specification, no DDL applied. Every field, including inherited groups, is expanded in [specification.json](specification.json); table chapters list every additional field and its condition. The [canonical six-column contract](../../platform/data/common-columns.md) owns meanings.

## Six mandatory columns

| Column | Physical type | Nullability/default | Enforcement |
| --- | --- | --- | --- |
| id | uuid | NOT NULL; no DB random default | PK, UUIDv7 and RFC variant; trusted server supplies; immutable |
| created_at | timestamptz(6) | NOT NULL; statement_timestamp() convenience default | Technical guard re-stamps authoritative creation; immutable |
| created_by | uuid | NOT NULL; transaction actor setting convenience default | FK iam.actors.id; verified guard context; immutable |
| updated_at | timestamptz(6) | NOT NULL; statement_timestamp() convenience default | Initially creation time; actual changes use non-decreasing DB time; no-op unchanged |
| updated_by | uuid | NOT NULL; transaction actor setting convenience default | FK iam.actors.id; actual human/service writer |
| public_id | text | NOT NULL; no arbitrary text default | UNIQUE per concrete kind owner, exact permanent issuer/type/sequence rendering; immutable |

The actor-setting default is `nullif(current_setting('rikuj.actor_id', true), '')::uuid`; it is not identity verification. Only the verified server adapter sets transaction context. The guard rejects missing/invalid actor/context, validates binding/permission and stamps actual values. No client receives this SQL role or a context-setting endpoint. First-actor self-reference is allowed only through the commissioned bootstrap path.

The physical guard can validate a UUID's version/variant through its stable textual representation, so native uuidv7()/uuid_extract_version() support is not required for this baseline. Actual SQL must be tested on the selected version, not assumed from PostgreSQL 18 examples.

## Physical helper fields

All application tables have `identifier_namespace_id uuid NOT NULL`, `public_sequence bigint NOT NULL CHECK >0` and `row_version bigint NOT NULL DEFAULT 1 CHECK >0`. They implement the selected reference and optimistic-write contracts. `row_version` increments only on actual permitted mutation and cannot wrap/reset; it is not an event/document version number. Append-style rows remain 1 unless a specifically permitted end/retirement/control update occurs.

A table's registered kind is fixed by its schema/table owner, not a caller field. The guard joins namespace/kind, checks exact canonical formatting and keeps the ID pair immutable. Each table has UNIQUE(public_id), UNIQUE(identifier_namespace_id,public_sequence), plus a PK. Across tables, globally unique kind codes prevent identical full public IDs; the registry cannot route a code to two independent table owners.

Business-owned rows additionally have `data_space_id uuid NOT NULL` and UNIQUE(data_space_id,id). Mixed technical rows have a nullable data_space_id only for an explicit platform-owned target/purpose; global control rows omit it. The data-space root's id is the isolation key, not the commercial customer ID. Allocation-counter technical IDs are SYS-issued while the allocated namespace/counter belongs to the business: that deliberate metadata exception is guarded and never applies to clinical records.

## Reusable fields and physical mapping

- Logical Text maps to PostgreSQL text. Required text must be meaningful/nonblank. Optional unknown is null; an empty string does not satisfy a conditional meaningful-description rule.
- UUID references keep exact concrete FK targets. Local primary IDs are v7; provider/source UUIDs are preserved and are not subjected to the local version constraint.
- Date maps to date. Instant maps to timestamptz(6), UTC transport with actual precision. Finite values only; null, not infinity, means unknown/open. Known ends do not precede known starts. A supplied end with unknown start does not invent it; domain precision rules still apply.
- Logical Integer maps to integer unless the particular sequence/revision contract specifies bigint. Versions/ranks are positive. Decimal age uses unconstrained numeric, finite and nonnegative, without an invented medical upper bound or rounding. Money/quantities are outside this first slice's financial scope.
- IanaZone is text validated against the actual database zone catalogue on write. Unknown historical zone stays unknown. Site/display zone is not the operator's browser timezone; P1.8 owns final presentation/conversion contracts.
- Logical Subject/Provenance/EventTime groups are physically expanded only on definitions that inherit them. See the [group owner](../../platform/data/reusable-field-groups.md). Subject local_linked requires patient FK; source_only supports actual reference+issuer OR meaningful description with issuer/exact evidence. No patient number, DOB, midnight or author is fabricated.
- A Code<family> is stored as the original named text column plus an explicit `<column>_version_id uuid`. Both are present/absent together. A composite FK to reference.code_values(code_set_version_id,code) and a deferred family guard enforce the exact family. Published version content is immutable; labels/colour cannot change machine actions. No native Postgres workflow enum or unversioned wildcard code is adopted.
- FieldKeySet is bounded jsonb metadata containing only an array of exact `{record_kind_key,field_key}` pairs (maximum 512 unique pairs). The DB guard validates shape, no extra keys/values and every registry reference. This is not a clinical/financial payload or SQL patch. Empty means none. CapabilityKeySet is a one-dimensional text[] with at most 128 unique known implemented keys; no null elements/wildcards.
- TypedRef maps to the closed concrete-FK union in platform.record_references, never unchecked free-form type/id. EffectRef maps to immutable relational iam.authority_effect_revisions, not generic JSON.

## Constraints and history

Every declared FK uses NO ACTION on update/delete, DEFERRABLE INITIALLY IMMEDIATE. Explicit deferment is allowed only for the documented same-transaction bootstrap/current-revision cycles and must succeed at commit. Unique public IDs, counter pairs and parent keys remain immediate/non-deferrable so conflicting creation is detected predictably. Nullable optional composite FKs use normal MATCH SIMPLE; required data_space_id and target values make cross-space checks enforceable when a link exists.

Cross-row authority/family/version/DAG conditions use named invoker-security constraint guards. A plain CHECK must not query another table: PostgreSQL's [constraint documentation](https://www.postgresql.org/docs/18/ddl-constraints.html) explains the limitation. The table chapters explicitly list both same-row conditions and mandatory deferred cross-row conditions; naming a guard is a requirement for later DDL, not proof it already exists.

Do not use CHECK(now() < expires_at) as a permanent access rule. Validate interval shape on write and current applicability on every protected operation. Similarly, a UNIQUE key does not resolve a suspected duplicate patient by name/phone. No ordinary physical delete/cascade is granted. End/retire/close and append corrections according to domain policy; later approved erasure/retention procedures must preserve necessary key/evidence consistency, not inherit an indefinite personal-data retention assumption.

## Index strategy

Indexes are named and explicit per table in the JSON and chapters. A UNIQUE/PK is the backing index; do not add another identical non-unique index. Required scoped reads start with data_space/site/subject/actor keys, then the actual sort key and id tiebreaker. Public-ID equality lookup uses its unique index. Text name-prefix search uses the selected lower(name) pattern index after authorised population filtering; no trigram extension is assumed and name matching is not identity resolution.

Concrete FK joins/guard lookups have referencing-side indexes unless already covered by a declared unique/prefix. Explicit exclusions: common created_by/updated_by actor references (actor deletion is prohibited; action_audit_event supplies indexed history lookup) and catalogue version/value FKs (small immutable parents, no delete/rekey and no standalone low-selectivity child filter). These exclusions are recorded per FK in the manifest. Counters, active bindings and operation keys have their own unique indexes; nullable-target reference indexes are partial.

These are initial correctness/query-shape choices, not benchmarked performance. Before enabling P3/P4, measure authorised paging and guard lookups, remove redundant indexes only with evidence, and test the counter/reference metadata write cost under the chosen Free-tier budget. Do not infer row volume from an ID suffix or claim hundreds of indexes are automatically optimal.

[Table index](README.md#table-chapters) · [Access/guard contract](access-and-guards.md)
