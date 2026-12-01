# Connected Support — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [coordination.referral_requests](#coordination-referral_requests) — One source care recommendation/request to a named destination
- [coordination.referral_responses](#coordination-referral_responses) — One receiving acceptance, decline or clarification
- [coordination.transfer_packets](#coordination-transfer_packets) — One exact selected set of evidence for onward care
- [coordination.transfer_packet_items](#coordination-transfer_packet_items) — One exact version/portion in a transfer packet
- [coordination.receiving_events](#coordination-receiving_events) — One recorded arrival/receipt/accepted responsibility at destination
- [coordination.transport_trips](#coordination-transport_trips) — One requested/accepted/actual patient or material transport
- [community.service_requests](#community-service_requests) — One requested/accepted home/community care service
- [community.care_assignments](#community-care_assignments) — One accepted professional responsibility period for a request
- [community.field_occurrences](#community-field_occurrences) — One scheduled/actual home-care service occurrence
- [community.rental_periods](#community-rental_periods) — One effective equipment rental and custody/return scope
- [workforce.positions](#workforce-positions) — One approved/open staffing requirement
- [workforce.applications](#workforce-applications) — One candidate application to a position
- [workforce.offers](#workforce-offers) — One exact employment/consultancy offer revision and acceptance
- [workforce.roster_entries](#workforce-roster_entries) — One planned duty/cover interval
- [workforce.attendance_events](#workforce-attendance_events) — One actual reported/confirmed attendance or correction
- [workforce.leave_decisions](#workforce-leave_decisions) — One leave request/decision scope
- [workforce.training_records](#workforce-training_records) — One enrolment/completion or observed competence evidence
- [workforce.pay_input_versions](#workforce-pay_input_versions) — One approved period-specific pay input revision
- [workforce.pay_settlements](#workforce-pay_settlements) — One pay instruction and linked confirmed money evidence
- [workforce.exit_cases](#workforce-exit_cases) — One exit/transfer checklist and accountable unresolved actions
- [support.service_requests](#support-service_requests) — One accepted nonclinical service need and completion context
- [support.utility_events](#support-utility_events) — One outage, work or restoration observation
- [support.cleaning_events](#support-cleaning_events) — One planned/actual cleaning action and recorded check
- [support.linen_movements](#support-linen_movements) — One counted linen custody movement
- [support.diet_instructions](#support-diet_instructions) — One dated source instruction/allergy-linked diet context
- [support.meal_fulfilments](#support-meal_fulfilments) — One requested/supplied/returned meal portion
- [support.waste_movements](#support-waste_movements) — One classified waste collection/handover portion
- [support.waste_disposal_evidence](#support-waste_disposal_evidence) — One received transport/treatment/disposal record version
- [support.incidents](#support-incidents) — One reported safety/operational incident context
- [support.grievances](#support-grievances) — One complainant request/complaint and promised response
- [support.investigations](#support-investigations) — One scoped review of incident/complaint evidence
- [support.improvement_actions](#support-improvement_actions) — One agreed action and separately reviewed outcome

<a id="coordination-referral_requests"></a>

## `coordination.referral_requests`

One source care recommendation/request to a named destination

**Ownership:** business. **Coverage:** C37. **Specification wave:** W6. **Registered public-ID kind:** `CRR`. **Typed context owner:** yes.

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
| `purpose_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `destination_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.referral_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7adc08edb20b6eab92_ck` — primary key: id
- `p_acdd3dd12ccabddeb5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_38d8f104d0dda4a83d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_50fc15066b0e31cf77_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_58f3d701d9ea7a94cf_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2ad7d4d8d01882e13a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8ec2aa65ea344d2c86_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5bba436978315b03b6_ck` — guard: Request/acceptance/packet/receipt/actual arrival and reviewed evidence are different. Exact recipient/version/purpose sharing basis required; independent receiving business uses its own local subject association and does not inherit sender authority.
- `p_c2bc9146acc9fcfb70_ck` — check: reference_kind_key = 'coordination.referral_requests'
- `p_0138029e0a7341217a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bf962d9a8bdea0b706_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_e7b252488c6816460a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a9d92039d76d3f57de_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_97e904fd942d6c9e50_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb9b5d7da5592fa775_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ddfb5eafec718bcc1_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d01ffd1b32242ccb44_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aac74549f72c85ca93_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cf728c96e981ac65e6_ck` — check: purpose_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e7755b47b86891c904_ck` — check: destination_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69aec62f10fff81e8b_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0934144bc4ccddee97_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0380c87c47e75570c3_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f74edb5177b94e9a09_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d03c62f6580b7b2f39_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b52886b1de7f8a8287_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a322c7ead621cecbb3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7a237f4d17eae75d58_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4a55c14ae945e68912_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d5c0f5bfa3051401d6_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d2564eb5b7149add82_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bae8a916c63af9b82b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ab8b768c0a42db5e11_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_931bdf7b646e9fedbb_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8cf3da45469e239b41_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_36e903b7e200b13296_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_723492f67bfa863334_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_adc2ef94404396f3bc_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f4375ea801127efd1d_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d46e2f179df8e36a29_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_270f800bcde6069857_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_40d863a975c2f192da_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_883c456921c2a36faa_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_29ed26260f8bac328b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d8a2b47226294ca754_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_89801888e213f8950c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_aabbf7f85ee4a2a41c_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_d6069640e3d30d7bc5_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_8c124249e7ea8f28a7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_3af87dc0094ccfd376_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-referral_responses"></a>

## `coordination.referral_responses`

One receiving acceptance, decline or clarification

**Ownership:** business. **Coverage:** C37. **Specification wave:** W6. **Registered public-ID kind:** `CRR1`. **Typed context owner:** yes.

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
| `responded_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `receiving_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `referral_id` | `uuid` | R | `coordination.referral_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `receiving_party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.referral_responses; immutable. |
| `response_kind_version_id` | `uuid` | R | Pinned code family coordination_referral_responses_response_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_63adf4bf4377daa01a_ck` — primary key: id
- `p_6a959db60898e06523_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_cd566b73b90257c0a7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_02a6a886107a475c6d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_17ffacda42c2e3b794_ck` — guard: CODE: response_kind belongs to coordination_referral_responses_response_kind at response_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cfed5ad6f33dc0075a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0dd49ed1b0bc4c29f8_ck` — guard: Request/acceptance/packet/receipt/actual arrival and reviewed evidence are different. Exact recipient/version/purpose sharing basis required; independent receiving business uses its own local subject association and does not inherit sender authority.
- `p_f87bd832ab1eff9ca9_ck` — check: reference_kind_key = 'coordination.referral_responses'
- `p_28ee52107b96557f14_ck` — guard: Code response_kind and response_kind_version_id either both null or same published family coordination_referral_responses_response_kind; no caller-controlled family.
- `p_f8f2a1f42442baafb7_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d161ccb15ad582d95d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c114f67032d4a9432b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8f7fb016b0aaafc54d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_923e0802b48f190059_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d469baeadade1494c9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89ca6c88763ef43a21_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_709da1ae7deafbc6d9_ck` — check: responded_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7be76a084343d488e8_ck` — check: response_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f2d8be7f225a20062e_ck` — check: accepted_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6254a89f444450e7d2_ck` — check: receiving_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_025608bb6bcd7d02fe_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bf51e4bea9810a58c9_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d32c29a4bdb3cc91ab_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3e3a045a4ccd63b96d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_45b13e14a1f4719bec_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_be0b4a68692ffb4cdf_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bc64b804b6d789ec6e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_18cddb0aecaf517227_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c736500cc3e9240cfd_fk` | `data_space_id`, `referral_id` | [coordination.referral_requests](09-connected-support.md#coordination-referral_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_911d1678189f76af92_fk` | `data_space_id`, `receiving_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d59a7dc63365cb7539_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5e78fd4ace2e0e4880_fk` | `response_kind_version_id`, `response_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2c23dec854ba513080_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_849e0ba025587f6a15_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4be92f7bae9eabc037_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_711f5fed9df70e473b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_69d609a9aaed889ff9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_878512e41bd951d524_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a64970e53f7de24edb_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ae9f8170462195eacb_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1e7643f6e839043f80_ix` | `data_space_id`, `referral_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: referral_id |
| `p_a9a0f95dcafabb17b2_ix` | `data_space_id`, `receiving_party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: receiving_party_id |
| `p_e1c8b85d0c63b00a5a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-transfer_packets"></a>

## `coordination.transfer_packets`

One exact selected set of evidence for onward care

**Ownership:** business. **Coverage:** C37. **Specification wave:** W6. **Registered public-ID kind:** `CTP1`. **Typed context owner:** yes.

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
| `packet_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prepared_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `sharing_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `referral_id` | `uuid` | R | `coordination.referral_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `disclosure_request_id` | `uuid` | O | `records.disclosure_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.transfer_packets; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d1d089d6dfc9c606c7_ck` — primary key: id
- `p_364d8716c51e767983_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9a566c16e9d5d3aa96_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_212bcf652ed73a89d7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f894da16ccadf19a03_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_769ce69d0b32f77e9c_ck` — guard: Request/acceptance/packet/receipt/actual arrival and reviewed evidence are different. Exact recipient/version/purpose sharing basis required; independent receiving business uses its own local subject association and does not inherit sender authority.
- `p_eb1a447bdba9165663_ck` — check: reference_kind_key = 'coordination.transfer_packets'
- `p_511ab30a60081d249b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e773088476e613e47e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d3cd3a8bf6f1b3ea10_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9538807b833199bb95_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_317e0235f393869555_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74e93201f9f0d0175a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9e7aafc4182cd0a2f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_18de5b19dd7fd1b9de_ck` — check: packet_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_98344b802ffd86a493_ck` — check: prepared_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d78b778b4690b63c0d_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1c4ac0e369440f01bb_ck` — check: sharing_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97891672d6b603a5ed_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ec591002839aa4612_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b42b34c9f5ee0a90f8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_02fb3327bc9cb02df6_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_59945775dd2ba0116e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c2b0c4160ceb0ebc71_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_790733b82801f05b9e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_69ac09b91c1d195557_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1488ed432f99979ac1_fk` | `data_space_id`, `referral_id` | [coordination.referral_requests](09-connected-support.md#coordination-referral_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_62f3c976e7d1c65069_fk` | `data_space_id`, `disclosure_request_id` | [records.disclosure_requests](10-platform.md#records-disclosure_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8bd0ad967def903aae_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eeeed742a73dd11fc1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9c5b50b20f5e7370dd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_53443465753b6807ff_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1e15b03c0dd8164e11_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9f66daf3abf0a50106_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e0e1245234558fdb3c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a81f846f487e631c10_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_99aebc05b4e9e35365_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_bdf13d2aa1c1a5100c_ix` | `data_space_id`, `referral_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: referral_id |
| `p_0ff557b6100a694333_ix` | `data_space_id`, `disclosure_request_id`, `id` | false | disclosure_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: disclosure_request_id |
| `p_4fcbe5b4ad618226e1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-transfer_packet_items"></a>

## `coordination.transfer_packet_items`

One exact version/portion in a transfer packet

**Ownership:** business. **Coverage:** C37. **Specification wave:** W6. **Registered public-ID kind:** `CTPI`. **Typed context owner:** yes.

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
| `selected_portion` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `selection_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `packet_id` | `uuid` | R | `coordination.transfer_packets`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.transfer_packet_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_ac2167d270e8ca3e61_ck` — primary key: id
- `p_db64144634b6802165_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_61107b111f299052e7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b469acb1e063ed12ef_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7b8f9abb23e5001e1d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c08f881ff192d6d29c_ck` — guard: Request/acceptance/packet/receipt/actual arrival and reviewed evidence are different. Exact recipient/version/purpose sharing basis required; independent receiving business uses its own local subject association and does not inherit sender authority.
- `p_8b2db699205f43a894_ck` — check: reference_kind_key = 'coordination.transfer_packet_items'
- `p_672baee4990bae10e4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7ac462d2035094bcbc_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1dff755dbdfd70bba8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9d21003f76f0447bdb_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40f919c3f581997515_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7badded0aabf92e464_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d203e7ef860fb68056_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e5989f590fcb09f811_ck` — check: selected_portion is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e91f1ec885860972a_ck` — check: selection_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd402d38d256b51229_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_56ae9b65bd96a614b3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d233c35ca09884f5f0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a21356ba8b9f25c1a7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_96941aea925a2a892c_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e03dcf0155db4ff37a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_25e7c41d5bbf91301e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d82cc9c59cf1d8756a_fk` | `data_space_id`, `packet_id` | [coordination.transfer_packets](09-connected-support.md#coordination-transfer_packets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7891836fa83665538f_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_002037532b7b26160a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f34a064be4885d05ca_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d49a28ba6a6aa1720e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9c5f0b49406ae1b24a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_17b1d1a1fcbb31d869_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_edb59a14aaf7612bea_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2eb8567d4f0ce23591_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3aed74e69a18c487bb_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_dcab057bcbe84c5b95_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4b83bbda7709db7b27_ix` | `data_space_id`, `packet_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: packet_id |
| `p_19a9644baccdf484ea_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_ffff16c9c3fdde8b66_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-receiving_events"></a>

## `coordination.receiving_events`

One recorded arrival/receipt/accepted responsibility at destination

**Ownership:** business. **Coverage:** C37. **Specification wave:** W6. **Registered public-ID kind:** `CRE`. **Typed context owner:** yes.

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
| `receiver_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_id` | `uuid` | R | `coordination.referral_responses`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.receiving_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family coordination_receiving_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e5fc9a5f4682ac36a2_ck` — primary key: id
- `p_950872d14edc4cd6be_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_61e5aeef01e4268f19_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f39c04518797e677cb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1acab4df6d55488757_ck` — guard: CODE: event_kind belongs to coordination_receiving_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_523ba3713621aeb551_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ab355efc95a7170a62_ck` — guard: Request/acceptance/packet/receipt/actual arrival and reviewed evidence are different. Exact recipient/version/purpose sharing basis required; independent receiving business uses its own local subject association and does not inherit sender authority.
- `p_8d6cac301497fed065_ck` — check: reference_kind_key = 'coordination.receiving_events'
- `p_d53f7c221995bcea4b_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family coordination_receiving_events_event_kind; no caller-controlled family.
- `p_67286ca1f8e33e2f49_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d90347b57589848b25_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_16822e9e677c95723d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5a7149eb8a303d792e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41fe41eb181cb84c7d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60f600eac1f5b22c59_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_410cd2958b810eb8bd_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e135707e96e6c12ef6_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_560abca1a3e1defad8_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fa3bb878167c19fe9d_ck` — check: receiver_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_016b7ffa16be6a1727_ck` — check: recorded_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74d740929cfc051e4a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f26896e8ffc2cdc74b_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e87a351d6704cce6a5_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4b2a7f9d9beb21f290_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_559642c59fa5fbe7e8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f8d32d0d740474a3e2_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c3e1f7ca14dee34b0a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4a4c3730f5095d3b81_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1534d0e52896251d92_fk` | `data_space_id`, `response_id` | [coordination.referral_responses](09-connected-support.md#coordination-referral_responses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c6e9f528b503875293_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8aea00cc5806e757c4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_96f97b85ab67eac8ab_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_36c61aa30730cfd4c4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a705ee42cb651b3d06_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_85e491410c09791125_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2e3915725455225d24_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c586c2e5f326400b86_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_56b89d663fd0e4f785_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f5629b7d24b3eeab94_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d198d08f4f2b8395ef_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_eeb4e3a461bbecfa3e_ix` | `data_space_id`, `response_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: response_id |
| `p_f6de34e9dd786056ed_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_373630eaad3a0918ca_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-transport_trips"></a>

## `coordination.transport_trips`

One requested/accepted/actual patient or material transport

**Ownership:** business. **Coverage:** C37. **Specification wave:** W6. **Registered public-ID kind:** `CTT`. **Typed context owner:** yes.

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
| `trip_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `departed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `arrived_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `origin_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `destination_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `crew_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `referral_id` | `uuid` | O | `coordination.referral_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `service_request_id` | `uuid` | O | `support.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.transport_trips; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_57cb78c692705f1b67_ck` — primary key: id
- `p_f19db0f25fc9e70357_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c6b1cb77e86fe08560_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_04673d5d206239822e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_11cdb76619dcce754f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5a92f28b18236b1065_ck` — guard: Request/acceptance/packet/receipt/actual arrival and reviewed evidence are different. Exact recipient/version/purpose sharing basis required; independent receiving business uses its own local subject association and does not inherit sender authority.
- `p_88dbda06876b1de144_ck` — check: reference_kind_key = 'coordination.transport_trips'
- `p_f93b0c3964cbf96c29_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d473c45c1cbb9027a3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9f1083a74f30585742_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8d2a34a4cff3ce40b1_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3296c26991213f92ad_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c31f1dc4584e829f34_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e1d52d41ae2990e7e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d0c7589a6c0c4afeb_ck` — check: trip_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e71db7821e7e08c4c_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d6f4ce6071d2c954b2_ck` — check: departed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1cce4cdeb39efba59e_ck` — check: arrived_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b143a1b6012a913776_ck` — check: origin_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3ab584f7eae32883c0_ck` — check: destination_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d947dfe76e2a4ec1d_ck` — check: crew_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_25eb82eb561712d681_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2023f088e4573bcc74_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8d8d76b094740cbc14_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0ebf73e0c525af965e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_95fc7882d05e2a7ee5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f6647225bc979a4374_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ca2fc6a0fd31766fe6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ce1b8cc998ac1c8d1c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6a6299d52524e57a64_fk` | `data_space_id`, `referral_id` | [coordination.referral_requests](09-connected-support.md#coordination-referral_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_163109457ecabc4163_fk` | `data_space_id`, `service_request_id` | [support.service_requests](09-connected-support.md#support-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4580c7110374474425_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9d8ef694b2594a307e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4fc89542d0ef1ae511_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4e6ed4bb9e2b0a0f06_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4cf38c974796929dc9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_79572ff2572ba5a8da_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8816819d133638e97b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b75df89cba3cd53972_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_eed405a47f0702d897_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_353edd584318074953_ix` | `data_space_id`, `referral_id`, `id` | false | referral_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: referral_id |
| `p_57b0303a492227f26a_ix` | `data_space_id`, `service_request_id`, `id` | false | service_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_request_id |
| `p_20d085b172a0c26e8d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="community-service_requests"></a>

## `community.service_requests`

One requested/accepted home/community care service

**Ownership:** business. **Coverage:** C38. **Specification wave:** W6. **Registered public-ID kind:** `CSR`. **Typed context owner:** yes.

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
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `home_location_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acceptance_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `agreement_version_id` | `uuid` | O | `commercial.agreement_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals community.service_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ea1174d8060512f0b2_ck` — primary key: id
- `p_40ed491b48c7c0e18e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f42b75980e35b21d01_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6e702f4f39dcb3bd35_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_323710dcc715e4420b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a1ac16513e372eaae0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2542037f2307a542d8_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5e3758180cdbaa6c4f_ck` — guard: Accepted request/assignment/field occurrence and actual work preserve interrupted/partial service. Rental unit/custody/price period is separate from actual care and settlement; follow-up responsibility accepted explicitly.
- `p_299b08d83abcf99c9c_ck` — check: reference_kind_key = 'community.service_requests'
- `p_89ca643e716d26d9c3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8ffd980616b1c9bcf8_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_5846b171bc0a3836da_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_447dff4c327926ac8f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d492406afe4af869b8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5e536b3de37fc93dfb_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b65be32ff3d2048a52_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7eaf07a0b4187846ab_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e1a9d7297d17262168_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bea6f41410a9b27fe0_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d8af72585d0de1ca51_ck` — check: service_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cec459741ea6aa1810_ck` — check: home_location_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ea41d695db4c9fda72_ck` — check: acceptance_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_141482ef8b8d5157a3_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_00e242ece076fa3973_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b2bb03f36d8289edbb_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67045b1cfa7a0fa0bf_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7b015fbb068fc6e0c5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa2c1b46c20925a6ea_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a53a643ae55162e35a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fa1f14f40aae5a7a87_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8442837febca67cf03_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_42b6b5b8a382d0c9e8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_346ec4546f0ef84b0d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_53db654f133f7c6ae9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d086aea59587fd6916_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fafcaec238c2930337_fk` | `data_space_id`, `agreement_version_id` | [commercial.agreement_versions](01-foundation.md#commercial-agreement_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_11eb36503f1bc809f0_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3452888de789dde2d3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_df5edb4e7bdd5b6fa7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_88c14effd86aa76399_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_438605d502d5941463_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f7d955938ca69b7916_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e7d8a0ab75543adb2f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ae4302dc10aa6e7212_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a8acf59de2cde960fb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_fda17cad03bc85b449_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c617da14fb1f7ed41a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a5104613590d3da5de_ix` | `data_space_id`, `agreement_version_id`, `id` | false | agreement_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: agreement_version_id |
| `p_526ad8b9780007b73f_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_5e2a4cf1d2eaf1d1e5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_89a2f8d9416b35f3d1_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="community-care_assignments"></a>

## `community.care_assignments`

One accepted professional responsibility period for a request

**Ownership:** business. **Coverage:** C38. **Specification wave:** W6. **Registered public-ID kind:** `CCA2`. **Typed context owner:** yes.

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
| `assigned_from` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assigned_until` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cover_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_id` | `uuid` | R | `community.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_assignment_id` | `uuid` | R | `organisation.work_assignments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals community.care_assignments; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b02b872c950c7155a8_ck` — primary key: id
- `p_0a1b166e6ba0157b36_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_10d0236d6860954dd2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bfda70c316c207b8d5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_984f0f45e5a89d1710_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9d821475b00fe20833_ck` — guard: Accepted request/assignment/field occurrence and actual work preserve interrupted/partial service. Rental unit/custody/price period is separate from actual care and settlement; follow-up responsibility accepted explicitly.
- `p_23284932f7e66f1e0c_ck` — check: reference_kind_key = 'community.care_assignments'
- `p_26ce1cf6cc83b8f958_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_830f43638e94700b3f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eaee26c83596c08e66_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c383e6f187e42d965a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a4e8ab3db9b2fafb25_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_64e176d340c81f3c35_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9e3414f4eb976b967_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_08efb2a77ff690e56d_ck` — check: assigned_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_07ac71cf902a2681a9_ck` — check: assigned_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c8b81db000973ddae0_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_15cd2c8212c93fb890_ck` — check: cover_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be1f9a874b170542ab_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1981a6d6bedf73a7e5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d477868498bde35bb5_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_361c4176093c987551_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e4c523fdd4d2dba1b4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_317d4d7d595f402caf_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cf5d49aa480124af3d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7dfd2200d8a7a6d44_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_efcf7537d282fee3ff_fk` | `data_space_id`, `request_id` | [community.service_requests](09-connected-support.md#community-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_96f1167f86f6bec512_fk` | `data_space_id`, `work_assignment_id` | [organisation.work_assignments](01-foundation.md#organisation-work_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d7a8778eaaeb7ab42c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c214bacdbff5004d4b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b009288489198b9dc1_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_93e90843bbf6e3a40b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0f6254014d158323bf_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5bb6e48fdef6e53b03_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_4b717c263903679446_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a6e61ebe321d6f53b2_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_29345eb91d78ecf7d1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cf0a1049e5524735ef_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_0cb6e3123fd969a04f_ix` | `data_space_id`, `work_assignment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: work_assignment_id |
| `p_22df9dd02978171575_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="community-field_occurrences"></a>

## `community.field_occurrences`

One scheduled/actual home-care service occurrence

**Ownership:** business. **Coverage:** C38. **Specification wave:** W6. **Registered public-ID kind:** `CFO`. **Typed context owner:** yes.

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
| `planned_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `arrived_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completion_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `interruption_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_id` | `uuid` | R | `community.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_id` | `uuid` | O | `clinical.performed_works`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `appointment_id` | `uuid` | O | `scheduling.appointments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals community.field_occurrences; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_04a487200bd92858c3_ck` — primary key: id
- `p_c5115cb941dc7a1d79_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4a1ba2f281e13a8aa5_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8448829751c3fd3af4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_82d54c215ceface7ec_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2af7abeb78172f6335_ck` — guard: Accepted request/assignment/field occurrence and actual work preserve interrupted/partial service. Rental unit/custody/price period is separate from actual care and settlement; follow-up responsibility accepted explicitly.
- `p_4d0cb61908767c9c75_ck` — check: reference_kind_key = 'community.field_occurrences'
- `p_99c565fd50d96d8891_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_68b9f5a94e509ebd98_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6c8644e8307ace4216_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3c18364038638f43bb_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f2120079f1400ddf3b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7771909c77a76e364c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6872fc320484db1b15_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2967b643b88a4ddd16_ck` — check: planned_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9c1b62a0fc00459921_ck` — check: arrived_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9aca6f55faa443e262_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_536c1603a099ee0a56_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b126415f29b9f2f1d9_ck` — check: completion_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7610a7e7eca4083e3_ck` — check: interruption_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ccb697e038eeedde3f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_50c3b576a3d8bb6e4e_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d5a69c753ffd6538d4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f164a76330aeeb04c3_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5526efa36b6dec234f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a8f5dce033f7fc3b78_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f7c79cc37b8346be1c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8d9d215db1efb1c1f2_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c1cef52675bdfb3a7c_fk` | `data_space_id`, `request_id` | [community.service_requests](09-connected-support.md#community-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1b0f9ac18ab2d99783_fk` | `data_space_id`, `work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6990932213c70625d8_fk` | `data_space_id`, `appointment_id` | [scheduling.appointments](02-patient-access.md#scheduling-appointments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bbf5f6d931fdc55147_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bafb2b96691162c84a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_cde3b89161ec1c436f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_38a50be25ea0748fa8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_aae421f3d8905f6048_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0a5a36ba94768e8072_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_81eed2b9e0a77a5671_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_25b0bb306131c5b226_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e0123d119fd1ef03be_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e05aff0f0713bb307f_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_48d87c33c98694e3af_ix` | `data_space_id`, `work_id`, `id` | false | work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_id |
| `p_5b58ab90b913100e2b_ix` | `data_space_id`, `appointment_id`, `id` | false | appointment_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: appointment_id |
| `p_1dce52d1ba35986ba8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="community-rental_periods"></a>

## `community.rental_periods`

One effective equipment rental and custody/return scope

**Ownership:** business. **Coverage:** C38. **Specification wave:** W6. **Registered public-ID kind:** `CRP`. **Typed context owner:** yes.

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
| `delivered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `rental_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `rental_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `returned_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `condition_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `price_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_id` | `uuid` | R | `community.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `device_unit_id` | `uuid` | R | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `agreement_version_id` | `uuid` | O | `commercial.partner_agreement_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals community.rental_periods; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b1a99300244a5fb274_ck` — primary key: id
- `p_4ee5b5b8bc1af84fb2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0ff2dfdac93f8fc1fc_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3637678a0b710743a8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_206fb556bd9bc3f933_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4be9b3a5c76f3ef0f3_ck` — guard: Accepted request/assignment/field occurrence and actual work preserve interrupted/partial service. Rental unit/custody/price period is separate from actual care and settlement; follow-up responsibility accepted explicitly.
- `p_108a1d437333e24b9b_ck` — check: reference_kind_key = 'community.rental_periods'
- `p_2e44ce5704799defe6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c6639f046d193f032d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_201cbc1e3edcace6b1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dff4fd6e6f88f00524_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da6a74fe061478af14_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ece63ff76b20c6d712_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a373f97f50dcc0a160_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de903964353a63311c_ck` — check: delivered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cf8794060f19c6e382_ck` — check: rental_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d6e7657ab98278747f_ck` — check: rental_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_888dd2ddfbf7e936c3_ck` — check: returned_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_33c4f870f89f4ee084_ck` — check: condition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a24d0f29d6554f54c2_ck` — check: price_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd8516f451cda117a8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cee55a34ec22346fbe_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2fe102a99b46988ab3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c19f50d4a58ec80a7b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2bd0fab0b6c61acb52_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4b048c363f8c546440_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c5dbed7158e7fb3330_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1626cc7868166b0e7d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_14d62d5ac97b3b37a6_fk` | `data_space_id`, `request_id` | [community.service_requests](09-connected-support.md#community-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f71fb076745e4d1273_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9e711e4dbc4ded7c69_fk` | `data_space_id`, `agreement_version_id` | [commercial.partner_agreement_versions](01-foundation.md#commercial-partner_agreement_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_00d864dc06c3d00d17_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1e8e9ebda96fe95a9e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_518901f6eda21cba0c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b4bf59579c504f035f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1d7ea84bdafc28d15e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c9bd2c9fa7532b0be5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_56d3461339b4d41aad_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5cc9f2e6cf564b8e61_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e3b532b9e32ca7effe_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_53c6c88b108549b503_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_0a27549cf56e6c7cf8_ix` | `data_space_id`, `device_unit_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_d3d93257e3a06547bc_ix` | `data_space_id`, `agreement_version_id`, `id` | false | agreement_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: agreement_version_id |
| `p_142af326db8ba53970_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-positions"></a>

## `workforce.positions`

One approved/open staffing requirement

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WPP`. **Typed context owner:** yes.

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
| `title` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `required_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `openings_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `planned_start` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `engagement_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `facility_id` | `uuid` | R | `organisation.facilities`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.positions; immutable. |
| `engagement_kind_version_id` | `uuid` | R | Pinned code family workforce_positions_engagement_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c53d9dd6cd2cf17e30_ck` — primary key: id
- `p_081835fad8a561b69c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d7323c6cd419832a8f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f5dac7baa746271156_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_26378a18560122ca98_ck` — guard: CODE: engagement_kind belongs to workforce_positions_engagement_kind at engagement_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_389c021a6b5ccc3546_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_00c33c7634147e10f5_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_9d8780dcda0bd2da75_ck` — check: reference_kind_key = 'workforce.positions'
- `p_f45a84bb63e34bb90b_ck` — guard: Code engagement_kind and engagement_kind_version_id either both null or same published family workforce_positions_engagement_kind; no caller-controlled family.
- `p_fe10ac5430032bd939_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2cc7ea7d666797066e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_46fc4376f20347fb14_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0ef11b2156b6023e1b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03b5bc264de0e55e75_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aafdf86f49fcd700e3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_28811ea3a9cb2bbe3d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6841c49e0bcbd41a3b_ck` — check: title is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ab39dd9f55eb4ec64_ck` — check: required_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e2efaeca9e415541b_ck` — check: openings_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c1c66e78347aa7303e_ck` — check: planned_start is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e5af8eafb99e8e8be8_ck` — check: engagement_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4e4886d6e26721307c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c86e43d25fbdc310e7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_66ba8139289d4e6b9e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_57e16919350a86f651_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8f56b8f794a94532c0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3cccd4e8272d4cc701_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cdf6e43921d27f2eb9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_186865ff2943d601b6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_680406c7f3dd26516b_fk` | `data_space_id`, `facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d9f7c1bc7f2934fdf0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_380ea7c63a9848d47f_fk` | `engagement_kind_version_id`, `engagement_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_891db3fe85ac8cb2c8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d5fbe3b90760260ce0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e8a8a894a085a7a40b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b10a33ae34ed12c590_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_bf78f66fdef519226b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9332cc847b102532a3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f944c876843ea9900e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4cd2be08fd748f316b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8236a7dc65fbc242b7_ix` | `data_space_id`, `facility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: facility_id |
| `p_6aca2b737903b74d40_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-applications"></a>

## `workforce.applications`

One candidate application to a position

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WAA`. **Typed context owner:** yes.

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
| `recruitment_channel` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `candidate_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_stage` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `position_id` | `uuid` | R | `workforce.positions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `person_id` | `uuid` | R | `identity.persons`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.applications; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b2f64e5240700f0ab3_ck` — primary key: id
- `p_18a2644730a9351105_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_657e8f26a579ae602f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b1105baab2c99ef1e3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_871977c4f26dfa9a47_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_36a52dddecfcbb007f_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_275a2466a8b3b403c9_ck` — check: reference_kind_key = 'workforce.applications'
- `p_6ddaafd1704c4647d6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_23a8d3c8adc62ccd1e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_56a04cfd679980c6e3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9ed9bfd28b4ed800c9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70533cdee89eb805c5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2aa3028a634dc2a8e0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5b7e44fa39e87d29d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6b9d7016ec1738a5d_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9766f27014615c8cd2_ck` — check: recruitment_channel is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_879ccb723957628c84_ck` — check: candidate_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1dd30ec2097bc1d7d1_ck` — check: recorded_stage is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc889536b246c9e821_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b6e0ed7a75d38473c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6fcc95852ff9bbb4f2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9afbdbedc3a9e62203_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bcb927991d21d0e3a7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_369535ffe1aa0b4a1a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6122c76dc3dfa53eff_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bb3a8547ff6e9a8859_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0ec76bf3fbd4ef8495_fk` | `data_space_id`, `position_id` | [workforce.positions](09-connected-support.md#workforce-positions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f8d87a607ba9c99d8_fk` | `data_space_id`, `person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_824082559b730d9a17_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e5c02cdfd9066e800_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_db2370b9076bde93fb_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1cd1be60f4981238cd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_03106229ea171713e7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_aa7e9557340da1d911_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8dcfc176f9fc8f497d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_de35a322bf3581e594_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f6290c855c3aa5a3a7_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_7410b71b3cb973c0bb_ix` | `data_space_id`, `position_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: position_id |
| `p_54c5be1b32dd87bea4_ix` | `data_space_id`, `person_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: person_id |
| `p_b06e71951c203ea1e5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-offers"></a>

## `workforce.offers`

One exact employment/consultancy offer revision and acceptance

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WOO`. **Typed context owner:** yes.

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
| `offered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_joining_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `terms_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `application_id` | `uuid` | R | `workforce.applications`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `engagement_id` | `uuid` | O | `organisation.work_engagements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.offers; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2c56ce2e4c8290b937_ck` — primary key: id
- `p_a3ad006f97f1d843f1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4bf5c514eb2e834160_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_569163c0125346fed7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2521b32bbf6d3dede3_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4cdacac237dddf00bf_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_6680e13c6688d2050a_ck` — check: reference_kind_key = 'workforce.offers'
- `p_0fc592d97a798ec055_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f5f96c9a420b4b3ed4_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9a7c60f80ee5b771ab_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_431b6e3ddbae32d41d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8bd1fbcd2cba8fdfa_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f46674594f6d669fd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f3a466bac53ca21786_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f047a5c16628ceed4b_ck` — check: offered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_57f14496273e7c95ad_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dfeab7a37ec42ddef3_ck` — check: intended_joining_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f2369c2d695a206640_ck` — check: terms_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e11fc1501352b6c37b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3776081775583b280c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d4e4ede65f9c16cf5a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d48c2d108818d4af9_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_00304ba6ac6c08c23e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fad220bf5113e7cda0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c5a570604ea7fbfed8_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cb5c7ea53311040ccb_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2a060fff7be7f07783_fk` | `data_space_id`, `application_id` | [workforce.applications](09-connected-support.md#workforce-applications) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fa0574f6dc9f9cd253_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4d1f0393bbe4423456_fk` | `data_space_id`, `engagement_id` | [organisation.work_engagements](01-foundation.md#organisation-work_engagements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3fba1183f34e91ed8e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_85bd02f5074941c3de_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_dca7962be8c677c7f1_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f4082a7562564962f6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7187d890495bfa7220_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_aac11f777105f3395c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_43b2be1341440c1715_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_97e996feb5eeb1bac3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2afaaddc41641b71e6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_5346ca7d2fb60e4eae_ix` | `data_space_id`, `application_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: application_id |
| `p_8c929930e8fdd87772_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_e6bc7333bd4ceda0f3_ix` | `data_space_id`, `engagement_id`, `id` | false | engagement_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: engagement_id |
| `p_8c605302e36b8f1222_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-roster_entries"></a>

## `workforce.roster_entries`

One planned duty/cover interval

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WRE`. **Typed context owner:** yes.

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
| `planned_start` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `planned_end` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `shift_label` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cover_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assignment_id` | `uuid` | R | `organisation.work_assignments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `site_id` | `uuid` | R | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.roster_entries; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_50c00f655541a79bb8_ck` — primary key: id
- `p_71b08c3b968a0c781d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_fb8f91ee9d62a384d2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_33328b79f0b105c3e1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a509d36f837cc17927_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_72d37c9e601a6d66c0_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_7d4cc395b94b457ba1_ck` — check: reference_kind_key = 'workforce.roster_entries'
- `p_17141acc3e6a6806ef_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_270365b4ecf5873a95_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7ee4f8b47b0c6098af_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_31606b7acdcab333ee_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_44479b9a1b33c19f3f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_99c2f97b5166bc717d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e0ae0f463367d8b21_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_24628e78c79963cb7a_ck` — check: planned_start is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b943bff31ca7ef5011_ck` — check: planned_end is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ddf3527443b7b790ea_ck` — check: shift_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a91f30220db3aa3716_ck` — check: cover_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b17084816fbbd5db9c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bce7c52edf7acd4129_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ba4b9b63245d3336b_ck` — check: If both known, planned_end > planned_start for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_87f1f1d2262a063c45_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5a6885a62ce5feb28d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3981398d1b8c3510a0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_80f4ed0274a5c51a67_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d57aca78eb8625c974_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_afc729083d3540dcfe_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8402eefdb8515f969e_fk` | `data_space_id`, `assignment_id` | [organisation.work_assignments](01-foundation.md#organisation-work_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a0180497347f0b2b6_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_104f7aa68f1c8aabd4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_819b108dc32d3469c8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_81611d6898d6e0614e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5af96d6901eb047df4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2f8a1e0d5d80c4c45d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6d5c2f8b79b9ca7016_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ef85e0f30bceb83a75_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8cfe676f90be75f4a3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_28ee1df19495ba9091_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1c309a6c5fa05d9c45_ix` | `data_space_id`, `assignment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: assignment_id |
| `p_6de21b3087c2978cd7_ix` | `data_space_id`, `site_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_8e22ffc25fa1b7d337_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-attendance_events"></a>

## `workforce.attendance_events`

One actual reported/confirmed attendance or correction

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WAE`. **Typed context owner:** yes.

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
| `entered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `correction_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `engagement_id` | `uuid` | R | `organisation.work_engagements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `roster_id` | `uuid` | O | `workforce.roster_entries`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_event_id` | `uuid` | O | `workforce.attendance_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.attendance_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family workforce_attendance_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7b15af588e5f7b0e80_ck` — primary key: id
- `p_0a8350d8a70a0b0e09_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9b2d31ce9859d83d8f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b3738cc4ae0c295396_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5e6f73312c66c18b82_ck` — guard: CODE: event_kind belongs to workforce_attendance_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ed253eaca5300c5284_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a4be851c9cc77764b3_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_911ee576f1710ebcf7_ck` — check: reference_kind_key = 'workforce.attendance_events'
- `p_cf450692ac649b29a5_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family workforce_attendance_events_event_kind; no caller-controlled family.
- `p_35ea02982975f39c17_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bc75979d149622d5e2_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1b642ab598d72f92d9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a46aff709bd5bcbe2c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a8c1758cd075fc060_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7142a201a898047aa_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be2c0ebea83e3fabce_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbe1174633067790fe_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ca07f55d0f30ad3cb_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_18585832ec0c7489e1_ck` — check: entered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7bfca53934abfdb1f6_ck` — check: source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_11c716e37be3f44748_ck` — check: correction_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f20c0c9231aac73a47_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_164d95643c353c6058_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e3362d1fa0fc9e967c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9da4f5f2e03dd9b474_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_22dc17b841ca13f945_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aa493da1e12fdc6fa8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8890bc672b4e6698e4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_78b5a202fb080d9ea7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_289ea8ebebc1e27afb_fk` | `data_space_id`, `engagement_id` | [organisation.work_engagements](01-foundation.md#organisation-work_engagements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_924fd77bab47d52f4c_fk` | `data_space_id`, `roster_id` | [workforce.roster_entries](09-connected-support.md#workforce-roster_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a5aee9af859fc981f5_fk` | `data_space_id`, `previous_event_id` | [workforce.attendance_events](09-connected-support.md#workforce-attendance_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_955af3bd41a66f83e5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5ef33a924a8619e0b8_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e733cb16941390c747_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_36da52de66e5d492a4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c69f9e0b7cfd536535_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2383a5afeaf8ac9622_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_593774347fefe5bd8e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6b99e249d57cd9d4a9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ebcb1959f52fb9e38c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_74b35102fce63e1f61_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e67f137cb086e6642e_ix` | `data_space_id`, `engagement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: engagement_id |
| `p_dd7e8b6ccccbbd47e4_ix` | `data_space_id`, `roster_id`, `id` | false | roster_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: roster_id |
| `p_3e4798289b92e589cc_ix` | `data_space_id`, `previous_event_id`, `id` | false | previous_event_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_event_id |
| `p_88df5e62ec97ebe8a6_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-leave_decisions"></a>

## `workforce.leave_decisions`

One leave request/decision scope

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WLD`. **Typed context owner:** yes.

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
| `requested_from` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_until` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decided_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `leave_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `engagement_id` | `uuid` | R | `organisation.work_engagements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `authority_request_id` | `uuid` | O | `iam.authority_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.leave_decisions; immutable. |
| `decision_kind_version_id` | `uuid` | R | Pinned code family workforce_leave_decisions_decision_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_76eae95898ba850756_ck` — primary key: id
- `p_2154d5a12820408b7f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_83c97aa9386e8fed96_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9892a0a6267f3c5ee0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c52e0d0dbf0fa7536e_ck` — guard: CODE: decision_kind belongs to workforce_leave_decisions_decision_kind at decision_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c5a45832b43755ac3b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2430aac1f9eb046f14_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_45b4a37ad7ffc6f282_ck` — check: reference_kind_key = 'workforce.leave_decisions'
- `p_97d1af43854831c4d9_ck` — guard: Code decision_kind and decision_kind_version_id either both null or same published family workforce_leave_decisions_decision_kind; no caller-controlled family.
- `p_90f6ed9978e05efe3a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9e7acbe4185e61c1bd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9593012930c49da1da_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_60aa55d09c4f583b73_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87efbf4e162961acbb_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_642d8fc91bd559e502_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48a4688002e0854c6d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5dd41b6bd3d0842e54_ck` — check: requested_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5170a958be5ad2a4b2_ck` — check: requested_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_39c5a401750394bf1c_ck` — check: decided_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_83ec0059cd44f92006_ck` — check: decision_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7c2068690d694a7964_ck` — check: leave_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_13277fa11b6f9dd5b5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_938f69569c9f3861e7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_88948830dce9ca68e8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_897453da297f99e702_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c2fac97ba5921ad423_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6cf8ce3af941b088c5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bba3479c187b7e9bdd_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5cf2fd2560194fd5ef_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6f99d1b12dc77c5597_fk` | `data_space_id`, `engagement_id` | [organisation.work_engagements](01-foundation.md#organisation-work_engagements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cb0fa119d7f62206b6_fk` | `data_space_id`, `authority_request_id` | [iam.authority_requests](01-foundation.md#iam-authority_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_75c6b1433bb34ae516_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8ce3d88d1b8c174b5a_fk` | `decision_kind_version_id`, `decision_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_882c81269b2081770f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_cdbd5235e2c822b4f8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3e4927fa37651cae86_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a13691ff5c99ac1d0c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c9c2d9510f770960fe_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6e2b6504f51e95bff8_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f77e9c660aae8b5f10_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e11a6c1ad6ed3f3761_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6e32e5af3d412e2989_ix` | `data_space_id`, `engagement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: engagement_id |
| `p_0b534db9a1e845ea46_ix` | `data_space_id`, `authority_request_id`, `id` | false | authority_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_request_id |
| `p_3bf3f9b67dd11ef38d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-training_records"></a>

## `workforce.training_records`

One enrolment/completion or observed competence evidence

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WTR`. **Typed context owner:** yes.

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
| `training_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `attended_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `renewal_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `engagement_id` | `uuid` | R | `organisation.work_engagements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.training_records; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_77c092e17b5db08d29_ck` — primary key: id
- `p_dec464bd46a0f1b43a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_23fd6a643a23bbec4c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4f9508b851af8a8a9b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_250e972f373a2e919a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6e4b36efe889b62293_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_c4926aaa3113846880_ck` — check: reference_kind_key = 'workforce.training_records'
- `p_1cf790cf0d442c5f72_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_cbd7f1bfd95e408f03_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5726c2923693eee679_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f4760bb974619d08fc_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4573df086f2d04c567_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f659800dfb7d1583f8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e3d99a802555266c88_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3554fef501c8373ce1_ck` — check: training_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0984ba655ca82ced76_ck` — check: attended_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_68523097ba34b0d279_ck` — check: completed_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_48c5cd63d39206153b_ck` — check: result_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_710acbdcc0d33b2911_ck` — check: renewal_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e17bb85aa9b119c31_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f12f6a9b5629a384b0_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7470fcc13f8829c654_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_150e26430a24540b85_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d9f0cb7ef395034da4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2ae64af05aed6bfbac_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2c76184ea00ae8270d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d6e427dea69f4f47a9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a3d243c51b442429e9_fk` | `data_space_id`, `engagement_id` | [organisation.work_engagements](01-foundation.md#organisation-work_engagements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ff40e9b9bfe324b03a_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_df78aaec4aaf84d2ae_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c9c90e1a279d4c698a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d886b74f09fa440a63_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5c6bca911f2ba6bfd7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_071167ab24e3ec650b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_879e504d3602016108_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_4a61c2d7432468ac36_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c6721fd891e996fa5c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_08483a6205826da139_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cebdb117ce5b5f0028_ix` | `data_space_id`, `engagement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: engagement_id |
| `p_7e4d5435a9c3f6e48f_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_e5a2b27ffec63a0e67_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-pay_input_versions"></a>

## `workforce.pay_input_versions`

One approved period-specific pay input revision

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WPIV`. **Typed context owner:** yes.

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
| `period_from` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `period_until` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `input_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `calculation_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `engagement_id` | `uuid` | R | `organisation.work_engagements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `effect_version_id` | `uuid` | O | `finance.effect_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.pay_input_versions; immutable. |
| `input_kind_version_id` | `uuid` | R | Pinned code family workforce_pay_input_versions_input_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_055625be7f3641477f_ck` — primary key: id
- `p_bc01f0cd9ca020840e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d692249deb9321fdb5_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_990ef3f6f564721da5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_66ac2a76452634e76a_ck` — guard: CODE: input_kind belongs to workforce_pay_input_versions_input_kind at input_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_90db5302fc6b0ad4ac_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ac637fc7731e1250a7_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_03cdbb5b5b6244007d_ck` — check: reference_kind_key = 'workforce.pay_input_versions'
- `p_538296c3f03bece372_ck` — guard: Code input_kind and input_kind_version_id either both null or same published family workforce_pay_input_versions_input_kind; no caller-controlled family.
- `p_1afc62dd0d9d654dfe_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_873914a99e45dbe243_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_df6859aa3f6d750218_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a30c77e091486016ef_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6be33c427270d71df9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_582ac071d0da694aa3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_af5b2a43e82007402c_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ed7b0863078b89e8a3_ck` — check: period_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f9eca5c4e9475c5877_ck` — check: period_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f3dfa5693f6de484f5_ck` — check: input_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c03b0090c17baa40f0_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_01db68926e73c5f52e_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d90bd1c78450ab7ae4_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_666985bab0083aceeb_ck` — check: calculation_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b48911f18d56798473_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a22a568063b0782f56_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_76b1d145a24bc4db3f_ck` — check: If both known, period_until > period_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_93f09e37477787836f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ceee4ec65515aa3dc1_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_43a57539051c14094f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7aef99278434579f1e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_19006374374b378dcf_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b192e1b0088611b0dc_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_300f7c57814d63073d_fk` | `data_space_id`, `engagement_id` | [organisation.work_engagements](01-foundation.md#organisation-work_engagements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b77e0ff9edd264ff39_fk` | `data_space_id`, `effect_version_id` | [finance.effect_versions](07-finance.md#finance-effect_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5569b4921424e2bded_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_404d4afee63e8996da_fk` | `input_kind_version_id`, `input_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_26c1337253c2d501f1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_955dc05d194447636d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e3f298651cd826f1f8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a5b6979d895dad811e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_586eac79acc413f31b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_825c5beb7e3cc4f1f0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_33fa189654fea86915_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5e6c6617c99a612b6d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4e6dfcd7ffabdbc93e_ix` | `data_space_id`, `engagement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: engagement_id |
| `p_daaf43b0eb7c13bd38_ix` | `data_space_id`, `effect_version_id`, `id` | false | effect_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: effect_version_id |
| `p_6f0c3594a4fbc1715e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-pay_settlements"></a>

## `workforce.pay_settlements`

One pay instruction and linked confirmed money evidence

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WPS`. **Typed context owner:** yes.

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
| `instructed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `confirmed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payment_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `pay_input_id` | `uuid` | R | `workforce.pay_input_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `movement_id` | `uuid` | O | `finance.movement_evidence`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.pay_settlements; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c5ff20903049eee8c6_ck` — primary key: id
- `p_4814ea6e47615079bd_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_82beb8664ecfa027ad_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f29cb609ad93edb688_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e8ab870d8d96d45963_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bdfe10024cf3e3a9b5_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_b9e8040329e0dbb3a2_ck` — check: reference_kind_key = 'workforce.pay_settlements'
- `p_8c899b5df0f4da3ef1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e3e9d7b0f97d35dfdf_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ef578c6d1f9a248b52_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b0cfb8bf6be7f8a790_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ebb506789cc62b9b60_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22b6de28d14ad752b0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7fec82d8738151e7c7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0481e8b6b5e864e332_ck` — check: instructed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d0fff0906690553dd9_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_76e41c0a5f43eea7f9_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c553dec54cc6aca982_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_ddd85b42a907dc4e70_ck` — check: confirmed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8d14d5e9043f27541d_ck` — check: payment_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_57b71e1a25a45656a6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63b81d357c101a12ce_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0a5ba7f513cf73e670_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_36f6309a7f539320a4_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e92b8de3b80c6193fe_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_34dec6ffd0403c4532_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_75cdc2e9da596dc5ff_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a72d92538551b30ac6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_69e7ac3df5696f6700_fk` | `data_space_id`, `pay_input_id` | [workforce.pay_input_versions](09-connected-support.md#workforce-pay_input_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_62b82e9681b79963cc_fk` | `data_space_id`, `movement_id` | [finance.movement_evidence](07-finance.md#finance-movement_evidence) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_78e2cafe17e1fce8aa_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e5d4077854c92384fe_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0490f9951d8331682a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0ef7223a55ed727efe_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_400335ae0f4fdff200_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_05f90560b806054936_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6f0442dad4e45f4b49_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_60c350c77de25b1ab0_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_176839205fc8fcb857_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6a89c2b54642abdf76_ix` | `data_space_id`, `pay_input_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: pay_input_id |
| `p_2c0e98eda128e119f3_ix` | `data_space_id`, `movement_id`, `id` | false | movement_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: movement_id |
| `p_676b36fd0ee7a068f6_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workforce-exit_cases"></a>

## `workforce.exit_cases`

One exit/transfer checklist and accountable unresolved actions

**Ownership:** business. **Coverage:** C39. **Specification wave:** W7. **Registered public-ID kind:** `WEC`. **Typed context owner:** yes.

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
| `effective_exit_on` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exit_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `clearance_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `engagement_id` | `uuid` | R | `organisation.work_engagements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workforce.exit_cases; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4e479081200fc2794c_ck` — primary key: id
- `p_d60d4d010024246bd8_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b4151778bd01c9bab8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6d9b1e473fb9d598c2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_fd3f85a508aeb5de40_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_32fe99fa5417004523_ck` — guard: Position/application/offer/joining/engagement distinct; roster not attendance. Pay input revision approved before instruction; settled pay references actual confirmed outbound money with no duplicate allocation. Exit does not erase signed work or silently grant successor authority.
- `p_5f304952a7fb346d02_ck` — check: reference_kind_key = 'workforce.exit_cases'
- `p_608edba432af742b0f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5373e2dd883ff6b40e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aa37d9e54b65dd5e41_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c5acab10bce768251d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_980d1c70b95c444fe7_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a92fe498eba189732_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a31beb82f0c72aa120_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_73bcf3997aedd257be_ck` — check: effective_exit_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_df6ba81b74a2c2b3aa_ck` — check: exit_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d48d00306aa6ea203_ck` — check: clearance_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3cd8b07f9d6f95ca4d_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c3bfa1467f38990e44_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_475e4fdc3faeb75881_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b376e743f2aa85b927_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8f557c2499a42b4826_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1960168dd3c0fe1a72_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1b099074270377bf7d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_42829688e6e9b764bd_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_66a0e4dff3d8ee0e96_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_63af0108981baf3b8f_fk` | `data_space_id`, `engagement_id` | [organisation.work_engagements](01-foundation.md#organisation-work_engagements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_20f6593340dfd6373a_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5a4e790f42cf039070_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f1fb2a9e2d70f75ce5_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_034ba2ae057acec6a3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b1d9e4fad419704691_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_64deea194a5e2b42d6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a8d5132b5f440da87e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e13aa955864b34441b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_23b83416e79b6ae9d4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b5a93ae9f583862118_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a78eb67c5551c84c63_ix` | `data_space_id`, `engagement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: engagement_id |
| `p_76521b1810dee75b5f_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_bdfd045881c74631fc_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-service_requests"></a>

## `support.service_requests`

One accepted nonclinical service need and completion context

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SSR2`. **Typed context owner:** yes.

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
| `request_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `site_id` | `uuid` | R | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `location_id` | `uuid` | O | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.service_requests; immutable. |
| `request_kind_version_id` | `uuid` | R | Pinned code family support_service_requests_request_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e8be9c678e69a23bf5_ck` — primary key: id
- `p_efc0f78885d42f16fc_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7e5d94926631ecabe4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d8c9db8dda93fdb66f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_cdd762ae380d67a826_ck` — guard: CODE: request_kind belongs to support_service_requests_request_kind at request_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d2abedb2150deb05bc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7282a8a141cb7f855e_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_438b0b37d998491402_ck` — check: reference_kind_key = 'support.service_requests'
- `p_02633e961f0948b00a_ck` — guard: Code request_kind and request_kind_version_id either both null or same published family support_service_requests_request_kind; no caller-controlled family.
- `p_24c141ce9a47482cd3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_758ea28e99fa63e157_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2011733feaa42ba09a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c73e85b1d735f0d8fe_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_35a6b4eef61018609f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63fbe8d3d62cf47698_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_00a750febc84f4c63e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbe760cad0952e41a7_ck` — check: request_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f5309adc50d1c7258_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a325ba897a5b2f65be_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cb031a037b7ea57217_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3b93dadb3ca84abb80_ck` — check: requested_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60db44ae0c6ff181e7_ck` — check: result_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26ea3714476255c239_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b250d695faa2d579a0_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d9c1afc35b7b1a94dd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_488b0d1c1c1c3f9f8a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d4b22c6e8e34534d3b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fa6bfa944e4cd03a86_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ebed0d331b66993e33_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eaf0ca1ea9f97e9037_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_77b675537aeadaf698_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0f40eb1d0df80cd6a3_fk` | `data_space_id`, `location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8cc94ed209024f86e8_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8fa561b0c33c7a920d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_25dc7f07523e2eb269_fk` | `request_kind_version_id`, `request_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_525d5cdd98019c2d0a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_80dfebfd5da5b131f4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_40caa49539db0e3a60_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d6d87f635fa6e9083c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7f77dc15f4f39964af_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_907eb422acf48561a0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_25290c18bef2020383_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a80f2c3c89df92119d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e6456df126f6642033_ix` | `data_space_id`, `site_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_4d0a38d75164e11369_ix` | `data_space_id`, `location_id`, `id` | false | location_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: location_id |
| `p_550e6c5ce3d9c4f1d7_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_0faf75347b71fb8ad7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-utility_events"></a>

## `support.utility_events`

One outage, work or restoration observation

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SUE`. **Typed context owner:** yes.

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
| `utility_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `event_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `measured_value` | `numeric(30,10)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `restoration_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_request_id` | `uuid` | R | `support.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.utility_events; immutable. |
| `utility_kind_version_id` | `uuid` | R | Pinned code family support_utility_events_utility_kind; code and version either both present or both null. |
| `event_kind_version_id` | `uuid` | R | Pinned code family support_utility_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ac42ed4cff0cd99ff2_ck` — primary key: id
- `p_380bfdadb007a2770f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9020a97b9965d185e1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c5bb92fee3be9ff9c8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5342d2e66212a46e7b_ck` — guard: CODE: utility_kind belongs to support_utility_events_utility_kind at utility_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_49a56fb0e857d07e5d_ck` — guard: CODE: event_kind belongs to support_utility_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_69095a4de7517720b3_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_774ce6816989352439_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_31ae39484c2a4feb94_ck` — check: reference_kind_key = 'support.utility_events'
- `p_06c98a9b97ed8a5268_ck` — guard: Code utility_kind and utility_kind_version_id either both null or same published family support_utility_events_utility_kind; no caller-controlled family.
- `p_91eac4f64366109a9b_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family support_utility_events_event_kind; no caller-controlled family.
- `p_e2a3dacf801c9d5e3f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5b27a654ee92498bb0_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_535ebc9940e8c576e8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4eba247fca97ce78ce_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_80385c3106ee10f610_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_facb36e6cdd08062fb_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b03eb9a7c6c0a2791e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b17e2e9c9627d2197b_ck` — check: utility_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9440ef0bfff9be546c_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa79b1c3988e6c8eac_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cf20bab110ec712974_ck` — check: measured_value is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_e7d81fba7f3c4617b6_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b09a8ede293937e54c_ck` — check: restoration_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_18d36dd2899c4150fd_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ebd40d4e1a2c9090c3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_011f221c1a1e6c0d31_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bc02bdbf329fa46d25_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_caea1ecdc1bbf27de8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7435e11f0a296bac88_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2c9f119b50d47350fb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_68fe3fbc14827a72e4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6ef8359297dda38685_fk` | `data_space_id`, `service_request_id` | [support.service_requests](09-connected-support.md#support-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bf9b8cddec70eb4475_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_81b8eeaddb87d8510e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b5352d34c0e891d40a_fk` | `utility_kind_version_id`, `utility_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b56e5e03360f6e4f02_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b014d34d87282ee63e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d8828ddc2cfb38c211_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c1a0566715f05814a6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5dd5041098586627c0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6dc72864dee2e0c284_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9e4313d8cea32d9e3d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e7bcb119277e32cf3d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_cb5b9ed95d2eec7c5f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e567dc9189e2a7692f_ix` | `data_space_id`, `service_request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: service_request_id |
| `p_2ad59eb8a63c247489_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_f8ace75b7e4a08c181_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-cleaning_events"></a>

## `support.cleaning_events`

One planned/actual cleaning action and recorded check

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SCE`. **Typed context owner:** yes.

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
| `cleaning_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `checked_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `check_result` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_request_id` | `uuid` | R | `support.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `location_id` | `uuid` | O | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.cleaning_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_856bb120e32d80b2b7_ck` — primary key: id
- `p_9914df5b5bdbac70c3_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_14b3dfe0d94867d71a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_943720de212303b98b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9d7354590623978834_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0482613ce03093c70d_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_b7cd9155d966d473fa_ck` — check: reference_kind_key = 'support.cleaning_events'
- `p_371b572bad326a239d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_aba90197a496a38977_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b366d5545d894ee18d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b6c8ad9267df4df7f7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_65138027f4140f390b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_83af8768ee8a17e3ff_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f68e52a37af164b9e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5473dc1838ea2907f_ck` — check: cleaning_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a82bdfcdf5f4ee2c2b_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_01b45938c3fbd60122_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4229a40043f1118b14_ck` — check: checked_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_37ad1961b153543555_ck` — check: check_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5001338fbe568c4ab_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5917a027534852d882_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_72acbdb3fd0ac1c47a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b57370af01e644d110_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e297fa92a71802918_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ba7725b71ad664fc6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e35b658eb373d62757_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c5fac81c0103fc7b25_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0edcdd29a9d5a7061a_fk` | `data_space_id`, `service_request_id` | [support.service_requests](09-connected-support.md#support-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_03e7ff4777710d948b_fk` | `data_space_id`, `location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b4d0563dd29a93d2b5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1a84ec869e38832e8d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_926d56b8ce78b45f19_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_08dca15c81b2ad4890_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_733908306d77c759f6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_dd220c7e295cab9623_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_81487a22c7fd6b9690_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2a33f9eb38a712d3b9_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7c5efdbe36583e523d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2dd2a6883647cbc76b_ix` | `data_space_id`, `service_request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: service_request_id |
| `p_3bb057103341ca77a4_ix` | `data_space_id`, `location_id`, `id` | false | location_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: location_id |
| `p_f3b413406a19b6f7bc_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-linen_movements"></a>

## `support.linen_movements`

One counted linen custody movement

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SLM`. **Typed context owner:** yes.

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
| `item_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `from_custody` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `to_custody` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `condition_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `service_request_id` | `uuid` | O | `support.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.linen_movements; immutable. |
| `item_kind_version_id` | `uuid` | R | Pinned code family support_linen_movements_item_kind; code and version either both present or both null. |
| `unit_code_version_id` | `uuid` | R | Pinned code family support_linen_movements_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_afd77871bbe27c734c_ck` — primary key: id
- `p_c1f5a49f2ef85b657f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2b3ab73220dd519964_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1a9c4dcc88edd4116e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9ffe622a69fd810625_ck` — guard: CODE: item_kind belongs to support_linen_movements_item_kind at item_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c8b023deed39905b39_ck` — guard: CODE: unit_code belongs to support_linen_movements_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3f0154bf385437cc98_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9307f340086d8d7480_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_8341f69170cc10d80d_ck` — check: reference_kind_key = 'support.linen_movements'
- `p_678d34535d0687b05a_ck` — guard: Code item_kind and item_kind_version_id either both null or same published family support_linen_movements_item_kind; no caller-controlled family.
- `p_b3909c436a4788b9eb_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family support_linen_movements_unit_code; no caller-controlled family.
- `p_eb7e168b735d85e8e8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_65eeb86b760f79c499_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c3aea7fa7326dbb2f1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7ceb04fa435edb1c8b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ed4992b11aef64e18d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c78fc43468e938f2d3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c644d347a2e3d95aa7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d34ef72b232e49dd08_ck` — check: item_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de1b52c11b3ad30c6c_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_35d421e6494b28393f_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f2eb944af57f6655e_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_88c3f8b8f4f39e6c7a_ck` — check: from_custody is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5819e5ded23677c84_ck` — check: to_custody is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a3b44002d5f020d9a7_ck` — check: condition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d88ea7d79f588656a8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40255587acf0639945_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_be133985fbec26be8f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4142d0418934838a0a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aa98a6cc9e662b71ae_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1cb97947e8113e978e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0d0a45d4ec623b8615_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_03e33af9e5f5f2809d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_162948a48a01ee9daa_fk` | `data_space_id`, `service_request_id` | [support.service_requests](09-connected-support.md#support-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fb383e0d0c45ab8841_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35fa26eeb3c8eb8f76_fk` | `item_kind_version_id`, `item_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_01ee56ef6204f5e98c_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_6d5ce8be41db2e722d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_045d04399d0ba88d52_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_7f79cd03c7ab0d6eea_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a248944e2a441c1801_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9e6ed50e763cbbc690_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e83574fd123c3f984d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_893202671d2a16ecf0_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a55aac7a6204de626e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_013c9b6e6e39562b9a_ix` | `data_space_id`, `service_request_id`, `id` | false | service_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_request_id |
| `p_1a1ea1dfe653ae8634_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-diet_instructions"></a>

## `support.diet_instructions`

One dated source instruction/allergy-linked diet context

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SDI`. **Typed context owner:** yes.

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
| `instructed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `instruction_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.diet_instructions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3d0e580058f9517cfd_ck` — primary key: id
- `p_a12bad1da681b5e04f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_457cabd11b330abe6f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_715724a78f0fdf0a36_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8589af7d893f19ebd5_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3cc9ce16de022f2d43_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_6e9edb7c527c0f6c5e_ck` — check: reference_kind_key = 'support.diet_instructions'
- `p_6b37e3b1662b6367f7_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fdab75045049f40035_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ebf74692ec50e28ce8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2414208f60ae99843f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7f280ee72ae1bd09fb_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a932a059db2f5b693_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d898792ca79088d3b7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_931de3126f2519197b_ck` — check: instructed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4f94bb711109c1c522_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9a7c47d1a4a0d6ab5b_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6cf46dd98a2f0ecb13_ck` — check: instruction_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_012ba7ff0a7cc4e1d4_ck` — check: source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_abf68c6e92b83f6de9_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f228cdd230c1cd400_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d86c5682341305f9e_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b0fecafc72f698f4a2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e94ca572b335073690_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b5f6dc1f88c3ccef93_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bea666fc527bd249a4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_02cf5400b941fc91c3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ac2280f73863ec7bd1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7548181e89470cdea7_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_50eb09a07784c096f5_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c0942202e5e007ea31_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1c51fa36106a9c3b86_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4e27f4866f29689e6d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1e24792e12fa70fb70_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_05e3a82b95895bc3f6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2ba820d086dd895c2e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9fbe17aaceaff1a80d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_fb67aada40340ede13_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_807c4c4df9ff73f83b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_09de79551a9dbe2a4c_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_531107ac099d0e162e_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_87eb650e9a6af7d262_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-meal_fulfilments"></a>

## `support.meal_fulfilments`

One requested/supplied/returned meal portion

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SMF`. **Typed context owner:** yes.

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
| `meal_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `supplied_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exception_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `diet_instruction_id` | `uuid` | O | `support.diet_instructions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `service_request_id` | `uuid` | O | `support.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.meal_fulfilments; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_710407e7d48f0ec968_ck` — primary key: id
- `p_78e55f4be0622ff967_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3241e5d77a3260785f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_01ca5e9c332bb48ce5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7a48480da840ab2fe7_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fd7124632ebe4cb4df_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_6de5e2eb5714162648_ck` — check: reference_kind_key = 'support.meal_fulfilments'
- `p_a6fb676f7b74ea3291_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_473a7c6573146ac8bb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cd6ce2061d51484837_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a2e4c6517582908d13_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0572857f323e21274a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d7d28b7922ce4baa08_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_59bda2493219d39465_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e72d25e6f40abd626f_ck` — check: meal_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c560ee257159801d90_ck` — check: intended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f728ef2aeaad2043ae_ck` — check: supplied_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fd516ec067864e0f95_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_ace544c1fe607ae32f_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7dce370e2aa1d52acf_ck` — check: exception_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_702ee8bf3d1619cc46_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a24faadd73c3d6acb2_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_eb0a54bf7a1c8ee886_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1120c7062ca2c11477_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_820f6a3b8e4ac37371_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_594bac9b00ad64d5c4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_21dd23e8a9ee76b545_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0dbe0ecbebe6d4d00e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6be796bf0e2d70a1ad_fk` | `data_space_id`, `diet_instruction_id` | [support.diet_instructions](09-connected-support.md#support-diet_instructions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9a3c881d1490fb2b21_fk` | `data_space_id`, `service_request_id` | [support.service_requests](09-connected-support.md#support-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6746eddb66cc39c2e5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_968e058157cf8f7276_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d4137836d4055f814b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4f8bed7a13f6673fa1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5b0fd676d34c9228c0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_db6496b36b83a7d906_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0d0a394c8eecba447f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_852c61a9673a2cbd51_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b11ddf4b1f7b1cd895_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e40fd4138057b665a7_ix` | `data_space_id`, `diet_instruction_id`, `id` | false | diet_instruction_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: diet_instruction_id |
| `p_f43ae2ce7dd59556ca_ix` | `data_space_id`, `service_request_id`, `id` | false | service_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_request_id |
| `p_e239536fccb2c94ec8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-waste_movements"></a>

## `support.waste_movements`

One classified waste collection/handover portion

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SWM`. **Typed context owner:** yes.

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
| `source_category` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `from_custodian` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `to_custodian` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `container_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `site_id` | `uuid` | R | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.waste_movements; immutable. |
| `unit_code_version_id` | `uuid` | R | Pinned code family support_waste_movements_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_71a682589f524cb2bd_ck` — primary key: id
- `p_1f5abf7bdfdc0166aa_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2c73a15bb1fcdec207_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_835217c66c0af8374b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5104991eded75ef0ad_ck` — guard: CODE: unit_code belongs to support_waste_movements_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f819cd4fda7fe46092_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1d082fe24b99fc76a9_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_590a86a68aa7c01076_ck` — check: reference_kind_key = 'support.waste_movements'
- `p_833745044b7563634b_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family support_waste_movements_unit_code; no caller-controlled family.
- `p_1073777d3c02909d83_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9a0e257cb0f3bac28a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_68164b70c2a69968c6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8460fc2e8c898ae21f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f60e56a90de03929c8_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e5fbedee567114fc5d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6cda65ba1fbc5be08e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ccb1b94dafb1d2a5ae_ck` — check: source_category is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5a4510c5a4d0971ac_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_5957c4584605ecbe82_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0b2305342295fd970_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3a1af49ee4b7cd81fc_ck` — check: from_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0efd5cdd0983af0e4a_ck` — check: to_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a62da18905cdcf2274_ck` — check: container_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0bd039d75078c86adb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5768b51824bcd32223_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b85f75b1465cdcf095_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b1d8e4dce76dde0747_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5569b9131766fba4b7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fe57b1d33cb081c418_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1d58781748039a6d96_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cbaa5d1afd2795b246_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_210fb3494d3069cbcf_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a7a662426fd730d73_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c160076b24b689d1c6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fefcf03a495bbeaef9_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a2537ca94ddd5fd38f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_faf7e9afdd1ee155be_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b7004d27d630071552_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3d2e15a572c14ba763_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4ec9e475ecdf4e3753_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_db4d89fabbb6f8a665_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e5c13cd2669a3ceecd_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e0369a45e30435928f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ca3412dd38b29acc10_ix` | `data_space_id`, `site_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_519e22866518554fd3_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_c6d8d6986f40c0e85a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-waste_disposal_evidence"></a>

## `support.waste_disposal_evidence`

One received transport/treatment/disposal record version

**Ownership:** business. **Coverage:** C40. **Specification wave:** W7. **Registered public-ID kind:** `SWDE`. **Typed context owner:** yes.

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
| `record_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_manifest_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `movement_id` | `uuid` | R | `support.waste_movements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.waste_disposal_evidence; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d69db5c15ff5cd12da_ck` — primary key: id
- `p_1876680b4ca691504d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f637cee08f9f7e7122_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5a2ab1e67c961fedac_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_66d1f8aeff4710bc9f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_940b89258920c18937_ck` — guard: Service request/accepted work/completion/check are distinct. Linen/waste/meal quantities have units/custodians and actual time. Waste disposal evidence is not inferred from pickup. Cleaning/power/linen check does not automatically imply a clinically ready bed.
- `p_1bcf527a556e3fd2e1_ck` — check: reference_kind_key = 'support.waste_disposal_evidence'
- `p_b978d44866fa35c079_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ae26f6e70d46ec40bd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7e4641103b5d38e165_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_884a55d0797e26f410_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_71ca0043b89eb5f7f9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a096188abf183620b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_505ca89464a9979d82_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb032601094fc57ac3_ck` — check: record_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4d2930c91b3e0de60_ck` — check: source_manifest_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51a53c8d5229bf259f_ck` — check: reported_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b4042c9287769b29f9_ck` — check: reported_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_333cb2e1c9e4d988b0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6ce3805ec45c5ab02_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_012fd39bcca36f2780_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9c058776f4194b311a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bf7f428bdcd71963f2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1e4cadeb8d09f44324_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dee2710c874be077f7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5a1b1c5c590c37388e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_28fd1a6271c52a0abf_fk` | `data_space_id`, `movement_id` | [support.waste_movements](09-connected-support.md#support-waste_movements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c96d6c8be2208b060a_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_991aadb2555ed79ff9_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_49eb75d501d4f2aebf_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2fcf36b1d188eb7327_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4d4601e85c312088f6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_73d7b19d1df0a84fe1_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e204d06bc34bfe7550_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a7a3c139bffaffe541_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_26b24fd7ef9fc3361a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_447984ce6f325ea0f6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_aa10287d9bd725a9f7_ix` | `data_space_id`, `movement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: movement_id |
| `p_75095432c1dda92387_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_850dcb73505a292f0c_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-incidents"></a>

## `support.incidents`

One reported safety/operational incident context

**Ownership:** business. **Coverage:** C41. **Specification wave:** W7. **Registered public-ID kind:** `SII`. **Typed context owner:** yes.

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
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `incident_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `description_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `sensitivity_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.incidents; immutable. |
| `incident_kind_version_id` | `uuid` | R | Pinned code family support_incidents_incident_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_601ae3456110f0b5ac_ck` — primary key: id
- `p_6abd3ae56a54699989_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9e1f7f2c3fc8ac2008_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_cc7bf2eb00f9c50f45_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b6ce73d5ead7dde07a_ck` — guard: CODE: incident_kind belongs to support_incidents_incident_kind at incident_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_61f0f2c60085c98059_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_100b3ebe87877e9909_ck` — guard: Incident/grievance/investigation/action have separately restricted purpose/audience. Completed action is not automatically effective; retain later measured review. No deferred QA/work-round scheme is introduced.
- `p_ae5fcc19daa028454a_ck` — check: reference_kind_key = 'support.incidents'
- `p_428ccf6dd5cc15d3a9_ck` — guard: Code incident_kind and incident_kind_version_id either both null or same published family support_incidents_incident_kind; no caller-controlled family.
- `p_8b891996ec8cec85bd_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9c71c64e451dd3071f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_76f13b7cd3071481ea_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d265a2fb7bd72faf8e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e92cd55ec31a3cda3f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca4d5ceba24f19fa63_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab5b935b8c9d6f0c3e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f91128f0b5f496485_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ec98d7cea6806db6b8_ck` — check: reported_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cb6c1e07af448006d8_ck` — check: incident_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f4c84e6441f8d23fe_ck` — check: description_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4affd8d06364abdf0a_ck` — check: sensitivity_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9c227b312e2b03d9d3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94550fd76c583dc3b5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f965fd92bb9c25edca_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c72099a57c00f3a9ad_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9fda92cd8f198dcc3c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fc088ea98e18f1e793_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2988c3df5ab505f42c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b95bcd56b1c76b0630_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6fcf863b4ac333bf7a_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_105cc37951e6b5a55d_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e780feeb2ff0d301c1_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bf12f5fb32912ef941_fk` | `incident_kind_version_id`, `incident_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_6473c8d8a068094df2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c93ae1f3d799737309_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4164901d7346be91e6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_184ef694950bec4e2b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4f521c4ae6299496cd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_dde44617861b31197e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7c3c5ccca14d7698ef_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_db6d13b71d966ef158_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0487bea82765800222_ix` | `data_space_id`, `context_reference_id`, `id` | false | context_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_2566c83de83a366984_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_df80ffd46364dd3c32_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-grievances"></a>

## `support.grievances`

One complainant request/complaint and promised response

**Ownership:** business. **Coverage:** C41. **Specification wave:** W7. **Registered public-ID kind:** `SGG`. **Typed context owner:** yes.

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
| `complaint_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `complainant_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_due_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `conversation_id` | `uuid` | O | `coordination.conversations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.grievances; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_813450b9c5c24a5fef_ck` — primary key: id
- `p_0af53509f854c0312f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4bb4ea5d8cb8de3cd4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_01bbf281b073c0647f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9e4ec3e61c314f8783_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b90cf4bda910f1f332_ck` — guard: Incident/grievance/investigation/action have separately restricted purpose/audience. Completed action is not automatically effective; retain later measured review. No deferred QA/work-round scheme is introduced.
- `p_81be2c3b2ce8b69406_ck` — check: reference_kind_key = 'support.grievances'
- `p_58cf2f0f2d8f2a0b04_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ee7dba58d47c198a64_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f6e8fb93e6c5805d9b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6e0d7badcaecaf72fc_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5256cedab73294d239_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac688c6b4ff12027d4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3c39c119302bea6ccc_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc3f8c97b1ddf88538_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e2d530044423413366_ck` — check: complaint_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9b45b5fb9da7de074_ck` — check: complainant_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b102df877df4149e6_ck` — check: response_due_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_26a4ca79fd391663b1_ck` — check: response_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bbcddda75e94f0ccbc_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9edb23547b3e56e4f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_491441c56779644194_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b0433fc9404e9ce14b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d3f6e44e8966d6e26d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dbd19e5681d7fa41f6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7882a2ce09d7a95664_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2c42b593969ec9ed9b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_337426d09091bcbc72_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a4ef001817bae88dc_fk` | `data_space_id`, `conversation_id` | [coordination.conversations](02-patient-access.md#coordination-conversations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7906be181d8f9c808a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_182839fe92d3883fc0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_82e238501d5906df43_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5088068cf7e43ee161_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_79e84d18456a7d2d15_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a16a3c2f2796d49d79_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_22c0ddf43dfa05f24a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_05bf3b627b1aee88fa_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1628899eab51e845e3_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_252ab4e4bfb3ab226c_ix` | `data_space_id`, `context_reference_id`, `id` | false | context_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_f2832807c0f5d28e4e_ix` | `data_space_id`, `conversation_id`, `id` | false | conversation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: conversation_id |
| `p_1178e76ddaa2f4682b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-investigations"></a>

## `support.investigations`

One scoped review of incident/complaint evidence

**Ownership:** business. **Coverage:** C41. **Specification wave:** W7. **Registered public-ID kind:** `SII1`. **Typed context owner:** yes.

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
| `opened_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `review_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_findings` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `incident_id` | `uuid` | O | `support.incidents`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `grievance_id` | `uuid` | O | `support.grievances`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.investigations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_0ad2620980a3c46567_ck` — primary key: id
- `p_3abce7b90c25235401_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_247e066488813595c0_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_91b7a2ab63f473f7bc_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6a0eb192468f67d2a6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9751092a8c6024bc33_ck` — guard: Incident/grievance/investigation/action have separately restricted purpose/audience. Completed action is not automatically effective; retain later measured review. No deferred QA/work-round scheme is introduced.
- `p_ce5a1a2b3bd5da1d8d_ck` — check: reference_kind_key = 'support.investigations'
- `p_227c02312ab026b9b6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bad13a4db0844478fa_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_616460cd8aa687d04e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b5231b8c8554417ca6_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_823a052963839d42d7_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_556e36d35e11e779c7_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2ab2a91c8ade613567_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e25b314aa96fc4719d_ck` — check: opened_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2141d58bfe33c0aaaa_ck` — check: review_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fba7708544d63d9955_ck` — check: recorded_findings is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9eeee58a8adddaa57a_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_56fc89509a313296d1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e722f8b5250d60463_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e3d1057effb646cb36_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2c8b85d65c00d79b37_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_863d71039ff1c263a4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c18d38c0737b1d0d80_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d9c3b8081ee68afd6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1297b3efe5a373200d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_85443201bed7578841_fk` | `data_space_id`, `incident_id` | [support.incidents](09-connected-support.md#support-incidents) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fcd9efc5128e7d5dbf_fk` | `data_space_id`, `grievance_id` | [support.grievances](09-connected-support.md#support-grievances) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_10acbea5449038e834_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6785a7197c80d8f054_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d797861574e4bb1859_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d47739f40260821f4d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0963c2cc6e786d6bb6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3555d30b4c4b42be37_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_56352d456ea6ae5b59_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_411c309b4abad16be1_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_875d679cee1ec5647a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_79f37f64861327a467_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b1e511f2cac000b2d8_ix` | `data_space_id`, `incident_id`, `id` | false | incident_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: incident_id |
| `p_44ff6cd1deb693fccb_ix` | `data_space_id`, `grievance_id`, `id` | false | grievance_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: grievance_id |
| `p_7a622da4e87d026ea9_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_650919cccf37014494_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="support-improvement_actions"></a>

## `support.improvement_actions`

One agreed action and separately reviewed outcome

**Ownership:** business. **Coverage:** C41. **Specification wave:** W7. **Registered public-ID kind:** `SIA`. **Typed context owner:** yes.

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
| `action_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `due_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effectiveness_reviewed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outcome_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `investigation_id` | `uuid` | R | `support.investigations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals support.improvement_actions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ccbd30723ca60e9a9e_ck` — primary key: id
- `p_922fa3b9f03995793a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c9c6bf80a00a9e8a8a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2bb31c831819851949_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1c723165e3de917133_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_06aadbd98ee91c67c8_ck` — guard: Incident/grievance/investigation/action have separately restricted purpose/audience. Completed action is not automatically effective; retain later measured review. No deferred QA/work-round scheme is introduced.
- `p_facf9e16340f6b89a0_ck` — check: reference_kind_key = 'support.improvement_actions'
- `p_02ea98b4891b71d6ba_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_13b2c71bbc09b91deb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aca7e2c5f56d852fa8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_81f649d87fbe6240ba_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_901a2951d3ef2e40b9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d61780c87d5f0b326_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d729b95b82490d463_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb17ea561847a1ce7e_ck` — check: action_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_18372b695f90f1a1b9_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7d98547e1452ed554d_ck` — check: due_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b5698626d88b408e85_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fdf47a7f01781cbd75_ck` — check: effectiveness_reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a688647d11feefa127_ck` — check: outcome_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5957847ee338b86be5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_53288101c481aeaf24_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_19d76d3c13e0ee17e3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_58895ac11dcea7940b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c0e08a567508962d11_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_91010abaf5ccf9e5dc_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6f208ee004d19f13d2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6c426b764b9b5d885c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f997e6a758f1da8d1_fk` | `data_space_id`, `investigation_id` | [support.investigations](09-connected-support.md#support-investigations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2a5a9e18d12baec1c4_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f162bda24ccdcfcda8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_82c65dd737a3072230_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_84eb1050fde2743875_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3302633a6ee7c9dc1c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_055b349e03fc5b4614_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_f4c771039a3b454f0c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_561b1187ddbeb0b616_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6374a6e818d0f80169_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7f0711e8fb77d7941f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_65076dc5d7b77b5105_ix` | `data_space_id`, `investigation_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: investigation_id |
| `p_609bff7f873e8f5741_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_118f1d66c554d9a76d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
