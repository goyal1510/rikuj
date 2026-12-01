# Funding — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [funding.payer_registry](#funding-payer_registry) — One sourced payer/administrator/scheme identity and role
- [funding.payer_aliases](#funding-payer_aliases) — One client/source-specific alias for a registry identity
- [funding.plan_versions](#funding-plan_versions) — One sourced insurer/scheme/employer plan revision
- [funding.participation_periods](#funding-participation_periods) — One evidenced facility/professional network or transaction participation period
- [funding.coverages](#funding-coverages) — One patient beneficiary relationship under a source policy/plan
- [funding.coverage_coordination](#funding-coverage_coordination) — One effective explicitly supported ordering/responsibility relationship between coverages
- [funding.coverage_assertions](#funding-coverage_assertions) — One source-reported coverage activity period and evidence
- [funding.eligibility_checks](#funding-eligibility_checks) — One manual/automation eligibility attempt for a stated scope
- [funding.eligibility_verifications](#funding-eligibility_verifications) — One accepted verification result and reuse window
- [funding.authorisation_cases](#funding-authorisation_cases) — One contracted authorisation request/work context
- [funding.authorisation_requests](#funding-authorisation_requests) — One exact submitted authorisation request revision
- [funding.authorisation_outcomes](#funding-authorisation_outcomes) — One sourced final/pending decision or supplied outside approval revision
- [funding.authorisation_limits](#funding-authorisation_limits) — One approved/denied item/package/unit/amount scope in an exact outcome
- [funding.authorisation_utilisations](#funding-authorisation_utilisations) — One reserve/use/release/reversal of a supported limit
- [funding.claim_cases](#funding-claim_cases) — One route-specific claim responsibility context
- [funding.claim_packet_versions](#funding-claim_packet_versions) — One exact packet revision prepared for a recipient and purpose
- [funding.claim_items](#funding-claim_items) — One claimed bill/package portion in an exact packet
- [funding.claim_document_links](#funding-claim_document_links) — One exact evidence version supplied for a packet requirement
- [funding.claim_submissions](#funding-claim_submissions) — One explicitly attempted submission of an exact packet
- [funding.claim_queries](#funding-claim_queries) — One payer/scheme query and tracked response evidence
- [funding.claim_decisions](#funding-claim_decisions) — One source decision on a claimed portion/version
- [funding.claim_appeals](#funding-claim_appeals) — One reconsideration/appeal of an exact decision
- [funding.settlement_items](#funding-settlement_items) — One source-advised settlement amount/recipient, not confirmed cash
- [funding.route_requirements](#funding-route_requirements) — One sourced effective document/deadline/route requirement
- [funding.claim_deadline_instances](#funding-claim_deadline_instances) — One derived operational deadline with exact source/event basis
- [funding.credit_authorities](#funding-credit_authorities) — One effective hospital credit/guarantee authority and exact covered scope
- [funding.assistance_requests](#funding-assistance_requests) — One assistance application for a stated person/purpose
- [funding.assistance_decisions](#funding-assistance_decisions) — One recorded sanction/refusal/revision
- [funding.benefit_applications](#funding-benefit_applications) — One actual assistance/credit benefit applied to a bill portion
- [funding.fund_movements](#funding-fund_movements) — One source-described donation/grant availability/release movement
- [funding.authorisation_clarifications](#funding-authorisation_clarifications) — One source query or customer-information request during authorisation work
- [funding.policy_versions](#funding-policy_versions) — One sourced insurance policy/contract revision shared by its separately identified covered members
- [funding.policy_memberships](#funding-policy_memberships) — One evidenced member/beneficiary association and effective coverage scope in a policy version
- [funding.verification_scope_items](#funding-verification_scope_items) — One explicit supported applicability scope for an accepted eligibility verification, not a text-derived wildcard

<a id="funding-payer_registry"></a>

## `funding.payer_registry`

One sourced payer/administrator/scheme identity and role

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FPR`. **Typed context owner:** yes.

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
| `registry_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payer_role` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_network_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.payer_registry; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e1e330ccf659008242_ck` — primary key: id
- `p_0d27a8ce5b5bccd363_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ecd85c59adb15a8735_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f26a2401e9ce5b6f3d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_285b8f85e5e1c0b2a0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0797dbbdc6f660d22d_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_335742f37794b184e0_ck` — check: reference_kind_key = 'funding.payer_registry'
- `p_683752e1dcef88b310_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_820ca0ba51db149cd3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0b6451a96f3769ee79_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8008582040e70cf55f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a866f2f03b2840b83_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_398ae8e783473d6466_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e370bdb26230eacb43_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fbbc9cccfe6a6d2ef7_ck` — check: registry_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72ec037fcc3a3f4234_ck` — check: payer_role is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a08d6d874235cfe08f_ck` — check: source_network_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7347484cfa5458e9cc_ck` — check: active_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_52212558b6af37d981_ck` — check: active_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cae01e13585d88e3ff_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63763fa8a6c47f1edd_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f5020d33883e0ace05_ck` — check: If both known, active_until > active_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b41c127f4a11f9eabc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d98193d1d8d735065_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1e9d228c3858cbb594_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2b00c8392bb936269b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_908123f3dbba6d8d30_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bacae48ac863c7f6b9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bbb48b1e85d0d465b7_fk` | `data_space_id`, `party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d9556734deac24c2d1_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_92e48eb238e6404879_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_42bfa94bb6445a16bc_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_83a24093ecda94e05e_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_be366fda3a2654a3c2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_39a87777c5ee777e93_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0a1462d1df203fd450_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e2a20a91073d7ae3c3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6aa0d0235bfe2554b6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_71b3e5f70914579f83_ix` | `data_space_id`, `party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: party_id |
| `p_747e02484a9f798518_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-payer_aliases"></a>

## `funding.payer_aliases`

One client/source-specific alias for a registry identity

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FPA1`. **Typed context owner:** yes.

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
| `source_system` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_name` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `mapping_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payer_id` | `uuid` | R | `funding.payer_registry`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `account_id` | `uuid` | R | `commercial.customer_accounts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.payer_aliases; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c594da01733357e7dc_ck` — primary key: id
- `p_1d23aac531e9f2e894_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_38ed8a55a5622a7480_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6206d00b5b6f475b9b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d04755f1b9c8b4da9d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1b855b22fc39f4506b_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_2edd58222387ccd677_ck` — check: reference_kind_key = 'funding.payer_aliases'
- `p_6c2c3f93384d7717d4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4ef99541ef44df1e3e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aad73504d814f7fc1b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bc88e5050a41d5f877_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_05f9d05cfc8d7f7d78_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eab3f66506bbc6d867_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ae962a1659b64af489_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0d2dca704906eeaf2_ck` — check: source_system is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d72fba4b9352273d5_ck` — check: source_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_08349cbda3faf72126_ck` — check: source_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_396701d4174cdfb2cd_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c011b23bbb13d7be45_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ae3bf9358fcb47ca21_ck` — check: mapping_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_84171ed9a99868a7d4_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_965fa5eb426653bf26_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9119026d95d35e2e8_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e3f9d24abaa1c9bbcd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_267681033d23e5c7c7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d6ff0b724d43e281c9_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_74c652bb464edf6592_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_deeeb2b6b907ae42ff_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d71240e39c21793093_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c1670182839aedbf6_fk` | `data_space_id`, `payer_id` | [funding.payer_registry](08-funding.md#funding-payer_registry) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_00f8e3d3c42d8d8ed6_fk` | `data_space_id`, `account_id` | [commercial.customer_accounts](01-foundation.md#commercial-customer_accounts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e5b5208319ca1c2dd8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ef1c82e78e1a668cff_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0025c75f46f6a239b2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_54374298fbb4710fbd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_78ebded05b27d4a841_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6f8639aa0102c74948_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_939dd082574b55edc9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f05313c579f1c0c531_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_10dd4f60002879377b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_00f44f23bd4e256e8b_ix` | `data_space_id`, `payer_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: payer_id |
| `p_8cb66b65967877bf91_ix` | `data_space_id`, `account_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: account_id |
| `p_bd5f2d6ed38a5dfd2e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-plan_versions"></a>

## `funding.plan_versions`

One sourced insurer/scheme/employer plan revision

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FPV2`. **Typed context owner:** yes.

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
| `plan_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `plan_name` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `route_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `jurisdiction_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_terms` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payer_id` | `uuid` | R | `funding.payer_registry`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.plan_versions; immutable. |
| `route_kind_version_id` | `uuid` | R | Pinned code family funding_plan_versions_route_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1fe3d0e0f3d949c409_ck` — primary key: id
- `p_8ca0c3d778e8f95d32_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7fa4539731c0816de6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_23665717a35babaf24_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e92a3cddf40ba9ee29_ck` — guard: CODE: route_kind belongs to funding_plan_versions_route_kind at route_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c7cf591228e697b66b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8e5780337843cfa9dd_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_5131b8f34bd0c81012_ck` — check: reference_kind_key = 'funding.plan_versions'
- `p_891ce3c4f91fff9dd2_ck` — guard: Code route_kind and route_kind_version_id either both null or same published family funding_plan_versions_route_kind; no caller-controlled family.
- `p_4e0f40fe7d05c7a33f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1f7480245638efbd5c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b09916ea028e925a09_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2bdc788449901eca34_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e0c8271ce7f05136b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5dc5033647d5c2f1a4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e77a7e3300ad82d1a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97e839b98d014d3d71_ck` — check: plan_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_040f5d4697f94672f9_ck` — check: plan_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a94077fd762d476576_ck` — check: route_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4e7b746a6b52d21e45_ck` — check: jurisdiction_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_702aeb234ba44e7a77_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8a4c202b2911cc9e4d_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_46f827dc8418829ae5_ck` — check: source_terms is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8add88108aa45edd69_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17f7ec90a59d5394d1_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e5fe14ce353098a3c_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_46cd9319ba6a99fc4d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_033ca8997987acff65_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cf43c0eb398b15365b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_96197725b5fb958098_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8171fef6bc2ee03b7b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b482e1ea087944e77d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f477992265276d01dd_fk` | `data_space_id`, `payer_id` | [funding.payer_registry](08-funding.md#funding-payer_registry) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d8fed465174bd11ad1_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b8ecef934e0b2a2c52_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_79875c53f21dcb980e_fk` | `route_kind_version_id`, `route_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_4a1505bce9fe326a3b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_62dc3db59af5c2dc15_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0a4503e97578ccdca5_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_12a5fd5689318d9065_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7a03624bacaf8c8e1b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_32e84b69346d5fe0dc_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8718327cdd4849fe84_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7a9ff9d95357b5baff_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_fa974db3ebe58b4ae2_ix` | `data_space_id`, `payer_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: payer_id |
| `p_beeeb6d5a8940dcfac_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_4d4eb02d173ae6ccca_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-participation_periods"></a>

## `funding.participation_periods`

One evidenced facility/professional network or transaction participation period

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FPP`. **Typed context owner:** yes.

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
| `participation_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_decision_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_state` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payer_id` | `uuid` | R | `funding.payer_registry`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `facility_id` | `uuid` | O | `organisation.facilities`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `credential_id` | `uuid` | O | `organisation.professional_credentials`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.participation_periods; immutable. |
| `participation_kind_version_id` | `uuid` | R | Pinned code family funding_participation_periods_participation_kind; code and version either both present or both null. |
| `recorded_state_version_id` | `uuid` | C | Pinned code family funding_participation_periods_recorded_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_fb332023f8e28673a4_ck` — primary key: id
- `p_81ce7c38079667d443_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5c0653ced002ccd654_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1afa50e32a13601519_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1175621f996289a0d4_ck` — guard: CODE: participation_kind belongs to funding_participation_periods_participation_kind at participation_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f5b8632cac886e8a32_ck` — guard: CODE: recorded_state belongs to funding_participation_periods_recorded_state at recorded_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0867103ec2511fffc8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e3f88562537aa6235e_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_d50698abf4d349e26f_ck` — check: reference_kind_key = 'funding.participation_periods'
- `p_da0373df461fe85c66_ck` — guard: Code participation_kind and participation_kind_version_id either both null or same published family funding_participation_periods_participation_kind; no caller-controlled family.
- `p_09a033b4da62cc973e_ck` — guard: Code recorded_state and recorded_state_version_id either both null or same published family funding_participation_periods_recorded_state; no caller-controlled family.
- `p_1531d449a121d0d3e9_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_23bd5f7678e908dbe7_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0a9a79c3d521688f4e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9e51d8de0ddff79b7c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ca514fbe84794aeaf_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aa5b8c49ca5c559079_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cec6bee0259bca91de_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a274926a93ca3b982a_ck` — check: participation_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_50a27449455c5557ab_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_94788d0f1d4ed15336_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0ee8e59d71158f45cd_ck` — check: source_decision_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b28f79936aa1e60ed_ck` — check: recorded_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ebbbedfef0582740d8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e9e14c74a7ed70e03_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a01a432b6c1217eae7_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_72cc981e8609b96c27_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4dc8181458612565c2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c6b6e4085b9c515b67_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_de09b33007c70af7a8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e7fe5510825c8b2248_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1e6b5a0a57d8a5925f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5bc3cd1d8b2b1c3faa_fk` | `data_space_id`, `payer_id` | [funding.payer_registry](08-funding.md#funding-payer_registry) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_006cdd1859274cdcd2_fk` | `data_space_id`, `facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_181c9eba6aa2b2d02e_fk` | `data_space_id`, `credential_id` | [organisation.professional_credentials](01-foundation.md#organisation-professional_credentials) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_58fe7bb45d78eb6954_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2250af85b26509b95a_fk` | `participation_kind_version_id`, `participation_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fc15cfc26b68f6607c_fk` | `recorded_state_version_id`, `recorded_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fc23df8e43a0b0d6ed_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5b1f33d0261de1d999_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_cf526edd89052ae31b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_dee97b9bd5b2213f51_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b05b23b39a777d460d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_42fd7bb0000c69de09_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_902de7380510886b49_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_fd126fded289c45ea4_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_49039a7e5a0d641456_ix` | `data_space_id`, `payer_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: payer_id |
| `p_7590337ca0b1968074_ix` | `data_space_id`, `facility_id`, `id` | false | facility_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: facility_id |
| `p_6f943db8666e4485c5_ix` | `data_space_id`, `credential_id`, `id` | false | credential_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: credential_id |
| `p_fc83773cf9947dd088_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-coverages"></a>

## `funding.coverages`

One patient beneficiary relationship under a source policy/plan

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FCC1`. **Typed context owner:** yes.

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
| `source_policy_number` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_beneficiary_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `relation_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `verified_source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `plan_version_id` | `uuid` | R | `funding.plan_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `policy_membership_id` | `uuid` | O | `funding.policy_memberships`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.coverages; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b7a43d4d6cd34df12f_ck` — primary key: id
- `p_7b517a9b4675a41058_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_78822acc8c298cf192_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9149c2ac3bfb551e65_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e9569e3f2f09591f61_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d607438870a0fa69d5_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_73ceed2dc419557a68_ck` — check: reference_kind_key = 'funding.coverages'
- `p_8ec537617106651970_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_396f840ca508e0bfd8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0671ceef9647ab0279_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4563fc93ec9c45bac7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52b998ce94be61c95d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0dd9e5b554a10d4e6f_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b092699c6dd1faf8c2_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f2171bc1bdfbbd6873_ck` — check: source_policy_number is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5be356798466224ed_ck` — check: source_beneficiary_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12af3a1f7a14a96935_ck` — check: relation_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_feaeca4e952ff564f0_ck` — check: active_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_35c830334ccece182f_ck` — check: active_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_046746a4cdbbc1ae02_ck` — check: verified_source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ced64da415c447fa5c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87846a0018ff5ec58a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1c82d344f2d0c33ef4_ck` — check: If both known, active_until > active_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d160ecda1b05a7d29f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_91b1c32cc6e99e9cf5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea9582802652dc1eb2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1618e3d4d015f62d4a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_349ba154c4488cd1b1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_54e5338838dbb35d2a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5f334a71fe8e60411b_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0bfe70816fa60d48fa_fk` | `data_space_id`, `plan_version_id` | [funding.plan_versions](08-funding.md#funding-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0f6e43a68f82f52509_fk` | `data_space_id`, `policy_membership_id` | [funding.policy_memberships](08-funding.md#funding-policy_memberships) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e59640b7d379a27a7e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c10841e3eff752307a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d86a2f27dcd6f993d1_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_01168c879a258c89c9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c5e19bce5e9392fb2a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_754f175ae724cfc209_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9ea8ec2b2a64d5b13d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3408175245b0ab89ac_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_408234a4342a8cef65_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_375a81a754950de884_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_8d7f434bd99a616319_ix` | `data_space_id`, `policy_membership_id`, `id` | false | policy_membership_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: policy_membership_id |
| `p_cd9c1fb5af2b9bb633_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_1f4a7c9ecbda9ac440_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-coverage_coordination"></a>

## `funding.coverage_coordination`

One effective explicitly supported ordering/responsibility relationship between coverages

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FCC2`. **Typed context owner:** yes.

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
| `coordination_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_priority_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `coverage_id` | `uuid` | R | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `other_coverage_id` | `uuid` | R | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.coverage_coordination; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_cf107bc66078203c67_ck` — primary key: id
- `p_328f00ac593926951f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bd2b6b0ab6e19d916f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_279af64a28a8bf42cf_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_137c72cc85225f8772_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_72ae58c13003413fe7_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_700bd55c113b2e171a_ck` — check: reference_kind_key = 'funding.coverage_coordination'
- `p_6bf0e474ce536cb44f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_349f2a51c0efd01aec_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d763ab49f44723dd22_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_557088550b4de56584_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_50dd5b235c614a0de2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c8c44e36ee1b5b658d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e86f56f0b0cc2dd2a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fdbcff1d043552cfd6_ck` — check: coordination_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e79d63c349ef5993a_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a06d94cf6767719d75_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f77002a3ca71dbaaf3_ck` — check: source_priority_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4db140d12373d6edfc_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cfd631f5e9b76d68f9_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_53b4452b340f8ec31f_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_cab13932dccf309268_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a4e8d57bde5fec05a2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4622a98f53d041deab_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_48d09426410a023bbe_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ba17ba797c3e089b79_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_721a04d8204d617b7d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_362a7e7ea104658762_fk` | `data_space_id`, `coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c51ff0380fb41e6da8_fk` | `data_space_id`, `other_coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fe79f163f3e77975c4_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ff70048198ddbaa4bf_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5b6543abbf966206d0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e8c002013242423d6f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8e13a0603043d79e4a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7e5e6ccd7c634780d8_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_644c49d8131038003a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f243c281b0ce103757_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2929808fb47fac3ee3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5772b5fef8df2d8660_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3ceb8715ba5249d30d_ix` | `data_space_id`, `coverage_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: coverage_id |
| `p_0f4e4ebd78dd9dd707_ix` | `data_space_id`, `other_coverage_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: other_coverage_id |
| `p_db80695c034dff1c05_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_68827a2e779a6543a8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-coverage_assertions"></a>

## `funding.coverage_assertions`

One source-reported coverage activity period and evidence

**Ownership:** business. **Coverage:** C33. **Specification wave:** W5. **Registered public-ID kind:** `FCA`. **Typed context owner:** yes.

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
| `asserted_status` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `coverage_id` | `uuid` | R | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.coverage_assertions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d393933f0290c9c4d8_ck` — primary key: id
- `p_bec004013c5c5e4f70_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_72a54f19e0964eb602_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2d6dfec834bc8bb672_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_32290fef0c00e2b44b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9c0daf34df7f77b17a_ck` — guard: Coverage activity assertion differs from verification. Verification window is exact nonempty supported service scope with actual verifier/automation provenance; expiry requires a new check, not overwrite. Reuse requires matching covered person/payer/service/site/date scope.
- `p_449eec367f101ed13d_ck` — check: reference_kind_key = 'funding.coverage_assertions'
- `p_76056474a592e8b142_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c1c9dc86ac0285fe67_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_75253a997852de179b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4eb7d1840881165ae3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_212c2751a04979d2a1_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30cbb5ddef70ac3c83_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_19fc212755ec9cf415_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3ac0887f8193275017_ck` — check: asserted_status is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d215de5cbb45bf3897_ck` — check: active_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b2bca1e1e6cf5d7045_ck` — check: active_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7870d1c2f295b16b2f_ck` — check: reported_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2f4f5c0affd3dfd396_ck` — check: source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_481f92c0aeaaafc206_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_02d9cd54bb25c548ae_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58202e311a33a3a95d_ck` — check: If both known, active_until > active_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_23ca55547e16eda65e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d3924bfd6b8236ea70_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_34b93298c322d1400e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6c4829ecd2d6d0bcdd_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2df009ed8feee8c1ac_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4c5ac20a5fb66398cb_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_91201a12c642ba6c5b_fk` | `data_space_id`, `coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5c5ab3f6426e24f173_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_478775ec7087635ac4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d931ba5c2ae1b56ef7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f89469d5e2200da8bc_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_92fe712e78fa2e3bf8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_dcea84431c14864aca_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_abca9a9d49bb4287da_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0efb005401b6fedd33_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_00ed2ac2b59d3c897b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c0d21069b14c02ba65_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_251bb437df5a4428bc_ix` | `data_space_id`, `coverage_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: coverage_id |
| `p_300f20eb89d0d805e8_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_8dcd3076cfaf1ffa24_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-eligibility_checks"></a>

## `funding.eligibility_checks`

One manual/automation eligibility attempt for a stated scope

**Ownership:** business. **Coverage:** C33. **Specification wave:** W5. **Registered public-ID kind:** `FEC`. **Typed context owner:** yes.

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
| `service_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `checked_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `coverage_id` | `uuid` | R | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `operation_id` | `uuid` | O | `platform.logical_operations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.eligibility_checks; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6cc341cbb82f4cf85b_ck` — primary key: id
- `p_15ab746823b40e35cc_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2e8cb6f7ec4aa1ac7d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7c1ea0146941f8d3eb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_aa09886810cb801d5f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1771ee60eb93aa6a57_ck` — guard: Coverage activity assertion differs from verification. Verification window is exact nonempty supported service scope with actual verifier/automation provenance; expiry requires a new check, not overwrite. Reuse requires matching covered person/payer/service/site/date scope.
- `p_a59727c65a50a815a0_ck` — check: reference_kind_key = 'funding.eligibility_checks'
- `p_8c0d028ebb7d6c7628_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f8ccf7f948b3b0d552_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3c39d5d3ba97fcae9d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e02bce4aef9a1dc390_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9b4ae1fc6786524ede_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c3e98bd88bf06684f_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e0e673a9d5f05315bf_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d641e6003134efda07_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_86abf338a07f0a5035_ck` — check: service_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_662cd7b2f4e4aae7aa_ck` — check: service_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0eccda2bb5ef9bf3d5_ck` — check: requested_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3e7c47ba53f244a1fa_ck` — check: checked_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bf68a6ab0940f37c42_ck` — check: result_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4ffdb705784e58196d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a98050d7509b33470c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7fa4d736bc3f54a3c6_ck` — check: If both known, service_until > service_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_72754c2169aac77091_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9ce9db1650cb7d0c0d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35f84eaa61a0280085_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8f7f6b91449b1eac8a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_392d07e328e28e239f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fb53a7890dd6ab0774_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_21380bbcde8fa02cff_fk` | `data_space_id`, `coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6d34373da0b39c65e1_fk` | `operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_209beba118f6f4b7a2_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9dc0e9a6053ae20e31_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_859c63cedc710d0b98_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_dea257862d934b03e1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8e2611b27f04699120_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2f7a49a32aad5f7dab_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7b8f752fd40ab8525d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_68b773cc1b102ffd67_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_639b14abb838a94880_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f55cdc9b3eae1d9a5f_ix` | `data_space_id`, `coverage_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: coverage_id |
| `p_3dcc1fd06e776e84ca_ix` | `data_space_id`, `operation_id`, `id` | false | operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: operation_id |
| `p_1b12a2da28b8e05d17_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-eligibility_verifications"></a>

## `funding.eligibility_verifications`

One accepted verification result and reuse window

**Ownership:** business. **Coverage:** C33. **Specification wave:** W5. **Registered public-ID kind:** `FEV2`. **Typed context owner:** yes.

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
| `verified_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `verified_from` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `verified_until` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scope_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `verification_method` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `check_id` | `uuid` | R | `funding.eligibility_checks`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `verifier_actor_id` | `uuid` | O | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.eligibility_verifications; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `automation_run_id` | `uuid` | C | `automation.runs`; Required when accepted verification was performed by automation; does not replace actual accountable actor. |
| `verifier_source_label` | `text` | C | Source-reported outside verifier if no actual local verifier association. |
| `verification_actor_kind_code` | `text` | R | Known user/automation/outside-source basis for verification, not inferred from created_by. |
| `verification_actor_kind_code_version_id` | `uuid` | R | Pinned value version for funding_eligibility_verifications_verification_actor_kind_code |

### Constraints and transactional guards

- `p_4de708d8b9a3430158_ck` — primary key: id
- `p_ab0e94eb07bea663f0_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_583c175f344fb78294_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_eb48bbcfe16dd6f48a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_cce98df6a2084bf63b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_efdf4bf34fc12c9d85_ck` — guard: Coverage activity assertion differs from verification. Verification window is exact nonempty supported service scope with actual verifier/automation provenance; expiry requires a new check, not overwrite. Reuse requires matching covered person/payer/service/site/date scope.
- `p_705db6ba02a6f5620f_ck` — guard: Known local user requires verifier_actor_id; automation requires automation_run_id and its accountable actor; outside-source verifier retains exact source label/evidence. Reuse only through explicit supported verification_scope_items and nonexpired half-open verification window; absent scope rows mean no automatic reuse.
- `p_a6a752507681cdecfc_ck` — check: reference_kind_key = 'funding.eligibility_verifications'
- `p_ba116b8a4c27e2206e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_44759a82e8f02d9e7c_ck` — guard: Code verification_actor_kind_code and verification_actor_kind_code_version_id either both null or same published family funding_eligibility_verifications_verification_actor_kind_code; no caller-controlled family.
- `p_df2f3b159ebbcce94f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9896413b30b63e9963_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2afb4565fbd79a990b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3500ac0696ce5316da_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_98a4ed3a8d443cbb8e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9bd8f5ec0599e66ae5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_91b76cabd73dec077b_ck` — check: verified_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_de03f344ab897ebf11_ck` — check: verified_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4198e9b3b765ec6480_ck` — check: verified_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8d79aeaf72bf21de8d_ck` — check: scope_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_030b8c6f356dc7991a_ck` — check: verification_method is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7d2a764bbf769dcf67_ck` — check: result_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72d9fce339a5fecb1f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_048753119ea418f7b3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01bbd479b05ad5666f_ck` — check: verifier_source_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3ebdf193e7e7cc77cf_ck` — check: verification_actor_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b3ce8a89d0a2cef0e_ck` — check: If both known, verified_until > verified_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_076d0b593acdfb3e8c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5d78a847f03bda8835_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_94deafa5dc844851a1_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_966062b94f9753c0b6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aa8353925f78c150f3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ef00a86a287b567086_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d307a503aeda2bd3a0_fk` | `data_space_id`, `check_id` | [funding.eligibility_checks](08-funding.md#funding-eligibility_checks) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_376c3d462e1d3ac5ed_fk` | `verifier_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eaf76ec0b37ca37e03_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_82eed4c574ec08dc39_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10c37d48a70bc4be93_fk` | `data_space_id`, `automation_run_id` | [automation.runs](10-platform.md#automation-runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a2e8063ca0e3492b4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_971ca6838438e2953f_fk` | `verification_actor_kind_code_version_id`, `verification_actor_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3c73d5fb3e7ead64a9_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_817535bffd151e19a9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_fcf030819f4baada76_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9830bc98315f557aa5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ee64a39ad72cf85a7b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_586069195021a5d537_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f1f57ec9add382083e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d2ffb7f995ff121998_ix` | `data_space_id`, `check_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: check_id |
| `p_ae804828a71ad449d8_ix` | `data_space_id`, `verifier_actor_id`, `id` | false | verifier_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: verifier_actor_id |
| `p_16f4ea8f3540a49f5a_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_8fa7153ec6688e6fcc_ix` | `data_space_id`, `automation_run_id`, `id` | false | automation_run_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: automation_run_id |
| `p_e18e808e02c6a254de_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-authorisation_cases"></a>

## `funding.authorisation_cases`

One contracted authorisation request/work context

**Ownership:** business. **Coverage:** C34. **Specification wave:** W5. **Registered public-ID kind:** `FAC2`. **Typed context owner:** yes.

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
| `case_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `opened_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `status_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outcome_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `owner_queue_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `coverage_id` | `uuid` | R | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.authorisation_cases; immutable. |
| `status_code_version_id` | `uuid` | R | Pinned code family funding_authorisation_cases_status_code; code and version either both present or both null. |
| `reason_code_version_id` | `uuid` | C | Pinned code family funding_authorisation_cases_reason_code; code and version either both present or both null. |
| `outcome_code_version_id` | `uuid` | C | Pinned code family funding_authorisation_cases_outcome_code; code and version either both present or both null. |
| `owner_queue_code_version_id` | `uuid` | R | Pinned code family work_queue_role; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `owner_queue_id` | `uuid` | C | `coordination.work_queues`; Actual owning business work queue; source-only case labels may retain unknown queue. Must agree with projected queue role and linked work item. |

### Constraints and transactional guards

- `p_17b634202f7e6faf6f_ck` — primary key: id
- `p_47352d67f820ea266e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_378edf2f00a90c0880_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5886f8981c1bf27709_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_44732255bdaf72abf8_ck` — guard: CODE: status_code belongs to funding_authorisation_cases_status_code at status_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_aaede8d4df8afcb8fb_ck` — guard: CODE: reason_code belongs to funding_authorisation_cases_reason_code at reason_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bb092fbf2574ec384d_ck` — guard: CODE: outcome_code belongs to funding_authorisation_cases_outcome_code at outcome_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_eccac7c09ea1c18d96_ck` — guard: CODE: owner_queue_code belongs to work_queue_role at owner_queue_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f209327f8ae40cb97b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c7d18bd10b97c9378b_ck` — guard: In-house authorisation work may create outcome, outside outcome need not have case/request. Limits refer to exact outcome/payer/period/item/package and remaining units/amount. Lock applicable limit for reservation/use/reversal so net cannot exceed approved scope. One number may cover multiple items.
- `p_083a8b8dd14fe02d3b_ck` — check: reference_kind_key = 'funding.authorisation_cases'
- `p_7db7838583f7e3661e_ck` — guard: Code status_code and status_code_version_id either both null or same published family funding_authorisation_cases_status_code; no caller-controlled family.
- `p_ffc2bc05ebd4e84585_ck` — guard: Code reason_code and reason_code_version_id either both null or same published family funding_authorisation_cases_reason_code; no caller-controlled family.
- `p_32d895ecc27a25351b_ck` — guard: Code outcome_code and outcome_code_version_id either both null or same published family funding_authorisation_cases_outcome_code; no caller-controlled family.
- `p_06202c13b4122cf23b_ck` — guard: Code owner_queue_code and owner_queue_code_version_id either both null or same published family work_queue_role; no caller-controlled family.
- `p_0dc8781e58c8124924_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a95ecc8aab054ffd4a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6564085ed5e1f6fa97_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1a61ca02377d7fb3c4_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a76da92294d731617_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b6f4c9cba10fc4708_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32ed173335cc179acb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6eaaab115e085f4d97_ck` — check: case_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77974cbd413d8761d4_ck` — check: opened_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_58599438bfb536b7b6_ck` — check: requested_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_722505ac95a661335b_ck` — check: status_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3bf1038bd93a42dde7_ck` — check: reason_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_35c0f31a1d9a73ccc6_ck` — check: outcome_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82a0aa3132d1a84649_ck` — check: owner_queue_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_437b652b94d5e51577_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_701190a994991e162c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a871bf6bd3c62b200f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d09ac178a7e9977b8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dbc29a46a8e6190c4c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_27aef63b5cf44a018b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1aebe277b203bdcc70_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0319dd3b32a0276df_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5ac3204e1fe0575ee3_fk` | `data_space_id`, `coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bb9f449a6880c1fdd7_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bac18413e7e85fab4f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b1b32f376c55e55fd_fk` | `data_space_id`, `owner_queue_id` | [coordination.work_queues](02-patient-access.md#coordination-work_queues) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3ae32c69ab61525e52_fk` | `status_code_version_id`, `status_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_4c16306f9b2c358eb9_fk` | `reason_code_version_id`, `reason_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ab77f79aae41a0b138_fk` | `outcome_code_version_id`, `outcome_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b93b96a9b43f017501_fk` | `owner_queue_code_version_id`, `owner_queue_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c9487d5ec7606d6895_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_425841c87c63bf5502_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_69053b921b070fd2b6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f30403dee50d2c50c4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e4a3bc71dbb6c66f29_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_585faf7e08894b0a05_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e640ea5c5292ec0ebc_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0ab3483b8bd47fb81b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c46f0d7534bc063868_ix` | `data_space_id`, `coverage_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: coverage_id |
| `p_38253cf7599311f868_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_fbc3b970d93e96d028_ix` | `data_space_id`, `owner_queue_id`, `id` | false | owner_queue_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: owner_queue_id |
| `p_e8ea79e15f836ba9c8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_668a994922c8910f32_ix` | `data_space_id`, `status_code`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-authorisation_requests"></a>

## `funding.authorisation_requests`

One exact submitted authorisation request revision

**Ownership:** business. **Coverage:** C34. **Specification wave:** W5. **Registered public-ID kind:** `FAR`. **Typed context owner:** yes.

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
| `request_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_units` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `case_id` | `uuid` | R | `funding.authorisation_cases`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `requested_scope` | `text` | R | Exact requested scope, distinct from final payer outcome. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.authorisation_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f7c29df6c438b4d445_ck` — primary key: id
- `p_cb93ce4306bb4bdab4_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7905e300721a16f66b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_cacd7f91cb63ce74ea_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a304f96775c55403dd_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e8c415380441180aed_ck` — guard: In-house authorisation work may create outcome, outside outcome need not have case/request. Limits refer to exact outcome/payer/period/item/package and remaining units/amount. Lock applicable limit for reservation/use/reversal so net cannot exceed approved scope. One number may cover multiple items.
- `p_bc31ab115d59246502_ck` — check: reference_kind_key = 'funding.authorisation_requests'
- `p_b4ae2b6335935b4d02_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f0e4457ae99dabfdff_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f86f003605cfee7476_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2ce6b8b0971febe1ff_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f7f086bd2b99f0688_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_db7131d77f00bd0f1d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d146f110b35a8cc11_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_53350e232caaa0bf4d_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4486d9f46c0762c7c9_ck` — check: request_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7838f1d67bd8367d6_ck` — check: service_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_36f5d3883b4c332ea3_ck` — check: service_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0c0fa41371547893ec_ck` — check: requested_units is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_db73279cfbb71c4956_ck` — check: requested_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_339ba8b757eac8d94f_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2280519add9559485b_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_081743d55895336a74_ck` — check: requested_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_df7458dee13c8ab13f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_940980e0e381e19b81_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_865260d36438f327af_ck` — check: If both known, service_until > service_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f21be5c0108afb0a4c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f004eabc6c58b91d88_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5f6c0ce3e33b4f8b9a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b0ce1134b254983add_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_db4bbe688eb493c498_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_048d75652a0f34c57e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_307b4943116c870211_fk` | `data_space_id`, `case_id` | [funding.authorisation_cases](08-funding.md#funding-authorisation_cases) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5557eab656cf50c324_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8e11f2b2feb7d74ec7_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_455b2e53d4685e0de9_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_67e9680c8f68db5028_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_6552cc0d7ecb0f933a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2c66f7bf10521d143c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c996095d7ac0872fcc_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7901550628cde3c916_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5b7c04963e65db1279_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_392eeeafcf612710d1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_7139d4b0874797e414_ix` | `data_space_id`, `case_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: case_id |
| `p_8500029dda52eb9c64_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_cf1c5d7e0351cffaa7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-authorisation_outcomes"></a>

## `funding.authorisation_outcomes`

One sourced final/pending decision or supplied outside approval revision

**Ownership:** business. **Coverage:** C34. **Specification wave:** W5. **Registered public-ID kind:** `FAO`. **Typed context owner:** yes.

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
| `origin_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authorisation_number` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `valid_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `valid_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payer_id` | `uuid` | R | `funding.payer_registry`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `coverage_id` | `uuid` | O | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `request_id` | `uuid` | O | `funding.authorisation_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.authorisation_outcomes; immutable. |
| `origin_kind_version_id` | `uuid` | R | Pinned code family funding_authorisation_outcomes_origin_kind; code and version either both present or both null. |
| `decision_code_version_id` | `uuid` | R | Pinned code family funding_authorisation_outcomes_decision_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1e639351de6d5f99cd_ck` — primary key: id
- `p_67fc7911ede59c9a0c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_cb8352537febc03165_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8a6e7e4845ed6631d9_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5bde5e563bdafdc313_ck` — guard: CODE: origin_kind belongs to funding_authorisation_outcomes_origin_kind at origin_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_53730da8e2ef3a03ff_ck` — guard: CODE: decision_code belongs to funding_authorisation_outcomes_decision_code at decision_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_91d613a00e04bd55dc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c0377e22446ddd82b3_ck` — guard: In-house authorisation work may create outcome, outside outcome need not have case/request. Limits refer to exact outcome/payer/period/item/package and remaining units/amount. Lock applicable limit for reservation/use/reversal so net cannot exceed approved scope. One number may cover multiple items.
- `p_e39a6482786a69f202_ck` — guard: request_id optional for outside approval. Decision scope requires exact payer, subject/coverage or source subject evidence; if coverage_id present payer must agree with its plan. authorisation_number required only if actually issued by source; do not invent for denial/pending.
- `p_d9d129658220e8ec4b_ck` — check: reference_kind_key = 'funding.authorisation_outcomes'
- `p_adc9ca70c33baff28f_ck` — guard: Code origin_kind and origin_kind_version_id either both null or same published family funding_authorisation_outcomes_origin_kind; no caller-controlled family.
- `p_b82944dc0e15e3e527_ck` — guard: Code decision_code and decision_code_version_id either both null or same published family funding_authorisation_outcomes_decision_code; no caller-controlled family.
- `p_c72cbaf44ef026548a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_df7b956cfcdb6514ef_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_146c3700ada68bde46_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_acaceaf62899a27b5a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32699aa258fb04f930_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d2e5e1a212a2e05c31_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dece2633664c5aaa63_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2c1ee55710ac9b6b04_ck` — check: origin_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_43a543a670d4bccd56_ck` — check: authorisation_number is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3cfdddac52786ed9c9_ck` — check: decision_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27446f41bc6b74b6ac_ck` — check: reported_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f72825432343b2234e_ck` — check: valid_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ba8853b984c2b233da_ck` — check: valid_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_928ff7447c23f0dbc7_ck` — check: source_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b401ccd9f4719bb095_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_185df0b46350f79837_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ffbf1b35d171018423_ck` — check: If both known, valid_until > valid_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_686fd5c7473f82f549_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_516b67dae76f21e477_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_81ee6dce6d9ab95a75_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_727a202011e64d6411_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b1715e80a02827179d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ce975373a3b9bc2250_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_806a78e0cfb07b9b1e_fk` | `data_space_id`, `payer_id` | [funding.payer_registry](08-funding.md#funding-payer_registry) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_57a9f5808169245264_fk` | `data_space_id`, `coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bbc1c982fb6e6766cd_fk` | `data_space_id`, `request_id` | [funding.authorisation_requests](08-funding.md#funding-authorisation_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e844fe30e9622edf19_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_02b75726fad37868d5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0a83e5bbfa06db8da1_fk` | `origin_kind_version_id`, `origin_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5f55bd24d61b33ee55_fk` | `decision_code_version_id`, `decision_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ce1152f1ee9b26743e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4ce3c98536349b460d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_6a002081a374b5031c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a4a008d90f0fc4787f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_f3c312bbd643054cac_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2198acc1ea163bb8d4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c0e6b64b739704c398_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_48d8650c32e39c2f5f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0ee5d109ad2cb33e1d_ix` | `data_space_id`, `payer_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: payer_id |
| `p_f578235e20744d9eab_ix` | `data_space_id`, `coverage_id`, `id` | false | coverage_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: coverage_id |
| `p_5e62da48c544d003d4_ix` | `data_space_id`, `request_id`, `id` | false | request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_7c81b007b5ca54e9a3_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_0aaef5a52e9de96439_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-authorisation_limits"></a>

## `funding.authorisation_limits`

One approved/denied item/package/unit/amount scope in an exact outcome

**Ownership:** business. **Coverage:** C34. **Specification wave:** W5. **Registered public-ID kind:** `FAL`. **Typed context owner:** yes.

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
| `limit_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `approved_units` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `approved_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scope_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outcome_id` | `uuid` | R | `funding.authorisation_outcomes`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `order_item_id` | `uuid` | O | `clinical.order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `package_version_id` | `uuid` | O | `finance.package_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.authorisation_limits; immutable. |
| `unit_code_version_id` | `uuid` | C | Pinned code family funding_authorisation_limits_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `site_id` | `uuid` | C | `organisation.sites`; Required when approval explicitly limits this dimension; absence means source-unestablished unless an explicit accepted unrestricted scope exists. |
| `service_offer_id` | `uuid` | C | `organisation.service_offers`; Required when approval explicitly limits this dimension; absence means source-unestablished unless an explicit accepted unrestricted scope exists. |
| `professional_person_id` | `uuid` | C | `identity.persons`; Required when approval explicitly limits this dimension; absence means source-unestablished unless an explicit accepted unrestricted scope exists. |

### Constraints and transactional guards

- `p_0bc6285e5d0c43cac8_ck` — primary key: id
- `p_6aaca58fe92a101b11_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_33ffd3e4bd80206117_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6ba7f985f958e8a505_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4fe51b78a8de457d89_ck` — guard: CODE: unit_code belongs to funding_authorisation_limits_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_871527baae567a63f7_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1e10dd0f7e53bddc09_ck` — guard: In-house authorisation work may create outcome, outside outcome need not have case/request. Limits refer to exact outcome/payer/period/item/package and remaining units/amount. Lock applicable limit for reservation/use/reversal so net cannot exceed approved scope. One number may cover multiple items.
- `p_2bf11bc46197e292f7_ck` — guard: At least approved units/unit OR approved amount/currency OR explicit non-numeric source scope supported by evidence. Item/package limitation is explicit; authorisation numbers are not globally unique.
- `p_f64cd4780c64a070b7_ck` — check: reference_kind_key = 'funding.authorisation_limits'
- `p_e18992689aab203f06_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family funding_authorisation_limits_unit_code; no caller-controlled family.
- `p_d2abc3e08d3d15945a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7de8bed200e13233d6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1552fd50c56c661e09_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5391f21a169ab26277_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f6fa296b65f2043ce_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec3f424538ae058810_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4defb186b84506265_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9d6dcc85a4d12e80e_ck` — check: limit_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2278d6d7d67cfc74d7_ck` — check: approved_units is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_934fff03954ffdbb39_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_84e6d88b9ba89ed867_ck` — check: approved_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_72944ac5460a15b004_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ff273735213d1d3ac_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_c0fd1504ebfcdc8ec5_ck` — check: scope_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_142311a71f3978c5e2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_21ff6d4373b8c9c38f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2ae21c33881de66dc5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d4691d0b4f561d1c25_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e1e6d8a29c602e609d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7ada5e87e549e32f5c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4ea9b4c81a28071cbf_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_971dcccb3a81acde0a_fk` | `data_space_id`, `outcome_id` | [funding.authorisation_outcomes](08-funding.md#funding-authorisation_outcomes) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_073b1bec32f0410702_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_23a7148709a51580af_fk` | `data_space_id`, `package_version_id` | [finance.package_versions](07-finance.md#finance-package_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f72c15ec2d58aae87_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8ffd5dfc283ec222f1_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5ff7c933e924cf4f8a_fk` | `data_space_id`, `service_offer_id` | [organisation.service_offers](01-foundation.md#organisation-service_offers) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_301d86ed5d63d66bc0_fk` | `data_space_id`, `professional_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c6f660f9393bba31d8_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2fe98eb8b8c971669f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_84e83c041250e9431d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5beae30ae938529cf5_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0fe6b680ee1b49dc4a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_760e27f9c0834e304d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7e79b0b33c9b162d62_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1324838d617f09f557_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3d719283d7c2a3455b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9efa8840957c36b86f_ix` | `data_space_id`, `outcome_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: outcome_id |
| `p_36efff6d1b319e92a3_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_52472560d897c77bf2_ix` | `data_space_id`, `package_version_id`, `id` | false | package_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: package_version_id |
| `p_3a263013823a232ea2_ix` | `data_space_id`, `site_id`, `id` | false | site_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_3c7fcf2b4873769031_ix` | `data_space_id`, `service_offer_id`, `id` | false | service_offer_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_offer_id |
| `p_3661a58d6c65923d48_ix` | `data_space_id`, `professional_person_id`, `id` | false | professional_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: professional_person_id |
| `p_b11c816d7151947bf0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-authorisation_utilisations"></a>

## `funding.authorisation_utilisations`

One reserve/use/release/reversal of a supported limit

**Ownership:** business. **Coverage:** C34. **Specification wave:** W5. **Registered public-ID kind:** `FAU`. **Typed context owner:** yes.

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
| `utilisation_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_event_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `limit_id` | `uuid` | R | `funding.authorisation_limits`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_id` | `uuid` | O | `clinical.performed_works`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `bill_item_id` | `uuid` | O | `finance.bill_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.authorisation_utilisations; immutable. |
| `utilisation_kind_version_id` | `uuid` | R | Pinned code family funding_authorisation_utilisations_utilisation_kind; code and version either both present or both null. |
| `unit_code_version_id` | `uuid` | C | Pinned code family funding_authorisation_utilisations_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `reverses_utilisation_id` | `uuid` | O | `funding.authorisation_utilisations`; Required for explicit reversal; same limit/source event scope. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_370e4c95bbd839d3c4_ck` — primary key: id
- `p_37632168c81e16f705_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e7dadbb2ac8da9a04c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_82afd4864a593acc5f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e07fa0b65fb92f186b_ck` — guard: CODE: utilisation_kind belongs to funding_authorisation_utilisations_utilisation_kind at utilisation_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_28545319d1b6747a9f_ck` — guard: CODE: unit_code belongs to funding_authorisation_utilisations_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_58969df5cadc5016fe_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0d525dab178f9c7456_ck` — guard: In-house authorisation work may create outcome, outside outcome need not have case/request. Limits refer to exact outcome/payer/period/item/package and remaining units/amount. Lock applicable limit for reservation/use/reversal so net cannot exceed approved scope. One number may cover multiple items.
- `p_c6901adacb1cd4fe7d_ck` — guard: At least one affected work or bill-item context; quantities/amounts known with unit/currency for actual reserve/use; reversal names original utilisation and cannot exceed residual.
- `p_6def1aabbca3906647_ck` — check: reference_kind_key = 'funding.authorisation_utilisations'
- `p_5d4df719eadfc78247_ck` — guard: Code utilisation_kind and utilisation_kind_version_id either both null or same published family funding_authorisation_utilisations_utilisation_kind; no caller-controlled family.
- `p_591b73c011cb397188_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family funding_authorisation_utilisations_unit_code; no caller-controlled family.
- `p_0da36667bc8f62e054_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0cb1c1c4a10db93d69_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9954d68ece76e05d43_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b4e69ec8f5aa895538_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77c539b1a6e8b50501_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_24140b9065a9a01746_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ccda12bea8849a1115_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_04a29a11edd258157d_ck` — check: utilisation_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_46d475a019376174a4_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b833d1ad365216196b_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_0bbde2814d2f9a55fc_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3c71d8206a5bd4661e_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_0732c394c21b101768_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc8f496e8ddb8e0323_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_fc1b2d568a3e4451ac_ck` — check: source_event_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a5af6868f2ddfebe5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1526f1e61a3263662f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9311a0b09abb57db21_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ee3705b7159647a417_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e0b9f5314f34a29dd5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_709ad2987b5d02d5db_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e9b922bf9f97a3d349_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7ae0251f8f7a2c4ec5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7fd67733029a0bf100_fk` | `data_space_id`, `limit_id` | [funding.authorisation_limits](08-funding.md#funding-authorisation_limits) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_21a3dbfc4e285a5a86_fk` | `data_space_id`, `work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9cd8abacc6de5e575f_fk` | `data_space_id`, `bill_item_id` | [finance.bill_items](07-finance.md#finance-bill_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e39f8e116175d8b40f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_865072f29ce23af884_fk` | `data_space_id`, `reverses_utilisation_id` | [funding.authorisation_utilisations](08-funding.md#funding-authorisation_utilisations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8e9a99ae58d83a3255_fk` | `utilisation_kind_version_id`, `utilisation_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c348e0b7e7c9073e67_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_08a5eeecc85579c7da_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1aaa1c305c0ca31a04_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_336c144ee941ca8004_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f54bea5aa5bce5eac6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9a1b4671c8e0ecb992_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0b9e5fb5e1fbed6334_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4ceca037c2ab3c1044_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d2d54771964f2841af_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_801b028bf0a0346261_ix` | `data_space_id`, `work_id`, `id` | false | work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_id |
| `p_2400c58e7129df1c98_ix` | `data_space_id`, `bill_item_id`, `id` | false | bill_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bill_item_id |
| `p_8d99c88a8b919cdf17_ix` | `data_space_id`, `reverses_utilisation_id`, `id` | false | reverses_utilisation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: reverses_utilisation_id |
| `p_ae5c575a805b94649c_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_46bdd84c9d6f4380c0_ix` | `data_space_id`, `limit_id`, `source_event_key` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_cases"></a>

## `funding.claim_cases`

One route-specific claim responsibility context

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCC3`. **Typed context owner:** yes.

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
| `claim_route` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_claim_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `opened_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `current_status` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `current_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `current_outcome` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `owner_queue_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `coverage_id` | `uuid` | O | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `agreement_service_id` | `uuid` | O | `commercial.agreement_services`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_cases; immutable. |
| `claim_route_version_id` | `uuid` | R | Pinned code family funding_claim_cases_claim_route; code and version either both present or both null. |
| `current_status_version_id` | `uuid` | R | Pinned code family funding_claim_cases_current_status; code and version either both present or both null. |
| `current_reason_version_id` | `uuid` | O | Pinned code family funding_claim_cases_current_reason; code and version either both present or both null. |
| `current_outcome_version_id` | `uuid` | O | Pinned code family funding_claim_cases_current_outcome; code and version either both present or both null. |
| `owner_queue_code_version_id` | `uuid` | R | Pinned code family work_queue_role; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `owner_queue_id` | `uuid` | C | `coordination.work_queues`; Actual owning business work queue; source-only case labels may retain unknown queue. Must agree with projected queue role and linked work item. |

### Constraints and transactional guards

- `p_03097665ab9eb1a782_ck` — primary key: id
- `p_81777282726c82b920_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a9f457b1fed967f760_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_040ba33bb31a54345b_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_0a3d7de0a3c396c0d3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b6439237698aa35f88_ck` — guard: CODE: claim_route belongs to funding_claim_cases_claim_route at claim_route_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_52fb9857ac893add97_ck` — guard: CODE: current_status belongs to funding_claim_cases_current_status at current_status_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4118c31cae2ac33131_ck` — guard: CODE: current_reason belongs to funding_claim_cases_current_reason at current_reason_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d394d4a8eac61d95da_ck` — guard: CODE: current_outcome belongs to funding_claim_cases_current_outcome at current_outcome_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2c32f0d7f1fb05d943_ck` — guard: CODE: owner_queue_code belongs to work_queue_role at owner_queue_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2fdebddb6405cab4e0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c04d609129478cd7e0_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b57a7220239c92fd76_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_12c07cd188adf03fee_ck` — check: reference_kind_key = 'funding.claim_cases'
- `p_e4454f95acf9d04017_ck` — guard: Code claim_route and claim_route_version_id either both null or same published family funding_claim_cases_claim_route; no caller-controlled family.
- `p_37c9eda3c88c9b5ed5_ck` — guard: Code current_status and current_status_version_id either both null or same published family funding_claim_cases_current_status; no caller-controlled family.
- `p_918766c533ff89babe_ck` — guard: Code current_reason and current_reason_version_id either both null or same published family funding_claim_cases_current_reason; no caller-controlled family.
- `p_09bbe893fb38d253d6_ck` — guard: Code current_outcome and current_outcome_version_id either both null or same published family funding_claim_cases_current_outcome; no caller-controlled family.
- `p_2b09f433e4537bc186_ck` — guard: Code owner_queue_code and owner_queue_code_version_id either both null or same published family work_queue_role; no caller-controlled family.
- `p_54bf8007669a056f2b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_41c096848fa693287a_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_7ff19ceb20cf854f6b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_97f71d84ac2afb5794_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_021cef92f53c5343f9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d45e24db6c91b1f1f7_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_248efc65a3b8fb0786_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c33013d1459df4c6ae_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c396f303bb87ed115f_ck` — check: claim_route is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_54c0fbbd7f784ad978_ck` — check: source_claim_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dfbf0f0fe5d7f38464_ck` — check: opened_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0eccb501bef34d6d8a_ck` — check: current_status is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_939cad4105012e22a3_ck` — check: current_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9f22143d1dd5f365c8_ck` — check: current_outcome is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17eca392789d7d1ef7_ck` — check: owner_queue_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61aceb1c1a652b0db9_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb370ffee09b6ccbdf_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6fc7880059e9ae9e39_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4199492741d7002a13_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9829a39ee138eec4b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1cd94c401f235bb180_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dc4ffd4ded67e652a4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9ff79285e1528cf3c6_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_384d20a1acb73e6a24_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_85e4a7a326e654f525_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_50bdff46c710ae9637_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8ca8bd95b10b964e72_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_107955d25eec44dcc7_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9a60e4e80492780a98_fk` | `data_space_id`, `coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_50084acae43c646e49_fk` | `data_space_id`, `agreement_service_id` | [commercial.agreement_services](01-foundation.md#commercial-agreement_services) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_39a237b6a9738242a0_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9a10970f9697a8860d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4d2547868054a8ef80_fk` | `data_space_id`, `owner_queue_id` | [coordination.work_queues](02-patient-access.md#coordination-work_queues) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1f6df3ffa5096763ac_fk` | `claim_route_version_id`, `claim_route` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e21af1508e4b48aa4c_fk` | `current_status_version_id`, `current_status` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5051cd35e9dcec1fea_fk` | `current_reason_version_id`, `current_reason` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2a2a7afed2d5a50193_fk` | `current_outcome_version_id`, `current_outcome` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e4be2c24bac8208931_fk` | `owner_queue_code_version_id`, `owner_queue_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1a430b56224442e274_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_23759c8bec39d38d5c_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_910c09b6997e7f1fae_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_eee011edd8d9c56577_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6cd97f4b4d7bed6d2c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0b0e8774f19ce8ae30_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f90ca36508004204dd_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_403faf4cdf1044f83c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ca45847ad119b145d6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_aff28a5292f3b23145_ix` | `data_space_id`, `coverage_id`, `id` | false | coverage_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: coverage_id |
| `p_15349d42449f402f7b_ix` | `data_space_id`, `agreement_service_id`, `id` | false | agreement_service_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: agreement_service_id |
| `p_31ba9e8beec0029164_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_1f33cd08f8dd2e9a6c_ix` | `data_space_id`, `owner_queue_id`, `id` | false | owner_queue_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: owner_queue_id |
| `p_36b25315035285d5cf_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_3f3f59e91e5c969114_ix` | `data_space_id`, `current_status`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |
| `p_f73f9a40335b9b6231_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_packet_versions"></a>

## `funding.claim_packet_versions`

One exact packet revision prepared for a recipient and purpose

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCPV`. **Typed context owner:** yes.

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
| `prepared_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `packet_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `document_completeness_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `case_id` | `uuid` | R | `funding.claim_cases`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_packet_id` | `uuid` | O | `funding.claim_packet_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_packet_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_26f39e50ca91fd7dc5_ck` — primary key: id
- `p_9913df8b5055ef6e49_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_400dd4b2336e31deba_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a7f093134cc5d04f8b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_03034fd8443a6e1a9c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a416e038426f6a9766_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_257ef072dafb58a346_ck` — check: reference_kind_key = 'funding.claim_packet_versions'
- `p_7b8b1428acf490a484_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8b49c6b4c87ef7a8c0_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e13dcde62362ef0026_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f888453f9d643a20ee_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b78c439e6f87ba2f88_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_93e7a1fda0f1265150_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_892c7342d387252885_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_04283a9763c91a6e28_ck` — check: prepared_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e2e9f9bcc404a022f9_ck` — check: packet_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fd619a888964afe84d_ck` — check: document_completeness_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0aa4aa01313903a449_ck` — check: revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ea082268990195e02_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d080ea0877b960d46_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dc823930318818dcf6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12a68966dc5f740b7e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bdf9e09783fa43d5ac_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e09b3b290299014be1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9b34550818f0d49733_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cd5238a1ff5c1629bc_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_954975c28803c4ac92_fk` | `data_space_id`, `case_id` | [funding.claim_cases](08-funding.md#funding-claim_cases) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5e2b418b07619c995f_fk` | `data_space_id`, `previous_packet_id` | [funding.claim_packet_versions](08-funding.md#funding-claim_packet_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9e098e75b3e2425ec6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c8d6587afbb5da71b1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8549f03816e7e6e461_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4da0f251e478e1631d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9ad190881e8cadfc62_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a2a13287f5acd8ea79_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ab367533b3eb70db2b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_eacddf0f34f638fd13_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_fab697bb6f886fe80c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a46668b2f0954801a1_ix` | `data_space_id`, `case_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: case_id |
| `p_ef601a39368cccbbfb_ix` | `data_space_id`, `previous_packet_id`, `id` | false | previous_packet_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_packet_id |
| `p_1ea9b4e055f207948b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_items"></a>

## `funding.claim_items`

One claimed bill/package portion in an exact packet

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCI1`. **Typed context owner:** yes.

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
| `claimed_amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `claimed_units` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_item_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `packet_version_id` | `uuid` | R | `funding.claim_packet_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `bill_item_id` | `uuid` | O | `finance.bill_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `package_version_id` | `uuid` | O | `finance.package_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_items; immutable. |
| `unit_code_version_id` | `uuid` | C | Pinned code family funding_claim_items_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_79c4fc066ddf83c99f_ck` — primary key: id
- `p_b0ce6fee6801266982_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_91ea0247c28cec4d82_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_27fb37ed673f24766e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d57b6e8b7ee82d81e1_ck` — guard: CODE: unit_code belongs to funding_claim_items_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_31f3adcd80d3a7a85e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_028192c7842ad24585_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_d4dd2200d2af1481fd_ck` — check: reference_kind_key = 'funding.claim_items'
- `p_d8845fea507a5cfb17_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family funding_claim_items_unit_code; no caller-controlled family.
- `p_745a751c7dcfd3b3b6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_aa9dc6dc31d72c4751_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ecf792824ea90c2f28_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_42c887c334aa36687d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bf172ea7d6e9a2db44_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9b786721b1612a5fdf_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_958d0cf2b3e053e623_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d7b00470a2d5471385_ck` — check: claimed_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_e199d8cc6b8f4ba0d8_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c16b6db12ddd4be72a_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_9d2dd6d3512e28e7fa_ck` — check: claimed_units is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d2eb1dc6e3a2a01b8c_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5e554966df0370ae2_ck` — check: source_item_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_95da95b3a04acfa18d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7412d30c3c06c8270b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7cbaa0866dbc5821a0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7f4603f361bcd25ac8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d94c9233312c7b2951_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4e7dc0557fe36af6ba_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b6729835af60dbcce6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_38403f4c4e713b879d_fk` | `data_space_id`, `packet_version_id` | [funding.claim_packet_versions](08-funding.md#funding-claim_packet_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5ac0e1304ba1fde4c9_fk` | `data_space_id`, `bill_item_id` | [finance.bill_items](07-finance.md#finance-bill_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a18375197ba1a83b6_fk` | `data_space_id`, `package_version_id` | [finance.package_versions](07-finance.md#finance-package_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b2ed5333aa2ffb4b72_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_33b8a1d119bcd5f551_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_55980f79374b841dfd_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f565e3892291228b9c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c904908c3b9b036459_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_74010827ee86330a10_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2cce7adeb6924367d3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_1fabd2717e669fabbe_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_122adcb7e136356af4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3ba6db26d69c89e38e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6861b49e663ab00996_ix` | `data_space_id`, `packet_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: packet_version_id |
| `p_f7bb2d8149a27bb588_ix` | `data_space_id`, `bill_item_id`, `id` | false | bill_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bill_item_id |
| `p_8d161a31580945e25f_ix` | `data_space_id`, `package_version_id`, `id` | false | package_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: package_version_id |
| `p_70424cbba90926aba0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_document_links"></a>

## `funding.claim_document_links`

One exact evidence version supplied for a packet requirement

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCDL`. **Typed context owner:** yes.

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
| `document_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_window_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `packet_version_id` | `uuid` | R | `funding.claim_packet_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_document_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_aca900b75b58c1faf5_ck` — primary key: id
- `p_31678efa87cccfda5b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_44085f7ed59f175ef7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5771b528e3ef5f088f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7c4f7d20fc6650bfe6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_49d27979fcfe5324b2_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_6038f413fd9166fee9_ck` — check: reference_kind_key = 'funding.claim_document_links'
- `p_79fc0c68f2a7a2a0d0_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4bfbb8fdbef9dddbcf_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a41b51a5ce3336c24b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4661d373c5a695faf3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb851c706aed6de45d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b95264905d6d9b6b19_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_957df110b5ddb679d7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f24ad839a77f18222_ck` — check: document_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ae6ed38c536a498b30_ck` — check: service_window_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fe7913f2238f5d2695_ck` — check: accepted_source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_71f5aa8821e64155f9_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_1b48573c1bbe89af6a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9cc238aece695b0471_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1eaec10955263c0d51_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_66429047d81fb09b59_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5373d58fddb032abe6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_23610772d4e083cdf1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6cfe8090045be61931_fk` | `data_space_id`, `packet_version_id` | [funding.claim_packet_versions](08-funding.md#funding-claim_packet_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9d5eb68fd56d18da38_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_82b0ec2c28b915a681_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_04c6b3c4fe6ba1f3ea_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_db883183e50b822898_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_96bf12244b5b91beb4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a26e1be064ba681732_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2fa0303d5bbe183e00_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b726cedfeba9de9bbc_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_beb0248a6b4d05ff0d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7c71fc4622a632bafd_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ab2911a20a492efdc9_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_cb06c6d8b864c71f74_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_945caf999dbb5b4f99_ix` | `data_space_id`, `packet_version_id`, `evidence_version_id`, `document_purpose` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_submissions"></a>

## `funding.claim_submissions`

One explicitly attempted submission of an exact packet

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCS`. **Typed context owner:** yes.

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
| `attempted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_submission_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivery_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acknowledgement_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `uncertainty_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `packet_version_id` | `uuid` | R | `funding.claim_packet_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `operation_attempt_id` | `uuid` | R | `integration.operation_attempts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_submissions; immutable. |
| `delivery_state_version_id` | `uuid` | R | Pinned code family funding_claim_submissions_delivery_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a6b3b80f77c7cb7927_ck` — primary key: id
- `p_d8ed924005b8f20e5b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1f9649fbca2ad56279_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8960e62584fcedc655_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_bdaa8e301db998c2de_ck` — guard: CODE: delivery_state belongs to funding_claim_submissions_delivery_state at delivery_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_407f70e2b6aab54ce6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c0e5ecb47a98e0f177_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_26b01106599bfbcce6_ck` — check: reference_kind_key = 'funding.claim_submissions'
- `p_3fceddbb06de9f7abc_ck` — guard: Code delivery_state and delivery_state_version_id either both null or same published family funding_claim_submissions_delivery_state; no caller-controlled family.
- `p_7d75040dbf15779f9b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1a186cf3740b4d125d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_809267ac3211d1d890_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_20b09f22aa0f588c8b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_33f9d890df1147c1ca_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b7722e844c68389c4e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8440302cb4229c2e75_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3c49f839e5fc46d42d_ck` — check: attempted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5c98348c6fdaacba99_ck` — check: source_submission_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f5df042e686b4bb199_ck` — check: delivery_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58a01b2fd91b8f5531_ck` — check: acknowledgement_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b58045d264c9d11d01_ck` — check: uncertainty_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_742a7d5edf2d848fae_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d9ee20a34e7b77ed7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8b7e4278ee46c18e8a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fe5443cabbddd5aa00_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3b1bceb397da48ccaf_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_033ad29ea8eaed8469_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1f932a8f46fd1dbbe3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_349d85bd7da542a9b3_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_09c17da0f71199767e_fk` | `data_space_id`, `packet_version_id` | [funding.claim_packet_versions](08-funding.md#funding-claim_packet_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aeafadb085674308d9_fk` | `data_space_id`, `operation_attempt_id` | [integration.operation_attempts](10-platform.md#integration-operation_attempts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9c3dfe9246899f1dea_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fd3066a9b43d3314f6_fk` | `delivery_state_version_id`, `delivery_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9f1900001596d79a8f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c06c406bed1647dcb3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ddbc870d677b25b619_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ef963eff3cb1229a49_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_eaa90b839fad998332_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7626c3efb5592a3257_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3d12f4f1f41d2f826e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7c32e2a13150aaa518_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f2fd2fd7d0b9956c7b_ix` | `data_space_id`, `packet_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: packet_version_id |
| `p_7253676382306a9e8c_ix` | `data_space_id`, `operation_attempt_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: operation_attempt_id |
| `p_5cc91b52798fde2641_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_2f758708bda86012b7_ix` | `data_space_id`, `delivery_state`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_queries"></a>

## `funding.claim_queries`

One payer/scheme query and tracked response evidence

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCQ`. **Typed context owner:** yes.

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
| `received_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_query_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `query_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_due_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `responded_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `case_id` | `uuid` | R | `funding.claim_cases`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_queries; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7c95fca69a7142a75a_ck` — primary key: id
- `p_b5796b75745630e188_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_10a15a2f2f8abe0629_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b7fb12a8618daf4263_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b2dca899f0ebda9e2a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_38652370762b1860e7_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_9e5807b93d726c8d1c_ck` — check: reference_kind_key = 'funding.claim_queries'
- `p_3dcdc26d3c11098d4c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_395bf70f331eb0ec7d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_923a63c10ad3a61599_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5ee0787e21b4bcdea8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6706f5df2436528dd0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9430270b0faec7055b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d96be15ff6d258fbb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67a4a684f0842c5b41_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1704a40de76e183105_ck` — check: source_query_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc477710d85007861a_ck` — check: query_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7f7cc2e99b0332fe4a_ck` — check: response_due_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fea9232029d07e8241_ck` — check: responded_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_074df785785abaed63_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b668a867d9f268247_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_38aa0efc7bd4e8fccd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f722fba27429f442ea_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_19a59c18125495aaac_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6e1df49cbb1ed15ba5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_64e2fca0fce93e2b83_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9af71c7f2e3bdef67b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8fdcdc13de4638cee3_fk` | `data_space_id`, `case_id` | [funding.claim_cases](08-funding.md#funding-claim_cases) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9bf406fd339ddda8d9_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8649dd23c1e6f9626b_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_de4c1b2e1a828fe5b2_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10e2c97443eb47bb40_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1022e9d20b6f0448b4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8067c2b5ed95f627b0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d94d7318184491a314_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c06ca517e25d649d4c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5cb41e75be17c9387b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b954cbca41c8ca464d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2332310b38a155de6b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0c9aa0a755b3fa5594_ix` | `data_space_id`, `case_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: case_id |
| `p_6cbb5291bffe2b541b_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_aa95595208888f2f46_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_4a6da8388630dd0b86_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_decisions"></a>

## `funding.claim_decisions`

One source decision on a claimed portion/version

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCD`. **Typed context owner:** yes.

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
| `decided_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assessed_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payable_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_decision_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `claim_item_id` | `uuid` | R | `funding.claim_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_decisions; immutable. |
| `decision_kind_version_id` | `uuid` | R | Pinned code family funding_claim_decisions_decision_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a4db9396796b909c0c_ck` — primary key: id
- `p_50710359de5ca043c3_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8d8e2ee42b0db782d8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c99b94c6b3573a27f7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ea3a37bfdadf6ea43d_ck` — guard: CODE: decision_kind belongs to funding_claim_decisions_decision_kind at decision_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_60d95b091fceab5d80_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_346ffb9625e9b910ee_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_ffb48bf2661635c254_ck` — check: reference_kind_key = 'funding.claim_decisions'
- `p_61036f75434fd1988e_ck` — guard: Code decision_kind and decision_kind_version_id either both null or same published family funding_claim_decisions_decision_kind; no caller-controlled family.
- `p_3008d85ee459ccf093_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5b36e97f815caf8934_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cb0be1cf53a2d66835_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cb0d2552e3e4e95501_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7d752e15db9490c2d5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a55f3348bf4f049fee_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60f37f99a77fbe8dde_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92ddaacfdae969bc6d_ck` — check: decided_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2f7ef02d8ee239c62c_ck` — check: decision_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6c435ab89cc2b05e0_ck` — check: assessed_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c3dc1104189a88b7b1_ck` — check: payable_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d5cce71a68e93d1294_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9eb6ae14b6c16bd3e_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_9153d0a1659f74ccac_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f45339819a4d35fcda_ck` — check: source_decision_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03ee14c00dc8edc7b1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_781f8648df9c75355e_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_deff6d229852a0cce7_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fcd2eac821017f6417_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_24acc6515f66f7cb5c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_24309aebb87bc83a39_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7d8b1d9f47b22f6159_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3bb947c0c4594533ce_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_507b8f2ae8e825be64_fk` | `data_space_id`, `claim_item_id` | [funding.claim_items](08-funding.md#funding-claim_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c60fd87ca1db9dae80_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_67f537a3b979195586_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4d65be37b839f19ae7_fk` | `decision_kind_version_id`, `decision_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e63bb25ab1c272eaad_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a89a5d6db093b6afbe_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9414b13ea1345023e3_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1f3f0248c366155243_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_43521825fa31a24121_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8799825f6812d7013b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2b620eca8e03c8a936_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ac8129b38724b4c1b5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_29a29a9e486151ed8d_ix` | `data_space_id`, `claim_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: claim_item_id |
| `p_9c75122377b9ce5ec6_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_585e40040158159bdf_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_appeals"></a>

## `funding.claim_appeals`

One reconsideration/appeal of an exact decision

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCA1`. **Typed context owner:** yes.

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
| `submitted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `appeal_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `appeal_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_due_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_outcome` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_id` | `uuid` | R | `funding.claim_decisions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_appeals; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_bb1dff21b3b5be6061_ck` — primary key: id
- `p_4e4aeb4e1c1ab4554e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c1ef64dee6e3c9fabc_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4b30d31bb92f1e128b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d91f52992cb9cbfdeb_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0f621728851c1e3409_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_65a8d43f1d43cc5636_ck` — check: reference_kind_key = 'funding.claim_appeals'
- `p_6d9a5a32d67ee39345_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_6f584b344baa8c0794_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_24b403f8c8e5df6c6e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2d0c5ad66f4dfbc11c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78a34c15dba9d3b16d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_983ec1106ce812f6f4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2d1fc4189ceeac755c_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77a2c28be3e9f4909a_ck` — check: submitted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7f50ff195e72d8970b_ck` — check: appeal_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eea6a4e63c3f213660_ck` — check: appeal_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e726cac0520916cd82_ck` — check: response_due_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0e0c32fc50e3d0d3da_ck` — check: recorded_outcome is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7184f8b68f7c184832_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b0272afe0a767bcc45_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0de202375bdf0533ae_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a9a467de8b46a5655c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_238248334e262ec56d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_516fabfce13d5e9a06_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e303e2fc3b6740a09e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e94dfe74e85a5a63ce_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3cc17000bc4e28cfe9_fk` | `data_space_id`, `decision_id` | [funding.claim_decisions](08-funding.md#funding-claim_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6af9d5285a429859e6_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_094b1cf76c8965e981_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b060497105a0fae2cd_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e2dba3b95e161ae532_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_09b58510f57d9ad1fd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2bbb99183f89fdd7e9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0d7c29163899eca223_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_57ec10206fcbf16e79_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9aac113a7a17c69fb2_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e3c4ddf7b1be71d5e1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_efe534a25971ef2f72_ix` | `data_space_id`, `decision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: decision_id |
| `p_6a53f4185f595c47cf_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_b773eccfc46d246b6f_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-settlement_items"></a>

## `funding.settlement_items`

One source-advised settlement amount/recipient, not confirmed cash

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FSI2`. **Typed context owner:** yes.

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
| `advised_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payable_amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_settlement_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `deduction_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_id` | `uuid` | R | `funding.claim_decisions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `movement_evidence_id` | `uuid` | O | `finance.movement_evidence`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.settlement_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1a283af7673aa8ddd7_ck` — primary key: id
- `p_6c8a894e2867108d74_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_41829b9140de4d1e36_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bca053e31f097d7d9c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_14bb8d11b2e2727085_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6a56f03355c6b4a752_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_8495206204a207ce79_ck` — check: reference_kind_key = 'funding.settlement_items'
- `p_59af346d9af78fb450_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3ba9179e191c9e86c4_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1e04ecc21ae91de781_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6387534769cc9209f2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_07cc6658ec9a943eb9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da11fea4334fc1ef0d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_73705dcf5817f99db9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e91912668f0354b26a_ck` — check: advised_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_418df6676d112bcf51_ck` — check: payable_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_34a8742b3a5de3e507_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0680307a9e38c2d313_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_fae5d59a3d630d3c7c_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4911e42db1fe1ebe2e_ck` — check: source_settlement_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a815f5578699d75c66_ck` — check: deduction_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b73b5ddd104b537d4f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58fe97d16cf122b549_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_13e4ebfda0bfe1f56a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_997c051dce72546b7e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8bab0d646c86a634aa_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eb949c681856bdb368_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1cf024fd753162bd49_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5c16e4318ed4dafb62_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b4552374cfb641e507_fk` | `data_space_id`, `decision_id` | [funding.claim_decisions](08-funding.md#funding-claim_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9dfb70bfbde12713c4_fk` | `data_space_id`, `movement_evidence_id` | [finance.movement_evidence](07-finance.md#finance-movement_evidence) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a20c61c9950e2e9a8f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_26913e75c051a5b18c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ca2c364368b6419715_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ff7c7c33429f3a07a8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f0f372a6660f11fd1d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1a8c1e5505fcbc82ce_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d10d355adec8468767_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_98f4a00894a6122e18_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2e159ec90fdf114c0c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_61d137451fc1916d5f_ix` | `data_space_id`, `decision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: decision_id |
| `p_54e715b288e730922a_ix` | `data_space_id`, `movement_evidence_id`, `id` | false | movement_evidence_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: movement_evidence_id |
| `p_d0fd5881feaaf0ee06_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-route_requirements"></a>

## `funding.route_requirements`

One sourced effective document/deadline/route requirement

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FRR1`. **Typed context owner:** yes.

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
| `requirement_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `timing_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_deadline_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `applicability_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `plan_version_id` | `uuid` | R | `funding.plan_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.route_requirements; immutable. |
| `requirement_kind_version_id` | `uuid` | R | Pinned code family funding_route_requirements_requirement_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6da6b3d51c3a0bf37a_ck` — primary key: id
- `p_9197332c5b3c3a3dca_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f1fc91524bf13e4bc2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3e592d04c758faee81_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5eaf3dd1cbffe89b9a_ck` — guard: CODE: requirement_kind belongs to funding_route_requirements_requirement_kind at requirement_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2260c42d94960d754c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7357d9ec7fe76cdf18_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_748c73e7cf49fd53a8_ck` — check: reference_kind_key = 'funding.route_requirements'
- `p_c52a05e598575fc64c_ck` — guard: Code requirement_kind and requirement_kind_version_id either both null or same published family funding_route_requirements_requirement_kind; no caller-controlled family.
- `p_d28057a4798ea7fc5f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b96f6e18ce0402869e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f88a754ad080380820_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fd748b4a803bc39182_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c41373c9cd3f3ec09d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_06d80d6767b3a63661_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc7312027e5197e2b9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5d2431321cd9764db_ck` — check: requirement_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac70c3271093cfc8ea_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a6f2cffd70d075dcbc_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_14d09f097da08d8a29_ck` — check: timing_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_02b3bb50a93bccc307_ck` — check: source_deadline_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1956553d2f31da3831_ck` — check: applicability_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f1fb76994a198c75b1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b7a9f29cc8c771e5ad_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d3cb84dd2933681116_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7bd7974f75cdca5a2d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e3b149d47fc5674a63_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_332d63170f0ea7cdb8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2cb9b5599eb896a4b3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9b58db1a2b80be7117_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f0927fbb09d58e061_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f2075323c8b1acd93e_fk` | `data_space_id`, `plan_version_id` | [funding.plan_versions](08-funding.md#funding-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_129daf1174f365a6e8_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c7deec8963b31d130b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cd5f32c5e325579777_fk` | `requirement_kind_version_id`, `requirement_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_16db6fcd52900acaf1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d533a14440babe621d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d62b5ec9cdd9969869_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_274a09c3d7adbba8d0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_07ed6c782287419e51_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_32697bd577f91212a0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7397fda135b572985b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3277216a330c478908_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_7b2165b505498c6f1e_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_90bdaa91940602fa09_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_a8f64dcb639fc24a45_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-claim_deadline_instances"></a>

## `funding.claim_deadline_instances`

One derived operational deadline with exact source/event basis

**Ownership:** business. **Coverage:** C35. **Specification wave:** W5. **Registered public-ID kind:** `FCDI`. **Typed context owner:** yes.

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
| `deadline_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `basis_event_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `due_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `time_zone` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `computation_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `disputed_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `case_id` | `uuid` | R | `funding.claim_cases`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `requirement_id` | `uuid` | R | `funding.route_requirements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.claim_deadline_instances; immutable. |
| `deadline_kind_version_id` | `uuid` | R | Pinned code family funding_claim_deadline_instances_deadline_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_19a48db35d87740c7e_ck` — primary key: id
- `p_0b4b98414168d1daae_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_92c21604fabec6d85b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_cd1d89447b78a91e98_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c9644a5e52e9f8906b_ck` — guard: CODE: deadline_kind belongs to funding_claim_deadline_instances_deadline_kind at deadline_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7149fbf1a844329bc6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4338bb1c777c8ab5d7_ck` — guard: Packet item/document and submission bind exact version/recipient/route. Source query/deadline basis retained; no universal deadline or source-rejection-to-debt rule. Claim decision/settlement advisory/confirmed money are separate. Patient-paid reimbursement is not another hospital collection.
- `p_e41524e6cbe6210c7c_ck` — check: reference_kind_key = 'funding.claim_deadline_instances'
- `p_fc0849291842347dc1_ck` — guard: Code deadline_kind and deadline_kind_version_id either both null or same published family funding_claim_deadline_instances_deadline_kind; no caller-controlled family.
- `p_6cae1718ad628ff292_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d37db4d3e8ad91ea85_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d8c1263ba24b3c6e24_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_327d4193a5ffbc5b9d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6a43890a1d7d34a425_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03c034fd5c2f67d329_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_771c01a69382cc06f8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb5f9b61705a10d55e_ck` — check: deadline_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a289d47a4e0d468aa_ck` — check: basis_event_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_89cbb4ceaeb3ed3f01_ck` — check: due_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc9c42d24dc92d02b8_ck` — check: time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab1be7464183f3ab0a_ck` — check: computation_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4efc7069ca25bcfaad_ck` — check: disputed_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_73e1980bf80e1f719a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1114c5c85e7bd50b0c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3029455d3775ec13e3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b44dab1f72e6037dc0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0a4522a81bf10e6d24_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10110cae9d207019ca_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3554bdec1d73fa02d3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0db1adca814076862a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_397a76626670bcbcb5_fk` | `data_space_id`, `case_id` | [funding.claim_cases](08-funding.md#funding-claim_cases) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_02cacf97c0d15acd00_fk` | `data_space_id`, `requirement_id` | [funding.route_requirements](08-funding.md#funding-route_requirements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_508fb0e821342fbc34_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b7b7494ccdf673f247_fk` | `deadline_kind_version_id`, `deadline_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d3e40c2f6f93062fc4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ab18ee01e9e5fee520_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f17e704291846741af_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3132b0483334202ef7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4a62333e402b4054e4_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_84e74dddc51e4004c7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_006d33d3f8a401e48a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_09d92377fb560c6d85_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_404507d2b310e90231_ix` | `data_space_id`, `case_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: case_id |
| `p_6897ee35e333441b45_ix` | `data_space_id`, `requirement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: requirement_id |
| `p_bdfd55a0d9362a85aa_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_b9364d5c5be09a7c5c_ix` | `data_space_id`, `due_at`, `id` | false | none | Source-derived upcoming claim deadlines |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-credit_authorities"></a>

## `funding.credit_authorities`

One effective hospital credit/guarantee authority and exact covered scope

**Ownership:** business. **Coverage:** C36. **Specification wave:** W5. **Registered public-ID kind:** `FCA2`. **Typed context owner:** yes.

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
| `source_authority_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `limit_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `agreement_version_id` | `uuid` | R | `commercial.agreement_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `responsible_party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.credit_authorities; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_73df529f636c90e0d2_ck` — primary key: id
- `p_14e47d82af68f8ce9e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c56800b13c75e05b53_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5a2330e2c589d3acb0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6b8ef3caa96904f1a8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_577ed280808d3faa15_ck` — guard: Credit authority/assistance decision/available grant money/actual benefit allocation are distinct. Benefit is supported by either exact credit or assistance basis and applies once to the same-currency responsibility portion. No approval automatically proves money realised.
- `p_ccca058ceb0a9e1b8c_ck` — check: reference_kind_key = 'funding.credit_authorities'
- `p_8718b1b543dc6857d4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_197ff1a673bbaa3584_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_48ed99b61dd43009eb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1b90eab405691aab69_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9fd7799ec215b8ef1_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87aef850417157fb87_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7223a436c72e65df36_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e5f9ac9c29b9478f8f_ck` — check: source_authority_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ded6ac118edd408cb_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1ce8b577b979d6816d_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_548665d9fdd94d9e7e_ck` — check: limit_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_eb9cd77e05ab68aff4_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c9eff4694a24833d5_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_1c9c456250c961e5da_ck` — check: accepted_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_68c2ec7cd7eebeba96_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c5a85451258884ff40_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0944029ae667d6cc47_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ceb1aa7d9410e08084_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e1dd052773c5cd64bb_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ee1b8df0c10104376_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5a03c4c607959fd5e8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d10581bf0170e24e07_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c151b83aac99c1c187_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a711bf0b80f989453b_fk` | `data_space_id`, `agreement_version_id` | [commercial.agreement_versions](01-foundation.md#commercial-agreement_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_33dc235fa54e53a1b4_fk` | `data_space_id`, `responsible_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_41596bcc040e722899_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_90cba0baacacc6fd37_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c4d049b6c721ba8621_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3ca311738c72cfe67a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f49ef1d840cb069d65_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e59ed45717bcfad82d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e4e13fc5c7596ab24f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b999f2ff89e454cf79_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_754f90ee187c5ecf03_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ff61db81d3da1c9d20_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c9622ec507c257afc3_ix` | `data_space_id`, `agreement_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: agreement_version_id |
| `p_8b71465a14635ab2a9_ix` | `data_space_id`, `responsible_party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: responsible_party_id |
| `p_0d5b55e8279d1ceeb0_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_452d96c985fc5732e0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-assistance_requests"></a>

## `funding.assistance_requests`

One assistance application for a stated person/purpose

**Ownership:** business. **Coverage:** C36. **Specification wave:** W5. **Registered public-ID kind:** `FAR1`. **Typed context owner:** yes.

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
| `assistance_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `supplied_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.assistance_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_53b1b4a79807d3219c_ck` — primary key: id
- `p_a604c99c7c6dcdb666_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_cf0884e53d3715d609_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bac182492612e34488_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_e498d5f02bc2c67c73_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_001dd32592403c1ff9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8af9aabca0e33f8c01_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b97b506cc382c290bf_ck` — guard: Credit authority/assistance decision/available grant money/actual benefit allocation are distinct. Benefit is supported by either exact credit or assistance basis and applies once to the same-currency responsibility portion. No approval automatically proves money realised.
- `p_5a3ea429ce385e727a_ck` — check: reference_kind_key = 'funding.assistance_requests'
- `p_c147620fd123e110e6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2adee66c6205c91ad2_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_7de74938cd25fd5a21_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d5583c4684e88f96e8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ed1785b05ac7d210f9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5261de583f7d08fa1_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8f18e20f171e02baed_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2033f8e94776fd8408_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d965fb8d566351d3a7_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ac9bf05ba3cde0d963_ck` — check: assistance_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0578df017e62caf73c_ck` — check: requested_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_e7913848425651b21d_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c1807a0a95055f65e_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_bab0603e3f327f11a7_ck` — check: supplied_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b9066c84df2b7169c_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9c4ee3cd7239f6707_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec321a2112b91b22b4_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_28860379a6c4bd5bff_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5db8f1713415032e3a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88e821992e89e6fa68_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_13d9c85e0f74f80f11_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5f08a0eb22ab68b81c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_011d86f49b2bde4a5f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_360e48290ecbd9bc41_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3a1208b6b5dbc6e570_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_974f27143c740639ad_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0500f5a93c32bc1ad_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ca0803024f47dea451_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c7c1cc85eaf83aeff4_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3eea9ca3e140916363_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ac315c88b2ff0c75bf_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_345f09a0ec1358d737_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a7d681165bedbcbb3f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_32787f6a36b0cc6b05_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a329b870166738a8d5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c074c3ed838fb724d7_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ef3de0735c6f2fca03_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_88f6aea545c461e47c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2ad5365ecd7319cb22_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e578dad24817863dc9_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_6f6f72cd962eaf5c0f_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_3d7e669c52bd76e8f4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_5785531a90839dd670_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-assistance_decisions"></a>

## `funding.assistance_decisions`

One recorded sanction/refusal/revision

**Ownership:** business. **Coverage:** C36. **Specification wave:** W5. **Registered public-ID kind:** `FAD`. **Typed context owner:** yes.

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
| `decided_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `approved_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `conditions_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_id` | `uuid` | R | `funding.assistance_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.assistance_decisions; immutable. |
| `decision_kind_version_id` | `uuid` | R | Pinned code family funding_assistance_decisions_decision_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b451b38efcd864fc8d_ck` — primary key: id
- `p_ed0ee48b365374ab09_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_807d2f686f26814c91_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_55acc51aa07838f18b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4bd8dea425c19e80a3_ck` — guard: CODE: decision_kind belongs to funding_assistance_decisions_decision_kind at decision_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c3defe9b50f3a439f0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_779395d3a786e31812_ck` — guard: Credit authority/assistance decision/available grant money/actual benefit allocation are distinct. Benefit is supported by either exact credit or assistance basis and applies once to the same-currency responsibility portion. No approval automatically proves money realised.
- `p_928f1ddd9d49a812fa_ck` — check: reference_kind_key = 'funding.assistance_decisions'
- `p_8188870c14fe763ef6_ck` — guard: Code decision_kind and decision_kind_version_id either both null or same published family funding_assistance_decisions_decision_kind; no caller-controlled family.
- `p_b50c8bc1b3d518134c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9b0834c234318b7f28_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_64d682113f131d5652_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4300622e644a5a76f6_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f2dec4616506f38850_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_00ab6ac69c48efc50e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58bfb2b5f9c5af4a80_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e2f0de27afade835f2_ck` — check: decided_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7a53a105b6ac76d6d1_ck` — check: decision_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_95b287e2f30e9d954b_ck` — check: approved_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_f926b1d6d19a17814b_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40f06e9a87ae0f0db9_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_628ed877a833c11059_ck` — check: conditions_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d7a62ecd1bbed0fbf9_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f410c55e398fb0e27f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3664c00586df286715_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d4598cce24a7f45b20_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_099d6d150e0263c6b7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_624c77e3c31f9f9530_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_45ef90a8dcb73ad6fe_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4eee59f5fb8bf2bfa0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_445e9968576dc8025d_fk` | `data_space_id`, `request_id` | [funding.assistance_requests](08-funding.md#funding-assistance_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7dbb600936c120c994_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_86f4f09d15e0177f3b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_db4f07db516c812ab2_fk` | `decision_kind_version_id`, `decision_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c350f8d0c205210cb9_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0e0416128949b59a65_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_344d6228b6b5c71332_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e60808e972594398a7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8979ffd62fad6e71f8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ed622361018d56451c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_69f4a1ec842fd671e4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ba3ebc95b2079bc723_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_5b437dba2c9f985e0c_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_17ae75303d90daf25c_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_19d087c80811c9c268_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-benefit_applications"></a>

## `funding.benefit_applications`

One actual assistance/credit benefit applied to a bill portion

**Ownership:** business. **Coverage:** C36. **Specification wave:** W5. **Registered public-ID kind:** `FBA1`. **Typed context owner:** yes.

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
| `applied_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `application_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assistance_decision_id` | `uuid` | O | `funding.assistance_decisions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `credit_authority_id` | `uuid` | O | `funding.credit_authorities`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `responsibility_id` | `uuid` | R | `finance.responsibility_portions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.benefit_applications; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e8a4ecf235e8d92c8a_ck` — primary key: id
- `p_a9883c777e62de6ba6_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9aef0b86b094051f6f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_678b51b1fb844a1ddd_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_262821664c5477b8d9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b8bc8775f2f9852330_ck` — guard: Credit authority/assistance decision/available grant money/actual benefit allocation are distinct. Benefit is supported by either exact credit or assistance basis and applies once to the same-currency responsibility portion. No approval automatically proves money realised.
- `p_0290c084e8a26517cf_ck` — guard: Exactly one assistance_decision_id or credit_authority_id as basis; both must not ambiguously authorise one application.
- `p_37cad91faf564ebcbf_ck` — check: reference_kind_key = 'funding.benefit_applications'
- `p_f3fc8fa304363d1fe4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_62a0fdd2b3edba20ef_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_725f725e35639ffb5f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7ec7b286bee8703c38_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e6fb6578f42cad0a8_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f4836b1716ca1a680e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f46c3160c36456abd_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e01b837939d3fcd3d9_ck` — check: applied_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c225d612abfa7d39b9_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_960966280d75757538_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_93fe8eee7de4c0a1de_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_65a2144389736d25ff_ck` — check: application_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b48e08c50a1bb8d80_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c366f86a91e37d01c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_fdbd144010f8f4a331_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_82b44f4f8a0462eb51_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dad0ad0597a9993a97_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d3c1ce6d0fb3c6c35b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7bc9e3ef7ca41c4951_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_815e058d7502dc2616_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2334b0276ac13eb1bd_fk` | `data_space_id`, `assistance_decision_id` | [funding.assistance_decisions](08-funding.md#funding-assistance_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2d6f22b0568bdbcfd2_fk` | `data_space_id`, `credit_authority_id` | [funding.credit_authorities](08-funding.md#funding-credit_authorities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6ededcff94c4df61c4_fk` | `data_space_id`, `responsibility_id` | [finance.responsibility_portions](07-finance.md#finance-responsibility_portions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_825474be5f7be7adf3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_964013bb60f8f79a97_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c4611ebae37af967d6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b026928cc5c9221684_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a9ad7ad9c55f4e011d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_94ed64ebdea0d74f95_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9a69bc02e76fcdb0e9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_46fa22ffe2292a216c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5330d0ea26283b0d31_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_66ac0c09cd510d0fce_ix` | `data_space_id`, `assistance_decision_id`, `id` | false | assistance_decision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: assistance_decision_id |
| `p_9081f0142eb67564b8_ix` | `data_space_id`, `credit_authority_id`, `id` | false | credit_authority_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: credit_authority_id |
| `p_9e242b7bb05d70db34_ix` | `data_space_id`, `responsibility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: responsibility_id |
| `p_ef6d72885c43711562_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-fund_movements"></a>

## `funding.fund_movements`

One source-described donation/grant availability/release movement

**Ownership:** business. **Coverage:** C36. **Specification wave:** W5. **Registered public-ID kind:** `FFM`. **Typed context owner:** yes.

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
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `restriction_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `fund_source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.fund_movements; immutable. |
| `movement_kind_version_id` | `uuid` | R | Pinned code family funding_fund_movements_movement_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a7ef25bb826821f424_ck` — primary key: id
- `p_be8fc08c505c8a352f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d9db8dcf813a692e42_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bf2abb298548116fa5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_040d309631d33406ad_ck` — guard: CODE: movement_kind belongs to funding_fund_movements_movement_kind at movement_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cf35637aa2f88b4d13_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8f4dc379c14e512545_ck` — guard: Credit authority/assistance decision/available grant money/actual benefit allocation are distinct. Benefit is supported by either exact credit or assistance basis and applies once to the same-currency responsibility portion. No approval automatically proves money realised.
- `p_12ca35504e9005cd5c_ck` — check: reference_kind_key = 'funding.fund_movements'
- `p_418a80d2d99e65c5ab_ck` — guard: Code movement_kind and movement_kind_version_id either both null or same published family funding_fund_movements_movement_kind; no caller-controlled family.
- `p_1bb3e53e7f6c1e46e0_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_21d205f07ae52dad28_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bbb85251436a1cb71f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8002f688bd96617dfc_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9ee299a73e29c45d2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_37e79fe5a4376ac83e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dac607ef83e175b0e8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0de15035241a16bc88_ck` — check: movement_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a4fff62a911a2385fe_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_68b8533f5cba390a92_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_6617213e396dc6b93a_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_150e1022568ce8324c_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_d39ff8002fedf5ff27_ck` — check: restriction_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bcafc5d48e7587c768_ck` — check: fund_source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8d942d32b3c1eee6b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d0555aec39f1cec47_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e3c509a6fc5102ee6f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d066e992244584765_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_33b825014ed7d17e4c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_28e069ad7a720d4257_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c0fb24e19f0edb8773_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_092987a6e020b369d4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_80b639bf2059a0556a_fk` | `data_space_id`, `source_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_becf40b804689a1017_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b2a020dc08235b12f6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c4d3ecd0f242181c44_fk` | `movement_kind_version_id`, `movement_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b16e0accd44db03923_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_7c95656d14803fcf11_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3df00a0eebfe72ddb6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8d460607b2e2ab4363_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_137e924e841b9bf273_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_588a158f69fc1356a3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7b0764edd592c74099_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c58420b41a596859ed_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_839978734edd24adee_ix` | `data_space_id`, `source_party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: source_party_id |
| `p_890fe1ec0a4a9be507_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_251d02d67e3224ec0a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-authorisation_clarifications"></a>

## `funding.authorisation_clarifications`

One source query or customer-information request during authorisation work

**Ownership:** business. **Coverage:** C34. **Specification wave:** W5. **Registered public-ID kind:** `FAC3`. **Typed context owner:** yes.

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
| `source_query_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `question_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `responded_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `case_id` | `uuid` | R | `funding.authorisation_cases`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.authorisation_clarifications; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c890d38706a7fa6f92_ck` — primary key: id
- `p_f5a4657379596d90b5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7a1554900bf3f8693b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5b7e62ed8b637a7416_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3235e10f21d8a2432e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f630a12723288e24e7_ck` — guard: In-house authorisation work may create outcome, outside outcome need not have case/request. Limits refer to exact outcome/payer/period/item/package and remaining units/amount. Lock applicable limit for reservation/use/reversal so net cannot exceed approved scope. One number may cover multiple items.
- `p_a0a7bad4893833b8e6_ck` — check: reference_kind_key = 'funding.authorisation_clarifications'
- `p_cd7835699adff5a4fe_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b87ebbcbfacfc238a3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_61104381571da1522c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5bfc80c4b2cca7711c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_329ce11aad898aa89b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2cff141e6be0b799c7_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a0d1fd3a7e6a3d02bf_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_474c91d1348a594917_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_31997d3a943836708b_ck` — check: source_query_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d1d5606392be925df_ck` — check: question_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ae38b752c0d8bbcfb_ck` — check: responded_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8ab985b1cffd6acc09_ck` — check: response_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad6aa53b57852f0d29_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac7cab64f7373cd5a7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5c81ce73a9b75a1a69_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4c9794fd9334902a4a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8aaceb3681bcd6042d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2149a39198d4541bde_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ac33cefb5625492c7d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_828cc663d10106cb42_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8906f3d0ccbdefff28_fk` | `data_space_id`, `case_id` | [funding.authorisation_cases](08-funding.md#funding-authorisation_cases) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f89865b5b93a088320_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_62881e530ff87acd38_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_27c9125714a62b3ca2_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_914a3d847d06f037b2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f3a9be3cfba851651a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2176a71c9d5f2a44d9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0b4be9d9cda0277495_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7ebba950c4c4480d1d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f5fc76ffa765a387f7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ef52bd815b93288f68_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_add6059e406dfb26d6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_54ae74ce9a8ce679a0_ix` | `data_space_id`, `case_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: case_id |
| `p_10274683343f23c177_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_c35e0cf9933ec61e4a_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_9ca3a1adfdf0aaa81b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-policy_versions"></a>

## `funding.policy_versions`

One sourced insurance policy/contract revision shared by its separately identified covered members

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FPV3`. **Typed context owner:** yes.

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
| `policy_number` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `policyholder_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issuer_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `plan_version_id` | `uuid` | R | `funding.plan_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `policyholder_party_id` | `uuid` | O | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.policy_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ec60a5364954bd4bcd_ck` — primary key: id
- `p_f65ae318c934311b87_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d0bfb5298866f1faf7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7ed535006a33f33dcd_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4e775ccf78e6b36d6e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_69ee3721c45e043efe_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_0cece5e3a4d143d3cf_ck` — check: reference_kind_key = 'funding.policy_versions'
- `p_e9123a5800f6b6d3a5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_cefac1c85c67d64aaa_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_45c5dea41210a952a6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4c36350187d07c5456_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1118fc99269a9dd4f4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41c975be34599ef0b6_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30db9743168c318108_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_602d9349cf329773ca_ck` — check: policy_number is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_640fe4a98a1adc17ce_ck` — check: policyholder_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_08e7fd69ff7dad04c8_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aef2a7682191a54cdf_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_54b67769efbd9071c7_ck` — check: issuer_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c4d94997fb7701fac3_ck` — check: revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4df09521237614b381_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7466f1453373577ae5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef59ef33afd20caf10_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9b7cbabb86fbf44a96_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1926f3063eb8f7cf3f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e03e487caf9bfb2186_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d23b4982fa4fe035ae_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_024eb8f3036ffe6ed6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2a0547a322e0868664_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ed5d2c771de694000f_fk` | `data_space_id`, `plan_version_id` | [funding.plan_versions](08-funding.md#funding-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_02372b0c5c0efaa79e_fk` | `data_space_id`, `policyholder_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fe38bee04bc21ce541_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_21522419d2f469238e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a8e089db7fc12618b8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_434598c4ed24e440cc_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4adae060ce2bba0410_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_86c980ddf12b77fb65_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_bde8aa8478a3362787_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a073ae0d9628c342d6_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9745faae894a885ccf_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a37312b9b4342c25ae_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a5bccbdee6f78c5206_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_0ff82e06c13f31e8b7_ix` | `data_space_id`, `policyholder_party_id`, `id` | false | policyholder_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: policyholder_party_id |
| `p_bd07eccf96c7a15265_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_dae018014293a77099_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-policy_memberships"></a>

## `funding.policy_memberships`

One evidenced member/beneficiary association and effective coverage scope in a policy version

**Ownership:** business. **Coverage:** C32. **Specification wave:** W5. **Registered public-ID kind:** `FPM`. **Typed context owner:** yes.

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
| `source_member_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `beneficiary_name_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `relation_to_policyholder` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `member_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `member_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_benefit_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `policy_version_id` | `uuid` | R | `funding.policy_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | O | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.policy_memberships; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_636fda4a0c8aa33054_ck` — primary key: id
- `p_1677ab249b3347012f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e05340306b4bc9721b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d5fd17c291f7b0f64a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_faab7bf53150a2e102_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_73422e97a336be766b_ck` — guard: Payer alias is scoped to account/source/system/effective period; plan/policy/member/beneficiary roles remain distinct. Coverage coordination must be supported for same patient and applicable period; no universal priority inferred from label.
- `p_76e0010639d1e00ab7_ck` — check: reference_kind_key = 'funding.policy_memberships'
- `p_0f94901dac93a0b5a9_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1ed209cc4b21a8cd3f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1ede1b4b56b0c736a4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5e4afdc56a655164de_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f36f84f1ad02a7483_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_af7bec2d0e2413746b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30d8b05e27756d6ff7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_053dabf115b5248a23_ck` — check: source_member_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_df048520839b163113_ck` — check: beneficiary_name_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac3cdccc0ba856eda8_ck` — check: relation_to_policyholder is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c40cd8105cd298e72b_ck` — check: member_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc05ee8f51222bb090_ck` — check: member_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5119db341f7ee34ce8_ck` — check: source_benefit_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_15581453a9667f94a8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d903a194580c3dfcb_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7afb4d92a825144d64_ck` — check: If both known, member_until > member_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a099308293773b037a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d7c450e4f921e21a59_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5b4420f3f076ff178d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3e1cfe9df910eab0fc_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e33dbd74b8c06b9442_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_28b8399abcf2999c97_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a36ef1455999f8ced_fk` | `data_space_id`, `policy_version_id` | [funding.policy_versions](08-funding.md#funding-policy_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d877767a4533532181_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d456a7194b10c4b0a9_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f78364c942da3e94d3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d3292eb1ac3de96d1f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3fc69f1357c1b39f07_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fccd87ca7ae76047bc_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3e68a9764ec2608348_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_de5defb4dd1d36dc12_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5e76946c61b6177561_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_990eab4dbcc4c53c25_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ce1945cbabba00e9d2_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_32c696c17baf8def49_ix` | `data_space_id`, `policy_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: policy_version_id |
| `p_328c1c68b4f41554de_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_51064f4c07c5356b87_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_e0b775b7c24c548abd_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="funding-verification_scope_items"></a>

## `funding.verification_scope_items`

One explicit supported applicability scope for an accepted eligibility verification, not a text-derived wildcard

**Ownership:** business. **Coverage:** C33. **Specification wave:** W5. **Registered public-ID kind:** `FVSI`. **Typed context owner:** yes.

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
| `scope_kind_code` | `text` | R | Coverage-wide/site/service/item scope must be explicitly accepted, not inferred from missing dimensions. |
| `scope_basis` | `text` | R | Source evidence and accepted reason this verification can be reused for this scope. |
| `verification_id` | `uuid` | R | `funding.eligibility_verifications`; Concrete same-business relationship; source uncertainty retained when optional. |
| `site_id` | `uuid` | C | `organisation.sites`; Concrete same-business relationship; source uncertainty retained when optional. |
| `service_offer_id` | `uuid` | C | `organisation.service_offers`; Concrete same-business relationship; source uncertainty retained when optional. |
| `order_item_id` | `uuid` | C | `clinical.order_items`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals funding.verification_scope_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `scope_kind_code_version_id` | `uuid` | R | Pinned code family funding_verification_scope_items_scope_kind_code; code and version either both present or both null. |

### Constraints and transactional guards

- `p_322c9cd4c54b552df0_ck` — primary key: id
- `p_6c9d7a33ef7f4b9854_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_df97dd09094a50a8c7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8010404526056cc212_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f5d950f43571309d52_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_16da49b1ab1526aeaf_ck` — guard: CODE: scope_kind_code belongs to funding_verification_scope_items_scope_kind_code at scope_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fa0ac49fe35672c6b3_ck` — guard: Coverage activity assertion differs from verification. Verification window is exact nonempty supported service scope with actual verifier/automation provenance; expiry requires a new check, not overwrite. Reuse requires matching covered person/payer/service/site/date scope.
- `p_9da67cb8a53786a85f_ck` — guard: scope_kind_code determines required dimensions: site requires site_id; service requires service_offer_id with its site scope; item requires order_item_id; coverage-wide requires explicit accepted source evidence. Null is not wildcard. All dimensions belong to the same covered patient/verification business.
- `p_68f96420f90c0fb902_ck` — check: reference_kind_key = 'funding.verification_scope_items'
- `p_b815aa199d913640b3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b7aa36d22a67047b53_ck` — guard: Code scope_kind_code and scope_kind_code_version_id either both null or same published family funding_verification_scope_items_scope_kind_code; no caller-controlled family.
- `p_db8f8aad90306e0a1c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0d85bffefcdbcb937e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1f943c20458fa0cccc_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e4c6dcef1ae523fab_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89e3e3b159de3a5f9d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6fe34d43f5df52dd70_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_126cd824d6dd701ffc_ck` — check: scope_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_49910cebac024a51e1_ck` — check: scope_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b5ecd4ca26dd951c8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b66c558066ea934397_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9c800fe88151588607_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0e4b2fe5c9190fda6a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_09f6e9c57510ee49e0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_042f92f2ab67dda141_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_20bea4d6d70dd2e0a1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_00c38655dbc326f588_fk` | `data_space_id`, `verification_id` | [funding.eligibility_verifications](08-funding.md#funding-eligibility_verifications) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ccbc4546f0980a2b5a_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fccd8341b01f6c52ef_fk` | `data_space_id`, `service_offer_id` | [organisation.service_offers](01-foundation.md#organisation-service_offers) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f6d02710011ec50e8a_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_db49b5e9564c2d03e3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6261e7d82477fe433f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0cf23f0ec83b540b0a_fk` | `scope_kind_code_version_id`, `scope_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_793c032265e5cf29f9_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b983305baeaa4cfadf_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e19ff6ef51f8d90ae6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_cfb6a5c59e6ef5b5f0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a12d4ae3c3122bd1c7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_527bb291875f09a010_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_425abf58e8391cadd3_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ed449077954264cb37_ix` | `data_space_id`, `verification_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: verification_id |
| `p_40886aa4863375ab99_ix` | `data_space_id`, `site_id`, `id` | false | site_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_be4a567b5cf37d1a1f_ix` | `data_space_id`, `service_offer_id`, `id` | false | service_offer_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_offer_id |
| `p_c5a58848e8978380f1_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_f290785e9766be0aeb_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
