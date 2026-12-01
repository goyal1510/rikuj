# Supply — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [catalogue.medicine_definitions](#catalogue-medicine_definitions) — One sourced medicine concept/formulation revision
- [catalogue.product_presentations](#catalogue-product_presentations) — One source-scoped brand/pack/presentation
- [pharmacy.dispensing_events](#pharmacy-dispensing_events) — One actual dispensing occasion
- [pharmacy.dispensed_items](#pharmacy-dispensed_items) — One actual supplied product/quantity tied to a prescription item when known
- [pharmacy.supply_returns](#pharmacy-supply_returns) — One actual supplied-item return with disposition evidence
- [supply.purchase_requests](#supply-purchase_requests) — One procurement request for an operating purpose
- [supply.purchase_order_versions](#supply-purchase_order_versions) — One approved/issued supplier order version
- [supply.purchase_order_items](#supply-purchase_order_items) — One ordered product/service quantity and price basis
- [supply.goods_receipts](#supply-goods_receipts) — One actual supplier delivery receipt
- [supply.goods_receipt_items](#supply-goods_receipt_items) — One received/accepted/rejected portion of an order line
- [supply.supplier_returns](#supply-supplier_returns) — One supplier return portion with dispatch/acknowledgement evidence
- [supply.unit_conversions](#supply-unit_conversions) — One effective product-specific unit conversion basis
- [supply.stock_lots](#supply-stock_lots) — One source-scoped batch/lot at receipt
- [supply.stock_movements](#supply-stock_movements) — One quantity movement between stated custody/location contexts
- [supply.stock_reservations](#supply-stock_reservations) — One stock quantity reserved for an identified purpose
- [supply.stock_counts](#supply-stock_counts) — One observed stock count, distinct from adjustment
- [supply.recall_events](#supply-recall_events) — One source notice and tracked affected batch scope
- [supply.recall_lot_links](#supply-recall_lot_links) — One stock lot implicated in a recall
- [supply.storage_observations](#supply-storage_observations) — One recorded storage/cold-chain observation and exception
- [supply.asset_commissioning_events](#supply-asset_commissioning_events) — One received/installed/checked/commissioned physical asset event
- [supply.maintenance_plans](#supply-maintenance_plans) — One effective maintenance/check schedule and basis
- [supply.maintenance_events](#supply-maintenance_events) — One actual fault, work, check or restoration event
- [supply.purchase_request_items](#supply-purchase_request_items) — One requested product/service portion with its operating justification

<a id="catalogue-medicine_definitions"></a>

## `catalogue.medicine_definitions`

One sourced medicine concept/formulation revision

**Ownership:** business. **Coverage:** C23. **Specification wave:** W4. **Registered public-ID kind:** `CMD`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_release` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `generic_name` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `formulation_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `strength_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `route_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `product_id` | `uuid` | R | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals catalogue.medicine_definitions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_0ad75e640d7cc9b34e_ck` — primary key: id
- `p_6cdc532f36bd1e7107_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8ea59a6b7b04b90c0e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_33c4e99de025c76bed_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_28b7a011d29bff236a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3aae20b3a7ecbe2510_ck` — guard: Source medicine/product/formulation/pack and prescribed/supplied quantities have explicit unit basis. Substitution preserves original prescription item and actual product/lot. Returned stock is not automatically usable or refunded.
- `p_7ec33806f5d4f22ec9_ck` — check: reference_kind_key = 'catalogue.medicine_definitions'
- `p_68efb1372e4585d1d6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_55eae6e90cfdbeb713_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c40f5ba03167563f44_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6d6066024d71159af1_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_768deb42520eabf2ff_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f720f4ba10893eb47_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3784bc0d37aa24996d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72b2e8c768757963b5_ck` — check: source_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27619642bb9baf5539_ck` — check: source_release is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c6207eac716cff305_ck` — check: generic_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ac07462f702985825_ck` — check: formulation_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c00086840f3bbec770_ck` — check: strength_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67ad2e6c21ed8937b0_ck` — check: route_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7239cbd9590e0c1a7a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_538259216f33ce8743_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e06e11beccdd000e40_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9df4fd5b2730415cda_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_04b4da18c9e2103ee4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bd6bbe75b7460180d2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7118e55ee70e081410_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ed19ea56630e8de46d_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_15bd7b82b1183ecc93_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_db04867f171a5b0d69_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_7f8d8a5b13c3b3de84_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_03b30d057077bd625a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_915dca7aaf37dd2301_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b3cd67847d849e14af_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d7988576c88c0fbb2a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d8efcc127975fd3b4c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_48a0a204dd06b06da4_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a5a52dad0833290159_ix` | `data_space_id`, `product_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_ca4d80d8ef0c2bd950_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="catalogue-product_presentations"></a>

## `catalogue.product_presentations`

One source-scoped brand/pack/presentation

**Ownership:** business. **Coverage:** C23. **Specification wave:** W4. **Registered public-ID kind:** `CPP`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `brand_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `manufacturer_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `pack_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `pack_unit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `product_id` | `uuid` | R | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `medicine_id` | `uuid` | O | `catalogue.medicine_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals catalogue.product_presentations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e0d66587f7f74336a7_ck` — primary key: id
- `p_c04fcd3bb5579bbc90_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b316b22a686fa64f9f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_440b9b2c0719d8a83b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_fdcf273d25fc5ba045_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_92bc7a1411fa98e8d5_ck` — guard: Source medicine/product/formulation/pack and prescribed/supplied quantities have explicit unit basis. Substitution preserves original prescription item and actual product/lot. Returned stock is not automatically usable or refunded.
- `p_53ea764e1db54dfa8f_ck` — check: reference_kind_key = 'catalogue.product_presentations'
- `p_5ee164ca788952e380_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3b69d2376df61cfbab_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4b6eb9d505d3f881c4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2f1613f5600add56f0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc89a4c705e041c281_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f549abbb8a619ca4bb_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4608a4543de390b428_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56039ad91e7a47d252_ck` — check: brand_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e9e2e80d13c70ba73a_ck` — check: manufacturer_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c34128d4ff858113e7_ck` — check: pack_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d59a21c44fd311fdf9_ck` — check: pack_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb41d6623aafb1687b_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ccb09118b4005ee897_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5757e20ce8c481b0be_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7276bcf0848b24cbad_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb4b16e9792153d84e_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a9cb9a8c1131d58d08_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8daa8c85988c17b380_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7bda2fc87183d9f0e6_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a49c1c683832011270_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_44cb496085afed7cc3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_88e73e7494a21dda43_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5eb138331d5449f637_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6287fd52a11b3c0868_fk` | `data_space_id`, `medicine_id` | [catalogue.medicine_definitions](06-supply.md#catalogue-medicine_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_87d8b1eb9a54d5e5c3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e42b333490129c3316_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4f9d312cec09a946b3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b96597dd53c98a3c63_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_73cb246dd071772e1c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b7ce2ae7a7f2b3de58_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5d9fd018e677fe1df4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_11f855407e283914be_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_974f1af3467e5c1c84_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0bb8a666738307c1a5_ix` | `data_space_id`, `product_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_80f6777cf44a95f988_ix` | `data_space_id`, `medicine_id`, `id` | false | medicine_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: medicine_id |
| `p_efb324bca9f897061d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="pharmacy-dispensing_events"></a>

## `pharmacy.dispensing_events`

One actual dispensing occasion

**Ownership:** business. **Coverage:** C23. **Specification wave:** W4. **Registered public-ID kind:** `PDE`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `dispensed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `dispensing_source` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `prescription_version_id` | `uuid` | O | `clinical.prescription_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals pharmacy.dispensing_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9f6e0826d1e8b755d8_ck` — primary key: id
- `p_714250f58778545f68_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a09c1908384353fdd9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7c4e2bf1de9d40b896_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_8c92f7c0b9de24befc_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8b7531dd47dc70fb5d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8dbdfce3f34506a86e_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a4d18da3d2d9f8665c_ck` — guard: Source medicine/product/formulation/pack and prescribed/supplied quantities have explicit unit basis. Substitution preserves original prescription item and actual product/lot. Returned stock is not automatically usable or refunded.
- `p_1e32acb6cd9c29eafb_ck` — check: reference_kind_key = 'pharmacy.dispensing_events'
- `p_f88b0fe184509c71ce_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_abb05c326764309759_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_5976d4bf2682cb4b69_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_603499cc54376a06a4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_81477cec7926cf3936_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86ccb0dabb098b95a9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_916973e1a9fcc465dd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87522a407317b6bea2_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_844154ea8269d89fe3_ck` — check: dispensed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_708be63f806e63ea6a_ck` — check: dispensing_source is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dce999c2be2a10b4d0_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_62a9b969533d148326_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4ddd1dbb32e99b87ef_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b251aeef8a7036ee7_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cf2b4c262b29c7588b_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0aa80db0b371daae6e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6a93017c56d7e39dda_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5e491af66ac7386b5a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bb81dbbffe8fc84020_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_537386e9368955c1b0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1babe249e99651474f_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fd916b44ac221edccb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eb2b2a8123ea4557c8_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7ea21003c91930710_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7601f1e55c7eda7aed_fk` | `data_space_id`, `prescription_version_id` | [clinical.prescription_versions](03-clinical.md#clinical-prescription_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d2be1ccd41edc8df93_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8a61847c6bce91acc0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4bbc8d5ffcff83ca4b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_af2ee874a040f7b4af_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c6d1259a21da8d9d7f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fdb23cd5ce2ebff75b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_61c36001c8f67e7ac6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ee199aa4d5d8955234_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ec46c267c96e1ff4e0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6df72e8300c7f054bc_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_840a6f3a8b0f6822cf_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f5f2328fc11f4629e3_ix` | `data_space_id`, `prescription_version_id`, `id` | false | prescription_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: prescription_version_id |
| `p_04dc23dce1ade5bfd6_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_92515c4ad9a261c533_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_0484ed4eac63bb0fca_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="pharmacy-dispensed_items"></a>

## `pharmacy.dispensed_items`

One actual supplied product/quantity tied to a prescription item when known

**Ownership:** business. **Coverage:** C23. **Specification wave:** W4. **Registered public-ID kind:** `PDI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `supplied_quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `supplied_unit` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `substitution_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `supply_status` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_price_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `dispensing_id` | `uuid` | R | `pharmacy.dispensing_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `prescription_item_id` | `uuid` | O | `clinical.prescription_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `stock_lot_id` | `uuid` | O | `supply.stock_lots`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals pharmacy.dispensed_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `stock_movement_id` | `uuid` | C | `supply.stock_movements`; Required for actual local stock issue; source-only supply does not fabricate a local movement. |

### Constraints and transactional guards

- `p_a51083389747c7f80c_ck` — primary key: id
- `p_c43419c0f7ba837852_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e6fea0e19358a2df30_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3e33ff3f921a65760b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_dee550b7a72eba3b22_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_520489217f30df4de0_ck` — guard: Source medicine/product/formulation/pack and prescribed/supplied quantities have explicit unit basis. Substitution preserves original prescription item and actual product/lot. Returned stock is not automatically usable or refunded.
- `p_e03a6d66238c80b2c0_ck` — check: reference_kind_key = 'pharmacy.dispensed_items'
- `p_bc1eebb397b88b1a22_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_90cc7e786ae7e905ee_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1f887286d5b5a5537a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_77e05f0aa4f418eb9a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6fedca0bad6d1faacb_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e5fcb27dad2742b02_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7d06a9598151019c39_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d8638c2f88a91ae10_ck` — check: supplied_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_f17663024514efc2ab_ck` — check: supplied_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0de7f6b9c86f085bcc_ck` — check: substitution_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aa16f5a0c8dadc2f80_ck` — check: supply_status is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb84e86ab866cfb5e2_ck` — check: source_price_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9fc45f0accdfca96a7_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_103292404a10dfed7d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0002f7597aa2bb3297_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fd30a664d94bd97dc4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_664e31a9dd9910b2ea_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_459df472364dcd2913_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fe64d133c84f21ab5b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7b3e9fc650eb83662_fk` | `data_space_id`, `dispensing_id` | [pharmacy.dispensing_events](06-supply.md#pharmacy-dispensing_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_82efd2c1f79efcbfc3_fk` | `data_space_id`, `prescription_item_id` | [clinical.prescription_items](03-clinical.md#clinical-prescription_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dca65cbbb8b52dff9c_fk` | `data_space_id`, `stock_lot_id` | [supply.stock_lots](06-supply.md#supply-stock_lots) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_17447206383624be18_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fed11df9f96e52d1a7_fk` | `data_space_id`, `stock_movement_id` | [supply.stock_movements](06-supply.md#supply-stock_movements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_618050bc5398bbd51b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_fc0cd29d8e8e9c283d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c7ad3690ffab181579_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_eb34f2ba4ad0b95d2b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a5d78646052b808cd6_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_182c9df50a35560f21_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ee50f8a2a554a3d992_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e197161d23ee2ef5dc_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ea2308fed3d4f63f6c_ix` | `data_space_id`, `dispensing_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: dispensing_id |
| `p_737ba45c97b2ad0c2f_ix` | `data_space_id`, `prescription_item_id`, `id` | false | prescription_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: prescription_item_id |
| `p_ccc7a4751b0240b30a_ix` | `data_space_id`, `stock_lot_id`, `id` | false | stock_lot_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: stock_lot_id |
| `p_c13e7e6d8ccf12acf6_ix` | `data_space_id`, `stock_movement_id`, `id` | false | stock_movement_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: stock_movement_id |
| `p_5391ca534258d1cf28_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="pharmacy-supply_returns"></a>

## `pharmacy.supply_returns`

One actual supplied-item return with disposition evidence

**Ownership:** business. **Coverage:** C23. **Specification wave:** W4. **Registered public-ID kind:** `PSR`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `returned_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `returned_quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `return_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_disposition` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `dispensed_item_id` | `uuid` | R | `pharmacy.dispensed_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals pharmacy.supply_returns; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e3f4c25fbd4205ad00_ck` — primary key: id
- `p_ef05b4b312f06a54bf_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7b3f27565770581f5e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4995333a5455c05ef8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_be0d4a8cc59ee9701e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1d2cd5d7babfc9fb91_ck` — guard: Source medicine/product/formulation/pack and prescribed/supplied quantities have explicit unit basis. Substitution preserves original prescription item and actual product/lot. Returned stock is not automatically usable or refunded.
- `p_6698dae0803d82f673_ck` — check: reference_kind_key = 'pharmacy.supply_returns'
- `p_3df932c414d6598b13_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3f0bc71da9cdd49c68_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a34f64d9f2d8dc00de_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_419d24f8dd5984e304_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7bb3491e3131eb500f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f04ed8ccda1fc3df08_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_538e16dced96590b74_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c5685c052e4d6f7cae_ck` — check: returned_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_21316865c4e7acef77_ck` — check: returned_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_4405b0de3effee43c4_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d74cb330be9b42c52b_ck` — check: return_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4dafd8fc72ea9af945_ck` — check: recorded_disposition is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7231e8852fc5b34685_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8bd7545d70de1819f0_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6a0bf6a7f8f32990b4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f717bf7e08d835c8c7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5aea9eaafb5c9367be_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e0b6911bd28b416eca_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_416d8814e83adb5b16_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_89ccb51b7b7e195ede_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7d8211425db7389c13_fk` | `data_space_id`, `dispensed_item_id` | [pharmacy.dispensed_items](06-supply.md#pharmacy-dispensed_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_783f7bf70440f1bb06_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_63124fd365435773e3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c9ecdb4549ffb4acfc_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_993c43722454689883_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_90e14e1c4f32dd17a4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2ce16b47f3a30676cd_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_bf20264a3cafa85c7e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6c49d2da80fb25179e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6fc9420ddd259450c1_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9fa040f27c730bf95c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0e70b8943e8dc6e65f_ix` | `data_space_id`, `dispensed_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: dispensed_item_id |
| `p_7efc8fab34e9500be2_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_b9f03318ef324a5bbf_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-purchase_requests"></a>

## `supply.purchase_requests`

One procurement request for an operating purpose

**Ownership:** business. **Coverage:** C24. **Specification wave:** W4. **Registered public-ID kind:** `SPR`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `requested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `needed_by` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `justification_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_state` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `site_id` | `uuid` | R | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.purchase_requests; immutable. |
| `requested_state_version_id` | `uuid` | C | Pinned code family supply_purchase_requests_requested_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_da28c1fa5025287185_ck` — primary key: id
- `p_f800b59f09b58ca7d1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a8b4aecd6254ab279a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b2df68b1dc5a7d3ff8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_cdba631a09c966f967_ck` — guard: CODE: requested_state belongs to supply_purchase_requests_requested_state at requested_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0082f81739c0e2e30e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e357dfb61045d83c9a_ck` — guard: Requested/ordered/delivered/accepted/rejected/returned quantities are separate and unit-compatible; accepted+rejected cannot exceed actual received portion without an explicit later correction. Supplier invoice/payment is not goods acceptance.
- `p_fb8254f24b0e710234_ck` — check: reference_kind_key = 'supply.purchase_requests'
- `p_ea58dcb75982cba095_ck` — guard: Code requested_state and requested_state_version_id either both null or same published family supply_purchase_requests_requested_state; no caller-controlled family.
- `p_d772d392a6c65b40db_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d69ec75530abd88705_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ffd9709832418939ce_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5a73e8ae79a221ebb3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bbd3e1b58015ed862c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_377382c3222fc8c37c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9c41bb49d70e5c1bbc_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa1e04f9632358c5d0_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3b4b98843eca650422_ck` — check: needed_by is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67b1d687355efbf106_ck` — check: justification_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5abc84efc5495af738_ck` — check: requested_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_57835b4434ae0efc71_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17971cbb9938798e1a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8ad9f3398e9a9cfad3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d835fa390c5840e7ee_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_41cfd081d9165836fc_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_81cfe34e495f6efba0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_74ee9d4c66d7c810d5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d12ca26c54b545b188_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c8c3b72106b6630b0_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_46d19a859312494c29_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c52db9984e3f661162_fk` | `requested_state_version_id`, `requested_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_6eb3c1205f94566d72_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_02890d90ee1ef2b1a6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_65fe63aae2b4b64ade_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c904923dae2bc76ab3_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6113d2d614a47a532f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d7250fcf6d254b7039_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_882e017bde3e525137_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_18d0788cb9198effaa_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f4bdebb3ee7a7dfa17_ix` | `data_space_id`, `site_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_5f0d1024bd99006e68_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-purchase_order_versions"></a>

## `supply.purchase_order_versions`

One approved/issued supplier order version

**Ownership:** business. **Coverage:** C24. **Specification wave:** W4. **Registered public-ID kind:** `SPOV`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `order_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issued_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `expected_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `supplier_party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `request_id` | `uuid` | O | `supply.purchase_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_version_id` | `uuid` | O | `supply.purchase_order_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.purchase_order_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_5349a4063b08cd1ee2_ck` — primary key: id
- `p_b35e28417549952840_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bd9fec471cc95a8b7f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7598f7e12f07b921c9_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4e00163bcd10442ec9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d8a154fd6b8ac310f0_ck` — guard: Requested/ordered/delivered/accepted/rejected/returned quantities are separate and unit-compatible; accepted+rejected cannot exceed actual received portion without an explicit later correction. Supplier invoice/payment is not goods acceptance.
- `p_8ad294a566c7626ece_ck` — check: reference_kind_key = 'supply.purchase_order_versions'
- `p_f0ad60ef6f597254da_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8f15313a2a8295fa0c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4a58e783697be94ffd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4173afefe46897a56b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca362a2d4485b5bb69_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d14342d537efde017_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_57c32e3b518cb5dc15_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef1bbd5c5908838daa_ck` — check: order_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c1d17a911ceb9b63a9_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2986e67d519aaa0663_ck` — check: expected_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c33980f7c35e9df07b_ck` — check: revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5237f1247ded0162c3_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0aa854430d40fb339_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_eddf3753033b320a73_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e15b0fa437ae927720_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5d77ef39b1ff5c817c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_780f407f978f5606f0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f054f533434a8c00fa_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6fe31678fe287cbdca_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c957e76ae35f7cc1d1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8a5272d0cbd39c6ea2_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_978367221959cb4dbe_fk` | `data_space_id`, `supplier_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_be6614acac992da66f_fk` | `data_space_id`, `request_id` | [supply.purchase_requests](06-supply.md#supply-purchase_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_12028cac3f2eeb1382_fk` | `data_space_id`, `previous_version_id` | [supply.purchase_order_versions](06-supply.md#supply-purchase_order_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6feb145bb79f074644_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_34f0cce6a056f9e75c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_19eebbe6ced930e9cf_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d3b7a1d3af74f8f4c1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_59b6c7da9936e89427_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6f79aa8d0b121fff67_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_749f5edeb68836a1da_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9730b43a12423e2f1c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_10737488e33e70b270_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2b103dbefcc5bbb36e_ix` | `data_space_id`, `supplier_party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: supplier_party_id |
| `p_9d96ab7c94c1c1b9ad_ix` | `data_space_id`, `request_id`, `id` | false | request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_7cd69b634cb30a86c9_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_e5540201de44171871_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-purchase_order_items"></a>

## `supply.purchase_order_items`

One ordered product/service quantity and price basis

**Ownership:** business. **Coverage:** C24. **Specification wave:** W4. **Registered public-ID kind:** `SPOI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `ordered_quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity_unit` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_price` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `price_currency` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_price_unit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `order_version_id` | `uuid` | R | `supply.purchase_order_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `product_id` | `uuid` | O | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `request_item_id` | `uuid` | O | `supply.purchase_request_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.purchase_order_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_867eb4f22fda6e5ea9_ck` — primary key: id
- `p_3aad6912a4bb07f30f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_88fd516b85a05d59e8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_034e7758e59398a018_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_16f96820529242dfde_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_781e88eda89a36dc84_ck` — guard: Requested/ordered/delivered/accepted/rejected/returned quantities are separate and unit-compatible; accepted+rejected cannot exceed actual received portion without an explicit later correction. Supplier invoice/payment is not goods acceptance.
- `p_f05d7a039215570906_ck` — check: reference_kind_key = 'supply.purchase_order_items'
- `p_cb0a71d96ce4d4e8b8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a91e739aa70288681f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_25c115d4de40b7fcf5_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5e387534f0700924d0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de8dd8a54804d60be6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_36219ece193c91e155_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60368190c673ed8b53_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ffefc5252c2ad7240a_ck` — check: ordered_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c26fbb479ea9ddde23_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2cabb27a95afaa4aed_ck` — check: unit_price is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_8cf8d416a3e8e9e9d6_ck` — check: price_currency is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5959f434e420b22b91_ck` — guard: price_currency if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_0e4511128bd7ac693e_ck` — check: source_price_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d99a6b6c26103336b4_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5f463d55230c562d7a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_df5eda0d1216899d81_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_11a2daacd420073f52_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_27f50251079f67b931_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5231765a93558e8eb7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f15642f9a8245feb6c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_60d2a27480b07d2d7d_fk` | `data_space_id`, `order_version_id` | [supply.purchase_order_versions](06-supply.md#supply-purchase_order_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b1f268de24de757cc0_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2dc001dcc4388bfb94_fk` | `data_space_id`, `request_item_id` | [supply.purchase_request_items](06-supply.md#supply-purchase_request_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_99896062585c1c0169_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_66666d070053776f43_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_bdba9fae72dec5ee07_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4f817db02f70c74a84_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ed52c9c0ad2ccc5e0c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e2e8158a378e15ce70_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_81d792793bef75d42b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_934378107a44545d5e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6e0b4a4a770f396c99_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c6fb58fe62a97abd64_ix` | `data_space_id`, `order_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: order_version_id |
| `p_612426dd0596322561_ix` | `data_space_id`, `product_id`, `id` | false | product_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_1a846e73ffcb8a7580_ix` | `data_space_id`, `request_item_id`, `id` | false | request_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: request_item_id |
| `p_a705c07a5d529c6609_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-goods_receipts"></a>

## `supply.goods_receipts`

One actual supplier delivery receipt

**Ownership:** business. **Coverage:** C24. **Specification wave:** W4. **Registered public-ID kind:** `SGR`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `delivery_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `received_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `receiving_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `order_version_id` | `uuid` | O | `supply.purchase_order_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.goods_receipts; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_8c813071c4283fb002_ck` — primary key: id
- `p_2843b212c4771a698e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_70fa9f0d3aca0752d3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6e6a4a96bb4f204195_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1a8c2dfc817161821c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3a43ee68a7be7e0e71_ck` — guard: Requested/ordered/delivered/accepted/rejected/returned quantities are separate and unit-compatible; accepted+rejected cannot exceed actual received portion without an explicit later correction. Supplier invoice/payment is not goods acceptance.
- `p_37f3a9c40933217de8_ck` — check: reference_kind_key = 'supply.goods_receipts'
- `p_4e27b030816fd98456_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ff618911c8dee26182_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_575cf0b0e53896982f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0900d4f03c1c2703e7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_520c07cf38249b730a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c606015097d0106d3c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bbd6e3d1fd0e426b6f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_871cb6048d8fe343de_ck` — check: delivery_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3815fa9f4db198d6ad_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3c0d1331d2bf319f24_ck` — check: receiving_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dc81dcaeb86d83553d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d3566730be076da276_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_69f42c00a500492c06_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8118955e01228c3375_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ded86c6c997c02a03b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_98b5a95626be9cb7ba_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f7da55658c5edfd635_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cc817f1f575a86c499_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b58d5aad069c5bce53_fk` | `data_space_id`, `order_version_id` | [supply.purchase_order_versions](06-supply.md#supply-purchase_order_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7de23b0fac927fb54_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_90a9a63771b8cab6e0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ae3c411b80cfe511e3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3b0461617594862ce2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_51a5b1d5dfd618dc77_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bca344a0d881ab9bd9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a90c5b660299e313a8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6e4da25d576470ee34_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b40e3e2f30a6d2dab5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_eabce4da987204a0f0_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d0f8dc599c41ec956a_ix` | `data_space_id`, `order_version_id`, `id` | false | order_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_version_id |
| `p_8ae2c73821312b7e79_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_c26d64cd7d5de8fa37_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-goods_receipt_items"></a>

## `supply.goods_receipt_items`

One received/accepted/rejected portion of an order line

**Ownership:** business. **Coverage:** C24. **Specification wave:** W4. **Registered public-ID kind:** `SGRI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `received_quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `rejected_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity_unit` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `rejection_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `receipt_id` | `uuid` | R | `supply.goods_receipts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `order_item_id` | `uuid` | O | `supply.purchase_order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.goods_receipt_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_8a2e1e41e2e2139307_ck` — primary key: id
- `p_f6c1a42b605f702c2b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_366825a643cf31449d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_219307f2b99de111ee_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6a799105f283768e16_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_697f591fdd2a4696fe_ck` — guard: Requested/ordered/delivered/accepted/rejected/returned quantities are separate and unit-compatible; accepted+rejected cannot exceed actual received portion without an explicit later correction. Supplier invoice/payment is not goods acceptance.
- `p_80024465c940a86209_ck` — check: reference_kind_key = 'supply.goods_receipt_items'
- `p_4b572e152ff78f2c64_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_206962405e1686cfeb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_48dbeb0774dd744386_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7d99fe0cccbb745f7b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8bcb8fdc9a1d6af9d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f3cc0b35b03bbf8da_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5857f7ef68e57dff9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67c6d9c534b21abb82_ck` — check: received_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d80f7eba6af15de155_ck` — check: accepted_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d648f8446a1bdcb992_ck` — check: rejected_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_684df5fe6769927e8d_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b36eb38f7f430fa49_ck` — check: rejection_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a98400ea2d0d13326e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_84c501f07da45eaf4c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ccf24aefb84164588f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_53ba3a01575ee9e64f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c36126604f58a871ae_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_16360ca8f68fd65022_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9d257e9ab901c402a2_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_27891dd1e6743f3c68_fk` | `data_space_id`, `receipt_id` | [supply.goods_receipts](06-supply.md#supply-goods_receipts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ab3e88a2867fc8b7a9_fk` | `data_space_id`, `order_item_id` | [supply.purchase_order_items](06-supply.md#supply-purchase_order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3448ef7cb40f13483f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_db2627eb211937f038_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_10489d2d5c0a122dd8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_63baac887b27bd88b6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_43a0ed13faf7e3ccfa_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_61f34fc6ead902bfc9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3b0016bb6747984b3a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8b8ae7e301f079ba6f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d1bc3599955f14bd27_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ac6d8e3ec9d2171699_ix` | `data_space_id`, `receipt_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: receipt_id |
| `p_505ab86afbaf38ef59_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_330c2e256e0932113d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-supplier_returns"></a>

## `supply.supplier_returns`

One supplier return portion with dispatch/acknowledgement evidence

**Ownership:** business. **Coverage:** C24. **Specification wave:** W4. **Registered public-ID kind:** `SSR`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `returned_quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity_unit` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `dispatched_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acknowledged_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `return_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `receipt_item_id` | `uuid` | R | `supply.goods_receipt_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.supplier_returns; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_69b8343482e0797ef5_ck` — primary key: id
- `p_30e056905ecd11d510_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f5b5ae8a7945e34377_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4b183d2d3abb1fc9f6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_75b7e3e7d38b8c1d09_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_96c02a2d11d6f3f8d5_ck` — guard: Requested/ordered/delivered/accepted/rejected/returned quantities are separate and unit-compatible; accepted+rejected cannot exceed actual received portion without an explicit later correction. Supplier invoice/payment is not goods acceptance.
- `p_7a8edb281c988240d9_ck` — check: reference_kind_key = 'supply.supplier_returns'
- `p_5040e5379ad723b7aa_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b305c152d3ff604867_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6af89bbad904a5b80d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_245eb0be009a1c4e35_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92fd763a8db0a591fc_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86ccd097bfba526a21_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ebca37d2d67cbe016c_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88500e8b6431abe1a2_ck` — check: returned_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_6143fecffa53356195_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2777facb7eb8cb6c2b_ck` — check: dispatched_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9b0d5bb9094319d8be_ck` — check: acknowledged_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_41e78caa73e9308e64_ck` — check: return_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_220c419b8f5add9944_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e6a3c7c5d5f653cf8f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2fc5068ca282edaa7e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8503f7bc0bb178c750_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e5d17024d36033e992_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ad509448af62e673a3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cfbc0c7159e17a0a6b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_48466cf57fe321c97a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9bcba75dfa0292999f_fk` | `data_space_id`, `receipt_item_id` | [supply.goods_receipt_items](06-supply.md#supply-goods_receipt_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_18d51f50e3f6431b56_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_01302730a8f6f560d8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10ea842f3f571d277b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3d67788db9a1bb5994_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fb56ed4234e081e1ff_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1a77662bb6d3cdd621_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_cb91bfec93c23917b0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e235f30c79f087c4b5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b761c5d5bc49597b83_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_221f8f863e9b97faa9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_bda417b8bd3e51e3d3_ix` | `data_space_id`, `receipt_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: receipt_item_id |
| `p_a8c004488cff4b6ae1_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_dbd203d08b06a8afeb_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-unit_conversions"></a>

## `supply.unit_conversions`

One effective product-specific unit conversion basis

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SUC`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `from_unit` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `to_unit` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `conversion_numerator` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `conversion_denominator` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `product_id` | `uuid` | R | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.unit_conversions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_aa3038105c66ca0c29_ck` — primary key: id
- `p_7f347e13ba0c9798a5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6dc870f4d38695d73d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_92c4dd6c880cf7673f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8c4920045218989f21_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_913d9cb1695f65470c_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_def148a3f57daa58cb_ck` — check: reference_kind_key = 'supply.unit_conversions'
- `p_c1ea350077849c4738_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e304058dd7dc0a98bd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5f42610b511373ed58_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1200f380b11b92cf3c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d53043bafec3072f7_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c743e014cab28ca3d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_630ab921f03b792349_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ce9e7a544a8099ad1c_ck` — check: from_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bf60273f298a5a1ab0_ck` — check: to_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01fa2d796ac5020a1a_ck` — check: conversion_numerator is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_289ce9537c41c595c4_ck` — check: conversion_denominator is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_1f2deb7f3eaa6bf2f3_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0d6827f72cd57b768a_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ed897e1772dc9dc5a3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_592f278e2ce371e8cd_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8096f8bd03fe18910c_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_cb7b967b558c5b6037_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a594214c1e7b4434b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f820a5f4f6d1298e27_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a28f9e3a86fb241024_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fe8b0bd39cf928597e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3d8ef714baa77abfe0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b9b3e4684d7d0cddd6_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f7b247cd657a2e9842_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0057a57fa0af7a977d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ae6db00c4a478f480c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8c7f79bb49cda29079_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5b042324d74a8604ae_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ae512e6d739ab1bcf1_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_74a3a8c3ee24a39604_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a8028dd4bd902bd337_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0978b143f43375e922_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ae6e6b15b2f54c0043_ix` | `data_space_id`, `product_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_69f98b6fdb6a49a6df_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-stock_lots"></a>

## `supply.stock_lots`

One source-scoped batch/lot at receipt

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SSL`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `batch_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `manufacture_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `expiry_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_lot_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `product_id` | `uuid` | R | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `receipt_item_id` | `uuid` | O | `supply.goods_receipt_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.stock_lots; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c5e8b826e4fd4d6e89_ck` — primary key: id
- `p_889402a6019a86971e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5b079dd013604731de_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2438389ac6bc1dd419_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f08a877ff41154ead4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c70503dfee2e9be4ce_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_11c1c607d3f1c7fd8c_ck` — check: reference_kind_key = 'supply.stock_lots'
- `p_4bbae2769040284132_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_31ff05ab1269d83b61_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_50cd186e37e9e218cc_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5a464d60907e8d6a3a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d11db9331e5e5c3d2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6274a82784db4c0cbe_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32d83426a24de8d5a0_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5370ed0a83fa5cb8ec_ck` — check: batch_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_737c1d683f18c17203_ck` — check: manufacture_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_658127570a97be31ca_ck` — check: expiry_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1b2d19d988d0ff1bee_ck` — check: source_lot_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3dfa43784d34401e8d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b93d69f17fe5a60173_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_12bd8d7adc1a3f0a96_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f83c9a075709494820_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9b24b14874bff73796_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_24fa857373a2b9357a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1041661caae69d1ee5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c25e6ddb12dd09d4c6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_837bf7fc3cfbb441eb_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_adfb5e48b6697da6cf_fk` | `data_space_id`, `receipt_item_id` | [supply.goods_receipt_items](06-supply.md#supply-goods_receipt_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ea6b8a14bc097aa773_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ee59c63a1832680059_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_af222c45e21eeb48e0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_91f1d31ea2488b7502_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_163ac76b0392819376_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4042d98045c696ed7c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9b962ee12b10fd269e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a22bf047c4e5092224_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_24e809abd59566ff8f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_664585ad5fc634e520_ix` | `data_space_id`, `product_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_d8c282aa820fdc0b10_ix` | `data_space_id`, `receipt_item_id`, `id` | false | receipt_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: receipt_item_id |
| `p_f0b963b223386cbf5b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-stock_movements"></a>

## `supply.stock_movements`

One quantity movement between stated custody/location contexts

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SSM`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `movement_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `from_location_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `to_location_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `lot_id` | `uuid` | R | `supply.stock_lots`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `source_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `from_location_id` | `uuid` | O | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `to_location_id` | `uuid` | O | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.stock_movements; immutable. |
| `movement_kind_version_id` | `uuid` | R | Pinned code family supply_stock_movements_movement_kind; code and version either both present or both null. |
| `unit_code_version_id` | `uuid` | R | Pinned code family supply_stock_movements_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_805660b4993aa13618_ck` — primary key: id
- `p_0d5264cb1996da0e3b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_48a7d13a47f7c3a146_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2899c1df0a6094cf83_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6ea519d2d57835f7d7_ck` — guard: CODE: movement_kind belongs to supply_stock_movements_movement_kind at movement_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_543de92c249b3ff8a1_ck` — guard: CODE: unit_code belongs to supply_stock_movements_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a6ca14879289756bc9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_92245526b55874e50f_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_243546c1bfddaf4070_ck` — guard: Exactly one applicable direction: known from/to distinct locations or explicit outside custodian source context; positive movement quantity. No silent negative-stock policy: deny unsupported local issue unless configured reviewed exception.
- `p_76cd2eee3d71e200f7_ck` — check: reference_kind_key = 'supply.stock_movements'
- `p_98262bbf94bfa27b5d_ck` — guard: Code movement_kind and movement_kind_version_id either both null or same published family supply_stock_movements_movement_kind; no caller-controlled family.
- `p_2a6da371adf6a39fc8_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family supply_stock_movements_unit_code; no caller-controlled family.
- `p_65031d9a85f3d9db09_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8eebfd9623a99512bd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_394ae612b0b59f677b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ec27818b9bec6a1724_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86d03a6fd33739a327_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5986b053843cbaaf9d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_37f7edc7a41cd05d87_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d13ceeaba1d37f8408_ck` — check: movement_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9670acf5e7cfa65dc_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0e8eaa01f0df86f036_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_1628ec02a751159310_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb478e2cd3eb3fb9f9_ck` — check: from_location_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f6a97b2584a15cbf2_ck` — check: to_location_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ffa7cb9d3fb5b8e57_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e343bcb4c6873717e2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c01cb152fae298cba_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3d590b1857ce2277c6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_905540689201645ecc_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9f8290904c4cc43b7a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b7be40d8f0ac9e7d87_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4c5ab5123c752cb488_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3472098737be7b3225_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2bd6b05e1388c6d48d_fk` | `data_space_id`, `lot_id` | [supply.stock_lots](06-supply.md#supply-stock_lots) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aeb856ff9ae25cc4be_fk` | `source_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cd2cca74d47e68e4a4_fk` | `data_space_id`, `from_location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a01011ab5535c1fd15_fk` | `data_space_id`, `to_location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_64fc53ac0420b4c433_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f2b2e1426f76dee237_fk` | `movement_kind_version_id`, `movement_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f586badaf46016d90f_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d286e9a60a346fa860_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_738a2be0b72601a6f7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_28c695b873883561b4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_75613989d7a751144f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3cf222585252fcbdcb_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6363c7dfaddf68d9a3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_66bb723a4dff7feaba_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4a8cbb146bd60c9563_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f528813718b4921785_ix` | `data_space_id`, `source_reference_id`, `id` | false | source_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_reference_id |
| `p_f864d2a840276cc5b1_ix` | `data_space_id`, `from_location_id`, `id` | false | from_location_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: from_location_id |
| `p_913bde007ab86af368_ix` | `data_space_id`, `to_location_id`, `id` | false | to_location_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: to_location_id |
| `p_0b13231fd0c63e4fa3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_f79312515940f621f2_ix` | `data_space_id`, `lot_id`, `occurred_at`, `id` | false | none | Lot movement/source reconciliation chronology |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-stock_reservations"></a>

## `supply.stock_reservations`

One stock quantity reserved for an identified purpose

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SSR1`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `reserved_quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reserved_from` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `released_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reservation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `lot_id` | `uuid` | R | `supply.stock_lots`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `order_item_id` | `uuid` | O | `clinical.order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.stock_reservations; immutable. |
| `unit_code_version_id` | `uuid` | R | Pinned code family supply_stock_reservations_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_15fb9a17e8f30bb09d_ck` — primary key: id
- `p_30353dd281961671a2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6cf8b8503f587910fa_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f1cedee7922435a2f1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0f2030ed125344a97f_ck` — guard: CODE: unit_code belongs to supply_stock_reservations_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5a8d6db4afde9bcee4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e159a9976fc8fb0f51_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_98e75fbe0a89840b4c_ck` — check: reference_kind_key = 'supply.stock_reservations'
- `p_4cb86737e26cd562d1_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family supply_stock_reservations_unit_code; no caller-controlled family.
- `p_924f9773bdd52e9cfe_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ef920f966692c9637c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eebc09c17babffab3c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d5a6a5cb637a3eec98_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3329281ab436575468_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e3eab795c976d704da_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b4ce2fcbe301e3126_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3ea30782f9061b3d1e_ck` — check: reserved_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_9edfa04b7073070583_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_305c9f8f80e3b58f31_ck` — check: reserved_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_28ce3a01c774001d99_ck` — check: released_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_55dc07443d762cbbcb_ck` — check: reservation_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12bd5528b9e6d4fd21_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ff34f0b29010bb8485_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d1cee18aa82453aeab_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_54a5bcacbaf5bbf60f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed5acf1870777f97e2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_33ba94ec6a4fda8177_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b7ff952fec9028910_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c651f4e251024779d0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b12dc9a8cae2076bea_fk` | `data_space_id`, `lot_id` | [supply.stock_lots](06-supply.md#supply-stock_lots) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_00e86cb88ed2beea62_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7394d615c35e1941b6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e386371394ad4c1580_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_def69a9e0d658f0d69_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ff2a90cccb886f9a0d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a71e38637b0d638270_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_66c81eb19985f5cdb2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_84f6b407a22bb4fe91_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_33dbf661fd5158d631_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_54fe808119a58c795b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_567c813727f0b8cc61_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c8739207fb85cdb0bf_ix` | `data_space_id`, `lot_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: lot_id |
| `p_f3d48362d8516d394c_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_65342552ce88d4ec31_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-stock_counts"></a>

## `supply.stock_counts`

One observed stock count, distinct from adjustment

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SSC1`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `counted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `counted_quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `variance_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `lot_id` | `uuid` | R | `supply.stock_lots`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `location_id` | `uuid` | R | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.stock_counts; immutable. |
| `unit_code_version_id` | `uuid` | R | Pinned code family supply_stock_counts_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_48dfdcdce18029a772_ck` — primary key: id
- `p_13a212768b5599863d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7df936663c152bd86c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c246d0aa91e7a95e12_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c19bbc866a376cac1b_ck` — guard: CODE: unit_code belongs to supply_stock_counts_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a33b8fb555bc3df28c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b0eb8240ee78f2333c_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_7a1893cfb1513fb637_ck` — check: reference_kind_key = 'supply.stock_counts'
- `p_959a9871f62e2e704b_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family supply_stock_counts_unit_code; no caller-controlled family.
- `p_b6301e961ffc9a1b94_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_92ed9588472981d0f3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5260b68400f2647bcf_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c61f5e7fc60677cbb5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a6137cb9f5fb9ec542_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc88411ded23865b26_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc3eee29b7daaefbd7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d403c0a589006c11e_ck` — check: counted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_53039c7b444d2a12b1_ck` — check: counted_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_4e491b6dddfc771a43_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b27363f21050aad14_ck` — check: variance_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6867f571a7013f738e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_edec8ca3f7a6dcd658_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_20bf5b226c2fc10548_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_862808bb45c28dd9eb_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e20cbd95adbe81190b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5cd7faeb7f6fccd0b8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f2fbc2f205e06b2123_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_97e79a43e686fc1ee5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a1762476eff606832b_fk` | `data_space_id`, `lot_id` | [supply.stock_lots](06-supply.md#supply-stock_lots) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_939a274fe243c21485_fk` | `data_space_id`, `location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_33280b076f78bedfbd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b526c3c1a7891a369_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e5d972ef66bee4cba6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3ec0329c55affc93f0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b57d682df0b693ddc7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_13d2b1889b11e721e1_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b18db34299520a8e5f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3d4d84765ad07ddae3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d1787bf7e2a06f684c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f10c256dbd13fda9cb_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0ac826c39e6a02e676_ix` | `data_space_id`, `lot_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: lot_id |
| `p_9477c471da48979a97_ix` | `data_space_id`, `location_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: location_id |
| `p_a1e2f51af14c385c1d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-recall_events"></a>

## `supply.recall_events`

One source notice and tracked affected batch scope

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SRE`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `recall_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `notified_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `affected_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolution_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `product_id` | `uuid` | R | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.recall_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_47b750c3b2434377b6_ck` — primary key: id
- `p_97b29f5b0b870c437c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ab33247f1bac2db6e4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_be640678a5ec1c0053_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2836c1c02b53013f0f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3f74b9a7e74f8710f3_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_e572b7423de670910e_ck` — check: reference_kind_key = 'supply.recall_events'
- `p_12518cfb8ad2c2231b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ed390f4f34fc7b6943_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_617a1d3cb132ef9179_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eda42024631b34f680_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6231df1a413787cd20_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c66f43b9407e69f51_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_96ce0d42ea7e6164eb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa08bafc7416081a7e_ck` — check: recall_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d389b363e5218fef49_ck` — check: notified_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a4b727aa0163712364_ck` — check: affected_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8db00add47f4b4161_ck` — check: resolution_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_264b57adfc627ebd99_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58843b44dc3c4bc587_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_99fc78b715d29f43ae_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d3b24b53885bd7f4ea_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6b6d9eda75b1ff8c92_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_89958b63cb1f708587_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_57606e8e61122ec639_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_72e8ddaaea3657d8fd_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0b25b01a8674b43a86_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_06d963f8c47fb73a46_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fd5dfc1a8c127305c6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4720f2219886752d99_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8fc348fab0b8f6868e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_29d9f4cd58a7fdaf85_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2d34167551a9b9acc2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_da21a5ca4f57c7e19b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8b7af60d16df5cc705_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9cbf48558e117a9ecc_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_fb0ea43e79bc087333_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_450550770ca26d958a_ix` | `data_space_id`, `product_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_e4a4a5a407f76ca018_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_b2318c510189dba44b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-recall_lot_links"></a>

## `supply.recall_lot_links`

One stock lot implicated in a recall

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SRLL`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `scope_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quarantined_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `disposition_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recall_id` | `uuid` | R | `supply.recall_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `lot_id` | `uuid` | R | `supply.stock_lots`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.recall_lot_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_62a0ba7d618dfcc2bd_ck` — primary key: id
- `p_ada6ca2ad92bed5d03_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0df591cb93cd892faf_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7efeeb4abf29da824c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_65e0762410417e383f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7651d3404dbfc6bd8c_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_261ef35ff363158c2e_ck` — check: reference_kind_key = 'supply.recall_lot_links'
- `p_9172dbd5c210e28313_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7a5f12ab9022b56be3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a2f2e555f106724684_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b84a4a0b88472f3a03_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f9df61c84f1f49eada_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_877927508c035efaf9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c53181af68024fba8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a44e06a379476b67e1_ck` — check: scope_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_29bde1f57124d3b2de_ck` — check: quarantined_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2af00689e0ba1f0ca7_ck` — check: disposition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d891f2713e349dcd6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc472465dff257dd66_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_34e8c4d408479ff475_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cf31f9c16b9ea417bd_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3aec55d63a11945337_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0ee962f094afb67ac2_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9ca8e6602d59258aa1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c5accf93f488fe1902_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6cf4d4839688c726ce_fk` | `data_space_id`, `recall_id` | [supply.recall_events](06-supply.md#supply-recall_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2fd429b38f6f138371_fk` | `data_space_id`, `lot_id` | [supply.stock_lots](06-supply.md#supply-stock_lots) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_19a73f40955259b1d3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fadbd8ee3c7489ea3b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_97a0d6e54370553bda_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4d1feb7564b201e52d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a685408e74370376f2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d766f3fdcfa1f2789e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2dd3f7b706f847ce88_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_10712a3fafd00d42b9_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3913315bc1db11a96f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8d191703a4f2f1f5da_ix` | `data_space_id`, `lot_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: lot_id |
| `p_1d78f4e24ae2dd46b4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_89a01f3f143e450f51_ix` | `data_space_id`, `recall_id`, `lot_id` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-storage_observations"></a>

## `supply.storage_observations`

One recorded storage/cold-chain observation and exception

**Ownership:** business. **Coverage:** C25. **Specification wave:** W4. **Registered public-ID kind:** `SSO`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `observed_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `value_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_condition_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exception_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `lot_id` | `uuid` | O | `supply.stock_lots`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `device_unit_id` | `uuid` | O | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.storage_observations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3e4e6fb8adb1cf6296_ck` — primary key: id
- `p_1299a105935d9371e0_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f1ff7d4dbff4e2dd58_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_907efc9559dbe9064b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_48eac27d3de2c6d409_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7a59acd1813bb00ccd_ck` — guard: Append stock movements, never edit an accumulated balance directly. Unit conversion denominator positive; quantity and from/to location/custody identify direction. Reservation/reversal/return cannot exceed applicable remaining quantity; serialize affected lot/location balance. Recall scope links actual lots/supplies.
- `p_d7c4320d5ff2b7c778_ck` — check: reference_kind_key = 'supply.storage_observations'
- `p_991d3d85a45378b900_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_96d9fc9796225c6353_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e9712c47ef88f0c5a8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0ecffbb65b9db2b594_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_068242c8c51d4c66be_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26ca468c083bc2f99a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5326aea7fbd2280668_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f634d680a66e640db9_ck` — check: observed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_675a2de81622245c8d_ck` — check: value_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f536bfd26330bf260c_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_15362464ee9d879bf6_ck` — check: source_condition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5e014e1dd7feb47fc_ck` — check: exception_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb20108c8a8408b2a8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41db7985561c3a0476_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_1d70e115544251ff9f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2c2f6b15c4528a9052_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fb1a7843c2cd8b3a94_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e3ca7a3cb59db4d79d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ce3ac097af4442001_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_338ab0b306bead3a76_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_959900220c4e64e84c_fk` | `data_space_id`, `lot_id` | [supply.stock_lots](06-supply.md#supply-stock_lots) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0d9eab92ce0ed52651_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e9235bb74bf80ebfd1_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1fc3023c7798b31ab5_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b3a863283589b60a10_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_023093dfe733c500b0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_80909459c45247f7c6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2d5c1f9b99ec4df32f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3964c1d061447433c2_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_dcbad1fcee2c51791c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_deb6d7a64b56f238b9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1a653a801ca681f1d9_ix` | `data_space_id`, `lot_id`, `id` | false | lot_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: lot_id |
| `p_30ad6fdede8055b653_ix` | `data_space_id`, `device_unit_id`, `id` | false | device_unit_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_3cfc6f1cef23365783_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-asset_commissioning_events"></a>

## `supply.asset_commissioning_events`

One received/installed/checked/commissioned physical asset event

**Ownership:** business. **Coverage:** C26. **Specification wave:** W4. **Registered public-ID kind:** `SACE`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `event_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_check_result` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `warranty_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `device_unit_id` | `uuid` | R | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.asset_commissioning_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family supply_asset_commissioning_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d28419f4caa714b05b_ck` — primary key: id
- `p_3644b41a98afc05132_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7e474db2f5314cf362_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1fb2480e5852ac3aeb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9b7477c62857190c09_ck` — guard: CODE: event_kind belongs to supply_asset_commissioning_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_16e8b3a45f4af4786c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c4eab809d02e9d97f2_ck` — guard: Asset receipt/install/commission/check/repair/restoration are separate. Maintenance completion does not set all care/resource readiness. Device unit remains distinct from product/serial/custody/use.
- `p_f0a04347e69f2caf98_ck` — check: reference_kind_key = 'supply.asset_commissioning_events'
- `p_cab80213c344af2d5e_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family supply_asset_commissioning_events_event_kind; no caller-controlled family.
- `p_b85012db7d1ca13232_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8793da1e9c1859fc49_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f0b652d289121bbc6e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e3edaf20778efed27a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f62f0218434c4e4784_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d2d7208aa696166e0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d413bcd0cdc4375d1d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27c7957bc62d4e769d_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6cfd3e14f5f4824d97_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_10bad3e5ce1522ba44_ck` — check: source_check_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f4cc404b7d78959eb9_ck` — check: warranty_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b773221b5b858be26b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f28f021bed44928f4_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_63990b5b791507f8db_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_af2ee293d4e2c0270c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_03380ddc5cee73e0bf_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_444a7af593bef9feff_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a164519546c101c7cb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_add96c3f1c535bb4b9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_af7946e391d3c6eac8_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ed02cbaf34262f5056_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ce974704beeb3e8648_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_46aa725f70ad1e750d_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_23812cfd1812ff59ca_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e3e8d4e4442f58ad22_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0a0c2c5bb2aae8f00a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6dda44c86b5c18026b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_859407ace4cc6c4182_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_21625c0c011d04398d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5f4cb23eeaebadd8eb_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1e3986e85a676c1505_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_36be4815836ae4bbd1_ix` | `data_space_id`, `device_unit_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_ef8f562df14f1a1143_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_cedc7630a390d6adc4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-maintenance_plans"></a>

## `supply.maintenance_plans`

One effective maintenance/check schedule and basis

**Ownership:** business. **Coverage:** C26. **Specification wave:** W4. **Registered public-ID kind:** `SMP`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `plan_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_interval_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `next_due_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `device_unit_id` | `uuid` | R | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.maintenance_plans; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9efc077cafec9b24a2_ck` — primary key: id
- `p_695aa683839f868b6b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d949a97afc2866351e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_92c7a7d0721862020a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3861bb81f1f72c16a7_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3c4f189657c6baaab2_ck` — guard: Asset receipt/install/commission/check/repair/restoration are separate. Maintenance completion does not set all care/resource readiness. Device unit remains distinct from product/serial/custody/use.
- `p_0e0b97241aa4d39365_ck` — check: reference_kind_key = 'supply.maintenance_plans'
- `p_04673b1d6089f60b18_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2ef5bf91077a46baca_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_43652e669d60b49d66_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_579665ab105015ac22_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61974a05b7ca46c8c4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_226df9cb0ac23a5068_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97740537a34b0cfa4b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d55d48f33d3f44f1cb_ck` — check: plan_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ce1a6bbf82aefdbf7_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9dd3551af50917ef19_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b409d33ba793782bcc_ck` — check: source_interval_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fe261b8a1854a2b49d_ck` — check: next_due_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5d3ad1848ae3826d4c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_79e4a31a72e5dcc380_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58b7c32c285a24dac1_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_341054e0f98bec2241_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_21ad906d0f8c4603fd_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_007c7d0cda718cca40_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a43e972e24ab281b4b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0c27d3a153728d5931_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8891608ba23e2c50be_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_59feb1a1d701884250_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a9918c9479bcab96b6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2accbdb477af911a94_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d0c91f59facc460c92_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_28cc297ce6c058482c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c9ee212923dfb9676b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_274f94eebd53d733cd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2ca52df2a7f68e8865_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_cf438f10a225770acb_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_222cc7aa28ab6d3a55_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_5441fe5af81caeff53_ix` | `data_space_id`, `device_unit_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_eaef7615cd711646d1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-maintenance_events"></a>

## `supply.maintenance_events`

One actual fault, work, check or restoration event

**Ownership:** business. **Coverage:** C26. **Specification wave:** W4. **Registered public-ID kind:** `SME`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `event_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unavailable_from` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `available_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `device_unit_id` | `uuid` | R | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `plan_id` | `uuid` | O | `supply.maintenance_plans`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `service_request_id` | `uuid` | O | `support.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.maintenance_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family supply_maintenance_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1c59e9d042478f6547_ck` — primary key: id
- `p_76202fc0cd00b29750_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e6259d1f3003a51111_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7f4404d04c567c1784_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c1254259ff68aed86f_ck` — guard: CODE: event_kind belongs to supply_maintenance_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fdd5c5d7941a175b08_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_46ec9bc25f6361bcf9_ck` — guard: Asset receipt/install/commission/check/repair/restoration are separate. Maintenance completion does not set all care/resource readiness. Device unit remains distinct from product/serial/custody/use.
- `p_1c5bef564872c7b3b8_ck` — check: reference_kind_key = 'supply.maintenance_events'
- `p_ac8538cf4db2c13a15_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family supply_maintenance_events_event_kind; no caller-controlled family.
- `p_ac215f37fed3cd69f1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_37bf0a6770f39ee351_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_265fc7d9d2d1bae588_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_98fd2f7d587aa8acc0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2ba844732ce62ea844_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17a3036a35649a887b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2140c98034a6b59f70_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9bba5ca5c1d7bae779_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_595d661058a1cf895a_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_964049d2c14ca0c87b_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8c9f73d9ead6e3a45a_ck` — check: result_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ea5c81ca343748e108_ck` — check: unavailable_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7d05d4e5e2ae5fdbe8_ck` — check: available_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ea8e743561b9ad0317_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_afbdac452427da383c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_35d5a63fc9884d13ee_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_396796e3d2edff6962_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5a77cbd3555833bb4a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ddda14132778d30b98_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_900ba8b3f08dad8c4e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_46e63cacc029899095_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5a02b9030ec58f870d_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e1bbbcb86b3b195114_fk` | `data_space_id`, `plan_id` | [supply.maintenance_plans](06-supply.md#supply-maintenance_plans) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d7e43236f8d2a980c0_fk` | `data_space_id`, `service_request_id` | [support.service_requests](09-connected-support.md#support-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f7caa4c1d30fefdd16_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7996397f9e4b4f20cd_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_cfa16853e3a72de32f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3f242bb612cd64a3ab_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e23b28204cc78b2d18_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_af8e5e25678c45266d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3bdabe78acfa6fa7d2_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_46fdcf9a74d5bc87c6_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4ee2ee2bbec72ff9d9_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f3de250a1689fbed84_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_07c12dcbf125069e44_ix` | `data_space_id`, `device_unit_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_794bdd8805341bd8a7_ix` | `data_space_id`, `plan_id`, `id` | false | plan_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: plan_id |
| `p_5d2b0982ceea5dec38_ix` | `data_space_id`, `service_request_id`, `id` | false | service_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_request_id |
| `p_ce0e1c73cb2747de85_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-purchase_request_items"></a>

## `supply.purchase_request_items`

One requested product/service portion with its operating justification

**Ownership:** business. **Coverage:** C24. **Specification wave:** W4. **Registered public-ID kind:** `SPRI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `requested_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `needed_by` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_description` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_id` | `uuid` | R | `supply.purchase_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `product_id` | `uuid` | O | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.purchase_request_items; immutable. |
| `unit_code_version_id` | `uuid` | C | Pinned code family supply_purchase_request_items_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_84c0a327eb52fac774_ck` — primary key: id
- `p_edfef326aa07d96e8c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1e6405ba948c815c66_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7f5d2bbefd6d42bb07_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ed5151f93dcd0e5b5b_ck` — guard: CODE: unit_code belongs to supply_purchase_request_items_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_18022d0c83123c2145_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c9929aacff3376873e_ck` — guard: Requested/ordered/delivered/accepted/rejected/returned quantities are separate and unit-compatible; accepted+rejected cannot exceed actual received portion without an explicit later correction. Supplier invoice/payment is not goods acceptance.
- `p_be66850ce713231949_ck` — check: reference_kind_key = 'supply.purchase_request_items'
- `p_067495bee6fbbefa28_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family supply_purchase_request_items_unit_code; no caller-controlled family.
- `p_e8f5d7a2d3fd475fa9_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_637408712aadc68535_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ae61f66dc80df3b6d2_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c442c2ac9a94fe2e61_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ef9d8b4697cdc6155_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f56ca7c9c37073cd16_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6413991d735933d12f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_24aa1c09b04331089d_ck` — check: requested_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c8799e8965f2f86d46_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_47730a282853dbabb3_ck` — check: needed_by is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_25dc122b314fdc057f_ck` — check: requested_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_158179ad309f0eee8f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_da6a3e7eeec739bebd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_33bd11e5e6e24feb58_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_72cdb5f54a049a008d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cbe56f47a65da02b2d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4b87551d0d0c713ed1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_35bf9b0e9aa87cd5c9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5cde6d8d4864076e92_fk` | `data_space_id`, `request_id` | [supply.purchase_requests](06-supply.md#supply-purchase_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cbedfde7d4c9f35eeb_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_53d2c3b2a448686a99_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2bc14c099580f8eb31_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fc5b627d951440323d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e063c3ae35b8d99984_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a60e1cca4409733eac_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b5b105ae1437987221_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0f5a83d11b442ea168_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_bfca51450b48919b2a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_71382f23ea922f8977_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c9601b07cd5fd56675_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0d2eeafdb0762f847e_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_2d30aa8194d54d3d6d_ix` | `data_space_id`, `product_id`, `id` | false | product_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_0590da349fa377fd24_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
